(()=>{var lT=Object.create;var CS=Object.defineProperty;var uT=Object.getOwnPropertyDescriptor;var cT=Object.getOwnPropertyNames;var fT=Object.getPrototypeOf,dT=Object.prototype.hasOwnProperty;var it=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(n){throw a=[n],n}};var Pn=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var hT=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of cT(e))!dT.call(t,i)&&i!==a&&CS(t,i,{get:()=>e[i],enumerable:!(n=uT(e,i))||n.enumerable});return t};var Qs=(t,e,a)=>(a=t!=null?lT(fT(t)):{},hT(e||!t||!t.__esModule?CS(a,"default",{value:t,enumerable:!0}):a,t));var US=Pn(Ot=>{"use strict";function kp(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<Nc(i,e))t[n]=e,t[a]=i,a=n;else break e}}function Qn(t){return t.length===0?null:t[0]}function Fc(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>Nc(o,a))l<i&&0>Nc(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>Nc(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function Nc(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Ot.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(bS=performance,Ot.unstable_now=function(){return bS.now()}):(Bp=Date,AS=Bp.now(),Ot.unstable_now=function(){return Bp.now()-AS});var bS,Bp,AS,Ti=[],as=[],pT=1,pn=null,_a=3,Hp=!1,Sl=!1,vl=!1,Gp=!1,wS=typeof setTimeout=="function"?setTimeout:null,ES=typeof clearTimeout=="function"?clearTimeout:null,TS=typeof setImmediate<"u"?setImmediate:null;function Bc(t){for(var e=Qn(as);e!==null;){if(e.callback===null)Fc(as);else if(e.startTime<=t)Fc(as),e.sortIndex=e.expirationTime,kp(Ti,e);else break;e=Qn(as)}}function Vp(t){if(vl=!1,Bc(t),!Sl)if(Qn(Ti)!==null)Sl=!0,kr||(kr=!0,zr());else{var e=Qn(as);e!==null&&qp(Vp,e.startTime-t)}}var kr=!1,yl=-1,RS=5,DS=-1;function PS(){return Gp?!0:!(Ot.unstable_now()-DS<RS)}function Fp(){if(Gp=!1,kr){var t=Ot.unstable_now();DS=t;var e=!0;try{e:{Sl=!1,vl&&(vl=!1,ES(yl),yl=-1),Hp=!0;var a=_a;try{t:{for(Bc(t),pn=Qn(Ti);pn!==null&&!(pn.expirationTime>t&&PS());){var n=pn.callback;if(typeof n=="function"){pn.callback=null,_a=pn.priorityLevel;var i=n(pn.expirationTime<=t);if(t=Ot.unstable_now(),typeof i=="function"){pn.callback=i,Bc(t),e=!0;break t}pn===Qn(Ti)&&Fc(Ti),Bc(t)}else Fc(Ti);pn=Qn(Ti)}if(pn!==null)e=!0;else{var s=Qn(as);s!==null&&qp(Vp,s.startTime-t),e=!1}}break e}finally{pn=null,_a=a,Hp=!1}e=void 0}}finally{e?zr():kr=!1}}}var zr;typeof TS=="function"?zr=function(){TS(Fp)}:typeof MessageChannel<"u"?(zp=new MessageChannel,IS=zp.port2,zp.port1.onmessage=Fp,zr=function(){IS.postMessage(null)}):zr=function(){wS(Fp,0)};var zp,IS;function qp(t,e){yl=wS(function(){t(Ot.unstable_now())},e)}Ot.unstable_IdlePriority=5;Ot.unstable_ImmediatePriority=1;Ot.unstable_LowPriority=4;Ot.unstable_NormalPriority=3;Ot.unstable_Profiling=null;Ot.unstable_UserBlockingPriority=2;Ot.unstable_cancelCallback=function(t){t.callback=null};Ot.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):RS=0<t?Math.floor(1e3/t):5};Ot.unstable_getCurrentPriorityLevel=function(){return _a};Ot.unstable_next=function(t){switch(_a){case 1:case 2:case 3:var e=3;break;default:e=_a}var a=_a;_a=e;try{return t()}finally{_a=a}};Ot.unstable_requestPaint=function(){Gp=!0};Ot.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=_a;_a=t;try{return e()}finally{_a=a}};Ot.unstable_scheduleCallback=function(t,e,a){var n=Ot.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:pT++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,kp(as,t),Qn(Ti)===null&&t===Qn(as)&&(vl?(ES(yl),yl=-1):vl=!0,qp(Vp,a-n))):(t.sortIndex=i,kp(Ti,t),Sl||Hp||(Sl=!0,kr||(kr=!0,zr()))),t};Ot.unstable_shouldYield=PS;Ot.unstable_wrapCallback=function(t){var e=_a;return function(){var a=_a;_a=e;try{return t.apply(this,arguments)}finally{_a=a}}}});var NS=Pn((UP,OS)=>{"use strict";OS.exports=US()});var KS=Pn(Ve=>{"use strict";var Yp=Symbol.for("react.transitional.element"),mT=Symbol.for("react.portal"),gT=Symbol.for("react.fragment"),xT=Symbol.for("react.strict_mode"),ST=Symbol.for("react.profiler"),vT=Symbol.for("react.consumer"),yT=Symbol.for("react.context"),_T=Symbol.for("react.forward_ref"),MT=Symbol.for("react.suspense"),LT=Symbol.for("react.memo"),HS=Symbol.for("react.lazy"),CT=Symbol.for("react.activity"),bT=Symbol.for("react.view_transition"),BS=Symbol.iterator;function AT(t){return t===null||typeof t!="object"?null:(t=BS&&t[BS]||t["@@iterator"],typeof t=="function"?t:null)}var GS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},VS=Object.assign,qS={};function Gr(t,e,a){this.props=t,this.context=e,this.refs=qS,this.updater=a||GS}Gr.prototype.isReactComponent={};Gr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Gr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function WS(){}WS.prototype=Gr.prototype;function Zp(t,e,a){this.props=t,this.context=e,this.refs=qS,this.updater=a||GS}var Kp=Zp.prototype=new WS;Kp.constructor=Zp;VS(Kp,Gr.prototype);Kp.isPureReactComponent=!0;var FS=Array.isArray;function Xp(){}var It={H:null,A:null,T:null,S:null},XS=Object.prototype.hasOwnProperty;function Jp(t,e,a){var n=a.ref;return{$$typeof:Yp,type:t,key:e,ref:n!==void 0?n:null,props:a}}function TT(t,e){return Jp(t.type,e,t.props)}function Qp(t){return typeof t=="object"&&t!==null&&t.$$typeof===Yp}function IT(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var zS=/\/+/g;function Wp(t,e){return typeof t=="object"&&t!==null&&t.key!=null?IT(""+t.key):e.toString(36)}function wT(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Xp,Xp):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Hr(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Yp:case mT:r=!0;break;case HS:return r=t._init,Hr(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+Wp(t,0):n,FS(i)?(a="",r!=null&&(a=r.replace(zS,"$&/")+"/"),Hr(i,e,a,"",function(u){return u})):i!=null&&(Qp(i)&&(i=TT(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(zS,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(FS(t))for(var l=0;l<t.length;l++)n=t[l],s=o+Wp(n,l),r+=Hr(n,e,a,s,i);else if(l=AT(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+Wp(n,l++),r+=Hr(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Hr(wT(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function zc(t,e,a){if(t==null)return t;var n=[],i=0;return Hr(t,n,"","",function(s){return e.call(a,s,i++)}),n}function ET(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var kS=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function YS(t){var e=It.T,a={};a.types=e!==null?e.types:null,It.T=a;try{var n=t(),i=It.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Xp,kS)}catch(s){kS(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),It.T=e}}function ZS(t){var e=It.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else YS(ZS.bind(null,t))}var RT={map:zc,forEach:function(t,e,a){zc(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return zc(t,function(){e++}),e},toArray:function(t){return zc(t,function(e){return e})||[]},only:function(t){if(!Qp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ve.Activity=CT;Ve.Children=RT;Ve.Component=Gr;Ve.Fragment=gT;Ve.Profiler=ST;Ve.PureComponent=Zp;Ve.StrictMode=xT;Ve.Suspense=MT;Ve.ViewTransition=bT;Ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=It;Ve.__COMPILER_RUNTIME={__proto__:null,c:function(t){return It.H.useMemoCache(t)}};Ve.addTransitionType=ZS;Ve.cache=function(t){return function(){return t.apply(null,arguments)}};Ve.cacheSignal=function(){return null};Ve.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=VS({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!XS.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return Jp(t.type,i,n)};Ve.createContext=function(t){return t={$$typeof:yT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:vT,_context:t},t};Ve.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)XS.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return Jp(t,s,i)};Ve.createRef=function(){return{current:null}};Ve.forwardRef=function(t){return{$$typeof:_T,render:t}};Ve.isValidElement=Qp;Ve.lazy=function(t){return{$$typeof:HS,_payload:{_status:-1,_result:t},_init:ET}};Ve.memo=function(t,e){return{$$typeof:LT,type:t,compare:e===void 0?null:e}};Ve.startTransition=YS;Ve.unstable_useCacheRefresh=function(){return It.H.useCacheRefresh()};Ve.use=function(t){return It.H.use(t)};Ve.useActionState=function(t,e,a){return It.H.useActionState(t,e,a)};Ve.useCallback=function(t,e){return It.H.useCallback(t,e)};Ve.useContext=function(t){return It.H.useContext(t)};Ve.useDebugValue=function(){};Ve.useDeferredValue=function(t,e){return It.H.useDeferredValue(t,e)};Ve.useEffect=function(t,e){return It.H.useEffect(t,e)};Ve.useEffectEvent=function(t){return It.H.useEffectEvent(t)};Ve.useId=function(){return It.H.useId()};Ve.useImperativeHandle=function(t,e,a){return It.H.useImperativeHandle(t,e,a)};Ve.useInsertionEffect=function(t,e){return It.H.useInsertionEffect(t,e)};Ve.useLayoutEffect=function(t,e){return It.H.useLayoutEffect(t,e)};Ve.useMemo=function(t,e){return It.H.useMemo(t,e)};Ve.useOptimistic=function(t,e){return It.H.useOptimistic(t,e)};Ve.useReducer=function(t,e,a){return It.H.useReducer(t,e,a)};Ve.useRef=function(t){return It.H.useRef(t)};Ve.useState=function(t){return It.H.useState(t)};Ve.useSyncExternalStore=function(t,e,a){return It.H.useSyncExternalStore(t,e,a)};Ve.useTransition=function(){return It.H.useTransition()};Ve.version="19.3.1"});var js=Pn((NP,JS)=>{"use strict";JS.exports=KS()});var $S=Pn(Ma=>{"use strict";var DT=js();function jS(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ns(){}var Ea={d:{f:ns,r:function(){throw Error(jS(522))},D:ns,C:ns,L:ns,m:ns,X:ns,S:ns,M:ns},p:0,findDOMNode:null},PT=Symbol.for("react.portal"),UT=Symbol.for("react.recoverable"),QS=Symbol.for("react.optimistic_key");function OT(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:PT,key:n==null?null:n===QS?QS:""+n,children:t,containerInfo:e,implementation:a}}var _l=DT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function kc(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ma.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ea;Ma.browser=function(t){return{$$typeof:UT,_reason:t}};Ma.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(jS(299));return OT(t,e,null,a)};Ma.flushSync=function(t){var e=_l.T,a=Ea.p;try{if(_l.T=null,Ea.p=2,t)return t()}finally{_l.T=e,Ea.p=a,Ea.d.f()}};Ma.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ea.d.C(t,e))};Ma.prefetchDNS=function(t){typeof t=="string"&&Ea.d.D(t)};Ma.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=kc(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Ea.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&Ea.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ma.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=kc(e.as,e.crossOrigin);Ea.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Ea.d.M(t)};Ma.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=kc(a,e.crossOrigin);Ea.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ma.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=kc(e.as,e.crossOrigin);Ea.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Ea.d.m(t)};Ma.requestFormReset=function(t){Ea.d.r(t)};Ma.unstable_batchedUpdates=function(t,e){return t(e)};Ma.useFormState=function(t,e,a){return _l.H.useFormState(t,e,a)};Ma.useFormStatus=function(){return _l.H.useHostTransitionStatus()};Ma.version="19.3.1"});var av=Pn((FP,tv)=>{"use strict";function ev(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ev)}catch(t){console.error(t)}}ev(),tv.exports=$S()});var GL=Pn(Md=>{"use strict";var ta=NS(),Hy=js(),NT=av();function j(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Gy(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function lu(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function Vy(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function qy(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function nv(t){if(lu(t)!==t)throw Error(j(188))}function BT(t){var e=t.alternate;if(!e){if(e=lu(t),e===null)throw Error(j(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return nv(i),t;if(s===n)return nv(i),e;s=s.sibling}throw Error(j(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(j(189))}}if(a.alternate!==n)throw Error(j(190))}if(a.tag!==3)throw Error(j(188));return a.stateNode.current===a?t:e}function Wy(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Wy(t),e!==null)return e;t=t.sibling}return null}function Wa(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&Wa(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function vr(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function iv(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function Xy(t){var e=[null,null],a=vr(t);return a===null||Yy(e,t,a.child,{foundSelf:!1}),e}function Yy(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&Yy(t,e,a.child,n))return!0;a=a.sibling}return!1}function ea(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(j(559))}}var Kr=null,wm=null;function FT(t,e,a){return t===a?!0:t===e?(Kr=t,!0):!1}function zT(t,e,a){return t===a?(wm=t,!1):t===e?(wm!==null&&(Kr=t),!0):!1}function sv(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Em(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var bt=Object.assign,kT=Symbol.for("react.element"),Hc=Symbol.for("react.transitional.element"),Il=Symbol.for("react.portal"),Jr=Symbol.for("react.fragment"),Zy=Symbol.for("react.strict_mode"),Rm=Symbol.for("react.profiler"),Ky=Symbol.for("react.consumer"),ni=Symbol.for("react.context"),kg=Symbol.for("react.forward_ref"),Dm=Symbol.for("react.suspense"),Pm=Symbol.for("react.suspense_list"),Hg=Symbol.for("react.memo"),os=Symbol.for("react.lazy"),Um=Symbol.for("react.activity"),HT=Symbol.for("react.legacy_hidden"),GT=Symbol.for("react.memo_cache_sentinel"),Om=Symbol.for("react.view_transition"),VT=Symbol.for("react.recoverable"),rv=Symbol.iterator;function Ml(t){return t===null||typeof t!="object"?null:(t=rv&&t[rv]||t["@@iterator"],typeof t=="function"?t:null)}var qT=Symbol.for("react.client.reference");function Nm(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===qT?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Jr:return"Fragment";case Rm:return"Profiler";case Zy:return"StrictMode";case Dm:return"Suspense";case Pm:return"SuspenseList";case Um:return"Activity";case Om:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Il:return"Portal";case ni:return t.displayName||"Context";case Ky:return(t._context.displayName||"Context")+".Consumer";case kg:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Hg:return e=t.displayName||null,e!==null?e:Nm(t.type)||"Memo";case os:e=t._payload,t=t._init;try{return Nm(t(e))}catch{}}return null}var wl=Array.isArray,ke=Hy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ct=NT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,rr={pending:!1,data:null,method:null,action:null},Bm=[],Qr=-1;function ci(t){return{current:t}}function da(t){0>Qr||(t.current=Bm[Qr],Bm[Qr]=null,Qr--)}function Rt(t,e){Qr++,Bm[Qr]=t.current,t.current=e}var oi=ci(null),Xl=ci(null),gs=ci(null),If=ci(null);function wf(t,e){switch(Rt(gs,e),Rt(Xl,t),Rt(oi,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?yy(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=yy(e),t=xL(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}da(oi),Rt(oi,t)}function So(){da(oi),da(Xl),da(gs)}function Fm(t){var e=t.memoizedState;e!==null&&(Io._currentValue=e.memoizedState,Rt(If,t)),e=oi.current;var a=xL(e,t.type);e!==a&&(Rt(Xl,t),Rt(oi,a))}function Ef(t){Xl.current===t&&(da(oi),da(Xl)),If.current===t&&(da(If),Io._currentValue=rr)}var jp,ov;function ss(t){if(jp===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);jp=e&&e[1]||"",ov=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jp+t+ov}var $p=!1;function em(t,e){if(!t||$p)return"";$p=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(S){var c=S}Reflect.construct(t,[],p)}else{try{p.call()}catch(S){c=S}p=!1;try{var h=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(h!==void 0?Object.defineProperty(t.prototype,"props",h):delete t.prototype.props)}}}else{try{throw Error()}catch(S){c=S}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(S){if(S&&c&&typeof S.stack=="string")return[S.stack,c.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var f=`
`+l[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=i);break}}}finally{$p=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?ss(a):""}function WT(t,e){switch(t.tag){case 26:case 27:case 5:return ss(t.type);case 16:return ss("Lazy");case 13:return t.child!==e&&e!==null?ss("Suspense Fallback"):ss("Suspense");case 19:return ss("SuspenseList");case 0:case 15:return em(t.type,!1);case 11:return em(t.type.render,!1);case 1:return em(t.type,!0);case 31:return ss("Activity");case 30:return ss("ViewTransition");default:return""}}function lv(t){try{var e="",a=null;do e+=WT(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var zm=Object.prototype.hasOwnProperty,Gg=ta.unstable_scheduleCallback,tm=ta.unstable_cancelCallback,XT=ta.unstable_shouldYield,YT=ta.unstable_requestPaint,tn=ta.unstable_now,ZT=ta.unstable_getCurrentPriorityLevel,Jy=ta.unstable_ImmediatePriority,Qy=ta.unstable_UserBlockingPriority,Rf=ta.unstable_NormalPriority,KT=ta.unstable_LowPriority,jy=ta.unstable_IdlePriority,JT=ta.log,QT=ta.unstable_setDisableYieldValue,uu=null,an=null;function cs(t){if(typeof JT=="function"&&QT(t),an&&typeof an.setStrictMode=="function")try{an.setStrictMode(uu,t)}catch{}}var nn=Math.clz32?Math.clz32:eI,jT=Math.log,$T=Math.LN2;function eI(t){return t>>>=0,t===0?32:31-(jT(t)/$T|0)|0}var Gc=256,Vc=262144,qc=4194304;function tr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function nd(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=tr(n):(r&=o,r!==0?i=tr(r):a||(a=o&~t,a!==0&&(i=tr(a))))):(o=n&~s,o!==0?i=tr(o):r!==0?i=tr(r):a||(a=n&~t,a!==0&&(i=tr(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function cu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function $y(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-nn(a),i=1<<n;e|=t[n],a&=~i}return e}function tI(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function e_(){var t=qc;return qc<<=1,(qc&62914560)===0&&(qc=4194304),t}function am(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function fu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function aI(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-nn(a),p=1<<f;o[f]=0,l[f]=-1;var c=u[f];if(c!==null)for(u[f]=null,f=0;f<c.length;f++){var h=c[f];h!==null&&(h.lane&=-536870913)}a&=~p}n!==0&&t_(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function t_(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-nn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function a_(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-nn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function n_(t,e){var a=e&-e;return a=(a&42)!==0?1:Vg(a),(a&(t.suspendedLanes|e))!==0?0:a}function Vg(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function qg(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function i_(){var t=ct.p;return t!==0?t:(t=window.event,t===void 0?32:zL(t.type))}function uv(t,e){var a=ct.p;try{return ct.p=t,e()}finally{ct.p=a}}var ki=Math.random().toString(36).slice(2),ca="__reactFiber$"+ki,Xa="__reactProps$"+ki,Ro="__reactContainer$"+ki,cv="__reactEvents$"+ki,nI="__reactListeners$"+ki,iI="__reactHandles$"+ki,fv="__reactResources$"+ki,du="__reactMarker$"+ki,Df="__reactLoad$"+ki;function id(t){delete t[ca],delete t[Xa],delete t[nI],delete t[iI]}function ir(t){var e;if(e=t[ca])return e;for(var a=t.parentNode;a;){if(e=a[Ro]||a[ca]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Iy(t);t!==null;){if(a=t[ca])return a;t=Iy(t)}return e}t=a,a=t.parentNode}return null}function Do(t){if(t=t[ca]||t[Ro]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function El(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(j(33))}function oo(t){var e=t[fv];return e||(e=t[fv]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function oa(t){t[du]=!0}function s_(t){t[Df]=void 0}var r_=new Set,o_={};function yr(t,e){vo(t,e),vo(t+"Capture",e)}function vo(t,e){for(o_[t]=e,t=0;t<e.length;t++)r_.add(e[t])}var sI=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),dv={},hv={};function rI(t){return zm.call(hv,t)?!0:zm.call(dv,t)?!1:sI.test(t)?hv[t]=!0:(dv[t]=!0,!1)}var ot=!1;function pv(){var t=ot;return ot=!1,t}function uf(t,e,a){if(rI(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function Wc(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function Ii(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function Qa(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function l_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function oI(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function km(t){if(!t._valueTracker){var e=l_(t)?"checked":"value";t._valueTracker=oI(t,e,""+t[e])}}function u_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=l_(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var lI=/[\n"\\]/g;function vn(t){return t.replace(lI,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Hm(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Qa(e)):t.value!==""+Qa(e)&&(t.value=""+Qa(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?nm(t,Qa(t.value)):nm(t,Qa(e)):a!=null?nm(t,Qa(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Qa(o):t.removeAttribute("name")}function c_(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){km(t);return}a=a!=null?""+Qa(a):"",e=e!=null?""+Qa(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),km(t)}function nm(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function lo(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Qa(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function f_(t,e,a){if(e!=null&&(e=""+Qa(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Qa(a):""}function d_(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(j(92));if(wl(n)){if(1<n.length)throw Error(j(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Qa(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),km(t)}function yo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var uI=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function mv(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||uI.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function h_(t,e,a){if(e!=null&&typeof e!="object")throw Error(j(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",ot=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(mv(t,i,n),ot=!0)}else for(var s in e)e.hasOwnProperty(s)&&mv(t,s,e[s])}function Wg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cI=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fI=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cf(t){return fI.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ii(){}var Gm=null;function Xg(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var jr=null,uo=null;function gv(t){var e=Do(t);if(e&&(t=e.stateNode)){var a=t[Xa]||null;e:switch(t=e.stateNode,e.type){case"input":if(Hm(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Xa]||null;if(!i)throw Error(j(90));Hm(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&u_(n)}break e;case"textarea":f_(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&lo(t,!!a.multiple,e,!1)}}}var im=!1;function p_(t,e,a){if(im)return t(e,a);im=!0;try{var n=t(e);return n}finally{if(im=!1,(jr!==null||uo!==null)&&(Sd(),jr&&(e=jr,t=uo,uo=jr=null,gv(e),t)))for(e=0;e<t.length;e++)gv(t[e])}}function Yl(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Xa]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(j(231,e,typeof a));return a}var Ui=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vm=!1;if(Ui)try{Vr={},Object.defineProperty(Vr,"passive",{get:function(){Vm=!0}}),window.addEventListener("test",Vr,Vr),window.removeEventListener("test",Vr,Vr)}catch{Vm=!1}var Vr,fs=null,Yg=null,ff=null;function m_(){if(ff)return ff;var t,e=Yg,a=e.length,n,i="value"in fs?fs.value:fs.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return ff=i.slice(t,1<n?1-n:void 0)}function df(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xc(){return!0}function xv(){return!1}function Ua(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xc:xv,this.isPropagationStopped=xv,this}return bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Xc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Xc)},persist:function(){},isPersistent:Xc}),e}var Rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sd=Ua(Rs),hu=bt({},Rs,{view:0,detail:0}),dI=Ua(hu),sm,rm,Ll,rd=bt({},hu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ll&&(Ll&&t.type==="mousemove"?(sm=t.screenX-Ll.screenX,rm=t.screenY-Ll.screenY):rm=sm=0,Ll=t),sm)},movementY:function(t){return"movementY"in t?t.movementY:rm}}),Sv=Ua(rd),hI=bt({},rd,{dataTransfer:0}),pI=Ua(hI),mI=bt({},hu,{relatedTarget:0}),om=Ua(mI),gI=bt({},Rs,{animationName:0,elapsedTime:0,pseudoElement:0}),xI=Ua(gI),SI=bt({},Rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),vI=Ua(SI),yI=bt({},Rs,{data:0}),vv=Ua(yI),_I={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},MI={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},LI={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function CI(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=LI[t])?!!e[t]:!1}function Zg(){return CI}var bI=bt({},hu,{key:function(t){if(t.key){var e=_I[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=df(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?MI[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zg,charCode:function(t){return t.type==="keypress"?df(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?df(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),AI=Ua(bI),TI=bt({},rd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yv=Ua(TI),II=bt({},Rs,{submitter:0}),wI=Ua(II),EI=bt({},hu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zg}),RI=Ua(EI),DI=bt({},Rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),PI=Ua(DI),UI=bt({},rd,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),OI=Ua(UI),NI=bt({},Rs,{newState:0,oldState:0,source:0}),BI=Ua(NI),FI=[9,13,27,32],Kg=Ui&&"CompositionEvent"in window,Pl=null;Ui&&"documentMode"in document&&(Pl=document.documentMode);var zI=Ui&&"TextEvent"in window&&!Pl,g_=Ui&&(!Kg||Pl&&8<Pl&&11>=Pl),_v=" ",Mv=!1;function x_(t,e){switch(t){case"keyup":return FI.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function S_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $r=!1;function kI(t,e){switch(t){case"compositionend":return S_(e);case"keypress":return e.which!==32?null:(Mv=!0,_v);case"textInput":return t=e.data,t===_v&&Mv?null:t;default:return null}}function HI(t,e){if($r)return t==="compositionend"||!Kg&&x_(t,e)?(t=m_(),ff=Yg=fs=null,$r=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return g_&&e.locale!=="ko"?null:e.data;default:return null}}var GI={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!GI[t.type]:e==="textarea"}function v_(t,e,a,n){jr?uo?uo.push(n):uo=[n]:jr=n,e=ed(e,"onChange"),0<e.length&&(a=new sd("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Ul=null,Zl=null;function VI(t){pL(t,0)}function od(t){var e=El(t);if(u_(e))return t}function Cv(t,e){if(t==="change")return e}var y_=!1;Ui&&(Ui?(Zc="oninput"in document,Zc||(lm=document.createElement("div"),lm.setAttribute("oninput","return;"),Zc=typeof lm.oninput=="function"),Yc=Zc):Yc=!1,y_=Yc&&(!document.documentMode||9<document.documentMode));var Yc,Zc,lm;function bv(){Ul&&(Ul.detachEvent("onpropertychange",__),Zl=Ul=null)}function __(t){if(t.propertyName==="value"&&od(Zl)){var e=[];v_(e,Zl,t,Xg(t)),p_(VI,e)}}function qI(t,e,a){t==="focusin"?(bv(),Ul=e,Zl=a,Ul.attachEvent("onpropertychange",__)):t==="focusout"&&bv()}function WI(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return od(Zl)}function XI(t,e){if(t==="click")return od(e)}function YI(t,e){if(t==="input"||t==="change")return od(e)}function ZI(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var rn=typeof Object.is=="function"?Object.is:ZI;function Kl(t,e){if(rn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!zm.call(e,i)||!rn(t[i],e[i]))return!1}return!0}function qm(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Av(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Tv(t,e){var a=Av(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Av(a)}}function M_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?M_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function L_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=qm(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=qm(t.document)}return e}function Jg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var KI=Ui&&"documentMode"in document&&11>=document.documentMode,eo=null,Wm=null,Ol=null,Xm=!1;function Iv(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Xm||eo==null||eo!==qm(n)||(n=eo,"selectionStart"in n&&Jg(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Ol&&Kl(Ol,n)||(Ol=n,n=ed(Wm,"onSelect"),0<n.length&&(e=new sd("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=eo)))}function $s(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var to={animationend:$s("Animation","AnimationEnd"),animationiteration:$s("Animation","AnimationIteration"),animationstart:$s("Animation","AnimationStart"),transitionrun:$s("Transition","TransitionRun"),transitionstart:$s("Transition","TransitionStart"),transitioncancel:$s("Transition","TransitionCancel"),transitionend:$s("Transition","TransitionEnd")},um={},C_={};Ui&&(C_=document.createElement("div").style,"AnimationEvent"in window||(delete to.animationend.animation,delete to.animationiteration.animation,delete to.animationstart.animation),"TransitionEvent"in window||delete to.transitionend.transition);function _r(t){if(um[t])return um[t];if(!to[t])return t;var e=to[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in C_)return um[t]=e[a];return t}var b_=_r("animationend"),A_=_r("animationiteration"),T_=_r("animationstart"),JI=_r("transitionrun"),QI=_r("transitionstart"),jI=_r("transitioncancel"),I_=_r("transitionend"),w_=new Map,Ym="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ym.push("scrollEnd");function zn(t,e){w_.set(t,e),yr(e,[t])}var $I=0;function Oi(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Fn.identifierPrefix;var a=$I++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function wv(t){if(t==null||typeof t=="string")return t;var e=null,a=xo;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function Hi(t,e){return t=wv(t),e=wv(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Pf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gn=[],ao=0,Qg=0;function ld(){for(var t=ao,e=Qg=ao=0;e<t;){var a=gn[e];gn[e++]=null;var n=gn[e];gn[e++]=null;var i=gn[e];gn[e++]=null;var s=gn[e];if(gn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&E_(a,i,s)}}function ud(t,e,a,n){gn[ao++]=t,gn[ao++]=e,gn[ao++]=a,gn[ao++]=n,Qg|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function jg(t,e,a,n){return ud(t,e,a,n),Uf(t)}function Mr(t,e){return ud(t,null,null,e),Uf(t)}function E_(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-nn(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Uf(t){if(50<Wl)throw Wl=0,Mf=null,Error(j(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var no={};function e1(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Va(t,e,a,n){return new e1(t,e,a,n)}function $g(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Di(t,e){var a=t.alternate;return a===null?(a=Va(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function R_(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function hf(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")$g(n)&&(r=1);else if(typeof n=="string")r=Aw(t,a,oi.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case Um:return t=Va(31,a,e,i),t.elementType=Um,t.lanes=s,t;case Jr:return or(a.children,i,s,e);case Zy:r=8,i|=24;break;case Rm:return t=Va(12,a,e,i|2),t.elementType=Rm,t.lanes=s,t;case Dm:return t=Va(13,a,e,i),t.elementType=Dm,t.lanes=s,t;case Pm:return t=Va(19,a,e,i),t.elementType=Pm,t.lanes=s,t;case HT:case Om:return t=i|32,t=Va(30,a,e,t),t.elementType=Om,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case ni:r=10;break e;case Ky:r=9;break e;case kg:r=11;break e;case Hg:r=14;break e;case os:r=16,n=null;break e}r=29,a=Error(j(130,t===null?"null":typeof t,"")),n=null}return e=Va(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function or(t,e,a,n){return t=Va(7,t,n,e),t.lanes=a,t}function cm(t,e,a){return t=Va(6,t,null,e),t.lanes=a,t}function D_(t){var e=Va(18,null,null,0);return e.stateNode=t,e}function fm(t,e,a){return e=Va(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Ev=new WeakMap;function yn(t,e){if(typeof t=="object"&&t!==null){var a=Ev.get(t);return a!==void 0?a:(e={value:t,source:e,stack:lv(e)},Ev.set(t,e),e)}return{value:t,source:e,stack:lv(e)}}var io=[],so=0,Of=null,Jl=0,xn=[],Sn=0,As=null,si=1,ri="";function Ei(t,e){io[so++]=Jl,io[so++]=Of,Of=t,Jl=e}function P_(t,e,a){xn[Sn++]=si,xn[Sn++]=ri,xn[Sn++]=As,As=t;var n=si;t=ri;var i=32-nn(n)-1;n&=~(1<<i),a+=1;var s=32-nn(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,si=1<<32-nn(e)+i|a<<i|n,ri=s+t}else si=1<<s|a<<i|n,ri=t}function cd(t){t.return!==null&&(Ei(t,1),P_(t,1,0))}function ex(t){for(;t===Of;)Of=io[--so],io[so]=null,Jl=io[--so],io[so]=null;for(;t===As;)As=xn[--Sn],xn[Sn]=null,ri=xn[--Sn],xn[Sn]=null,si=xn[--Sn],xn[Sn]=null}function U_(t,e){xn[Sn++]=si,xn[Sn++]=ri,xn[Sn++]=As,si=e.id,ri=e.overflow,As=t}var la=null,Et=null,Ke=!1,xs=null,_n=!1,Zm=Error(j(519));function Ts(t){var e=Error(j(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ql(yn(e,t)),Zm}function Rv(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[ca]=t,e[Xa]=n,a){case"dialog":$e("cancel",e),$e("close",e);break;case"iframe":case"object":case"embed":$e("load",e);break;case"video":case"audio":for(a=0;a<tu.length;a++)$e(tu[a],e);break;case"source":$e("error",e);break;case"img":case"image":case"link":$e("error",e),$e("load",e);break;case"details":$e("toggle",e);break;case"input":$e("invalid",e),c_(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":$e("invalid",e);break;case"textarea":$e("invalid",e),d_(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||gL(e.textContent,a)?(n.popover!=null&&($e("beforetoggle",e),$e("toggle",e)),n.onScroll!=null&&$e("scroll",e),n.onScrollEnd!=null&&$e("scrollend",e),n.onClick!=null&&(e.onclick=ii),e=!0):e=!1,e||Ts(t,!0)}function Nf(t){for(la=t.return;la;)switch(la.tag){case 5:case 31:case 13:_n=!1;return;case 27:case 3:_n=!0;return;default:la=la.return}}function qr(t){if(t!==la)return!1;if(!Ke)return Nf(t),Ke=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Dg(t.type,t.memoizedProps)),a=!a),a&&Et&&Ts(t),Nf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(j(317));Et=Ty(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(j(317));Et=Ty(t)}else e===27?(e=Et,Ds(t.type)?(t=Ng,Ng=null,Et=t):Et=e):Et=la?Mn(t.stateNode.nextSibling):null;return!0}function fr(){Et=la=null,Ke=!1}function dm(){var t=xs;return t!==null&&(Ha===null?Ha=t:Ha.push.apply(Ha,t),xs=null),t}function Ql(t){xs===null?xs=[t]:xs.push(t)}var Km=ci(null),Lr=null,Ri=null;function ds(t,e,a){Rt(Km,e._currentValue),e._currentValue=a}function Pi(t){t._currentValue=Km.current,da(Km)}function pf(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Jm(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),pf(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(j(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),pf(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),pf(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function dr(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(j(387));if(r=r.memoizedProps,r!==null){var o=i.type;rn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===If.current){if(r=i.alternate,r===null)throw Error(j(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Io):t=[Io])}i=i.return}return t!==null&&Jm(e,t,a,n),e.flags|=262144,t!==null}function Bf(t){for(t=t.firstContext;t!==null;){if(!rn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function hr(t){Lr=t,Ri=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function fa(t){return O_(Lr,t)}function Kc(t,e){return Lr===null&&hr(t),O_(t,e)}function O_(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Ri===null){if(t===null)throw Error(j(308));Ri=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ri=Ri.next=e;return a}var t1=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},a1=ta.unstable_scheduleCallback,n1=ta.unstable_NormalPriority,Kt={$$typeof:ni,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function tx(){return{controller:new t1,data:new Map,refCount:0}}function pu(t){t.refCount--,t.refCount===0&&a1(n1,function(){t.controller.abort()})}function Dv(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var Rl=null;function i1(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Nl=null,Qm=0,pr=0,co=null;function s1(t,e){if(Nl===null){var a=Nl=[];Qm=0,pr=wx(),co={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Qm++,e.then(Pv,Pv),e}function Pv(){if(--Qm===0&&(Rl=null,Nl!==null)){co!==null&&(co.status="fulfilled");var t=Nl;Nl=null,pr=0,co=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function r1(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var Uv=ke.S;ke.S=function(t,e){if($M=tn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&s1(t,e),Rl!==null)for(var a=bo;a!==null;)Dv(a,Rl),a=a.next;if(a=t.types,a!==null){for(var n=bo;n!==null;)Dv(n,a),n=n.next;if(pr!==0){n=Rl,n===null&&(n=Rl=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}Uv!==null&&Uv(t,e)};var lr=ci(null);function ax(){var t=lr.current;return t!==null?t:Ct.pooledCache}function mf(t,e){e===null?Rt(lr,lr.current):Rt(lr,e.pool)}function N_(){var t=ax();return t===null?null:{parent:Kt._currentValue,pool:t}}var Po=Error(j(460)),nx=Error(j(474)),fd=Error(j(542)),Ff={then:function(){}};function Ov(t){return t=t.status,t==="fulfilled"||t==="rejected"}function B_(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(ii,ii),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Bv(t),t===void 0&&!("reason"in e)?Error(j(600)):t;default:if(typeof e.status=="string")e.then(ii,ii);else{if(t=Ct,t!==null&&100<t.shellSuspendCounter)throw Error(j(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Bv(t),t}throw ur=e,Po}}function ar(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ur=a,Po):a}}var ur=null;function Nv(){if(ur===null)throw Error(j(459));var t=ur;return ur=null,t}function Bv(t){if(t===Po||t===fd)throw Error(j(483))}var fo=null,jl=0;function Jc(t){var e=jl;return jl+=1,fo===null&&(fo=[]),B_(fo,t,e)}function is(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Qc(t,e){throw e.$$typeof===kT?Error(j(525)):(t=Object.prototype.toString.call(e),Error(j(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function F_(t){function e(d,g){if(t){var y=d.deletions;y===null?(d.deletions=[g],d.flags|=16):y.push(g)}}function a(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function n(d){for(var g=new Map;d!==null;)d.key===null?g.set(d.index,d):g.set(d.key,d),d=d.sibling;return g}function i(d,g){return d=Di(d,g),d.index=0,d.sibling=null,d}function s(d,g,y){return d.index=y,t?(y=d.alternate,y!==null?(y=y.index,y<g?(d.flags|=2,g):y):(d.flags|=134217730,g)):(d.flags|=1048576,g)}function r(d){return t&&d.alternate===null&&(d.flags|=134217730),d}function o(d,g,y,v){return g===null||g.tag!==6?(g=cm(y,d.mode,v),g.return=d,g):(g=i(g,y),g.return=d,g)}function l(d,g,y,v){var A=y.type;return A===Jr?(d=f(d,g,y.props.children,v,y.key),is(d,y),d):g!==null&&(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===os&&ar(A)===g.type)?(g=i(g,y.props),is(g,y),g.return=d,g):(g=hf(y.type,y.key,y.props,null,d.mode,v),is(g,y),g.return=d,g)}function u(d,g,y,v){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=fm(y,d.mode,v),g.return=d,g):(g=i(g,y.children||[]),g.return=d,g)}function f(d,g,y,v,A){return g===null||g.tag!==7?(g=or(y,d.mode,v,A),g.return=d,g):(g=i(g,y),g.return=d,g)}function p(d,g,y){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=cm(""+g,d.mode,y),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Hc:return y=hf(g.type,g.key,g.props,null,d.mode,y),is(y,g),y.return=d,y;case Il:return g=fm(g,d.mode,y),g.return=d,g;case os:return g=ar(g),p(d,g,y)}if(wl(g)||Ml(g))return g=or(g,d.mode,y,null),g.return=d,g;if(typeof g.then=="function")return p(d,Jc(g),y);if(g.$$typeof===ni)return p(d,Kc(d,g),y);Qc(d,g)}return null}function c(d,g,y,v){var A=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return A!==null?null:o(d,g,""+y,v);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Hc:return y.key===A?l(d,g,y,v):null;case Il:return y.key===A?u(d,g,y,v):null;case os:return y=ar(y),c(d,g,y,v)}if(wl(y)||Ml(y))return A!==null?null:f(d,g,y,v,null);if(typeof y.then=="function")return c(d,g,Jc(y),v);if(y.$$typeof===ni)return c(d,g,Kc(d,y),v);Qc(d,y)}return null}function h(d,g,y,v,A){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return d=d.get(y)||null,o(g,d,""+v,A);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Hc:return d=d.get(v.key===null?y:v.key)||null,l(g,d,v,A);case Il:return d=d.get(v.key===null?y:v.key)||null,u(g,d,v,A);case os:return v=ar(v),h(d,g,y,v,A)}if(wl(v)||Ml(v))return d=d.get(y)||null,f(g,d,v,A,null);if(typeof v.then=="function")return h(d,g,y,Jc(v),A);if(v.$$typeof===ni)return h(d,g,y,Kc(g,v),A);Qc(g,v)}return null}function S(d,g,y,v){for(var A=null,b=null,m=g,C=g=0,E=null;m!==null&&C<y.length;C++){m.index>C?(E=m,m=null):E=m.sibling;var I=c(d,m,y[C],v);if(I===null){m===null&&(m=E);break}t&&m&&I.alternate===null&&e(d,m),g=s(I,g,C),b===null?A=I:b.sibling=I,b=I,m=E}if(C===y.length)return a(d,m),Ke&&Ei(d,C),A;if(m===null){for(;C<y.length;C++)m=p(d,y[C],v),m!==null&&(g=s(m,g,C),b===null?A=m:b.sibling=m,b=m);return Ke&&Ei(d,C),A}for(m=n(m);C<y.length;C++)E=h(m,d,C,y[C],v),E!==null&&(t&&(I=E.alternate,I!==null&&m.delete(I.key===null?C:I.key)),g=s(E,g,C),b===null?A=E:b.sibling=E,b=E);return t&&m.forEach(function(O){return e(d,O)}),Ke&&Ei(d,C),A}function _(d,g,y,v){if(y==null)throw Error(j(151));for(var A=null,b=null,m=g,C=g=0,E=null,I=y.next();m!==null&&!I.done;C++,I=y.next()){m.index>C?(E=m,m=null):E=m.sibling;var O=c(d,m,I.value,v);if(O===null){m===null&&(m=E);break}t&&m&&O.alternate===null&&e(d,m),g=s(O,g,C),b===null?A=O:b.sibling=O,b=O,m=E}if(I.done)return a(d,m),Ke&&Ei(d,C),A;if(m===null){for(;!I.done;C++,I=y.next())I=p(d,I.value,v),I!==null&&(g=s(I,g,C),b===null?A=I:b.sibling=I,b=I);return Ke&&Ei(d,C),A}for(m=n(m);!I.done;C++,I=y.next())I=h(m,d,C,I.value,v),I!==null&&(t&&(E=I.alternate,E!==null&&m.delete(E.key===null?C:E.key)),g=s(I,g,C),b===null?A=I:b.sibling=I,b=I);return t&&m.forEach(function(N){return e(d,N)}),Ke&&Ei(d,C),A}function x(d,g,y,v){if(typeof y=="object"&&y!==null&&y.type===Jr&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Hc:e:{for(var A=y.key;g!==null;){if(g.key===A){if(A=y.type,A===Jr){if(g.tag===7){a(d,g.sibling),v=i(g,y.props.children),is(v,y),v.return=d,d=v;break e}}else if(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===os&&ar(A)===g.type){a(d,g.sibling),v=i(g,y.props),is(v,y),v.return=d,d=v;break e}a(d,g);break}else e(d,g);g=g.sibling}y.type===Jr?(v=or(y.props.children,d.mode,v,y.key),is(v,y),v.return=d,d=v):(v=hf(y.type,y.key,y.props,null,d.mode,v),is(v,y),v.return=d,d=v)}return r(d);case Il:e:{for(A=y.key;g!==null;){if(g.key===A)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){a(d,g.sibling),v=i(g,y.children||[]),v.return=d,d=v;break e}else{a(d,g);break}else e(d,g);g=g.sibling}v=fm(y,d.mode,v),v.return=d,d=v}return r(d);case os:return y=ar(y),x(d,g,y,v)}if(wl(y))return S(d,g,y,v);if(Ml(y)){if(A=Ml(y),typeof A!="function")throw Error(j(150));return y=A.call(y),_(d,g,y,v)}if(typeof y.then=="function")return x(d,g,Jc(y),v);if(y.$$typeof===ni)return x(d,g,Kc(d,y),v);Qc(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,g!==null&&g.tag===6?(a(d,g.sibling),v=i(g,y),v.return=d,d=v):(a(d,g),v=cm(y,d.mode,v),v.return=d,d=v),r(d)):a(d,g)}return function(d,g,y,v){try{jl=0;var A=x(d,g,y,v);return fo=null,A}catch(m){if(m===Po||m===fd)throw m;var b=Va(29,m,null,d.mode);return b.lanes=v,b.return=d,b}}}var mr=F_(!0),z_=F_(!1),ls=!1;function ix(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function jm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ss(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function vs(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(ut&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Uf(t),E_(t,null,a),e}return ud(t,n,e,a),Uf(t)}function Bl(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,a_(t,a)}}function hm(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var $m=!1;function Fl(){if($m){var t=co;if(t!==null)throw t}}function zl(t,e,a,n){$m=!1;var i=t.updateQueue;ls=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,f=u=l=null,o=s;do{var c=o.lane&-536870913,h=c!==o.lane;if(h?(at&c)===c:(n&c)===c){c!==0&&c===pr&&($m=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var S=t,_=o;c=e;var x=a;switch(_.tag){case 1:if(S=_.payload,typeof S=="function"){p=S.call(x,p,c);break e}p=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=_.payload,c=typeof S=="function"?S.call(x,p,c):S,c==null)break e;p=bt({},p,c);break e;case 2:ls=!0}}c=o.callback,c!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[c]:h.push(c))}else h={lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=h,l=p):f=f.next=h,r|=c;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);f===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,s===null&&(i.shared.lanes=0),Es|=r,t.lanes=r,t.memoizedState=p}}function k_(t,e){if(typeof t!="function")throw Error(j(191,t));t.call(e)}function H_(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)k_(a[t],e)}var Is=ci(null),zf=ci(0);function Fv(t,e){t=zi,Rt(zf,t),Rt(Is,e),zi=t|e.baseLanes}function eg(){Rt(zf,zi),Rt(Is,Is.current)}function sx(){zi=zf.current,da(Is),da(zf)}var ma=ci(null),La=null;function ys(t){var e=t.alternate;Rt(ha,ha.current&1),Rt(ma,t),La===null&&(e===null||Is.current!==null||e.memoizedState!==null)&&(La=t)}function tg(t){Rt(ha,ha.current),Rt(ma,t),La===null&&(La=t)}function G_(t){t.tag===22?(Rt(ha,ha.current),Rt(ma,t),La===null&&(La=t)):_s()}function _s(){Rt(ha,ha.current),Rt(ma,ma.current)}function ja(t){da(ma),La===t&&(La=null),da(ha)}var ha=ci(0);function $l(t,e){Rt(ma,ma.current),Rt(ha,e)}function rx(t){da(ha),da(ma),La===t&&(La=null)}function kf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Og(a)||Px(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ni=0,qe=null,vt=null,Zt=null,Hf=!1,ho=!1,gr=!1,Gf=0,eu=0,po=null,o1=0;function Ht(){throw Error(j(321))}function ox(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!rn(t[a],e[a]))return!1;return!0}function lx(t,e,a,n,i,s){return Ni=s,qe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ke.H=t===null||t.memoizedState===null?vM:yM,gr=!1,s=a(n,i),gr=!1,ho&&(s=q_(e,a,n,i)),V_(t),s}function V_(t){ke.H=Vf;var e=vt!==null&&vt.next!==null;if(Ni=0,Zt=vt=qe=null,Hf=!1,eu=0,po=null,e)throw Error(j(300));t===null||Jt||(t=t.dependencies,t!==null&&Bf(t)&&(Jt=!0))}function q_(t,e,a,n){qe=t;var i=0;do{if(ho&&(po=null),eu=0,ho=!1,25<=i)throw Error(j(301));if(i+=1,Zt=vt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}ke.H=m1,s=e(a,n)}while(ho);return s}function l1(){var t=ke.H,e=t.useState()[0];return e=typeof e.then=="function"?mu(e):e,t=t.useState()[0],(vt!==null?vt.memoizedState:null)!==t&&(qe.flags|=1024),e}function ux(){var t=Gf!==0;return Gf=0,t}function cx(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function fx(t){if(Hf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Hf=!1}Ni=0,Zt=vt=qe=null,ho=!1,eu=Gf=0,po=null}function Pa(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?qe.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function Wt(){if(vt===null){var t=qe.alternate;t=t!==null?t.memoizedState:null}else t=vt.next;var e=Zt===null?qe.memoizedState:Zt.next;if(e!==null)Zt=e,vt=t;else{if(t===null)throw qe.alternate===null?Error(j(467)):Error(j(310));vt=t,t={memoizedState:vt.memoizedState,baseState:vt.baseState,baseQueue:vt.baseQueue,queue:vt.queue,next:null},Zt===null?qe.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function dd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mu(t){var e=eu;return eu+=1,po===null&&(po=[]),t=B_(po,t,e),e=qe,(Zt===null?e.memoizedState:Zt.next)===null&&(e=e.alternate,ke.H=e===null||e.memoizedState===null?vM:yM),t}function hd(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return mu(t);if(t.$$typeof===VT)return;if(t.$$typeof===ni)return fa(t)}throw Error(j(438,String(t)))}function dx(t){var e=null,a=qe.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=qe.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=dd(),qe.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=GT;return e.index++,a}function Bi(t,e){return typeof e=="function"?e(t):e}function gf(t){var e=Wt();return hx(e,vt,t)}function hx(t,e,a){var n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,f=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(at&p)===p:(Ni&p)===p){var c=u.revertLane;if(c===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===pr&&(f=!0);else if((Ni&c)===c){u=u.next,c===pr&&(f=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,qe.lanes|=c,Es|=c;p=u.action,gr&&a(s,p),s=u.hasEagerState?u.eagerState:a(s,p)}else c={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=c,r=s):l=l.next=c,qe.lanes|=p,Es|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!rn(s,t.memoizedState)&&(Jt=!0,f&&(a=co,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function pm(t){var e=Wt(),a=e.queue;if(a===null)throw Error(j(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);rn(s,e.memoizedState)||(Jt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function W_(t,e,a){var n=qe,i=Wt(),s=Ke;if(s){if(a===void 0)throw Error(j(407));a=a()}else a=e();var r=!rn((vt||i).memoizedState,a);if(r&&(i.memoizedState=a,Jt=!0),i=i.queue,px(Z_.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||Zt!==null&&(Zt.memoizedState.tag&1)!==0,_o(t?9:8,{destroy:void 0},Y_.bind(null,n,i,a,e),null),t){if(n.flags|=2048,Ct===null)throw Error(j(349));s||(Ni&127)!==0||X_(n,e,a)}return a}function X_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=qe.updateQueue,e===null?(e=dd(),qe.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function Y_(t,e,a,n){e.value=a,e.getSnapshot=n,K_(e)&&J_(t)}function Z_(t,e,a){return a(function(){K_(e)&&J_(t)})}function K_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!rn(t,a)}catch{return!0}}function J_(t){var e=Mr(t,2);e!==null&&qa(e,t,2)}function ag(t){var e=Pa();if(typeof t=="function"){var a=t;if(t=a(),gr){cs(!0);try{a()}finally{cs(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bi,lastRenderedState:t},e}function Q_(t,e,a,n){return t.baseState=a,hx(t,vt,typeof n=="function"?n:Bi)}function u1(t,e,a,n,i){if(md(t))throw Error(j(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};ke.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,j_(e,s)):(s.next=a.next,e.pending=a.next=s)}}function j_(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=ke.T,r={};r.types=s!==null?s.types:null,ke.T=r;try{var o=a(i,n),l=ke.S;l!==null&&l(r,o),zv(t,e,o)}catch(u){ng(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),ke.T=s}}else try{s=a(i,n),zv(t,e,s)}catch(u){ng(t,e,u)}}function zv(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){kv(t,e,n)},function(n){return ng(t,e,n)}):kv(t,e,a)}function kv(t,e,a){e.status="fulfilled",e.value=a,$_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,j_(t,a)))}function ng(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,$_(e),e=e.next;while(e!==n)}t.action=null}function $_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function eM(t,e){return e}function Hv(t,e){if(Ke){var a=Ct.formState;if(a!==null){e:{var n=qe;if(Ke){if(Et){t:{for(var i=Et,s=_n;i.nodeType!==8;){if(!s){i=null;break t}if(i=Mn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Et=Mn(i.nextSibling),n=i.data==="F!";break e}}Ts(n)}n=!1}n&&(e=a[0])}}return a=Pa(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:eM,lastRenderedState:e},a.queue=n,a=gM.bind(null,qe,n),n.dispatch=a,n=ag(!1),s=Sx.bind(null,qe,!1,n.queue),n=Pa(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=u1.bind(null,qe,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function Gv(t){var e=Wt();return tM(e,vt,t)}function tM(t,e,a){if(e=hx(t,e,eM)[0],t=gf(Bi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=mu(e)}catch(r){throw r===Po?fd:r}else n=e;e=Wt();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(qe.flags|=2048,_o(9,{destroy:void 0},c1.bind(null,i,a),null)),[n,s,t]}function c1(t,e){t.action=e}function Vv(t){var e=Wt(),a=vt;if(a!==null)return tM(e,a,t);Wt(),e=e.memoizedState,a=Wt();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function _o(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=qe.updateQueue,e===null&&(e=dd(),qe.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function aM(){return Wt().memoizedState}function xf(t,e,a,n){var i=Pa();qe.flags|=t,i.memoizedState=_o(1|e,{destroy:void 0},a,n===void 0?null:n)}function pd(t,e,a,n){var i=Wt();n=n===void 0?null:n;var s=i.memoizedState.inst;vt!==null&&n!==null&&ox(n,vt.memoizedState.deps)?i.memoizedState=_o(e,s,a,n):(qe.flags|=t,i.memoizedState=_o(1|e,s,a,n))}function qv(t,e){xf(8390656,8,t,e)}function px(t,e){pd(2048,8,t,e)}function f1(t){qe.flags|=4;var e=qe.updateQueue;if(e===null)e=dd(),qe.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function nM(t){var e=Wt().memoizedState;return f1({ref:e,nextImpl:t}),function(){if((ut&2)!==0)throw Error(j(440));return e.impl.apply(void 0,arguments)}}function iM(t,e){return pd(4,2,t,e)}function sM(t,e){return pd(4,4,t,e)}function rM(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function oM(t,e,a){a=a!=null?a.concat([t]):null,pd(4,4,rM.bind(null,e,t),a)}function mx(){}function lM(t,e){var a=Wt();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&ox(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function uM(t,e){var a=Wt();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&ox(e,n[1]))return n[0];if(n=t(),gr){cs(!0);try{t()}finally{cs(!1)}}return a.memoizedState=[n,e],n}function gx(t,e,a){return a===void 0||(Ni&1073741824)!==0&&(at&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=tL(),qe.lanes|=t,Es|=t,a)}function cM(t,e,a,n){return rn(a,e)?a:Is.current!==null?(t=gx(t,a,n),rn(t,e)||(Jt=!0),t):(Ni&106)===0||(Ni&1073741824)!==0&&(at&261930)===0?(Jt=!0,t.memoizedState=a):(t=tL(),qe.lanes|=t,Es|=t,e)}function fM(t,e,a,n,i){var s=ct.p;ct.p=s!==0&&8>s?s:8;var r=ke.T,o={};o.types=r!==null?r.types:null,ke.T=o,Sx(t,!1,e,a);try{var l=i(),u=ke.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=r1(l,n);kl(t,e,f,sn(t))}else kl(t,e,n,sn(t))}catch(p){kl(t,e,{then:function(){},status:"rejected",reason:p},sn())}finally{ct.p=s,r!==null&&o.types!==null&&(r.types=o.types),ke.T=r}}function d1(){}function ig(t,e,a,n){if(t.tag!==5)throw Error(j(476));var i=dM(t).queue;fM(t,i,e,rr,a===null?d1:function(){return hM(t),a(n)})}function dM(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:rr,baseState:rr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bi,lastRenderedState:rr},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bi,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function hM(t){var e=dM(t);e.next===null&&(e=t.alternate.memoizedState),kl(t,e.next.queue,{},sn())}function xx(){return fa(Io)}function pM(){return Wt().memoizedState}function mM(){return Wt().memoizedState}function h1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=sn();t=Ss(a);var n=vs(e,t,a);n!==null&&(qa(n,e,a),Bl(n,e,a)),e={cache:tx()},t.payload=e;return}e=e.return}}function p1(t,e,a){var n=sn();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},md(t)?xM(e,a):(a=jg(t,e,a,n),a!==null&&(qa(a,t,n),SM(a,e,n)))}function gM(t,e,a){var n=sn();kl(t,e,a,n)}function kl(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(md(t))xM(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,rn(o,r))return ud(t,e,i,0),Ct===null&&ld(),!1}catch{}if(a=jg(t,e,i,n),a!==null)return qa(a,t,n),SM(a,e,n),!0}return!1}function Sx(t,e,a,n){if(n={lane:2,revertLane:wx(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},md(t)){if(e)throw Error(j(479))}else e=jg(t,a,n,2),e!==null&&qa(e,t,2)}function md(t){var e=t.alternate;return t===qe||e!==null&&e===qe}function xM(t,e){ho=Hf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function SM(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,a_(t,a)}}var Vf={readContext:fa,use:hd,useCallback:Ht,useContext:Ht,useEffect:Ht,useImperativeHandle:Ht,useLayoutEffect:Ht,useInsertionEffect:Ht,useMemo:Ht,useReducer:Ht,useRef:Ht,useState:Ht,useDebugValue:Ht,useDeferredValue:Ht,useTransition:Ht,useSyncExternalStore:Ht,useId:Ht,useHostTransitionStatus:Ht,useFormState:Ht,useActionState:Ht,useOptimistic:Ht,useMemoCache:Ht,useCacheRefresh:Ht,useEffectEvent:Ht},vM={readContext:fa,use:hd,useCallback:function(t,e){return Pa().memoizedState=[t,e===void 0?null:e],t},useContext:fa,useEffect:qv,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,xf(4194308,4,rM.bind(null,e,t),a)},useLayoutEffect:function(t,e){return xf(4194308,4,t,e)},useInsertionEffect:function(t,e){xf(4,2,t,e)},useMemo:function(t,e){var a=Pa();e=e===void 0?null:e;var n=t();if(gr){cs(!0);try{t()}finally{cs(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Pa();if(a!==void 0){var i=a(e);if(gr){cs(!0);try{a(e)}finally{cs(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=p1.bind(null,qe,t),[n.memoizedState,t]},useRef:function(t){var e=Pa();return t={current:t},e.memoizedState=t},useState:function(t){t=ag(t);var e=t.queue,a=gM.bind(null,qe,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:mx,useDeferredValue:function(t,e){var a=Pa();return gx(a,t,e)},useTransition:function(){var t=ag(!1);return t=fM.bind(null,qe,t.queue,!0,!1),Pa().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=qe,i=Pa();if(Ke){if(a===void 0)throw Error(j(407));a=a()}else{if(a=e(),Ct===null)throw Error(j(349));(at&127)!==0||X_(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,qv(Z_.bind(null,n,s,t),[t]),n.flags|=2048,_o(9,{destroy:void 0},Y_.bind(null,n,s,a,e),null),a},useId:function(){var t=Pa(),e=Ct.identifierPrefix;if(Ke){var a=ri,n=si;a=(n&~(1<<32-nn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Gf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=o1++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:xx,useFormState:Hv,useActionState:Hv,useOptimistic:function(t){var e=Pa();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Sx.bind(null,qe,!0,a),a.dispatch=e,[t,e]},useMemoCache:dx,useCacheRefresh:function(){return Pa().memoizedState=h1.bind(null,qe)},useEffectEvent:function(t){var e=Pa(),a={impl:t};return e.memoizedState=a,function(){if((ut&2)!==0)throw Error(j(440));return a.impl.apply(void 0,arguments)}}},yM={readContext:fa,use:hd,useCallback:lM,useContext:fa,useEffect:px,useImperativeHandle:oM,useInsertionEffect:iM,useLayoutEffect:sM,useMemo:uM,useReducer:gf,useRef:aM,useState:function(){return gf(Bi)},useDebugValue:mx,useDeferredValue:function(t,e){var a=Wt();return cM(a,vt.memoizedState,t,e)},useTransition:function(){var t=gf(Bi)[0],e=Wt().memoizedState;return[typeof t=="boolean"?t:mu(t),e]},useSyncExternalStore:W_,useId:pM,useHostTransitionStatus:xx,useFormState:Gv,useActionState:Gv,useOptimistic:function(t,e){var a=Wt();return Q_(a,vt,t,e)},useMemoCache:dx,useCacheRefresh:mM,useEffectEvent:nM},m1={readContext:fa,use:hd,useCallback:lM,useContext:fa,useEffect:px,useImperativeHandle:oM,useInsertionEffect:iM,useLayoutEffect:sM,useMemo:uM,useReducer:pm,useRef:aM,useState:function(){return pm(Bi)},useDebugValue:mx,useDeferredValue:function(t,e){var a=Wt();return vt===null?gx(a,t,e):cM(a,vt.memoizedState,t,e)},useTransition:function(){var t=pm(Bi)[0],e=Wt().memoizedState;return[typeof t=="boolean"?t:mu(t),e]},useSyncExternalStore:W_,useId:pM,useHostTransitionStatus:xx,useFormState:Vv,useActionState:Vv,useOptimistic:function(t,e){var a=Wt();return vt!==null?Q_(a,vt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:dx,useCacheRefresh:mM,useEffectEvent:nM};function mm(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:bt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var sg={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=sn(),i=Ss(n);i.payload=e,a!=null&&(i.callback=a),e=vs(t,i,n),e!==null&&(qa(e,t,n),Bl(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=sn(),i=Ss(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=vs(t,i,n),e!==null&&(qa(e,t,n),Bl(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=sn(),n=Ss(a);n.tag=2,e!=null&&(n.callback=e),e=vs(t,n,a),e!==null&&(qa(e,t,a),Bl(e,t,a))}};function Wv(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!Kl(a,n)||!Kl(i,s):!0}function Xv(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&sg.enqueueReplaceState(e,e.state,null)}function xr(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=bt({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function _M(t){Pf(t)}function MM(t){console.error(t)}function LM(t){Pf(t)}function qf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Yv(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function rg(t,e,a){return a=Ss(a),a.tag=3,a.payload={element:null},a.callback=function(){qf(t,e)},a}function CM(t){return t=Ss(t),t.tag=3,t}function bM(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){Yv(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Yv(e,a,n),typeof i!="function"&&(Ms===null?Ms=new Set([this]):Ms.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function g1(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&dr(e,a,i,!0),a=ma.current,a!==null){switch(a.tag){case 31:case 13:case 19:return La===null?jf():a.alternate===null&&Gt===0&&(Gt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Ff?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Mm(t,n,i)),!1;case 22:return a.flags|=65536,n===Ff?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Mm(t,n,i)),!1}throw Error(j(435,a.tag))}return Mm(t,n,i),jf(),!1}if(Ke)return e=ma.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==Zm&&(t=Error(j(422),{cause:n}),Ql(yn(t,a)))):(n!==Zm&&(e=Error(j(423),{cause:n}),Ql(yn(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=yn(n,a),i=rg(t.stateNode,n,i),hm(t,i),Gt!==4&&(Gt=2)),!1;var s=Error(j(520),{cause:n});if(s=yn(s,a),ql===null?ql=[s]:ql.push(s),Gt!==4&&(Gt=2),e===null)return!0;n=yn(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=rg(a.stateNode,n,t),hm(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ms===null||!Ms.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=CM(i),bM(i,t,a,n),hm(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var vx=Error(j(461)),Jt=!1;function $t(t,e,a,n){e.child=t===null?z_(e,null,a,n):mr(e,t.child,a,n)}function Zv(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return hr(e),n=lx(t,e,a,r,s,i),o=ux(),t!==null&&!Jt?(cx(t,e,i),Fi(t,e,i)):(Ke&&o&&cd(e),e.flags|=1,$t(t,e,n,i),e.child)}function Kv(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!$g(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,AM(t,e,s,n,i)):(t=hf(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!_x(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:Kl,a(r,n)&&t.ref===e.ref)return Fi(t,e,i)}return e.flags|=1,t=Di(s,n),t.ref=e.ref,t.return=e,e.child=t}function AM(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(Kl(s,n)&&t.ref===e.ref)if(Jt=!1,e.pendingProps=n=s,_x(t,i))(t.flags&131072)!==0&&(Jt=!0);else return e.lanes=t.lanes,Fi(t,e,i)}return og(t,e,a,n,i)}function TM(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return Jv(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&mf(e,s!==null?s.cachePool:null),s!==null?Fv(e,s):eg(),G_(e);else return n=e.lanes=536870912,Jv(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(mf(e,s.cachePool),Fv(e,s),_s(),e.memoizedState=null):(t!==null&&mf(e,null),eg(),_s());return $t(t,e,i,a),e.child}function Hl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Jv(t,e,a,n,i){var s=ax();return s=s===null?null:{parent:Kt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&mf(e,null),eg(),G_(e),t!==null&&dr(t,e,n,!0),e.childLanes=i,null}function Sf(t,e){return e=gd({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Qv(t,e,a){return mr(e,t.child,null,a),t=Sf(e,e.pendingProps),t.flags|=2,ja(e),e.memoizedState=null,t}function x1(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Ke){if(n.mode==="hidden")return t=Sf(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Hl(null,t);if(tg(e),(t=Et)?(t=TL(t,_n),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:As!==null?{id:si,overflow:ri}:null,retryLane:536870912,hydrationErrors:null},a=D_(t),a.return=e,e.child=a,la=e,Et=null)):t=null,t===null)throw Ts(e);return e.lanes=536870912,null}return Sf(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(tg(e),i)if(e.flags&256)e.flags&=-257,e=Qv(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(j(558));else if(Jt||dr(t,e,a,!1),i=(a&t.childLanes)!==0,Jt||i){if(Is.current===null){if(n=Ct,n!==null&&(r=n_(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,Mr(t,r),qa(n,t,r),vx;jf()}e=Qv(t,e,a)}else t=s.treeContext,Et=Mn(r.nextSibling),la=e,Ke=!0,xs=null,_n=!1,t!==null&&U_(e,t),e=Sf(e,n),e.flags|=134221824;return e}return t=Di(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Xr(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(j(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function og(t,e,a,n,i){return hr(e),a=lx(t,e,a,n,void 0,i),n=ux(),t!==null&&!Jt?(cx(t,e,i),Fi(t,e,i)):(Ke&&n&&cd(e),e.flags|=1,$t(t,e,a,i),e.child)}function jv(t,e,a,n,i,s){return hr(e),e.updateQueue=null,a=q_(e,n,a,i),V_(t),n=ux(),t!==null&&!Jt?(cx(t,e,s),Fi(t,e,s)):(Ke&&n&&cd(e),e.flags|=1,$t(t,e,a,s),e.child)}function $v(t,e,a,n,i){if(hr(e),e.stateNode===null){var s=no,r=a.contextType;typeof r=="object"&&r!==null&&(s=fa(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=sg,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},ix(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?fa(r):no,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(mm(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&sg.enqueueReplaceState(s,s.state,null),zl(e,n,s,i),Fl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=xr(a,o);s.props=l;var u=s.context,f=a.contextType;r=no,typeof f=="object"&&f!==null&&(r=fa(f));var p=a.getDerivedStateFromProps;f=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&Xv(e,s,n,r),ls=!1;var c=e.memoizedState;s.state=c,zl(e,n,s,i),Fl(),u=e.memoizedState,o||c!==u||ls?(typeof p=="function"&&(mm(e,a,p,n),u=e.memoizedState),(l=ls||Wv(e,a,l,n,c,u,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,jm(t,e),r=e.memoizedProps,f=xr(a,r),s.props=f,p=e.pendingProps,c=s.context,u=a.contextType,l=no,typeof u=="object"&&u!==null&&(l=fa(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||c!==l)&&Xv(e,s,n,l),ls=!1,c=e.memoizedState,s.state=c,zl(e,n,s,i),Fl();var h=e.memoizedState;r!==p||c!==h||ls||t!==null&&t.dependencies!==null&&Bf(t.dependencies)?(typeof o=="function"&&(mm(e,a,o,n),h=e.memoizedState),(f=ls||Wv(e,a,f,n,c,h,l)||t!==null&&t.dependencies!==null&&Bf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=h),s.props=n,s.state=h,s.context=l,n=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Xr(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=mr(e,t.child,null,i),e.child=mr(e,null,a,i)):$t(t,e,a,i),e.memoizedState=s.state,t=e.child):t=Fi(t,e,i),t}function ey(t,e,a,n){return fr(),e.flags|=256,$t(t,e,a,n),e.child}var lg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ug(t){return{baseLanes:t,cachePool:N_()}}function cg(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=en),t}function IM(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(ha.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(Ke){if(i?ys(e):_s(),(t=Et)?(t=TL(t,_n),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:As!==null?{id:si,overflow:ri}:null,retryLane:536870912,hydrationErrors:null},a=D_(t),a.return=e,e.child=a,la=e,Et=null)):t=null,t===null)throw Ts(e);return Px(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(_s(),i=e.mode,s=gd({mode:"hidden",children:s},i),n=or(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=ug(a),n.childLanes=cg(t,r,a),e.memoizedState=lg,Hl(null,n)):(ys(e),yx(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return S1(t,e,s,r,n,l,o,a)}return i?(_s(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=Di(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=Di(l,i):(i=or(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,Hl(null,n),n=e.child,i=t.child.memoizedState,i===null?i=ug(a):(s=i.cachePool,s!==null?(o=Kt._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=N_(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=cg(t,r,a),e.memoizedState=lg,Hl(t.child,n)):(ys(e),a=t.child,t=a.sibling,a=Di(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function yx(t,e){return e=gd({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function gd(t,e){return t=Va(22,t,null,e),t.lanes=0,t}function jc(t,e,a){return mr(e,t.child,null,a),t=yx(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function S1(t,e,a,n,i,s,r,o){if(a)return e.flags&256?(ys(e),e.flags&=-257,jc(t,e,o)):e.memoizedState!==null?(_s(),e.child=t.child,e.flags|=128,null):(_s(),s=i.fallback,r=e.mode,i=gd({mode:"visible",children:i.children},r),s=or(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,mr(e,t.child,null,o),i=e.child,i.memoizedState=ug(o),i.childLanes=cg(t,n,o),e.memoizedState=lg,Hl(null,i));if(ys(e),Px(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(j(419)),i.stack="",i.digest=n,Ql({value:i,source:null,stack:null})),jc(t,e,o)}if(Jt||dr(t,e,o,!1),n=(o&t.childLanes)!==0,Jt||n){if(Is.current!==null)return jc(t,e,o);if(n=Ct,n!==null&&(i=n_(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,Mr(t,i),qa(n,t,i),vx;return Og(s)||jf(),jc(t,e,o)}return Og(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,Et=Mn(s.nextSibling),la=e,Ke=!0,xs=null,_n=!1,t!==null&&U_(e,t),e=yx(e,i.children),e.flags|=134221824,e)}function ty(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),pf(t.return,e,a)}function ay(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&kf(a)===null&&(e=t),t=t.sibling}return e}function $c(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function gm(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function fg(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=ha.current;if(e.flags&128)return $l(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,$l(e,r),i==="backwards"&&t!==null?(gm(t),$t(t,e,n,a),gm(t)):$t(t,e,n,a),n=Ke?Jl:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ty(t,a,e);else if(t.tag===19)ty(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=ay(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,gm(e)),$c(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&kf(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}$c(e,!0,a,null,s,n);break;case"together":$c(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=ay(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),$c(e,!1,i,a,s,n)}return e.child}function ny(t,e,a){var n=e.pendingProps;return ds(e,e.type,n.value),$t(t,e,n.children,a),e.child}function Fi(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Es|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(dr(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(j(153));if(e.child!==null){for(t=e.child,a=Di(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Di(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function _x(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Bf(t)))}function v1(t,e,a){switch(e.tag){case 3:wf(e,e.stateNode.containerInfo),ds(e,Kt,t.memoizedState.cache),fr();break;case 27:case 5:Fm(e);break;case 4:wf(e,e.stateNode.containerInfo);break;case 10:ds(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,tg(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return ys(e),e.flags|=128,null;n=dr(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?IM(t,e,a):(ys(e),t=Fi(t,e,a),t!==null?t.sibling:null)}ys(e);break;case 19:if(e.flags&128)return fg(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(dr(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return fg(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),$l(e,ha.current),n)break;return null;case 22:return e.lanes=0,TM(t,e,a,e.pendingProps);case 24:ds(e,Kt,t.memoizedState.cache)}return Fi(t,e,a)}function wM(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Jt=!0;else{if(!_x(t,a)&&(e.flags&128)===0)return Jt=!1,v1(t,e,a);Jt=(t.flags&131072)!==0}else Jt=!1,Ke&&(e.flags&1048576)!==0&&P_(e,Jl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=ar(e.elementType),e.type=t,typeof t=="function")$g(t)?(n=xr(t,n),e.tag=1,e=$v(null,e,t,n,a)):(e.tag=0,e=og(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===kg){e.tag=11,e=Zv(null,e,t,n,a);break e}else if(i===Hg){e.tag=14,e=Kv(null,e,t,n,a);break e}else if(i===ni){e.tag=10,e.type=t,e=ny(null,e,a);break e}}throw e=Nm(t)||t,Error(j(306,e,""))}}return e;case 0:return og(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=xr(n,e.pendingProps),$v(t,e,n,i,a);case 3:e:{if(wf(e,e.stateNode.containerInfo),t===null)throw Error(j(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,jm(t,e),zl(e,n,null,a);var r=e.memoizedState;if(n=r.cache,ds(e,Kt,n),n!==s.cache&&Jm(e,[Kt],a,!0),Fl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=ey(t,e,n,a);break e}else if(n!==i){i=yn(Error(j(424)),e),Ql(i),e=ey(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Et=Mn(t.firstChild),la=e,Ke=!0,xs=null,_n=!0,a=z_(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(fr(),n===i){e=Fi(t,e,a);break e}$t(t,e,n,a)}e=e.child}return e;case 26:return Xr(t,e),t===null?(a=Ey(e.type,null,e.pendingProps,null))?e.memoizedState=a:Ke||(e.stateNode=SL(e.type,e.pendingProps,gs.current,e)):e.memoizedState=Ey(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Fm(e),t===null&&Ke&&(n=e.stateNode=IL(e.type,e.pendingProps,gs.current),la=e,_n=!0,i=Et,Ds(e.type)?(Ng=i,Et=Mn(n.firstChild)):Et=i),$t(t,e,e.pendingProps.children,a),Xr(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Ke&&((i=n=Et)&&(n=fw(n,e.type,e.pendingProps,_n),n!==null?(e.stateNode=n,la=e,Et=Mn(n.firstChild),_n=!1,i=!0):i=!1),i||Ts(e)),Fm(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,Dg(i,s)?n=null:r!==null&&Dg(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=lx(t,e,l1,null,null,a),Io._currentValue=i),Xr(t,e),$t(t,e,n,a),e.child;case 6:return t===null&&Ke&&((t=a=Et)&&(a=dw(a,e.pendingProps,_n),a!==null?(e.stateNode=a,la=e,Et=null,t=!0):t=!1),t||Ts(e)),null;case 13:return IM(t,e,a);case 4:return wf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=mr(e,null,n,a):$t(t,e,n,a),e.child;case 11:return Zv(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,Xr(t,e),$t(t,e,n,a),e.child;case 8:return $t(t,e,e.pendingProps.children,a),e.child;case 12:return $t(t,e,e.pendingProps.children,a),e.child;case 10:return ny(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,hr(e),i=fa(i),n=n(i),e.flags|=1,$t(t,e,n,a),e.child;case 14:return Kv(t,e,e.type,e.pendingProps,a);case 15:return AM(t,e,e.type,e.pendingProps,a);case 19:return fg(t,e,a);case 31:return x1(t,e,a);case 22:return TM(t,e,a,e.pendingProps);case 24:return hr(e),n=fa(Kt),t===null?(i=ax(),i===null&&(i=Ct,s=tx(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},ix(e),ds(e,Kt,i)):((t.lanes&a)!==0&&(jm(t,e),zl(e,null,null,a),Fl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),ds(e,Kt,n)):(n=s.cache,ds(e,Kt,n),n!==i.cache&&Jm(e,[Kt],a,!0))),$t(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:Ke&&cd(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:Xr(t,e),$t(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(j(156,e.tag))}function wi(t){t.flags|=4}function xm(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?Py(e,n):Py(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(iL())t.flags|=8192;else throw ur=Ff,nx}else t.flags&=-16777217}function iy(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!DL(e))if(iL())t.flags|=8192;else throw ur=Ff,nx}function ef(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?e_():536870912,t.lanes|=e,Mo|=e)}function Cl(t,e){if(!Ke)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function wt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function y1(t,e,a){var n=e.pendingProps;switch(ex(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wt(e),null;case 1:return wt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Pi(Kt),So(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(qr(e)?wi(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,dm())),wt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(wi(e),s!==null?(wt(e),iy(e,s)):(wt(e),xm(e,i,null,n,a))):s?s!==t.memoizedState?(wi(e),wt(e),iy(e,s)):(wt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&wi(e),wt(e),xm(e,i,t,n,a)),null;case 27:if(Ef(e),a=gs.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&wi(e);else{if(!n){if(e.stateNode===null)throw Error(j(166));return wt(e),e.subtreeFlags&=-33554433,null}t=oi.current,qr(e)?Rv(e,t):(t=IL(i,n,a),e.stateNode=t,wi(e))}return wt(e),e.subtreeFlags&=-33554433,null;case 5:if(Ef(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&wi(e);else{if(!n){if(e.stateNode===null)throw Error(j(166));return wt(e),e.subtreeFlags&=-33554433,null}if(s=oi.current,qr(e))Rv(e,s);else{var r=nu(gs.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[ca]=e,s[Xa]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(pa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&wi(e)}}return wt(e),e.subtreeFlags&=-33554433,xm(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&wi(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(j(166));if(t=gs.current,qr(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=la,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[ca]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||gL(t.nodeValue,a)),t||Ts(e,!0)}else t=nu(t).createTextNode(n),t[ca]=e,e.stateNode=t}return wt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=qr(e),a!==null){if(t===null){if(!n)throw Error(j(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(j(557));t[ca]=e}else fr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;wt(e),t=!1}else a=dm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(ja(e),e):(ja(e),null);if((e.flags&128)!==0)throw Error(j(558))}return wt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=qr(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(j(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(j(317));i[ca]=e}else fr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;wt(e),i=!1}else i=dm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(ja(e),e):(ja(e),null)}return ja(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),ef(e,e.updateQueue),wt(e),null);case 4:return So(),t===null&&Ex(e.stateNode.containerInfo),e.flags|=67108864,wt(e),null;case 10:return Pi(e.type),wt(e),null;case 19:if(rx(e),n=e.memoizedState,n===null)return wt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)Cl(n,!1);else{if(Gt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=kf(t),s!==null){for(e.flags|=128,Cl(n,!1),t=s.updateQueue,e.updateQueue=t,ef(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)R_(a,t),a=a.sibling;return $l(e,ha.current&1|2),Ke&&Ei(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&tn()>Jf&&(e.flags|=128,i=!0,Cl(n,!1),e.lanes=4194304)}else{if(!i)if(t=kf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,ef(e,t),Cl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!Ke)return wt(e),null}else 2*tn()-n.renderingStartTime>Jf&&a!==536870912&&(e.flags|=128,i=!0,Cl(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=tn(),t.sibling=null,s=ha.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||Ke?$l(e,s):(a=s,Rt(ma,e),Rt(ha,a),La===null&&(La=e)),Ke&&Ei(e,n.treeForkCount),t}return wt(e),null;case 22:case 23:return ja(e),sx(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(wt(e),e.subtreeFlags&6&&(e.flags|=8192)):wt(e),a=e.updateQueue,a!==null&&ef(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&da(lr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Pi(Kt),wt(e),null;case 25:return null;case 30:return e.flags|=33554432,wt(e),null}throw Error(j(156,e.tag))}function _1(t,e){switch(ex(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Pi(Kt),So(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Ef(e),null;case 31:if(e.memoizedState!==null){if(ja(e),e.alternate===null)throw Error(j(340));fr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ja(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(j(340));fr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return rx(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return So(),null;case 10:return Pi(e.type),null;case 22:case 23:return ja(e),sx(),t!==null&&da(lr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Pi(Kt),null;case 25:return null;default:return null}}function EM(t,e){switch(ex(e),e.tag){case 3:Pi(Kt),So();break;case 26:case 27:case 5:Ef(e);break;case 4:So();break;case 31:e.memoizedState!==null&&ja(e);break;case 13:ja(e);break;case 19:rx(e);break;case 10:Pi(e.type);break;case 22:case 23:ja(e),sx(),t!==null&&da(lr);break;case 24:Pi(Kt)}}function gu(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){St(e,e.return,o)}}function ws(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(f){St(i,l,f)}}}n=n.next}while(n!==s)}}catch(f){St(e,e.return,f)}}function RM(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{H_(e,a)}catch(n){St(t,t.return,n)}}}function DM(t,e,a){a.props=xr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){St(t,e,n)}}function ti(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=Oi(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=ML(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new on(t);Wa(t.child,!1,uw,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){St(t,e,o)}}function ua(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){St(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){St(t,e,i)}else a.current=null}function Wf(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)AL(t.stateNode,e[a])}function sy(t){for(var e=t.return;e!==null&&(Lx(e)&&AL(t.stateNode,e.stateNode),!Mx(e));)e=e.return}function Gl(t){for(var e=t.return;e!==null&&(Lx(e)&&cw(t.stateNode,e.stateNode),!Mx(e));)e=e.return}function Mx(t){return t.tag===5||t.tag===3||t.tag===27}function Lx(t){return t&&t.tag===7&&t.stateNode!==null}function dg(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){St(t,t.return,i)}}function Sm(t,e,a){try{var n=t.stateNode;W1(n,t.type,a,e),n[Xa]=e}catch(i){St(t,t.return,i)}}function PM(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ds(t.type)||t.tag===4}function vm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||PM(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ds(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hg(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=ii)),Wf(t,n),ot=!0;else if(i!==4&&(i===27&&(Wf(t,n),n=null,Ds(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(hg(t,e,a,n),t=t.sibling;t!==null;)hg(t,e,a,n),t=t.sibling}function Xf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),Wf(t,n),ot=!0;else if(i!==4&&(i===27&&(Wf(t,n),n=null,Ds(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Xf(t,e,a,n),t=t.sibling;t!==null;)Xf(t,e,a,n),t=t.sibling}function UM(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);pa(e,n,a),e[ca]=t,e[Xa]=a}catch(s){St(t,t.return,s)}}var Yf=!1,$a=null;function ry(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Yf=!0)}var ai=null;function oy(){var t=ai;return ai=null,t}var Ga=0;function Uo(t,e,a,n,i){return Ga=0,OM(t.child,e,a,n,i)}function OM(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=Pg(r);n.push(o),o.view&&(s=!0)}else s||Pg(r).view&&(s=!0);Yf=!0,vL(r,Ga===0?e:e+"_"+Ga,a),Ga++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||OM(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function ui(t,e){for(;t!==null;)t.tag===5?yL(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ui(t.child,e)),t=t.sibling}function vf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(vf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(j(544));var a=e.name;e=Hi(e.default,e.share),e!=="none"&&(Uo(t,a,e,null,!1)||ui(t.child,!1))}t=t.sibling}}function pg(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=Oi(n,a),s=Hi(n.default,a.paired?n.share:n.enter);s!=="none"?Uo(t,i,s,null,!1)?(vf(t),a.paired||e||Lo(t,n.onEnter)):ui(t.child,!1):vf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pg(t,e),t=t.sibling;else vf(t)}function mg(t){if($a!==null&&$a.size!==0){var e=$a;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=Hi(a.default,a.share);if(s!=="none"&&(Uo(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,Lo(t,a.onShare)):ui(t.child,!1)),e.delete(n),e.size===0)break}}}mg(t)}t=t.sibling}}}function gg(t){if(t.tag===30){var e=t.memoizedProps,a=Oi(e,t.stateNode),n=$a!==null?$a.get(a):void 0,i=Hi(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(Uo(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,$a.delete(a),Lo(t,e.onShare)):Lo(t,e.onExit):ui(t.child,!1)),$a!==null&&mg(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gg(t),t=t.sibling;else $a!==null&&mg(t)}function NM(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=Oi(e,t.stateNode);e=Hi(e.default,e.update),t.flags&=-5,e!=="none"&&Uo(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&NM(t);t=t.sibling}}function xg(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ui(t.child,!1))}xg(t)}t=t.sibling}}function yf(t){if(t.tag===30)t.stateNode.paired=null,ui(t.child,!1),xg(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yf(t),t=t.sibling;else xg(t)}function BM(t){for(t=t.child;t!==null;)t.tag===30?ui(t.child,!1):(t.subtreeFlags&33554432)!==0&&BM(t),t=t.sibling}function Cx(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Ga<s.length){var u=s[Ga],f=Pg(l);(u.view||f.view)&&(o=!0);var p;if(p=(t.flags&4)===0)if(f.clip)p=!0;else{p=u.rect;var c=f.rect;p=p.y!==c.y||p.x!==c.x||p.height!==c.height||p.width!==c.width}p&&(t.flags|=4),f.abs?f=!u.abs:(u=u.rect,f=f.rect,f=u.height!==f.height||u.width!==f.width),f&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&vL(l,Ga===0?a:a+"_"+Ga,i),o&&(t.flags&4)!==0||(ai===null&&(ai=[]),ai.push(l,Ga===0?n:n+"_"+Ga,e.memoizedProps)),Ga++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:Cx(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function FM(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=Oi(a,n),s=Hi(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(Q1)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;Ga=0,i=Cx(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||Lo(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&FM(t,e);t=t.sibling}}var sa=!1,ft=!1,jn=!1,ym=!1,ly=typeof WeakSet=="function"?WeakSet:Set,ra=null,$n=!1,Dl=!1,Zf=!1,Sg=!1;function M1(t,e,a){if(t=t.containerInfo,Eg=wo,t=L_(t),Jg(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,f=0,p=0,c=t,h=null;t:for(;;){for(var S;c!==n||s!==0&&c.nodeType!==3||(l=o+s),c!==r||i!==0&&c.nodeType!==3||(u=o+i),c.nodeType===3&&(o+=c.nodeValue.length),(S=c.firstChild)!==null;)h=c,c=S;for(;;){if(c===t)break t;if(h===n&&++f===s&&(l=o),h===r&&++p===i&&(u=o),(S=c.nextSibling)!==null)break;c=h,h=c.parentNode}c=S}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Rg={focusedElem:t,selectionRange:n},wo=!1,a=(a&335544064)===a,ra=e,e=a?9270:1024;ra!==null;){if(t=ra,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&gg(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&ry(t),tf(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&gg(n),tf(a);continue}else if(n!==null&&n.memoizedState!==null){a&&ry(t),tf(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,ra=n):(a&&NM(t),tf(a))}}$a=null}function tf(t){for(;ra!==null;){var e=ra,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=xr(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){St(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)Ug(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Ug(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Oi(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=Hi(i.default,i.update),i!=="none"&&Uo(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(j(163))}if(n=e.sibling,n!==null){n.return=e.return,ra=n;break}ra=e.return}}function zM(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ei(t,a),n&4&&gu(5,a);break;case 1:if(ei(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){St(a,a.return,r)}else{var i=xr(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){St(a,a.return,r)}}n&64&&RM(a),n&512&&ti(a,a.return);break;case 3:if(ei(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{H_(t,e)}catch(r){St(a,a.return,r)}}break;case 27:e===null&&n&4&&UM(a);case 26:case 5:ei(t,a),e===null&&n&4&&dg(a),n&512&&ti(a,a.return);break;case 12:ei(t,a);break;case 31:ei(t,a),n&4&&VM(t,a);break;case 13:ei(t,a),n&4&&qM(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=U1.bind(null,a),hw(t,a))));break;case 22:if(n=a.memoizedState!==null||sa,!n){var s=e!==null&&e.memoizedState!==null||ft;e=sa,i=ft,sa=n,(ft=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),On(t,a,n)):ei(t,a),sa=e,ft=i}break;case 30:ei(t,a),n&512&&ti(a,a.return);break;case 7:n&512&&ti(a,a.return);default:ei(t,a)}}function vg(t,e){for(t=t.child;t!==null;)kM(t,e),t=t.sibling}function kM(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){St(t,t.return,l)}yg(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,ot=!0}catch(l){St(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?Cy(o,!0):Cy(t.stateNode,!1)}catch(l){St(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&vg(t,e);break;default:vg(t,e)}}function yg(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:kM(a,n);break e;case 22:a.memoizedState===null&&yg(a,n);break e;default:yg(a,n)}}t=t.sibling}}function HM(t){var e=t.alternate;e!==null&&(t.alternate=null,HM(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&id(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Nt=null,ka=!1;function Un(t,e,a){for(a=a.child;a!==null;)GM(t,e,a),a=a.sibling}function GM(t,e,a){if(an&&typeof an.onCommitFiberUnmount=="function")try{an.onCommitFiberUnmount(uu,a)}catch{}switch(a.tag){case 26:ft||ua(a,e),Un(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ft&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ft||ua(a,e),Gl(a);var n=Nt,i=ka;Ds(a.type)&&(Nt=a.stateNode,ka=!1),Un(t,e,a),wL(a.stateNode,a.type,a.memoizedProps),Nt=n,ka=i;break;case 5:ft||ua(a,e),Gl(a);case 6:if(a.tag===6&&Gl(a),n=Nt,i=ka,Nt=null,Un(t,e,a),Nt=n,ka=i,Nt!==null)if(ka)try{(Nt.nodeType===9?Nt.body:Nt.nodeName==="HTML"?Nt.ownerDocument.body:Nt).removeChild(a.stateNode),ot=!0}catch(s){St(a,e,s)}else try{Nt.removeChild(a.stateNode),ot=!0}catch(s){St(a,e,s)}break;case 18:Nt!==null&&(ka?(t=Nt,Ly(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Eo(t)):Ly(Nt,a.stateNode));break;case 4:n=Nt,i=ka,Nt=a.stateNode.containerInfo,ka=!0,Un(t,e,a),Nt=n,ka=i;break;case 0:case 11:case 14:case 15:ws(2,a,e),ft||ws(4,a,e),Un(t,e,a);break;case 1:ft||(ua(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&DM(a,e,n)),Un(t,e,a);break;case 21:Un(t,e,a);break;case 22:ft=(n=ft)||a.memoizedState!==null,Un(t,e,a),ft=n;break;case 30:ua(a,e),Un(t,e,a);break;case 7:ft||ua(a,e),Un(t,e,a);break;default:Un(t,e,a)}}function VM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Eo(t)}catch(a){St(e,e.return,a)}}}function qM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Eo(t)}catch(a){St(e,e.return,a)}}function L1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new ly),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new ly),e;default:throw Error(j(435,t.tag))}}function af(t,e){var a=L1(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=O1.bind(null,t,n);n.then(i,i)}})}function Ra(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(Ds(l.type)){Nt=l.stateNode,ka=!1;break e}break;case 5:Nt=l.stateNode,ka=!1;break e;case 3:case 4:Nt=l.stateNode.containerInfo,ka=!0;break e}l=l.return}if(Nt===null)throw Error(j(160));GM(r,o,s),Nt=null,ka=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)WM(e,t,a),e=e.sibling}var Nn=null;function WM(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}Ra(e,t,a),Da(t),i&4&&(ws(3,t,t.return),gu(3,t),ws(5,t,t.return));break;case 1:Ra(e,t,a),Da(t),i&512&&(ft||n===null||ua(n,n.return)),i&64&&sa&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=Nn,Ra(e,t,a),Da(t),i&512&&(ft||n===null||ua(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(sa)t.stateNode=SL(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[du]||n[ca]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),pa(n,e,a),n[ca]=t,oa(n),e=n;break e;case"link":if(s=Dy("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),pa(n,e,a),i.head.appendChild(n);break;case"meta":if(s=Dy("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),pa(n,e,a),i.head.appendChild(n);break;default:throw Error(j(468,e))}n[ca]=t,oa(n),e=n}t.stateNode=e}else sa||Bg(s,t.type,t.stateNode);else t.stateNode=Ry(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||ft||e.parentNode.removeChild(e)):i.count--,a===null?sa||Bg(s,t.type,t.stateNode):Ry(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Sm(t,t.memoizedProps,n.memoizedProps);break;case 27:Ra(e,t,a),Da(t),i&512&&(ft||n===null||ua(n,n.return)),n!==null&&i&4&&Sm(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=jn,jn=!1,Ra(e,t,a),jn=s,Da(t),i&512&&(ft||n===null||ua(n,n.return)),t.flags&32){e=t.stateNode;try{yo(e,""),ot=!0}catch(f){St(t,t.return,f)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,Sm(t,e,n!==null?n.memoizedProps:e)),i&1024&&(ym=!0);break;case 6:if(Ra(e,t,a),Da(t),i&4){if(t.stateNode===null)throw Error(j(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,ot=!0}catch(f){St(t,t.return,f)}}break;case 3:if(ot=!1,Cf=null,s=Nn,Nn=iu(e.containerInfo),Ra(e,t,a),Nn=s,Da(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Eo(e.containerInfo)}catch(f){St(t,t.return,f)}ym&&(ym=!1,XM(t)),ot=!1;break;case 4:i=jn,jn=sa,n=pv(),s=Nn,Nn=iu(t.stateNode.containerInfo),Ra(e,t,a),Da(t),Nn=s,ot&&Dl&&(Zf=!0),ot=n,jn=i;break;case 12:Ra(e,t,a),Da(t);break;case 31:Ra(e,t,a),Da(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,af(t,e)));break;case 13:Ra(e,t,a),Da(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(xd=tn()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,af(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=sa,l=ft,u=jn;sa=o||s,jn=u||s,ft=l||r,Ra(e,t,a),ft=l,jn=u,sa=o,Da(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||sa||ft||(e=r||ft,a=sa,n=ft,sa=s||sa,ft=e,rs(t,2),sa=a,ft=n),!s&&jn||vg(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,af(t,a))));break;case 19:Ra(e,t,a),Da(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,af(t,e)));break;case 30:i&512&&(ft||n===null||ua(n,n.return)),i=pv(),s=Dl,r=(a&335544064)===a,o=t.memoizedProps,Dl=r&&Hi(o.default,o.update)!=="none",Ra(e,t,a),Da(t),r&&n!==null&&ot&&(t.flags|=4),Dl=s,ot=i;break;case 21:break;case 7:i&512&&(ft||n===null||ua(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:Ra(e,t,a),Da(t)}}function Da(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(PM(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(Lx(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(Mx(i))break;i=i.return}var r=n;if(a==null)throw Error(j(160));switch(a.tag){case 27:var o=a.stateNode,l=vm(t);Xf(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(yo(u,""),a.flags&=-33);var f=vm(t);Xf(t,f,u,r);break;case 3:case 4:var p=a.stateNode.containerInfo,c=vm(t);hg(t,c,p,r);break;default:throw Error(j(161))}}catch(h){St(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function XM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;XM(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,wo=!0,e.reset(),wo=!1),t=t.sibling}}function Wr(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)YM(e,t),e=e.sibling;else FM(e,!1)}function YM(t,e){var a=t.alternate;if(a===null)pg(t,!1);else switch(t.tag){case 3:if(Sg=$n=!1,oy(),Wr(e,t),!$n&&!Zf){if(t=ai,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];yL(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sg=!0}ai=null;break;case 5:Wr(e,t);break;case 4:n=$n,$n=!1,Wr(e,t),$n&&(Zf=!0),$n=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?pg(t,!1):Wr(e,t));break;case 30:n=$n,i=oy(),$n=!1,Wr(e,t),$n&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=Oi(s,r),r=Oi(a.memoizedProps,r);var o=Hi(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,Ga=0,e=Cx(t,a,e,r,o,s,!0),Ga!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Lo(t,t.memoizedProps.onUpdate),ai=i):i!==null&&(i.push.apply(i,ai),ai=i),$n=(t.flags&32)!==0?!0:n;break;default:Wr(e,t)}}function ei(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)zM(t,e.alternate,e),e=e.sibling}function rs(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:ws(4,a,a.return),rs(a,n);break;case 1:ua(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&DM(a,a.return,i),rs(a,n);break;case 27:(n&2)!==0&&wL(a.stateNode,a.type,a.memoizedProps);case 5:ua(a,a.return),a.tag!==5&&a.tag!==27||Gl(a),rs(a,n);break;case 6:Gl(a);break;case 26:ua(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||ft||i.parentNode.removeChild(i),rs(a,n);break;case 22:a.memoizedState===null&&rs(a,n);break;case 30:ua(a,a.return),rs(a,n);break;case 7:ua(a,a.return);default:rs(a,n)}t=t.sibling}}function On(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:On(i,s,a),gu(4,s);break;case 1:if(On(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(f){St(n,n.return,f)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)k_(u[i],l)}catch(f){St(n,n.return,f)}}o&&r&64&&RM(s),ti(s,s.return);break;case 27:(a&2)!==0&&UM(s);case 5:s.tag!==5&&s.tag!==27||sy(s),On(i,s,a),o&&n===null&&r&4&&dg(s),ti(s,s.return);break;case 6:sy(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||sa||Bg(iu(l.ownerDocument),s.type,l),On(i,s,a),o&&n===null&&r&4&&dg(s),ti(s,s.return);break;case 12:On(i,s,a);break;case 31:On(i,s,a),o&&r&4&&VM(i,s);break;case 13:On(i,s,a),o&&r&4&&qM(i,s);break;case 22:s.memoizedState===null&&On(i,s,a),ti(s,s.return);break;case 30:On(i,s,a),ti(s,s.return);break;case 7:ti(s,s.return);default:On(i,s,a)}e=e.sibling}}function bx(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&pu(a))}function Ax(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&pu(t))}function mn(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)ZM(t,e,a,n),e=e.sibling;else i&&BM(e)}function ZM(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&yf(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:mn(t,e,a,n),s&2048&&gu(9,e);break;case 1:mn(t,e,a,n);break;case 3:mn(t,e,a,n),i&&Sg&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&pu(s)));break;case 12:if(s&2048){mn(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){St(e,e.return,u)}}else mn(t,e,a,n);break;case 31:mn(t,e,a,n);break;case 13:mn(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&yf(o),r._visibility&2?mn(t,e,a,n):Vl(t,e)):(i&&o!==null&&o.memoizedState!==null&&yf(e),r._visibility&2?mn(t,e,a,n):(r._visibility|=2,Yr(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&bx(o,e);break;case 24:mn(t,e,a,n),s&2048&&Ax(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(ui(s.child,!0),ui(e.child,!0))),mn(t,e,a,n);break;default:mn(t,e,a,n)}}function Yr(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Yr(s,r,o,l,i),gu(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Yr(s,r,o,l,i):Vl(s,r):(f._visibility|=2,Yr(s,r,o,l,i)),i&&u&2048&&bx(r.alternate,r);break;case 24:Yr(s,r,o,l,i),i&&u&2048&&Ax(r.alternate,r);break;default:Yr(s,r,o,l,i)}e=e.sibling}}function Vl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Vl(a,n),i&2048&&bx(n.alternate,n);break;case 24:Vl(a,n),i&2048&&Ax(n.alternate,n);break;default:Vl(a,n)}e=e.sibling}}var nr=8192;function er(t,e,a){if(t.subtreeFlags&nr)for(t=t.child;t!==null;)KM(t,e,a),t=t.sibling}function KM(t,e,a){switch(t.tag){case 26:er(t,e,a),t.flags&nr&&(t.memoizedState!==null?Tw(a,Nn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Uy(a,t)));break;case 5:er(t,e,a),t.flags&nr&&(t=t.stateNode,(e&335544128)===e&&Uy(a,t));break;case 3:case 4:var n=Nn;Nn=iu(t.stateNode.containerInfo),er(t,e,a),Nn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=nr,nr=16777216,er(t,e,a),nr=n):er(t,e,a));break;case 30:if((t.flags&nr)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,$a===null&&($a=new Map),$a.set(n,i)}er(t,e,a);break;default:er(t,e,a)}}function JM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function bl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ra=n,jM(n,t)}JM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)QM(t),t=t.sibling}function QM(t){switch(t.tag){case 0:case 11:case 15:bl(t),t.flags&2048&&ws(9,t,t.return);break;case 3:bl(t);break;case 12:bl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,_f(t)):bl(t);break;default:bl(t)}}function _f(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ra=n,jM(n,t)}JM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ws(8,e,e.return),_f(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,_f(e));break;default:_f(e)}t=t.sibling}}function jM(t,e){for(;ra!==null;){var a=ra;switch(a.tag){case 0:case 11:case 15:ws(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:pu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ra=n;else e:for(a=t;ra!==null;){n=ra;var i=n.sibling,s=n.return;if(HM(n),n===a){ra=null;break e}if(i!==null){i.return=s,ra=i;break e}ra=s}}}var C1={getCacheForType:function(t){var e=fa(Kt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return fa(Kt).controller.signal}},b1=typeof WeakMap=="function"?WeakMap:Map,ut=0,Ct=null,et=null,at=0,gt=0,Ja=null,hs=!1,Oo=!1,Tx=!1,zi=0,Gt=0,Es=0,cr=0,Kf=0,en=0,Mo=0,ql=null,Ha=null,_g=!1,xd=0,$M=0,Jf=1/0,Qf=null,Ms=null,Bt=0,Fn=null,Sr=null,li=0,Mg=0,Lg=null,eL=null,mo=null,go=null,xo=null,Wl=0,Mf=null;function sn(){return(ut&2)!==0&&at!==0?at&-at:ke.T!==null?wx():i_()}function tL(){if(en===0)if((at&536870912)===0||Ke){var t=Vc;Vc<<=1,(Vc&3932160)===0&&(Vc=262144),en=t}else en=536870912;return t=ma.current,t!==null&&(t.flags|=32),en}function Lo(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=ML(Oi(t.memoizedProps,a))),go===null&&(go=[]),go.push(e.bind(null,n))}}function qa(t,e,a){(t===Ct&&(gt===2||gt===9)||t.cancelPendingCommit!==null)&&(Co(t,0),ps(t,at,en,!1)),fu(t,a),((ut&2)===0||t!==Ct)&&(t===Ct&&((ut&2)===0&&(cr|=a),Gt===4&&ps(t,at,en,!1)),fi(t))}function aL(t,e,a){if((ut&6)!==0)throw Error(j(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||cu(t,e),i=n?I1(t,e):_m(t,e,!0),s=n;do{if(i===0){Oo&&!n&&ps(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!A1(a)){i=_m(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=ql;var l=o.current.memoizedState.isDehydrated;if(l&&(Co(o,r).flags|=256),r=_m(o,r,!1),r!==2&&r!==6){if(Tx&&!l){o.errorRecoveryDisabledLanes|=s,cr|=s,i=4;break e}s=Ha,Ha=i,s!==null&&(Ha===null?Ha=s:Ha.push.apply(Ha,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){Co(t,0),ps(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(j(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:ps(n,e,en,!hs);break e;case 2:Ha=null;break;case 3:case 5:break;default:throw Error(j(329))}if((e&62914560)===e&&(i=xd+300-tn(),10<i)){if(ps(n,e,en,!hs),nd(n,0,!0)!==0)break e;li=e,n.timeoutHandle=Rx(uy.bind(null,n,a,Ha,Qf,_g,e,en,cr,Mo,hs,s,"Throttled",-0,0),i);break e}uy(n,a,Ha,Qf,_g,e,en,cr,Mo,hs,s,null,-0,0)}}break}while(!0);fi(t)}function uy(t,e,a,n,i,s,r,o,l,u,f,p,c,h){t.timeoutHandle=-1;var S=e.subtreeFlags,_=(s&335544064)===s;if(p=null,(_||S&8192||(S&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ii},$a=null,KM(e,s,p),_&&(S=p,_=t.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(S.count++,S.waitingForViewTransition=!0,S=su.bind(S),_.finished.then(S,S))),S=(s&62914560)===s?xd-tn():(s&4194048)===s?$M-tn():0,S=Iw(p,S),S!==null)){li=s,t.cancelPendingCommit=S(fy.bind(null,t,e,s,a,n,i,r,o,l,u,f,p,null,c,h)),ps(t,s,r,!u);return}fy(t,e,s,a,n,i,r,o,l,u,f,p)}function A1(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!rn(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ps(t,e,a,n){e=$y(t,e),e&=~Kf,e&=~cr,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-nn(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&t_(t,a,e)}function Sd(){return(ut&6)===0?(xu(0,!1),!1):!0}function Ix(){if(et!==null){if(gt===0)var t=et.return;else t=et,Ri=Lr=null,fx(t),fo=null,jl=0,t=et;for(;t!==null;)EM(t.alternate,t),t=t.return;et=null}}function Co(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Z1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),li=0,Ix(),Ct=t,et=a=Di(t.current,null),at=e,gt=0,Ja=null,hs=!1,Oo=cu(t,e),Tx=!1,Mo=en=Kf=cr=Es=Gt=0,Ha=ql=null,_g=!1,zi=$y(t,e),ld(),a}function nL(t,e){qe=null,ke.H=Vf,e===Po||e===fd?(e=Nv(),gt=3):e===nx?(e=Nv(),gt=4):gt=e===vx?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ja=e,et===null&&(Gt=1,qf(t,yn(e,t.current)))}function iL(){var t=ma.current;return t===null?!0:(at&4194048)===at?La===null:(at&62914560)===at||(at&536870912)!==0?t===La:!1}function sL(){var t=ke.H;return ke.H=Vf,t===null?Vf:t}function rL(){var t=ke.A;return ke.A=C1,t}function jf(){Gt=4,hs||(at&4194048)!==at&&ma.current!==null||(Oo=!0),(Es&134217727)===0&&(cr&134217727)===0||Ct===null||ps(Ct,at,en,!1)}function _m(t,e,a){var n=ut;ut|=2;var i=sL(),s=rL();(Ct!==t||at!==e)&&(Qf=null,Co(t,e)),e=!1;var r=Gt;e:do try{if(gt!==0&&et!==null){var o=et,l=Ja;switch(gt){case 8:Ix(),r=6;break e;case 3:case 2:case 9:case 6:ma.current===null&&(e=!0);var u=gt;if(gt=0,Ja=null,ro(t,o,l,u),a&&Oo){r=0;break e}break;default:u=gt,gt=0,Ja=null,ro(t,o,l,u)}}T1(),r=Gt;break}catch(f){nL(t,f)}while(!0);return e&&t.shellSuspendCounter++,Ri=Lr=null,ut=n,ke.H=i,ke.A=s,et===null&&(Ct=null,at=0,ld()),r}function T1(){for(;et!==null;)oL(et)}function I1(t,e){var a=ut;ut|=2;var n=sL(),i=rL();Ct!==t||at!==e?(Qf=null,Jf=tn()+500,Co(t,e)):Oo=cu(t,e);e:do try{if(gt!==0&&et!==null){e=et;var s=Ja;t:switch(gt){case 1:gt=0,Ja=null,ro(t,e,s,1);break;case 2:case 9:if(Ov(s)){gt=0,Ja=null,cy(e);break}e=function(){gt!==2&&gt!==9||Ct!==t||(gt=7),fi(t)},s.then(e,e);break e;case 3:gt=7;break e;case 4:gt=5;break e;case 7:Ov(s)?(gt=0,Ja=null,cy(e)):(gt=0,Ja=null,ro(t,e,s,7));break;case 5:var r=null;switch(et.tag){case 26:r=et.memoizedState;case 5:case 27:var o=et;if(r?DL(r):o.stateNode.complete){gt=0,Ja=null;var l=o.sibling;if(l!==null)et=l;else{var u=o.return;u!==null?(et=u,vd(u)):et=null}break t}}gt=0,Ja=null,ro(t,e,s,5);break;case 6:gt=0,Ja=null,ro(t,e,s,6);break;case 8:Ix(),Gt=6;break e;default:throw Error(j(462))}}w1();break}catch(f){nL(t,f)}while(!0);return Ri=Lr=null,ke.H=n,ke.A=i,ut=a,et!==null?0:(Ct=null,at=0,ld(),Gt)}function w1(){for(;et!==null&&!XT();)oL(et)}function oL(t){var e=wM(t.alternate,t,zi);t.memoizedProps=t.pendingProps,e===null?vd(t):et=e}function cy(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=jv(a,e,e.pendingProps,e.type,void 0,at);break;case 11:e=jv(a,e,e.pendingProps,e.type.render,e.ref,at);break;case 5:fx(e);var n=e;n===la&&(Ke?(Nf(n),n.tag===5&&n.stateNode!=null&&(Et=n.stateNode)):(Nf(n),Ke=!0));default:EM(a,e),e=et=R_(e,zi),e=wM(a,e,zi)}t.memoizedProps=t.pendingProps,e===null?vd(t):et=e}function ro(t,e,a,n){Ri=Lr=null,fx(e),fo=null,jl=0;var i=e.return;try{if(g1(t,i,e,a,at)){Gt=1,qf(t,yn(a,t.current)),et=null;return}}catch(s){if(i!==null)throw et=i,s;Gt=1,qf(t,yn(a,t.current)),et=null;return}e.flags&32768?(Ke||n===1?t=!0:Oo||(at&536870912)!==0?t=!1:(hs=t=!0,(n===2||n===9||n===3||n===6)&&(n=ma.current,n!==null&&n.tag===13&&(n.flags|=16384))),lL(e,t)):vd(e)}function vd(t){var e=t;do{if((e.flags&32768)!==0){lL(e,hs);return}t=e.return;var a=y1(e.alternate,e,zi);if(a!==null){et=a;return}if(e=e.sibling,e!==null){et=e;return}et=e=t}while(e!==null);Gt===0&&(Gt=5)}function lL(t,e){do{var a=_1(t.alternate,t);if(a!==null){a.flags&=32767,et=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){et=t;return}et=t=a}while(t!==null);Gt=6,et=null}function fy(t,e,a,n,i,s,r,o,l,u,f,p){t.cancelPendingCommit=null;do yd();while(Bt!==0);if((ut&6)!==0)throw Error(j(327));if(e!==null){if(e===t.current)throw Error(j(177));t===Ct&&(et=Ct=null,at=0),Sr=e,Fn=t,li=a,Lg=i,eL=n,E1(t,e,a,r,o,l,p)}}function E1(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(Mg=o,o|=Qg,aI(t,a,o,n,i,s),go=null,(a&335544064)===a?(xo=i1(t),n=10262):(xo=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,N1(Rf,function(){return Tg(),null})):(t.callbackNode=null,t.callbackPriority=0),Yf=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=ke.T,ke.T=null,i=ct.p,ct.p=2,s=ut,ut|=4;try{M1(t,e,a)}finally{ut=s,ct.p=i,ke.T=n}}Bt=1,Yf?mo=ew(r,t.containerInfo,xo,Cg,bg,D1,Ag,Tg,R1,null,null):(Cg(),bg(),Ag())}function R1(t){if(Bt!==0){var e=Fn.onRecoverableError;e(t,{componentStack:null})}}function D1(){Bt===3&&(Bt=0,YM(Sr,Fn),Bt=4)}function Cg(){if(Bt===1){Bt=0;var t=Fn,e=Sr,a=li,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=ke.T,ke.T=null;var i=ct.p;ct.p=2;var s=ut;ut|=4;try{Dl=Zf=!1,WM(e,t,a),a=Rg;var r=L_(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&M_(o.ownerDocument.documentElement,o)){if(l!==null&&Jg(o)){var u=l.start,f=l.end;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,c=p&&p.defaultView||window;if(c.getSelection){var h=c.getSelection(),S=o.textContent.length,_=Math.min(l.start,S),x=l.end===void 0?_:Math.min(l.end,S);!h.extend&&_>x&&(r=x,x=_,_=r);var d=Tv(o,_),g=Tv(o,x);if(d&&g&&(h.rangeCount!==1||h.anchorNode!==d.node||h.anchorOffset!==d.offset||h.focusNode!==g.node||h.focusOffset!==g.offset)){var y=p.createRange();y.setStart(d.node,d.offset),h.removeAllRanges(),_>x?(h.addRange(y),h.extend(g.node,g.offset)):(y.setEnd(g.node,g.offset),h.addRange(y))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var v=p[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}wo=!!Eg,Rg=Eg=null}finally{ut=s,ct.p=i,ke.T=n}}t.current=e,Bt=2}}function bg(){if(Bt===2){Bt=0;var t=Fn,e=Sr,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=ke.T,ke.T=null;var n=ct.p;ct.p=2;var i=ut;ut|=4;try{zM(t,e.alternate,e)}finally{ut=i,ct.p=n,ke.T=a}}Bt=3}}function Ag(){if(Bt===4||Bt===3){Bt=0;var t=mo;mo=null,YT();var e=Fn,a=Sr,n=li,i=eL,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?Bt=5:(Bt=0,Sr=Fn=null,uL(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(Ms=null),qg(n),a=a.stateNode,an&&typeof an.onCommitFiberRoot=="function")try{an.onCommitFiberRoot(uu,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=ke.T,s=ct.p,ct.p=2,ke.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{ke.T=a,ct.p=s}}if(i=go,r=xo,xo=null,i!==null&&(go=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(li&3)!==0&&yd(),fi(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===Mf?Wl++:(Wl=0,Mf=e):(Wl=0,Mf=null),xu(0,!1)}}function uL(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,pu(e)))}function yd(){return mo!==null&&(mo.skipTransition(),mo=null),Cg(),bg(),Ag(),Tg()}function Tg(){if(Bt!==5)return!1;var t=Fn,e=Mg;Mg=0;var a=qg(li),n=ke.T,i=ct.p;try{ct.p=32>a?32:a,ke.T=null,a=Lg,Lg=null;var s=Fn,r=li;if(Bt=0,Sr=Fn=null,li=0,(ut&6)!==0)throw Error(j(331));var o=ut;if(ut|=4,QM(s.current),ZM(s,s.current,r,a),ut=o,xu(0,!1),an&&typeof an.onPostCommitFiberRoot=="function")try{an.onPostCommitFiberRoot(uu,s)}catch{}return!0}finally{ct.p=i,ke.T=n,uL(t,e)}}function dy(t,e,a){e=yn(a,e),e=rg(t.stateNode,e,2),t=vs(t,e,2),t!==null&&(fu(t,2),fi(t))}function St(t,e,a){if(t.tag===3)dy(t,t,a);else for(;e!==null;){if(e.tag===3){dy(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ms===null||!Ms.has(n))){t=yn(a,t),a=CM(2),n=vs(e,a,2),n!==null&&(bM(a,n,e,t),fu(n,2),fi(n));break}}e=e.return}}function Mm(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new b1;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Tx=!0,i.add(a),t=P1.bind(null,t,e,a),e.then(t,t))}function P1(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ct===t&&(at&a)===a&&((Gt===4||Gt===3&&(at&62914560)===at&&300>tn()-xd)&&(ut&2)===0?Co(t,0):Kf|=a,Mo===at&&(Mo=0)),fi(t)}function cL(t,e){e===0&&(e=e_()),t=Mr(t,e),t!==null&&(fu(t,e),fi(t))}function U1(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),cL(t,a)}function O1(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(j(314))}n!==null&&n.delete(e),cL(t,a)}function N1(t,e){return Gg(t,e)}var bo=null,Zr=null,Ig=!1,$f=!1,Lm=!1,ms=0;function fi(t){t!==Zr&&t.next===null&&(Zr===null?bo=Zr=t:Zr=Zr.next=t),$f=!0,Ig||(Ig=!0,F1())}function xu(t,e){if(!Lm&&$f){Lm=!0;do for(var a=!1,n=bo;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-nn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,hy(n,s))}else s=at,s=nd(n,n===Ct?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||cu(n,s)||(a=!0,hy(n,s));n=n.next}while(a);Lm=!1}}function B1(){fL()}function fL(){$f=Ig=!1;var t=0;ms!==0&&Y1()&&(t=ms);for(var e=tn(),a=null,n=bo;n!==null;){var i=n.next,s=dL(n,e);s===0?(n.next=null,a===null?bo=i:a.next=i,i===null&&(Zr=a)):(a=n,(t!==0||(s&3)!==0)&&($f=!0)),n=i}Bt!==0&&Bt!==5||xu(t,!1),ms!==0&&(ms=0)}function dL(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-nn(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=tI(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Ct,a=at,a=nd(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(gt===2||gt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&tm(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||cu(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&tm(n),qg(a)){case 2:case 8:a=Qy;break;case 32:a=Rf;break;case 268435456:a=jy;break;default:a=Rf}return n=hL.bind(null,t),a=Gg(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&tm(n),t.callbackPriority=2,t.callbackNode=null,2}function hL(t,e){if(Bt!==0&&Bt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(yd()&&t.callbackNode!==a)return null;var n=at;return n=nd(t,t===Ct?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(aL(t,n,e),dL(t,tn()),t.callbackNode!=null&&t.callbackNode===a?hL.bind(null,t):null)}function hy(t,e){if(yd())return null;aL(t,e,!0)}function F1(){K1(function(){(ut&6)!==0?Gg(Jy,B1):fL()})}function wx(){if(ms===0){var t=pr;t===0&&(t=Gc,Gc<<=1,(Gc&261888)===0&&(Gc=256)),ms=t}return ms}function py(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:cf(t)}function z1(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=py((i[Xa]||null).action),r=n.submitter;r&&(e=(e=r[Xa]||null)?py(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new sd("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(ms!==0){var l=new FormData(i,r);ig(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),ig(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(nf=0;nf<Ym.length;nf++)sf=Ym[nf],my=sf.toLowerCase(),gy=sf[0].toUpperCase()+sf.slice(1),zn(my,"on"+gy);var sf,my,gy,nf;zn(b_,"onAnimationEnd");zn(A_,"onAnimationIteration");zn(T_,"onAnimationStart");zn("dblclick","onDoubleClick");zn("focusin","onFocus");zn("focusout","onBlur");zn(JI,"onTransitionRun");zn(QI,"onTransitionStart");zn(jI,"onTransitionCancel");zn(I_,"onTransitionEnd");vo("onMouseEnter",["mouseout","mouseover"]);vo("onMouseLeave",["mouseout","mouseover"]);vo("onPointerEnter",["pointerout","pointerover"]);vo("onPointerLeave",["pointerout","pointerover"]);yr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));yr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));yr("onBeforeInput",["compositionend","keypress","textInput","paste"]);yr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));yr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));yr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),k1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tu));function pL(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Pf(f)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Pf(f)}i.currentTarget=null,s=l}}}}function $e(t,e){var a=e[cv];a===void 0&&(a=e[cv]=new Set);var n=t+"__bubble";a.has(n)||(mL(e,t,2,!1),a.add(n))}function Cm(t,e,a){var n=0;e&&(n|=4),mL(a,t,n,e)}var rf="_reactListening"+Math.random().toString(36).slice(2);function Ex(t){if(!t[rf]){t[rf]=!0,r_.forEach(function(a){a!=="selectionchange"&&(k1.has(a)||Cm(a,!1,t),Cm(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[rf]||(e[rf]=!0,Cm("selectionchange",!1,e))}}function mL(t,e,a,n){switch(zL(e)){case 2:var i=Dw;break;case 8:i=Pw;break;default:i=Bx}a=i.bind(null,e,a,t),i=void 0,!Vm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function bm(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=ir(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}p_(function(){var u=s,f=Xg(a),p=[];e:{var c=w_.get(t);if(c!==void 0){var h=sd,S=t;switch(t){case"keypress":if(df(a)===0)break e;case"keydown":case"keyup":h=AI;break;case"focusin":S="focus",h=om;break;case"focusout":S="blur",h=om;break;case"beforeblur":case"afterblur":h=om;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Sv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=pI;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=RI;break;case b_:case A_:case T_:h=xI;break;case I_:h=PI;break;case"scroll":case"scrollend":h=dI;break;case"wheel":h=OI;break;case"copy":case"cut":case"paste":h=vI;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=yv;break;case"submit":h=wI;break;case"toggle":case"beforetoggle":h=BI}var _=(e&4)!==0,x=!_&&(t==="scroll"||t==="scrollend"),d=_?c!==null?c+"Capture":null:c;_=[];for(var g=u,y;g!==null;){var v=g;if(y=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||y===null||d===null||(v=Yl(g,d),v!=null&&_.push(au(g,v,y))),x)break;g=g.return}0<_.length&&(c=new h(c,S,null,a,f),p.push({event:c,listeners:_}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",c=t==="mouseout"||t==="pointerout",h&&a!==Gm&&(S=a.relatedTarget||a.fromElement)&&(ir(S)||S[Ro]))break e;(c||h)&&(S=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,c?(h=a.relatedTarget||a.toElement,c=u,h=h?ir(h):null,h!==null&&(x=lu(h),_=h.tag,h!==x||_!==5&&_!==27&&_!==6)&&(h=null)):(c=null,h=u),c!==h&&(_=Sv,v="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(_=yv,v="onPointerLeave",d="onPointerEnter",g="pointer"),x=c==null?S:El(c),y=h==null?S:El(h),S=new _(v,g+"leave",c,a,f),S.target=x,S.relatedTarget=y,v=null,ir(f)===u&&(_=new _(d,g+"enter",h,a,f),_.target=y,_.relatedTarget=x,v=_),x=v,_=c&&h?Em(c,h,H1):null,c!==null&&xy(p,S,c,_,!1),h!==null&&x!==null&&xy(p,x,h,_,!0)))}e:{if(c=u?El(u):window,h=c.nodeName&&c.nodeName.toLowerCase(),h==="select"||h==="input"&&c.type==="file")var A=Cv;else if(Lv(c))if(y_)A=YI;else{A=WI;var b=qI}else h=c.nodeName,!h||h.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?u&&Wg(u.elementType)&&(A=Cv):A=XI;if(A&&(A=A(t,u))){v_(p,A,a,f);break e}b&&b(t,c,u)}switch(b=u?El(u):window,t){case"focusin":(Lv(b)||b.contentEditable==="true")&&(eo=b,Wm=u,Ol=null);break;case"focusout":Ol=Wm=eo=null;break;case"mousedown":Xm=!0;break;case"contextmenu":case"mouseup":case"dragend":Xm=!1,Iv(p,a,f);break;case"selectionchange":if(KI)break;case"keydown":case"keyup":Iv(p,a,f)}var m;if(Kg)e:{switch(t){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else $r?x_(t,a)&&(C="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(C="onCompositionStart");C&&(g_&&a.locale!=="ko"&&($r||C!=="onCompositionStart"?C==="onCompositionEnd"&&$r&&(m=m_()):(fs=f,Yg="value"in fs?fs.value:fs.textContent,$r=!0)),b=ed(u,C),0<b.length&&(C=new vv(C,t,null,a,f),p.push({event:C,listeners:b}),m?C.data=m:(m=S_(a),m!==null&&(C.data=m)))),(m=zI?kI(t,a):HI(t,a))&&(C=ed(u,"onBeforeInput"),0<C.length&&(b=new vv("onBeforeInput","beforeinput",null,a,f),p.push({event:b,listeners:C}),b.data=m)),z1(p,t,u,a,f)}pL(p,e)})}function au(t,e,a){return{instance:t,listener:e,currentTarget:a}}function ed(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Yl(t,a),i!=null&&n.unshift(au(t,i,s)),i=Yl(t,e),i!=null&&n.push(au(t,i,s))),t.tag===3)return n;t=t.return}return[]}function H1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function xy(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Yl(a,s),u!=null&&r.unshift(au(a,u,l))):i||(u=Yl(a,s),u!=null&&r.push(au(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var G1=/\r\n?/g,V1=/\u0000|\uFFFD/g;function Sy(t){return(typeof t=="string"?t:""+t).replace(G1,`
`).replace(V1,"")}function gL(t,e){return e=Sy(e),Sy(t)===e}function xt(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||yo(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&yo(t,""+n);else return;break;case"className":Wc(t,"class",n);break;case"tabIndex":Wc(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Wc(t,a,n);break;case"style":h_(t,n,s);return;case"data":if(e!=="object"){Wc(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=cf(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&xt(t,e,"name",i.name,i,null),xt(t,e,"formEncType",i.formEncType,i,null),xt(t,e,"formMethod",i.formMethod,i,null),xt(t,e,"formTarget",i.formTarget,i,null)):(xt(t,e,"encType",i.encType,i,null),xt(t,e,"method",i.method,i,null),xt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=cf(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=ii);return;case"onScroll":n!=null&&$e("scroll",t);return;case"onScrollEnd":n!=null&&$e("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(j(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(j(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=cf(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":$e("beforetoggle",t),$e("toggle",t),uf(t,"popover",n);break;case"xlinkActuate":Ii(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ii(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ii(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ii(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ii(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ii(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ii(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ii(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ii(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":uf(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cI.get(a)||a,uf(t,a,n);else return}ot=!0}function wg(t,e,a,n,i,s){switch(a){case"style":h_(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(j(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(j(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")yo(t,n);else if(typeof n=="number"||typeof n=="bigint")yo(t,""+n);else return;break;case"onScroll":n!=null&&$e("scroll",t);return;case"onScrollEnd":n!=null&&$e("scrollend",t);return;case"onClick":n!=null&&(t.onclick=ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!o_.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[Xa]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}ot=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):uf(t,a,n)}return}ot=!0}function pa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$e("error",t),$e("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(j(137,e));default:xt(t,e,s,r,a,null)}}i&&xt(t,e,"srcSet",a.srcSet,a,null),n&&xt(t,e,"src",a.src,a,null);return;case"input":$e("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":i=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(j(137,e));break;default:xt(t,e,n,f,a,null)}}c_(t,s,o,l,u,r,i,!1);return;case"select":$e("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:xt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?lo(t,!!n,e,!1):a!=null&&lo(t,!!n,a,!0);return;case"textarea":$e("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(j(91));break;default:xt(t,e,r,o,a,null)}d_(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":xt(t,e,l,n,a,null));return;case"dialog":$e("beforetoggle",t),$e("toggle",t),$e("cancel",t),$e("close",t);break;case"iframe":case"object":$e("load",t);break;case"video":case"audio":for(n=0;n<tu.length;n++)$e(tu[n],t);break;case"image":$e("error",t),$e("load",t);break;case"details":$e("toggle",t);break;case"embed":case"source":case"link":$e("error",t),$e("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(j(137,e));default:xt(t,e,u,n,a,null)}return;default:if(Wg(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&wg(t,e,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&xt(t,e,o,n,a,null))}var q1={};function W1(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,f=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:n.hasOwnProperty(h)||xt(t,e,h,null,n,p)}}for(var c in n){var h=n[c];if(p=a[c],n.hasOwnProperty(c)&&(h!=null||p!=null))switch(c){case"type":h!==p&&(ot=!0),s=h;break;case"name":h!==p&&(ot=!0),i=h;break;case"checked":h!==p&&(ot=!0),u=h;break;case"defaultChecked":h!==p&&(ot=!0),f=h;break;case"value":h!==p&&(ot=!0),r=h;break;case"defaultValue":h!==p&&(ot=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(j(137,e));break;default:h!==p&&xt(t,e,c,h,n,p)}}Hm(t,r,o,l,u,f,s,i);return;case"select":h=r=o=c=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:n.hasOwnProperty(s)||xt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(ot=!0),c=s;break;case"defaultValue":s!==l&&(ot=!0),o=s;break;case"multiple":s!==l&&(ot=!0),r=s;default:s!==l&&xt(t,e,i,s,n,l)}e=o,a=r,n=h,c!=null?lo(t,!!a,c,!1):!!n!=!!a&&(e!=null?lo(t,!!a,e,!0):lo(t,!!a,a?[]:"",!1));return;case"textarea":h=c=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:xt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(ot=!0),c=i;break;case"defaultValue":i!==s&&(ot=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(j(91));break;default:i!==s&&xt(t,e,r,i,n,s)}f_(t,c,h);return;case"option":for(var S in a)c=a[S],a.hasOwnProperty(S)&&c!=null&&!n.hasOwnProperty(S)&&(S==="selected"?t.selected=!1:xt(t,e,S,null,n,c));for(l in n)c=n[l],h=a[l],n.hasOwnProperty(l)&&c!==h&&(c!=null||h!=null)&&(l==="selected"?(c!==h&&(ot=!0),t.selected=c&&typeof c!="function"&&typeof c!="symbol"):xt(t,e,l,c,n,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)c=a[_],a.hasOwnProperty(_)&&c!=null&&!n.hasOwnProperty(_)&&xt(t,e,_,null,n,c);for(u in n)if(c=n[u],h=a[u],n.hasOwnProperty(u)&&c!==h&&(c!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(j(137,e));break;default:xt(t,e,u,c,n,h)}return;default:if(Wg(e)){for(var x in a)c=a[x],a.hasOwnProperty(x)&&c!==void 0&&!n.hasOwnProperty(x)&&wg(t,e,x,void 0,n,c);for(f in n)c=n[f],h=a[f],!n.hasOwnProperty(f)||c===h||c===void 0&&h===void 0||wg(t,e,f,c,n,h);return}}for(var d in a)c=a[d],a.hasOwnProperty(d)&&c!=null&&!n.hasOwnProperty(d)&&xt(t,e,d,null,n,c);for(p in n)c=n[p],h=a[p],!n.hasOwnProperty(p)||c===h||c==null&&h==null||xt(t,e,p,c,n,h)}function vy(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function X1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&vy(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var f=l.transferSize,p=l.initiatorType;f&&vy(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Eg=null,Rg=null;function nu(t){return t.nodeType===9?t:t.ownerDocument}function yy(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xL(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function SL(t,e,a,n){return a=nu(a).createElement(t),a[ca]=n,a[Xa]=e,pa(a,t,e),oa(a),a}function Dg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Am=null;function Y1(){var t=window.event;return t&&t.type==="popstate"?t===Am?!1:(Am=t,!0):(Am=null,!1)}var Rx=typeof setTimeout=="function"?setTimeout:void 0,Z1=typeof clearTimeout=="function"?clearTimeout:void 0,_y=typeof Promise=="function"?Promise:void 0,My=typeof requestAnimationFrame=="function"?requestAnimationFrame:Rx,K1=typeof queueMicrotask=="function"?queueMicrotask:typeof _y<"u"?function(t){return _y.resolve(null).then(t).catch(J1)}:Rx;function J1(t){setTimeout(function(){throw t})}function Ds(t){return t==="head"}function Ly(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),Eo(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Im(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Im(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[du]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Im(t.ownerDocument.body);a=i}while(a);Eo(e)}function Cy(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function vL(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function yL(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function _L(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Pg(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return _L(e,a,t)}function Q1(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return _L(e,a,t)}function j1(t){return t.documentElement.clientHeight}function $1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function ew(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var f=u.startViewTransition({update:function(){var c=u.defaultView,h=c.navigation&&c.navigation.transition,S=u.fonts.status;n();var _=[];if(S==="loaded"&&(j1(u),u.fonts.status==="loading"&&_.push(u.fonts.ready)),S=_.length,t!==null)for(var x=t.suspenseyImages,d=0,g=0;g<x.length;g++){var y=x[g];if(!y.complete){var v=y.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<c.innerHeight&&v.left<c.innerWidth){if(d+=PL(y),d>bf){_.length=S;break}y=new Promise($1.bind(y)),_.push(y)}}}if(0<_.length)return c=Promise.race([Promise.all(_),new Promise(function(A){return setTimeout(A,500)})]).then(i,i),(h?Promise.allSettled([h.finished,c]):c).then(s,s);if(i(),h)return h.finished.then(s,s);s()},types:a});u.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var c=u.documentElement.getAnimations({subtree:!0}),h=0;h<c.length;h++){var S=c[h],_=S.effect,x=_.pseudoElement;if(x!=null&&x.startsWith("::view-transition")){p.push(S),S=_.getKeyframes();for(var d=x=void 0,g=!0,y=0;y<S.length;y++){var v=S[y],A=v.width;if(x===void 0)x=A;else if(x!==A){g=!1;break}if(A=v.height,d===void 0)d=A;else if(d!==A){g=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}g&&x!==void 0&&d!==void 0&&(_.setKeyframes(S),g=getComputedStyle(_.target,_.pseudoElement),g.width!==x||g.height!==d)&&(g=S[0],g.width=x,g.height=d,g=S[S.length-1],g.width=x,g.height=d,_.setKeyframes(S))}}r()},function(c){u.__reactViewTransition===f&&(u.__reactViewTransition=null);try{typeof c=="object"&&c!==null&&c.name==="InvalidStateError"&&(c.message==="View transition was skipped because document visibility state is hidden."||c.message==="Skipping view transition because document visibility state has become hidden."||c.message==="Skipping view transition because viewport size changed."||c.message==="Transition was aborted because of invalid state")&&(c=null),c!==null&&l(c)}finally{n(),i(),r()}}),f.finished.finally(function(){for(var c=0;c<p.length;c++)p[c].cancel();u.__reactViewTransition===f&&(u.__reactViewTransition=null),o()}),f}catch{return n(),i(),r(),null}}function sr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}sr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:bt({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};sr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};sr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ML(t){return{name:t,group:new sr("group",t),imagePair:new sr("image-pair",t),old:new sr("old",t),new:new sr("new",t)}}function on(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}on.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(LL(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=Ao(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),Wa(this._fragmentFiber.child,!1,tw,t,o,n)}this._eventListeners=s}};function tw(t,e,a,n){return ea(t).addEventListener(e,a,n),!1}on.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=LL(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=Ao(i.optionsOrUseCapture),Wa(this._fragmentFiber.child,!1,aw,t,a,i),n.splice(e,1),s!==null&&s()}};function aw(t,e,a,n){return ea(t).removeEventListener(e,a,n),!1}function Ao(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function by(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function LL(t,e,a,n){if(t.length===0)return-1;n=by(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&by(s.optionsOrUseCapture)===n)return i}return-1}on.prototype.dispatchEvent=function(t){var e=vr(this._fragmentFiber);if(e===null)return!0;e=ea(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,Ao(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,Ao(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};on.prototype.focus=function(t){Wa(this._fragmentFiber.child,!0,CL,t,void 0,void 0)};function CL(t,e){return t.tag===6?!1:(t=ea(t),pw(t,e))}on.prototype.focusLast=function(t){var e=[];Wa(this._fragmentFiber.child,!0,Dx,e,void 0,void 0);for(var a=e.length-1;0<=a&&!CL(e[a],t);a--);};function Dx(t,e){return e.push(t),!1}on.prototype.blur=function(){var t=vr(this._fragmentFiber);t!==null&&(t=ea(t),t=nu(t).activeElement,t!==null&&Wa(this._fragmentFiber.child,!1,nw,t,void 0,void 0))};function nw(t,e){return t.tag===6?!1:(t=ea(t),t===e||t.contains(e)?(e.blur(),!0):!1)}on.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Wa(this._fragmentFiber.child,!1,iw,t,void 0,void 0)};function iw(t,e){return t.tag===6||(t=ea(t),e.observe(t)),!1}on.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),Wa(this._fragmentFiber.child,!1,sw,t,void 0,void 0);for(var a=e=0;a<Bn.length;a++){var n=Bn[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):Bn[e++]=n}Bn.length=e}};function sw(t,e){return t.tag===6||(t=ea(t),e.unobserve(t)),!1}var Bn=[],Tm=!1;function rw(t,e,a){Bn.push({fragmentInstance:t,observer:e,instance:a}),Tm||(Tm=!0,mw(function(){Tm=!1;var n=Bn;Bn=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}on.prototype.getClientRects=function(){var t=[];return Wa(this._fragmentFiber.child,!1,ow,t,void 0,void 0),t};function ow(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=ea(t),e.push.apply(e,t.getClientRects());return!1}on.prototype.getRootNode=function(t){var e=vr(this._fragmentFiber);return e===null?this:ea(e).getRootNode(t)};on.prototype.compareDocumentPosition=function(t){var e=vr(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Wa(this._fragmentFiber.child,!1,Dx,a,void 0,void 0);var n=ea(e);if(a.length===0){if(a=n,iv(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=Xy(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=ea(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=ea(a[0]),i=ea(a[a.length-1]);var s=iv(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||lw(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function lw(t,e,a,n,i){var s=ir(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=vr(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=Em(a,s,sv),e===null?e=!1:(Wa(e,!0,FT,s,a),s=Kr,Kr=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=Em(n,s,sv),e===null?e=!1:(Wa(e,!0,zT,s,n),s=Kr,wm=Kr=null,e=s!==null)),e):!1}function Ay(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}on.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(j(566));var e=[];Wa(this._fragmentFiber.child,!1,Dx,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=Xy(this._fragmentFiber);if(n=a?n[1]||n[0]||vr(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=ea(n),Ay(t,a);return}if(n=ea(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=ea(i),Ay(i,a)):ea(i).scrollIntoView(t),n+=a?-1:1}};function uw(t,e){return t=ea(t),bL(t,e),!1}function bL(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function AL(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,Ao(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<Bn.length;o++){var l=Bn[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(Bn[r++]=l)}Bn.length=r,s.observe(t)}),bL(t,e))}function cw(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,Ao(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?rw(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Ug(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ug(a),id(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function fw(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[du])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=Mn(t.nextSibling),t===null)break}return null}function dw(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mn(t.nextSibling),t===null))return null;return t}function TL(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Mn(t.nextSibling),t===null))return null;return t}function Og(t){return t.data==="$?"||t.data==="$~"}function Px(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function hw(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function Mn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Ng=null;function Ty(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Mn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Iy(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function pw(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function mw(t){My(function(){My(function(e){return t(e)})})}function IL(t,e,a){switch(e=nu(a),t){case"html":if(t=e.documentElement,!t)throw Error(j(452));return t;case"head":if(t=e.head,!t)throw Error(j(453));return t;case"body":if(t=e.body,!t)throw Error(j(454));return t;default:throw Error(j(451))}}function wL(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&xt(t,e,n,null,q1,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ii&&(t.onclick=null),id(t)}function Im(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);id(t)}var Ln=new Map,wy=new Set;function iu(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Gi=ct.d;ct.d={f:gw,r:xw,D:Sw,C:vw,L:yw,m:_w,X:Lw,S:Mw,M:Cw};function gw(){var t=Gi.f(),e=Sd();return t||e}function xw(t){var e=Do(t);e!==null&&e.tag===5&&e.type==="form"?hM(e):Gi.r(t)}var No=typeof document>"u"?null:document;function EL(t,e,a){var n=No;if(n&&typeof e=="string"&&e){var i=vn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),wy.has(i)||(wy.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),pa(e,"link",t),oa(e),n.head.appendChild(e)))}}function Sw(t){Gi.D(t),EL("dns-prefetch",t,null)}function vw(t,e){Gi.C(t,e),EL("preconnect",t,e)}function yw(t,e,a){Gi.L(t,e,a);var n=No;if(n&&t&&e){var i='link[rel="preload"][as="'+vn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+vn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+vn(a.imageSizes)+'"]')):i+='[href="'+vn(t)+'"]';var s=i;switch(e){case"style":s=To(t);break;case"script":s=Bo(t)}if(!(Ln.has(s)||(t=bt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Ln.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(Su(s))||e==="script"&&n.querySelector(vu(s))))){var r=n.createElement("link");pa(r,"link",t),e==="style"&&(r[Df]=!0,r.onload=r.onerror=function(){s_(r)}),oa(r),n.head.appendChild(r)}}}function _w(t,e){Gi.m(t,e);var a=No;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+vn(n)+'"][href="'+vn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Bo(t)}if(!Ln.has(s)&&(t=bt({rel:"modulepreload",href:t},e),Ln.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vu(s)))return}n=a.createElement("link"),pa(n,"link",t),oa(n),a.head.appendChild(n)}}}function Mw(t,e,a){Gi.S(t,e,a);var n=No;if(n&&t){var i=oo(n).hoistableStyles,s=To(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(Su(s)))o.loading=5;else{t=bt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Ln.get(s))&&Ux(t,a);var l=r=n.createElement("link");oa(l),pa(l,"link",t),l._p=new Promise(function(u,f){l.onload=u,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Lf(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function Lw(t,e){Gi.X(t,e);var a=No;if(a&&t){var n=oo(a).hoistableScripts,i=Bo(t),s=n.get(i);s||(s=a.querySelector(vu(i)),s||(t=bt({src:t,async:!0},e),(e=Ln.get(i))&&Ox(t,e),s=a.createElement("script"),oa(s),pa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Cw(t,e){Gi.M(t,e);var a=No;if(a&&t){var n=oo(a).hoistableScripts,i=Bo(t),s=n.get(i);s||(s=a.querySelector(vu(i)),s||(t=bt({src:t,async:!0,type:"module"},e),(e=Ln.get(i))&&Ox(t,e),s=a.createElement("script"),oa(s),pa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Ey(t,e,a,n){var i=(i=gs.current)?iu(i):null;if(!i)throw Error(j(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=To(a.href),e=oo(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=To(a.href);var s=oo(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Su(t)))?s._p||(r.instance=s,r.state.loading=5):(s=Ln.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ln.set(t,s)),bw(i,t,s,r.state))),e&&n===null)throw Error(j(528,""));return r}if(e&&n!==null)throw Error(j(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Bo(a),e=oo(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(j(444,t))}}function To(t){return'href="'+vn(t)+'"'}function Su(t){return'link[rel="stylesheet"]['+t+"]"}function RL(t){return bt({},t,{"data-precedence":t.precedence,precedence:null})}function bw(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Df]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[Df]=!0,e.onload=e.onerror=s_.bind(null,e),pa(e,"link",a),oa(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function Bo(t){return'[src="'+vn(t)+'"]'}function vu(t){return"script[async]"+t}function Ry(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+vn(a.href)+'"]');if(n)return e.instance=n,oa(n),n;var i=bt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),oa(n),pa(n,"style",i),Lf(n,a.precedence,t),e.instance=n;case"stylesheet":i=To(a.href);var s=t.querySelector(Su(i));if(s)return e.state.loading|=4,e.instance=s,oa(s),s;n=RL(a),(i=Ln.get(i))&&Ux(n,i),s=(t.ownerDocument||t).createElement("link"),oa(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pa(s,"link",n),e.state.loading|=4,Lf(s,a.precedence,t),e.instance=s;case"script":return s=Bo(a.src),(i=t.querySelector(vu(s)))?(e.instance=i,oa(i),i):(n=a,(i=Ln.get(s))&&(n=bt({},a),Ox(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),oa(i),pa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(j(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Lf(n,a.precedence,t));return e.instance}function Lf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Ux(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Ox(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Cf=null;function Dy(t,e,a){if(Cf===null){var n=new Map,i=Cf=new Map;i.set(a,n)}else i=Cf,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[du]||s[ca]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function Bg(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function Aw(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Py(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function DL(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function PL(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Uy(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=PL(e),t.suspenseyImages.push(e)),t=ww.bind(t),e.decode().then(t,t))}function Tw(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=To(n.href),s=e.querySelector(Su(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=su.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,oa(s);return}s=e.ownerDocument||e,n=RL(n),(i=Ln.get(i))&&Ux(n,i),s=s.createElement("link"),oa(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=su.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var bf=0;function Iw(t,e){return t.stylesheets&&t.count===0&&Af(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Af(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&bf===0&&(bf=62500*X1());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Af(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>bf?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function UL(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Af(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function su(){this.count--,UL(this)}function ww(){this.imgCount--,UL(this)}var td=null;function Af(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,td=new Map,e.forEach(Ew,t),td=null,su.call(t))}function Ew(t,e){if(!(e.state.loading&4)){var a=td.get(t);if(a)var n=a.get(null);else{a=new Map,td.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=su.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Io={$$typeof:ni,Provider:null,Consumer:null,_currentValue:rr,_currentValue2:rr,_threadCount:0};function Rw(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=am(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=am(0),this.hiddenUpdates=am(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function OL(t,e,a,n,i,s,r,o,l,u,f,p){return t=new Rw(t,e,a,r,l,u,f,p,o),e=1,s===!0&&(e|=24),s=Va(3,null,null,e),t.current=s,s.stateNode=t,e=tx(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},ix(s),t}function NL(t){return t?(t=no,t):no}function BL(t,e,a,n,i,s){i=NL(i),n.context===null?n.context=i:n.pendingContext=i,n=Ss(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=vs(t,n,e),a!==null&&(qa(a,t,e),Bl(a,t,e))}function Oy(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Nx(t,e){Oy(t,e),(t=t.alternate)&&Oy(t,e)}function FL(t){if(t.tag===13||t.tag===31){var e=Mr(t,67108864);e!==null&&qa(e,t,67108864),Nx(t,67108864)}}function Ny(t){if(t.tag===13||t.tag===31){var e=sn();e=Vg(e);var a=Mr(t,e);a!==null&&qa(a,t,e),Nx(t,e)}}var wo=!0;function Dw(t,e,a,n){var i=ke.T;ke.T=null;var s=ct.p;try{ct.p=2,Bx(t,e,a,n)}finally{ct.p=s,ke.T=i}}function Pw(t,e,a,n){var i=ke.T;ke.T=null;var s=ct.p;try{ct.p=8,Bx(t,e,a,n)}finally{ct.p=s,ke.T=i}}function Bx(t,e,a,n){if(wo){var i=Fg(n);if(i===null)bm(t,e,n,ad,a),By(t,n);else if(Ow(i,t,e,a,n))n.stopPropagation();else if(By(t,n),e&4&&-1<Uw.indexOf(t)){for(;i!==null;){var s=Do(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=tr(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-nn(r);o.entanglements[1]|=l,r&=~l}fi(s),(ut&6)===0&&(Jf=tn()+500,xu(0,!1))}}break;case 31:case 13:o=Mr(s,2),o!==null&&qa(o,s,2),Sd(),Nx(s,2)}if(s=Fg(n),s===null&&bm(t,e,n,ad,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else bm(t,e,n,null,a)}}function Fg(t){return t=Xg(t),Fx(t)}var ad=null;function Fx(t){if(ad=null,t=ir(t),t!==null){var e=lu(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=Vy(e),t!==null)return t;t=null}else if(a===31){if(t=qy(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ad=t,null}function zL(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ZT()){case Jy:return 2;case Qy:return 8;case Rf:case KT:return 32;case jy:return 268435456;default:return 32}default:return 32}}var zg=!1,Ls=null,Cs=null,bs=null,ru=new Map,ou=new Map,us=[],Uw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function By(t,e){switch(t){case"focusin":case"focusout":Ls=null;break;case"dragenter":case"dragleave":Cs=null;break;case"mouseover":case"mouseout":bs=null;break;case"pointerover":case"pointerout":ru.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ou.delete(e.pointerId)}}function Al(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Do(e),e!==null&&FL(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function Ow(t,e,a,n,i){switch(e){case"focusin":return Ls=Al(Ls,t,e,a,n,i),!0;case"dragenter":return Cs=Al(Cs,t,e,a,n,i),!0;case"mouseover":return bs=Al(bs,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return ru.set(s,Al(ru.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,ou.set(s,Al(ou.get(s)||null,t,e,a,n,i)),!0}return!1}function kL(t){var e=ir(t.target);if(e!==null){var a=lu(e);if(a!==null){if(e=a.tag,e===13){if(e=Vy(a),e!==null){t.blockedOn=e,uv(t.priority,function(){Ny(a)});return}}else if(e===31){if(e=qy(a),e!==null){t.blockedOn=e,uv(t.priority,function(){Ny(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Tf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Fg(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Gm=n,a.target.dispatchEvent(n),Gm=null}else return e=Do(a),e!==null&&FL(e),t.blockedOn=a,!1;e.shift()}return!0}function Fy(t,e,a){Tf(t)&&a.delete(e)}function Nw(){zg=!1,Ls!==null&&Tf(Ls)&&(Ls=null),Cs!==null&&Tf(Cs)&&(Cs=null),bs!==null&&Tf(bs)&&(bs=null),ru.forEach(Fy),ou.forEach(Fy)}function of(t,e){t.blockedOn===e&&(t.blockedOn=null,zg||(zg=!0,ta.unstable_scheduleCallback(ta.unstable_NormalPriority,Nw)))}var lf=null;function zy(t){lf!==t&&(lf=t,ta.unstable_scheduleCallback(ta.unstable_NormalPriority,function(){lf===t&&(lf=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(Fx(n||a)===null)continue;break}var s=Do(a);s!==null&&(t.splice(e,3),e-=3,ig(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Eo(t){function e(l){return of(l,t)}Ls!==null&&of(Ls,t),Cs!==null&&of(Cs,t),bs!==null&&of(bs,t),ru.forEach(e),ou.forEach(e);for(var a=0;a<us.length;a++){var n=us[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<us.length&&(a=us[0],a.blockedOn===null);)kL(a),a.blockedOn===null&&us.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Xa]||null;if(typeof s=="function")r||zy(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Xa]||null)o=r.formAction;else if(Fx(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),zy(a)}}}function HL(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function zx(t){this._internalRoot=t}_d.prototype.render=zx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(j(409));var a=e.current,n=sn();BL(a,n,t,e,null,null)};_d.prototype.unmount=zx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;BL(t.current,2,null,t,null,null),Sd(),e[Ro]=null}};function _d(t){this._internalRoot=t}_d.prototype.unstable_scheduleHydration=function(t){if(t){var e=i_();t={blockedOn:null,target:t,priority:e};for(var a=0;a<us.length&&e!==0&&e<us[a].priority;a++);us.splice(a,0,t),a===0&&kL(t)}};var ky=Hy.version;if(ky!=="19.3.1")throw Error(j(527,ky,"19.3.1"));ct.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(j(188)):(t=Object.keys(t).join(","),Error(j(268,t)));return t=BT(e),t=t!==null?Wy(t):null,t=t===null?null:t.stateNode,t};var Bw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ke,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Tl.isDisabled&&Tl.supportsFiber))try{uu=Tl.inject(Bw),an=Tl}catch{}var Tl;Md.createRoot=function(t,e){if(!Gy(t))throw Error(j(299));var a=!1,n="",i=_M,s=MM,r=LM;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=OL(t,1,!1,null,null,a,n,null,i,s,r,HL),t[Ro]=e.current,Ex(t),new zx(e)};Md.hydrateRoot=function(t,e,a){if(!Gy(t))throw Error(j(299));var n=!1,i="",s=_M,r=MM,o=LM,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=OL(t,1,!0,e,a??null,n,i,l,s,r,o,HL),e.context=NL(null),a=e.current,n=sn(),n=Vg(n),i=Ss(n),i.callback=null,vs(a,i,n),a=n,e.current.lanes=a,fu(e,a),fi(e),t[Ro]=e.current,Ex(t),new _d(e)};Md.version="19.3.1"});var WL=Pn((kP,qL)=>{"use strict";function VL(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(VL)}catch(t){console.error(t)}}VL(),qL.exports=GL()});var XL,YL=it(()=>{XL=t=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t)?t:(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase()});function ZL(t,e,a=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:XL(t),size:24,node:e,...a.length>0?{aliases:a}:{}}}var KL=it(()=>{YL()});var JL,QL=it(()=>{JL=t=>{let e="",a=!1;for(let n of t){if(n==="-"||n==="_"||n<=" "){a=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=a?n.toUpperCase():n,a=!1}return e}});var jL,$L=it(()=>{QL();jL=t=>{let e=JL(t);return e.charAt(0).toUpperCase()+e.slice(1)}});var yu,kx=it(()=>{yu=(...t)=>{let e=new Set;for(let a of t)if(typeof a=="string")for(let n of a.split(/\s+/))n&&e.add(n);return[...e].join(" ")}});var Cr,eC=it(()=>{Cr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"}});function Hx(t){return t!=null}function tC(t,e={}){let a=e.attributeNames??{},n=c=>a[c]??c,i=t.size??t.width??Cr.width,s=t.size??t.height??Cr.height,r=t.aliases?.filter(c=>typeof c=="string"&&c.trim()!=="").map(c=>`lucide-${c}`)??[],o=[...t.name?[`lucide-${t.name}`]:[],...r],l=e.className?.split(" ").filter(Boolean)??[],u=e.includeDefaultClasses===!1?yu(...l):yu("lucide",...o,...l),f=e.strokeWidth??Cr["stroke-width"];if(e.absoluteStrokeWidth){let c=Number(f)*Number(t.size??t.width??Cr.width)/Number(e.size??e.width??Cr.width);Number.isFinite(c)&&(f=c)}return["svg",{...Object.entries(Cr).reduce((c,[h,S])=>(c[n(h)]=S,c),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&Hx(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&Hx(e.width)&&{[n("width")]:e.width},..."height"in e&&Hx(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:f,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(c=>{let[h,S,_]=c,x=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...S}:S;return _?[h,x,_]:[h,x]})]}var aC=it(()=>{eC();kx()});function nC(t,e={}){return tC(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var iC=it(()=>{aC()});var sC,rC=it(()=>{sC=t=>{if(t==null||typeof t!="object")return!1;for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1}});var Fo,Fw,oC,lC=it(()=>{"use strict";"use client";Fo=Qs(js(),1),Fw=(0,Fo.createContext)({}),oC=()=>(0,Fo.useContext)(Fw)});var _u,uC,cC=it(()=>{"use strict";"use client";_u=Qs(js(),1);kx();iC();rC();lC();uC=(0,_u.forwardRef)(({color:t,size:e,width:a,height:n,strokeWidth:i,absoluteStrokeWidth:s,nonScalingStroke:r,className:o="",children:l,iconNode:u=[],icon:f={node:u,aliases:[],size:24},...p},c)=>{let{size:h=24,strokeWidth:S=2,absoluteStrokeWidth:_=!1,nonScalingStroke:x=!1,color:d="currentColor",className:g=""}=oC()??{},y=sC(p),[v,A,b=[]]=nC(f,{color:t??d,width:a??e??h,height:n??e??h,strokeWidth:i??S,absoluteStrokeWidth:s??_,nonScalingStroke:r??x,className:yu(g,o),hasA11yProp:y,attributes:p});return(0,_u.createElement)(v,{ref:c,...A},[...b.map(([m,C])=>(0,_u.createElement)(m,C)),...Array.isArray(l)?l:[l]])})});function dt(t,e=[],a=[]){let n=typeof t=="string"?ZL(t,e,a):t,i=(0,Ld.forwardRef)(({className:s,...r},o)=>(0,Ld.createElement)(uC,{ref:o,icon:n,className:s,...r}));return n.name&&(i.displayName=jL(n.name)),i}var Ld,Ca=it(()=>{Ld=Qs(js(),1);KL();$L();cC()});var fC,Mu,dC=it(()=>{Ca();fC={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};fC.node;Mu=dt(fC)});var hC,br,pC=it(()=>{Ca();hC={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};hC.node;br=dt(hC)});var mC,Lu,gC=it(()=>{Ca();mC={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};mC.node;Lu=dt(mC)});var xC,Cu,SC=it(()=>{Ca();xC={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};xC.node;Cu=dt(xC)});var vC,zo,yC=it(()=>{Ca();vC={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};vC.node;zo=dt(vC)});var _C,bu,MC=it(()=>{Ca();_C={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};_C.node;bu=dt(_C)});var LC,Au,CC=it(()=>{Ca();LC={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};LC.node;Au=dt(LC)});var bC,Tu,AC=it(()=>{Ca();bC={name:"move-down",size:24,node:[["path",{d:"m8 18 4 4 4-4",key:"bh5tu3"}],["path",{d:"M12 2v20",key:"t6zp3m"}]]};bC.node;Tu=dt(bC)});var TC,Iu,IC=it(()=>{Ca();TC={name:"orbit",size:24,node:[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]]};TC.node;Iu=dt(TC)});var wC,wu,EC=it(()=>{Ca();wC={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};wC.node;wu=dt(wC)});var RC,Eu,DC=it(()=>{Ca();RC={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};RC.node;Eu=dt(RC)});var PC,Ru,UC=it(()=>{Ca();PC={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};PC.node;Ru=dt(PC)});var OC,Du,NC=it(()=>{Ca();OC={name:"route",size:24,node:[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15",key:"1f0jh4"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["circle",{cx:"6",cy:"5",r:"3",key:"151irh"}]]};OC.node;Du=dt(OC)});var BC,Pu,FC=it(()=>{Ca();BC={name:"scan",size:24,node:[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]};BC.node;Pu=dt(BC)});var zC,Uu,kC=it(()=>{Ca();zC={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};zC.node;Uu=dt(zC)});var HC=it(()=>{"use strict";dC();pC();gC();SC();yC();MC();CC();AC();IC();EC();DC();UC();NC();FC();kC()});function zw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Hw(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Xu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function jb(){let t=Xu("canvas");return t.style.display="block",t}function X0(...t){let e="THREE."+t.shift();nl?nl("log",e,...t):console.log(e,...t)}function $b(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let a=t[1];a&&a.isStackTrace?t[0]+=" "+a.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Fe(...t){t=$b(t);let e="THREE."+t.shift();if(nl)nl("warn",e,...t);else{let a=t[0];a&&a.isStackTrace?console.warn(a.getError(e)):console.warn(e,...t)}}function Be(...t){t=$b(t);let e="THREE."+t.shift();if(nl)nl("error",e,...t);else{let a=t[0];a&&a.isStackTrace?console.error(a.getError(e)):console.error(e,...t)}}function mi(...t){let e=t.join(" ");e in GC||(GC[e]=!0,Fe(...t))}function eA(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}function wc(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ba[t&255]+ba[t>>8&255]+ba[t>>16&255]+ba[t>>24&255]+"-"+ba[e&255]+ba[e>>8&255]+"-"+ba[e>>16&15|64]+ba[e>>24&255]+"-"+ba[a&63|128]+ba[a>>8&255]+"-"+ba[a>>16&255]+ba[a>>24&255]+ba[n&255]+ba[n>>8&255]+ba[n>>16&255]+ba[n>>24&255]).toLowerCase()}function Qe(t,e,a){return Math.max(e,Math.min(a,t))}function Gw(t,e){return(t%e+e)%e}function Vx(t,e,a){return(1-a)*t+a*e}function _p(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Y0(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vw(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let a=Y0(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/a,-1)}function qw(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let a=Y0(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*a)}function Ww(){let t={enabled:!0,workingColorSpace:qu,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ht&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ht&&(i.r=el(i.r),i.g=el(i.g),i.b=el(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?Wu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[qu]:{primaries:e,whitePoint:n,transfer:Wu,toXYZ:qC,fromXYZ:WC,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:qC,fromXYZ:WC,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),t}function Ki(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function el(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function Xx(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?uh.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}function Qx(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}function s0(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){Ir.fromArray(t,s);let o=i.x*Math.abs(Ir.x)+i.y*Math.abs(Ir.y)+i.z*Math.abs(Ir.z),l=e.dot(Ir),u=a.dot(Ir),f=n.dot(Ir);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}function lE(t,e,a,n,i,s,r,o){let l;if(e.side===ga?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===qs,o),l===null)return null;Gd.copy(o),Gd.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(Gd);return u<a.near||u>a.far?null:{distance:u,point:Gd.clone(),object:t}}function Vd(t,e,a,n,i,s,r,o,l,u){t.getVertexAttribute("position",o,Od),t.getVertexAttribute("position",l,Nd),t.getVertexAttribute("position",u,Bd);let f=lE(t,e,a,n,Od,Nd,Bd,sb);if(f){let p=new U;Ku.getBarycoord(sb,Od,Nd,Bd,p),i&&(t.getVertexAttribute("uv",o,Fd),t.getVertexAttribute("uv",l,zd),t.getVertexAttribute("uv",u,kd),f.uv=new Ee().addScaledVector(Fd,p.x).addScaledVector(zd,p.y).addScaledVector(kd,p.z)),s&&(t.getVertexAttribute("uv1",o,Fd),t.getVertexAttribute("uv1",l,zd),t.getVertexAttribute("uv1",u,kd),f.uv1=new Ee().addScaledVector(Fd,p.x).addScaledVector(zd,p.y).addScaledVector(kd,p.z)),r&&(t.getVertexAttribute("normal",o,ab),t.getVertexAttribute("normal",l,nb),t.getVertexAttribute("normal",u,ib),f.normal=new U().addScaledVector(ab,p.x).addScaledVector(nb,p.y).addScaledVector(ib,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:u,normal:new U,materialIndex:0};Ku.getNormal(Od,Nd,Bd,c.normal),f.face=c,f.barycoord=p}return f}function Z0(){let t=0,e=0,a=0,n=0;function i(s,r,o,l){t=s,e=o,a=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,u){i(r,o,u*(o-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,u,f,p){let c=(r-s)/u-(o-s)/(u+f)+(o-r)/f,h=(o-r)/f-(l-r)/(f+p)+(l-o)/p;c*=f,h*=f,i(r,o,c,h)},calc:function(s){let r=s*s,o=r*s;return t+e*s+a*r+n*o}}}function fb(t,e,a,n,i){let s=(n-e)*.5,r=(i-a)*.5,o=t*t,l=t*o;return(2*a-2*n+s+r)*l+(-3*a+3*n-2*s-r)*o+s*t+a}function fE(t,e){let a=1-t;return a*a*e}function dE(t,e){return 2*(1-t)*t*e}function hE(t,e){return t*t*e}function Hu(t,e,a,n){return fE(t,e)+dE(t,a)+hE(t,n)}function pE(t,e){let a=1-t;return a*a*a*e}function mE(t,e){let a=1-t;return 3*a*a*t*e}function gE(t,e){return 3*(1-t)*t*t*e}function xE(t,e){return t*t*t*e}function Gu(t,e,a,n,i){return pE(t,e)+mE(t,a)+gE(t,n)+xE(t,i)}function Fr(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];if(db(i))i.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone();else if(Array.isArray(i))if(db(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[a][n]=s}else e[a][n]=i.slice();else e[a][n]=i}}return e}function Ia(t){let e={};for(let a=0;a<t.length;a++){let n=Fr(t[a]);for(let i in n)e[i]=n[i]}return e}function db(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function vE(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function K0(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function Qo(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Xd(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function iA(t,e,a,n,i){let s=1-t;return s*s*s*e+3*s*s*t*a+3*s*t*t*n+t*t*t*i}function ME(t,e,a,n,i){let s=1-t;return 3*s*s*(a-e)+6*s*t*(n-a)+3*t*t*(i-n)}function LE(t,e,a,n,i){let s=(t-e)/(i-e);for(let r=0;r<8;r++){let o=iA(s,e,a,n,i)-t;if(Math.abs(o)<1e-10)break;let l=ME(s,e,a,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function hb(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]+=e}function pb(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]*=e}function j0(t,e,a,n){let i=DE(n);switch(a){case k0:return t*e;case Hh:return t*e/i.components*i.byteLength;case Gh:return t*e/i.components*i.byteLength;case Xs:return t*e*2/i.components*i.byteLength;case Vh:return t*e*2/i.components*i.byteLength;case H0:return t*e*3/i.components*i.byteLength;case Kn:return t*e*4/i.components*i.byteLength;case qh:return t*e*4/i.components*i.byteLength;case Mc:case Lc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Cc:case bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xh:case Zh:return Math.max(t,16)*Math.max(e,8)/4;case Wh:case Yh:return Math.max(t,8)*Math.max(e,8)/2;case Kh:case Jh:case jh:case $h:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Qh:case Ac:case ep:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case tp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ap:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case np:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ip:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case sp:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case rp:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case op:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case lp:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case up:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case cp:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case fp:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case dp:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case hp:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case pp:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case mp:case gp:case xp:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Sp:case vp:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Tc:case yp:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function DE(t){switch(t){case Ya:case N0:return{byteLength:1,components:1};case cl:case B0:case Zn:return{byteLength:2,components:1};case zh:case kh:return{byteLength:2,components:4};case Yn:case Fh:case hn:return{byteLength:4,components:1};case F0:case z0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}var vb,L0,yb,xc,_b,ll,qs,ga,Tn,Ur,ul,Sc,C0,b0,Mb,Or,Lb,Cb,bb,Ab,Tb,Ib,wb,Eb,A0,T0,Rb,Db,Pb,Ub,Ob,Nb,Bb,Fb,zb,jd,$d,eh,tl,th,ah,nh,ih,Nh,kb,Hb,Li,I0,w0,E0,vc,R0,D0,P0,U0,ji,Ws,yc,_c,sh,pi,rh,Ft,Bh,O0,Oa,Gb,Nr,Ya,N0,B0,cl,Fh,Yn,hn,Zn,zh,kh,Br,F0,z0,k0,H0,Kn,gi,Ci,Hh,Gh,Xs,Vh,qh,Mc,Lc,Cc,bc,Wh,Xh,Yh,Zh,Kh,Jh,Qh,jh,$h,Ac,ep,tp,ap,np,ip,sp,rp,op,lp,up,cp,fp,dp,hp,pp,mp,gp,xp,Sp,vp,Tc,yp,Vu,oh,Jd,m0,g0,x0,S0,Vb,Ic,qb,$i,cn,qu,Wu,ht,Qd,Wb,Xb,Yb,Zb,G0,Kb,Jb,V0,q0,Qb,W0,bn,al,kw,GC,nl,tA,xi,ba,Gx,lh,Ee,Si,U,qx,VC,He,Wx,qC,WC,nt,ko,uh,Xw,il,Yw,Yx,Na,Dt,ch,fn,Yu,fh,yt,Ho,kn,Zw,Kw,Ps,Cd,ln,XC,YC,vi,Zu,Jw,ZC,Go,Vi,bd,Ou,Qw,jw,KC,JC,QC,jC,$w,Vo,Zx,Kx,Jx,Ba,Zi,eE,sl,aA,Hn,Ar,je,Aa,Rr,Gn,qi,jx,Wi,qo,Wo,$C,$x,e0,t0,a0,n0,i0,Ku,yi,Xi,Vn,Ad,Xo,Yo,Zo,Us,Os,Tr,Nu,Td,Id,Ir,tE,Qt,wd,aE,Wn,Ju,Qu,Xt,nE,Bu,r0,Bs,iE,Cn,o0,Ko,un,Fu,di,Ed,Rd,Xn,l0,sE,rE,qn,oE,Ji,Yi,u0,Dd,Pd,dh,Fs,eb,wr,Ud,tb,Od,Nd,Bd,ab,nb,ib,Fd,zd,kd,c0,Hd,sb,Gd,Vt,ju,$u,Jo,rb,qd,ob,uE,zu,ku,ec,Er,cE,Wd,zs,lb,hh,tc,ac,Qi,nc,ic,_i,rl,sc,An,rc,ph,ub,cb,f0,d0,h0,mh,gh,xh,Sh,vh,yh,Dr,_h,SE,Pr,oc,lc,nA,yE,_E,Mi,Mh,ks,uc,Lh,Ch,Hs,bh,Ah,Th,Ih,dn,Gs,wh,Eh,Rh,cc,Vs,Dh,Ph,sA,Uh,fc,p0,mb,gb,dc,Yd,Zd,hi,hc,Ns,xb,Sb,Ta,v0,pc,mc,y0,gc,jo,$o,ol,Oh,J0,CE,Q0,bE,AE,TE,IE,wE,EE,RE,Kd,_0,Ut,nO,M0,$0=it(()=>{vb=0,L0=1,yb=2,xc=1,_b=2,ll=3,qs=0,ga=1,Tn=2,Ur=0,ul=1,Sc=2,C0=3,b0=4,Mb=5,Or=100,Lb=101,Cb=102,bb=103,Ab=104,Tb=200,Ib=201,wb=202,Eb=203,A0=204,T0=205,Rb=206,Db=207,Pb=208,Ub=209,Ob=210,Nb=211,Bb=212,Fb=213,zb=214,jd=0,$d=1,eh=2,tl=3,th=4,ah=5,nh=6,ih=7,Nh=0,kb=1,Hb=2,Li=0,I0=1,w0=2,E0=3,vc=4,R0=5,D0=6,P0=7,U0=300,ji=301,Ws=302,yc=303,_c=304,sh=1e3,pi=1001,rh=1002,Ft=1003,Bh=1004,O0=1005,Oa=1006,Gb=1007,Nr=1008,Ya=1009,N0=1010,B0=1011,cl=1012,Fh=1013,Yn=1014,hn=1015,Zn=1016,zh=1017,kh=1018,Br=1020,F0=35902,z0=35899,k0=1021,H0=1022,Kn=1023,gi=1026,Ci=1027,Hh=1028,Gh=1029,Xs=1030,Vh=1031,qh=1033,Mc=33776,Lc=33777,Cc=33778,bc=33779,Wh=35840,Xh=35841,Yh=35842,Zh=35843,Kh=36196,Jh=37492,Qh=37496,jh=37488,$h=37489,Ac=37490,ep=37491,tp=37808,ap=37809,np=37810,ip=37811,sp=37812,rp=37813,op=37814,lp=37815,up=37816,cp=37817,fp=37818,dp=37819,hp=37820,pp=37821,mp=36492,gp=36494,xp=36495,Sp=36283,vp=36284,Tc=36285,yp=36286,Vu=2300,oh=2301,Jd=2302,m0=2303,g0=2400,x0=2401,S0=2402,Vb=3200,Ic=0,qb=1,$i="",cn="srgb",qu="srgb-linear",Wu="linear",ht="srgb",Qd=7680,Wb=519,Xb=512,Yb=513,Zb=514,G0=515,Kb=516,Jb=517,V0=518,q0=519,Qb=35044,W0="300 es",bn=2e3,al=2001;kw={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kw.Float16Array=Float16Array);GC={},nl=null;tA={[jd]:jd,[eh]:nh,[th]:th,[tl]:ah,[$d]:$d,[nh]:eh,[ih]:ih,[ah]:tl},xi=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ba=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gx=Math.PI/180,lh=180/Math.PI;Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,a=0){this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Qe(this.x,e.x,a.x),this.y=Qe(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Qe(this.x,e,a),this.y=Qe(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],f=n[i+2],p=n[i+3],c=s[r+0],h=s[r+1],S=s[r+2],_=s[r+3];if(p!==_||l!==c||u!==h||f!==S){let x=l*c+u*h+f*S+p*_;x<0&&(c=-c,h=-h,S=-S,_=-_,x=-x);let d=1-o;if(x<.9995){let g=Math.acos(x),y=Math.sin(g);d=Math.sin(d*g)/y,o=Math.sin(o*g)/y,l=l*d+c*o,u=u*d+h*o,f=f*d+S*o,p=p*d+_*o}else{l=l*d+c*o,u=u*d+h*o,f=f*d+S*o,p=p*d+_*o;let g=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=g,u*=g,f*=g,p*=g}}e[a]=l,e[a+1]=u,e[a+2]=f,e[a+3]=p}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],p=s[r],c=s[r+1],h=s[r+2],S=s[r+3];return e[a]=o*S+f*p+l*h-u*c,e[a+1]=l*S+f*c+u*p-o*h,e[a+2]=u*S+f*h+o*c-l*p,e[a+3]=f*S-o*p-l*c-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),p=o(s/2),c=l(n/2),h=l(i/2),S=l(s/2);switch(r){case"XYZ":this._x=c*f*p+u*h*S,this._y=u*h*p-c*f*S,this._z=u*f*S+c*h*p,this._w=u*f*p-c*h*S;break;case"YXZ":this._x=c*f*p+u*h*S,this._y=u*h*p-c*f*S,this._z=u*f*S-c*h*p,this._w=u*f*p+c*h*S;break;case"ZXY":this._x=c*f*p-u*h*S,this._y=u*h*p+c*f*S,this._z=u*f*S+c*h*p,this._w=u*f*p-c*h*S;break;case"ZYX":this._x=c*f*p-u*h*S,this._y=u*h*p+c*f*S,this._z=u*f*S-c*h*p,this._w=u*f*p+c*h*S;break;case"YZX":this._x=c*f*p+u*h*S,this._y=u*h*p+c*f*S,this._z=u*f*S-c*h*p,this._w=u*f*p-c*h*S;break;case"XZY":this._x=c*f*p-u*h*S,this._y=u*h*p-c*f*S,this._z=u*f*S+c*h*p,this._w=u*f*p+c*h*S;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],f=a[6],p=a[10],c=n+o+p;if(c>0){let h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,f=a._w;return this._x=n*f+r*o+i*u-s*l,this._y=i*f+r*l+s*o-n*u,this._z=s*f+r*u+n*l-i*o,this._w=r*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-a;if(o<.9995){let u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,a=Math.sin(a*u)/f,this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this._onChangeCallback()}else this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this.normalize();return this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,a=0,n=0){this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(VC.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(VC.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),f=2*(o*a-s*i),p=2*(s*n-r*a);return this.x=a+l*u+r*p-o*f,this.y=n+l*f+o*u-s*p,this.z=i+l*p+s*f-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Qe(this.x,e.x,a.x),this.y=Qe(this.y,e.y,a.y),this.z=Qe(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Qe(this.x,e,a),this.y=Qe(this.y,e,a),this.z=Qe(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qx.copy(this).projectOnVector(e),this.sub(qx)}reflect(e){return this.sub(qx.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qx=new U,VC=new Si,He=class{static{this.prototype.isMatrix3=!0}constructor(e,a,n,i,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=a,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],f=n[4],p=n[7],c=n[2],h=n[5],S=n[8],_=i[0],x=i[3],d=i[6],g=i[1],y=i[4],v=i[7],A=i[2],b=i[5],m=i[8];return s[0]=r*_+o*g+l*A,s[3]=r*x+o*y+l*b,s[6]=r*d+o*v+l*m,s[1]=u*_+f*g+p*A,s[4]=u*x+f*y+p*b,s[7]=u*d+f*v+p*m,s[2]=c*_+h*g+S*A,s[5]=c*x+h*y+S*b,s[8]=c*d+h*v+S*m,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return a*r*f-a*o*u-n*s*f+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=f*r-o*u,c=o*l-f*s,h=u*s-r*l,S=a*p+n*c+i*h;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/S;return e[0]=p*_,e[1]=(i*u-f*n)*_,e[2]=(o*n-i*r)*_,e[3]=c*_,e[4]=(f*a-i*l)*_,e[5]=(i*s-o*a)*_,e[6]=h*_,e[7]=(n*l-u*a)*_,e[8]=(r*a-n*s)*_,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wx.makeScale(e,a)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wx.makeRotation(-e)),this}translate(e,a){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wx.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wx=new He,qC=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),WC=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=Ww();uh=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ko===void 0&&(ko=Xu("canvas")),ko.width=e.width,ko.height=e.height;let i=ko.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ko}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Xu("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ki(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(Ki(a[n]/255)*255):a[n]=Ki(a[n]);return{data:a,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xw=0,il=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xw++}),this.uuid=wc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?e.set(a.displayWidth,a.displayHeight,0):a!==null?e.set(a.width||0,a.height||0,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Xx(i[r].image)):s.push(Xx(i[r]))}else s=Xx(i);n.url=s}return a||(e.images[this.uuid]=n),n}};Yw=0,Yx=new U,Na=class t extends xi{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=pi,i=pi,s=Oa,r=Nr,o=Kn,l=Ya,u=t.DEFAULT_ANISOTROPY,f=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=wc(),this.name="",this.source=new il(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yx).x}get height(){return this.source.getSize(Yx).y}get depth(){return this.source.getSize(Yx).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){Fe(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Fe(`Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==U0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sh:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sh:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Na.DEFAULT_IMAGE=null;Na.DEFAULT_MAPPING=U0;Na.DEFAULT_ANISOTROPY=1;Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,a=0,n=0,i=1){this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let a=Qe(e.w,-1,1);this.w=2*Math.acos(a);let n=Math.sqrt(1-a*a);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],f=l[4],p=l[8],c=l[1],h=l[5],S=l[9],_=l[2],x=l[6],d=l[10];if(Math.abs(f-c)<.01&&Math.abs(p-_)<.01&&Math.abs(S-x)<.01){if(Math.abs(f+c)<.1&&Math.abs(p+_)<.1&&Math.abs(S+x)<.1&&Math.abs(u+h+d-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let y=(u+1)/2,v=(h+1)/2,A=(d+1)/2,b=(f+c)/4,m=(p+_)/4,C=(S+x)/4;return y>v&&y>A?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=m/n):v>A?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=b/i,s=C/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=m/s,i=C/s),this.set(n,i,s,a),this}let g=Math.sqrt((x-S)*(x-S)+(p-_)*(p-_)+(c-f)*(c-f));return Math.abs(g)<.001&&(g=1),this.x=(x-S)/g,this.y=(p-_)/g,this.z=(c-f)/g,this.w=Math.acos((u+h+d-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Qe(this.x,e.x,a.x),this.y=Qe(this.y,e.y,a.y),this.z=Qe(this.z,e.z,a.z),this.w=Qe(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Qe(this.x,e,a),this.y=Qe(this.y,e,a),this.z=Qe(this.z,e,a),this.w=Qe(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ch=class extends xi{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oa,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Dt(0,0,e,a),this.scissorTest=!1,this.viewport=new Dt(0,0,e,a),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Na({width:e,height:a,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let a={minFilter:Oa,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(a.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=a,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=a,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new il(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let a=e.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ch{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Yu=class extends Na{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fh=class extends Na{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yt=class t{static{this.prototype.isMatrix4=!0}constructor(e,a,n,i,s,r,o,l,u,f,p,c,h,S,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,f,p,c,h,S,_,x)}set(e,a,n,i,s,r,o,l,u,f,p,c,h,S,_,x){let d=this.elements;return d[0]=e,d[4]=a,d[8]=n,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=l,d[2]=u,d[6]=f,d[10]=p,d[14]=c,d[3]=h,d[7]=S,d[11]=_,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return this.determinantAffine()===0?(e.set(1,0,0),a.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let a=this.elements,n=e.elements,i=1/Ho.setFromMatrixColumn(e,0).length(),s=1/Ho.setFromMatrixColumn(e,1).length(),r=1/Ho.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let c=r*f,h=r*p,S=o*f,_=o*p;a[0]=l*f,a[4]=-l*p,a[8]=u,a[1]=h+S*u,a[5]=c-_*u,a[9]=-o*l,a[2]=_-c*u,a[6]=S+h*u,a[10]=r*l}else if(e.order==="YXZ"){let c=l*f,h=l*p,S=u*f,_=u*p;a[0]=c+_*o,a[4]=S*o-h,a[8]=r*u,a[1]=r*p,a[5]=r*f,a[9]=-o,a[2]=h*o-S,a[6]=_+c*o,a[10]=r*l}else if(e.order==="ZXY"){let c=l*f,h=l*p,S=u*f,_=u*p;a[0]=c-_*o,a[4]=-r*p,a[8]=S+h*o,a[1]=h+S*o,a[5]=r*f,a[9]=_-c*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let c=r*f,h=r*p,S=o*f,_=o*p;a[0]=l*f,a[4]=S*u-h,a[8]=c*u+_,a[1]=l*p,a[5]=_*u+c,a[9]=h*u-S,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let c=r*l,h=r*u,S=o*l,_=o*u;a[0]=l*f,a[4]=_-c*p,a[8]=S*p+h,a[1]=p,a[5]=r*f,a[9]=-o*f,a[2]=-u*f,a[6]=h*p+S,a[10]=c-_*p}else if(e.order==="XZY"){let c=r*l,h=r*u,S=o*l,_=o*u;a[0]=l*f,a[4]=-p,a[8]=u*f,a[1]=c*p+_,a[5]=r*f,a[9]=h*p-S,a[2]=S*p-h,a[6]=o*f,a[10]=_*p+c}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zw,e,Kw)}lookAt(e,a,n){let i=this.elements;return ln.subVectors(e,a),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ps.crossVectors(n,ln),Ps.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ps.crossVectors(n,ln)),Ps.normalize(),Cd.crossVectors(ln,Ps),i[0]=Ps.x,i[4]=Cd.x,i[8]=ln.x,i[1]=Ps.y,i[5]=Cd.y,i[9]=ln.y,i[2]=Ps.z,i[6]=Cd.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],f=n[1],p=n[5],c=n[9],h=n[13],S=n[2],_=n[6],x=n[10],d=n[14],g=n[3],y=n[7],v=n[11],A=n[15],b=i[0],m=i[4],C=i[8],E=i[12],I=i[1],O=i[5],N=i[9],P=i[13],B=i[2],V=i[6],J=i[10],H=i[14],ee=i[3],q=i[7],$=i[11],Se=i[15];return s[0]=r*b+o*I+l*B+u*ee,s[4]=r*m+o*O+l*V+u*q,s[8]=r*C+o*N+l*J+u*$,s[12]=r*E+o*P+l*H+u*Se,s[1]=f*b+p*I+c*B+h*ee,s[5]=f*m+p*O+c*V+h*q,s[9]=f*C+p*N+c*J+h*$,s[13]=f*E+p*P+c*H+h*Se,s[2]=S*b+_*I+x*B+d*ee,s[6]=S*m+_*O+x*V+d*q,s[10]=S*C+_*N+x*J+d*$,s[14]=S*E+_*P+x*H+d*Se,s[3]=g*b+y*I+v*B+A*ee,s[7]=g*m+y*O+v*V+A*q,s[11]=g*C+y*N+v*J+A*$,s[15]=g*E+y*P+v*H+A*Se,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],f=e[2],p=e[6],c=e[10],h=e[14],S=e[3],_=e[7],x=e[11],d=e[15],g=l*h-u*c,y=o*h-u*p,v=o*c-l*p,A=r*h-u*f,b=r*c-l*f,m=r*p-o*f;return a*(_*g-x*y+d*v)-n*(S*g-x*A+d*b)+i*(S*y-_*A+d*m)-s*(S*v-_*b+x*m)}determinantAffine(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],f=e[10];return a*(r*f-o*u)-n*(s*f-o*l)+i*(s*u-r*l)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=e[9],c=e[10],h=e[11],S=e[12],_=e[13],x=e[14],d=e[15],g=a*o-n*r,y=a*l-i*r,v=a*u-s*r,A=n*l-i*o,b=n*u-s*o,m=i*u-s*l,C=f*_-p*S,E=f*x-c*S,I=f*d-h*S,O=p*x-c*_,N=p*d-h*_,P=c*d-h*x,B=g*P-y*N+v*O+A*I-b*E+m*C;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(o*P-l*N+u*O)*V,e[1]=(i*N-n*P-s*O)*V,e[2]=(_*m-x*b+d*A)*V,e[3]=(c*b-p*m-h*A)*V,e[4]=(l*I-r*P-u*E)*V,e[5]=(a*P-i*I+s*E)*V,e[6]=(x*v-S*m-d*y)*V,e[7]=(f*m-c*v+h*y)*V,e[8]=(r*N-o*I+u*C)*V,e[9]=(n*I-a*N-s*C)*V,e[10]=(S*b-_*v+d*g)*V,e[11]=(p*v-f*b-h*g)*V,e[12]=(o*E-r*O-l*C)*V,e[13]=(a*O-n*E+i*C)*V,e[14]=(_*y-S*A-x*g)*V,e[15]=(f*A-p*y+c*g)*V,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,f=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*r,0,u*l-i*o,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,f=r+r,p=o+o,c=s*u,h=s*f,S=s*p,_=r*f,x=r*p,d=o*p,g=l*u,y=l*f,v=l*p,A=n.x,b=n.y,m=n.z;return i[0]=(1-(_+d))*A,i[1]=(h+v)*A,i[2]=(S-y)*A,i[3]=0,i[4]=(h-v)*b,i[5]=(1-(c+d))*b,i[6]=(x+g)*b,i[7]=0,i[8]=(S+y)*m,i[9]=(x-g)*m,i[10]=(1-(c+_))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),a.identity(),this;let r=Ho.set(i[0],i[1],i[2]).length(),o=Ho.set(i[4],i[5],i[6]).length(),l=Ho.set(i[8],i[9],i[10]).length();s<0&&(r=-r),kn.copy(this);let u=1/r,f=1/o,p=1/l;return kn.elements[0]*=u,kn.elements[1]*=u,kn.elements[2]*=u,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,a.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,a,n,i,s,r,o=bn,l=!1){let u=this.elements,f=2*s/(a-e),p=2*s/(n-i),c=(a+e)/(a-e),h=(n+i)/(n-i),S,_;if(l)S=s/(r-s),_=r*s/(r-s);else if(o===bn)S=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===al)S=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=S,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=bn,l=!1){let u=this.elements,f=2/(a-e),p=2/(n-i),c=-(a+e)/(a-e),h=-(n+i)/(n-i),S,_;if(l)S=1/(r-s),_=r/(r-s);else if(o===bn)S=-2/(r-s),_=-(r+s)/(r-s);else if(o===al)S=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=S,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},Ho=new U,kn=new yt,Zw=new U(0,0,0),Kw=new U(1,1,1),Ps=new U,Cd=new U,ln=new U,XC=new yt,YC=new Si,vi=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],f=i[9],p=i[2],c=i[6],h=i[10];switch(a){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return XC.makeRotationFromQuaternion(e),this.setFromRotationMatrix(XC,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return YC.setFromEuler(this),this.setFromQuaternion(YC,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";Zu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jw=0,ZC=new U,Go=new Si,Vi=new yt,bd=new U,Ou=new U,Qw=new U,jw=new Si,KC=new U(1,0,0),JC=new U(0,1,0),QC=new U(0,0,1),jC={type:"added"},$w={type:"removed"},Vo={type:"childadded",child:null},Zx={type:"childremoved",child:null},Kx=!0,Jx=!0,Ba=class t extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jw++}),this.uuid=wc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new U,a=new vi,n=new Si,i=new U(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new He}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Kx,this.matrixWorldAutoUpdate=Jx,this.matrixWorldNeedsUpdate=!1,this.layers=new Zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Go.setFromAxisAngle(e,a),this.quaternion.multiply(Go),this}rotateOnWorldAxis(e,a){return Go.setFromAxisAngle(e,a),this.quaternion.premultiply(Go),this}rotateX(e){return this.rotateOnAxis(KC,e)}rotateY(e){return this.rotateOnAxis(JC,e)}rotateZ(e){return this.rotateOnAxis(QC,e)}translateOnAxis(e,a){return ZC.copy(e).applyQuaternion(this.quaternion),this.position.add(ZC.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(KC,e)}translateY(e){return this.translateOnAxis(JC,e)}translateZ(e){return this.translateOnAxis(QC,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?bd.copy(e):bd.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ou.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ou,bd,this.up):Vi.lookAt(bd,Ou,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),Go.setFromRotationMatrix(Vi),this.quaternion.premultiply(Go.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jC),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent($w),Zx.child=e,this.dispatchEvent(Zx),Zx.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jC),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ou,e,Qw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ou,jw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let a=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=a-s[0]*a-s[4]*n-s[8]*i,s[13]+=n-s[1]*a-s[5]*n-s[9]*i,s[14]+=i-s[2]*a-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),a===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),f=r(e.images),p=r(e.shapes),c=r(e.skeletons),h=r(e.animations),S=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),c.length>0&&(n.skeletons=c),h.length>0&&(n.animations=h),S.length>0&&(n.nodes=S)}return n.object=i,n;function r(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kx}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kx=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jx}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jx=e}};Ba.DEFAULT_UP=new U(0,1,0);Zi=class extends Ba{constructor(){super(),this.isGroup=!0,this.type="Group"}},eE={type:"move"},sl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let _ of e.hand.values()){let x=a.getJointPose(_,n),d=this._getHandJoint(u,_);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],c=f.position.distanceTo(p.position),h=.02,S=.005;u.inputState.pinching&&c>h+S?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=h-S&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eE)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Zi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},aA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Ar={h:0,s:0,l:0};je=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=nt.workingColorSpace){return this.r=e,this.g=a,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=nt.workingColorSpace){if(e=Gw(e,1),a=Qe(a,0,1),n=Qe(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=Qx(r,s,e+1/3),this.g=Qx(r,s,e),this.b=Qx(r,s,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,a=cn){function n(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,a);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:Fe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=cn){let n=aA[e.toLowerCase()];return n!==void 0?this.setHex(n,a):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=el(e.r),this.g=el(e.g),this.b=el(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return nt.workingToColorSpace(Aa.copy(this),e),Math.round(Qe(Aa.r*255,0,255))*65536+Math.round(Qe(Aa.g*255,0,255))*256+Math.round(Qe(Aa.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=nt.workingColorSpace){nt.workingToColorSpace(Aa.copy(this),a);let n=Aa.r,i=Aa.g,s=Aa.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,f=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=f<=.5?p/(r+o):p/(2-r-o),r){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,a=nt.workingColorSpace){return nt.workingToColorSpace(Aa.copy(this),a),e.r=Aa.r,e.g=Aa.g,e.b=Aa.b,e}getStyle(e=cn){nt.workingToColorSpace(Aa.copy(this),e);let a=Aa.r,n=Aa.g,i=Aa.b;return e!==cn?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+a,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(Hn),e.getHSL(Ar),Hn.s===0&&(Hn.h=Ar.h),Ar.s===0&&(Ar.h=Hn.h);let n=Vx(Hn.h,Ar.h,a),i=Vx(Hn.s,Ar.s,a),s=Vx(Hn.l,Ar.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Aa=new je;je.NAMES=aA;Rr=class extends Ba{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}},Gn=new U,qi=new U,jx=new U,Wi=new U,qo=new U,Wo=new U,$C=new U,$x=new U,e0=new U,t0=new U,a0=new Dt,n0=new Dt,i0=new Dt,Ku=class t{constructor(e=new U,a=new U,n=new U){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Gn.subVectors(e,a),i.cross(Gn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Gn.subVectors(i,a),qi.subVectors(n,a),jx.subVectors(e,a);let r=Gn.dot(Gn),o=Gn.dot(qi),l=Gn.dot(jx),u=qi.dot(qi),f=qi.dot(jx),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let c=1/p,h=(u*l-o*f)*c,S=(r*f-o*l)*c;return s.set(1-h-S,S,h)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(r,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return a0.setScalar(0),n0.setScalar(0),i0.setScalar(0),a0.fromBufferAttribute(e,a),n0.fromBufferAttribute(e,n),i0.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(a0,s.x),r.addScaledVector(n0,s.y),r.addScaledVector(i0,s.z),r}static isFrontFacing(e,a,n,i){return Gn.subVectors(n,a),qi.subVectors(e,a),Gn.cross(qi).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Gn.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;qo.subVectors(i,n),Wo.subVectors(s,n),$x.subVectors(e,n);let l=qo.dot($x),u=Wo.dot($x);if(l<=0&&u<=0)return a.copy(n);e0.subVectors(e,i);let f=qo.dot(e0),p=Wo.dot(e0);if(f>=0&&p<=f)return a.copy(i);let c=l*p-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),a.copy(n).addScaledVector(qo,r);t0.subVectors(e,s);let h=qo.dot(t0),S=Wo.dot(t0);if(S>=0&&h<=S)return a.copy(s);let _=h*u-l*S;if(_<=0&&u>=0&&S<=0)return o=u/(u-S),a.copy(n).addScaledVector(Wo,o);let x=f*S-h*p;if(x<=0&&p-f>=0&&h-S>=0)return $C.subVectors(s,i),o=(p-f)/(p-f+(h-S)),a.copy(i).addScaledVector($C,o);let d=1/(x+_+c);return r=_*d,o=c*d,a.copy(n).addScaledVector(qo,r).addScaledVector(Wo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yi=class{constructor(e=new U(1/0,1/0,1/0),a=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(Vn.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(Vn.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=Vn.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Vn):Vn.fromBufferAttribute(s,r),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ad.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ad.copy(n.boundingBox)),Ad.applyMatrix4(e.matrixWorld),this.union(Ad)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Nu),Td.subVectors(this.max,Nu),Xo.subVectors(e.a,Nu),Yo.subVectors(e.b,Nu),Zo.subVectors(e.c,Nu),!s0(tE,Xo,Yo,Zo,Td)))return!1;Us.subVectors(Yo,Xo),Os.subVectors(Zo,Yo),Tr.subVectors(Xo,Zo);let a=[0,-Us.z,Us.y,0,-Os.z,Os.y,0,-Tr.z,Tr.y,Us.z,0,-Us.x,Os.z,0,-Os.x,Tr.z,0,-Tr.x,-Us.y,Us.x,0,-Os.y,Os.x,0,-Tr.y,Tr.x,0];return s0(a,Xo,Yo,Zo,Td)?(Id.crossVectors(Us,Os),a=[Id.x,Id.y,Id.z],s0(a,Xo,Yo,Zo,Td)):!1}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new U,new U,new U,new U,new U,new U,new U,new U],Vn=new U,Ad=new yi,Xo=new U,Yo=new U,Zo=new U,Us=new U,Os=new U,Tr=new U,Nu=new U,Td=new U,Id=new U,Ir=new U,tE=[1,0,0,0,1,0,0,0,1];Qt=new U,wd=new Ee,aE=0,Wn=class extends xi{constructor(e,a,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aE++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Qb,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?Y0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)wd.fromBufferAttribute(this,a),wd.applyMatrix3(e),this.setXY(a,wd.x,wd.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)Qt.fromBufferAttribute(this,a),Qt.applyMatrix3(e),this.setXYZ(a,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)Qt.fromBufferAttribute(this,a),Qt.applyMatrix4(e),this.setXYZ(a,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)Qt.fromBufferAttribute(this,a),Qt.applyNormalMatrix(e),this.setXYZ(a,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)Qt.fromBufferAttribute(this,a),Qt.transformDirection(e),this.setXYZ(a,Qt.x,Qt.y,Qt.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=this._denormalize(a)),a}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=this._denormalize(a)),a}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=this._denormalize(a)),a}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=this._denormalize(a)),a}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):Vw(e,this.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):qw(e,this.array)}},Ju=class extends Wn{constructor(e,a,n){super(new Uint16Array(e),a,n)}},Qu=class extends Wn{constructor(e,a,n){super(new Uint32Array(e),a,n)}},Xt=class extends Wn{constructor(e,a,n){super(new Float32Array(e),a,n)}},nE=new yi,Bu=new U,r0=new U,Bs=class{constructor(e=new U,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):nE.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bu.subVectors(e,this.center);let a=Bu.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(Bu,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(r0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bu.copy(e.center).add(r0)),this.expandByPoint(Bu.copy(e.center).sub(r0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},iE=0,Cn=new yt,o0=new Ba,Ko=new U,un=new yi,Fu=new yi,di=new U,Ed=new U,Rd=new U,Xn=class t extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iE++}),this.uuid=wc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zw(e)?Qu:Ju)(e,1):this.index=e,this}setIndirect(e,a=0){return this.indirect=e,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,a,n){return Cn.makeTranslation(e,a,n),this.applyMatrix4(Cn),this}scale(e,a,n){return Cn.makeScale(e,a,n),this.applyMatrix4(Cn),this}lookAt(e){return o0.lookAt(e),o0.updateMatrix(),this.applyMatrix4(o0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ko).negate(),this.translate(Ko.x,Ko.y,Ko.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Ed.addVectors(this.boundingBox.min,un.min),Rd.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ed),this.boundingBox.expandByPoint(Rd)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Fu.setFromBufferAttribute(o),this.morphTargetsRelative?(Ed.addVectors(un.min,Fu.min),Rd.addVectors(un.max,Fu.max),un.expandByPoint(Ed),un.expandByPoint(Rd)):(un.expandByPoint(Fu.min),un.expandByPoint(Fu.max))}un.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)di.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(di));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)di.fromBufferAttribute(o,u),l&&(Ko.fromBufferAttribute(e,u),di.add(Ko)),i=Math.max(i,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new U,l[E]=new U;let f=new U,p=new U,c=new U,h=new Ee,S=new Ee,_=new Ee,x=new U,d=new U;function g(E,I,O){u[E]=u[I]=u[O]=1,f.fromBufferAttribute(n,E),p.fromBufferAttribute(n,I),c.fromBufferAttribute(n,O),h.fromBufferAttribute(s,E),S.fromBufferAttribute(s,I),_.fromBufferAttribute(s,O),p.sub(f),c.sub(f),S.sub(h),_.sub(h);let N=1/(S.x*_.y-_.x*S.y);isFinite(N)&&(x.copy(p).multiplyScalar(_.y).addScaledVector(c,-S.y).multiplyScalar(N),d.copy(c).multiplyScalar(S.x).addScaledVector(p,-_.x).multiplyScalar(N),o[E].add(x),o[I].add(x),o[O].add(x),l[E].add(d),l[I].add(d),l[O].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,I=y.length;E<I;++E){let O=y[E],N=O.start,P=O.count;for(let B=N,V=Math.min(e.count,N+P);B<V;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new U,A=new U,b=new U,m=new U;function C(E){b.fromBufferAttribute(i,E),m.copy(b);let I=o[E];v.copy(I),v.sub(b.multiplyScalar(b.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),A.crossVectors(m,I);let N=A.dot(l[E])<0?-1:1;r.setXYZW(E,v.x,v.y,v.z,N)}for(let E=0,I=n.count;E<I;++E)u[E]&&C(E);this._transformed=!0}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==a.count)n=new Wn(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let c=0,h=n.count;c<h;c++)n.setXYZ(c,0,0,0);let i=new U,s=new U,r=new U,o=new U,l=new U,u=new U,f=new U,p=new U;if(e)for(let c=0,h=e.count;c<h;c+=3){let S=e.getX(c+0),_=e.getX(c+1),x=e.getX(c+2);i.fromBufferAttribute(a,S),s.fromBufferAttribute(a,_),r.fromBufferAttribute(a,x),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),o.add(f),l.add(f),u.add(f),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let c=0,h=a.count;c<h;c+=3)i.fromBufferAttribute(a,c+0),s.fromBufferAttribute(a,c+1),r.fromBufferAttribute(a,c+2),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),n.setXYZ(c+0,f.x,f.y,f.z),n.setXYZ(c+1,f.x,f.y,f.z),n.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)di.fromBufferAttribute(e,a),di.normalize(),e.setXYZ(a,di.x,di.y,di.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,p=o.normalized,c=new u.constructor(l.length*f),h=0,S=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*f;for(let d=0;d<f;d++)c[S++]=u[h++]}return new Wn(c,f,p)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,p=u.length;f<p;f++){let c=u[f],h=e(c,n);l.push(h)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let p=0,c=u.length;p<c;p++){let h=u[p];f.push(h.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let f=i[u];this.setAttribute(u,f.clone(a))}let s=e.morphAttributes;for(let u in s){let f=[],p=s[u];for(let c=0,h=p.length;c<h;c++)f.push(p[c].clone(a));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,f=r.length;u<f;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},l0=new U,sE=new U,rE=new He,qn=class{constructor(e=new U(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=l0.subVectors(n,a).cross(sE.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a,n=!0){let i=e.delta(l0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:a.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||rE.getNormalMatrix(e),i=this.coplanarPoint(l0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},oE=0,Ji=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=wc(),this.name="",this.type="Material",this.blending=ul,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=A0,this.blendDst=T0,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qd,this.stencilZFail=Qd,this.stencilZPass=Qd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){Fe(`Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Fe(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,a){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=a[e.map]||null),e.matcap!==void 0&&(this.matcap=a[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=a[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=a[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=a[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=a[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=a[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=a[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=a[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=a[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=a[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=a[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=a[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=a[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=a[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=a[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=a[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=a[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=a[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=a[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=a[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=a[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=a[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=a[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=a[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=a[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=a[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yi=new U,u0=new U,Dd=new U,Pd=new U,dh=class{constructor(e=new U,a=new U(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=Yi.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,a),Yi.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){u0.copy(e).add(a).multiplyScalar(.5),Dd.copy(a).sub(e).normalize(),Pd.copy(this.origin).sub(u0);let s=e.distanceTo(a)*.5,r=-this.direction.dot(Dd),o=Pd.dot(this.direction),l=-Pd.dot(Dd),u=Pd.lengthSq(),f=Math.abs(1-r*r),p,c,h,S;if(f>0)if(p=r*l-o,c=r*o-l,S=s*f,p>=0)if(c>=-S)if(c<=S){let _=1/f;p*=_,c*=_,h=p*(p+r*c+2*o)+c*(r*p+c+2*l)+u}else c=s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;else c=-s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;else c<=-S?(p=Math.max(0,-(-r*s+o)),c=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+c*(c+2*l)+u):c<=S?(p=0,c=Math.min(Math.max(-s,-l),s),h=c*(c+2*l)+u):(p=Math.max(0,-(r*s+o)),c=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+c*(c+2*l)+u);else c=r>0?-s:s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(u0).addScaledVector(Dd,c),h}intersectSphere(e,a){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),i=Yi.dot(Yi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,c=this.origin;return u>=0?(n=(e.min.x-c.x)*u,i=(e.max.x-c.x)*u):(n=(e.max.x-c.x)*u,i=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,r=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,r=(e.min.y-c.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-c.z)*p,l=(e.max.z-c.z)*p):(o=(e.max.z-c.z)*p,l=(e.min.z-c.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,a,n,i,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,p=e.x-r.x,c=e.y-r.y,h=e.z-r.z,S=a.x-r.x,_=a.y-r.y,x=a.z-r.z,d=n.x-r.x,g=n.y-r.y,y=n.z-r.z,v=Math.abs(l),A=Math.abs(u),b=Math.abs(f),m,C,E,I,O,N,P,B,V,J,H,ee;if(v>=A&&v>=b?(E=l,N=p,V=S,ee=d,l>=0?(m=u,C=f,I=c,O=h,P=_,B=x,J=g,H=y):(m=f,C=u,I=h,O=c,P=x,B=_,J=y,H=g)):A>=b?(E=u,N=c,V=_,ee=g,u>=0?(m=f,C=l,I=h,O=p,P=x,B=S,J=y,H=d):(m=l,C=f,I=p,O=h,P=S,B=x,J=d,H=y)):(E=f,N=h,V=x,ee=y,f>=0?(m=l,C=u,I=p,O=c,P=S,B=_,J=d,H=g):(m=u,C=l,I=c,O=p,P=_,B=S,J=g,H=d)),E===0)return null;let q=m/E,$=C/E,Se=1/E,_e=I-q*N,We=O-$*N,K=P-q*V,pe=B-$*V,Me=J-q*ee,Re=H-$*ee,me=Me*pe-Re*K,se=_e*Re-We*Me,Pe=K*We-pe*_e;if(i){if(me<0||se<0||Pe<0)return null}else if((me<0||se<0||Pe<0)&&(me>0||se>0||Pe>0))return null;let ue=me+se+Pe;if(ue===0)return null;let Oe=Se*(me*N+se*V+Pe*ee);return(ue>0?Oe<0:Oe>0)?null:this.at(Oe/ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fs=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eb=new yt,wr=new dh,Ud=new Bs,tb=new U,Od=new U,Nd=new U,Bd=new U,ab=new U,nb=new U,ib=new U,Fd=new Ee,zd=new Ee,kd=new Ee,c0=new Dt,Hd=new Dt,sb=new U,Gd=new U,Vt=class extends Ba{constructor(e=new Xn,a=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){return this.getVertexAttribute("position",e,a)}getVertexAttribute(e,a,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,a);let l=this.morphTargetInfluences;if(r&&l){Hd.setScalar(0);for(let u=0,f=r.length;u<f;u++){let p=l[u];p!==0&&(c0.fromBufferAttribute(r[u],a),o?Hd.addScaledVector(c0,p):Hd.addScaledVector(c0.sub(n),p))}n.add(Hd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ud.copy(n.boundingSphere),Ud.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(Ud.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Ud,tb)===null||wr.origin.distanceToSquared(tb)>(e.far-e.near)**2))&&(eb.copy(s).invert(),wr.copy(e.ray).applyMatrix4(eb),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,wr)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,c=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let S=0,_=c.length;S<_;S++){let x=c[S],d=r[x.materialIndex],g=Math.max(x.start,h.start),y=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let v=g,A=y;v<A;v+=3){let b=o.getX(v),m=o.getX(v+1),C=o.getX(v+2);i=Vd(this,d,e,n,u,f,p,b,m,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,a.push(i))}}else{let S=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let x=S,d=_;x<d;x+=3){let g=o.getX(x),y=o.getX(x+1),v=o.getX(x+2);i=Vd(this,r,e,n,u,f,p,g,y,v),i&&(i.faceIndex=Math.floor(x/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let S=0,_=c.length;S<_;S++){let x=c[S],d=r[x.materialIndex],g=Math.max(x.start,h.start),y=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let v=g,A=y;v<A;v+=3){let b=v,m=v+1,C=v+2;i=Vd(this,d,e,n,u,f,p,b,m,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,a.push(i))}}else{let S=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let x=S,d=_;x<d;x+=3){let g=x,y=x+1,v=x+2;i=Vd(this,r,e,n,u,f,p,g,y,v),i&&(i.faceIndex=Math.floor(x/3),a.push(i))}}}};ju=class extends Na{constructor(e=null,a=1,n=1,i,s,r,o,l,u=Ft,f=Ft,p,c){super(null,r,o,l,u,f,i,s,p,c),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$u=class extends Wn{constructor(e,a,n,i=1){super(e,a,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jo=new yt,rb=new yt,qd=[],ob=new yi,uE=new yt,zu=new Vt,ku=new Bs,ec=class extends Vt{constructor(e,a,n){super(e,a),this.isInstancedMesh=!0,this.instanceMatrix=new $u(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,uE)}computeBoundingBox(){let e=this.geometry,a=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Jo),ob.copy(e.boundingBox).applyMatrix4(Jo),this.boundingBox.union(ob)}computeBoundingSphere(){let e=this.geometry,a=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Jo),ku.copy(e.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(ku)}copy(e,a){return super.copy(e,a),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,a){return this.instanceColor===null?a.setRGB(1,1,1):a.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,a){return a.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,a){let n=a.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,a){let n=this.matrixWorld,i=this.count;if(zu.geometry=this.geometry,zu.material=this.material,zu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ku.copy(this.boundingSphere),ku.applyMatrix4(n),e.ray.intersectsSphere(ku)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Jo),rb.multiplyMatrices(n,Jo),zu.matrixWorld=rb,zu.raycast(e,qd);for(let r=0,o=qd.length;r<o;r++){let l=qd[r];l.instanceId=s,l.object=this,a.push(l)}qd.length=0}}setColorAt(e,a){return this.instanceColor===null&&(this.instanceColor=new $u(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),a.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,a){return a.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,a){let n=a.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ju(new Float32Array(i*this.count),i,this.count,Hh,hn));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<n.length;u++)r+=n[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Er=new Bs,cE=new Ee(.5,.5),Wd=new U,zs=class{constructor(e=new qn,a=new qn,n=new qn,i=new qn,s=new qn,r=new qn){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=bn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],f=s[4],p=s[5],c=s[6],h=s[7],S=s[8],_=s[9],x=s[10],d=s[11],g=s[12],y=s[13],v=s[14],A=s[15];if(i[0].setComponents(u-r,h-f,d-S,A-g).normalize(),i[1].setComponents(u+r,h+f,d+S,A+g).normalize(),i[2].setComponents(u+o,h+p,d+_,A+y).normalize(),i[3].setComponents(u-o,h-p,d-_,A-y).normalize(),n)i[4].setComponents(l,c,x,v).normalize(),i[5].setComponents(u-l,h-c,d-x,A-v).normalize();else if(i[4].setComponents(u-l,h-c,d-x,A-v).normalize(),a===bn)i[5].setComponents(u+l,h+c,d+x,A+v).normalize();else if(a===al)i[5].setComponents(l,c,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Er.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);let a=cE.distanceTo(e.center);return Er.radius=.7071067811865476+a,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(Wd.x=i.normal.x>0?e.max.x:e.min.x,Wd.y=i.normal.y>0?e.max.y:e.min.y,Wd.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wd)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lb=new yt,hh=class t{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let a=e.cameras,n=this._frustums;for(let i=0;i<a.length;i++){let s=a[i];lb.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new zs),n[i].setFromProjectionMatrix(lb,s.coordinateSystem,s.reversedDepth)}return this._count=a.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsBox(e))return!0;return!1}containsPoint(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let a=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)a[i]===void 0&&(a[i]=new zs),a[i].copy(n[i]);return this._count=e._count,this}clone(){return new t().copy(this)}},tc=class extends Na{constructor(e=[],a=ji,n,i,s,r,o,l,u,f){super(e,a,n,i,s,r,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Na{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends Na{constructor(e,a,n=Yn,i,s,r,o=Ft,l=Ft,u,f=gi,p=1){if(f!==gi&&f!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:a,depth:p};super(c,i,s,r,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new il(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return a.compareFunction=this.compareFunction,a}},nc=class extends Qi{constructor(e,a=Yn,n=ji,i,s,r=Ft,o=Ft,l,u=gi){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,a,n,i,s,r,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ic=class extends Na{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_i=class t extends Xn{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],p=[],c=0,h=0;S("z","y","x",-1,-1,n,a,e,r,s,0),S("z","y","x",1,-1,n,a,-e,r,s,1),S("x","z","y",1,1,e,n,a,i,r,2),S("x","z","y",1,-1,e,n,-a,i,r,3),S("x","y","z",1,-1,e,a,n,i,s,4),S("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2));function S(_,x,d,g,y,v,A,b,m,C,E){let I=v/m,O=A/C,N=v/2,P=A/2,B=b/2,V=m+1,J=C+1,H=0,ee=0,q=new U;for(let $=0;$<J;$++){let Se=$*O-P;for(let _e=0;_e<V;_e++){let We=_e*I-N;q[_]=We*g,q[x]=Se*y,q[d]=B,u.push(q.x,q.y,q.z),q[_]=0,q[x]=0,q[d]=b>0?1:-1,f.push(q.x,q.y,q.z),p.push(_e/m),p.push(1-$/C),H+=1}}for(let $=0;$<C;$++)for(let Se=0;Se<m;Se++){let _e=c+Se+V*$,We=c+Se+V*($+1),K=c+(Se+1)+V*($+1),pe=c+(Se+1)+V*$;l.push(_e,We,pe),l.push(We,K,pe),ee+=6}o.addGroup(h,ee,E),h+=ee,c+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},rl=class t extends Xn{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let f=[],p=[],c=[],h=[],S=0,_=[],x=n/2,d=0;g(),r===!1&&(e>0&&y(!0),a>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2));function g(){let v=new U,A=new U,b=0,m=(a-e)/n;for(let C=0;C<=s;C++){let E=[],I=C/s,O=I*(a-e)+e;for(let N=0;N<=i;N++){let P=N/i,B=P*l+o,V=Math.sin(B),J=Math.cos(B);A.x=O*V,A.y=-I*n+x,A.z=O*J,p.push(A.x,A.y,A.z),v.set(V,m,J).normalize(),c.push(v.x,v.y,v.z),h.push(P,1-I),E.push(S++)}_.push(E)}for(let C=0;C<i;C++)for(let E=0;E<s;E++){let I=_[E][C],O=_[E+1][C],N=_[E+1][C+1],P=_[E][C+1];(e>0||E!==0)&&(f.push(I,O,P),b+=3),(a>0||E!==s-1)&&(f.push(O,N,P),b+=3)}u.addGroup(d,b,0),d+=b}function y(v){let A=S,b=new Ee,m=new U,C=0,E=v===!0?e:a,I=v===!0?1:-1;for(let N=1;N<=i;N++)p.push(0,x*I,0),c.push(0,I,0),h.push(.5,.5),S++;let O=S;for(let N=0;N<=i;N++){let B=N/i*l+o,V=Math.cos(B),J=Math.sin(B);m.x=E*J,m.y=x*I,m.z=E*V,p.push(m.x,m.y,m.z),c.push(0,I,0),b.x=V*.5+.5,b.y=J*.5*I+.5,h.push(b.x,b.y),S++}for(let N=0;N<i;N++){let P=A+N,B=O+N;v===!0?f.push(B,B+1,P):f.push(B+1,B,P),C+=3}u.addGroup(d,C,v===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sc=class t extends rl{constructor(e=1,a=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,a,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:a,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,a){let n=this.getUtoTmapping(e);return this.getPoint(n,a)}getPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return a}getSpacedPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPointAt(n/e));return a}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let a=[],n,i=this.getPoint(0),s=0;a.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),a.push(s),i=n;return this.cacheArcLengths=a,a}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,a=null){let n=this.getLengths(),i=0,s=n.length,r;a?r=a:r=e*n[s-1];let o=0,l=s-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-r,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let f=n[i],c=n[i+1]-f,h=(r-f)/c;return(i+h)/(s-1)}getTangent(e,a){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=a||(r.isVector2?new Ee:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,a){let n=this.getUtoTmapping(e);return this.getTangent(n,a)}computeFrenetFrames(e,a=!1){let n=new U,i=[],s=[],r=[],o=new U,l=new yt;for(let h=0;h<=e;h++){let S=h/e;i[h]=this.getTangentAt(S,new U)}s[0]=new U,r[0]=new U;let u=Number.MAX_VALUE,f=Math.abs(i[0].x),p=Math.abs(i[0].y),c=Math.abs(i[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),c<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(Qe(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,S))}r[h].crossVectors(i[h],s[h])}if(a===!0){let h=Math.acos(Qe(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let S=1;S<=e;S++)s[S].applyMatrix4(l.makeRotationAxis(i[S],h*S)),r[S].crossVectors(i[S],s[S])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rc=class extends An{constructor(e=0,a=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=a,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,a=new Ee){let n=a,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),c=l-this.aX,h=u-this.aY;l=c*f-h*p+this.aX,u=c*p+h*f+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ph=class extends rc{constructor(e,a,n,i,s,r){super(e,a,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};ub=new U,cb=new U,f0=new Z0,d0=new Z0,h0=new Z0,mh=class extends An{constructor(e=[],a=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=a,this.curveType=n,this.tension=i}getPoint(e,a=new U){let n=a,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,f;this.closed||o>0?u=i[(o-1)%s]:(cb.subVectors(i[0],i[1]).add(i[0]),u=cb);let p=i[o%s],c=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(ub.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=ub),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,S=Math.pow(u.distanceToSquared(p),h),_=Math.pow(p.distanceToSquared(c),h),x=Math.pow(c.distanceToSquared(f),h);_<1e-4&&(_=1),S<1e-4&&(S=_),x<1e-4&&(x=_),f0.initNonuniformCatmullRom(u.x,p.x,c.x,f.x,S,_,x),d0.initNonuniformCatmullRom(u.y,p.y,c.y,f.y,S,_,x),h0.initNonuniformCatmullRom(u.z,p.z,c.z,f.z,S,_,x)}else this.curveType==="catmullrom"&&(f0.initCatmullRom(u.x,p.x,c.x,f.x,this.tension),d0.initCatmullRom(u.y,p.y,c.y,f.y,this.tension),h0.initCatmullRom(u.z,p.z,c.z,f.z,this.tension));return n.set(f0.calc(l),d0.calc(l),h0.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};gh=class extends An{constructor(e=new Ee,a=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new Ee){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Gu(e,i.x,s.x,r.x,o.x),Gu(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xh=class extends An{constructor(e=new U,a=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new U){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Gu(e,i.x,s.x,r.x,o.x),Gu(e,i.y,s.y,r.y,o.y),Gu(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sh=class extends An{constructor(e=new Ee,a=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=a}getPoint(e,a=new Ee){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new Ee){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends An{constructor(e=new U,a=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=a}getPoint(e,a=new U){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new U){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yh=class extends An{constructor(e=new Ee,a=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new Ee){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(Hu(e,i.x,s.x,r.x),Hu(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends An{constructor(e=new U,a=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new U){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(Hu(e,i.x,s.x,r.x),Hu(e,i.y,s.y,r.y),Hu(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,a=new Ee){let n=a,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],u=i[r],f=i[r>i.length-2?i.length-1:r+1],p=i[r>i.length-3?i.length-1:r+2];return n.set(fb(o,l.x,u.x,f.x,p.x),fb(o,l.y,u.y,f.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new Ee().fromArray(i))}return this}},SE=Object.freeze({__proto__:null,ArcCurve:ph,CatmullRomCurve3:mh,CubicBezierCurve:gh,CubicBezierCurve3:xh,EllipseCurve:rc,LineCurve:Sh,LineCurve3:vh,QuadraticBezierCurve:yh,QuadraticBezierCurve3:Dr,SplineCurve:_h}),Pr=class t extends Xn{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,p=e/o,c=a/l,h=[],S=[],_=[],x=[];for(let d=0;d<f;d++){let g=d*c-r;for(let y=0;y<u;y++){let v=y*p-s;S.push(v,-g,0),_.push(0,0,1),x.push(y/o),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){let y=g+u*d,v=g+u*(d+1),A=g+1+u*(d+1),b=g+1+u*d;h.push(y,v,b),h.push(v,A,b)}this.setIndex(h),this.setAttribute("position",new Xt(S,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},oc=class t extends Xn{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,f=[],p=new U,c=new U,h=[],S=[],_=[],x=[];for(let d=0;d<=n;d++){let g=[],y=d/n,v=r+y*o,A=e*Math.cos(v),b=Math.sqrt(e*e-A*A),m=0;d===0&&r===0?m=.5/a:d===n&&l===Math.PI&&(m=-.5/a);for(let C=0;C<=a;C++){let E=C/a,I=i+E*s;p.x=-b*Math.cos(I),p.y=A,p.z=b*Math.sin(I),S.push(p.x,p.y,p.z),c.copy(p).normalize(),_.push(c.x,c.y,c.z),x.push(E+m,1-y),g.push(u++)}f.push(g)}for(let d=0;d<n;d++)for(let g=0;g<a;g++){let y=f[d][g+1],v=f[d][g],A=f[d+1][g],b=f[d+1][g+1];(d!==0||r>0)&&h.push(y,v,b),(d!==n-1||l<Math.PI)&&h.push(v,A,b)}this.setIndex(h),this.setAttribute("position",new Xt(S,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},lc=class t extends Xn{constructor(e=new Dr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),a=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:a,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(a,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new U,l=new U,u=new Ee,f=new U,p=[],c=[],h=[],S=[];_(),this.setIndex(S),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2));function _(){for(let y=0;y<a;y++)x(y);x(s===!1?a:0),g(),d()}function x(y){f=e.getPointAt(y/a,f);let v=r.normals[y],A=r.binormals[y];for(let b=0;b<=i;b++){let m=b/i*Math.PI*2,C=Math.sin(m),E=-Math.cos(m);l.x=E*v.x+C*A.x,l.y=E*v.y+C*A.y,l.z=E*v.z+C*A.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=a;y++)for(let v=1;v<=i;v++){let A=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),m=(i+1)*y+v,C=(i+1)*(y-1)+v;S.push(A,b,C),S.push(b,m,C)}}function g(){for(let y=0;y<=a;y++)for(let v=0;v<=i;v++)u.x=y/a,u.y=v/i,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new SE[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};nA={clone:Fr,merge:Ia},yE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_E=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yE,this.fragmentShader=_E,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=vE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}fromJSON(e,a){if(super.fromJSON(e,a),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=a[i.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new He().fromArray(i.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mh=class extends Mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ks=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uc=class extends Ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Nh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lh=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ch=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Hs=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bh=class extends Hs{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:g0,endingEnd:g0}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case x0:s=e,o=2*a-n;break;case S0:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case x0:r=e,l=2*n-a;break;case S0:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,f=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,p=this._offsetNext,c=this._weightPrev,h=this._weightNext,S=(n-a)/(i-a),_=S*S,x=_*S,d=-c*x+2*c*_-c*S,g=(1+c)*x+(-1.5-2*c)*_+(-.5+c)*S+1,y=(-1-h)*x+(1.5+h)*_+.5*S,v=h*x-h*_;for(let A=0;A!==o;++A)s[A]=d*r[f+A]+g*r[u+A]+y*r[l+A]+v*r[p+A];return s}},Ah=class extends Hs{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-a)/(i-a),p=1-f;for(let c=0;c!==o;++c)s[c]=r[u+c]*p+r[l+c]*f;return s}},Th=class extends Hs{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ih=class extends Hs{interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let S=(n-a)/(i-a),_=1-S;for(let x=0;x!==o;++x)s[x]=r[u+x]*_+r[l+x]*S;return s}let c=o*2,h=e-1;for(let S=0;S!==o;++S){let _=r[u+S],x=r[l+S],d=h*c+S*2,g=p[d],y=p[d+1],v=e*c+S*2,A=f[v],b=f[v+1],m=LE(n,a,g,A,i);s[S]=iA(m,_,y,b,x)}return s}};dn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(a,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Xd(e.settings)&&(n.settings={inTangents:Qo(e.settings.inTangents,Array),outTangents:Qo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let a=new Ih(this.times,this.values,this.getValueSize(),e);return this.settings&&(a.inTangents=this.settings.inTangents,a.outTangents=this.settings.outTangents),a}setInterpolation(e){let a;switch(e){case Vu:a=this.InterpolantFactoryMethodDiscrete;break;case oh:a=this.InterpolantFactoryMethodLinear;break;case Jd:a=this.InterpolantFactoryMethodSmooth;break;case m0:a=this.InterpolantFactoryMethodBezier;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vu;case this.InterpolantFactoryMethodLinear:return oh;case this.InterpolantFactoryMethodSmooth:return Jd;case this.InterpolantFactoryMethodBezier:return m0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e;Xd(this.settings)&&(hb(this.settings.inTangents,e),hb(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e;Xd(this.settings)&&(pb(this.settings.inTangents,e),pb(this.settings.outTangents,e))}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Be("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&Hw(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){Be("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jd,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*n,c=p-n,h=p+n;for(let S=0;S!==n;++S){let _=a[p+S];if(_!==a[c+S]||_!==a[h+S]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,c=r*n;for(let h=0;h!==n;++h)a[c+h]=a[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,Xd(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=oh;Gs=class extends dn{constructor(e,a,n){super(e,a,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Vu;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;wh=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}};wh.prototype.ValueTypeName="color";Eh=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}};Eh.prototype.ValueTypeName="number";Rh=class extends Hs{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let f=u+o;u!==f;u+=4)Si.slerpFlat(s,0,r,u-o,r,u,l);return s}},cc=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}};cc.prototype.ValueTypeName="quaternion";cc.prototype.InterpolantFactoryMethodSmooth=void 0;Vs=class extends dn{constructor(e,a,n){super(e,a,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Vu;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;Dh=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}};Dh.prototype.ValueTypeName="vector";Ph=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,c=u.length;p<c;p+=2){let h=u[p],S=u[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sA=new Ph,Uh=class{constructor(e){this.manager=e!==void 0?e:sA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uh.DEFAULT_MATERIAL_NAME="__DEFAULT";fc=class extends Ba{static registerNode(e){this.prototype._lightNode=e}constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=a}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,a}},p0=new yt,mb=new U,gb=new U,dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Ya,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera;mb.setFromMatrixPosition(e.matrixWorld),a.position.copy(mb),gb.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(gb),a.updateMatrixWorld(),this._updateMatrix(a,this.matrix,this._frustum)}_updateMatrix(e,a,n,i){p0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(p0,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===al||e.reversedDepth?a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),a.multiply(p0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yd=new U,Zd=new Si,hi=new U,hc=class extends Ba{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yd,Zd,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yd,Zd,hi.set(1,1,1)).invert()}updateWorldMatrix(e,a,n=!1){let i=super.updateWorldMatrix(e,a,n);return this.matrixWorld.decompose(Yd,Zd,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yd,Zd,hi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ns=new U,xb=new Ee,Sb=new Ee,Ta=class extends hc{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=lh*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gx*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lh*2*Math.atan(Math.tan(Gx*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,a){return this.getViewBounds(e,xb,Sb),a.subVectors(Sb,xb)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(Gx*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},v0=class extends dc{constructor(){super(new Ta(90,1,.5,500)),this.isPointLightShadow=!0}},pc=class extends fc{constructor(e,a,n=0,i=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new v0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.distance=this.distance,a.object.decay=this.decay,a.object.shadow=this.shadow.toJSON(),a}},mc=class extends hc{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},y0=class extends dc{constructor(){super(new mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gc=class extends fc{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ba.DEFAULT_UP),this.updateMatrix(),this.target=new Ba,this.shadow=new y0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.shadow=this.shadow.toJSON(),a.object.target=this.target.uuid,a}},jo=-90,$o=1,ol=class extends Ba{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ta(jo,$o,e,a);i.layers=this.layers,this.add(i);let s=new Ta(jo,$o,e,a);s.layers=this.layers,this.add(s);let r=new Ta(jo,$o,e,a);r.layers=this.layers,this.add(r);let o=new Ta(jo,$o,e,a);o.layers=this.layers,this.add(o);let l=new Ta(jo,$o,e,a);l.layers=this.layers,this.add(l);let u=new Ta(jo,$o,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===al)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,f]=this.children,p=e.getRenderTarget(),c=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,o),e.setRenderTarget(n,3,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,l),e.setRenderTarget(n,4,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,u),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,f),e.setRenderTarget(p,c,h),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},Oh=class extends Ta{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},J0="\\[\\]\\.:\\/",CE=new RegExp("["+J0+"]","g"),Q0="[^"+J0+"]",bE="[^"+J0.replace("\\.","")+"]",AE=/((?:WC+[\/:])*)/.source.replace("WC",Q0),TE=/(WCOD+)?/.source.replace("WCOD",bE),IE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Q0),wE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Q0),EE=new RegExp("^"+AE+TE+IE+wE+"$"),RE=["material","materials","bones","map"],Kd=["__proto__","constructor","prototype"],_0=class{constructor(e,a,n){let i=n||Ut.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Ut=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(CE,"")}static parseTrackName(e){let a=EE.exec(e);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);RE.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kd.includes(n)||Kd.includes(a.objectIndex)||Kd.includes(i)||Kd.includes(s)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;Be("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=_0;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];nO=new Float32Array(1),M0=class{static{this.prototype.isMatrix2=!0}constructor(e,a,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,a,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,a=0){for(let n=0;n<4;n++)this.elements[n]=e[n+a];return this}set(e,a,n,i){let s=this.elements;return s[0]=e,s[2]=a,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function TA(){let t=null,e=!1,a=null,n=null;function i(s,r){n=t.requestAnimationFrame(i),a(s,r)}return{start:function(){e!==!0&&a!==null&&t!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function UE(t){let e=new WeakMap;function a(l,u){let f=l.array,p=l.usage,c=f.byteLength,h=t.createBuffer();t.bindBuffer(u,h),t.bufferData(u,f,p),l.onUploadCallback();let S;if(f instanceof Float32Array)S=t.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)S=t.HALF_FLOAT;else if(f instanceof Uint16Array)S=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)S=t.SHORT;else if(f instanceof Uint32Array)S=t.UNSIGNED_INT;else if(f instanceof Int32Array)S=t.INT;else if(f instanceof Int8Array)S=t.BYTE;else if(f instanceof Uint8Array)S=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)S=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:S,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,u,f){let p=u.array,c=u.updateRanges;if(t.bindBuffer(f,l),c.length===0)t.bufferSubData(f,0,p);else{c.sort(i);let h=0;for(let S=1;S<c.length;S++){let _=c[h],x=c[S];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,c[h]=x)}c.length=h+1;for(let S=0,_=c.length;S<_;S++){let x=c[S];t.bufferSubData(f,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(l,u){return l.start-u.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(t.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,a(l,u));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,u),f.version=l.version}}return{get:s,remove:r,update:o}}function bp(t,e,a){return new Dc(t,{minFilter:Nr,generateMipmaps:e,type:Zn,colorSpace:qu,depthBuffer:a})}function hl(t,e,a){return new Mi({name:t,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:a,side:ga,blending:Ur,depthTest:!1,depthWrite:!1})}function rA(t){return hl(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oA(t){return hl(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function g2(){return hl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function S2(t,e,a,n,i,s){let r=new je(0),o=i===!0?0:1,l,u,f=null,p=0,c=null,h=new WeakMap,S=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let m=b.mapping;(m===ji||m===Ws||m===yc||m===_c)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(A):b=e.get(b)}return b}function x(A){let b=A.background,m=h.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},h.set(A,m));let C=A.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==C){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;S===null&&(S=new aS(t)),m.renderTarget=S.fromTexture(b,C,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=C}return m.renderTarget.texture}function d(A){let b=!1,m=_(A);m===null?y(r,o):m&&m.isColor&&(y(m,1),b=!0);let C=t.xr.getEnvironmentBlendMode();C==="additive"?a.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(t.autoClear||b)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(A,b){let m=_(b);m&&m.isCubeTexture?(u===void 0&&(u=new Vt(new _i(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Fr(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:ga,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(IA),u.material.toneMapped=nt.getTransfer(m.colorSpace)!==ht,(f!==m||p!==m.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=m,p=m.version,c=t.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Vt(new Pr(2,2),new Mi({name:"BackgroundMaterial",uniforms:Fr(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=nt.getTransfer(m.colorSpace)!==ht,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||p!==m.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,f=m,p=m.version,c=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,b){A.getRGB(Mp,K0(t)),a.buffers.color.setClear(Mp.r,Mp.g,Mp.b,b,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return r},setClearColor:function(A,b=1){r.set(A),o=b,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(r,o)},render:d,addToRenderList:g,dispose:v}}function v2(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,r=!1;function o(O,N,P,B,V){let J=!1,H=p(O,B,P,N);s!==H&&(s=H,u(s.object)),J=h(O,B,P,V),J&&S(O,B,P,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,v(O,N,P,B),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function u(O){return t.bindVertexArray(O)}function f(O){return t.deleteVertexArray(O)}function p(O,N,P,B){let V=B.wireframe===!0,J=n[N.id];J===void 0&&(J={},n[N.id]=J);let H=O.isInstancedMesh===!0?O.id:0,ee=J[H];ee===void 0&&(ee={},J[H]=ee);let q=ee[P.id];q===void 0&&(q={},ee[P.id]=q);let $=q[V];return $===void 0&&($=c(l()),q[V]=$),$}function c(O){let N=[],P=[],B=[];for(let V=0;V<a;V++)N[V]=0,P[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:B,object:O,attributes:{},index:null}}function h(O,N,P,B){let V=s.attributes,J=N.attributes,H=0,ee=P.getAttributes();for(let q in ee)if(ee[q].location>=0){let Se=V[q],_e=J[q];if(_e===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(_e=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(_e=O.instanceColor)),Se===void 0||Se.attribute!==_e||_e&&Se.data!==_e.data)return!0;H++}return s.attributesNum!==H||s.index!==B}function S(O,N,P,B){let V={},J=N.attributes,H=0,ee=P.getAttributes();for(let q in ee)if(ee[q].location>=0){let Se=J[q];Se===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Se=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Se=O.instanceColor));let _e={};_e.attribute=Se,Se&&Se.data&&(_e.data=Se.data),V[q]=_e,H++}s.attributes=V,s.attributesNum=H,s.index=B}function _(){let O=s.newAttributes;for(let N=0,P=O.length;N<P;N++)O[N]=0}function x(O){d(O,0)}function d(O,N){let P=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;P[O]=1,B[O]===0&&(t.enableVertexAttribArray(O),B[O]=1),V[O]!==N&&(t.vertexAttribDivisor(O,N),V[O]=N)}function g(){let O=s.newAttributes,N=s.enabledAttributes;for(let P=0,B=N.length;P<B;P++)N[P]!==O[P]&&(t.disableVertexAttribArray(P),N[P]=0)}function y(O,N,P,B,V,J,H){H===!0?t.vertexAttribIPointer(O,N,P,V,J):t.vertexAttribPointer(O,N,P,B,V,J)}function v(O,N,P,B){_();let V=B.attributes,J=P.getAttributes(),H=N.defaultAttributeValues;for(let ee in J){let q=J[ee];if(q.location>=0){let $=V[ee];if($===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){let Se=$.normalized,_e=$.itemSize,We=e.get($);if(We===void 0)continue;let K=We.buffer,pe=We.type,Me=We.bytesPerElement,Re=pe===t.INT||pe===t.UNSIGNED_INT||$.gpuType===Fh;if($.isInterleavedBufferAttribute){let me=$.data,se=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Pe=$.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ue=0;ue<q.locationSize;ue++)d(q.location+ue,me.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ue=0;ue<q.locationSize;ue++)x(q.location+ue);t.bindBuffer(t.ARRAY_BUFFER,K);for(let ue=0;ue<q.locationSize;ue++)y(q.location+ue,_e/q.locationSize,pe,Se,se*Me,(Pe+_e/q.locationSize*ue)*Me,Re)}else{if($.isInstancedBufferAttribute){for(let me=0;me<q.locationSize;me++)d(q.location+me,$.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<q.locationSize;me++)x(q.location+me);t.bindBuffer(t.ARRAY_BUFFER,K);for(let me=0;me<q.locationSize;me++)y(q.location+me,_e/q.locationSize,pe,Se,_e*Me,_e/q.locationSize*me*Me,Re)}}else if(H!==void 0){let Se=H[ee];if(Se!==void 0)switch(Se.length){case 2:t.vertexAttrib2fv(q.location,Se);break;case 3:t.vertexAttrib3fv(q.location,Se);break;case 4:t.vertexAttrib4fv(q.location,Se);break;default:t.vertexAttrib1fv(q.location,Se)}}}}g()}function A(){E();for(let O in n){let N=n[O];for(let P in N){let B=N[P];for(let V in B){let J=B[V];for(let H in J)f(J[H].object),delete J[H];delete B[V]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let N=n[O.id];for(let P in N){let B=N[P];for(let V in B){let J=B[V];for(let H in J)f(J[H].object),delete J[H];delete B[V]}}delete n[O.id]}function m(O){for(let N in n){let P=n[N];for(let B in P){let V=P[B];if(V[O.id]===void 0)continue;let J=V[O.id];for(let H in J)f(J[H].object),delete J[H];delete V[O.id]}}}function C(O){for(let N in n){let P=n[N],B=O.isInstancedMesh===!0?O.id:0,V=P[B];if(V!==void 0){for(let J in V){let H=V[J];for(let ee in H)f(H[ee].object),delete H[ee];delete V[J]}delete P[B],Object.keys(P).length===0&&delete n[N]}}}function E(){I(),r=!0,s!==i&&(s=i,u(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:C,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:g}}function y2(t,e,a){let n;function i(l){n=l}function s(l,u){t.drawArrays(n,l,u),a.update(u,n,1)}function r(l,u,f){f!==0&&(t.drawArraysInstanced(n,l,u,f),a.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let c=0;for(let h=0;h<f;h++)c+=u[h];a.update(c,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function _2(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(m){return!(m!==Kn&&n.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let C=m===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ya&&m!==hn&&!C&&n.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",f=l(u);f!==u&&(Fe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=a.logarithmicDepthBuffer===!0&&p===!1;a.reversedDepthBuffer===!0&&p===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&p===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:S,maxTextureSize:_,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:v,maxSamples:A,samples:b}}function M2(t){let e=this,a=null,n=0,i=!1,s=!1,r=new qn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){let h=p.length!==0||c||n!==0||i;return i=c,n=p.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,c){a=f(p,c,0)},this.setState=function(p,c,h){let S=p.clippingPlanes,_=p.clipIntersection,x=p.clipShadows,d=t.get(p);if(!i||S===null||S.length===0||s&&!x)s?f(null):u();else{let g=s?0:n,y=g*4,v=d.clippingState||null;l.value=v,v=f(S,c,y,h);for(let A=0;A!==y;++A)v[A]=a[A];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,c,h,S){let _=p!==null?p.length:0,x=null;if(_!==0){if(x=l.value,S!==!0||x===null){let d=h+_*4,g=c.matrixWorldInverse;o.getNormalMatrix(g),(x===null||x.length<d)&&(x=new Float32Array(d));for(let y=0,v=h;y!==_;++y,v+=4)r.copy(p[y]).applyMatrix4(g,o),r.normal.toArray(x,v),x[v+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function I2(){return hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wA}u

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
	`)}function w2(){return hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:EA}},`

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
	`)}function E2(){return hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C2}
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
	`)}function R2(t){let e=new WeakMap,a=new WeakMap,n=null;function i(c,h=!1){return c==null?null:h?r(c):s(c)}function s(c){if(c&&c.isTexture){let h=c.mapping;if(h===yc||h===_c)if(e.has(c)){let S=e.get(c).texture;return o(S,c.mapping)}else{let S=c.image;if(S&&S.height>0){let _=new Dc(S.height);return _.fromEquirectangularTexture(t,c),e.set(c,_),c.addEventListener("dispose",u),o(_.texture,c.mapping)}else return null}}return c}function r(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,S=h===yc||h===_c,_=h===ji||h===Ws;if(S||_){let x=a.get(c),d=x!==void 0?x.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new dl(t)),x=S?n.fromEquirectangular(c,x):n.fromCubemap(c,x),x.texture.pmremVersion=c.pmremVersion,a.set(c,x),x.texture;if(x!==void 0)return x.texture;{let g=c.image;return S&&g&&g.height>0||_&&g&&l(g)?(n===null&&(n=new dl(t)),x=S?n.fromEquirectangular(c):n.fromCubemap(c),x.texture.pmremVersion=c.pmremVersion,a.set(c,x),c.addEventListener("dispose",f),x.texture):null}}}return c}function o(c,h){return h===yc?c.mapping=ji:h===_c&&(c.mapping=Ws),c}function l(c){let h=0,S=6;for(let _=0;_<S;_++)c[_]!==void 0&&h++;return h===S}function u(c){let h=c.target;h.removeEventListener("dispose",u);let S=e.get(h);S!==void 0&&(e.delete(h),S.dispose())}function f(c){let h=c.target;h.removeEventListener("dispose",f);let S=a.get(h);S!==void 0&&(a.delete(h),S.dispose())}function p(){e=new WeakMap,a=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function D2(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i=t.getExtension(n);return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&mi("WebGLRenderer: "+n+" extension not supported."),i}}}function P2(t,e,a,n){let i={},s=new WeakMap,r=new FinalizationRegistry(S=>delete i[S]);function o(S){l(S.target)}function l(S){S.index!==null&&e.remove(S.index);for(let x in S.attributes)e.remove(S.attributes[x]);S.removeEventListener("dispose",o),delete i[S.id],r.unregister(S);let _=s.get(S);_&&(e.remove(_),s.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,a.memory.geometries--}function u(S,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),r.register(_,_.id,_),a.memory.geometries++),_}function f(S){let _=S.attributes;for(let x in _)e.update(_[x],t.ARRAY_BUFFER)}function p(S){let _=S.index,x=S.attributes.position,d=0;if(x===void 0)return;let g=_!==null?_.count:x.count-1,y=x.count>=65535?Qu:Ju,v=new y(Math.ceil(g/3)*6,1),A=v.array;if(_!==null){let m=_.array;d=_.version;for(let C=0,E=0;C<g;C+=3){let I=m[C+0],O=m[C+1],N=m[C+2];A[E++]=I,A[E++]=O,A[E++]=O,A[E++]=N,A[E++]=N,A[E++]=I}}else{d=x.version;for(let m=0,C=0;m<g;m+=3){let E=m+0,I=m+1,O=m+2;A[C++]=E,A[C++]=I,A[C++]=I,A[C++]=O,A[C++]=O,A[C++]=E}}v.version=d;let b=s.get(S);b&&e.remove(b),s.set(S,v)}function c(S){let _=s.get(S);if(_){let x=S.index;x!==null&&_.version<x.version&&p(S)}else p(S);return s.get(S)}function h(){for(let S in i){let _=i[S].deref();_!==void 0&&l(_)}}return{get:u,update:f,getWireframeAttribute:c,dispose:h}}function U2(t,e,a){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,c){t.drawElements(n,c,s,p*r),a.update(c,n,1)}function u(p,c,h){h!==0&&(t.drawElementsInstanced(n,c,s,p*r,h),a.update(c,n,h))}function f(p,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,s,p,0,h);let _=0;for(let x=0;x<h;x++)_+=c[x];a.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function O2(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:Be("WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function N2(t,e,a){let n=new WeakMap,i=new Dt;function s(r,o,l){let u=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,c=n.get(o);if(c===void 0||c.count!==p){let E=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",E)};c!==void 0&&c.texture.dispose();let h=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;h===!0&&(y=1),S===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*A*4*p),m=new Yu(b,v,A,p);m.type=hn,m.needsUpdate=!0;let C=y*4;for(let I=0;I<p;I++){let O=x[I],N=d[I],P=g[I],B=v*A*4*I;for(let V=0;V<O.count;V++){let J=V*C;h===!0&&(i.fromBufferAttribute(O,V),b[B+J+0]=i.x,b[B+J+1]=i.y,b[B+J+2]=i.z,b[B+J+3]=0),S===!0&&(i.fromBufferAttribute(N,V),b[B+J+4]=i.x,b[B+J+5]=i.y,b[B+J+6]=i.z,b[B+J+7]=0),_===!0&&(i.fromBufferAttribute(P,V),b[B+J+8]=i.x,b[B+J+9]=i.y,b[B+J+10]=i.z,b[B+J+11]=P.itemSize===4?i.w:1)}}c={count:p,texture:m,size:new Ee(v,A)},n.set(o,c),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let h=0;for(let _=0;_<u.length;_++)h+=u[_];let S=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function B2(t,e,a,n,i){let s=new WeakMap;function r(u){let f=i.render.frame,p=u.geometry,c=e.get(u,p);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(a.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&a.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let h=u.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return c}function o(){s=new WeakMap}function l(u){let f=u.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),a.remove(f.instanceMatrix),f.instanceColor!==null&&a.remove(f.instanceColor)}return{update:r,dispose:o}}function z2(t,e,a,n,i,s){let r=new fn(e,a,{type:t,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,f=new Xn;f.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let p=new Mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Vt(f,p),h=new mc(-1,1,1,-1,0,1),S=null,_=null,x=!1,d,g=null,y=[],v=!1,A=performance.now();this.setSize=function(b,m){r.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let C=0;C<y.length;C++){let E=y[C];E.setSize&&E.setSize(b,m)}},this.setEffects=function(b){y=b,v=y.length>0&&y[0].isRenderPass===!0;let m=r.width,C=r.height;y.length>0&&o===null&&(o=new fn(m,C,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(m,C,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&y.some(I=>I.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&u===null&&(u=new Qi(m,C),s===!0&&(u.format=Ci,u.type=Br)),r.dispose(),r.depthTexture=E?u:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let I=0;I<y.length;I++){let O=y[I];O.setSize&&O.setSize(m,C),E&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(u)}},this.begin=function(b,m){if(x||b.toneMapping===Li&&y.length===0)return!1;if(g=m,m!==null){let C=m.width,E=m.height;(r.width!==C||r.height!==E)&&this.setSize(C,E)}return v===!1&&b.setRenderTarget(r),d=b.toneMapping,b.toneMapping=Li,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=d,x=!0;let m=performance.now(),C=(m-A)/1e3;A=m;let E=r,I=o;for(let O=0;O<y.length;O++){let N=y[O];N.enabled!==!1&&(N.render(b,I,E,C),N.needsSwap!==!1&&(E=I,I=I===o?l:o))}if(S!==b.outputColorSpace||_!==b.toneMapping){S=b.outputColorSpace,_=b.toneMapping,p.defines={},nt.getTransfer(S)===ht&&(p.defines.SRGB_TRANSFER="");let O=F2[_];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(g),b.render(c,h),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}function pl(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=cA[i];if(s===void 0&&(s=new Float32Array(i),cA[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function aa(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function na(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Tp(t,e){let a=fA[e];a===void 0&&(a=new Int32Array(e),fA[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function k2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function H2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(aa(a,e))return;t.uniform2fv(this.addr,e),na(a,e)}}function G2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(aa(a,e))return;t.uniform3fv(this.addr,e),na(a,e)}}function V2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(aa(a,e))return;t.uniform4fv(this.addr,e),na(a,e)}}function q2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(aa(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),na(a,e)}else{if(aa(a,n))return;pA.set(n),t.uniformMatrix2fv(this.addr,!1,pA),na(a,n)}}function W2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(aa(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),na(a,e)}else{if(aa(a,n))return;hA.set(n),t.uniformMatrix3fv(this.addr,!1,hA),na(a,n)}}function X2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(aa(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),na(a,e)}else{if(aa(a,n))return;dA.set(n),t.uniformMatrix4fv(this.addr,!1,dA),na(a,n)}}function Y2(t,e){let a=this.cache;e=Number(e),a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function Z2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(aa(a,e))return;t.uniform2iv(this.addr,e),na(a,e)}}function K2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(aa(a,e))return;t.uniform3iv(this.addr,e),na(a,e)}}function J2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(aa(a,e))return;t.uniform4iv(this.addr,e),na(a,e)}}function Q2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function j2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(aa(a,e))return;t.uniform2uiv(this.addr,e),na(a,e)}}function $2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(aa(a,e))return;t.uniform3uiv(this.addr,e),na(a,e)}}function e3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(aa(a,e))return;t.uniform4uiv(this.addr,e),na(a,e)}}function Ip(t){return t.version===0&&(t.compareFunction=q0,t.needsUpdate=!0),t}function t3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ip(DA):s=RA,a.setTexture2D(e||s,i)}function a3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||OA,i)}function n3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ip(PA):s=NA,a.setTextureCube(e||s,i)}function i3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||UA,i)}function s3(t){switch(t){case 5126:return k2;case 35664:return H2;case 35665:return G2;case 35666:return V2;case 35674:return q2;case 35675:return W2;case 35676:return X2;case 5124:case 35670:return Y2;case 35667:case 35671:return Z2;case 35668:case 35672:return K2;case 35669:case 35673:return J2;case 5125:return Q2;case 36294:return j2;case 36295:return $2;case 36296:return e3;case 35678:case 36198:case 36298:case 36306:case 35682:return t3;case 35679:case 36299:case 36307:return a3;case 35680:case 36300:case 36308:case 36293:return n3;case 36289:case 36303:case 36311:case 36292:return i3}}function r3(t,e){t.uniform1fv(this.addr,e)}function o3(t,e){let a=pl(e,this.size,2);t.uniform2fv(this.addr,a)}function l3(t,e){let a=pl(e,this.size,3);t.uniform3fv(this.addr,a)}function u3(t,e){let a=pl(e,this.size,4);t.uniform4fv(this.addr,a)}function c3(t,e){let a=pl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function f3(t,e){let a=pl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function d3(t,e){let a=pl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function h3(t,e){t.uniform1iv(this.addr,e)}function p3(t,e){t.uniform2iv(this.addr,e)}function m3(t,e){t.uniform3iv(this.addr,e)}function g3(t,e){t.uniform4iv(this.addr,e)}function x3(t,e){t.uniform1uiv(this.addr,e)}function S3(t,e){t.uniform2uiv(this.addr,e)}function v3(t,e){t.uniform3uiv(this.addr,e)}function y3(t,e){t.uniform4uiv(this.addr,e)}function _3(t,e,a){let n=this.cache,i=e.length,s=Tp(a,i);aa(n,s)||(t.uniform1iv(this.addr,s),na(n,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Ip(DA):r=RA;for(let o=0;o!==i;++o)a.setTexture2D(e[o]||r,s[o])}function M3(t,e,a){let n=this.cache,i=e.length,s=Tp(a,i);aa(n,s)||(t.uniform1iv(this.addr,s),na(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||OA,s[r])}function L3(t,e,a){let n=this.cache,i=e.length,s=Tp(a,i);aa(n,s)||(t.uniform1iv(this.addr,s),na(n,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Ip(PA):r=NA;for(let o=0;o!==i;++o)a.setTextureCube(e[o]||r,s[o])}function C3(t,e,a){let n=this.cache,i=e.length,s=Tp(a,i);aa(n,s)||(t.uniform1iv(this.addr,s),na(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||UA,s[r])}function b3(t){switch(t){case 5126:return r3;case 35664:return o3;case 35665:return l3;case 35666:return u3;case 35674:return c3;case 35675:return f3;case 35676:return d3;case 5124:case 35670:return h3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return g3;case 5125:return x3;case 36294:return S3;case 36295:return v3;case 36296:return y3;case 35678:case 36198:case 36298:case 36306:case 35682:return _3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return L3;case 36289:case 36303:case 36311:case 36292:return C3}}function mA(t,e){t.seq.push(e),t.map[e.id]=e}function A3(t,e,a){let n=t.name,i=n.length;for(eS.lastIndex=0;;){let s=eS.exec(n),r=eS.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){mA(a,u===void 0?new nS(o,t,e):new iS(o,t,e));break}else{let p=a.map[o];p===void 0&&(p=new sS(o),mA(a,p)),a=p}}}function gA(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}function w3(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}function E3(t){nt._getMatrix(xA,nt.workingColorSpace,t);let e=`mat3( ${xA.elements.map(a=>a.toFixed(4))} )`;switch(nt.getTransfer(t)){case Wu:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function SA(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+w3(t.getShaderSource(e),o)}else return s}function R3(t,e){let a=E3(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function P3(t,e){let a=D3[e];return a===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}function U3(){nt.getLuminanceCoefficients(Lp);let t=Lp.x.toFixed(4),e=Lp.y.toFixed(4),a=Lp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function N3(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function B3(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Rc(t){return t!==""}function vA(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yA(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function rS(t){return t.replace(F3,z3)}function z3(t,e){let a=Ze[e];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rS(a)}function _A(t){return t.replace(k3,H3)}function H3(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function MA(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V3(t){return G3[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function W3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":q3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Y3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":X3[t.combine]||"ENVMAP_BLENDING_NONE"}function Z3(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=V3(a),u=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=W3(a),p=Y3(a),c=O3(a),h=N3(s),S=i.createProgram(),_,x,d=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(_=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Rc).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Rc).join(`
`),x.length>0&&(x+=`
`)):(_=[MA(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),x=[MA(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+f:"",a.envMap?"#define "+p:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Li?"#define TONE_MAPPING":"",a.toneMapping!==Li?Ze.tonemapping_pars_fragment:"",a.toneMapping!==Li?P3("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,R3("linearToOutputTexel",a.outputColorSpace),U3(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Rc).join(`
`)),r=rS(r),r=vA(r,a),r=yA(r,a),o=rS(o),o=vA(o,a),o=yA(o,a),r=_A(r),o=_A(o),a.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",a.glslVersion===W0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===W0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let g=d+_+r,y=d+x+o,v=gA(i,i.VERTEX_SHADER,g),A=gA(i,i.FRAGMENT_SHADER,y);i.attachShader(S,v),i.attachShader(S,A),a.index0AttributeName!==void 0?i.bindAttribLocation(S,0,a.index0AttributeName):a.hasPositionAttribute===!0&&i.bindAttribLocation(S,0,"position"),i.linkProgram(S);function b(I){if(t.debug.checkShaderErrors){let O=i.getProgramInfoLog(S)||"",N=i.getShaderInfoLog(v)||"",P=i.getShaderInfoLog(A)||"",B=O.trim(),V=N.trim(),J=P.trim(),H=!0,ee=!0;if(i.getProgramParameter(S,i.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,S,v,A);else{let q=SA(i,v,"vertex"),$=SA(i,A,"fragment");Be("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(S,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+q+`
`+$)}else B!==""?Fe("WebGLProgram: Program Info Log:",B):(V===""||J==="")&&(ee=!1);ee&&(I.diagnostics={runnable:H,programLog:B,vertexShader:{log:V,prefix:_},fragmentShader:{log:J,prefix:x}})}i.deleteShader(v),i.deleteShader(A),m=new fl(i,S),C=B3(i,S)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let C;this.getAttributes=function(){return C===void 0&&b(this),C};let E=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(S,T3)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(S),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=I3++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=v,this.fragmentShader=A,this}function J3(t){return t===Xs||t===Ac||t===Tc}function Q3(t,e,a,n,i,s){let r=new Zu,o=new oS,l=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(m){return l.add(m),m===0?"uv":`uv${m}`}function S(m,C,E,I,O,N){let P=I.fog,B=O.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||V,J),ee=c[m.type],q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&Fe("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Se=$!==void 0?$.length:0,_e=0;B.morphAttributes.position!==void 0&&(_e=1),B.morphAttributes.normal!==void 0&&(_e=2),B.morphAttributes.color!==void 0&&(_e=3);let We,K,pe,Me;if(ee){let xe=Ai[ee];We=xe.vertexShader,K=xe.fragmentShader}else{We=m.vertexShader,K=m.fragmentShader;let xe=o.getVertexShaderStage(m),Ye=o.getFragmentShaderStage(m);o.update(m,xe,Ye),pe=xe.id,Me=Ye.id}let Re=t.getRenderTarget(),me=t.state.buffers.depth.getReversed(),se=O.isInstancedMesh===!0,Pe=O.isBatchedMesh===!0,ue=!!m.map,Oe=!!m.matcap,we=!!H,Le=we&&H.isPMREMTexture===!0,rt=!!m.aoMap,pt=!!m.lightMap,At=!!m.bumpMap&&m.wireframe===!1,_t=!!m.normalMap,Ka=!!m.displacementMap,qt=!!m.emissiveMap,xa=!!m.metalnessMap,Fa=!!m.roughnessMap,za=m.anisotropy>0,D=m.clearcoat>0,Sa=m.diffuseRoughness>0,Mt=m.dispersion>0,mt=m.retroreflectivity>0,re=m.iridescence>0,zt=m.sheen>0,Ue=m.transmission>0,Ge=za&&!!m.anisotropyMap,T=D&&!!m.clearcoatMap,M=D&&!!m.clearcoatNormalMap,F=D&&!!m.clearcoatRoughnessMap,te=Sa&&!!m.diffuseRoughnessMap,Q=re&&!!m.iridescenceMap,oe=re&&!!m.iridescenceThicknessMap,ce=zt&&!!m.sheenColorMap,X=zt&&!!m.sheenRoughnessMap,Z=!!m.specularMap,le=!!m.specularColorMap,Ce=!!m.specularIntensityMap,w=Ue&&!!m.transmissionMap,W=Ue&&!!m.thicknessMap,ae=!!m.gradientMap,ie=!!m.alphaMap,he=m.alphaTest>0,ge=!!m.alphaHash,Ne=!!m.extensions,ne=Li;m.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ne=t.toneMapping);let Xe=Le?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ie={shaderID:ee,shaderType:m.type,shaderName:m.name,vertexShader:We,fragmentShader:K,defines:m.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Pe,batchingColor:Pe&&O._colorsTexture!==null,instancing:se,instancingColor:se&&O.instanceColor!==null,instancingMorph:se&&O.morphTexture!==null,outputColorSpace:Re===null?t.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ue,matcap:Oe,envMap:we,envMapMode:we&&H.mapping,envMapPMREM:Le,envMapMaxLod:Le?Xe.length-1:null,envMapSize:Le?Xe[0].width:null,aoMap:rt,lightMap:pt,bumpMap:At,normalMap:_t,displacementMap:Ka,emissiveMap:qt,normalMapObjectSpace:_t&&m.normalMapType===qb,normalMapTangentSpace:_t&&m.normalMapType===Ic,packedNormalMap:_t&&m.normalMapType===Ic&&J3(m.normalMap.format),metalnessMap:xa,roughnessMap:Fa,anisotropy:za,anisotropyMap:Ge,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Sa,diffuseRoughnessMap:te,dispersion:Mt,retroreflection:mt,iridescence:re,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:zt,sheenColorMap:ce,sheenRoughnessMap:X,specularMap:Z,specularColorMap:le,specularIntensityMap:Ce,transmission:Ue,transmissionMap:w,thicknessMap:W,gradientMap:ae,opaque:m.transparent===!1&&m.blending===ul&&m.alphaToCoverage===!1,alphaMap:ie,alphaTest:he,alphaHash:ge,combine:m.combine,mapUv:ue&&h(m.map.channel),aoMapUv:rt&&h(m.aoMap.channel),lightMapUv:pt&&h(m.lightMap.channel),bumpMapUv:At&&h(m.bumpMap.channel),normalMapUv:_t&&h(m.normalMap.channel),displacementMapUv:Ka&&h(m.displacementMap.channel),emissiveMapUv:qt&&h(m.emissiveMap.channel),metalnessMapUv:xa&&h(m.metalnessMap.channel),roughnessMapUv:Fa&&h(m.roughnessMap.channel),anisotropyMapUv:Ge&&h(m.anisotropyMap.channel),clearcoatMapUv:T&&h(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&h(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&h(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&h(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&h(m.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&h(m.sheenColorMap.channel),sheenRoughnessMapUv:X&&h(m.sheenRoughnessMap.channel),specularMapUv:Z&&h(m.specularMap.channel),specularColorMapUv:le&&h(m.specularColorMap.channel),specularIntensityMapUv:Ce&&h(m.specularIntensityMap.channel),transmissionMapUv:w&&h(m.transmissionMap.channel),thicknessMapUv:W&&h(m.thicknessMap.channel),alphaMapUv:ie&&h(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_t||za),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(ue||ie),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&_t===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:_e,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:ne,decodeVideoTexture:ue&&m.map.isVideoTexture===!0&&nt.getTransfer(m.map.colorSpace)===ht,decodeVideoTextureEmissive:qt&&m.emissiveMap.isVideoTexture===!0&&nt.getTransfer(m.emissiveMap.colorSpace)===ht,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Tn,flipSided:m.side===ga,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ne&&m.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&m.extensions.multiDraw===!0||Pe)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function _(m){let C=[];if(m.shaderID?C.push(m.shaderID):(C.push(m.customVertexShaderID),C.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)C.push(E),C.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(x(C,m),d(C,m)),C.push(m.customProgramCacheKey),C.join()}function x(m,C){m.push(C.precision),m.push(C.outputColorSpace),m.push(C.envMapMode),m.push(C.envMapPMREM),m.push(C.envMapMaxLod),m.push(C.envMapSize),m.push(C.mapUv),m.push(C.alphaMapUv),m.push(C.lightMapUv),m.push(C.aoMapUv),m.push(C.bumpMapUv),m.push(C.normalMapUv),m.push(C.displacementMapUv),m.push(C.emissiveMapUv),m.push(C.metalnessMapUv),m.push(C.roughnessMapUv),m.push(C.anisotropyMapUv),m.push(C.clearcoatMapUv),m.push(C.clearcoatNormalMapUv),m.push(C.clearcoatRoughnessMapUv),m.push(C.diffuseRoughnessMapUv),m.push(C.iridescenceMapUv),m.push(C.iridescenceThicknessMapUv),m.push(C.sheenColorMapUv),m.push(C.sheenRoughnessMapUv),m.push(C.specularMapUv),m.push(C.specularColorMapUv),m.push(C.specularIntensityMapUv),m.push(C.transmissionMapUv),m.push(C.thicknessMapUv),m.push(C.combine),m.push(C.fogExp2),m.push(C.sizeAttenuation),m.push(C.morphTargetsCount),m.push(C.numSunLights),m.push(C.numDirLights),m.push(C.numPointLights),m.push(C.numSpotLights),m.push(C.numSpotLightMaps),m.push(C.numHemiLights),m.push(C.numRectAreaLights),m.push(C.numSunLightShadows),m.push(C.numDirLightShadows),m.push(C.numPointLightShadows),m.push(C.numSpotLightShadows),m.push(C.numSpotLightShadowsWithMaps),m.push(C.numLightProbeGrids),m.push(C.shadowMapType),m.push(C.toneMapping),m.push(C.numClippingPlanes),m.push(C.numClipIntersection),m.push(C.depthPacking)}function d(m,C){r.disableAll(),C.instancing&&r.enable(0),C.instancingColor&&r.enable(1),C.instancingMorph&&r.enable(2),C.matcap&&r.enable(3),C.envMap&&r.enable(4),C.normalMapObjectSpace&&r.enable(5),C.normalMapTangentSpace&&r.enable(6),C.clearcoat&&r.enable(7),C.iridescence&&r.enable(8),C.alphaTest&&r.enable(9),C.vertexColors&&r.enable(10),C.vertexAlphas&&r.enable(11),C.vertexUv1s&&r.enable(12),C.vertexUv2s&&r.enable(13),C.vertexUv3s&&r.enable(14),C.vertexTangents&&r.enable(15),C.anisotropy&&r.enable(16),C.alphaHash&&r.enable(17),C.batching&&r.enable(18),C.dispersion&&r.enable(19),C.retroreflection&&r.enable(24),C.diffuseRoughness&&r.enable(25),C.batchingColor&&r.enable(20),C.gradientMap&&r.enable(21),C.packedNormalMap&&r.enable(22),C.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),C.fog&&r.enable(0),C.useFog&&r.enable(1),C.flatShading&&r.enable(2),C.logarithmicDepthBuffer&&r.enable(3),C.reversedDepthBuffer&&r.enable(4),C.skinning&&r.enable(5),C.morphTargets&&r.enable(6),C.morphNormals&&r.enable(7),C.morphColors&&r.enable(8),C.premultipliedAlpha&&r.enable(9),C.shadowMapEnabled&&r.enable(10),C.doubleSided&&r.enable(11),C.flipSided&&r.enable(12),C.useDepthPacking&&r.enable(13),C.dithering&&r.enable(14),C.transmission&&r.enable(15),C.sheen&&r.enable(16),C.opaque&&r.enable(17),C.pointsUvs&&r.enable(18),C.decodeVideoTexture&&r.enable(19),C.decodeVideoTextureEmissive&&r.enable(20),C.alphaToCoverage&&r.enable(21),C.numLightProbeGrids>0&&r.enable(22),C.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function g(m){let C=c[m.type],E;if(C){let I=Ai[C];E=nA.clone(I.uniforms)}else E=m.uniforms;return E}function y(m,C){let E=f.get(C);return E!==void 0?++E.usedTimes:(E=new Z3(t,C,m,i),u.push(E),f.set(C,E)),E}function v(m){if(--m.usedTimes===0){let C=u.indexOf(m);u[C]=u[u.length-1],u.pop(),f.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function b(){o.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:g,acquireProgram:y,releaseProgram:v,releaseShaderCache:A,programs:u,dispose:b}}function j3(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function $3(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function LA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function CA(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(c){let h=0;return c.isInstancedMesh&&(h+=2),c.isSkinnedMesh&&(h+=1),h}function o(c,h,S,_,x,d){let g=t[e];return g===void 0?(g={id:c.id,object:c,geometry:h,material:S,materialVariant:r(c),groupOrder:_,renderOrder:c.renderOrder,z:x,group:d},t[e]=g):(g.id=c.id,g.object=c,g.geometry=h,g.material=S,g.materialVariant=r(c),g.groupOrder=_,g.renderOrder=c.renderOrder,g.z=x,g.group=d),e++,g}function l(c,h,S,_,x,d,g){g.reversedDepth===!0&&(x=-x);let y=o(c,h,S,_,x,d);S.transmission>0?n.push(y):S.transparent===!0?i.push(y):a.push(y)}function u(c,h,S,_,x,d){let g=o(c,h,S,_,x,d);S.transmission>0?n.unshift(g):S.transparent===!0?i.unshift(g):a.unshift(g)}function f(c,h){a.length>1&&a.sort(c||$3),n.length>1&&n.sort(h||LA),i.length>1&&i.sort(h||LA)}function p(){for(let c=e,h=t.length;c<h;c++){let S=t[c];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:p,sort:f}}function eP(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new CA,t.set(n,[r])):i>=s.length?(r=new CA,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function tP(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={direction:new U,color:new je};break;case"SpotLight":a={position:new U,direction:new U,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new U,color:new je,distance:0,decay:0};break;case"HemisphereLight":a={direction:new U,skyColor:new je,groundColor:new je};break;case"RectAreaLight":a={color:new je,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=a,a}}}function aP(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}function iP(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sP(t){let e=new tP,a=aP(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,s=new yt,r=new yt;function o(u){let f=0,p=0,c=0,h=0,S=0,_=0,x=0,d=0,g=0,y=0,v=0,A=0,b=0,m=0,C=0,E=0;u.sort(iP);for(let O=0,N=u.length;O<N;O++){let P=u[O],B=P.color,V=P.intensity,J=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Xs?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=B.r*V,p+=B.g*V,c+=B.b*V;else if(P.isSunLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,$=a.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[S]=$,n.sunShadowMap[S]=H;let Se=q.getViewportCount();for(let _e=0;_e<Se;_e++)n.sunShadowMatrix[_+_e]=q.getMatrix(_e),n.sunShadowCascade[_+_e]=q._cascadeData[_e];_+=Se,S++}n.sun[h]=ee,h++}else if(P.isDirectionalLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,$=a.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.directionalShadow[x]=$,n.directionalShadowMap[x]=H,n.directionalShadowMatrix[x]=P.shadow.matrix,A++}n.directional[x]=ee,x++}else if(P.isSpotLight){let ee=e.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(B).multiplyScalar(V),ee.distance=J,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,n.spot[g]=ee;let q=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,q.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[g]=q.matrix,P.castShadow){let $=a.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.spotShadow[g]=$,n.spotShadowMap[g]=H,m++}g++}else if(P.isRectAreaLight){let ee=e.get(P);ee.color.copy(B).multiplyScalar(V),ee.halfWidth.set(P.width*.5,0,0),ee.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=ee,y++}else if(P.isPointLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let q=P.shadow,$=a.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,n.pointShadow[d]=$,n.pointShadowMap[d]=H,n.pointShadowMatrix[d]=P.shadow.matrix,b++}n.point[d]=ee,d++}else if(P.isHemisphereLight){let ee=e.get(P);ee.skyColor.copy(P.color).multiplyScalar(V),ee.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[v]=ee,v++}}y>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=c;let I=n.hash;(I.sunLength!==h||I.directionalLength!==x||I.pointLength!==d||I.spotLength!==g||I.rectAreaLength!==y||I.hemiLength!==v||I.numSunShadows!==S||I.numDirectionalShadows!==A||I.numPointShadows!==b||I.numSpotShadows!==m||I.numSpotMaps!==C)&&(n.sun.length=h,n.directional.length=x,n.spot.length=g,n.rectArea.length=y,n.point.length=d,n.hemi.length=v,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,I.sunLength=h,I.directionalLength=x,I.pointLength=d,I.spotLength=g,I.rectAreaLength=y,I.hemiLength=v,I.numSunShadows=S,I.numDirectionalShadows=A,I.numPointShadows=b,I.numSpotShadows=m,I.numSpotMaps=C,n.version=nP++)}function l(u,f){let p=0,c=0,h=0,S=0,_=0,x=0,d=f.matrixWorldInverse;for(let g=0,y=u.length;g<y;g++){let v=u[g];if(v.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(d),p++}else if(v.isDirectionalLight){let A=n.directional[c];A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(d),c++}else if(v.isSpotLight){let A=n.spot[S];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(d),S++}else if(v.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(d),r.identity(),s.copy(v.matrixWorld),s.premultiply(d),r.extractRotation(s),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),_++}else if(v.isPointLight){let A=n.point[h];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(d),h++}else if(v.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(d),x++}}}return{setup:o,setupView:l,state:n}}function bA(t){let e=new sP(t),a=[],n=[],i=[];function s(p){f.camera=p,a.length=0,n.length=0,i.length=0}function r(p){p.isLightProbeGrid?i.push(p):a.push(p)}function o(p){n.push(p)}function l(){e.setup(a),i.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function u(p){e.setupView(a,p)}let f={lightsArray:a,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function rP(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new bA(t),e.set(i,[o])):s>=r.length?(o=new bA(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}function fP(t,e,a){let n=new zs,i=new Ee,s=new Ee,r=new Dt,o=new Lh,l=new Ch,u={},f=a.maxTextureSize,p={[qs]:ga,[ga]:qs,[Tn]:Tn},c=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:oP,fragmentShader:lP}),h=c.clone();h.defines.HORIZONTAL_PASS=1;let S=new Xn;S.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(S,c),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let d=this.type;this.render=function(b,m,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===_b&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xc);let E=t.getRenderTarget(),I=t.getActiveCubeFace(),O=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Ur),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=d!==this.type;P&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=b.length;B<V;B++){let J=b[B],H=J.shadow;if(H===void 0){Fe("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ee=H.getFrameExtents();i.multiply(ee),s.copy(H.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/ee.x),i.x=s.x*ee.x,H.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/ee.y),i.y=s.y*ee.y,H.mapSize.y=s.y));let q=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ll){if(J.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(i.x,i.y,{format:Xs,type:Zn,minFilter:Oa,magFilter:Oa,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new Qi(i.x,i.y,hn),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=gi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft}else J.isPointLight?(H.map=new Dc(i.x),H.map.depthTexture=new nc(i.x,Yn)):(H.map=new fn(i.x,i.y),H.map.depthTexture=new Qi(i.x,i.y,Yn)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=gi,this.type===xc?(H.map.depthTexture.compareFunction=q?V0:G0,H.map.depthTexture.minFilter=Oa,H.map.depthTexture.magFilter=Oa):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,C);let Se=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:C.layers;for(let _e=0;_e<$;_e++){let We=H.getCamera(_e);if(J.isPointLight){let K=H.camera,pe=H.matrix,Me=J.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),Ec.setFromMatrixPosition(J.matrixWorld),K.position.copy(Ec),tS.copy(K.position),tS.add(uP[_e]),K.up.copy(cP[_e]),K.lookAt(tS),K.updateMatrixWorld(),pe.makeTranslation(-Ec.x,-Ec.y,-Ec.z),AA.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(AA,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,_e),t.clear();else{_e===0&&(t.setRenderTarget(H.map),t.clear());let K=H.getViewport(_e);r.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),N.viewport(r)}n=H.getFrustum(_e),v(m,C,We,J,Se,this.type)}H.isPointLightShadow!==!0&&this.type===ll&&g(H,C),H.needsUpdate=!1}d=this.type,x.needsUpdate=!1,t.setRenderTarget(E,I,O)};function g(b,m){let C=e.update(_);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new fn(i.x,i.y,{format:Xs,type:Zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),c.uniforms.shadow_pass.value=b.map.depthTexture,c.uniforms.resolution.value.set(b.map.width,b.map.height),c.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(m,null,C,c,_,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(m,null,C,h,_,null)}function y(b,m,C,E){let I=null,O=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)I=O;else if(I=C.isPointLight===!0?l:o,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=I.uuid,P=m.uuid,B=u[N];B===void 0&&(B={},u[N]=B);let V=B[P];V===void 0&&(V=I.clone(),B[P]=V,m.addEventListener("dispose",A)),I=V}if(I.visible=m.visible,I.wireframe=m.wireframe,E===ll?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:p[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,C.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=t.properties.get(I);N.light=C}return I}function v(b,m,C,E,I,O){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===ll)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let B=e.update(b),V=b.material;if(Array.isArray(V)){let J=B.groups;for(let H=0,ee=J.length;H<ee;H++){let q=J[H],$=V[q.materialIndex];if($&&$.visible){let Se=y(b,$,E,O);b.onBeforeShadow(t,b,m,C,B,Se,q),t.renderBufferDirect(C,null,B,Se,b,q),b.onAfterShadow(t,b,m,C,B,Se,q)}}}else if(V.visible){let J=y(b,V,E,O);b.onBeforeShadow(t,b,m,C,B,J,null),t.renderBufferDirect(C,null,B,J,b,null),b.onAfterShadow(t,b,m,C,B,J,null)}}let P=b.children;for(let B=0,V=P.length;B<V;B++)v(P[B],m,C,E,I,O)}function A(b){b.target.removeEventListener("dispose",A);for(let C in u){let E=u[C],I=b.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function dP(t,e){function a(){let w=!1,W=new Dt,ae=null,ie=new Dt(0,0,0,0);return{setMask:function(he){ae!==he&&!w&&(t.colorMask(he,he,he,he),ae=he)},setLocked:function(he){w=he},setClear:function(he,ge,Ne,ne,Xe){Xe===!0&&(he*=ne,ge*=ne,Ne*=ne),W.set(he,ge,Ne,ne),ie.equals(W)===!1&&(t.clearColor(he,ge,Ne,ne),ie.copy(W))},reset:function(){w=!1,ae=null,ie.set(-1,0,0,0)}}}function n(){let w=!1,W=!1,ae=null,ie=null,he=null;return{setReversed:function(ge){if(W!==ge){let Ne=e.get("EXT_clip_control");ge?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),W=ge;let ne=he;he=null,this.setClear(ne)}},getReversed:function(){return W},setTest:function(ge){ge?me(t.DEPTH_TEST):se(t.DEPTH_TEST)},setMask:function(ge){ae!==ge&&!w&&(t.depthMask(ge),ae=ge)},setFunc:function(ge){if(W&&(ge=tA[ge]),ie!==ge){switch(ge){case jd:t.depthFunc(t.NEVER);break;case $d:t.depthFunc(t.ALWAYS);break;case eh:t.depthFunc(t.LESS);break;case tl:t.depthFunc(t.LEQUAL);break;case th:t.depthFunc(t.EQUAL);break;case ah:t.depthFunc(t.GEQUAL);break;case nh:t.depthFunc(t.GREATER);break;case ih:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ie=ge}},setLocked:function(ge){w=ge},setClear:function(ge){he!==ge&&(he=ge,W&&(ge=1-ge),t.clearDepth(ge))},reset:function(){w=!1,ae=null,ie=null,he=null,W=!1}}}function i(){let w=!1,W=null,ae=null,ie=null,he=null,ge=null,Ne=null,ne=null,Xe=null;return{setTest:function(Ie){w||(Ie?me(t.STENCIL_TEST):se(t.STENCIL_TEST))},setMask:function(Ie){W!==Ie&&!w&&(t.stencilMask(Ie),W=Ie)},setFunc:function(Ie,xe,Ye){(ae!==Ie||ie!==xe||he!==Ye)&&(t.stencilFunc(Ie,xe,Ye),ae=Ie,ie=xe,he=Ye)},setOp:function(Ie,xe,Ye){(ge!==Ie||Ne!==xe||ne!==Ye)&&(t.stencilOp(Ie,xe,Ye),ge=Ie,Ne=xe,ne=Ye)},setLocked:function(Ie){w=Ie},setClear:function(Ie){Xe!==Ie&&(t.clearStencil(Ie),Xe=Ie)},reset:function(){w=!1,W=null,ae=null,ie=null,he=null,ge=null,Ne=null,ne=null,Xe=null}}}let s=new a,r=new n,o=new i,l={},u=new WeakMap,f={},p={},c={},h=new WeakMap,S=[],_=null,x=!1,d=null,g=null,y=null,v=null,A=null,b=null,m=null,C=new je(0,0,0),E=0,I=!1,O=null,N=null,P=null,B=null,V=null,J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=ee>=2);let $=null,Se={},_e=t.getParameter(t.SCISSOR_BOX),We=t.getParameter(t.VIEWPORT),K=new Dt().fromArray(_e),pe=new Dt().fromArray(We);function Me(w,W,ae,ie){let he=new Uint8Array(4),ge=t.createTexture();t.bindTexture(w,ge),t.texParameteri(w,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(w,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ne=0;Ne<ae;Ne++)w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY?t.texImage3D(W,0,t.RGBA,1,1,ie,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(W+Ne,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return ge}let Re={};Re[t.TEXTURE_2D]=Me(t.TEXTURE_2D,t.TEXTURE_2D,1),Re[t.TEXTURE_CUBE_MAP]=Me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[t.TEXTURE_2D_ARRAY]=Me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Re[t.TEXTURE_3D]=Me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(t.DEPTH_TEST),r.setFunc(tl),_t(!1),Ka(L0),me(t.CULL_FACE),pt(Ur);function me(w){f[w]!==!0&&(t.enable(w),f[w]=!0)}function se(w){f[w]!==!1&&(t.disable(w),f[w]=!1)}function Pe(w,W){return w===t.FRAMEBUFFER?c[t.DRAW_FRAMEBUFFER]===W&&c[t.READ_FRAMEBUFFER]===W?!1:(t.bindFramebuffer(t.FRAMEBUFFER,W),c[t.DRAW_FRAMEBUFFER]=W,c[t.READ_FRAMEBUFFER]=W,!0):c[w]===W?!1:(t.bindFramebuffer(w,W),c[w]=W,!0)}function ue(w){return w===t.FRAMEBUFFER&&(w=t.DRAW_FRAMEBUFFER),c[w]||null}function Oe(w,W){let ae=S,ie=!1;if(w){ae=h.get(W),ae===void 0&&(ae=[],h.set(W,ae));let he=w.textures;if(ae.length!==he.length||ae[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,Ne=he.length;ge<Ne;ge++)ae[ge]=t.COLOR_ATTACHMENT0+ge;ae.length=he.length,ie=!0}}else ae[0]!==t.BACK&&(ae[0]=t.BACK,ie=!0);ie&&t.drawBuffers(ae)}function we(w){return _!==w?(t.useProgram(w),_=w,!0):!1}let Le={[Or]:t.FUNC_ADD,[Lb]:t.FUNC_SUBTRACT,[Cb]:t.FUNC_REVERSE_SUBTRACT};Le[bb]=t.MIN,Le[Ab]=t.MAX;let rt={[Tb]:t.ZERO,[Ib]:t.ONE,[wb]:t.SRC_COLOR,[A0]:t.SRC_ALPHA,[Ob]:t.SRC_ALPHA_SATURATE,[Pb]:t.DST_COLOR,[Rb]:t.DST_ALPHA,[Eb]:t.ONE_MINUS_SRC_COLOR,[T0]:t.ONE_MINUS_SRC_ALPHA,[Ub]:t.ONE_MINUS_DST_COLOR,[Db]:t.ONE_MINUS_DST_ALPHA,[Nb]:t.CONSTANT_COLOR,[Bb]:t.ONE_MINUS_CONSTANT_COLOR,[Fb]:t.CONSTANT_ALPHA,[zb]:t.ONE_MINUS_CONSTANT_ALPHA};function pt(w,W,ae,ie,he,ge,Ne,ne,Xe,Ie){if(w===Ur){x===!0&&(se(t.BLEND),x=!1);return}if(x===!1&&(me(t.BLEND),x=!0),w!==Mb){if(w!==d||Ie!==I){if((g!==Or||A!==Or)&&(t.blendEquation(t.FUNC_ADD),g=Or,A=Or),Ie)switch(w){case ul:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Sc:t.blendFunc(t.ONE,t.ONE);break;case C0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case b0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Be("WebGLState: Invalid blending: ",w);break}else switch(w){case ul:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Sc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case C0:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case b0:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",w);break}y=null,v=null,b=null,m=null,C.set(0,0,0),E=0,d=w,I=Ie}return}he=he||W,ge=ge||ae,Ne=Ne||ie,(W!==g||he!==A)&&(t.blendEquationSeparate(Le[W],Le[he]),g=W,A=he),(ae!==y||ie!==v||ge!==b||Ne!==m)&&(t.blendFuncSeparate(rt[ae],rt[ie],rt[ge],rt[Ne]),y=ae,v=ie,b=ge,m=Ne),(ne.equals(C)===!1||Xe!==E)&&(t.blendColor(ne.r,ne.g,ne.b,Xe),C.copy(ne),E=Xe),d=w,I=!1}function At(w,W){w.side===Tn?se(t.CULL_FACE):me(t.CULL_FACE);let ae=w.side===ga;W&&(ae=!ae),_t(ae),w.blending===ul&&w.transparent===!1?pt(Ur):pt(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),s.setMask(w.colorWrite);let ie=w.stencilWrite;o.setTest(ie),ie&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),xa(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?me(t.SAMPLE_ALPHA_TO_COVERAGE):se(t.SAMPLE_ALPHA_TO_COVERAGE)}function _t(w){O!==w&&(w?t.frontFace(t.CW):t.frontFace(t.CCW),O=w)}function Ka(w){w!==vb?(me(t.CULL_FACE),w!==N&&(w===L0?t.cullFace(t.BACK):w===yb?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):se(t.CULL_FACE),N=w}function qt(w){w!==P&&(H&&t.lineWidth(w),P=w)}function xa(w,W,ae){w?(me(t.POLYGON_OFFSET_FILL),(B!==W||V!==ae)&&(B=W,V=ae,r.getReversed()&&(W=-W,ae=-ae),t.polygonOffset(W,ae))):se(t.POLYGON_OFFSET_FILL)}function Fa(w){w?me(t.SCISSOR_TEST):se(t.SCISSOR_TEST)}function za(w){w===void 0&&(w=t.TEXTURE0+J-1),$!==w&&(t.activeTexture(w),$=w)}function D(w,W,ae){ae===void 0&&($===null?ae=t.TEXTURE0+J-1:ae=$);let ie=Se[ae];ie===void 0&&(ie={type:void 0,texture:void 0},Se[ae]=ie),(ie.type!==w||ie.texture!==W)&&($!==ae&&(t.activeTexture(ae),$=ae),t.bindTexture(w,W||Re[w]),ie.type=w,ie.texture=W)}function Sa(){let w=Se[$];w!==void 0&&w.type!==void 0&&(t.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Mt(){try{t.compressedTexImage2D(...arguments)}catch(w){Be("WebGLState:",w)}}function mt(){try{t.compressedTexImage3D(...arguments)}catch(w){Be("WebGLState:",w)}}function re(){try{t.texSubImage2D(...arguments)}catch(w){Be("WebGLState:",w)}}function zt(){try{t.texSubImage3D(...arguments)}catch(w){Be("WebGLState:",w)}}function Ue(){try{t.compressedTexSubImage2D(...arguments)}catch(w){Be("WebGLState:",w)}}function Ge(){try{t.compressedTexSubImage3D(...arguments)}catch(w){Be("WebGLState:",w)}}function T(){try{t.texStorage2D(...arguments)}catch(w){Be("WebGLState:",w)}}function M(){try{t.texStorage3D(...arguments)}catch(w){Be("WebGLState:",w)}}function F(){try{t.texImage2D(...arguments)}catch(w){Be("WebGLState:",w)}}function te(){try{t.texImage3D(...arguments)}catch(w){Be("WebGLState:",w)}}function Q(w){return p[w]!==void 0?p[w]:t.getParameter(w)}function oe(w,W){p[w]!==W&&(t.pixelStorei(w,W),p[w]=W)}function ce(w){K.equals(w)===!1&&(t.scissor(w.x,w.y,w.z,w.w),K.copy(w))}function X(w){pe.equals(w)===!1&&(t.viewport(w.x,w.y,w.z,w.w),pe.copy(w))}function Z(w,W){let ae=u.get(W);ae===void 0&&(ae=new WeakMap,u.set(W,ae));let ie=ae.get(w);ie===void 0&&(ie=t.getUniformBlockIndex(W,w.name),t.uniformBlockBinding(W,ie,ie),ae.set(w,ie))}function le(w,W,ae){let he=u.get(W).get(w);l[he]!==ae&&(t.bindBufferBase(t.UNIFORM_BUFFER,he,ae),l[he]=ae)}function Ce(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},p={},$=null,Se={},c={},l={},h=new WeakMap,S=[],_=null,x=!1,d=null,g=null,y=null,v=null,A=null,b=null,m=null,C=new je(0,0,0),E=0,I=!1,O=null,N=null,P=null,B=null,V=null,K.set(0,0,t.canvas.width,t.canvas.height),pe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:me,disable:se,bindFramebuffer:Pe,getBoundFramebuffer:ue,drawBuffers:Oe,useProgram:we,setBlending:pt,setMaterial:At,setFlipSided:_t,setCullFace:Ka,setLineWidth:qt,setPolygonOffset:xa,setScissorTest:Fa,activeTexture:za,bindTexture:D,unbindTexture:Sa,compressedTexImage2D:Mt,compressedTexImage3D:mt,texImage2D:F,texImage3D:te,pixelStorei:oe,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:le,texStorage2D:T,texStorage3D:M,texSubImage2D:re,texSubImage3D:zt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:ce,viewport:X,reset:Ce}}function hP(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ee,f=new WeakMap,p=new Set,c,h=new WeakMap,S=new Set,_=new FinalizationRegistry(T=>S.delete(T)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,M){return x?new OffscreenCanvas(T,M):Xu("canvas")}function g(T,M,F){let te=1,Q=Ge(T);if((Q.width>F||Q.height>F)&&(te=F/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(te*Q.width),ce=Math.floor(te*Q.height);c===void 0&&(c=d(oe,ce));let X=M?d(oe,ce):c;return X.width=oe,X.height=ce,X.getContext("2d").drawImage(T,0,0,oe,ce),Fe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+ce+")."),X}else return"data"in T&&Fe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function y(T){return T.type===hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function v(T){t.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?t.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(T,M,F,te,Q,oe=!1){if(T!==null){if(t[T]!==void 0)return t[T];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=M;if(M===t.RED&&(F===t.FLOAT&&(X=t.R32F),F===t.HALF_FLOAT&&(X=t.R16F),F===t.UNSIGNED_BYTE&&(X=t.R8),F===t.UNSIGNED_SHORT&&ce&&(X=ce.R16_EXT),F===t.SHORT&&ce&&(X=ce.R16_SNORM_EXT)),M===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.R8UI),F===t.UNSIGNED_SHORT&&(X=t.R16UI),F===t.UNSIGNED_INT&&(X=t.R32UI),F===t.BYTE&&(X=t.R8I),F===t.SHORT&&(X=t.R16I),F===t.INT&&(X=t.R32I)),M===t.RG&&(F===t.FLOAT&&(X=t.RG32F),F===t.HALF_FLOAT&&(X=t.RG16F),F===t.UNSIGNED_BYTE&&(X=t.RG8),F===t.UNSIGNED_SHORT&&ce&&(X=ce.RG16_EXT),F===t.SHORT&&ce&&(X=ce.RG16_SNORM_EXT)),M===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RG8UI),F===t.UNSIGNED_SHORT&&(X=t.RG16UI),F===t.UNSIGNED_INT&&(X=t.RG32UI),F===t.BYTE&&(X=t.RG8I),F===t.SHORT&&(X=t.RG16I),F===t.INT&&(X=t.RG32I)),M===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RGB8UI),F===t.UNSIGNED_SHORT&&(X=t.RGB16UI),F===t.UNSIGNED_INT&&(X=t.RGB32UI),F===t.BYTE&&(X=t.RGB8I),F===t.SHORT&&(X=t.RGB16I),F===t.INT&&(X=t.RGB32I)),M===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),F===t.UNSIGNED_INT&&(X=t.RGBA32UI),F===t.BYTE&&(X=t.RGBA8I),F===t.SHORT&&(X=t.RGBA16I),F===t.INT&&(X=t.RGBA32I)),M===t.RGB&&(F===t.UNSIGNED_SHORT&&ce&&(X=ce.RGB16_EXT),F===t.SHORT&&ce&&(X=ce.RGB16_SNORM_EXT),F===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),M===t.RGBA){let Z=oe?Wu:nt.getTransfer(Q);F===t.FLOAT&&(X=t.RGBA32F),F===t.HALF_FLOAT&&(X=t.RGBA16F),F===t.UNSIGNED_BYTE&&(X=Z===ht?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT&&ce&&(X=ce.RGBA16_EXT),F===t.SHORT&&ce&&(X=ce.RGBA16_SNORM_EXT),F===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function m(T,M){let F;return T?M===null||M===Yn||M===Br?F=t.DEPTH24_STENCIL8:M===hn?F=t.DEPTH32F_STENCIL8:M===cl&&(F=t.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yn||M===Br?F=t.DEPTH_COMPONENT24:M===hn?F=t.DEPTH_COMPONENT32F:M===cl&&(F=t.DEPTH_COMPONENT16),F}function C(T,M){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ft&&T.minFilter!==Oa?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function E(T){let M=new WeakRef(T);n.get(T).__ref=M,S.add(M),_.register(T,M,M)}function I(T){let M=n.get(T).__ref;M!==void 0&&(S.delete(M),_.unregister(M))}function O(T){P(T.target)}function N(T){B(T.target)}function P(T){T.removeEventListener("dispose",O),I(T),J(T),T.isVideoTexture&&f.delete(T),T.isHTMLTexture&&p.delete(T)}function B(T){T.removeEventListener("dispose",N),I(T),ee(T)}function V(){for(let T of S){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):P(M))}S.clear(),p.clear()}function J(T){let M=n.get(T);if(M.__webglInit===void 0)return;let F=T.source,te=h.get(F);if(te){let Q=te[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(T),Object.keys(te).length===0&&h.delete(F)}n.remove(T)}function H(T){let M=n.get(T);t.deleteTexture(M.__webglTexture);let F=T.source,te=h.get(F);delete te[M.__cacheKey],r.memory.textures--}function ee(T){let M=n.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&P(F),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let oe=0;oe<M.__webglFramebuffer[Q].length;oe++)t.deleteFramebuffer(M.__webglFramebuffer[Q][oe]);else t.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)t.deleteFramebuffer(M.__webglFramebuffer[Q]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=T.textures;for(let Q=0,oe=te.length;Q<oe;Q++){let ce=n.get(te[Q]);ce.__webglTexture&&(t.deleteTexture(ce.__webglTexture),r.memory.textures--),n.remove(te[Q])}n.remove(T)}let q=0;function $(){q=0}function Se(){return q}function _e(T){q=T}function We(){let T=q;return T>=i.maxTextures&&Fe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,T}function K(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function pe(T,M){let F=n.get(T);if(T.isVideoTexture&&zt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let te=T.image;if(te===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(F,T,M);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+M)}function Me(T,M){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){pt(F,T,M);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);a.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+M)}function Re(T,M){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){pt(F,T,M);return}a.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+M)}function me(T,M){let F=n.get(T);if(T.version>0&&F.__version!==T.version){At(F,T,M);return}a.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+M)}let se={[sh]:t.REPEAT,[pi]:t.CLAMP_TO_EDGE,[rh]:t.MIRRORED_REPEAT},Pe={[Ft]:t.NEAREST,[Bh]:t.NEAREST_MIPMAP_NEAREST,[O0]:t.NEAREST_MIPMAP_LINEAR,[Oa]:t.LINEAR,[Gb]:t.LINEAR_MIPMAP_NEAREST,[Nr]:t.LINEAR_MIPMAP_LINEAR},ue={[Xb]:t.NEVER,[q0]:t.ALWAYS,[Yb]:t.LESS,[G0]:t.LEQUAL,[Zb]:t.EQUAL,[V0]:t.GEQUAL,[Kb]:t.GREATER,[Jb]:t.NOTEQUAL};function Oe(T,M){let F=M.magFilter,te=M.minFilter;if(M.type===hn&&M.format!==gi&&M.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((F!==Ft||te!==Ft&&te!==Bh)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Ft,te=te!==Ft&&te!==Oa&&M.mipmaps.length>0?Bh:Ft),t.texParameteri(T,t.TEXTURE_WRAP_S,se[M.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,se[M.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,se[M.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,Pe[F]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,Pe[te]),M.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ft||M.minFilter!==O0&&M.minFilter!==Nr||M.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function we(T,M){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",O),E(M));let te=M.source,Q=h.get(te);Q===void 0&&(Q={},h.set(te,Q));let oe=K(M);if(oe!==T.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,F=!0),Q[oe].usedTimes++;let ce=Q[T.__cacheKey];ce!==void 0&&(Q[T.__cacheKey].usedTimes--,ce.usedTimes===0&&H(M)),T.__cacheKey=oe,T.__webglTexture=Q[oe].texture}return F}function Le(T,M,F){return Math.floor(Math.floor(T/F)/M)}function rt(T,M,F,te){let oe=T.updateRanges;if(oe.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,F,te,M.data);else{oe.sort((Ce,w)=>Ce.start-w.start);let ce=0;for(let Ce=1;Ce<oe.length;Ce++){let w=oe[ce],W=oe[Ce],ae=w.start+w.count,ie=Le(W.start,M.width,4),he=Le(w.start,M.width,4);W.start<=ae+1&&ie===he&&Le(W.start+W.count-1,M.width,4)===ie?w.count=Math.max(w.count,W.start+W.count-w.start):(++ce,oe[ce]=W)}oe.length=ce+1;let X=a.getParameter(t.UNPACK_ROW_LENGTH),Z=a.getParameter(t.UNPACK_SKIP_PIXELS),le=a.getParameter(t.UNPACK_SKIP_ROWS);a.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let Ce=0,w=oe.length;Ce<w;Ce++){let W=oe[Ce],ae=Math.floor(W.start/4),ie=Math.ceil(W.count/4),he=ae%M.width,ge=Math.floor(ae/M.width),Ne=ie,ne=1;a.pixelStorei(t.UNPACK_SKIP_PIXELS,he),a.pixelStorei(t.UNPACK_SKIP_ROWS,ge),a.texSubImage2D(t.TEXTURE_2D,0,he,ge,Ne,ne,F,te,M.data)}T.clearUpdateRanges(),a.pixelStorei(t.UNPACK_ROW_LENGTH,X),a.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),a.pixelStorei(t.UNPACK_SKIP_ROWS,le)}}function pt(T,M,F){let te=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=t.TEXTURE_3D);let Q=we(T,M),oe=M.source;a.bindTexture(te,T.__webglTexture,t.TEXTURE0+F);let ce=n.get(oe);if(oe.version!==ce.__version||Q===!0){if(a.activeTexture(t.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ne=nt.getPrimaries(nt.workingColorSpace),Xe=M.colorSpace===$i?null:nt.getPrimaries(M.colorSpace),Ie=M.colorSpace===$i||ne===Xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=g(M.image,!1,i.maxTextureSize);Z=Ue(M,Z);let le=s.convert(M.format,M.colorSpace),Ce=s.convert(M.type),w=b(M.internalFormat,le,Ce,M.normalized,M.colorSpace,M.isVideoTexture);Oe(te,M);let W,ae=M.mipmaps,ie=M.isVideoTexture!==!0,he=ce.__version===void 0||Q===!0,ge=oe.dataReady,Ne=C(M,Z);if(M.isDepthTexture)w=m(M.format===Ci,M.type),he&&(ie?a.texStorage2D(t.TEXTURE_2D,1,w,Z.width,Z.height):a.texImage2D(t.TEXTURE_2D,0,w,Z.width,Z.height,0,le,Ce,null));else if(M.isDataTexture)if(ae.length>0){ie&&he&&a.texStorage2D(t.TEXTURE_2D,Ne,w,ae[0].width,ae[0].height);for(let ne=0,Xe=ae.length;ne<Xe;ne++)W=ae[ne],ie?ge&&a.texSubImage2D(t.TEXTURE_2D,ne,0,0,W.width,W.height,le,Ce,W.data):a.texImage2D(t.TEXTURE_2D,ne,w,W.width,W.height,0,le,Ce,W.data);M.generateMipmaps=!1}else ie?(he&&a.texStorage2D(t.TEXTURE_2D,Ne,w,Z.width,Z.height),ge&&rt(M,Z,le,Ce)):a.texImage2D(t.TEXTURE_2D,0,w,Z.width,Z.height,0,le,Ce,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&he&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Ne,w,ae[0].width,ae[0].height,Z.depth);for(let ne=0,Xe=ae.length;ne<Xe;ne++)if(W=ae[ne],M.format!==Kn)if(le!==null)if(ie){if(ge)if(M.layerUpdates.size>0){let Ie=j0(W.width,W.height,M.format,M.type);for(let xe of M.layerUpdates){let Ye=W.data.subarray(xe*Ie/W.data.BYTES_PER_ELEMENT,(xe+1)*Ie/W.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,xe,W.width,W.height,1,le,Ye)}}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,Z.depth,le,W.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ne,w,W.width,W.height,Z.depth,0,W.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?ge&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,Z.depth,le,Ce,W.data):a.texImage3D(t.TEXTURE_2D_ARRAY,ne,w,W.width,W.height,Z.depth,0,le,Ce,W.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ie&&he&&a.texStorage2D(t.TEXTURE_2D,Ne,w,ae[0].width,ae[0].height);for(let ne=0,Xe=ae.length;ne<Xe;ne++)W=ae[ne],M.format!==Kn?le!==null?ie?ge&&a.compressedTexSubImage2D(t.TEXTURE_2D,ne,0,0,W.width,W.height,le,W.data):a.compressedTexImage2D(t.TEXTURE_2D,ne,w,W.width,W.height,0,W.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?ge&&a.texSubImage2D(t.TEXTURE_2D,ne,0,0,W.width,W.height,le,Ce,W.data):a.texImage2D(t.TEXTURE_2D,ne,w,W.width,W.height,0,le,Ce,W.data)}else if(M.isDataArrayTexture)if(ie){if(he&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Ne,w,Z.width,Z.height,Z.depth),ge)if(M.layerUpdates.size>0){let ne=j0(Z.width,Z.height,M.format,M.type);for(let Xe of M.layerUpdates){let Ie=Z.data.subarray(Xe*ne/Z.data.BYTES_PER_ELEMENT,(Xe+1)*ne/Z.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Xe,Z.width,Z.height,1,le,Ce,Ie)}M.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,Ce,Z.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,w,Z.width,Z.height,Z.depth,0,le,Ce,Z.data);else if(M.isData3DTexture)ie?(he&&a.texStorage3D(t.TEXTURE_3D,Ne,w,Z.width,Z.height,Z.depth),ge&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,Ce,Z.data)):a.texImage3D(t.TEXTURE_3D,0,w,Z.width,Z.height,Z.depth,0,le,Ce,Z.data);else if(M.isFramebufferTexture){if(he)if(ie)a.texStorage2D(t.TEXTURE_2D,Ne,w,Z.width,Z.height);else{let ne=Z.width,Xe=Z.height;for(let Ie=0;Ie<Ne;Ie++)a.texImage2D(t.TEXTURE_2D,Ie,w,ne,Xe,0,le,Ce,null),ne>>=1,Xe>>=1}}else if(M.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ne=t.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ne){ne.appendChild(Z),p.add(M),ne.onpaint=Ye=>{let Yt=Ye.changedElements;for(let Rn of p)Yt.includes(Rn.image)&&(Rn.needsUpdate=!0)},ne.requestPaint();return}let Xe;try{Xe=ne.getElementImageDefaultSize(Z)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;ne.requestPaint();return}let Ie=Math.ceil(Xe.width),xe=Math.ceil(Xe.height);if(Ie===0||xe===0)return;(he||T.__width!==Ie||T.__height!==xe)&&(a.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ie,xe,0,t.RGBA,t.UNSIGNED_BYTE,null),T.__width=Ie,T.__height=xe),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Z,{width:Ie,height:xe}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ie&&he){let ne=Ge(ae[0]);a.texStorage2D(t.TEXTURE_2D,Ne,w,ne.width,ne.height)}for(let ne=0,Xe=ae.length;ne<Xe;ne++)W=ae[ne],ie?ge&&a.texSubImage2D(t.TEXTURE_2D,ne,0,0,le,Ce,W):a.texImage2D(t.TEXTURE_2D,ne,w,le,Ce,W);M.generateMipmaps=!1}else if(ie){if(he){let ne=Ge(Z);a.texStorage2D(t.TEXTURE_2D,Ne,w,ne.width,ne.height)}ge&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,le,Ce,Z)}else a.texImage2D(t.TEXTURE_2D,0,w,le,Ce,Z);y(M)&&M.mipmapsAutoUpdate===!0&&v(te),ce.__version=oe.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function At(T,M,F){if(M.image.length!==6)return;let te=we(T,M),Q=M.source;a.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+F);let oe=n.get(Q);if(Q.version!==oe.__version||te===!0){a.activeTexture(t.TEXTURE0+F);let ce=nt.getPrimaries(nt.workingColorSpace),X=M.colorSpace===$i?null:nt.getPrimaries(M.colorSpace),Z=M.colorSpace===$i||ce===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let le=M.isCompressedTexture||M.image[0].isCompressedTexture,Ce=M.image[0]&&M.image[0].isDataTexture,w=[];for(let xe=0;xe<6;xe++)!le&&!Ce?w[xe]=g(M.image[xe],!0,i.maxCubemapSize):w[xe]=Ce?M.image[xe].image:M.image[xe],w[xe]=Ue(M,w[xe]);let W=w[0],ae=s.convert(M.format,M.colorSpace),ie=s.convert(M.type),he=b(M.internalFormat,ae,ie,M.normalized,M.colorSpace),ge=M.isVideoTexture!==!0,Ne=oe.__version===void 0||te===!0,ne=Q.dataReady,Xe=C(M,W);Oe(t.TEXTURE_CUBE_MAP,M);let Ie;if(M.isDepthTexture){if(he=m(M.format===Ci,M.type),Ne)if(ge)a.texStorage2D(t.TEXTURE_CUBE_MAP,1,he,W.width,W.height);else for(let xe=0;xe<6;xe++)a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,W.width,W.height,0,ae,ie,null)}else if(le){ge&&Ne&&a.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,he,W.width,W.height);for(let xe=0;xe<6;xe++){Ie=w[xe].mipmaps;for(let Ye=0;Ye<Ie.length;Ye++){let Yt=Ie[Ye];M.format!==Kn?ae!==null?ge?ne&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye,0,0,Yt.width,Yt.height,ae,Yt.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye,he,Yt.width,Yt.height,0,Yt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ne&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye,0,0,Yt.width,Yt.height,ae,ie,Yt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye,he,Yt.width,Yt.height,0,ae,ie,Yt.data)}}}else{if(Ie=M.mipmaps,ge&&Ne){Ie.length>0&&Xe++;let xe=Ge(w[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,he,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ce){ge?ne&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,w[xe].width,w[xe].height,ae,ie,w[xe].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,w[xe].width,w[xe].height,0,ae,ie,w[xe].data);for(let Ye=0;Ye<Ie.length;Ye++){let Rn=Ie[Ye].image[xe].image;ge?ne&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye+1,0,0,Rn.width,Rn.height,ae,ie,Rn.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye+1,he,Rn.width,Rn.height,0,ae,ie,Rn.data)}}else{ge?ne&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ae,ie,w[xe]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,ae,ie,w[xe]);for(let Ye=0;Ye<Ie.length;Ye++){let Yt=Ie[Ye];ge?ne&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye+1,0,0,ae,ie,Yt.image[xe]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ye+1,he,ae,ie,Yt.image[xe])}}}y(M)&&M.mipmapsAutoUpdate===!0&&v(t.TEXTURE_CUBE_MAP),oe.__version=Q.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function _t(T,M,F,te,Q,oe){let ce=s.convert(F.format,F.colorSpace),X=s.convert(F.type),Z=b(F.internalFormat,ce,X,F.normalized,F.colorSpace),le=n.get(M),Ce=n.get(F);if(Ce.__renderTarget=M,!le.__hasExternalTextures){let w=Math.max(1,M.width>>oe),W=Math.max(1,M.height>>oe);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?a.texImage3D(Q,oe,Z,w,W,M.depth,0,ce,X,null):a.texImage2D(Q,oe,Z,w,W,0,ce,X,null)}a.bindFramebuffer(t.FRAMEBUFFER,T),re(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,Q,Ce.__webglTexture,0,mt(M)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,Q,Ce.__webglTexture,oe),a.bindFramebuffer(t.FRAMEBUFFER,null)}function Ka(T,M,F){if(t.bindRenderbuffer(t.RENDERBUFFER,T),M.depthBuffer){let te=M.depthTexture,Q=te&&te.isDepthTexture?te.type:null,oe=m(M.stencilBuffer,Q),ce=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;re(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(M),oe,M.width,M.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(M),oe,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,oe,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,T)}else{let te=M.textures;for(let Q=0;Q<te.length;Q++){let oe=te[Q],ce=s.convert(oe.format,oe.colorSpace),X=s.convert(oe.type),Z=b(oe.internalFormat,ce,X,oe.normalized,oe.colorSpace);re(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(M),Z,M.width,M.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(M),Z,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,Z,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function qt(T,M,F){let te=M.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(t.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);Q.__renderTarget=M;let oe=te?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||oe.width!==M.width||oe.height!==M.height)&&(oe.width=M.width,oe.height=M.height,M.depthTexture.needsUpdate=!0),te?me(M.depthTexture,0):pe(M.depthTexture,0);let ce=Q.__webglTexture,X=mt(M),Z=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+F:t.TEXTURE_2D,le=M.depthTexture.format===Ci?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===gi)re(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,Z,ce,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,le,Z,ce,0);else if(M.depthTexture.format===Ci)re(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,Z,ce,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,le,Z,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xa(T){let M=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=te}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let te=0;te<6;te++)qt(M.__webglFramebuffer[te],T,te);else T.texture.mipmaps.length>0?qt(M.__webglFramebuffer[0],T,0):qt(M.__webglFramebuffer,T,0);else if(F){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=t.createRenderbuffer(),Ka(M.__webglDepthbuffer[te],T,!1);else{let Q=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),Ka(M.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,oe)}a.bindFramebuffer(t.FRAMEBUFFER,null)}function Fa(T,M,F){let te=n.get(T);M!==void 0&&_t(te.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&xa(T)}function za(T){let M=T.texture,F=n.get(T),te=n.get(M);T.addEventListener("dispose",N),E(T);let Q=T.textures,oe=T.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=M.version,r.memory.textures++),oe){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(M.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let Z=0;Z<M.mipmaps.length;Z++)F.__webglFramebuffer[X][Z]=t.createFramebuffer()}else F.__webglFramebuffer[X]=t.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<M.mipmaps.length;X++)F.__webglFramebuffer[X]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(ce)for(let X=0,Z=Q.length;X<Z;X++){let le=n.get(Q[X]);le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture(),r.memory.textures++)}if(T.samples>0&&re(T)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<Q.length;X++){let Z=Q[X];F.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let le=s.convert(Z.format,Z.colorSpace),Ce=s.convert(Z.type),w=b(Z.internalFormat,le,Ce,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),W=mt(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,W,w,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,F.__webglColorRenderbuffer[X])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),Ka(F.__webglDepthRenderbuffer,T,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(oe){a.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),Oe(t.TEXTURE_CUBE_MAP,M);for(let X=0;X<6;X++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)_t(F.__webglFramebuffer[X][Z],T,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,Z);else _t(F.__webglFramebuffer[X],T,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(M)?v(t.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}else if(ce){for(let X=0,Z=Q.length;X<Z;X++){let le=Q[X],Ce=n.get(le),w=t.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(w=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(w,Ce.__webglTexture),Oe(w,le),_t(F.__webglFramebuffer,T,le,t.COLOR_ATTACHMENT0+X,w,0),y(le)&&v(w)}a.unbindTexture()}else{let X=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(X=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(X,te.__webglTexture),Oe(X,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)_t(F.__webglFramebuffer[Z],T,M,t.COLOR_ATTACHMENT0,X,Z);else _t(F.__webglFramebuffer,T,M,t.COLOR_ATTACHMENT0,X,0);y(M)?v(X):M.mipmaps.length>0&&t.texParameteri(X,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}T.depthBuffer&&xa(T)}function D(T){let M=T.textures;for(let F=0,te=M.length;F<te;F++){let Q=M[F];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let oe=A(T),ce=n.get(Q).__webglTexture;a.bindTexture(oe,ce),v(oe),a.unbindTexture()}}}let Sa=[];function Mt(T){if(T.samples>0){if(re(T)===!1){let M=T.textures,F=T.width,te=T.height,Q=t.COLOR_BUFFER_BIT,oe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=n.get(T),X=M.length>1;if(X)for(let le=0;le<M.length;le++)a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let le=0;le<M.length;le++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);let Ce=n.get(M[le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ce,0)}t.blitFramebuffer(0,0,F,te,0,0,F,te,Q,t.NEAREST),l===!0&&(Sa.length=0,Sa.push(t.COLOR_ATTACHMENT0+le),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Sa.push(oe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Sa))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let le=0;le<M.length;le++){a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);let Ce=n.get(M[le]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,Ce,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function mt(T){return Math.min(i.maxSamples,T.samples)}function re(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function zt(T){let M=r.render.frame;f.get(T)!==M&&(f.set(T,M),T.update())}function Ue(T,M){let F=T.colorSpace,te=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==qu&&F!==$i&&(nt.getTransfer(F)===ht?(te!==Kn||Q!==Ya)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",F)),M}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=We,this.resetTextureUnits=$,this.getTextureUnits=Se,this.setTextureUnits=_e,this.setTexture2D=pe,this.setTexture2DArray=Me,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=Fa,this.setupRenderTarget=za,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=xa,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=re,this.dispose=V}function pP(t,e){function a(n,i=$i){let s,r=nt.getTransfer(i);if(n===Ya)return t.UNSIGNED_BYTE;if(n===zh)return t.UNSIGNED_SHORT_4_4_4_4;if(n===kh)return t.UNSIGNED_SHORT_5_5_5_1;if(n===F0)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===z0)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===N0)return t.BYTE;if(n===B0)return t.SHORT;if(n===cl)return t.UNSIGNED_SHORT;if(n===Fh)return t.INT;if(n===Yn)return t.UNSIGNED_INT;if(n===hn)return t.FLOAT;if(n===Zn)return t.HALF_FLOAT;if(n===k0)return t.ALPHA;if(n===H0)return t.RGB;if(n===Kn)return t.RGBA;if(n===gi)return t.DEPTH_COMPONENT;if(n===Ci)return t.DEPTH_STENCIL;if(n===Hh)return t.RED;if(n===Gh)return t.RED_INTEGER;if(n===Xs)return t.RG;if(n===Vh)return t.RG_INTEGER;if(n===qh)return t.RGBA_INTEGER;if(n===Mc||n===Lc||n===Cc||n===bc)if(r===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Mc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Mc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wh||n===Xh||n===Yh||n===Zh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kh||n===Jh||n===Qh||n===jh||n===$h||n===Ac||n===ep)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Kh||n===Jh)return r===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===jh)return s.COMPRESSED_R11_EAC;if(n===$h)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ac)return s.COMPRESSED_RG11_EAC;if(n===ep)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tp||n===ap||n===np||n===ip||n===sp||n===rp||n===op||n===lp||n===up||n===cp||n===fp||n===dp||n===hp||n===pp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===tp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ap)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===np)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ip)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===op)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===up)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pp)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mp||n===gp||n===xp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===mp)return r===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sp||n===vp||n===Tc||n===yp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sp)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}function SP(t,e){function a(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,K0(t)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function i(x,d,g,y,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(x,d):d.isMeshLambertMaterial?(s(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(x,d),p(x,d)):d.isMeshPhongMaterial?(s(x,d),f(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(x,d),c(x,d),d.isMeshPhysicalMaterial&&h(x,d,v)):d.isMeshMatcapMaterial?(s(x,d),S(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),_(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(r(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?l(x,d,g,y):d.isSpriteMaterial?u(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,a(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,a(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,a(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===ga&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,a(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===ga&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,a(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,a(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,a(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let g=e.get(d),y=g.envMap,v=g.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(xP.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(BA),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,a(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,a(d.aoMap,x.aoMapTransform))}function r(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,a(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,g,y){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*g,x.scale.value=y*.5,d.map&&(x.map.value=d.map,a(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,a(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,a(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,a(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function f(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function p(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function c(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,a(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,a(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function h(x,d,g){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,a(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,a(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,a(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,a(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,a(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,a(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ga&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,a(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,a(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=g.texture,x.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,a(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,a(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,a(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,a(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,a(d.specularIntensityMap,x.specularIntensityMapTransform))}function S(x,d){d.matcap&&(x.matcap.value=d.matcap)}function _(x,d){let g=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(g.matrixWorld),x.nearDistance.value=g.shadow.camera.near,x.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vP(t,e,a,n){let i={},s={};function r(g,y){let v=y.program;n.uniformBlockBinding(g,v,i[g.id])}function o(g,y){let v=i[g.id];v===void 0&&(S(g),v=l(g),i[g.id]=v,g.addEventListener("dispose",x));let A=y.program;n.updateUBOMapping(g,A);let b=e.render.frame;s[g.id]!==b&&(u(g),s[g.id]=b)}function l(g){let y=t.createBuffer(),v=g.__size,A=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,v,A),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function u(g){let y=i[g.id],v=g.uniforms,A=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let b=0,m=v.length;b<m;b++){let C=v[b];if(Array.isArray(C))for(let E=0,I=C.length;E<I;E++)f(C[E],b,E,A);else f(C,b,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(g,y,v,A){if(c(g,y,v,A)===!0){let b=g.__offset,m=g.value;if(Array.isArray(m)){let C=0;for(let E=0;E<m.length;E++){let I=m[E],O=_(I,!0);p(I,g.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,b,g.__data)}}function p(g,y,v){typeof g=="number"||typeof g=="boolean"?y[v]=g:g.isMatrix3?(y[v]=g.elements[0],y[v+1]=g.elements[1],y[v+2]=g.elements[2],y[v+3]=0,y[v+4]=g.elements[3],y[v+5]=g.elements[4],y[v+6]=g.elements[5],y[v+7]=0,y[v+8]=g.elements[6],y[v+9]=g.elements[7],y[v+10]=g.elements[8],y[v+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-v),v):g.toArray(y,v)}function c(g,y,v,A){let b=g.value,m=y+"_"+v;if(Array.isArray(b)){A[m]===void 0&&(A[m]=[]);let C=A[m],E=!1;for(let I=0;I<b.length;I++)h(b[I],C,I)===!0&&(E=!0);return E}return h(b,A,m)}function h(g,y,v){if(y[v]===void 0)return typeof g=="number"||typeof g=="boolean"?y[v]=g:ArrayBuffer.isView(g)?y[v]=g.slice():y[v]=g.clone(),!0;{let A=y[v];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return y[v]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function S(g){let y=g.uniforms,v=0,A=16;for(let m=0,C=y.length;m<C;m++){let E=Array.isArray(y[m])?y[m]:[y[m]];for(let I=0,O=E.length;I<O;I++){let N=E[I],P=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(y[m])||Array.isArray(N.value),V=v;for(let H=0,ee=P.length;H<ee;H++){let q=P[H],$=_(q,B),Se=v%A,_e=Se%$.boundary,We=Se+_e;v+=_e,We!==0&&A-We<$.storage&&(v+=A-We),H===0&&(V=v),v+=$.storage}let J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((v-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let b=v%A;return b>0&&(v+=A-b),g.__size=v,g.__cache={},this}function _(g,y){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=16,v.storage=48):g.isMatrix4?(v.boundary=16,v.storage=64):g.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(v.boundary=16,v.storage=g.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(g){let y=g.target;y.removeEventListener("dispose",x),t.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function d(){for(let g in i)t.deleteBuffer(i[g]);i={},s={}}return{bind:r,update:o,dispose:d}}function _P(){return bi===null&&(bi=new ju(yP,16,16,Xs,Zn),bi.name="DFG_LUT",bi.minFilter=Oa,bi.magFilter=Oa,bi.wrapS=pi,bi.wrapT=pi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var OE,NE,BE,FE,zE,kE,HE,GE,VE,qE,WE,XE,YE,ZE,KE,JE,QE,jE,$E,eR,tR,aR,nR,iR,sR,rR,oR,lR,uR,cR,fR,dR,hR,pR,mR,gR,xR,SR,vR,yR,_R,MR,LR,CR,bR,AR,TR,IR,wR,ER,RR,DR,PR,UR,OR,NR,BR,FR,zR,kR,HR,GR,VR,qR,WR,XR,YR,ZR,KR,JR,QR,jR,$R,eD,tD,aD,nD,iD,sD,rD,oD,lD,uD,cD,fD,dD,hD,pD,mD,gD,xD,SD,vD,yD,_D,MD,LD,CD,bD,AD,TD,ID,wD,ED,RD,DD,PD,UD,OD,ND,BD,FD,zD,kD,HD,GD,VD,qD,WD,XD,YD,ZD,KD,JD,QD,jD,$D,e2,t2,a2,n2,i2,s2,r2,o2,l2,u2,c2,f2,d2,h2,Ze,Dc,Cp,p2,lA,m2,aS,ve,Ai,Mp,x2,IA,uA,L2,C2,wA,EA,b2,A2,T2,dl,F2,RA,DA,PA,UA,OA,NA,cA,fA,dA,hA,pA,nS,iS,sS,eS,fl,T3,I3,xA,D3,Lp,F3,k3,G3,q3,X3,K3,oS,lS,nP,oP,lP,uP,cP,AA,Ec,tS,mP,gP,uS,cS,xP,BA,yP,bi,Ap,wp=it(()=>{$0();$0();OE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NE=`#ifdef USE_ALPHAHASH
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
#endif`,BE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,GE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VE=`#ifdef USE_BATCHING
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
#endif`,qE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZE=`#ifdef USE_IRIDESCENCE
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
#endif`,KE=`#ifdef USE_BUMPMAP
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
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iR=`#define PI 3.141592653589793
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
} // validated`,sR=`vec3 transformedNormal = objectNormal;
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
#endif`,rR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cR="gl_FragColor = linearToOutputTexel( gl_FragColor );",fR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dR=`#ifdef USE_ENVMAP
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
#endif`,hR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pR=`#ifdef USE_ENVMAP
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
#endif`,mR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gR=`#ifdef USE_ENVMAP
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
#endif`,xR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_R=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,MR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,LR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bR=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,AR=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,TR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ER=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RR=`PhysicalMaterial material;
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
#endif`,DR=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,PR=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,UR=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,OR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NR=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,BR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qR=`#if defined( USE_POINTS_UV )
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
#endif`,WR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZR=`#if defined( USE_MORPHCOLORS )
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
#endif`,KR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JR=`#ifdef USE_MORPHTARGETS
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
#endif`,QR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$R=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nD=`#ifdef USE_NORMALMAP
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
#endif`,iD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vD=`float getShadowMask() {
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
}`,yD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_D=`#ifdef USE_SKINNING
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
#endif`,MD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LD=`#ifdef USE_SKINNING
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
#endif`,CD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ID=`#ifdef USE_TRANSMISSION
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
#endif`,wD=`#ifdef USE_TRANSMISSION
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
#endif`,ED=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,UD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OD=`uniform sampler2D t2D;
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
}`,ND=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BD=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zD=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kD=`#include <common>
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
}`,HD=`#if DEPTH_PACKING == 3200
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
}`,GD=`#define DISTANCE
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
}`,VD=`#define DISTANCE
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
}`,qD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WD=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XD=`uniform float scale;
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
}`,YD=`uniform vec3 diffuse;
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
}`,ZD=`#include <common>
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
}`,KD=`uniform vec3 diffuse;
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
}`,JD=`#define LAMBERT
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
}`,QD=`#define LAMBERT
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
}`,jD=`#define MATCAP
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
}`,$D=`#define MATCAP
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
}`,e2=`#define NORMAL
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
}`,t2=`#define NORMAL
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
}`,a2=`#define PHONG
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
}`,n2=`#define PHONG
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
}`,i2=`#define STANDARD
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
}`,s2=`#define STANDARD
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
}`,r2=`#define TOON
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
}`,o2=`#define TOON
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
}`,l2=`uniform float size;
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
}`,u2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,f2=`uniform vec3 color;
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
}`,d2=`uniform float rotation;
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
}`,h2=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:OE,alphahash_pars_fragment:NE,alphamap_fragment:BE,alphamap_pars_fragment:FE,alphatest_fragment:zE,alphatest_pars_fragment:kE,aomap_fragment:HE,aomap_pars_fragment:GE,batching_pars_vertex:VE,batching_vertex:qE,begin_vertex:WE,beginnormal_vertex:XE,bsdfs:YE,iridescence_fragment:ZE,bumpmap_pars_fragment:KE,clipping_planes_fragment:JE,clipping_planes_pars_fragment:QE,clipping_planes_pars_vertex:jE,clipping_planes_vertex:$E,color_fragment:eR,color_pars_fragment:tR,color_pars_vertex:aR,color_vertex:nR,common:iR,defaultnormal_vertex:sR,displacementmap_pars_vertex:rR,displacementmap_vertex:oR,emissivemap_fragment:lR,emissivemap_pars_fragment:uR,colorspace_fragment:cR,colorspace_pars_fragment:fR,envmap_fragment:dR,envmap_common_pars_fragment:hR,envmap_pars_fragment:pR,envmap_pars_vertex:mR,envmap_physical_pars_fragment:AR,envmap_vertex:gR,fog_vertex:xR,fog_pars_vertex:SR,fog_fragment:vR,fog_pars_fragment:yR,gradientmap_pars_fragment:_R,lightmap_pars_fragment:MR,lights_lambert_fragment:LR,lights_lambert_pars_fragment:CR,lights_pars_begin:bR,lights_toon_fragment:TR,lights_toon_pars_fragment:IR,lights_phong_fragment:wR,lights_phong_pars_fragment:ER,lights_physical_fragment:RR,lights_physical_pars_fragment:DR,lights_fragment_begin:PR,lights_fragment_maps:UR,lights_fragment_end:OR,lightprobes_pars_fragment:NR,logdepthbuf_fragment:BR,logdepthbuf_pars_fragment:FR,logdepthbuf_pars_vertex:zR,logdepthbuf_vertex:kR,map_fragment:HR,map_pars_fragment:GR,map_particle_fragment:VR,map_particle_pars_fragment:qR,metalnessmap_fragment:WR,metalnessmap_pars_fragment:XR,morphinstance_vertex:YR,morphcolor_vertex:ZR,morphnormal_vertex:KR,morphtarget_pars_vertex:JR,morphtarget_vertex:QR,normal_fragment_begin:jR,normal_fragment_maps:$R,normal_pars_fragment:eD,normal_pars_vertex:tD,normal_vertex:aD,normalmap_pars_fragment:nD,clearcoat_normal_fragment_begin:iD,clearcoat_normal_fragment_maps:sD,clearcoat_pars_fragment:rD,iridescence_pars_fragment:oD,opaque_fragment:lD,packing:uD,premultiplied_alpha_fragment:cD,project_vertex:fD,dithering_fragment:dD,dithering_pars_fragment:hD,roughnessmap_fragment:pD,roughnessmap_pars_fragment:mD,shadowmap_pars_fragment:gD,shadowmap_pars_vertex:xD,shadowmap_vertex:SD,shadowmask_pars_fragment:vD,skinbase_vertex:yD,skinning_pars_vertex:_D,skinning_vertex:MD,skinnormal_vertex:LD,specularmap_fragment:CD,specularmap_pars_fragment:bD,tonemapping_fragment:AD,tonemapping_pars_fragment:TD,transmission_fragment:ID,transmission_pars_fragment:wD,uv_pars_fragment:ED,uv_pars_vertex:RD,uv_vertex:DD,worldpos_vertex:PD,background_vert:UD,background_frag:OD,backgroundCube_vert:ND,backgroundCube_frag:BD,cube_vert:FD,cube_frag:zD,depth_vert:kD,depth_frag:HD,distance_vert:GD,distance_frag:VD,equirect_vert:qD,equirect_frag:WD,linedashed_vert:XD,linedashed_frag:YD,meshbasic_vert:ZD,meshbasic_frag:KD,meshlambert_vert:JD,meshlambert_frag:QD,meshmatcap_vert:jD,meshmatcap_frag:$D,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:a2,meshphong_frag:n2,meshphysical_vert:i2,meshphysical_frag:s2,meshtoon_vert:r2,meshtoon_frag:o2,points_vert:l2,points_frag:u2,shadow_vert:c2,shadow_frag:f2,sprite_vert:d2,sprite_frag:h2},Dc=class extends fn{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new tc(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _i(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ga,blending:Ur});s.uniforms.tEquirect.value=a;let r=new Vt(i,s),o=a.minFilter;return a.minFilter===Nr&&(a.minFilter=Oa),new ol(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},Cp=class{constructor(e,a){this._renderer=e,this._name=a,this._cubeCamera=new ol(1,10,null),this._boxMesh=new Vt(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,a){let n;return e.mapping===ji||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=oA(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rA(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(a,0,n),a}render(e,a,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=a;let r=e.width>>a;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oA(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rA(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};p2=256,lA=256,m2=512,aS=class{constructor(e){this._cubeMapGenerator=new Cp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,a,n=null){let i=a*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(_p(6/s),16),p2),o=Math.min(2*r,lA),l=2/o,u=2/r,f=Math.max(Math.sqrt(Math.max(s*s-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=bp(r,!1,!1),n.texture.minFilter=Oa);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g2());let c=this._blurMaterial.uniforms;return c.envMap.value=p.texture,c.falloff.value=-.5/(f*f),c.level.value=Math.log2(p.width/o),c.sourceSize.value=o,c.radius.value=r>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let a=e.image,i=e.mapping===ji||e.mapping===Ws?a[0].width||a[0].image.width:a.width/8,s=Math.min(Math.max(_p(i),lA),m2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bp(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};ve={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ai={basic:{uniforms:Ia([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ia([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ia([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ia([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ia([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ia([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ia([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ia([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ia([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ia([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ia([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Ia([ve.common,ve.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Ia([ve.lights,ve.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ai.physical={uniforms:Ia([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};Mp={r:0,b:0,g:0},x2=new yt,IA=new He;IA.set(-1,0,0,0,1,0,0,0,1);uA=256,L2=3,C2=20,wA=256,EA=16,b2=3,A2=new U,T2=new je,dl=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=A2}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),f=this._getSourceTarget(!0);a>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,c=l.autoClearColor,h=l.autoClearDepth,S=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(T2));let x=new ol(n,i,f);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=c,l.autoClearDepth=h,l.autoClearStencil=S,e.background=_,a>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,a)),this._applyPMREM(u),u}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,a){return a>0?1-Math.sqrt(1-e/a):0}_setSize(e){this._cubeSize=Math.max(uA,_p(e))}_fromTexture(e,a){e.mapping===ji||e.mapping===Ws?this._setSize(e.image.length===0?uA:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=a||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,a=bp(e,!1,!1),n=Math.log2(e)-L2;for(let i=0;i<=n;i++)a.texture.mipmaps.push({width:e>>i,height:e>>i});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(e=!1){let a=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==a||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bp(a,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=I2(),this._integrationMaterial=w2());let a=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(a/EA);for(let r=0;r<=n;r++){let o=t.lodToRoughness(r,n);if(r>n-b2)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(a)+.5*Math.log2(6/(wA*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,a){this._blurMaterial===null&&(this._blurMaterial=E2());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};F2={[I0]:"LINEAR_TONE_MAPPING",[w0]:"REINHARD_TONE_MAPPING",[E0]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[D0]:"AGX_TONE_MAPPING",[P0]:"NEUTRAL_TONE_MAPPING",[R0]:"CUSTOM_TONE_MAPPING"};RA=new Na,DA=new Qi(1,1),PA=new nc(1),UA=new Yu,OA=new fh,NA=new tc,cA=[],fA=[],dA=new Float32Array(16),hA=new Float32Array(9),pA=new Float32Array(4);nS=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=s3(a.type)}},iS=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=b3(a.type)}},sS=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},eS=/(\w+)(\])?(\[|\.)?/g;fl=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(a,r),l=e.getUniformLocation(a,o.name);A3(o,l,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};T3=37297,I3=0;xA=new He;D3={[I0]:"Linear",[w0]:"Reinhard",[E0]:"Cineon",[vc]:"ACESFilmic",[D0]:"AgX",[P0]:"Neutral",[R0]:"Custom"};Lp=new U;F3=/^[ \t]*#include +<([\w\d./]+)>/gm;k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;G3={[xc]:"SHADOWMAP_TYPE_PCF",[ll]:"SHADOWMAP_TYPE_VSM"};q3={[Ws]:"ENVMAP_MODE_REFRACTION"};X3={[Nh]:"ENVMAP_BLENDING_MULTIPLY",[kb]:"ENVMAP_BLENDING_MIX",[Hb]:"ENVMAP_BLENDING_ADD"};K3=0,oS=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,a,n){let i=this._getShaderCacheForMaterial(e);return i.has(a)===!1&&(i.add(a),a.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new lS(e),a.set(e,n)),n}},lS=class{constructor(e){this.id=K3++,this.code=e,this.usedTimes=0}};nP=0;oP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lP=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uP=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],cP=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],AA=new yt,Ec=new U,tS=new U;mP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gP=`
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

}`,uS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new ic(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Mi({vertexShader:mP,fragmentShader:gP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Vt(new Pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cS=class extends xi{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,f=null,p=null,c=null,h=null,S=null,_=typeof XRWebGLBinding<"u",x=new uS,d={},g=a.getContextAttributes(),y=null,v=null,A=[],b=[],m=new Ee,C=null,E=null,I=new Ta;I.viewport=new Dt;let O=new Ta;O.viewport=new Dt;let N=[I,O],P=new Oh,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=A[K];return pe===void 0&&(pe=new sl,A[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=A[K];return pe===void 0&&(pe=new sl,A[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=A[K];return pe===void 0&&(pe=new sl,A[K]=pe),pe.getHandSpace()};function J(K){let pe=b.indexOf(K.inputSource);if(pe===-1)return;let Me=A[pe];Me!==void 0&&(Me.update(K.inputSource,K.frame,u||r),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",ee);for(let K=0;K<A.length;K++){let pe=b[K];pe!==null&&(b[K]=null,A[K].disconnect(pe))}B=null,V=null,x.reset();for(let K in d)delete d[K];if(e.setRenderTarget(y),h=null,c=null,p=null,i=null,v=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(m.width,m.height,!1),E!==null){let K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,a)),p},this.getFrame=function(){return S},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",H),i.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await a.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Re=null,me=null;g.depth&&(me=g.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Me=g.stencil?Ci:gi,Re=g.stencil?Br:Yn);let se={colorFormat:a.RGBA8,depthFormat:me,scaleFactor:s};p=this.getBinding(),c=p.createProjectionLayer(se),i.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),v=new fn(c.textureWidth,c.textureHeight,{format:Kn,type:Ya,depthTexture:new Qi(c.textureWidth,c.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,a,Me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new fn(h.framebufferWidth,h.framebufferHeight,{format:Kn,type:Ya,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(K){for(let pe=0;pe<K.removed.length;pe++){let Me=K.removed[pe],Re=b.indexOf(Me);Re>=0&&(b[Re]=null,A[Re].disconnect(Me))}for(let pe=0;pe<K.added.length;pe++){let Me=K.added[pe],Re=b.indexOf(Me);if(Re===-1){for(let se=0;se<A.length;se++)if(se>=b.length){b.push(Me),Re=se;break}else if(b[se]===null){b[se]=Me,Re=se;break}if(Re===-1)break}let me=A[Re];me&&me.connect(Me)}}function q(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let pe=K.near,Me=K.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),P.near=O.near=I.near=pe,P.far=O.far=I.far=Me,(B!==P.near||V!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,V=P.far),P.layers.mask=K.layers.mask|6,I.layers.mask=P.layers.mask&-5,O.layers.mask=P.layers.mask&-3;let Re=K.parent,me=P.cameras;q(P,Re);for(let se=0;se<me.length;se++)q(me[se],Re);P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),$(K,P,Re)};function $(K,pe,Me){Me===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(c===null&&h===null))return l},this.setFoveation=function(K){l=K,c!==null&&(c.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(K){return d[K]};let Se=null;function _e(K,pe){if(f=pe.getViewerPose(u||r),S=pe,f!==null){let Me=f.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Re=!1;Me.length!==P.cameras.length&&(P.cameras.length=0,Re=!0);for(let ue=0;ue<Me.length;ue++){let Oe=Me[ue],we=null;if(h!==null)we=h.getViewport(Oe);else{let rt=p.getViewSubImage(c,Oe);we=rt.viewport,ue===0&&(e.setRenderTargetTextures(v,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(v))}let Le=N[ue];Le===void 0&&(Le=new Ta,Le.layers.enable(ue),Le.viewport=new Dt,N[ue]=Le),Le.matrix.fromArray(Oe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Oe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(we.x,we.y,we.width,we.height),ue===0&&(P.matrix.copy(Le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Re===!0&&P.cameras.push(Le)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let ue=p.getDepthInformation(Me[0]);ue&&ue.isValid&&ue.texture&&x.init(ue,i.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let ue=0;ue<Me.length;ue++){let Oe=Me[ue].camera;if(Oe){let we=d[Oe];we||(we=new ic,d[Oe]=we);let Le=p.getCameraImage(Oe);we.sourceTexture=Le}}}}for(let Me=0;Me<A.length;Me++){let Re=b[Me],me=A[Me];Re!==null&&me!==void 0&&me.update(Re,pe,u||r)}Se&&Se(K,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),S=null}let We=new TA;We.setAnimationLoop(_e),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}},xP=new yt,BA=new He;BA.set(-1,0,0,0,1,0,0,0,1);yP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;Ap=class{constructor(e={}){let{canvas:a=jb(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:h=Ya}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=r;let _=h,x=new Set([qh,Vh,Gh]),d=new Set([Ya,Yn,cl,Br,zh,kh]),g=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,m=[],C=[],E=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,N=null,P=null,B=null,V=null;this._outputColorSpace=cn;let J=0,H=0,ee=null,q=-1,$=null,Se=new Dt,_e=new Dt,We=null,K=new je(0),pe=0,Me=a.width,Re=a.height,me=1,se=null,Pe=null,ue=new Dt(0,0,Me,Re),Oe=new Dt(0,0,Me,Re),we=!1,Le=new zs,rt=new hh,pt=!1,At=!1,_t=new yt,Ka=new U,qt=new Dt,xa={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fa=!1;function za(){return ee===null?me:1}let D=n;function Sa(L,R){return a.getContext(L,R)}let Mt,mt,re,zt,Ue,Ge,T,M,F,te,Q,oe,ce,X,Z,le,Ce,w,W,ae,ie,he,ge;try{let L={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"188"}`),a.addEventListener("webglcontextlost",Xe,!1),a.addEventListener("webglcontextrestored",Ie,!1),a.addEventListener("webglcontextcreationerror",xe,!1),D===null){let R="webgl2";if(D=Sa(R,L),D===null)throw Sa(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(L){throw a.removeEventListener("webglcontextlost",Xe,!1),a.removeEventListener("webglcontextrestored",Ie,!1),a.removeEventListener("webglcontextcreationerror",xe,!1),Be("WebGLRenderer: "+L.message),L}function Ne(){Mt=new D2(D),Mt.init(),ie=new pP(D,Mt),mt=new _2(D,Mt,e,ie),re=new dP(D,Mt),mt.reversedDepthBuffer&&c&&re.buffers.depth.setReversed(!0),P=D.createFramebuffer(),B=D.createFramebuffer(),V=D.createFramebuffer(),zt=new O2(D),Ue=new j3,Ge=new hP(D,Mt,re,Ue,mt,ie,zt),T=new R2(I),M=new UE(D),he=new v2(D,M),F=new P2(D,M,zt,he),te=new B2(D,F,M,he,zt),w=new N2(D,mt,Ge),Z=new M2(Ue),Q=new Q3(I,T,Mt,mt,he,Z),oe=new SP(I,Ue),ce=new eP,X=new rP(Mt),Ce=new S2(I,T,re,te,S,l),le=new fP(I,te,mt),ge=new vP(D,zt,mt,re),W=new y2(D,Mt,zt),ae=new U2(D,Mt,zt),zt.programs=Q.programs,I.capabilities=mt,I.extensions=Mt,I.properties=Ue,I.renderLists=ce,I.shadowMap=le,I.state=re,I.info=zt}_!==Ya&&(E=new z2(_,a.width,a.height,o,i,s));let ne=new cS(I,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=Mt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Mt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(L){L===void 0||L===me||(me=L,this.setSize(Me,Re,!1))},this.getSize=function(L){return L.set(Me,Re)},this.setSize=function(L,R,G=!0){if(ne.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=L,Re=R,a.width=Math.floor(L*me),a.height=Math.floor(R*me),G===!0&&(a.style.width=L+"px",a.style.height=R+"px"),E!==null&&E.setSize(a.width,a.height),this.setViewport(0,0,L,R)},this.getDrawingBufferSize=function(L){return L.set(Me*me,Re*me).floor()},this.setDrawingBufferSize=function(L,R,G){Me=L,Re=R,me=G,a.width=Math.floor(L*G),a.height=Math.floor(R*G),E!==null&&E.setSize(a.width,a.height),this.setViewport(0,0,L,R)},this.setEffects=function(L){if(_===Ya){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let R=0;R<L.length;R++)if(L[R].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Se)},this.getViewport=function(L){return L.copy(ue)},this.setViewport=function(L,R,G,z){L.isVector4?ue.set(L.x,L.y,L.z,L.w):ue.set(L,R,G,z),re.viewport(Se.copy(ue).multiplyScalar(za()).round())},this.getScissor=function(L){return L.copy(Oe)},this.setScissor=function(L,R,G,z){L.isVector4?Oe.set(L.x,L.y,L.z,L.w):Oe.set(L,R,G,z),re.scissor(_e.copy(Oe).multiplyScalar(za()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(L){re.setScissorTest(we=L)},this.setOpaqueSort=function(L){se=L},this.setTransparentSort=function(L){Pe=L},this.getClearColor=function(L){return L.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(L=!0,R=!0,G=!0){let z=0;if(L){let k=!1;if(ee!==null){let fe=ee.texture.format;k=x.has(fe)}if(k){let fe=ee.texture.type,be=d.has(fe),de=Ce.getClearColor(),ye=Ce.getClearAlpha(),De=de.r,ze=de.g,tt=de.b;be?(g[0]=De,g[1]=ze,g[2]=tt,g[3]=ye,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=De,y[1]=ze,y[2]=tt,y[3]=ye,D.clearBufferiv(D.COLOR,0,y))}else z|=D.COLOR_BUFFER_BIT}R&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),N=L},this.dispose=function(){a.removeEventListener("webglcontextlost",Xe,!1),a.removeEventListener("webglcontextrestored",Ie,!1),a.removeEventListener("webglcontextcreationerror",xe,!1),E!==null&&E.dispose(),Ce.dispose(),ce.dispose(),X.dispose(),Ge.dispose(),Ue.dispose(),T.dispose(),te.dispose(),F.dispose(),he.dispose(),ge.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",pS),ne.removeEventListener("sessionend",mS),Zs.stop()};function Xe(L){L.preventDefault(),X0("WebGLRenderer: Context Lost."),O=!0}function Ie(){X0("WebGLRenderer: Context Restored."),O=!1;let L=zt.autoReset,R=le.enabled,G=le.autoUpdate,z=le.needsUpdate,k=le.type;Ne(),zt.autoReset=L,le.enabled=R,le.autoUpdate=G,le.needsUpdate=z,le.type=k}function xe(L){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ye(L){let R=L.target;R.removeEventListener("dispose",Ye),Yt(R)}function Yt(L){Rn(L),Ue.remove(L)}function Rn(L){let R=Ue.get(L).programs;R!==void 0&&(R.forEach(function(G){Q.releaseProgram(G)}),(L.isShaderMaterial||L.isNodeMaterial)&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,R,G,z,k,fe){R===null&&(R=xa);let be=k.isMesh&&k.matrixWorld.determinantAffine()<0,de=sT(L,R,G,z,k);re.setMaterial(z,be);let ye=G.index,De=1;if(z.wireframe===!0){if(ye=F.getWireframeAttribute(G),ye===void 0)return;De=2}let ze=G.drawRange,tt=G.attributes.position,Te=ze.start*De,Je=(ze.start+ze.count)*De;fe!==null&&(Te=Math.max(Te,fe.start*De),Je=Math.min(Je,(fe.start+fe.count)*De)),ye!==null?(Te=Math.max(Te,0),Je=Math.min(Je,ye.count)):tt!=null&&(Te=Math.max(Te,0),Je=Math.min(Je,tt.count));let kt=Je-Te;if(kt<0||kt===1/0)return;he.setup(k,z,de,G,ye);let Tt,Lt=W;if(ye!==null&&(Tt=M.get(ye),Lt=ae,Lt.setIndex(Tt)),k.isMesh)z.wireframe===!0?(re.setLineWidth(z.wireframeLinewidth*za()),Lt.setMode(D.LINES)):Lt.setMode(D.TRIANGLES);else if(k.isLine){let va=z.linewidth;va===void 0&&(va=1),re.setLineWidth(va*za()),k.isLineSegments?Lt.setMode(D.LINES):k.isLineLoop?Lt.setMode(D.LINE_LOOP):Lt.setMode(D.LINE_STRIP)}else k.isPoints?Lt.setMode(D.POINTS):k.isSprite&&Lt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let va=k._multiDrawStarts,Ae=k._multiDrawCounts,wa=k._multiDrawCount,lt=ye?M.get(ye).bytesPerElement:1,Ks=Ue.get(z).currentProgram.getUniforms();for(let ya=0;ya<wa;ya++)Ks.setValue(D,"_gl_DrawID",ya),Lt.render(va[ya]/lt,Ae[ya])}else if(k.isInstancedMesh)Lt.renderInstances(Te,kt,k.count);else if(G.isInstancedBufferGeometry){let va=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ae=Math.min(G.instanceCount,va);Lt.renderInstances(Te,kt,Ae)}else Lt.render(Te,kt)};function hS(L,R,G,z){N!==null&&L.isNodeMaterial&&N.setObject(z,L),pt===!0&&Z.setState(L,G,!1),L.transparent===!0&&L.side===Tn&&L.forceSinglePass===!1?(L.side=ga,L.needsUpdate=!0,xl(L,R,z),L.side=qs,L.needsUpdate=!0,xl(L,R,z),L.side=Tn):xl(L,R,z)}this.compile=function(L,R,G=null){G===null&&(G=L),N!==null&&N.renderStart(L,R,G),b=X.get(G),b.init(R),C.push(b),G.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),L!==G&&L.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),At=this.localClippingEnabled,pt=Z.init(this.clippingPlanes,At),pt===!0&&Z.setGlobalState(this.clippingPlanes,R),N!==null&&le.render(b.state.shadowsArray,G,R);let z=new Set;return L.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let fe=k.material;if(fe)if(Array.isArray(fe))for(let be=0;be<fe.length;be++){let de=fe[be];hS(de,G,R,k),z.add(de)}else hS(fe,G,R,k),z.add(fe)}),b=C.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(L,R,G=null){let z=this.compile(L,R,G);return new Promise(k=>{function fe(){if(z.forEach(function(be){let ye=Ue.get(be).currentProgram;(ye===void 0||ye.isReady())&&z.delete(be)}),z.size===0){k(L);return}setTimeout(fe,10)}Mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Op=null;function nT(L){Op&&Op(L)}function pS(){Zs.stop()}function mS(){Zs.start()}let Zs=new TA;Zs.setAnimationLoop(nT),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(L){Op=L,ne.setAnimationLoop(L),L===null?Zs.stop():Zs.start()},ne.addEventListener("sessionstart",pS),ne.addEventListener("sessionend",mS),this.render=function(L,R){if(R!==void 0&&R.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(L,R);let G=ne.enabled===!0&&ne.isPresenting===!0,z=E!==null&&(ee===null||G)&&E.begin(I,ee);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(R),R=ne.getCamera()),L.isScene===!0&&L.onBeforeRender(I,L,R,ee),b=X.get(L,C.length),b.init(R),b.state.textureUnits=Ge.getTextureUnits(),C.push(b),_t.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?rt.setFromArrayCamera(R):Le.setFromProjectionMatrix(_t,bn,R.reversedDepth),At=this.localClippingEnabled,pt=Z.init(this.clippingPlanes,At),A=ce.get(L,m.length),A.init(),m.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let be=I.xr.getDepthSensingMesh();be!==null&&Np(be,R,-1/0,I.sortObjects)}Np(L,R,0,I.sortObjects),A.finish(),N!==null&&N.updateLights(b.state.lightsArray),I.sortObjects===!0&&A.sort(se,Pe),Fa=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Fa&&Ce.addToRenderList(A,L),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Z.beginShadows();let k=b.state.shadowsArray;if(le.render(k,L,R),pt===!0&&Z.endShadows(),(z&&E.hasRenderPass())===!1){let be=A.opaque,de=A.transmissive;if(b.setupLights(),R.isArrayCamera){let ye=R.cameras;if(de.length>0)for(let De=0,ze=ye.length;De<ze;De++){let tt=ye[De];xS(be,de,L,tt)}Fa&&Ce.render(L);for(let De=0,ze=ye.length;De<ze;De++){let tt=ye[De];gS(A,L,tt,tt.viewport)}}else de.length>0&&xS(be,de,L,R),Fa&&Ce.render(L),gS(A,L,R)}ee!==null&&H===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),z&&E.end(I),L.isScene===!0&&L.onAfterRender(I,L,R),he.resetDefaultState(),q=-1,$=null,C.pop(),C.length>0?(b=C[C.length-1],Ge.setTextureUnits(b.state.textureUnits),pt===!0&&Z.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,N!==null&&N.renderEnd()};function Np(L,R,G,z){if(L.visible===!1)return;if(L.layers.test(R.layers)){if(L.isGroup)G=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(R);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let be=R.isArrayCamera?rt:Le;if(!L.frustumCulled||L.intersectsFrustum(be)){z&&qt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(_t);let de=te.update(L),ye=L.material;ye.visible&&A.push(L,de,ye,G,qt.z,null,R)}}else if(L.isMesh||L.isLine||L.isPoints){let be=R.isArrayCamera?rt:Le;if(!L.frustumCulled||L.intersectsFrustum(be)){let de=te.update(L),ye=L.material;if(z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),qt.copy(L.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),qt.copy(de.boundingSphere.center)),qt.applyMatrix4(L.matrixWorld).applyMatrix4(_t)),Array.isArray(ye)){let De=de.groups;for(let ze=0,tt=De.length;ze<tt;ze++){let Te=De[ze],Je=ye[Te.materialIndex];Je&&Je.visible&&A.push(L,de,Je,G,qt.z,Te,R)}}else ye.visible&&A.push(L,de,ye,G,qt.z,null,R)}}}let fe=L.children;for(let be=0,de=fe.length;be<de;be++)Np(fe[be],R,G,z)}function gS(L,R,G,z){let{opaque:k,transmissive:fe,transparent:be}=L;b.setupLightsView(G),pt===!0&&Z.setGlobalState(I.clippingPlanes,G),z&&re.viewport(Se.copy(z)),k.length>0&&Uc(k,R,G),fe.length>0&&Uc(fe,R,G),be.length>0&&Uc(be,R,G),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function xS(L,R,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Te=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new fn(1,1,{generateMipmaps:!0,type:Te?Zn:Ya,minFilter:Nr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let fe=b.state.transmissionRenderTarget[z.id],be=z.viewport||Se;fe.setSize(be.z*I.transmissionResolutionScale,be.w*I.transmissionResolutionScale);let de=I.getRenderTarget(),ye=I.getActiveCubeFace(),De=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor(K),pe=I.getClearAlpha(),pe<1&&I.setClearColor(16777215,.5),I.clear(),Fa&&Ce.render(G);let ze=I.toneMapping;I.toneMapping=Li;let tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),pt===!0&&Z.setGlobalState(I.clippingPlanes,z),Uc(L,G,z),Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Je=0,kt=R.length;Je<kt;Je++){let Tt=R[Je],{object:Lt,geometry:va,material:Ae,group:wa}=Tt;if(Ae.side===Tn&&Lt.layers.test(z.layers)){let lt=Ae.side;Ae.side=ga,Ae.needsUpdate=!0,SS(Lt,G,z,va,Ae,wa),Ae.side=lt,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe))}I.setRenderTarget(de,ye,De),I.setClearColor(K,pe),tt!==void 0&&(z.viewport=tt),I.toneMapping=ze}function Uc(L,R,G){let z=R.isScene===!0?R.overrideMaterial:null;for(let k=0,fe=L.length;k<fe;k++){let be=L[k],{object:de,geometry:ye,group:De}=be,ze=be.material;ze.allowOverride===!0&&z!==null&&(ze=z),de.layers.test(G.layers)&&SS(de,R,G,ye,ze,De)}}function SS(L,R,G,z,k,fe){N!==null&&k.isNodeMaterial&&N.setObject(L,k),L.onBeforeRender(I,R,G,z,k,fe),L.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),k.onBeforeRender(I,R,G,z,L,fe),k.transparent===!0&&k.side===Tn&&k.forceSinglePass===!1?(k.side=ga,k.needsUpdate=!0,I.renderBufferDirect(G,R,z,k,L,fe),k.side=qs,k.needsUpdate=!0,I.renderBufferDirect(G,R,z,k,L,fe),k.side=Tn):I.renderBufferDirect(G,R,z,k,L,fe),L.onAfterRender(I,R,G,z,k,fe)}function vS(L){let R=0;for(let G of L)G.texture!==null&&R++;return R}function xl(L,R,G){R.isScene!==!0&&(R=xa);let z=Ue.get(L),k=b.state.lights,fe=b.state.shadowsArray,be=k.state.version,de=Q.getParameters(L,k.state,fe,R,G,b.state.lightProbeGridArray),ye=Q.getProgramCacheKey(de),De=z.programs;z.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?R.environment:null,z.fog=R.fog;let ze=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;z.envMap=T.get(L.envMap||z.environment,ze),z.envMapRotation=z.environment!==null&&L.envMap===null?R.environmentRotation:L.envMapRotation,De===void 0&&(L.addEventListener("dispose",Ye),De=new Map,z.programs=De,z.programVariants=new Map);let tt=De.get(ye);if(tt!==void 0){if(z.currentProgram===tt&&z.lightsStateVersion===be)return _S(L,de),tt}else de.uniforms=Q.getUniforms(L),N!==null&&L.isNodeMaterial&&N.build(L,G,de),L.onBeforeCompile(de,I),tt=Q.acquireProgram(de,ye),De.set(ye,tt),z.uniforms=de.uniforms;let Te=z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Te.clippingPlanes=Z.uniform),_S(L,de),z.needsLights=oT(L),z.lightsStateVersion=be,z.needsLights&&(Te.ambientLightColor.value=k.state.ambient,Te.sunLights.value=k.state.sun,Te.sunLightShadows.value=k.state.sunShadow,Te.directionalLights.value=k.state.directional,Te.directionalLightShadows.value=k.state.directionalShadow,Te.spotLights.value=k.state.spot,Te.spotLightShadows.value=k.state.spotShadow,Te.rectAreaLights.value=k.state.rectArea,Te.ltc_1.value=k.state.rectAreaLTC1,Te.ltc_2.value=k.state.rectAreaLTC2,Te.pointLights.value=k.state.point,Te.pointLightShadows.value=k.state.pointShadow,Te.hemisphereLights.value=k.state.hemi,Te.sunShadowMatrix.value=k.state.sunShadowMatrix,Te.sunShadowCascade.value=k.state.sunShadowCascade,Te.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Te.spotLightMatrix.value=k.state.spotLightMatrix,Te.spotLightMap.value=k.state.spotLightMap,Te.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=vS(b.state.lightProbeGridArray),z.currentProgram=tt,z.uniformsList=null,tt}function iT(L,R,G,z,k){let fe=Ue.get(L),be=fe.currentProgram.id+","+z+","+k,de=fe.programVariants.get(be);return de===void 0?(de=xl(L,R,G),fe.programVariants.set(be,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=k),de}function yS(L){if(L.uniformsList===null){let R=L.currentProgram.getUniforms();L.uniformsList=fl.seqWithValue(R.seq,L.uniforms)}return L.uniformsList}function _S(L,R){let G=Ue.get(L);G.outputColorSpace=R.outputColorSpace,G.batching=R.batching,G.batchingColor=R.batchingColor,G.instancing=R.instancing,G.instancingColor=R.instancingColor,G.instancingMorph=R.instancingMorph,G.skinning=R.skinning,G.morphTargets=R.morphTargets,G.morphNormals=R.morphNormals,G.morphColors=R.morphColors,G.morphTargetsCount=R.morphTargetsCount,G.numClippingPlanes=R.numClippingPlanes,G.numIntersection=R.numClipIntersection,G.vertexAlphas=R.vertexAlphas,G.vertexTangents=R.vertexTangents,G.toneMapping=R.toneMapping}function sT(L,R,G,z,k){R.isScene!==!0&&(R=xa),Ge.resetTextureUnits();let fe=R.fog,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?R.environment:null,de=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:nt.workingColorSpace,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,De=T.get(z.envMap||be,ye),ze=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,tt=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Te=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,kt=!!G.morphAttributes.color,Tt=Li;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Tt=I.toneMapping);let Lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,va=Lt!==void 0?Lt.length:0,Ae=Ue.get(z),wa=b.state.lights;if(pt===!0&&(At===!0||L!==$)){let Pt=L===$&&z.id===q;Z.setState(z,L,Pt)}let lt=!1,Ks=!1;z.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==wa.state.version||k.isBatchedMesh&&Ae.batching===!1||!k.isBatchedMesh&&Ae.batching===!0||k.isBatchedMesh&&Ae.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ae.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ae.instancing===!1||!k.isInstancedMesh&&Ae.instancing===!0||k.isSkinnedMesh&&Ae.skinning===!1||!k.isSkinnedMesh&&Ae.skinning===!0||k.isInstancedMesh&&Ae.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ae.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ae.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ae.instancingMorph===!1&&k.morphTexture!==null||Ae.envMap!==De||z.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Z.numPlanes||Ae.numIntersection!==Z.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==tt||Ae.morphTargets!==Te||Ae.morphNormals!==Je||Ae.morphColors!==kt||Ae.morphTargetsCount!==va||Ae.numLightProbeGrids!==vS(b.state.lightProbeGridArray)?lt=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==Tt)&&(Ks=!0):(lt=!0,Ae.__version=z.version);let ya=Ae.currentProgram;(lt===!0||Ks===!0)&&(ya=Ks===!0?iT(z,R,k,de,Tt):xl(z,R,k),N&&z.isNodeMaterial&&N.onUpdateProgram(z,ya,Ae));let Oc=!1,ts=!1,Js=!1,st=ya.getUniforms(),ia=Ae.uniforms;if(re.useProgram(ya.program)&&(Oc=!0,ts=!0,Js=!0),z.id!==q&&(q=z.id,ts=!0),Oc||$!==L){re.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),st.setValue(D,"projectionMatrix",L.projectionMatrix),st.setValue(D,"viewMatrix",L.matrixWorldInverse);let jt=st.map.cameraPosition;jt!==void 0&&jt.setValue(D,Ka.setFromMatrixPosition(L.matrixWorld)),mt.logarithmicDepthBuffer&&st.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&st.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),$!==L&&($=L,ts=!0,Js=!0)}if(Ae.needsLights&&(wa.state.sunShadowMap.length>0&&st.setValue(D,"sunShadowMap",wa.state.sunShadowMap,Ge),wa.state.directionalShadowMap.length>0&&st.setValue(D,"directionalShadowMap",wa.state.directionalShadowMap,Ge),wa.state.spotShadowMap.length>0&&st.setValue(D,"spotShadowMap",wa.state.spotShadowMap,Ge),wa.state.pointShadowMap.length>0&&st.setValue(D,"pointShadowMap",wa.state.pointShadowMap,Ge)),k.isSkinnedMesh){st.setOptional(D,k,"bindMatrix"),st.setOptional(D,k,"bindMatrixInverse");let Pt=k.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),st.setValue(D,"boneTexture",Pt.boneTexture,Ge))}k.isBatchedMesh&&(st.setOptional(D,k,"batchingTexture"),st.setValue(D,"batchingTexture",k._matricesTexture,Ge),st.setOptional(D,k,"batchingIdTexture"),st.setValue(D,"batchingIdTexture",k._indirectTexture,Ge),st.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&st.setValue(D,"batchingColorTexture",k._colorsTexture,Ge));let Dn=G.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&w.update(k,G,ya),(ts||Ae.receiveShadow!==k.receiveShadow)&&(Ae.receiveShadow=k.receiveShadow,st.setValue(D,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&R.environment!==null&&(ia.envMapIntensity.value=R.environmentIntensity),ia.dfgLUT!==void 0&&(ia.dfgLUT.value=_P()),ts){if(st.setValue(D,"toneMappingExposure",I.toneMappingExposure),Ae.needsLights&&rT(ia,Js),fe&&z.fog===!0&&oe.refreshFogUniforms(ia,fe),oe.refreshMaterialUniforms(ia,z,me,Re,b.state.transmissionRenderTarget[L.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Pt=v,jt=0;for(let Jn of b.state.lightProbeGridArray)Jn.texture!==null&&(Pt.textures[jt]=Jn.texture,Pt.min[jt]=Jn.boundingBox.min,Pt.max[jt]=Jn.boundingBox.max,Pt.resolution[jt]=Jn.resolution,Pt.intensity[jt]=Jn.intensity,jt++);for(let Jn in Pt)Pt[Jn].length=jt;ia.probesSH.value=Pt.textures,ia.probesMin.value=Pt.min,ia.probesMax.value=Pt.max,ia.probesResolution.value=Pt.resolution,ia.probesIntensity.value=Pt.intensity}fl.upload(D,yS(Ae),ia,Ge)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(fl.upload(D,yS(Ae),ia,Ge),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&st.setValue(D,"center",k.center),st.setValue(D,"modelViewMatrix",k.modelViewMatrix),st.setValue(D,"normalMatrix",k.normalMatrix),st.setValue(D,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let Pt=z.uniformsGroups;for(let jt=0,Jn=Pt.length;jt<Jn;jt++){let LS=Pt[jt];ge.update(LS,ya),ge.bind(LS,ya)}}return ya}function rT(L,R){L.ambientLightColor.needsUpdate=R,L.sunLights.needsUpdate=R,L.sunLightShadows.needsUpdate=R,L.directionalLights.needsUpdate=R,L.directionalLightShadows.needsUpdate=R,L.pointLights.needsUpdate=R,L.pointLightShadows.needsUpdate=R,L.spotLights.needsUpdate=R,L.spotLightShadows.needsUpdate=R,L.rectAreaLights.needsUpdate=R,L.hemisphereLights.needsUpdate=R}function oT(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(L,R,G){let z=Ue.get(L);z.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ue.get(L.texture).__webglTexture=R,Ue.get(L.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,R){let G=Ue.get(L);G.__webglFramebuffer=R,G.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(L,R=0,G=0){ee=L,J=R,H=G;let z=null,k=!1,fe=!1;if(L){let de=Ue.get(L);if(de.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),Se.copy(L.viewport),_e.copy(L.scissor),We=L.scissorTest,re.viewport(Se),re.scissor(_e),re.setScissorTest(We),q=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(L);else if(de.__hasExternalTextures)Ge.rebindTextures(L,Ue.get(L.texture).__webglTexture,Ue.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ze=L.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(L.width!==ze.image.width||L.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(L)}}let ye=L.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(fe=!0);let De=Ue.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(De[R])?z=De[R][G]:z=De[R],k=!0):L.samples>0&&Ge.useMultisampledRTT(L)===!1?z=Ue.get(L).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[G]:z=De,Se.copy(L.viewport),_e.copy(L.scissor),We=L.scissorTest}else Se.copy(ue).multiplyScalar(me).round(),_e.copy(Oe).multiplyScalar(me).round(),We=we;if(G!==0&&(z=P),re.bindFramebuffer(D.FRAMEBUFFER,z)&&re.drawBuffers(L,z),re.viewport(Se),re.scissor(_e),re.setScissorTest(We),k){let de=Ue.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+R,de.__webglTexture,G)}else if(fe){let de=R;for(let ye=0;ye<L.textures.length;ye++){let De=Ue.get(L.textures[ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ye,De.__webglTexture,G,de)}}else if(L!==null&&G!==0){let de=Ue.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,G)}q=-1};function MS(L){let R=Ue.get(L);return(R.__readFormat!==L.format||R.__readType!==L.type)&&(R.__readFormat=L.format,R.__readType=L.type,R.__formatReadable=mt.textureFormatReadable(L.format),R.__typeReadable=mt.textureTypeReadable(L.type)),R}this.readRenderTargetPixels=function(L,R,G,z,k,fe,be,de=0){if(!(L&&L.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(ye=ye[be]),Array.isArray(ye)&&(ye=ye[0]),ye){let De=re.getBoundFramebuffer(D.READ_FRAMEBUFFER);re.bindFramebuffer(D.READ_FRAMEBUFFER,ye);try{let ze=L.textures[de],tt=ze.format,Te=ze.type;L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let Je=MS(ze);if(Je.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=L.width-z&&G>=0&&G<=L.height-k&&D.readPixels(R,G,z,k,ie.convert(tt),ie.convert(Te),fe)}finally{re.bindFramebuffer(D.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(L,R,G,z,k,fe,be,de=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(ye=ye[be]),Array.isArray(ye)&&(ye=ye[0]),ye)if(R>=0&&R<=L.width-z&&G>=0&&G<=L.height-k){let De=re.getBoundFramebuffer(D.READ_FRAMEBUFFER);re.bindFramebuffer(D.READ_FRAMEBUFFER,ye);let ze=L.textures[de],tt=ze.format,Te=ze.type;L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let Je=MS(ze);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),D.readPixels(R,G,z,k,ie.convert(tt),ie.convert(Te),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(D.READ_FRAMEBUFFER,De);let Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await eA(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(kt),D.deleteSync(Tt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,R=null,G=0){let z=Math.pow(2,-G),k=Math.floor(L.image.width*z),fe=Math.floor(L.image.height*z),be=R!==null?R.x:0,de=R!==null?R.y:0;Ge.setTexture2D(L,0),re.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,be,de,k,fe),re.unbindTexture()},this.copyTextureToTexture=function(L,R,G=null,z=null,k=0,fe=0){let be,de,ye,De,ze,tt,Te,Je,kt,Tt=L.isCompressedTexture?L.mipmaps[fe]:L.image;if(G!==null)be=G.max.x-G.min.x,de=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,ze=G.min.y,tt=G.isBox3?G.min.z:0;else{let st=Math.pow(2,-k);be=Math.floor(L.width*st),de=Math.floor(L.height*st),L.isDataArrayTexture?ye=Tt.depth:L.isData3DTexture?ye=Math.floor(Tt.depth*st):ye=1,De=0,ze=0,tt=0}z!==null?(Te=z.x,Je=z.y,kt=z.z):(Te=0,Je=0,kt=0);let Lt=ie.convert(R.format),va=ie.convert(R.type),Ae;R.isData3DTexture?(Ge.setTexture3D(R,0),Ae=D.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Ge.setTexture2DArray(R,0),Ae=D.TEXTURE_2D_ARRAY):(Ge.setTexture2D(R,0),Ae=D.TEXTURE_2D),re.activeTexture(D.TEXTURE0),re.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,R.flipY),re.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),re.pixelStorei(D.UNPACK_ALIGNMENT,R.unpackAlignment);let wa=re.getParameter(D.UNPACK_ROW_LENGTH),lt=re.getParameter(D.UNPACK_IMAGE_HEIGHT),Ks=re.getParameter(D.UNPACK_SKIP_PIXELS),ya=re.getParameter(D.UNPACK_SKIP_ROWS),Oc=re.getParameter(D.UNPACK_SKIP_IMAGES);re.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),re.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),re.pixelStorei(D.UNPACK_SKIP_PIXELS,De),re.pixelStorei(D.UNPACK_SKIP_ROWS,ze),re.pixelStorei(D.UNPACK_SKIP_IMAGES,tt);let ts=L.isDataArrayTexture||L.isData3DTexture,Js=R.isDataArrayTexture||R.isData3DTexture;if(L.isDepthTexture){let st=Ue.get(L),ia=Ue.get(R),Dn=Ue.get(st.__renderTarget),Pt=Ue.get(ia.__renderTarget);re.bindFramebuffer(D.READ_FRAMEBUFFER,Dn.__webglFramebuffer),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let jt=0;jt<ye;jt++)ts&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(L).__webglTexture,k,tt+jt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,fe,kt+jt)),D.blitFramebuffer(De,ze,De+be,ze+de,Te,Je,Te+be,Je+de,D.DEPTH_BUFFER_BIT,D.NEAREST);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||L.isRenderTargetTexture||Ue.has(L)){let st=Ue.get(L),ia=Ue.get(R);re.bindFramebuffer(D.READ_FRAMEBUFFER,B),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let Dn=0;Dn<ye;Dn++)ts?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.__webglTexture,k,tt+Dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,st.__webglTexture,k),Js?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ia.__webglTexture,fe,kt+Dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ia.__webglTexture,fe),k!==0?D.blitFramebuffer(De,ze,De+be,ze+de,Te,Je,Te+be,Je+de,D.COLOR_BUFFER_BIT,D.NEAREST):Js?D.copyTexSubImage3D(Ae,fe,Te,Je,kt+Dn,De,ze,be,de):D.copyTexSubImage2D(Ae,fe,Te,Je,De,ze,be,de);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Js?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Ae,fe,Te,Je,kt,be,de,ye,Lt,va,Tt.data):R.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,fe,Te,Je,kt,Tt.width,Tt.height,ye,Lt,Tt.data):D.texSubImage3D(Ae,fe,Te,Je,kt,be,de,ye,Lt,va,Tt):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,Te,Je,be,de,Lt,va,Tt.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,Te,Je,Tt.width,Tt.height,Lt,Tt.data):D.texSubImage2D(D.TEXTURE_2D,fe,Te,Je,be,de,Lt,va,Tt);re.pixelStorei(D.UNPACK_ROW_LENGTH,wa),re.pixelStorei(D.UNPACK_IMAGE_HEIGHT,lt),re.pixelStorei(D.UNPACK_SKIP_PIXELS,Ks),re.pixelStorei(D.UNPACK_SKIP_ROWS,ya),re.pixelStorei(D.UNPACK_SKIP_IMAGES,Oc),fe===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&D.generateMipmap(Ae),re.unbindTexture()},this.initRenderTarget=function(L){Ue.get(L).__webglFramebuffer===void 0&&Ge.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ge.setTextureCube(L,0):L.isData3DTexture?Ge.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ge.setTexture2DArray(L,0):Ge.setTexture2D(L,0),re.unbindTexture()},this.resetState=function(){J=0,H=0,ee=null,re.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),a.unpackColorSpace=nt._getUnpackColorSpace()}}});function In(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Pc.copy(e),Pc[n]=0,Pc.normalize();let u=.5*r/(r+o),f=1-Pc.angleTo(t)/l;return Math.sign(Pc[a])===1?f*u:o/(r+o)+u+u*(1-f)}var Pc,Ep,FA=it(()=>{wp();Pc=new U;Ep=class t extends _i{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,u=new U,f=new U(e,a,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,c=this.attributes.normal.array,h=this.attributes.uv.array,S=p.length/6,_=new U,x=.5/r;for(let d=0,g=0;d<p.length;d+=3,g+=2)switch(l.fromArray(p,d),u.copy(l),u.x-=Math.sign(u.x)*x,u.y-=Math.sign(u.y)*x,u.z-=Math.sign(u.z)*x,u.normalize(),p[d+0]=f.x*Math.sign(l.x)+u.x*s,p[d+1]=f.y*Math.sign(l.y)+u.y*s,p[d+2]=f.z*Math.sign(l.z)+u.z*s,c[d+0]=u.x,c[d+1]=u.y,c[d+2]=u.z,Math.floor(d/S)){case 0:_.set(1,0,0),h[g+0]=In(_,u,"z","y",s,n),h[g+1]=1-In(_,u,"y","z",s,a);break;case 1:_.set(-1,0,0),h[g+0]=1-In(_,u,"z","y",s,n),h[g+1]=1-In(_,u,"y","z",s,a);break;case 2:_.set(0,1,0),h[g+0]=1-In(_,u,"x","z",s,e),h[g+1]=In(_,u,"z","x",s,n);break;case 3:_.set(0,-1,0),h[g+0]=1-In(_,u,"x","z",s,e),h[g+1]=1-In(_,u,"z","x",s,n);break;case 4:_.set(0,0,1),h[g+0]=1-In(_,u,"x","y",s,e),h[g+1]=1-In(_,u,"y","x",s,a);break;case 5:_.set(0,0,-1),h[g+0]=In(_,u,"x","y",s,e),h[g+1]=1-In(_,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}}});function ml(t){return new uc({color:0,emissive:16777215,emissiveIntensity:t})}var Rp,zA=it(()=>{wp();Rp=class extends Rr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new _i;e.deleteAttribute("uv");let a=new ks({side:ga}),n=new ks,i=new pc(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Vt(e,a);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new ec(e,n,6),o=new Ba;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Vt(e,ml(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new Vt(e,ml(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let f=new Vt(e,ml(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let p=new Vt(e,ml(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let c=new Vt(e,ml(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);let h=new Vt(e,ml(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(let a of e)a.dispose()}}});function kA(t,e,a){let n=new Ap({canvas:t,alpha:!0,antialias:!0,powerPreference:"low-power"});n.toneMapping=vc,n.toneMappingExposure=1.02;let i=new Rr,s=new Ta(31,1,.1,60);s.position.set(0,0,10);let r=new dl(n),o=new Rp,l=r.fromScene(o,.04);i.environment=l.texture,i.environmentIntensity=.84,o.dispose(),r.dispose();let u=(se,Pe=0,ue=0,Oe=0)=>{let we=new Zi;return se.add(we),we.position.set(Pe,ue,Oe),we};function f(se,Pe=.18,ue=.32){return new ks({color:se,metalness:Pe,roughness:ue})}let p=f(15922941,.26,.28),c=f(4739940,.87,.29),h=f(1054762,.45),S=f(133395,.52,.15),_=f(e==="mars"?16733985:e==="lab"?1655807:16738071,.38,.24),x=new Fs({color:e==="mars"?16768153:7600895});function d(se,Pe,ue,Oe,we,Le){let rt=new Vt(Pe,ue);return rt.position.set(Oe,we,Le),se.add(rt),rt}let g=(se,Pe,ue,Oe,we,Le,rt,pt,At=.08)=>d(se,new Ep(Le,rt,pt,4,At),Pe,ue,Oe,we),y=(se,Pe,ue,Oe,we,Le)=>d(se,new oc(Le,32,24),Pe,ue,Oe,we),v=(se,Pe,ue,Oe,we,Le,rt,pt="y")=>{let At=d(se,new rl(Le,Le,rt,48),Pe,ue,Oe,we);return pt==="x"&&(At.rotation.z=Math.PI/2),pt==="z"&&(At.rotation.x=Math.PI/2),At},A=u(i),b=u(A,0,.59),m=u(A,0,-.8);g(b,p,0,0,0,2.45,1.67,1.68,.66),g(b,h,0,-.02,.357,2.29,1.45,1.21,.59),g(b,c,0,-.02,.415,2.23,1.39,1.15,.56),g(b,S,0,-.02,.46,2.18,1.33,1.13,.54),x.toneMapped=!1;let C=[];for(let se of[-1,1]){let Pe=g(b,x,.41*se,.02,1.034,.155,.38,.065,.075);C.push(Pe);for(let ue=0;ue<3;ue++)g(b,_,se*(.61+ue*.066),-.21,1.014,.035,.068,.042,.015).rotation.z=-.28;v(b,h,se*1.17,.02,-.07,.43,.19,"x"),v(b,_,se*1.255,.02,-.07,.4,.18,"x"),v(b,p,se*1.355,.02,-.07,.32,.06,"x"),v(b,c,se*1.39,.02,-.07,.2,.025,"x"),v(b,x,se*1.406,.02,-.07,.12,.022,"x")}let E=new Dr(new U(-.152,-.124,1.04),new U(0,-.29,1.04),new U(.152,-.124,1.04));d(b,new lc(E,24,.023,8,!1),x,0,0,0);let I=u(b,-.69,.7,-.13);v(I,c,0,.21,0,.033,.48),v(I,_,0,.07,0,.107,.16),y(I,_,0,.47,0,.11),y(I,x,0,.488,.02,.091),v(m,h,0,.58,0,.44,.38),g(m,h,0,0,-.42,1.39,1.05,.84,.32),g(m,p,0,0,0,1.53,1.15,1.21,.42),g(m,c,0,.08,.585,.78,.37,.11,.08),g(m,h,0,.08,.645,.707,.31,.048,.075);let O=document.createElement("canvas");O.width=256,O.height=100;let N=O.getContext("2d");N.fillStyle="white",N.font="bold 74px monospace",N.textAlign="center",N.fillText("YK\xB701",128,76);let P=new ac(O);d(m,new Pr(.6,.23),new Fs({map:P,transparent:!0}),0,.08,.674);for(let se=-1;se<2;se++)g(m,se?h:_,se*.108,-.252,.598,.065,.118,.04,.015);v(m,c,0,-.553,0,.496,.18),v(m,_,0,-.641,0,.473,.09),v(m,h,0,-.715,0,.4,.09),v(m,x,0,-.777,0,.321,.056);let B=d(m,new sc(.26,.67,48,1,!0),new Fs({color:6351610,transparent:!0,opacity:.33,blending:Sc,side:Tn}),0,-1.14,0);B.rotation.z=Math.PI;let V=[];for(let se of[-1,1]){let Pe=u(m,se*.769,.19,0);y(Pe,c,0,0,0,.229),g(Pe,p,0,-.27,0,.36,.56,.42,.165);let ue=u(Pe,0,-.52,0);y(ue,h,0,0,0,.18),v(ue,_,0,-.14,0,.212,.11),g(ue,p,0,-.344,0,.46,.46,.49,.17);let Oe=u(ue,0,-.6,0);g(Oe,c,0,-.065,0,.387,.266,.238,.1);let we=[];for(let Le=-1;Le<=1;Le++)we.push(g(Oe,p,Le*.139,-.26,0,.121,.29,.16,.059));g(Oe,p,se*.209,-.107,.059,.123,.245,.158,.06).rotation.z=se*.56,V.push({shoulder:Pe,elbow:ue,hand:Oe,fingers:we})}for(let[se,Pe,ue,Oe,we]of[[-4,6,4,16774376,2.2],[3,1,-2,7979007,4],[0,-3,1,6868479,1.05]]){let Le=new gc(Oe,we);Le.position.set(se,Pe,ue),i.add(Le)}let J=0,H=0,ee,q=0,$=0,Se=-10,_e=0,We=0,K=se=>{J=se.clientX/innerWidth-.5,H=se.clientY/innerHeight-.5},pe=()=>{We=$},Me=()=>{let se=Math.min(960,Math.ceil(t.clientWidth*Math.min(devicePixelRatio,1.75)));n.setSize(se,se,!1),n.render(i,s)},Re=new ResizeObserver(Me);Re.observe(t),Me(),window.addEventListener("pointermove",K),t.addEventListener("click",pe);function me(se){ee=requestAnimationFrame(me);let{stop:Pe,step:ue}=a.current;if(se-q<1e3/45)return;let Oe=Math.min((se-q)*.001,.14);if(q=se,ue!==_e&&(Se=$,_e=ue,We=$),Pe||($+=Oe),Pe&&a.current.drawn===ue)return;a.current.drawn=Pe?ue:null;let we=Pe?3:$,Le=Math.sin,rt=Pe?0:Math.pow(Math.max(0,1-we/1.2),3),pt=Pe?0:Math.max(0,1-(we-Se)/1.05),At=Le(pt*Math.PI);A.position.set(rt*4.9-At*.64,.08+Le(we*2)*.11-rt*2+At*.48,-rt*4-At*1.4),A.rotation.set(-.065+Le(we)*.05+rt*.46,(ue?.25:-.26)+Le(we*.88)*.07+rt*4+At*.8,.09+Le(we*1.15)*.072+rt*.6-At*.36);let _t=Pe?1:1-Math.exp(-Oe*5);b.rotation.y+=((Pe?0:J*.87)+Le(we)*.05-b.rotation.y)*_t,b.rotation.x+=((Pe?0:H*.7)+Le(we*1.4)*.06-b.rotation.x)*_t,b.rotation.z=.035*Le(we*1.65)-.08,I.rotation.z=.22+.055*Le(we*3);let Ka=Pe?1:Math.min(1,Math.abs(we%4.36-3.9)*10+.06);C.forEach(qt=>qt.scale.y=Ka),B.scale.y=1+At*1.4+.11*Le(we*20),B.position.y=-.8-.33*B.scale.y,V.forEach(({shoulder:qt,elbow:xa,hand:Fa,fingers:za},D)=>{let Sa=D?1:-1,Mt=we-We,mt=D&&!ue?Pe?1:Math.max(0,Math.min(1,(4.2-Mt)*2,Mt*3)):0,re=D&&ue?1:0;qt.rotation.z=Sa*(.39+.12*Le(we*2+D)+mt*.84+re*.93+At*.48),xa.rotation.z=Sa*(.07+mt*(1.28+.31*Le(we*6))+re*.32),xa.rotation.x=-.29,Fa.rotation.z=mt*.43*Le(we*6)+Sa*.08,za.forEach((zt,Ue)=>{zt.rotation.x=re&&Ue!==1?-1.4:.12,zt.rotation.z=mt*(Ue-1)*.26})}),n.render(i,s)}return me(0),()=>{cancelAnimationFrame(ee),Re.disconnect(),window.removeEventListener("pointermove",K),t.removeEventListener("click",pe),i.traverse(se=>{se.geometry?.dispose(),se.material?.dispose()}),P.dispose(),l.dispose(),n.dispose()}}var HA=it(()=>{wp();FA();zA()});var VA,qA,Dp,fS,WA,XA,GA=it(()=>{VA=[["src/images/2025-03_Platform-Admin_500x490.png","Administrator","2022"],["src/images/2025-04_Badge_SF-Certified_Plat-Dev_500x490px.png","Platform Developer I","2022"],["src/images/2021-03_Badge_SF-Certified_Platform-Developer-II_500x490px.png","Platform Developer II","2023"],["src/images/2025-03_JavaScript-Dev_500x490.png","JavaScript Developer I","2023"],["src/images/2021-03_Badge_SF-Certified_Service-Cloud-Consultant_500x490px.png","Service Cloud Consultant","2023"],["src/images/2025-04_Badge_SF-Certified_Omnistudio-Dev_500x490px.png","OmniStudio Developer","2024"],["src/images/2021-04_PLC-AP-Badge_Financial_Services_Cloud_500x490px.png","Financial Services Cloud","2024"],["src/images/2025-02_Badge_SF-Certified_Agentforce-Specialist_Low-Res.png","Agentforce Specialist","2025"],["src/images/2023-08_Badge_SF-Certified_Data-Cloud-Con_500x490px.png","Data Cloud Consultant","2025"],["src/images/2023-07_Badge_SF-Certified_AI-Associate_500x490px.png","AI Associate","2024"],["src/images/2025-04_Badge_SF-Certified_Plat-Dev-LC-Dep-Arch_500x490px.png","Lifecycle & Deployment Architect","2025"],["src/images/2025-03_Badge_SF-Certified_Platform-Foundations_500x490px.png","Salesforce Associate","2022"]],qA=[["Third-Party Integrations","From $150 / day","Connect Salesforce with external ERPs, legacy systems, payment gateways, or custom APIs."],["Admin & Low-Code Development","From $120 / day","Complex Salesforce Flows, dynamic layouts, roll-ups, permissions models, and declarative automation."],["Apex & LWC Custom Development","From $130 / day","Custom Lightning Web Components, bulkified triggers, asynchronous handlers, and unit test generation."],["Agentforce AI Development","From $170 / day","Custom Copilot Topics, Prompt Builder configurations, agent actions, and Einstein AI integration."],["Vlocity / Industries Org Development","From $160 / day","Custom OmniScripts, FlexCards, Integration Procedures, and DataRaptor mappings."],["Customer 360 Ecosystem Builds","From $140 / day","Data Cloud pipelines, identity resolution rules, and unified Experience Cloud community setups."],["Data Migration & DevOps Deployments","From $140 / day","GitHub Actions CI/CD setup, Copado/Gearset release flows, and large-scale data imports."]],Dp=[["yusufkhantrailblazer@gmail.com","mailto:yusufkhantrailblazer@gmail.com"],["LinkedIn \u2197","https://www.linkedin.com/in/yusufkhan2546"],["GitHub \u2197","https://github.com/yusufkhan2546"],["Trailblazer \u2197","https://www.salesforce.com/trailblazer/yusufkhan2546"]],fS=[{id:"banking-portal",title:"Banking Public Portal",role:"Lead Developer & Integration Architect",client:"Tier-1 Global Financial Institution",stack:["Experience Cloud","LWC","OmniStudio","MuleSoft","FSC","OAuth 2.0"],duration:"10 months",team:"14",impact:[{metric:"99.98%",label:"automated verification accuracy"},{metric:"14 min",label:"avg application to decision time"},{metric:"60%",label:"reduction in operational backlog"}],challenge:"Applicants suffered from disconnected loan application pathways, requiring manual verification across legacy databases and third-party credit bureaus.",solution:"Designed a custom, high-security Experience Cloud public portal utilizing OmniStudio and custom LWCs. Integrated MuleSoft to run real-time 3rd-party background checks, building a 360-degree customer verification engine that securely aggregates applicant data."},{id:"loan-origination",title:"Loan Origination Systems",role:"Salesforce Technical Architect",client:"Enterprise Lending Group",stack:["Financial Services Cloud","OmniStudio","Apex Validation Engine","DocuSign","MuleSoft"],duration:"12 months",team:"18",impact:[{metric:"78%",label:"faster time-to-decision & funding"},{metric:"0.05%",label:"minimized default loan risk"},{metric:"$4.2B+",label:"total loan volume processed safely"}],challenge:"High default loan ratios and slow approvals due to fragmented validation scripts, insecure legacy handoffs, and labor-intensive manual audit steps.",solution:"Built a secure, enterprise-grade Loan Origination System on FSC. Implemented deep data validations, automated risk-profiling calculations, and multi-tier approval routing using Apex trigger frameworks. This optimized loan success ratios while keeping risk to an absolute minimum."},{id:"retail-store",title:"Retail Store Application",role:"Lead Developer & Solutions Designer",client:"Global Telecommunications Provider",stack:["Communications Cloud","Service Cloud","Data Cloud","OM Order Management","MuleSoft"],duration:"8 months",team:"10",impact:[{metric:"3.2 sec",label:"instant carrier provisioning"},{metric:"94%",label:"first-contact resolution rate"},{metric:"2M+",label:"legacy records migrated to prod"}],challenge:"Retail associates lacked a cohesive digital 360 customer view, creating long wait times when ordering mobile lines, activating service, or updating legacy carrier contracts.",solution:"Delivered a tablet-native Communications Cloud retail application. The app aggregates customer history via Data Cloud, orchestrates immediate SIM and network provisioning via Order Management, and manages updates to legacy carrier network systems in seconds."}],WA=[{period:"Sep 2024 \u2014 Present",role:"Salesforce Developer & Technical SME",company:"K Square Group",location:"Hyderabad, India",tag:"SME",bullets:["Led delivery of three Salesforce implementations for financial services institutions, driving 100% user adoption, 60% revenue growth, and 90% CSAT.","Architected and implemented custom workflows, flows, and enterprise integrations, ensuring secure data models, performance optimization, and platform scalability.","Partnered with stakeholders to define solution designs, contribute to architecture decisions, and lead Agile/Scrum ceremonies from discovery to deployment.","Guided junior developers through code reviews, best practices, and delivery standards to elevate overall team capability and solution quality."]},{period:"Oct 2021 \u2014 Sep 2024",role:"Software Engineer (Salesforce)",company:"Prodapt Solutions",location:"Hyderabad, India",tag:"Engineer",bullets:["Collaborated closely with business stakeholders and cross-functional teams to deliver tailored, scalable solution designs aligned to objectives.","Contributed to 60% of development, building complex workflows, Apex triggers, Visualforce, LWC, OmniStudio components, and Sales/Service Cloud features.","Authored technical documentation, championing best practices, data quality, and maintainable architecture for complex business logic.","Executed integrations, glass-box testing, and prepared detailed unit test cases to deliver projects smoothly following Agile/Scrum."]}],XA=[{group:"Core Platform",items:[["Apex & Core Java",96],["LWC & Aura",94],["Salesforce Flows",95],["OmniStudio",90],["Visualforce & Flex",78]]},{group:"Clouds & Architecture",items:[["Financial Services Cloud (FSC)",92],["Sales & Service Cloud",95],["Experience Cloud",88],["Communications Cloud",85],["Scalable Solution Design",90]]},{group:"Integrations & APIs",items:[["REST / SOAP APIs",94],["Salesforce Integrations",92],["Platform Events & CDC",88]]},{group:"DevOps & AI Tooling",items:[["DevOps & Copado CI/CD",86],["Prompt Builder & AI Assist",85],["Salesforce DX & GitHub",90],["Vibe Coding",95]]}]});var ZA=Pn(Pp=>{"use strict";var LP=Symbol.for("react.transitional.element"),CP=Symbol.for("react.fragment");function YA(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:LP,type:t,key:n,ref:e!==void 0?e:null,props:a}}Pp.Fragment=CP;Pp.jsx=YA;Pp.jsxs=YA});var dS=Pn((DF,KA)=>{"use strict";KA.exports=ZA()});var RP=Pn(()=>{var jA=Qs(WL()),Za=Qs(js());HC();HA();GA();var Y=Qs(dS()),En=["Home","Projects","Experience","Skills","Credentials","Services","Lab","Contact"],bP=["Hi, I\u2019m Pico. I\u2019ll show you around.","Pick a project to see what Yusuf built and how it performed.","Follow Yusuf\u2019s path from software engineer to Salesforce technical SME.","Explore the tools behind the projects.","Open a badge to visit Yusuf\u2019s Trailblazer profile.","Choose a service to see the scope and starting rate.","Try more than 100 records and see what happens to the query limit.","You\u2019ve reached the last stop. Send Yusuf a message or save his r\xE9sum\xE9."],$A=new URLSearchParams(location.search).get("route"),wn=$A==="lab",es=$A==="mars",eT=wn?"lab":es?"mars":"earth";document.body.classList.add(eT);document.title=["Yusuf Khan",wn?"Pico Studio":es?"Red Horizon":"Departure"].join(" \xB7 ");var Ys=t=>"#"+En[t].toLowerCase(),Up=()=>Math.max(0,En.findIndex((t,e)=>location.hash===Ys(e))),tT=t=>String(t).padStart(2,"0"),aT=(0,Y.jsxs)("a",{className:"resume",href:"src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf",download:!0,children:[(0,Y.jsx)(bu,{})," R\xE9sum\xE9"]});function AP({step:t,stop:e}){let a=(0,Za.useRef)(),n=(0,Za.useRef)({step:t,stop:e}),[i,s]=(0,Za.useState)(!1);return n.current.step=t,n.current.stop=e,(0,Za.useEffect)(()=>{if(!a.current.getContext("webgl2",{alpha:!0,antialias:!0})){s(!0);return}try{return kA(a.current,eT,n)}catch(r){console.warn(r),s(!0)}},[]),(0,Y.jsxs)("aside",{className:"guide "+(t?"guiding":""),children:[(0,Y.jsx)("div",{className:"model",children:i?(0,Y.jsx)("img",{src:"trail/pico.webp",alt:"Pico, your robot guide"}):(0,Y.jsx)("canvas",{ref:a,"aria-label":"Pico, your animated robot guide"})}),(0,Y.jsxs)("div",{className:"speech","aria-live":"polite",children:[(0,Y.jsxs)("b",{children:[(0,Y.jsx)("span",{}),"PICO"]}),bP[t],t>0&&(0,Y.jsxs)("a",{className:"guideNext",href:Ys((t+1)%8),children:[t===7?"Return home":"Next \xB7 "+En[t+1],(0,Y.jsx)(br,{})]})]},t)]})}function TP(){let[t,e]=(0,Za.useState)(0),a=fS[t];return(0,Y.jsxs)(Y.Fragment,{children:[es?(0,Y.jsxs)("div",{className:"pager",children:[(0,Y.jsx)("button",{"aria-label":"Previous case",onClick:()=>e((t+2)%3),children:(0,Y.jsx)(Cu,{})}),"Case ",t+1," of 3",(0,Y.jsx)("button",{"aria-label":"Next case",onClick:()=>e((t+1)%3),children:(0,Y.jsx)(zo,{})})]}):(0,Y.jsx)("div",{className:"tabs",children:fS.map((n,i)=>(0,Y.jsx)("button",{"aria-pressed":t===i,onClick:()=>e(i),children:n.title},i))}),(0,Y.jsxs)("div",{className:"reveal",children:[(0,Y.jsx)("h3",{children:a.title}),(0,Y.jsxs)("small",{children:[a.role," \xB7 ",a.duration]}),(0,Y.jsx)("p",{children:a.solution}),(0,Y.jsx)("div",{className:"numbers",children:a.impact.map(({metric:n,label:i})=>(0,Y.jsxs)("div",{children:[(0,Y.jsx)("strong",{children:n}),i]},i))}),(0,Y.jsxs)("details",{children:[(0,Y.jsx)("summary",{children:"Challenge & technology"}),(0,Y.jsx)("p",{children:a.challenge}),a.stack.join(" \xB7 ")]})]},t)]})}function IP(){let[t,e]=(0,Za.useState)(85);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("h3",{children:"Apex query simulator"}),(0,Y.jsx)("p",{children:"Compare one query per record with one query per batch. This example uses a limit of 100 queries."}),(0,Y.jsxs)("label",{children:["Records \xB7 ",t,(0,Y.jsx)("input",{type:"range",min:"1",max:"200",value:t,onChange:a=>e(+a.target.value)})]}),(0,Y.jsxs)("p",{"aria-live":"polite",children:["Inside a loop \xB7 ",t,"/100 ",t>100?"\u2014 limit exceeded":"",(0,Y.jsx)("br",{}),"Bulk query \xB7 1/100"]}),(0,Y.jsxs)("a",{href:"book/",className:"book",children:[(0,Y.jsx)("img",{src:"book/cover-front.jpg",alt:""}),"Read Salesforce Beyond Code ",(0,Y.jsx)(Lu,{})]})]})}function wP({i:t}){switch(t){case 1:return(0,Y.jsx)(TP,{});case 2:return WA.map((e,a)=>(0,Y.jsxs)("details",{open:!a,children:[(0,Y.jsxs)("summary",{children:[e.company," ",(0,Y.jsx)("small",{children:e.period})]}),(0,Y.jsx)("h3",{children:e.role}),(0,Y.jsx)("ul",{children:e.bullets.map(n=>(0,Y.jsx)("li",{children:n},n))})]},a));case 3:return XA.map(e=>(0,Y.jsxs)("div",{className:"skill",children:[(0,Y.jsx)("b",{children:e.group}),(0,Y.jsx)("p",{children:e.items.map(a=>a[0]).join(" \xB7 ")})]},e.group));case 4:return(0,Y.jsx)("div",{className:"badges",children:VA.map(([e,a])=>(0,Y.jsxs)("a",{href:Dp[3][1],children:[(0,Y.jsx)("img",{loading:"lazy",src:e,alt:""}),a]},a))});case 5:return qA.map(([e,a,n])=>(0,Y.jsxs)("details",{children:[(0,Y.jsx)("summary",{children:e}),(0,Y.jsx)("p",{children:n}),(0,Y.jsxs)("a",{className:"rate",href:Dp[0][1]+"?subject="+encodeURIComponent(e),children:[a," \xB7 Enquire \u2197"]})]},e));case 6:return(0,Y.jsx)(IP,{});case 7:return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("h3",{children:"Let\u2019s work together."}),(0,Y.jsx)("p",{children:"Based in Hyderabad, India."}),Dp.map(([e,a])=>(0,Y.jsx)("a",{className:"social",href:a,children:e},e)),aT]})}}function JA({i:t}){return(0,Y.jsxs)("section",{id:En[t].toLowerCase(),className:"chapter reveal",children:[(0,Y.jsxs)("small",{children:[tT(t)," / 07"]}),(0,Y.jsx)("h2",{children:En[t]}),(0,Y.jsx)(wP,{i:t}),(0,Y.jsxs)("div",{className:"advance",children:[(0,Y.jsxs)("a",{href:Ys(t-1),children:[(0,Y.jsx)(Mu,{})," ",En[t-1]]}),(0,Y.jsxs)("a",{className:"start",href:Ys((t+1)%8),children:[t===7?"Back home":En[t+1]," ",t===7?(0,Y.jsx)(Ru,{}):(0,Y.jsx)(br,{})]})]})]})}function QA(){return(0,Y.jsx)("section",{className:"intro",id:"home",children:(0,Y.jsxs)("div",{className:"nameplate",children:[(0,Y.jsx)("div",{className:"eyebrow",children:es?"EXPEDITION 01   \uFF0F   MARS":wn?"PORTFOLIO   /   HYDERABAD, IN":(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("span",{})," HYDERABAD, INDIA"]})}),(0,Y.jsxs)("h1",{children:["Yusuf ",(0,Y.jsx)("span",{children:"Khan"}),(0,Y.jsx)("em",{children:"."})]}),(0,Y.jsx)("h2",{children:"Salesforce Developer & Technical SME"}),!es&&(0,Y.jsx)("p",{children:"I build Salesforce applications for banks, lenders and retail teams."}),(0,Y.jsxs)("div",{className:"actions",children:[(0,Y.jsxs)("a",{className:"start",href:"#projects",children:[es?"Begin expedition":wn?"Follow Pico":"Start guided tour"," ",wn?(0,Y.jsx)(Tu,{}):(0,Y.jsx)(br,{})]}),aT]})]})})}function EP(){let[t,e]=(0,Za.useState)(Up),[a,n]=(0,Za.useState)(!1),[i,s]=(0,Za.useState)(matchMedia("(prefers-reduced-motion: reduce)").matches),r=t!==0;return(0,Za.useEffect)(()=>{let o=()=>{!wn&&!document.documentElement.classList.contains("paused")&&document.querySelector(".stars").animate([{transform:"scale(1)",opacity:.5},{opacity:1,offset:.4},{transform:"scale(3)",opacity:0}],{duration:980,easing:"cubic-bezier(.25,.6,.25,1)"}),wn||(window.scrollTo(0,0),e(Up())),n(!1)},l=f=>{if(f.key==="Escape"&&n(!1),f.target.matches("input,button")||f.altKey||f.ctrlKey||f.metaKey)return;let p=f.key==="ArrowRight"?1:f.key==="ArrowLeft"?-1:0;p&&!wn&&(location.hash=Ys((Up()+p+8)%8))},u=()=>{let f=0;document.querySelectorAll("section").forEach((p,c)=>{p.getBoundingClientRect().top<innerHeight*.43&&(f=c)}),e(f)};return window.addEventListener("hashchange",o),window.addEventListener("keydown",l),wn&&(window.addEventListener("scroll",u,{passive:!0}),location.hash&&document.getElementById(En[Up()].toLowerCase())?.scrollIntoView(),u()),()=>{window.removeEventListener("hashchange",o),window.removeEventListener("keydown",l),window.removeEventListener("scroll",u)}},[]),(0,Za.useEffect)(()=>{document.documentElement.classList.toggle("paused",i)},[i]),(0,Y.jsxs)("div",{className:r?"away":"base",children:[(0,Y.jsxs)("div",{className:"sky",style:{"--zoom":1+t*.054,"--pan":t*-.85+"%"},children:[(0,Y.jsx)("div",{className:"stars"}),(0,Y.jsx)("div",{className:"comet"})]}),(0,Y.jsxs)("header",{children:[(0,Y.jsxs)("a",{href:"designs.html",className:"logo","aria-label":"Design gallery",children:[wn?(0,Y.jsx)(Pu,{}):es?(0,Y.jsx)(Du,{}):(0,Y.jsx)(Iu,{})," YK",(0,Y.jsx)("span",{children:" / Designs"})]}),(0,Y.jsx)("nav",{className:a?"expanded":"",children:En.map((o,l)=>(0,Y.jsx)("a",{href:Ys(l),onClick:()=>n(!1),"aria-current":t===l?"page":void 0,children:o},o))}),(0,Y.jsx)("button",{className:"motion",onClick:()=>s(!i),"aria-label":i?"Play motion":"Pause motion",children:i?(0,Y.jsx)(Eu,{}):(0,Y.jsx)(wu,{})}),(0,Y.jsx)("button",{className:"menu","aria-label":"Menu","aria-expanded":a,onClick:()=>n(!a),children:a?(0,Y.jsx)(Uu,{}):(0,Y.jsx)(Au,{})})]}),(0,Y.jsxs)("main",{children:[(0,Y.jsx)(AP,{step:t,stop:i}),wn?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(QA,{}),En.slice(1).map((o,l)=>(0,Y.jsx)(JA,{i:l+1},l))]}):r?(0,Y.jsx)(JA,{i:t},t):(0,Y.jsx)(QA,{})]}),(0,Y.jsxs)("footer",{children:[(0,Y.jsxs)("div",{className:"counter",children:[wn?"FIG. ":es?"STATION ":"STOP ",tT(t)," / 07"]}),(0,Y.jsx)("div",{className:"path",children:En.map((o,l)=>(0,Y.jsxs)("a",{href:Ys(l),"aria-label":o,"aria-current":t===l?"step":void 0,className:l<=t?"passed":"",children:[(0,Y.jsx)("span",{}),es&&(0,Y.jsx)("b",{children:o})]},o))}),(0,Y.jsxs)("a",{className:"next",href:Ys((t+1)%8),children:[En[(t+1)%8]," ",(0,Y.jsx)(zo,{})]})]})]})}(0,jA.createRoot)(document.getElementById("root")).render((0,Y.jsx)(EP,{}))});RP();})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
