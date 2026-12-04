(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();var Qd={exports:{}},Fl={};var cx;function yb(){if(cx)return Fl;cx=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,l){var u=null;if(l!==void 0&&(u=""+l),o.key!==void 0&&(u=""+o.key),"key"in o){l={};for(var f in o)f!=="key"&&(l[f]=o[f])}else l=o;return o=l.ref,{$$typeof:s,type:a,key:u,ref:o!==void 0?o:null,props:l}}return Fl.Fragment=t,Fl.jsx=n,Fl.jsxs=n,Fl}var ux;function Sb(){return ux||(ux=1,Qd.exports=yb()),Qd.exports}var Et=Sb(),Jd={exports:{}},Gl={},jd={exports:{}},$d={};var fx;function Mb(){return fx||(fx=1,(function(s){function t(z,H){var ot=z.length;z.push(H);t:for(;0<ot;){var et=ot-1>>>1,ft=z[et];if(0<o(ft,H))z[et]=H,z[ot]=ft,ot=et;else break t}}function n(z){return z.length===0?null:z[0]}function a(z){if(z.length===0)return null;var H=z[0],ot=z.pop();if(ot!==H){z[0]=ot;t:for(var et=0,ft=z.length,w=ft>>>1;et<w;){var X=2*(et+1)-1,Y=z[X],B=X+1,$=z[B];if(0>o(Y,ot))B<ft&&0>o($,Y)?(z[et]=$,z[B]=ot,et=B):(z[et]=Y,z[X]=ot,et=X);else if(B<ft&&0>o($,ot))z[et]=$,z[B]=ot,et=B;else break t}}return H}function o(z,H){var ot=z.sortIndex-H.sortIndex;return ot!==0?ot:z.id-H.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var d=[],p=[],g=1,v=null,_=3,x=!1,E=!1,T=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function N(z){for(var H=n(p);H!==null;){if(H.callback===null)a(p);else if(H.startTime<=z)a(p),H.sortIndex=H.expirationTime,t(d,H);else break;H=n(p)}}function P(z){if(T=!1,N(z),!E)if(n(d)!==null)E=!0,O||(O=!0,j());else{var H=n(p);H!==null&&at(P,H.startTime-z)}}var O=!1,b=-1,R=5,F=-1;function G(){return S?!0:!(s.unstable_now()-F<R)}function K(){if(S=!1,O){var z=s.unstable_now();F=z;var H=!0;try{t:{E=!1,T&&(T=!1,A(b),b=-1),x=!0;var ot=_;try{e:{for(N(z),v=n(d);v!==null&&!(v.expirationTime>z&&G());){var et=v.callback;if(typeof et=="function"){v.callback=null,_=v.priorityLevel;var ft=et(v.expirationTime<=z);if(z=s.unstable_now(),typeof ft=="function"){v.callback=ft,N(z),H=!0;break e}v===n(d)&&a(d),N(z)}else a(d);v=n(d)}if(v!==null)H=!0;else{var w=n(p);w!==null&&at(P,w.startTime-z),H=!1}}break t}finally{v=null,_=ot,x=!1}H=void 0}}finally{H?j():O=!1}}}var j;if(typeof U=="function")j=function(){U(K)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,k=it.port2;it.port1.onmessage=K,j=function(){k.postMessage(null)}}else j=function(){y(K,0)};function at(z,H){b=y(function(){z(s.unstable_now())},H)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_next=function(z){switch(_){case 1:case 2:case 3:var H=3;break;default:H=_}var ot=_;_=H;try{return z()}finally{_=ot}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(z,H){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var ot=_;_=z;try{return H()}finally{_=ot}},s.unstable_scheduleCallback=function(z,H,ot){var et=s.unstable_now();switch(typeof ot=="object"&&ot!==null?(ot=ot.delay,ot=typeof ot=="number"&&0<ot?et+ot:et):ot=et,z){case 1:var ft=-1;break;case 2:ft=250;break;case 5:ft=1073741823;break;case 4:ft=1e4;break;default:ft=5e3}return ft=ot+ft,z={id:g++,callback:H,priorityLevel:z,startTime:ot,expirationTime:ft,sortIndex:-1},ot>et?(z.sortIndex=ot,t(p,z),n(d)===null&&z===n(p)&&(T?(A(b),b=-1):T=!0,at(P,ot-et))):(z.sortIndex=ft,t(d,z),E||x||(E=!0,O||(O=!0,j()))),z},s.unstable_shouldYield=G,s.unstable_wrapCallback=function(z){var H=_;return function(){var ot=_;_=H;try{return z.apply(this,arguments)}finally{_=ot}}}})($d)),$d}var hx;function bb(){return hx||(hx=1,jd.exports=Mb()),jd.exports}var tp={exports:{}},ge={};var dx;function Eb(){if(dx)return ge;dx=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.iterator;function x(w){return w===null||typeof w!="object"?null:(w=_&&w[_]||w["@@iterator"],typeof w=="function"?w:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,S={};function y(w,X,Y){this.props=w,this.context=X,this.refs=S,this.updater=Y||E}y.prototype.isReactComponent={},y.prototype.setState=function(w,X){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,X,"setState")},y.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function A(){}A.prototype=y.prototype;function U(w,X,Y){this.props=w,this.context=X,this.refs=S,this.updater=Y||E}var N=U.prototype=new A;N.constructor=U,T(N,y.prototype),N.isPureReactComponent=!0;var P=Array.isArray;function O(){}var b={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function F(w,X,Y){var B=Y.ref;return{$$typeof:s,type:w,key:X,ref:B!==void 0?B:null,props:Y}}function G(w,X){return F(w.type,X,w.props)}function K(w){return typeof w=="object"&&w!==null&&w.$$typeof===s}function j(w){var X={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(Y){return X[Y]})}var it=/\/+/g;function k(w,X){return typeof w=="object"&&w!==null&&w.key!=null?j(""+w.key):X.toString(36)}function at(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(O,O):(w.status="pending",w.then(function(X){w.status==="pending"&&(w.status="fulfilled",w.value=X)},function(X){w.status==="pending"&&(w.status="rejected",w.reason=X)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function z(w,X,Y,B,$){var dt=typeof w;(dt==="undefined"||dt==="boolean")&&(w=null);var Mt=!1;if(w===null)Mt=!0;else switch(dt){case"bigint":case"string":case"number":Mt=!0;break;case"object":switch(w.$$typeof){case s:case t:Mt=!0;break;case g:return Mt=w._init,z(Mt(w._payload),X,Y,B,$)}}if(Mt)return $=$(w),Mt=B===""?"."+k(w,0):B,P($)?(Y="",Mt!=null&&(Y=Mt.replace(it,"$&/")+"/"),z($,X,Y,"",function(le){return le})):$!=null&&(K($)&&($=G($,Y+($.key==null||w&&w.key===$.key?"":(""+$.key).replace(it,"$&/")+"/")+Mt)),X.push($)),1;Mt=0;var St=B===""?".":B+":";if(P(w))for(var wt=0;wt<w.length;wt++)B=w[wt],dt=St+k(B,wt),Mt+=z(B,X,Y,dt,$);else if(wt=x(w),typeof wt=="function")for(w=wt.call(w),wt=0;!(B=w.next()).done;)B=B.value,dt=St+k(B,wt++),Mt+=z(B,X,Y,dt,$);else if(dt==="object"){if(typeof w.then=="function")return z(at(w),X,Y,B,$);throw X=String(w),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.")}return Mt}function H(w,X,Y){if(w==null)return w;var B=[],$=0;return z(w,B,"","",function(dt){return X.call(Y,dt,$++)}),B}function ot(w){if(w._status===-1){var X=w._result;X=X(),X.then(function(Y){(w._status===0||w._status===-1)&&(w._status=1,w._result=Y)},function(Y){(w._status===0||w._status===-1)&&(w._status=2,w._result=Y)}),w._status===-1&&(w._status=0,w._result=X)}if(w._status===1)return w._result.default;throw w._result}var et=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var X=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(X))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)},ft={map:H,forEach:function(w,X,Y){H(w,function(){X.apply(this,arguments)},Y)},count:function(w){var X=0;return H(w,function(){X++}),X},toArray:function(w){return H(w,function(X){return X})||[]},only:function(w){if(!K(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ge.Activity=v,ge.Children=ft,ge.Component=y,ge.Fragment=n,ge.Profiler=o,ge.PureComponent=U,ge.StrictMode=a,ge.Suspense=d,ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,ge.__COMPILER_RUNTIME={__proto__:null,c:function(w){return b.H.useMemoCache(w)}},ge.cache=function(w){return function(){return w.apply(null,arguments)}},ge.cacheSignal=function(){return null},ge.cloneElement=function(w,X,Y){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var B=T({},w.props),$=w.key;if(X!=null)for(dt in X.key!==void 0&&($=""+X.key),X)!R.call(X,dt)||dt==="key"||dt==="__self"||dt==="__source"||dt==="ref"&&X.ref===void 0||(B[dt]=X[dt]);var dt=arguments.length-2;if(dt===1)B.children=Y;else if(1<dt){for(var Mt=Array(dt),St=0;St<dt;St++)Mt[St]=arguments[St+2];B.children=Mt}return F(w.type,$,B)},ge.createContext=function(w){return w={$$typeof:u,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:l,_context:w},w},ge.createElement=function(w,X,Y){var B,$={},dt=null;if(X!=null)for(B in X.key!==void 0&&(dt=""+X.key),X)R.call(X,B)&&B!=="key"&&B!=="__self"&&B!=="__source"&&($[B]=X[B]);var Mt=arguments.length-2;if(Mt===1)$.children=Y;else if(1<Mt){for(var St=Array(Mt),wt=0;wt<Mt;wt++)St[wt]=arguments[wt+2];$.children=St}if(w&&w.defaultProps)for(B in Mt=w.defaultProps,Mt)$[B]===void 0&&($[B]=Mt[B]);return F(w,dt,$)},ge.createRef=function(){return{current:null}},ge.forwardRef=function(w){return{$$typeof:f,render:w}},ge.isValidElement=K,ge.lazy=function(w){return{$$typeof:g,_payload:{_status:-1,_result:w},_init:ot}},ge.memo=function(w,X){return{$$typeof:p,type:w,compare:X===void 0?null:X}},ge.startTransition=function(w){var X=b.T,Y={};b.T=Y;try{var B=w(),$=b.S;$!==null&&$(Y,B),typeof B=="object"&&B!==null&&typeof B.then=="function"&&B.then(O,et)}catch(dt){et(dt)}finally{X!==null&&Y.types!==null&&(X.types=Y.types),b.T=X}},ge.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},ge.use=function(w){return b.H.use(w)},ge.useActionState=function(w,X,Y){return b.H.useActionState(w,X,Y)},ge.useCallback=function(w,X){return b.H.useCallback(w,X)},ge.useContext=function(w){return b.H.useContext(w)},ge.useDebugValue=function(){},ge.useDeferredValue=function(w,X){return b.H.useDeferredValue(w,X)},ge.useEffect=function(w,X){return b.H.useEffect(w,X)},ge.useEffectEvent=function(w){return b.H.useEffectEvent(w)},ge.useId=function(){return b.H.useId()},ge.useImperativeHandle=function(w,X,Y){return b.H.useImperativeHandle(w,X,Y)},ge.useInsertionEffect=function(w,X){return b.H.useInsertionEffect(w,X)},ge.useLayoutEffect=function(w,X){return b.H.useLayoutEffect(w,X)},ge.useMemo=function(w,X){return b.H.useMemo(w,X)},ge.useOptimistic=function(w,X){return b.H.useOptimistic(w,X)},ge.useReducer=function(w,X,Y){return b.H.useReducer(w,X,Y)},ge.useRef=function(w){return b.H.useRef(w)},ge.useState=function(w){return b.H.useState(w)},ge.useSyncExternalStore=function(w,X,Y){return b.H.useSyncExternalStore(w,X,Y)},ge.useTransition=function(){return b.H.useTransition()},ge.version="19.2.6",ge}var px;function Km(){return px||(px=1,tp.exports=Eb()),tp.exports}var ep={exports:{}},ci={};var mx;function Tb(){if(mx)return ci;mx=1;var s=Km();function t(d){var p="https://react.dev/errors/"+d;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+d+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function l(d,p,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:d,containerInfo:p,implementation:g}}var u=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(d,p){if(d==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return ci.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,ci.createPortal=function(d,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return l(d,p,null,g)},ci.flushSync=function(d){var p=u.T,g=a.p;try{if(u.T=null,a.p=2,d)return d()}finally{u.T=p,a.p=g,a.d.f()}},ci.preconnect=function(d,p){typeof d=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(d,p))},ci.prefetchDNS=function(d){typeof d=="string"&&a.d.D(d)},ci.preinit=function(d,p){if(typeof d=="string"&&p&&typeof p.as=="string"){var g=p.as,v=f(g,p.crossOrigin),_=typeof p.integrity=="string"?p.integrity:void 0,x=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?a.d.S(d,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:v,integrity:_,fetchPriority:x}):g==="script"&&a.d.X(d,{crossOrigin:v,integrity:_,fetchPriority:x,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},ci.preinitModule=function(d,p){if(typeof d=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=f(p.as,p.crossOrigin);a.d.M(d,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(d)},ci.preload=function(d,p){if(typeof d=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,v=f(g,p.crossOrigin);a.d.L(d,g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},ci.preloadModule=function(d,p){if(typeof d=="string")if(p){var g=f(p.as,p.crossOrigin);a.d.m(d,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(d)},ci.requestFormReset=function(d){a.d.r(d)},ci.unstable_batchedUpdates=function(d,p){return d(p)},ci.useFormState=function(d,p,g){return u.H.useFormState(d,p,g)},ci.useFormStatus=function(){return u.H.useHostTransitionStatus()},ci.version="19.2.6",ci}var gx;function Ab(){if(gx)return ep.exports;gx=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),ep.exports=Tb(),ep.exports}var vx;function wb(){if(vx)return Gl;vx=1;var s=bb(),t=Km(),n=Ab();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){var i=e,r=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(r=i.return),e=i.return;while(e)}return i.tag===3?r:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function f(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function d(e){if(l(e)!==e)throw Error(a(188))}function p(e){var i=e.alternate;if(!i){if(i=l(e),i===null)throw Error(a(188));return i!==e?null:e}for(var r=e,c=i;;){var h=r.return;if(h===null)break;var m=h.alternate;if(m===null){if(c=h.return,c!==null){r=c;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===r)return d(h),e;if(m===c)return d(h),i;m=m.sibling}throw Error(a(188))}if(r.return!==c.return)r=h,c=m;else{for(var M=!1,L=h.child;L;){if(L===r){M=!0,r=h,c=m;break}if(L===c){M=!0,c=h,r=m;break}L=L.sibling}if(!M){for(L=m.child;L;){if(L===r){M=!0,r=m,c=h;break}if(L===c){M=!0,c=m,r=h;break}L=L.sibling}if(!M)throw Error(a(189))}}if(r.alternate!==c)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),A=Symbol.for("react.consumer"),U=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),b=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),G=Symbol.for("react.memo_cache_sentinel"),K=Symbol.iterator;function j(e){return e===null||typeof e!="object"?null:(e=K&&e[K]||e["@@iterator"],typeof e=="function"?e:null)}var it=Symbol.for("react.client.reference");function k(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===it?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case y:return"Profiler";case S:return"StrictMode";case P:return"Suspense";case O:return"SuspenseList";case F:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case U:return e.displayName||"Context";case A:return(e._context.displayName||"Context")+".Consumer";case N:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case b:return i=e.displayName||null,i!==null?i:k(e.type)||"Memo";case R:i=e._payload,e=e._init;try{return k(e(i))}catch{}}return null}var at=Array.isArray,z=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot={pending:!1,data:null,method:null,action:null},et=[],ft=-1;function w(e){return{current:e}}function X(e){0>ft||(e.current=et[ft],et[ft]=null,ft--)}function Y(e,i){ft++,et[ft]=e.current,e.current=i}var B=w(null),$=w(null),dt=w(null),Mt=w(null);function St(e,i){switch(Y(dt,i),Y($,e),Y(B,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?L_(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=L_(i),e=U_(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}X(B),Y(B,e)}function wt(){X(B),X($),X(dt)}function le(e){e.memoizedState!==null&&Y(Mt,e);var i=B.current,r=U_(i,e.type);i!==r&&(Y($,e),Y(B,r))}function Zt(e){$.current===e&&(X(B),X($)),Mt.current===e&&(X(Mt),Pl._currentValue=ot)}var _e,be;function se(e){if(_e===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);_e=i&&i[1]||"",be=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+_e+e+be}var Be=!1;function Rt(e,i){if(!e||Be)return"";Be=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var Tt=function(){throw Error()};if(Object.defineProperty(Tt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Tt,[])}catch(pt){var ut=pt}Reflect.construct(e,[],Tt)}else{try{Tt.call()}catch(pt){ut=pt}e.call(Tt.prototype)}}else{try{throw Error()}catch(pt){ut=pt}(Tt=e())&&typeof Tt.catch=="function"&&Tt.catch(function(){})}}catch(pt){if(pt&&ut&&typeof pt.stack=="string")return[pt.stack,ut.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var h=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");h&&h.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=c.DetermineComponentFrameRoot(),M=m[0],L=m[1];if(M&&L){var q=M.split(`
`),ct=L.split(`
`);for(h=c=0;c<q.length&&!q[c].includes("DetermineComponentFrameRoot");)c++;for(;h<ct.length&&!ct[h].includes("DetermineComponentFrameRoot");)h++;if(c===q.length||h===ct.length)for(c=q.length-1,h=ct.length-1;1<=c&&0<=h&&q[c]!==ct[h];)h--;for(;1<=c&&0<=h;c--,h--)if(q[c]!==ct[h]){if(c!==1||h!==1)do if(c--,h--,0>h||q[c]!==ct[h]){var yt=`
`+q[c].replace(" at new "," at ");return e.displayName&&yt.includes("<anonymous>")&&(yt=yt.replace("<anonymous>",e.displayName)),yt}while(1<=c&&0<=h);break}}}finally{Be=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?se(r):""}function jt(e,i){switch(e.tag){case 26:case 27:case 5:return se(e.type);case 16:return se("Lazy");case 13:return e.child!==i&&i!==null?se("Suspense Fallback"):se("Suspense");case 19:return se("SuspenseList");case 0:case 15:return Rt(e.type,!1);case 11:return Rt(e.type.render,!1);case 1:return Rt(e.type,!0);case 31:return se("Activity");default:return""}}function ie(e){try{var i="",r=null;do i+=jt(e,r),r=e,e=e.return;while(e);return i}catch(c){return`
Error generating stack: `+c.message+`
`+c.stack}}var Ze=Object.prototype.hasOwnProperty,ye=s.unstable_scheduleCallback,Re=s.unstable_cancelCallback,pn=s.unstable_shouldYield,gn=s.unstable_requestPaint,Q=s.unstable_now,qe=s.unstable_getCurrentPriorityLevel,Ve=s.unstable_ImmediatePriority,on=s.unstable_UserBlockingPriority,Bt=s.unstable_NormalPriority,En=s.unstable_LowPriority,re=s.unstable_IdlePriority,fe=s.log,I=s.unstable_setDisableYieldValue,C=null,nt=null;function At(e){if(typeof fe=="function"&&I(e),nt&&typeof nt.setStrictMode=="function")try{nt.setStrictMode(C,e)}catch{}}var gt=Math.clz32?Math.clz32:_t,Pt=Math.log,Ft=Math.LN2;function _t(e){return e>>>=0,e===0?32:31-(Pt(e)/Ft|0)|0}var xt=256,Ut=262144,W=4194304;function vt(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function mt(e,i,r){var c=e.pendingLanes;if(c===0)return 0;var h=0,m=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var L=c&134217727;return L!==0?(c=L&~m,c!==0?h=vt(c):(M&=L,M!==0?h=vt(M):r||(r=L&~e,r!==0&&(h=vt(r))))):(L=c&~m,L!==0?h=vt(L):M!==0?h=vt(M):r||(r=c&~e,r!==0&&(h=vt(r)))),h===0?0:i!==0&&i!==h&&(i&m)===0&&(m=h&-h,r=i&-i,m>=r||m===32&&(r&4194048)!==0)?i:h}function Lt(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Dt(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ot(){var e=W;return W<<=1,(W&62914560)===0&&(W=4194304),e}function te(e){for(var i=[],r=0;31>r;r++)i.push(e);return i}function de(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nt(e,i,r,c,h,m){var M=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var L=e.entanglements,q=e.expirationTimes,ct=e.hiddenUpdates;for(r=M&~r;0<r;){var yt=31-gt(r),Tt=1<<yt;L[yt]=0,q[yt]=-1;var ut=ct[yt];if(ut!==null)for(ct[yt]=null,yt=0;yt<ut.length;yt++){var pt=ut[yt];pt!==null&&(pt.lane&=-536870913)}r&=~Tt}c!==0&&ne(e,c,0),m!==0&&h===0&&e.tag!==0&&(e.suspendedLanes|=m&~(M&~i))}function ne(e,i,r){e.pendingLanes|=i,e.suspendedLanes&=~i;var c=31-gt(i);e.entangledLanes|=i,e.entanglements[c]=e.entanglements[c]|1073741824|r&261930}function me(e,i){var r=e.entangledLanes|=i;for(e=e.entanglements;r;){var c=31-gt(r),h=1<<c;h&i|e[c]&i&&(e[c]|=i),r&=~h}}function Vt(e,i){var r=i&-i;return r=(r&42)!==0?1:Fe(r),(r&(e.suspendedLanes|i))!==0?0:r}function Fe(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function xn(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function aa(){var e=H.p;return e!==0?e:(e=window.event,e===void 0?32:nx(e.type))}function Zo(e,i){var r=H.p;try{return H.p=e,i()}finally{H.p=r}}var ki=Math.random().toString(36).slice(2),Bn="__reactFiber$"+ki,ti="__reactProps$"+ki,Ca="__reactContainer$"+ki,sa="__reactEvents$"+ki,Qo="__reactListeners$"+ki,bc="__reactHandles$"+ki,Jo="__reactResources$"+ki,xa="__reactMarker$"+ki;function Cr(e){delete e[Bn],delete e[ti],delete e[sa],delete e[Qo],delete e[bc]}function Na(e){var i=e[Bn];if(i)return i;for(var r=e.parentNode;r;){if(i=r[Ca]||r[Bn]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(e=G_(e);e!==null;){if(r=e[Bn])return r;e=G_(e)}return i}e=r,r=e.parentNode}return null}function Xi(e){if(e=e[Bn]||e[Ca]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function Zs(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function Da(e){var i=e[Jo];return i||(i=e[Jo]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Tn(e){e[xa]=!0}var Ec=new Set,Tc={};function La(e,i){Ua(e,i),Ua(e+"Capture",i)}function Ua(e,i){for(Tc[e]=i,e=0;e<i.length;e++)Ec.add(i[e])}var D=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Z={},ht={};function st(e){return Ze.call(ht,e)?!0:Ze.call(Z,e)?!1:D.test(e)?ht[e]=!0:(Z[e]=!0,!1)}function rt(e,i,r){if(st(i))if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+r)}}function It(e,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+r)}}function Wt(e,i,r,c){if(c===null)e.removeAttribute(r);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(i,r,""+c)}}function Ct(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xt(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function $t(e,i,r){var c=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof c<"u"&&typeof c.get=="function"&&typeof c.set=="function"){var h=c.get,m=c.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return h.call(this)},set:function(M){r=""+M,m.call(this,M)}}),Object.defineProperty(e,i,{enumerable:c.enumerable}),{getValue:function(){return r},setValue:function(M){r=""+M},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function ue(e){if(!e._valueTracker){var i=Xt(e)?"checked":"value";e._valueTracker=$t(e,i,""+e[i])}}function Ee(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var r=i.getValue(),c="";return e&&(c=Xt(e)?e.checked?"true":"false":e.value),e=c,e!==r?(i.setValue(e),!0):!1}function Qt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var we=/[\n"\\]/g;function Ge(e){return e.replace(we,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Qe(e,i,r,c,h,m,M,L){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),i!=null?M==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+Ct(i)):e.value!==""+Ct(i)&&(e.value=""+Ct(i)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),i!=null?Nn(e,M,Ct(i)):r!=null?Nn(e,M,Ct(r)):c!=null&&e.removeAttribute("value"),h==null&&m!=null&&(e.defaultChecked=!!m),h!=null&&(e.checked=h&&typeof h!="function"&&typeof h!="symbol"),L!=null&&typeof L!="function"&&typeof L!="symbol"&&typeof L!="boolean"?e.name=""+Ct(L):e.removeAttribute("name")}function Je(e,i,r,c,h,m,M,L){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.type=m),i!=null||r!=null){if(!(m!=="submit"&&m!=="reset"||i!=null)){ue(e);return}r=r!=null?""+Ct(r):"",i=i!=null?""+Ct(i):r,L||i===e.value||(e.value=i),e.defaultValue=i}c=c??h,c=typeof c!="function"&&typeof c!="symbol"&&!!c,e.checked=L?e.checked:!!c,e.defaultChecked=!!c,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M),ue(e)}function Nn(e,i,r){i==="number"&&Qt(e.ownerDocument)===e||e.defaultValue===""+r||(e.defaultValue=""+r)}function Yt(e,i,r,c){if(e=e.options,i){i={};for(var h=0;h<r.length;h++)i["$"+r[h]]=!0;for(r=0;r<e.length;r++)h=i.hasOwnProperty("$"+e[r].value),e[r].selected!==h&&(e[r].selected=h),h&&c&&(e[r].defaultSelected=!0)}else{for(r=""+Ct(r),i=null,h=0;h<e.length;h++){if(e[h].value===r){e[h].selected=!0,c&&(e[h].defaultSelected=!0);return}i!==null||e[h].disabled||(i=e[h])}i!==null&&(i.selected=!0)}}function Yn(e,i,r){if(i!=null&&(i=""+Ct(i),i!==e.value&&(e.value=i),r==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=r!=null?""+Ct(r):""}function ze(e,i,r,c){if(i==null){if(c!=null){if(r!=null)throw Error(a(92));if(at(c)){if(1<c.length)throw Error(a(93));c=c[0]}r=c}r==null&&(r=""),i=r}r=Ct(i),e.defaultValue=r,c=e.textContent,c===r&&c!==""&&c!==null&&(e.value=c),ue(e)}function Si(e,i){if(i){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=i;return}}e.textContent=i}var Kn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qs(e,i,r){var c=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?c?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":c?e.setProperty(i,r):typeof r!="number"||r===0||Kn.has(i)?i==="float"?e.cssFloat=r:e[i]=(""+r).trim():e[i]=r+"px"}function ra(e,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,r!=null){for(var c in r)!r.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?e.setProperty(c,""):c==="float"?e.cssFloat="":e[c]="");for(var h in i)c=i[h],i.hasOwnProperty(h)&&r[h]!==c&&Qs(e,h,c)}else for(var m in i)i.hasOwnProperty(m)&&Qs(e,m,i[m])}function oa(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Oe=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Fn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function li(e){return Fn.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function He(){}var yn=null;function Ci(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Oa=null,Nr=null;function D0(e){var i=Xi(e);if(i&&(e=i.stateNode)){var r=e[ti]||null;t:switch(e=i.stateNode,i.type){case"input":if(Qe(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Ge(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var c=r[i];if(c!==e&&c.form===e.form){var h=c[ti]||null;if(!h)throw Error(a(90));Qe(c,h.value,h.defaultValue,h.defaultValue,h.checked,h.defaultChecked,h.type,h.name)}}for(i=0;i<r.length;i++)c=r[i],c.form===e.form&&Ee(c)}break t;case"textarea":Yn(e,r.value,r.defaultValue);break t;case"select":i=r.value,i!=null&&Yt(e,!!r.multiple,i,!1)}}}var Zf=!1;function L0(e,i,r){if(Zf)return e(i,r);Zf=!0;try{var c=e(i);return c}finally{if(Zf=!1,(Oa!==null||Nr!==null)&&(hu(),Oa&&(i=Oa,e=Nr,Nr=Oa=null,D0(i),e)))for(i=0;i<e.length;i++)D0(e[i])}}function jo(e,i){var r=e.stateNode;if(r===null)return null;var c=r[ti]||null;if(c===null)return null;r=c[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(e=e.type,c=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!c;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var Pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=!1;if(Pa)try{var $o={};Object.defineProperty($o,"passive",{get:function(){Qf=!0}}),window.addEventListener("test",$o,$o),window.removeEventListener("test",$o,$o)}catch{Qf=!1}var ds=null,Jf=null,Ac=null;function U0(){if(Ac)return Ac;var e,i=Jf,r=i.length,c,h="value"in ds?ds.value:ds.textContent,m=h.length;for(e=0;e<r&&i[e]===h[e];e++);var M=r-e;for(c=1;c<=M&&i[r-c]===h[m-c];c++);return Ac=h.slice(e,1<c?1-c:void 0)}function wc(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Rc(){return!0}function O0(){return!1}function Mi(e){function i(r,c,h,m,M){this._reactName=r,this._targetInst=h,this.type=c,this.nativeEvent=m,this.target=M,this.currentTarget=null;for(var L in e)e.hasOwnProperty(L)&&(r=e[L],this[L]=r?r(m):m[L]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Rc:O0,this.isPropagationStopped=O0,this}return v(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Rc)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Rc)},persist:function(){},isPersistent:Rc}),i}var Js={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cc=Mi(Js),tl=v({},Js,{view:0,detail:0}),_S=Mi(tl),jf,$f,el,Nc=v({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:eh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==el&&(el&&e.type==="mousemove"?(jf=e.screenX-el.screenX,$f=e.screenY-el.screenY):$f=jf=0,el=e),jf)},movementY:function(e){return"movementY"in e?e.movementY:$f}}),P0=Mi(Nc),xS=v({},Nc,{dataTransfer:0}),yS=Mi(xS),SS=v({},tl,{relatedTarget:0}),th=Mi(SS),MS=v({},Js,{animationName:0,elapsedTime:0,pseudoElement:0}),bS=Mi(MS),ES=v({},Js,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),TS=Mi(ES),AS=v({},Js,{data:0}),I0=Mi(AS),wS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},CS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function NS(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=CS[e])?!!i[e]:!1}function eh(){return NS}var DS=v({},tl,{key:function(e){if(e.key){var i=wS[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=wc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?RS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:eh,charCode:function(e){return e.type==="keypress"?wc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),LS=Mi(DS),US=v({},Nc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),z0=Mi(US),OS=v({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:eh}),PS=Mi(OS),IS=v({},Js,{propertyName:0,elapsedTime:0,pseudoElement:0}),zS=Mi(IS),BS=v({},Nc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),FS=Mi(BS),GS=v({},Js,{newState:0,oldState:0}),HS=Mi(GS),VS=[9,13,27,32],nh=Pa&&"CompositionEvent"in window,nl=null;Pa&&"documentMode"in document&&(nl=document.documentMode);var kS=Pa&&"TextEvent"in window&&!nl,B0=Pa&&(!nh||nl&&8<nl&&11>=nl),F0=" ",G0=!1;function H0(e,i){switch(e){case"keyup":return VS.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function V0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dr=!1;function XS(e,i){switch(e){case"compositionend":return V0(i);case"keypress":return i.which!==32?null:(G0=!0,F0);case"textInput":return e=i.data,e===F0&&G0?null:e;default:return null}}function WS(e,i){if(Dr)return e==="compositionend"||!nh&&H0(e,i)?(e=U0(),Ac=Jf=ds=null,Dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return B0&&i.locale!=="ko"?null:i.data;default:return null}}var qS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function k0(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!qS[e.type]:i==="textarea"}function X0(e,i,r,c){Oa?Nr?Nr.push(c):Nr=[c]:Oa=c,i=xu(i,"onChange"),0<i.length&&(r=new Cc("onChange","change",null,r,c),e.push({event:r,listeners:i}))}var il=null,al=null;function YS(e){A_(e,0)}function Dc(e){var i=Zs(e);if(Ee(i))return e}function W0(e,i){if(e==="change")return i}var q0=!1;if(Pa){var ih;if(Pa){var ah="oninput"in document;if(!ah){var Y0=document.createElement("div");Y0.setAttribute("oninput","return;"),ah=typeof Y0.oninput=="function"}ih=ah}else ih=!1;q0=ih&&(!document.documentMode||9<document.documentMode)}function K0(){il&&(il.detachEvent("onpropertychange",Z0),al=il=null)}function Z0(e){if(e.propertyName==="value"&&Dc(al)){var i=[];X0(i,al,e,Ci(e)),L0(YS,i)}}function KS(e,i,r){e==="focusin"?(K0(),il=i,al=r,il.attachEvent("onpropertychange",Z0)):e==="focusout"&&K0()}function ZS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Dc(al)}function QS(e,i){if(e==="click")return Dc(i)}function JS(e,i){if(e==="input"||e==="change")return Dc(i)}function jS(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Ni=typeof Object.is=="function"?Object.is:jS;function sl(e,i){if(Ni(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var r=Object.keys(e),c=Object.keys(i);if(r.length!==c.length)return!1;for(c=0;c<r.length;c++){var h=r[c];if(!Ze.call(i,h)||!Ni(e[h],i[h]))return!1}return!0}function Q0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function J0(e,i){var r=Q0(e);e=0;for(var c;r;){if(r.nodeType===3){if(c=e+r.textContent.length,e<=i&&c>=i)return{node:r,offset:i-e};e=c}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=Q0(r)}}function j0(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?j0(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function $0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=Qt(e.document);i instanceof e.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)e=i.contentWindow;else break;i=Qt(e.document)}return i}function sh(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var $S=Pa&&"documentMode"in document&&11>=document.documentMode,Lr=null,rh=null,rl=null,oh=!1;function tg(e,i,r){var c=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;oh||Lr==null||Lr!==Qt(c)||(c=Lr,"selectionStart"in c&&sh(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),rl&&sl(rl,c)||(rl=c,c=xu(rh,"onSelect"),0<c.length&&(i=new Cc("onSelect","select",null,i,r),e.push({event:i,listeners:c}),i.target=Lr)))}function js(e,i){var r={};return r[e.toLowerCase()]=i.toLowerCase(),r["Webkit"+e]="webkit"+i,r["Moz"+e]="moz"+i,r}var Ur={animationend:js("Animation","AnimationEnd"),animationiteration:js("Animation","AnimationIteration"),animationstart:js("Animation","AnimationStart"),transitionrun:js("Transition","TransitionRun"),transitionstart:js("Transition","TransitionStart"),transitioncancel:js("Transition","TransitionCancel"),transitionend:js("Transition","TransitionEnd")},lh={},eg={};Pa&&(eg=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function $s(e){if(lh[e])return lh[e];if(!Ur[e])return e;var i=Ur[e],r;for(r in i)if(i.hasOwnProperty(r)&&r in eg)return lh[e]=i[r];return e}var ng=$s("animationend"),ig=$s("animationiteration"),ag=$s("animationstart"),tM=$s("transitionrun"),eM=$s("transitionstart"),nM=$s("transitioncancel"),sg=$s("transitionend"),rg=new Map,ch="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ch.push("scrollEnd");function la(e,i){rg.set(e,i),La(i,[e])}var Lc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Wi=[],Or=0,uh=0;function Uc(){for(var e=Or,i=uh=Or=0;i<e;){var r=Wi[i];Wi[i++]=null;var c=Wi[i];Wi[i++]=null;var h=Wi[i];Wi[i++]=null;var m=Wi[i];if(Wi[i++]=null,c!==null&&h!==null){var M=c.pending;M===null?h.next=h:(h.next=M.next,M.next=h),c.pending=h}m!==0&&og(r,h,m)}}function Oc(e,i,r,c){Wi[Or++]=e,Wi[Or++]=i,Wi[Or++]=r,Wi[Or++]=c,uh|=c,e.lanes|=c,e=e.alternate,e!==null&&(e.lanes|=c)}function fh(e,i,r,c){return Oc(e,i,r,c),Pc(e)}function tr(e,i){return Oc(e,null,null,i),Pc(e)}function og(e,i,r){e.lanes|=r;var c=e.alternate;c!==null&&(c.lanes|=r);for(var h=!1,m=e.return;m!==null;)m.childLanes|=r,c=m.alternate,c!==null&&(c.childLanes|=r),m.tag===22&&(e=m.stateNode,e===null||e._visibility&1||(h=!0)),e=m,m=m.return;return e.tag===3?(m=e.stateNode,h&&i!==null&&(h=31-gt(r),e=m.hiddenUpdates,c=e[h],c===null?e[h]=[i]:c.push(i),i.lane=r|536870912),m):null}function Pc(e){if(50<Rl)throw Rl=0,yd=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var Pr={};function iM(e,i,r,c){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Di(e,i,r,c){return new iM(e,i,r,c)}function hh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ia(e,i){var r=e.alternate;return r===null?(r=Di(e.tag,i,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=i,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,i=e.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function lg(e,i){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,i=r.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Ic(e,i,r,c,h,m){var M=0;if(c=e,typeof e=="function")hh(e)&&(M=1);else if(typeof e=="string")M=lb(e,r,B.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case F:return e=Di(31,r,i,h),e.elementType=F,e.lanes=m,e;case T:return er(r.children,h,m,i);case S:M=8,h|=24;break;case y:return e=Di(12,r,i,h|2),e.elementType=y,e.lanes=m,e;case P:return e=Di(13,r,i,h),e.elementType=P,e.lanes=m,e;case O:return e=Di(19,r,i,h),e.elementType=O,e.lanes=m,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case U:M=10;break t;case A:M=9;break t;case N:M=11;break t;case b:M=14;break t;case R:M=16,c=null;break t}M=29,r=Error(a(130,e===null?"null":typeof e,"")),c=null}return i=Di(M,r,i,h),i.elementType=e,i.type=c,i.lanes=m,i}function er(e,i,r,c){return e=Di(7,e,c,i),e.lanes=r,e}function dh(e,i,r){return e=Di(6,e,null,i),e.lanes=r,e}function cg(e){var i=Di(18,null,null,0);return i.stateNode=e,i}function ph(e,i,r){return i=Di(4,e.children!==null?e.children:[],e.key,i),i.lanes=r,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var ug=new WeakMap;function qi(e,i){if(typeof e=="object"&&e!==null){var r=ug.get(e);return r!==void 0?r:(i={value:e,source:i,stack:ie(i)},ug.set(e,i),i)}return{value:e,source:i,stack:ie(i)}}var Ir=[],zr=0,zc=null,ol=0,Yi=[],Ki=0,ps=null,ya=1,Sa="";function za(e,i){Ir[zr++]=ol,Ir[zr++]=zc,zc=e,ol=i}function fg(e,i,r){Yi[Ki++]=ya,Yi[Ki++]=Sa,Yi[Ki++]=ps,ps=e;var c=ya;e=Sa;var h=32-gt(c)-1;c&=~(1<<h),r+=1;var m=32-gt(i)+h;if(30<m){var M=h-h%5;m=(c&(1<<M)-1).toString(32),c>>=M,h-=M,ya=1<<32-gt(i)+h|r<<h|c,Sa=m+e}else ya=1<<m|r<<h|c,Sa=e}function mh(e){e.return!==null&&(za(e,1),fg(e,1,0))}function gh(e){for(;e===zc;)zc=Ir[--zr],Ir[zr]=null,ol=Ir[--zr],Ir[zr]=null;for(;e===ps;)ps=Yi[--Ki],Yi[Ki]=null,Sa=Yi[--Ki],Yi[Ki]=null,ya=Yi[--Ki],Yi[Ki]=null}function hg(e,i){Yi[Ki++]=ya,Yi[Ki++]=Sa,Yi[Ki++]=ps,ya=i.id,Sa=i.overflow,ps=e}var ei=null,un=null,Pe=!1,ms=null,Zi=!1,vh=Error(a(519));function gs(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ll(qi(i,e)),vh}function dg(e){var i=e.stateNode,r=e.type,c=e.memoizedProps;switch(i[Bn]=e,i[ti]=c,r){case"dialog":Ne("cancel",i),Ne("close",i);break;case"iframe":case"object":case"embed":Ne("load",i);break;case"video":case"audio":for(r=0;r<Nl.length;r++)Ne(Nl[r],i);break;case"source":Ne("error",i);break;case"img":case"image":case"link":Ne("error",i),Ne("load",i);break;case"details":Ne("toggle",i);break;case"input":Ne("invalid",i),Je(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0);break;case"select":Ne("invalid",i);break;case"textarea":Ne("invalid",i),ze(i,c.value,c.defaultValue,c.children)}r=c.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||c.suppressHydrationWarning===!0||N_(i.textContent,r)?(c.popover!=null&&(Ne("beforetoggle",i),Ne("toggle",i)),c.onScroll!=null&&Ne("scroll",i),c.onScrollEnd!=null&&Ne("scrollend",i),c.onClick!=null&&(i.onclick=He),i=!0):i=!1,i||gs(e,!0)}function pg(e){for(ei=e.return;ei;)switch(ei.tag){case 5:case 31:case 13:Zi=!1;return;case 27:case 3:Zi=!0;return;default:ei=ei.return}}function Br(e){if(e!==ei)return!1;if(!Pe)return pg(e),Pe=!0,!1;var i=e.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||Pd(e.type,e.memoizedProps)),r=!r),r&&un&&gs(e),pg(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));un=F_(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));un=F_(e)}else i===27?(i=un,Ns(e.type)?(e=Gd,Gd=null,un=e):un=i):un=ei?Ji(e.stateNode.nextSibling):null;return!0}function nr(){un=ei=null,Pe=!1}function _h(){var e=ms;return e!==null&&(Ai===null?Ai=e:Ai.push.apply(Ai,e),ms=null),e}function ll(e){ms===null?ms=[e]:ms.push(e)}var xh=w(null),ir=null,Ba=null;function vs(e,i,r){Y(xh,i._currentValue),i._currentValue=r}function Fa(e){e._currentValue=xh.current,X(xh)}function yh(e,i,r){for(;e!==null;){var c=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),e===r)break;e=e.return}}function Sh(e,i,r,c){var h=e.child;for(h!==null&&(h.return=e);h!==null;){var m=h.dependencies;if(m!==null){var M=h.child;m=m.firstContext;t:for(;m!==null;){var L=m;m=h;for(var q=0;q<i.length;q++)if(L.context===i[q]){m.lanes|=r,L=m.alternate,L!==null&&(L.lanes|=r),yh(m.return,r,e),c||(M=null);break t}m=L.next}}else if(h.tag===18){if(M=h.return,M===null)throw Error(a(341));M.lanes|=r,m=M.alternate,m!==null&&(m.lanes|=r),yh(M,r,e),M=null}else M=h.child;if(M!==null)M.return=h;else for(M=h;M!==null;){if(M===e){M=null;break}if(h=M.sibling,h!==null){h.return=M.return,M=h;break}M=M.return}h=M}}function Fr(e,i,r,c){e=null;for(var h=i,m=!1;h!==null;){if(!m){if((h.flags&524288)!==0)m=!0;else if((h.flags&262144)!==0)break}if(h.tag===10){var M=h.alternate;if(M===null)throw Error(a(387));if(M=M.memoizedProps,M!==null){var L=h.type;Ni(h.pendingProps.value,M.value)||(e!==null?e.push(L):e=[L])}}else if(h===Mt.current){if(M=h.alternate,M===null)throw Error(a(387));M.memoizedState.memoizedState!==h.memoizedState.memoizedState&&(e!==null?e.push(Pl):e=[Pl])}h=h.return}e!==null&&Sh(i,e,r,c),i.flags|=262144}function Bc(e){for(e=e.firstContext;e!==null;){if(!Ni(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ar(e){ir=e,Ba=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ni(e){return mg(ir,e)}function Fc(e,i){return ir===null&&ar(e),mg(e,i)}function mg(e,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},Ba===null){if(e===null)throw Error(a(308));Ba=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else Ba=Ba.next=i;return r}var aM=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(r,c){e.push(c)}};this.abort=function(){i.aborted=!0,e.forEach(function(r){return r()})}},sM=s.unstable_scheduleCallback,rM=s.unstable_NormalPriority,Dn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mh(){return{controller:new aM,data:new Map,refCount:0}}function cl(e){e.refCount--,e.refCount===0&&sM(rM,function(){e.controller.abort()})}var ul=null,bh=0,Gr=0,Hr=null;function oM(e,i){if(ul===null){var r=ul=[];bh=0,Gr=Ad(),Hr={status:"pending",value:void 0,then:function(c){r.push(c)}}}return bh++,i.then(gg,gg),i}function gg(){if(--bh===0&&ul!==null){Hr!==null&&(Hr.status="fulfilled");var e=ul;ul=null,Gr=0,Hr=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function lM(e,i){var r=[],c={status:"pending",value:null,reason:null,then:function(h){r.push(h)}};return e.then(function(){c.status="fulfilled",c.value=i;for(var h=0;h<r.length;h++)(0,r[h])(i)},function(h){for(c.status="rejected",c.reason=h,h=0;h<r.length;h++)(0,r[h])(void 0)}),c}var vg=z.S;z.S=function(e,i){t_=Q(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&oM(e,i),vg!==null&&vg(e,i)};var sr=w(null);function Eh(){var e=sr.current;return e!==null?e:ln.pooledCache}function Gc(e,i){i===null?Y(sr,sr.current):Y(sr,i.pool)}function _g(){var e=Eh();return e===null?null:{parent:Dn._currentValue,pool:e}}var Vr=Error(a(460)),Th=Error(a(474)),Hc=Error(a(542)),Vc={then:function(){}};function xg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function yg(e,i,r){switch(r=e[r],r===void 0?e.push(i):r!==i&&(i.then(He,He),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Mg(e),e;default:if(typeof i.status=="string")i.then(He,He);else{if(e=ln,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(c){if(i.status==="pending"){var h=i;h.status="fulfilled",h.value=c}},function(c){if(i.status==="pending"){var h=i;h.status="rejected",h.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Mg(e),e}throw or=i,Vr}}function rr(e){try{var i=e._init;return i(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(or=r,Vr):r}}var or=null;function Sg(){if(or===null)throw Error(a(459));var e=or;return or=null,e}function Mg(e){if(e===Vr||e===Hc)throw Error(a(483))}var kr=null,fl=0;function kc(e){var i=fl;return fl+=1,kr===null&&(kr=[]),yg(kr,e,i)}function hl(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Xc(e,i){throw i.$$typeof===_?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function bg(e){function i(tt,J){if(e){var lt=tt.deletions;lt===null?(tt.deletions=[J],tt.flags|=16):lt.push(J)}}function r(tt,J){if(!e)return null;for(;J!==null;)i(tt,J),J=J.sibling;return null}function c(tt){for(var J=new Map;tt!==null;)tt.key!==null?J.set(tt.key,tt):J.set(tt.index,tt),tt=tt.sibling;return J}function h(tt,J){return tt=Ia(tt,J),tt.index=0,tt.sibling=null,tt}function m(tt,J,lt){return tt.index=lt,e?(lt=tt.alternate,lt!==null?(lt=lt.index,lt<J?(tt.flags|=67108866,J):lt):(tt.flags|=67108866,J)):(tt.flags|=1048576,J)}function M(tt){return e&&tt.alternate===null&&(tt.flags|=67108866),tt}function L(tt,J,lt,bt){return J===null||J.tag!==6?(J=dh(lt,tt.mode,bt),J.return=tt,J):(J=h(J,lt),J.return=tt,J)}function q(tt,J,lt,bt){var ae=lt.type;return ae===T?yt(tt,J,lt.props.children,bt,lt.key):J!==null&&(J.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===R&&rr(ae)===J.type)?(J=h(J,lt.props),hl(J,lt),J.return=tt,J):(J=Ic(lt.type,lt.key,lt.props,null,tt.mode,bt),hl(J,lt),J.return=tt,J)}function ct(tt,J,lt,bt){return J===null||J.tag!==4||J.stateNode.containerInfo!==lt.containerInfo||J.stateNode.implementation!==lt.implementation?(J=ph(lt,tt.mode,bt),J.return=tt,J):(J=h(J,lt.children||[]),J.return=tt,J)}function yt(tt,J,lt,bt,ae){return J===null||J.tag!==7?(J=er(lt,tt.mode,bt,ae),J.return=tt,J):(J=h(J,lt),J.return=tt,J)}function Tt(tt,J,lt){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return J=dh(""+J,tt.mode,lt),J.return=tt,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case x:return lt=Ic(J.type,J.key,J.props,null,tt.mode,lt),hl(lt,J),lt.return=tt,lt;case E:return J=ph(J,tt.mode,lt),J.return=tt,J;case R:return J=rr(J),Tt(tt,J,lt)}if(at(J)||j(J))return J=er(J,tt.mode,lt,null),J.return=tt,J;if(typeof J.then=="function")return Tt(tt,kc(J),lt);if(J.$$typeof===U)return Tt(tt,Fc(tt,J),lt);Xc(tt,J)}return null}function ut(tt,J,lt,bt){var ae=J!==null?J.key:null;if(typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint")return ae!==null?null:L(tt,J,""+lt,bt);if(typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case x:return lt.key===ae?q(tt,J,lt,bt):null;case E:return lt.key===ae?ct(tt,J,lt,bt):null;case R:return lt=rr(lt),ut(tt,J,lt,bt)}if(at(lt)||j(lt))return ae!==null?null:yt(tt,J,lt,bt,null);if(typeof lt.then=="function")return ut(tt,J,kc(lt),bt);if(lt.$$typeof===U)return ut(tt,J,Fc(tt,lt),bt);Xc(tt,lt)}return null}function pt(tt,J,lt,bt,ae){if(typeof bt=="string"&&bt!==""||typeof bt=="number"||typeof bt=="bigint")return tt=tt.get(lt)||null,L(J,tt,""+bt,ae);if(typeof bt=="object"&&bt!==null){switch(bt.$$typeof){case x:return tt=tt.get(bt.key===null?lt:bt.key)||null,q(J,tt,bt,ae);case E:return tt=tt.get(bt.key===null?lt:bt.key)||null,ct(J,tt,bt,ae);case R:return bt=rr(bt),pt(tt,J,lt,bt,ae)}if(at(bt)||j(bt))return tt=tt.get(lt)||null,yt(J,tt,bt,ae,null);if(typeof bt.then=="function")return pt(tt,J,lt,kc(bt),ae);if(bt.$$typeof===U)return pt(tt,J,lt,Fc(J,bt),ae);Xc(J,bt)}return null}function Jt(tt,J,lt,bt){for(var ae=null,ke=null,ee=J,xe=J=0,Le=null;ee!==null&&xe<lt.length;xe++){ee.index>xe?(Le=ee,ee=null):Le=ee.sibling;var Xe=ut(tt,ee,lt[xe],bt);if(Xe===null){ee===null&&(ee=Le);break}e&&ee&&Xe.alternate===null&&i(tt,ee),J=m(Xe,J,xe),ke===null?ae=Xe:ke.sibling=Xe,ke=Xe,ee=Le}if(xe===lt.length)return r(tt,ee),Pe&&za(tt,xe),ae;if(ee===null){for(;xe<lt.length;xe++)ee=Tt(tt,lt[xe],bt),ee!==null&&(J=m(ee,J,xe),ke===null?ae=ee:ke.sibling=ee,ke=ee);return Pe&&za(tt,xe),ae}for(ee=c(ee);xe<lt.length;xe++)Le=pt(ee,tt,xe,lt[xe],bt),Le!==null&&(e&&Le.alternate!==null&&ee.delete(Le.key===null?xe:Le.key),J=m(Le,J,xe),ke===null?ae=Le:ke.sibling=Le,ke=Le);return e&&ee.forEach(function(Ps){return i(tt,Ps)}),Pe&&za(tt,xe),ae}function ce(tt,J,lt,bt){if(lt==null)throw Error(a(151));for(var ae=null,ke=null,ee=J,xe=J=0,Le=null,Xe=lt.next();ee!==null&&!Xe.done;xe++,Xe=lt.next()){ee.index>xe?(Le=ee,ee=null):Le=ee.sibling;var Ps=ut(tt,ee,Xe.value,bt);if(Ps===null){ee===null&&(ee=Le);break}e&&ee&&Ps.alternate===null&&i(tt,ee),J=m(Ps,J,xe),ke===null?ae=Ps:ke.sibling=Ps,ke=Ps,ee=Le}if(Xe.done)return r(tt,ee),Pe&&za(tt,xe),ae;if(ee===null){for(;!Xe.done;xe++,Xe=lt.next())Xe=Tt(tt,Xe.value,bt),Xe!==null&&(J=m(Xe,J,xe),ke===null?ae=Xe:ke.sibling=Xe,ke=Xe);return Pe&&za(tt,xe),ae}for(ee=c(ee);!Xe.done;xe++,Xe=lt.next())Xe=pt(ee,tt,xe,Xe.value,bt),Xe!==null&&(e&&Xe.alternate!==null&&ee.delete(Xe.key===null?xe:Xe.key),J=m(Xe,J,xe),ke===null?ae=Xe:ke.sibling=Xe,ke=Xe);return e&&ee.forEach(function(xb){return i(tt,xb)}),Pe&&za(tt,xe),ae}function sn(tt,J,lt,bt){if(typeof lt=="object"&&lt!==null&&lt.type===T&&lt.key===null&&(lt=lt.props.children),typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case x:t:{for(var ae=lt.key;J!==null;){if(J.key===ae){if(ae=lt.type,ae===T){if(J.tag===7){r(tt,J.sibling),bt=h(J,lt.props.children),bt.return=tt,tt=bt;break t}}else if(J.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===R&&rr(ae)===J.type){r(tt,J.sibling),bt=h(J,lt.props),hl(bt,lt),bt.return=tt,tt=bt;break t}r(tt,J);break}else i(tt,J);J=J.sibling}lt.type===T?(bt=er(lt.props.children,tt.mode,bt,lt.key),bt.return=tt,tt=bt):(bt=Ic(lt.type,lt.key,lt.props,null,tt.mode,bt),hl(bt,lt),bt.return=tt,tt=bt)}return M(tt);case E:t:{for(ae=lt.key;J!==null;){if(J.key===ae)if(J.tag===4&&J.stateNode.containerInfo===lt.containerInfo&&J.stateNode.implementation===lt.implementation){r(tt,J.sibling),bt=h(J,lt.children||[]),bt.return=tt,tt=bt;break t}else{r(tt,J);break}else i(tt,J);J=J.sibling}bt=ph(lt,tt.mode,bt),bt.return=tt,tt=bt}return M(tt);case R:return lt=rr(lt),sn(tt,J,lt,bt)}if(at(lt))return Jt(tt,J,lt,bt);if(j(lt)){if(ae=j(lt),typeof ae!="function")throw Error(a(150));return lt=ae.call(lt),ce(tt,J,lt,bt)}if(typeof lt.then=="function")return sn(tt,J,kc(lt),bt);if(lt.$$typeof===U)return sn(tt,J,Fc(tt,lt),bt);Xc(tt,lt)}return typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint"?(lt=""+lt,J!==null&&J.tag===6?(r(tt,J.sibling),bt=h(J,lt),bt.return=tt,tt=bt):(r(tt,J),bt=dh(lt,tt.mode,bt),bt.return=tt,tt=bt),M(tt)):r(tt,J)}return function(tt,J,lt,bt){try{fl=0;var ae=sn(tt,J,lt,bt);return kr=null,ae}catch(ee){if(ee===Vr||ee===Hc)throw ee;var ke=Di(29,ee,null,tt.mode);return ke.lanes=bt,ke.return=tt,ke}}}var lr=bg(!0),Eg=bg(!1),_s=!1;function Ah(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wh(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function xs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ys(e,i,r){var c=e.updateQueue;if(c===null)return null;if(c=c.shared,(Ye&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,i=Pc(e),og(e,null,r),i}return Oc(e,c,i,r),Pc(e)}function dl(e,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var c=i.lanes;c&=e.pendingLanes,r|=c,i.lanes=r,me(e,r)}}function Rh(e,i){var r=e.updateQueue,c=e.alternate;if(c!==null&&(c=c.updateQueue,r===c)){var h=null,m=null;if(r=r.firstBaseUpdate,r!==null){do{var M={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};m===null?h=m=M:m=m.next=M,r=r.next}while(r!==null);m===null?h=m=i:m=m.next=i}else h=m=i;r={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:c.shared,callbacks:c.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=i:e.next=i,r.lastBaseUpdate=i}var Ch=!1;function pl(){if(Ch){var e=Hr;if(e!==null)throw e}}function ml(e,i,r,c){Ch=!1;var h=e.updateQueue;_s=!1;var m=h.firstBaseUpdate,M=h.lastBaseUpdate,L=h.shared.pending;if(L!==null){h.shared.pending=null;var q=L,ct=q.next;q.next=null,M===null?m=ct:M.next=ct,M=q;var yt=e.alternate;yt!==null&&(yt=yt.updateQueue,L=yt.lastBaseUpdate,L!==M&&(L===null?yt.firstBaseUpdate=ct:L.next=ct,yt.lastBaseUpdate=q))}if(m!==null){var Tt=h.baseState;M=0,yt=ct=q=null,L=m;do{var ut=L.lane&-536870913,pt=ut!==L.lane;if(pt?(De&ut)===ut:(c&ut)===ut){ut!==0&&ut===Gr&&(Ch=!0),yt!==null&&(yt=yt.next={lane:0,tag:L.tag,payload:L.payload,callback:null,next:null});t:{var Jt=e,ce=L;ut=i;var sn=r;switch(ce.tag){case 1:if(Jt=ce.payload,typeof Jt=="function"){Tt=Jt.call(sn,Tt,ut);break t}Tt=Jt;break t;case 3:Jt.flags=Jt.flags&-65537|128;case 0:if(Jt=ce.payload,ut=typeof Jt=="function"?Jt.call(sn,Tt,ut):Jt,ut==null)break t;Tt=v({},Tt,ut);break t;case 2:_s=!0}}ut=L.callback,ut!==null&&(e.flags|=64,pt&&(e.flags|=8192),pt=h.callbacks,pt===null?h.callbacks=[ut]:pt.push(ut))}else pt={lane:ut,tag:L.tag,payload:L.payload,callback:L.callback,next:null},yt===null?(ct=yt=pt,q=Tt):yt=yt.next=pt,M|=ut;if(L=L.next,L===null){if(L=h.shared.pending,L===null)break;pt=L,L=pt.next,pt.next=null,h.lastBaseUpdate=pt,h.shared.pending=null}}while(!0);yt===null&&(q=Tt),h.baseState=q,h.firstBaseUpdate=ct,h.lastBaseUpdate=yt,m===null&&(h.shared.lanes=0),Ts|=M,e.lanes=M,e.memoizedState=Tt}}function Tg(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function Ag(e,i){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)Tg(r[e],i)}var Xr=w(null),Wc=w(0);function wg(e,i){e=Ka,Y(Wc,e),Y(Xr,i),Ka=e|i.baseLanes}function Nh(){Y(Wc,Ka),Y(Xr,Xr.current)}function Dh(){Ka=Wc.current,X(Xr),X(Wc)}var Li=w(null),Qi=null;function Ss(e){var i=e.alternate;Y(An,An.current&1),Y(Li,e),Qi===null&&(i===null||Xr.current!==null||i.memoizedState!==null)&&(Qi=e)}function Lh(e){Y(An,An.current),Y(Li,e),Qi===null&&(Qi=e)}function Rg(e){e.tag===22?(Y(An,An.current),Y(Li,e),Qi===null&&(Qi=e)):Ms()}function Ms(){Y(An,An.current),Y(Li,Li.current)}function Ui(e){X(Li),Qi===e&&(Qi=null),X(An)}var An=w(0);function qc(e){for(var i=e;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Bd(r)||Fd(r)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ga=0,ve=null,nn=null,Ln=null,Yc=!1,Wr=!1,cr=!1,Kc=0,gl=0,qr=null,cM=0;function Sn(){throw Error(a(321))}function Uh(e,i){if(i===null)return!1;for(var r=0;r<i.length&&r<e.length;r++)if(!Ni(e[r],i[r]))return!1;return!0}function Oh(e,i,r,c,h,m){return Ga=m,ve=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,z.H=e===null||e.memoizedState===null?fv:Zh,cr=!1,m=r(c,h),cr=!1,Wr&&(m=Ng(i,r,c,h)),Cg(e),m}function Cg(e){z.H=xl;var i=nn!==null&&nn.next!==null;if(Ga=0,Ln=nn=ve=null,Yc=!1,gl=0,qr=null,i)throw Error(a(300));e===null||Un||(e=e.dependencies,e!==null&&Bc(e)&&(Un=!0))}function Ng(e,i,r,c){ve=e;var h=0;do{if(Wr&&(qr=null),gl=0,Wr=!1,25<=h)throw Error(a(301));if(h+=1,Ln=nn=null,e.updateQueue!=null){var m=e.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}z.H=hv,m=i(r,c)}while(Wr);return m}function uM(){var e=z.H,i=e.useState()[0];return i=typeof i.then=="function"?vl(i):i,e=e.useState()[0],(nn!==null?nn.memoizedState:null)!==e&&(ve.flags|=1024),i}function Ph(){var e=Kc!==0;return Kc=0,e}function Ih(e,i,r){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~r}function zh(e){if(Yc){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}Yc=!1}Ga=0,Ln=nn=ve=null,Wr=!1,gl=Kc=0,qr=null}function pi(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ln===null?ve.memoizedState=Ln=e:Ln=Ln.next=e,Ln}function wn(){if(nn===null){var e=ve.alternate;e=e!==null?e.memoizedState:null}else e=nn.next;var i=Ln===null?ve.memoizedState:Ln.next;if(i!==null)Ln=i,nn=e;else{if(e===null)throw ve.alternate===null?Error(a(467)):Error(a(310));nn=e,e={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},Ln===null?ve.memoizedState=Ln=e:Ln=Ln.next=e}return Ln}function Zc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vl(e){var i=gl;return gl+=1,qr===null&&(qr=[]),e=yg(qr,e,i),i=ve,(Ln===null?i.memoizedState:Ln.next)===null&&(i=i.alternate,z.H=i===null||i.memoizedState===null?fv:Zh),e}function Qc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return vl(e);if(e.$$typeof===U)return ni(e)}throw Error(a(438,String(e)))}function Bh(e){var i=null,r=ve.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var c=ve.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(h){return h.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=Zc(),ve.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(e),c=0;c<e;c++)r[c]=G;return i.index++,r}function Ha(e,i){return typeof i=="function"?i(e):i}function Jc(e){var i=wn();return Fh(i,nn,e)}function Fh(e,i,r){var c=e.queue;if(c===null)throw Error(a(311));c.lastRenderedReducer=r;var h=e.baseQueue,m=c.pending;if(m!==null){if(h!==null){var M=h.next;h.next=m.next,m.next=M}i.baseQueue=h=m,c.pending=null}if(m=e.baseState,h===null)e.memoizedState=m;else{i=h.next;var L=M=null,q=null,ct=i,yt=!1;do{var Tt=ct.lane&-536870913;if(Tt!==ct.lane?(De&Tt)===Tt:(Ga&Tt)===Tt){var ut=ct.revertLane;if(ut===0)q!==null&&(q=q.next={lane:0,revertLane:0,gesture:null,action:ct.action,hasEagerState:ct.hasEagerState,eagerState:ct.eagerState,next:null}),Tt===Gr&&(yt=!0);else if((Ga&ut)===ut){ct=ct.next,ut===Gr&&(yt=!0);continue}else Tt={lane:0,revertLane:ct.revertLane,gesture:null,action:ct.action,hasEagerState:ct.hasEagerState,eagerState:ct.eagerState,next:null},q===null?(L=q=Tt,M=m):q=q.next=Tt,ve.lanes|=ut,Ts|=ut;Tt=ct.action,cr&&r(m,Tt),m=ct.hasEagerState?ct.eagerState:r(m,Tt)}else ut={lane:Tt,revertLane:ct.revertLane,gesture:ct.gesture,action:ct.action,hasEagerState:ct.hasEagerState,eagerState:ct.eagerState,next:null},q===null?(L=q=ut,M=m):q=q.next=ut,ve.lanes|=Tt,Ts|=Tt;ct=ct.next}while(ct!==null&&ct!==i);if(q===null?M=m:q.next=L,!Ni(m,e.memoizedState)&&(Un=!0,yt&&(r=Hr,r!==null)))throw r;e.memoizedState=m,e.baseState=M,e.baseQueue=q,c.lastRenderedState=m}return h===null&&(c.lanes=0),[e.memoizedState,c.dispatch]}function Gh(e){var i=wn(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var c=r.dispatch,h=r.pending,m=i.memoizedState;if(h!==null){r.pending=null;var M=h=h.next;do m=e(m,M.action),M=M.next;while(M!==h);Ni(m,i.memoizedState)||(Un=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),r.lastRenderedState=m}return[m,c]}function Dg(e,i,r){var c=ve,h=wn(),m=Pe;if(m){if(r===void 0)throw Error(a(407));r=r()}else r=i();var M=!Ni((nn||h).memoizedState,r);if(M&&(h.memoizedState=r,Un=!0),h=h.queue,kh(Og.bind(null,c,h,e),[e]),h.getSnapshot!==i||M||Ln!==null&&Ln.memoizedState.tag&1){if(c.flags|=2048,Yr(9,{destroy:void 0},Ug.bind(null,c,h,r,i),null),ln===null)throw Error(a(349));m||(Ga&127)!==0||Lg(c,i,r)}return r}function Lg(e,i,r){e.flags|=16384,e={getSnapshot:i,value:r},i=ve.updateQueue,i===null?(i=Zc(),ve.updateQueue=i,i.stores=[e]):(r=i.stores,r===null?i.stores=[e]:r.push(e))}function Ug(e,i,r,c){i.value=r,i.getSnapshot=c,Pg(i)&&Ig(e)}function Og(e,i,r){return r(function(){Pg(i)&&Ig(e)})}function Pg(e){var i=e.getSnapshot;e=e.value;try{var r=i();return!Ni(e,r)}catch{return!0}}function Ig(e){var i=tr(e,2);i!==null&&wi(i,e,2)}function Hh(e){var i=pi();if(typeof e=="function"){var r=e;if(e=r(),cr){At(!0);try{r()}finally{At(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:e},i}function zg(e,i,r,c){return e.baseState=r,Fh(e,nn,typeof c=="function"?c:Ha)}function fM(e,i,r,c,h){if(tu(e))throw Error(a(485));if(e=i.action,e!==null){var m={payload:h,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){m.listeners.push(M)}};z.T!==null?r(!0):m.isTransition=!1,c(m),r=i.pending,r===null?(m.next=i.pending=m,Bg(i,m)):(m.next=r.next,i.pending=r.next=m)}}function Bg(e,i){var r=i.action,c=i.payload,h=e.state;if(i.isTransition){var m=z.T,M={};z.T=M;try{var L=r(h,c),q=z.S;q!==null&&q(M,L),Fg(e,i,L)}catch(ct){Vh(e,i,ct)}finally{m!==null&&M.types!==null&&(m.types=M.types),z.T=m}}else try{m=r(h,c),Fg(e,i,m)}catch(ct){Vh(e,i,ct)}}function Fg(e,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(c){Gg(e,i,c)},function(c){return Vh(e,i,c)}):Gg(e,i,r)}function Gg(e,i,r){i.status="fulfilled",i.value=r,Hg(i),e.state=r,i=e.pending,i!==null&&(r=i.next,r===i?e.pending=null:(r=r.next,i.next=r,Bg(e,r)))}function Vh(e,i,r){var c=e.pending;if(e.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=r,Hg(i),i=i.next;while(i!==c)}e.action=null}function Hg(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function Vg(e,i){return i}function kg(e,i){if(Pe){var r=ln.formState;if(r!==null){t:{var c=ve;if(Pe){if(un){e:{for(var h=un,m=Zi;h.nodeType!==8;){if(!m){h=null;break e}if(h=Ji(h.nextSibling),h===null){h=null;break e}}m=h.data,h=m==="F!"||m==="F"?h:null}if(h){un=Ji(h.nextSibling),c=h.data==="F!";break t}}gs(c)}c=!1}c&&(i=r[0])}}return r=pi(),r.memoizedState=r.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vg,lastRenderedState:i},r.queue=c,r=lv.bind(null,ve,c),c.dispatch=r,c=Hh(!1),m=Kh.bind(null,ve,!1,c.queue),c=pi(),h={state:i,dispatch:null,action:e,pending:null},c.queue=h,r=fM.bind(null,ve,h,m,r),h.dispatch=r,c.memoizedState=e,[i,r,!1]}function Xg(e){var i=wn();return Wg(i,nn,e)}function Wg(e,i,r){if(i=Fh(e,i,Vg)[0],e=Jc(Ha)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=vl(i)}catch(M){throw M===Vr?Hc:M}else c=i;i=wn();var h=i.queue,m=h.dispatch;return r!==i.memoizedState&&(ve.flags|=2048,Yr(9,{destroy:void 0},hM.bind(null,h,r),null)),[c,m,e]}function hM(e,i){e.action=i}function qg(e){var i=wn(),r=nn;if(r!==null)return Wg(i,r,e);wn(),i=i.memoizedState,r=wn();var c=r.queue.dispatch;return r.memoizedState=e,[i,c,!1]}function Yr(e,i,r,c){return e={tag:e,create:r,deps:c,inst:i,next:null},i=ve.updateQueue,i===null&&(i=Zc(),ve.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=e.next=e:(c=r.next,r.next=e,e.next=c,i.lastEffect=e),e}function Yg(){return wn().memoizedState}function jc(e,i,r,c){var h=pi();ve.flags|=e,h.memoizedState=Yr(1|i,{destroy:void 0},r,c===void 0?null:c)}function $c(e,i,r,c){var h=wn();c=c===void 0?null:c;var m=h.memoizedState.inst;nn!==null&&c!==null&&Uh(c,nn.memoizedState.deps)?h.memoizedState=Yr(i,m,r,c):(ve.flags|=e,h.memoizedState=Yr(1|i,m,r,c))}function Kg(e,i){jc(8390656,8,e,i)}function kh(e,i){$c(2048,8,e,i)}function dM(e){ve.flags|=4;var i=ve.updateQueue;if(i===null)i=Zc(),ve.updateQueue=i,i.events=[e];else{var r=i.events;r===null?i.events=[e]:r.push(e)}}function Zg(e){var i=wn().memoizedState;return dM({ref:i,nextImpl:e}),function(){if((Ye&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function Qg(e,i){return $c(4,2,e,i)}function Jg(e,i){return $c(4,4,e,i)}function jg(e,i){if(typeof i=="function"){e=e();var r=i(e);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function $g(e,i,r){r=r!=null?r.concat([e]):null,$c(4,4,jg.bind(null,i,e),r)}function Xh(){}function tv(e,i){var r=wn();i=i===void 0?null:i;var c=r.memoizedState;return i!==null&&Uh(i,c[1])?c[0]:(r.memoizedState=[e,i],e)}function ev(e,i){var r=wn();i=i===void 0?null:i;var c=r.memoizedState;if(i!==null&&Uh(i,c[1]))return c[0];if(c=e(),cr){At(!0);try{e()}finally{At(!1)}}return r.memoizedState=[c,i],c}function Wh(e,i,r){return r===void 0||(Ga&1073741824)!==0&&(De&261930)===0?e.memoizedState=i:(e.memoizedState=r,e=n_(),ve.lanes|=e,Ts|=e,r)}function nv(e,i,r,c){return Ni(r,i)?r:Xr.current!==null?(e=Wh(e,r,c),Ni(e,i)||(Un=!0),e):(Ga&42)===0||(Ga&1073741824)!==0&&(De&261930)===0?(Un=!0,e.memoizedState=r):(e=n_(),ve.lanes|=e,Ts|=e,i)}function iv(e,i,r,c,h){var m=H.p;H.p=m!==0&&8>m?m:8;var M=z.T,L={};z.T=L,Kh(e,!1,i,r);try{var q=h(),ct=z.S;if(ct!==null&&ct(L,q),q!==null&&typeof q=="object"&&typeof q.then=="function"){var yt=lM(q,c);_l(e,i,yt,Ii(e))}else _l(e,i,c,Ii(e))}catch(Tt){_l(e,i,{then:function(){},status:"rejected",reason:Tt},Ii())}finally{H.p=m,M!==null&&L.types!==null&&(M.types=L.types),z.T=M}}function pM(){}function qh(e,i,r,c){if(e.tag!==5)throw Error(a(476));var h=av(e).queue;iv(e,h,i,ot,r===null?pM:function(){return sv(e),r(c)})}function av(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:ot,baseState:ot,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:ot},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:r},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function sv(e){var i=av(e);i.next===null&&(i=e.alternate.memoizedState),_l(e,i.next.queue,{},Ii())}function Yh(){return ni(Pl)}function rv(){return wn().memoizedState}function ov(){return wn().memoizedState}function mM(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var r=Ii();e=xs(r);var c=ys(i,e,r);c!==null&&(wi(c,i,r),dl(c,i,r)),i={cache:Mh()},e.payload=i;return}i=i.return}}function gM(e,i,r){var c=Ii();r={lane:c,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tu(e)?cv(i,r):(r=fh(e,i,r,c),r!==null&&(wi(r,e,c),uv(r,i,c)))}function lv(e,i,r){var c=Ii();_l(e,i,r,c)}function _l(e,i,r,c){var h={lane:c,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(tu(e))cv(i,h);else{var m=e.alternate;if(e.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var M=i.lastRenderedState,L=m(M,r);if(h.hasEagerState=!0,h.eagerState=L,Ni(L,M))return Oc(e,i,h,0),ln===null&&Uc(),!1}catch{}if(r=fh(e,i,h,c),r!==null)return wi(r,e,c),uv(r,i,c),!0}return!1}function Kh(e,i,r,c){if(c={lane:2,revertLane:Ad(),gesture:null,action:c,hasEagerState:!1,eagerState:null,next:null},tu(e)){if(i)throw Error(a(479))}else i=fh(e,r,c,2),i!==null&&wi(i,e,2)}function tu(e){var i=e.alternate;return e===ve||i!==null&&i===ve}function cv(e,i){Wr=Yc=!0;var r=e.pending;r===null?i.next=i:(i.next=r.next,r.next=i),e.pending=i}function uv(e,i,r){if((r&4194048)!==0){var c=i.lanes;c&=e.pendingLanes,r|=c,i.lanes=r,me(e,r)}}var xl={readContext:ni,use:Qc,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn};xl.useEffectEvent=Sn;var fv={readContext:ni,use:Qc,useCallback:function(e,i){return pi().memoizedState=[e,i===void 0?null:i],e},useContext:ni,useEffect:Kg,useImperativeHandle:function(e,i,r){r=r!=null?r.concat([e]):null,jc(4194308,4,jg.bind(null,i,e),r)},useLayoutEffect:function(e,i){return jc(4194308,4,e,i)},useInsertionEffect:function(e,i){jc(4,2,e,i)},useMemo:function(e,i){var r=pi();i=i===void 0?null:i;var c=e();if(cr){At(!0);try{e()}finally{At(!1)}}return r.memoizedState=[c,i],c},useReducer:function(e,i,r){var c=pi();if(r!==void 0){var h=r(i);if(cr){At(!0);try{r(i)}finally{At(!1)}}}else h=i;return c.memoizedState=c.baseState=h,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:h},c.queue=e,e=e.dispatch=gM.bind(null,ve,e),[c.memoizedState,e]},useRef:function(e){var i=pi();return e={current:e},i.memoizedState=e},useState:function(e){e=Hh(e);var i=e.queue,r=lv.bind(null,ve,i);return i.dispatch=r,[e.memoizedState,r]},useDebugValue:Xh,useDeferredValue:function(e,i){var r=pi();return Wh(r,e,i)},useTransition:function(){var e=Hh(!1);return e=iv.bind(null,ve,e.queue,!0,!1),pi().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,r){var c=ve,h=pi();if(Pe){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),ln===null)throw Error(a(349));(De&127)!==0||Lg(c,i,r)}h.memoizedState=r;var m={value:r,getSnapshot:i};return h.queue=m,Kg(Og.bind(null,c,m,e),[e]),c.flags|=2048,Yr(9,{destroy:void 0},Ug.bind(null,c,m,r,i),null),r},useId:function(){var e=pi(),i=ln.identifierPrefix;if(Pe){var r=Sa,c=ya;r=(c&~(1<<32-gt(c)-1)).toString(32)+r,i="_"+i+"R_"+r,r=Kc++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=cM++,i="_"+i+"r_"+r.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:Yh,useFormState:kg,useActionState:kg,useOptimistic:function(e){var i=pi();i.memoizedState=i.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=Kh.bind(null,ve,!0,r),r.dispatch=i,[e,i]},useMemoCache:Bh,useCacheRefresh:function(){return pi().memoizedState=mM.bind(null,ve)},useEffectEvent:function(e){var i=pi(),r={impl:e};return i.memoizedState=r,function(){if((Ye&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Zh={readContext:ni,use:Qc,useCallback:tv,useContext:ni,useEffect:kh,useImperativeHandle:$g,useInsertionEffect:Qg,useLayoutEffect:Jg,useMemo:ev,useReducer:Jc,useRef:Yg,useState:function(){return Jc(Ha)},useDebugValue:Xh,useDeferredValue:function(e,i){var r=wn();return nv(r,nn.memoizedState,e,i)},useTransition:function(){var e=Jc(Ha)[0],i=wn().memoizedState;return[typeof e=="boolean"?e:vl(e),i]},useSyncExternalStore:Dg,useId:rv,useHostTransitionStatus:Yh,useFormState:Xg,useActionState:Xg,useOptimistic:function(e,i){var r=wn();return zg(r,nn,e,i)},useMemoCache:Bh,useCacheRefresh:ov};Zh.useEffectEvent=Zg;var hv={readContext:ni,use:Qc,useCallback:tv,useContext:ni,useEffect:kh,useImperativeHandle:$g,useInsertionEffect:Qg,useLayoutEffect:Jg,useMemo:ev,useReducer:Gh,useRef:Yg,useState:function(){return Gh(Ha)},useDebugValue:Xh,useDeferredValue:function(e,i){var r=wn();return nn===null?Wh(r,e,i):nv(r,nn.memoizedState,e,i)},useTransition:function(){var e=Gh(Ha)[0],i=wn().memoizedState;return[typeof e=="boolean"?e:vl(e),i]},useSyncExternalStore:Dg,useId:rv,useHostTransitionStatus:Yh,useFormState:qg,useActionState:qg,useOptimistic:function(e,i){var r=wn();return nn!==null?zg(r,nn,e,i):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:Bh,useCacheRefresh:ov};hv.useEffectEvent=Zg;function Qh(e,i,r,c){i=e.memoizedState,r=r(c,i),r=r==null?i:v({},i,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Jh={enqueueSetState:function(e,i,r){e=e._reactInternals;var c=Ii(),h=xs(c);h.payload=i,r!=null&&(h.callback=r),i=ys(e,h,c),i!==null&&(wi(i,e,c),dl(i,e,c))},enqueueReplaceState:function(e,i,r){e=e._reactInternals;var c=Ii(),h=xs(c);h.tag=1,h.payload=i,r!=null&&(h.callback=r),i=ys(e,h,c),i!==null&&(wi(i,e,c),dl(i,e,c))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var r=Ii(),c=xs(r);c.tag=2,i!=null&&(c.callback=i),i=ys(e,c,r),i!==null&&(wi(i,e,r),dl(i,e,r))}};function dv(e,i,r,c,h,m,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(c,m,M):i.prototype&&i.prototype.isPureReactComponent?!sl(r,c)||!sl(h,m):!0}function pv(e,i,r,c){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,c),i.state!==e&&Jh.enqueueReplaceState(i,i.state,null)}function ur(e,i){var r=i;if("ref"in i){r={};for(var c in i)c!=="ref"&&(r[c]=i[c])}if(e=e.defaultProps){r===i&&(r=v({},r));for(var h in e)r[h]===void 0&&(r[h]=e[h])}return r}function mv(e){Lc(e)}function gv(e){console.error(e)}function vv(e){Lc(e)}function eu(e,i){try{var r=e.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function _v(e,i,r){try{var c=e.onCaughtError;c(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(h){setTimeout(function(){throw h})}}function jh(e,i,r){return r=xs(r),r.tag=3,r.payload={element:null},r.callback=function(){eu(e,i)},r}function xv(e){return e=xs(e),e.tag=3,e}function yv(e,i,r,c){var h=r.type.getDerivedStateFromError;if(typeof h=="function"){var m=c.value;e.payload=function(){return h(m)},e.callback=function(){_v(i,r,c)}}var M=r.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){_v(i,r,c),typeof h!="function"&&(As===null?As=new Set([this]):As.add(this));var L=c.stack;this.componentDidCatch(c.value,{componentStack:L!==null?L:""})})}function vM(e,i,r,c,h){if(r.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=r.alternate,i!==null&&Fr(i,r,h,!0),r=Li.current,r!==null){switch(r.tag){case 31:case 13:return Qi===null?du():r.alternate===null&&Mn===0&&(Mn=3),r.flags&=-257,r.flags|=65536,r.lanes=h,c===Vc?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([c]):i.add(c),bd(e,c,h)),!1;case 22:return r.flags|=65536,c===Vc?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([c]):r.add(c)),bd(e,c,h)),!1}throw Error(a(435,r.tag))}return bd(e,c,h),du(),!1}if(Pe)return i=Li.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=h,c!==vh&&(e=Error(a(422),{cause:c}),ll(qi(e,r)))):(c!==vh&&(i=Error(a(423),{cause:c}),ll(qi(i,r))),e=e.current.alternate,e.flags|=65536,h&=-h,e.lanes|=h,c=qi(c,r),h=jh(e.stateNode,c,h),Rh(e,h),Mn!==4&&(Mn=2)),!1;var m=Error(a(520),{cause:c});if(m=qi(m,r),wl===null?wl=[m]:wl.push(m),Mn!==4&&(Mn=2),i===null)return!0;c=qi(c,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,e=h&-h,r.lanes|=e,e=jh(r.stateNode,c,e),Rh(r,e),!1;case 1:if(i=r.type,m=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(As===null||!As.has(m))))return r.flags|=65536,h&=-h,r.lanes|=h,h=xv(h),yv(h,e,r,c),Rh(r,h),!1}r=r.return}while(r!==null);return!1}var $h=Error(a(461)),Un=!1;function ii(e,i,r,c){i.child=e===null?Eg(i,null,r,c):lr(i,e.child,r,c)}function Sv(e,i,r,c,h){r=r.render;var m=i.ref;if("ref"in c){var M={};for(var L in c)L!=="ref"&&(M[L]=c[L])}else M=c;return ar(i),c=Oh(e,i,r,M,m,h),L=Ph(),e!==null&&!Un?(Ih(e,i,h),Va(e,i,h)):(Pe&&L&&mh(i),i.flags|=1,ii(e,i,c,h),i.child)}function Mv(e,i,r,c,h){if(e===null){var m=r.type;return typeof m=="function"&&!hh(m)&&m.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=m,bv(e,i,m,c,h)):(e=Ic(r.type,null,c,i,i.mode,h),e.ref=i.ref,e.return=i,i.child=e)}if(m=e.child,!od(e,h)){var M=m.memoizedProps;if(r=r.compare,r=r!==null?r:sl,r(M,c)&&e.ref===i.ref)return Va(e,i,h)}return i.flags|=1,e=Ia(m,c),e.ref=i.ref,e.return=i,i.child=e}function bv(e,i,r,c,h){if(e!==null){var m=e.memoizedProps;if(sl(m,c)&&e.ref===i.ref)if(Un=!1,i.pendingProps=c=m,od(e,h))(e.flags&131072)!==0&&(Un=!0);else return i.lanes=e.lanes,Va(e,i,h)}return td(e,i,r,c,h)}function Ev(e,i,r,c){var h=c.children,m=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),c.mode==="hidden"){if((i.flags&128)!==0){if(m=m!==null?m.baseLanes|r:r,e!==null){for(c=i.child=e.child,h=0;c!==null;)h=h|c.lanes|c.childLanes,c=c.sibling;c=h&~m}else c=0,i.child=null;return Tv(e,i,m,r,c)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gc(i,m!==null?m.cachePool:null),m!==null?wg(i,m):Nh(),Rg(i);else return c=i.lanes=536870912,Tv(e,i,m!==null?m.baseLanes|r:r,r,c)}else m!==null?(Gc(i,m.cachePool),wg(i,m),Ms(),i.memoizedState=null):(e!==null&&Gc(i,null),Nh(),Ms());return ii(e,i,h,r),i.child}function yl(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Tv(e,i,r,c,h){var m=Eh();return m=m===null?null:{parent:Dn._currentValue,pool:m},i.memoizedState={baseLanes:r,cachePool:m},e!==null&&Gc(i,null),Nh(),Rg(i),e!==null&&Fr(e,i,c,!0),i.childLanes=h,null}function nu(e,i){return i=au({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function Av(e,i,r){return lr(i,e.child,null,r),e=nu(i,i.pendingProps),e.flags|=2,Ui(i),i.memoizedState=null,e}function _M(e,i,r){var c=i.pendingProps,h=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(Pe){if(c.mode==="hidden")return e=nu(i,c),i.lanes=536870912,yl(null,e);if(Lh(i),(e=un)?(e=B_(e,Zi),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ps!==null?{id:ya,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},r=cg(e),r.return=i,i.child=r,ei=i,un=null)):e=null,e===null)throw gs(i);return i.lanes=536870912,null}return nu(i,c)}var m=e.memoizedState;if(m!==null){var M=m.dehydrated;if(Lh(i),h)if(i.flags&256)i.flags&=-257,i=Av(e,i,r);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(Un||Fr(e,i,r,!1),h=(r&e.childLanes)!==0,Un||h){if(c=ln,c!==null&&(M=Vt(c,r),M!==0&&M!==m.retryLane))throw m.retryLane=M,tr(e,M),wi(c,e,M),$h;du(),i=Av(e,i,r)}else e=m.treeContext,un=Ji(M.nextSibling),ei=i,Pe=!0,ms=null,Zi=!1,e!==null&&hg(i,e),i=nu(i,c),i.flags|=4096;return i}return e=Ia(e.child,{mode:c.mode,children:c.children}),e.ref=i.ref,i.child=e,e.return=i,e}function iu(e,i){var r=i.ref;if(r===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(e===null||e.ref!==r)&&(i.flags|=4194816)}}function td(e,i,r,c,h){return ar(i),r=Oh(e,i,r,c,void 0,h),c=Ph(),e!==null&&!Un?(Ih(e,i,h),Va(e,i,h)):(Pe&&c&&mh(i),i.flags|=1,ii(e,i,r,h),i.child)}function wv(e,i,r,c,h,m){return ar(i),i.updateQueue=null,r=Ng(i,c,r,h),Cg(e),c=Ph(),e!==null&&!Un?(Ih(e,i,m),Va(e,i,m)):(Pe&&c&&mh(i),i.flags|=1,ii(e,i,r,m),i.child)}function Rv(e,i,r,c,h){if(ar(i),i.stateNode===null){var m=Pr,M=r.contextType;typeof M=="object"&&M!==null&&(m=ni(M)),m=new r(c,m),i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=Jh,i.stateNode=m,m._reactInternals=i,m=i.stateNode,m.props=c,m.state=i.memoizedState,m.refs={},Ah(i),M=r.contextType,m.context=typeof M=="object"&&M!==null?ni(M):Pr,m.state=i.memoizedState,M=r.getDerivedStateFromProps,typeof M=="function"&&(Qh(i,r,M,c),m.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(M=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),M!==m.state&&Jh.enqueueReplaceState(m,m.state,null),ml(i,c,m,h),pl(),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(e===null){m=i.stateNode;var L=i.memoizedProps,q=ur(r,L);m.props=q;var ct=m.context,yt=r.contextType;M=Pr,typeof yt=="object"&&yt!==null&&(M=ni(yt));var Tt=r.getDerivedStateFromProps;yt=typeof Tt=="function"||typeof m.getSnapshotBeforeUpdate=="function",L=i.pendingProps!==L,yt||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(L||ct!==M)&&pv(i,m,c,M),_s=!1;var ut=i.memoizedState;m.state=ut,ml(i,c,m,h),pl(),ct=i.memoizedState,L||ut!==ct||_s?(typeof Tt=="function"&&(Qh(i,r,Tt,c),ct=i.memoizedState),(q=_s||dv(i,r,q,c,ut,ct,M))?(yt||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(i.flags|=4194308)):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=ct),m.props=c,m.state=ct,m.context=M,c=q):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{m=i.stateNode,wh(e,i),M=i.memoizedProps,yt=ur(r,M),m.props=yt,Tt=i.pendingProps,ut=m.context,ct=r.contextType,q=Pr,typeof ct=="object"&&ct!==null&&(q=ni(ct)),L=r.getDerivedStateFromProps,(ct=typeof L=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(M!==Tt||ut!==q)&&pv(i,m,c,q),_s=!1,ut=i.memoizedState,m.state=ut,ml(i,c,m,h),pl();var pt=i.memoizedState;M!==Tt||ut!==pt||_s||e!==null&&e.dependencies!==null&&Bc(e.dependencies)?(typeof L=="function"&&(Qh(i,r,L,c),pt=i.memoizedState),(yt=_s||dv(i,r,yt,c,ut,pt,q)||e!==null&&e.dependencies!==null&&Bc(e.dependencies))?(ct||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(c,pt,q),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(c,pt,q)),typeof m.componentDidUpdate=="function"&&(i.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof m.componentDidUpdate!="function"||M===e.memoizedProps&&ut===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&ut===e.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=pt),m.props=c,m.state=pt,m.context=q,c=yt):(typeof m.componentDidUpdate!="function"||M===e.memoizedProps&&ut===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&ut===e.memoizedState||(i.flags|=1024),c=!1)}return m=c,iu(e,i),c=(i.flags&128)!==0,m||c?(m=i.stateNode,r=c&&typeof r.getDerivedStateFromError!="function"?null:m.render(),i.flags|=1,e!==null&&c?(i.child=lr(i,e.child,null,h),i.child=lr(i,null,r,h)):ii(e,i,r,h),i.memoizedState=m.state,e=i.child):e=Va(e,i,h),e}function Cv(e,i,r,c){return nr(),i.flags|=256,ii(e,i,r,c),i.child}var ed={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nd(e){return{baseLanes:e,cachePool:_g()}}function id(e,i,r){return e=e!==null?e.childLanes&~r:0,i&&(e|=Pi),e}function Nv(e,i,r){var c=i.pendingProps,h=!1,m=(i.flags&128)!==0,M;if((M=m)||(M=e!==null&&e.memoizedState===null?!1:(An.current&2)!==0),M&&(h=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,e===null){if(Pe){if(h?Ss(i):Ms(),(e=un)?(e=B_(e,Zi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ps!==null?{id:ya,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},r=cg(e),r.return=i,i.child=r,ei=i,un=null)):e=null,e===null)throw gs(i);return Fd(e)?i.lanes=32:i.lanes=536870912,null}var L=c.children;return c=c.fallback,h?(Ms(),h=i.mode,L=au({mode:"hidden",children:L},h),c=er(c,h,r,null),L.return=i,c.return=i,L.sibling=c,i.child=L,c=i.child,c.memoizedState=nd(r),c.childLanes=id(e,M,r),i.memoizedState=ed,yl(null,c)):(Ss(i),ad(i,L))}var q=e.memoizedState;if(q!==null&&(L=q.dehydrated,L!==null)){if(m)i.flags&256?(Ss(i),i.flags&=-257,i=sd(e,i,r)):i.memoizedState!==null?(Ms(),i.child=e.child,i.flags|=128,i=null):(Ms(),L=c.fallback,h=i.mode,c=au({mode:"visible",children:c.children},h),L=er(L,h,r,null),L.flags|=2,c.return=i,L.return=i,c.sibling=L,i.child=c,lr(i,e.child,null,r),c=i.child,c.memoizedState=nd(r),c.childLanes=id(e,M,r),i.memoizedState=ed,i=yl(null,c));else if(Ss(i),Fd(L)){if(M=L.nextSibling&&L.nextSibling.dataset,M)var ct=M.dgst;M=ct,c=Error(a(419)),c.stack="",c.digest=M,ll({value:c,source:null,stack:null}),i=sd(e,i,r)}else if(Un||Fr(e,i,r,!1),M=(r&e.childLanes)!==0,Un||M){if(M=ln,M!==null&&(c=Vt(M,r),c!==0&&c!==q.retryLane))throw q.retryLane=c,tr(e,c),wi(M,e,c),$h;Bd(L)||du(),i=sd(e,i,r)}else Bd(L)?(i.flags|=192,i.child=e.child,i=null):(e=q.treeContext,un=Ji(L.nextSibling),ei=i,Pe=!0,ms=null,Zi=!1,e!==null&&hg(i,e),i=ad(i,c.children),i.flags|=4096);return i}return h?(Ms(),L=c.fallback,h=i.mode,q=e.child,ct=q.sibling,c=Ia(q,{mode:"hidden",children:c.children}),c.subtreeFlags=q.subtreeFlags&65011712,ct!==null?L=Ia(ct,L):(L=er(L,h,r,null),L.flags|=2),L.return=i,c.return=i,c.sibling=L,i.child=c,yl(null,c),c=i.child,L=e.child.memoizedState,L===null?L=nd(r):(h=L.cachePool,h!==null?(q=Dn._currentValue,h=h.parent!==q?{parent:q,pool:q}:h):h=_g(),L={baseLanes:L.baseLanes|r,cachePool:h}),c.memoizedState=L,c.childLanes=id(e,M,r),i.memoizedState=ed,yl(e.child,c)):(Ss(i),r=e.child,e=r.sibling,r=Ia(r,{mode:"visible",children:c.children}),r.return=i,r.sibling=null,e!==null&&(M=i.deletions,M===null?(i.deletions=[e],i.flags|=16):M.push(e)),i.child=r,i.memoizedState=null,r)}function ad(e,i){return i=au({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function au(e,i){return e=Di(22,e,null,i),e.lanes=0,e}function sd(e,i,r){return lr(i,e.child,null,r),e=ad(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function Dv(e,i,r){e.lanes|=i;var c=e.alternate;c!==null&&(c.lanes|=i),yh(e.return,i,r)}function rd(e,i,r,c,h,m){var M=e.memoizedState;M===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:r,tailMode:h,treeForkCount:m}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=c,M.tail=r,M.tailMode=h,M.treeForkCount=m)}function Lv(e,i,r){var c=i.pendingProps,h=c.revealOrder,m=c.tail;c=c.children;var M=An.current,L=(M&2)!==0;if(L?(M=M&1|2,i.flags|=128):M&=1,Y(An,M),ii(e,i,c,r),c=Pe?ol:0,!L&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dv(e,r,i);else if(e.tag===19)Dv(e,r,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(h){case"forwards":for(r=i.child,h=null;r!==null;)e=r.alternate,e!==null&&qc(e)===null&&(h=r),r=r.sibling;r=h,r===null?(h=i.child,i.child=null):(h=r.sibling,r.sibling=null),rd(i,!1,h,r,m,c);break;case"backwards":case"unstable_legacy-backwards":for(r=null,h=i.child,i.child=null;h!==null;){if(e=h.alternate,e!==null&&qc(e)===null){i.child=h;break}e=h.sibling,h.sibling=r,r=h,h=e}rd(i,!0,r,null,m,c);break;case"together":rd(i,!1,null,null,void 0,c);break;default:i.memoizedState=null}return i.child}function Va(e,i,r){if(e!==null&&(i.dependencies=e.dependencies),Ts|=i.lanes,(r&i.childLanes)===0)if(e!==null){if(Fr(e,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,r=Ia(e,e.pendingProps),i.child=r,r.return=i;e.sibling!==null;)e=e.sibling,r=r.sibling=Ia(e,e.pendingProps),r.return=i;r.sibling=null}return i.child}function od(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&Bc(e)))}function xM(e,i,r){switch(i.tag){case 3:St(i,i.stateNode.containerInfo),vs(i,Dn,e.memoizedState.cache),nr();break;case 27:case 5:le(i);break;case 4:St(i,i.stateNode.containerInfo);break;case 10:vs(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Lh(i),null;break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(Ss(i),i.flags|=128,null):(r&i.child.childLanes)!==0?Nv(e,i,r):(Ss(i),e=Va(e,i,r),e!==null?e.sibling:null);Ss(i);break;case 19:var h=(e.flags&128)!==0;if(c=(r&i.childLanes)!==0,c||(Fr(e,i,r,!1),c=(r&i.childLanes)!==0),h){if(c)return Lv(e,i,r);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Y(An,An.current),c)break;return null;case 22:return i.lanes=0,Ev(e,i,r,i.pendingProps);case 24:vs(i,Dn,e.memoizedState.cache)}return Va(e,i,r)}function Uv(e,i,r){if(e!==null)if(e.memoizedProps!==i.pendingProps)Un=!0;else{if(!od(e,r)&&(i.flags&128)===0)return Un=!1,xM(e,i,r);Un=(e.flags&131072)!==0}else Un=!1,Pe&&(i.flags&1048576)!==0&&fg(i,ol,i.index);switch(i.lanes=0,i.tag){case 16:t:{var c=i.pendingProps;if(e=rr(i.elementType),i.type=e,typeof e=="function")hh(e)?(c=ur(e,c),i.tag=1,i=Rv(null,i,e,c,r)):(i.tag=0,i=td(null,i,e,c,r));else{if(e!=null){var h=e.$$typeof;if(h===N){i.tag=11,i=Sv(null,i,e,c,r);break t}else if(h===b){i.tag=14,i=Mv(null,i,e,c,r);break t}}throw i=k(e)||e,Error(a(306,i,""))}}return i;case 0:return td(e,i,i.type,i.pendingProps,r);case 1:return c=i.type,h=ur(c,i.pendingProps),Rv(e,i,c,h,r);case 3:t:{if(St(i,i.stateNode.containerInfo),e===null)throw Error(a(387));c=i.pendingProps;var m=i.memoizedState;h=m.element,wh(e,i),ml(i,c,null,r);var M=i.memoizedState;if(c=M.cache,vs(i,Dn,c),c!==m.cache&&Sh(i,[Dn],r,!0),pl(),c=M.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){i=Cv(e,i,c,r);break t}else if(c!==h){h=qi(Error(a(424)),i),ll(h),i=Cv(e,i,c,r);break t}else for(e=i.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,un=Ji(e.firstChild),ei=i,Pe=!0,ms=null,Zi=!0,r=Eg(i,null,c,r),i.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(nr(),c===h){i=Va(e,i,r);break t}ii(e,i,c,r)}i=i.child}return i;case 26:return iu(e,i),e===null?(r=X_(i.type,null,i.pendingProps,null))?i.memoizedState=r:Pe||(r=i.type,e=i.pendingProps,c=yu(dt.current).createElement(r),c[Bn]=i,c[ti]=e,ai(c,r,e),Tn(c),i.stateNode=c):i.memoizedState=X_(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return le(i),e===null&&Pe&&(c=i.stateNode=H_(i.type,i.pendingProps,dt.current),ei=i,Zi=!0,h=un,Ns(i.type)?(Gd=h,un=Ji(c.firstChild)):un=h),ii(e,i,i.pendingProps.children,r),iu(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Pe&&((h=c=un)&&(c=ZM(c,i.type,i.pendingProps,Zi),c!==null?(i.stateNode=c,ei=i,un=Ji(c.firstChild),Zi=!1,h=!0):h=!1),h||gs(i)),le(i),h=i.type,m=i.pendingProps,M=e!==null?e.memoizedProps:null,c=m.children,Pd(h,m)?c=null:M!==null&&Pd(h,M)&&(i.flags|=32),i.memoizedState!==null&&(h=Oh(e,i,uM,null,null,r),Pl._currentValue=h),iu(e,i),ii(e,i,c,r),i.child;case 6:return e===null&&Pe&&((e=r=un)&&(r=QM(r,i.pendingProps,Zi),r!==null?(i.stateNode=r,ei=i,un=null,e=!0):e=!1),e||gs(i)),null;case 13:return Nv(e,i,r);case 4:return St(i,i.stateNode.containerInfo),c=i.pendingProps,e===null?i.child=lr(i,null,c,r):ii(e,i,c,r),i.child;case 11:return Sv(e,i,i.type,i.pendingProps,r);case 7:return ii(e,i,i.pendingProps,r),i.child;case 8:return ii(e,i,i.pendingProps.children,r),i.child;case 12:return ii(e,i,i.pendingProps.children,r),i.child;case 10:return c=i.pendingProps,vs(i,i.type,c.value),ii(e,i,c.children,r),i.child;case 9:return h=i.type._context,c=i.pendingProps.children,ar(i),h=ni(h),c=c(h),i.flags|=1,ii(e,i,c,r),i.child;case 14:return Mv(e,i,i.type,i.pendingProps,r);case 15:return bv(e,i,i.type,i.pendingProps,r);case 19:return Lv(e,i,r);case 31:return _M(e,i,r);case 22:return Ev(e,i,r,i.pendingProps);case 24:return ar(i),c=ni(Dn),e===null?(h=Eh(),h===null&&(h=ln,m=Mh(),h.pooledCache=m,m.refCount++,m!==null&&(h.pooledCacheLanes|=r),h=m),i.memoizedState={parent:c,cache:h},Ah(i),vs(i,Dn,h)):((e.lanes&r)!==0&&(wh(e,i),ml(i,null,null,r),pl()),h=e.memoizedState,m=i.memoizedState,h.parent!==c?(h={parent:c,cache:c},i.memoizedState=h,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=h),vs(i,Dn,c)):(c=m.cache,vs(i,Dn,c),c!==h.cache&&Sh(i,[Dn],r,!0))),ii(e,i,i.pendingProps.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ka(e){e.flags|=4}function ld(e,i,r,c,h){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(h&335544128)===h)if(e.stateNode.complete)e.flags|=8192;else if(r_())e.flags|=8192;else throw or=Vc,Th}else e.flags&=-16777217}function Ov(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Z_(i))if(r_())e.flags|=8192;else throw or=Vc,Th}function su(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Ot():536870912,e.lanes|=i,Jr|=i)}function Sl(e,i){if(!Pe)switch(e.tailMode){case"hidden":i=e.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var c=null;r!==null;)r.alternate!==null&&(c=r),r=r.sibling;c===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:c.sibling=null}}function fn(e){var i=e.alternate!==null&&e.alternate.child===e.child,r=0,c=0;if(i)for(var h=e.child;h!==null;)r|=h.lanes|h.childLanes,c|=h.subtreeFlags&65011712,c|=h.flags&65011712,h.return=e,h=h.sibling;else for(h=e.child;h!==null;)r|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=e,h=h.sibling;return e.subtreeFlags|=c,e.childLanes=r,i}function yM(e,i,r){var c=i.pendingProps;switch(gh(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(i),null;case 1:return fn(i),null;case 3:return r=i.stateNode,c=null,e!==null&&(c=e.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),Fa(Dn),wt(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Br(i)?ka(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,_h())),fn(i),null;case 26:var h=i.type,m=i.memoizedState;return e===null?(ka(i),m!==null?(fn(i),Ov(i,m)):(fn(i),ld(i,h,null,c,r))):m?m!==e.memoizedState?(ka(i),fn(i),Ov(i,m)):(fn(i),i.flags&=-16777217):(e=e.memoizedProps,e!==c&&ka(i),fn(i),ld(i,h,e,c,r)),null;case 27:if(Zt(i),r=dt.current,h=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==c&&ka(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return fn(i),null}e=B.current,Br(i)?dg(i):(e=H_(h,c,r),i.stateNode=e,ka(i))}return fn(i),null;case 5:if(Zt(i),h=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==c&&ka(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return fn(i),null}if(m=B.current,Br(i))dg(i);else{var M=yu(dt.current);switch(m){case 1:m=M.createElementNS("http://www.w3.org/2000/svg",h);break;case 2:m=M.createElementNS("http://www.w3.org/1998/Math/MathML",h);break;default:switch(h){case"svg":m=M.createElementNS("http://www.w3.org/2000/svg",h);break;case"math":m=M.createElementNS("http://www.w3.org/1998/Math/MathML",h);break;case"script":m=M.createElement("div"),m.innerHTML="<script><\/script>",m=m.removeChild(m.firstChild);break;case"select":m=typeof c.is=="string"?M.createElement("select",{is:c.is}):M.createElement("select"),c.multiple?m.multiple=!0:c.size&&(m.size=c.size);break;default:m=typeof c.is=="string"?M.createElement(h,{is:c.is}):M.createElement(h)}}m[Bn]=i,m[ti]=c;t:for(M=i.child;M!==null;){if(M.tag===5||M.tag===6)m.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===i)break t;for(;M.sibling===null;){if(M.return===null||M.return===i)break t;M=M.return}M.sibling.return=M.return,M=M.sibling}i.stateNode=m;t:switch(ai(m,h,c),h){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break t;case"img":c=!0;break t;default:c=!1}c&&ka(i)}}return fn(i),ld(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,r),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==c&&ka(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(a(166));if(e=dt.current,Br(i)){if(e=i.stateNode,r=i.memoizedProps,c=null,h=ei,h!==null)switch(h.tag){case 27:case 5:c=h.memoizedProps}e[Bn]=i,e=!!(e.nodeValue===r||c!==null&&c.suppressHydrationWarning===!0||N_(e.nodeValue,r)),e||gs(i,!0)}else e=yu(e).createTextNode(c),e[Bn]=i,i.stateNode=e}return fn(i),null;case 31:if(r=i.memoizedState,e===null||e.memoizedState!==null){if(c=Br(i),r!==null){if(e===null){if(!c)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[Bn]=i}else nr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;fn(i),e=!1}else r=_h(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return i.flags&256?(Ui(i),i):(Ui(i),null);if((i.flags&128)!==0)throw Error(a(558))}return fn(i),null;case 13:if(c=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(h=Br(i),c!==null&&c.dehydrated!==null){if(e===null){if(!h)throw Error(a(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(a(317));h[Bn]=i}else nr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;fn(i),h=!1}else h=_h(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=h),h=!0;if(!h)return i.flags&256?(Ui(i),i):(Ui(i),null)}return Ui(i),(i.flags&128)!==0?(i.lanes=r,i):(r=c!==null,e=e!==null&&e.memoizedState!==null,r&&(c=i.child,h=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(h=c.alternate.memoizedState.cachePool.pool),m=null,c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(m=c.memoizedState.cachePool.pool),m!==h&&(c.flags|=2048)),r!==e&&r&&(i.child.flags|=8192),su(i,i.updateQueue),fn(i),null);case 4:return wt(),e===null&&Nd(i.stateNode.containerInfo),fn(i),null;case 10:return Fa(i.type),fn(i),null;case 19:if(X(An),c=i.memoizedState,c===null)return fn(i),null;if(h=(i.flags&128)!==0,m=c.rendering,m===null)if(h)Sl(c,!1);else{if(Mn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(m=qc(e),m!==null){for(i.flags|=128,Sl(c,!1),e=m.updateQueue,i.updateQueue=e,su(i,e),i.subtreeFlags=0,e=r,r=i.child;r!==null;)lg(r,e),r=r.sibling;return Y(An,An.current&1|2),Pe&&za(i,c.treeForkCount),i.child}e=e.sibling}c.tail!==null&&Q()>uu&&(i.flags|=128,h=!0,Sl(c,!1),i.lanes=4194304)}else{if(!h)if(e=qc(m),e!==null){if(i.flags|=128,h=!0,e=e.updateQueue,i.updateQueue=e,su(i,e),Sl(c,!0),c.tail===null&&c.tailMode==="hidden"&&!m.alternate&&!Pe)return fn(i),null}else 2*Q()-c.renderingStartTime>uu&&r!==536870912&&(i.flags|=128,h=!0,Sl(c,!1),i.lanes=4194304);c.isBackwards?(m.sibling=i.child,i.child=m):(e=c.last,e!==null?e.sibling=m:i.child=m,c.last=m)}return c.tail!==null?(e=c.tail,c.rendering=e,c.tail=e.sibling,c.renderingStartTime=Q(),e.sibling=null,r=An.current,Y(An,h?r&1|2:r&1),Pe&&za(i,c.treeForkCount),e):(fn(i),null);case 22:case 23:return Ui(i),Dh(),c=i.memoizedState!==null,e!==null?e.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(r&536870912)!==0&&(i.flags&128)===0&&(fn(i),i.subtreeFlags&6&&(i.flags|=8192)):fn(i),r=i.updateQueue,r!==null&&su(i,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==r&&(i.flags|=2048),e!==null&&X(sr),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),Fa(Dn),fn(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function SM(e,i){switch(gh(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return Fa(Dn),wt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Zt(i),null;case 31:if(i.memoizedState!==null){if(Ui(i),i.alternate===null)throw Error(a(340));nr()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(Ui(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));nr()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return X(An),null;case 4:return wt(),null;case 10:return Fa(i.type),null;case 22:case 23:return Ui(i),Dh(),e!==null&&X(sr),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return Fa(Dn),null;case 25:return null;default:return null}}function Pv(e,i){switch(gh(i),i.tag){case 3:Fa(Dn),wt();break;case 26:case 27:case 5:Zt(i);break;case 4:wt();break;case 31:i.memoizedState!==null&&Ui(i);break;case 13:Ui(i);break;case 19:X(An);break;case 10:Fa(i.type);break;case 22:case 23:Ui(i),Dh(),e!==null&&X(sr);break;case 24:Fa(Dn)}}function Ml(e,i){try{var r=i.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var h=c.next;r=h;do{if((r.tag&e)===e){c=void 0;var m=r.create,M=r.inst;c=m(),M.destroy=c}r=r.next}while(r!==h)}}catch(L){en(i,i.return,L)}}function bs(e,i,r){try{var c=i.updateQueue,h=c!==null?c.lastEffect:null;if(h!==null){var m=h.next;c=m;do{if((c.tag&e)===e){var M=c.inst,L=M.destroy;if(L!==void 0){M.destroy=void 0,h=i;var q=r,ct=L;try{ct()}catch(yt){en(h,q,yt)}}}c=c.next}while(c!==m)}}catch(yt){en(i,i.return,yt)}}function Iv(e){var i=e.updateQueue;if(i!==null){var r=e.stateNode;try{Ag(i,r)}catch(c){en(e,e.return,c)}}}function zv(e,i,r){r.props=ur(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(c){en(e,i,c)}}function bl(e,i){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var c=e.stateNode;break;case 30:c=e.stateNode;break;default:c=e.stateNode}typeof r=="function"?e.refCleanup=r(c):r.current=c}}catch(h){en(e,i,h)}}function Ma(e,i){var r=e.ref,c=e.refCleanup;if(r!==null)if(typeof c=="function")try{c()}catch(h){en(e,i,h)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(h){en(e,i,h)}else r.current=null}function Bv(e){var i=e.type,r=e.memoizedProps,c=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&c.focus();break t;case"img":r.src?c.src=r.src:r.srcSet&&(c.srcset=r.srcSet)}}catch(h){en(e,e.return,h)}}function cd(e,i,r){try{var c=e.stateNode;kM(c,e.type,r,i),c[ti]=i}catch(h){en(e,e.return,h)}}function Fv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ns(e.type)||e.tag===4}function ud(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Fv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ns(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fd(e,i,r){var c=e.tag;if(c===5||c===6)e=e.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(e,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(e),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=He));else if(c!==4&&(c===27&&Ns(e.type)&&(r=e.stateNode,i=null),e=e.child,e!==null))for(fd(e,i,r),e=e.sibling;e!==null;)fd(e,i,r),e=e.sibling}function ru(e,i,r){var c=e.tag;if(c===5||c===6)e=e.stateNode,i?r.insertBefore(e,i):r.appendChild(e);else if(c!==4&&(c===27&&Ns(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(ru(e,i,r),e=e.sibling;e!==null;)ru(e,i,r),e=e.sibling}function Gv(e){var i=e.stateNode,r=e.memoizedProps;try{for(var c=e.type,h=i.attributes;h.length;)i.removeAttributeNode(h[0]);ai(i,c,r),i[Bn]=e,i[ti]=r}catch(m){en(e,e.return,m)}}var Xa=!1,On=!1,hd=!1,Hv=typeof WeakSet=="function"?WeakSet:Set,Zn=null;function MM(e,i){if(e=e.containerInfo,Ud=wu,e=$0(e),sh(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var h=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var M=0,L=-1,q=-1,ct=0,yt=0,Tt=e,ut=null;e:for(;;){for(var pt;Tt!==r||h!==0&&Tt.nodeType!==3||(L=M+h),Tt!==m||c!==0&&Tt.nodeType!==3||(q=M+c),Tt.nodeType===3&&(M+=Tt.nodeValue.length),(pt=Tt.firstChild)!==null;)ut=Tt,Tt=pt;for(;;){if(Tt===e)break e;if(ut===r&&++ct===h&&(L=M),ut===m&&++yt===c&&(q=M),(pt=Tt.nextSibling)!==null)break;Tt=ut,ut=Tt.parentNode}Tt=pt}r=L===-1||q===-1?null:{start:L,end:q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Od={focusedElem:e,selectionRange:r},wu=!1,Zn=i;Zn!==null;)if(i=Zn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,Zn=e;else for(;Zn!==null;){switch(i=Zn,m=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(r=0;r<e.length;r++)h=e[r],h.ref.impl=h.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&m!==null){e=void 0,r=i,h=m.memoizedProps,m=m.memoizedState,c=r.stateNode;try{var Jt=ur(r.type,h);e=c.getSnapshotBeforeUpdate(Jt,m),c.__reactInternalSnapshotBeforeUpdate=e}catch(ce){en(r,r.return,ce)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,r=e.nodeType,r===9)zd(e);else if(r===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":zd(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,Zn=e;break}Zn=i.return}}function Vv(e,i,r){var c=r.flags;switch(r.tag){case 0:case 11:case 15:qa(e,r),c&4&&Ml(5,r);break;case 1:if(qa(e,r),c&4)if(e=r.stateNode,i===null)try{e.componentDidMount()}catch(M){en(r,r.return,M)}else{var h=ur(r.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(h,i,e.__reactInternalSnapshotBeforeUpdate)}catch(M){en(r,r.return,M)}}c&64&&Iv(r),c&512&&bl(r,r.return);break;case 3:if(qa(e,r),c&64&&(e=r.updateQueue,e!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{Ag(e,i)}catch(M){en(r,r.return,M)}}break;case 27:i===null&&c&4&&Gv(r);case 26:case 5:qa(e,r),i===null&&c&4&&Bv(r),c&512&&bl(r,r.return);break;case 12:qa(e,r);break;case 31:qa(e,r),c&4&&Wv(e,r);break;case 13:qa(e,r),c&4&&qv(e,r),c&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=DM.bind(null,r),JM(e,r))));break;case 22:if(c=r.memoizedState!==null||Xa,!c){i=i!==null&&i.memoizedState!==null||On,h=Xa;var m=On;Xa=c,(On=i)&&!m?Ya(e,r,(r.subtreeFlags&8772)!==0):qa(e,r),Xa=h,On=m}break;case 30:break;default:qa(e,r)}}function kv(e){var i=e.alternate;i!==null&&(e.alternate=null,kv(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Cr(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mn=null,bi=!1;function Wa(e,i,r){for(r=r.child;r!==null;)Xv(e,i,r),r=r.sibling}function Xv(e,i,r){if(nt&&typeof nt.onCommitFiberUnmount=="function")try{nt.onCommitFiberUnmount(C,r)}catch{}switch(r.tag){case 26:On||Ma(r,i),Wa(e,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:On||Ma(r,i);var c=mn,h=bi;Ns(r.type)&&(mn=r.stateNode,bi=!1),Wa(e,i,r),Ll(r.stateNode),mn=c,bi=h;break;case 5:On||Ma(r,i);case 6:if(c=mn,h=bi,mn=null,Wa(e,i,r),mn=c,bi=h,mn!==null)if(bi)try{(mn.nodeType===9?mn.body:mn.nodeName==="HTML"?mn.ownerDocument.body:mn).removeChild(r.stateNode)}catch(m){en(r,i,m)}else try{mn.removeChild(r.stateNode)}catch(m){en(r,i,m)}break;case 18:mn!==null&&(bi?(e=mn,I_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),so(e)):I_(mn,r.stateNode));break;case 4:c=mn,h=bi,mn=r.stateNode.containerInfo,bi=!0,Wa(e,i,r),mn=c,bi=h;break;case 0:case 11:case 14:case 15:bs(2,r,i),On||bs(4,r,i),Wa(e,i,r);break;case 1:On||(Ma(r,i),c=r.stateNode,typeof c.componentWillUnmount=="function"&&zv(r,i,c)),Wa(e,i,r);break;case 21:Wa(e,i,r);break;case 22:On=(c=On)||r.memoizedState!==null,Wa(e,i,r),On=c;break;default:Wa(e,i,r)}}function Wv(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{so(e)}catch(r){en(i,i.return,r)}}}function qv(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{so(e)}catch(r){en(i,i.return,r)}}function bM(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new Hv),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new Hv),i;default:throw Error(a(435,e.tag))}}function ou(e,i){var r=bM(e);i.forEach(function(c){if(!r.has(c)){r.add(c);var h=LM.bind(null,e,c);c.then(h,h)}})}function Ei(e,i){var r=i.deletions;if(r!==null)for(var c=0;c<r.length;c++){var h=r[c],m=e,M=i,L=M;t:for(;L!==null;){switch(L.tag){case 27:if(Ns(L.type)){mn=L.stateNode,bi=!1;break t}break;case 5:mn=L.stateNode,bi=!1;break t;case 3:case 4:mn=L.stateNode.containerInfo,bi=!0;break t}L=L.return}if(mn===null)throw Error(a(160));Xv(m,M,h),mn=null,bi=!1,m=h.alternate,m!==null&&(m.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Yv(i,e),i=i.sibling}var ca=null;function Yv(e,i){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ei(i,e),Ti(e),c&4&&(bs(3,e,e.return),Ml(3,e),bs(5,e,e.return));break;case 1:Ei(i,e),Ti(e),c&512&&(On||r===null||Ma(r,r.return)),c&64&&Xa&&(e=e.updateQueue,e!==null&&(c=e.callbacks,c!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?c:r.concat(c))));break;case 26:var h=ca;if(Ei(i,e),Ti(e),c&512&&(On||r===null||Ma(r,r.return)),c&4){var m=r!==null?r.memoizedState:null;if(c=e.memoizedState,r===null)if(c===null)if(e.stateNode===null){t:{c=e.type,r=e.memoizedProps,h=h.ownerDocument||h;e:switch(c){case"title":m=h.getElementsByTagName("title")[0],(!m||m[xa]||m[Bn]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=h.createElement(c),h.head.insertBefore(m,h.querySelector("head > title"))),ai(m,c,r),m[Bn]=e,Tn(m),c=m;break t;case"link":var M=Y_("link","href",h).get(c+(r.href||""));if(M){for(var L=0;L<M.length;L++)if(m=M[L],m.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&m.getAttribute("rel")===(r.rel==null?null:r.rel)&&m.getAttribute("title")===(r.title==null?null:r.title)&&m.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){M.splice(L,1);break e}}m=h.createElement(c),ai(m,c,r),h.head.appendChild(m);break;case"meta":if(M=Y_("meta","content",h).get(c+(r.content||""))){for(L=0;L<M.length;L++)if(m=M[L],m.getAttribute("content")===(r.content==null?null:""+r.content)&&m.getAttribute("name")===(r.name==null?null:r.name)&&m.getAttribute("property")===(r.property==null?null:r.property)&&m.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&m.getAttribute("charset")===(r.charSet==null?null:r.charSet)){M.splice(L,1);break e}}m=h.createElement(c),ai(m,c,r),h.head.appendChild(m);break;default:throw Error(a(468,c))}m[Bn]=e,Tn(m),c=m}e.stateNode=c}else K_(h,e.type,e.stateNode);else e.stateNode=q_(h,c,e.memoizedProps);else m!==c?(m===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):m.count--,c===null?K_(h,e.type,e.stateNode):q_(h,c,e.memoizedProps)):c===null&&e.stateNode!==null&&cd(e,e.memoizedProps,r.memoizedProps)}break;case 27:Ei(i,e),Ti(e),c&512&&(On||r===null||Ma(r,r.return)),r!==null&&c&4&&cd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(Ei(i,e),Ti(e),c&512&&(On||r===null||Ma(r,r.return)),e.flags&32){h=e.stateNode;try{Si(h,"")}catch(Jt){en(e,e.return,Jt)}}c&4&&e.stateNode!=null&&(h=e.memoizedProps,cd(e,h,r!==null?r.memoizedProps:h)),c&1024&&(hd=!0);break;case 6:if(Ei(i,e),Ti(e),c&4){if(e.stateNode===null)throw Error(a(162));c=e.memoizedProps,r=e.stateNode;try{r.nodeValue=c}catch(Jt){en(e,e.return,Jt)}}break;case 3:if(bu=null,h=ca,ca=Su(i.containerInfo),Ei(i,e),ca=h,Ti(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{so(i.containerInfo)}catch(Jt){en(e,e.return,Jt)}hd&&(hd=!1,Kv(e));break;case 4:c=ca,ca=Su(e.stateNode.containerInfo),Ei(i,e),Ti(e),ca=c;break;case 12:Ei(i,e),Ti(e);break;case 31:Ei(i,e),Ti(e),c&4&&(c=e.updateQueue,c!==null&&(e.updateQueue=null,ou(e,c)));break;case 13:Ei(i,e),Ti(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(cu=Q()),c&4&&(c=e.updateQueue,c!==null&&(e.updateQueue=null,ou(e,c)));break;case 22:h=e.memoizedState!==null;var q=r!==null&&r.memoizedState!==null,ct=Xa,yt=On;if(Xa=ct||h,On=yt||q,Ei(i,e),On=yt,Xa=ct,Ti(e),c&8192)t:for(i=e.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,h&&(r===null||q||Xa||On||fr(e)),r=null,i=e;;){if(i.tag===5||i.tag===26){if(r===null){q=r=i;try{if(m=q.stateNode,h)M=m.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{L=q.stateNode;var Tt=q.memoizedProps.style,ut=Tt!=null&&Tt.hasOwnProperty("display")?Tt.display:null;L.style.display=ut==null||typeof ut=="boolean"?"":(""+ut).trim()}}catch(Jt){en(q,q.return,Jt)}}}else if(i.tag===6){if(r===null){q=i;try{q.stateNode.nodeValue=h?"":q.memoizedProps}catch(Jt){en(q,q.return,Jt)}}}else if(i.tag===18){if(r===null){q=i;try{var pt=q.stateNode;h?z_(pt,!0):z_(q.stateNode,!1)}catch(Jt){en(q,q.return,Jt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;r===i&&(r=null),i=i.return}r===i&&(r=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=e.updateQueue,c!==null&&(r=c.retryQueue,r!==null&&(c.retryQueue=null,ou(e,r))));break;case 19:Ei(i,e),Ti(e),c&4&&(c=e.updateQueue,c!==null&&(e.updateQueue=null,ou(e,c)));break;case 30:break;case 21:break;default:Ei(i,e),Ti(e)}}function Ti(e){var i=e.flags;if(i&2){try{for(var r,c=e.return;c!==null;){if(Fv(c)){r=c;break}c=c.return}if(r==null)throw Error(a(160));switch(r.tag){case 27:var h=r.stateNode,m=ud(e);ru(e,m,h);break;case 5:var M=r.stateNode;r.flags&32&&(Si(M,""),r.flags&=-33);var L=ud(e);ru(e,L,M);break;case 3:case 4:var q=r.stateNode.containerInfo,ct=ud(e);fd(e,ct,q);break;default:throw Error(a(161))}}catch(yt){en(e,e.return,yt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function Kv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;Kv(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function qa(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Vv(e,i.alternate,i),i=i.sibling}function fr(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:bs(4,i,i.return),fr(i);break;case 1:Ma(i,i.return);var r=i.stateNode;typeof r.componentWillUnmount=="function"&&zv(i,i.return,r),fr(i);break;case 27:Ll(i.stateNode);case 26:case 5:Ma(i,i.return),fr(i);break;case 22:i.memoizedState===null&&fr(i);break;case 30:fr(i);break;default:fr(i)}e=e.sibling}}function Ya(e,i,r){for(r=r&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,h=e,m=i,M=m.flags;switch(m.tag){case 0:case 11:case 15:Ya(h,m,r),Ml(4,m);break;case 1:if(Ya(h,m,r),c=m,h=c.stateNode,typeof h.componentDidMount=="function")try{h.componentDidMount()}catch(ct){en(c,c.return,ct)}if(c=m,h=c.updateQueue,h!==null){var L=c.stateNode;try{var q=h.shared.hiddenCallbacks;if(q!==null)for(h.shared.hiddenCallbacks=null,h=0;h<q.length;h++)Tg(q[h],L)}catch(ct){en(c,c.return,ct)}}r&&M&64&&Iv(m),bl(m,m.return);break;case 27:Gv(m);case 26:case 5:Ya(h,m,r),r&&c===null&&M&4&&Bv(m),bl(m,m.return);break;case 12:Ya(h,m,r);break;case 31:Ya(h,m,r),r&&M&4&&Wv(h,m);break;case 13:Ya(h,m,r),r&&M&4&&qv(h,m);break;case 22:m.memoizedState===null&&Ya(h,m,r),bl(m,m.return);break;case 30:break;default:Ya(h,m,r)}i=i.sibling}}function dd(e,i){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&cl(r))}function pd(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&cl(e))}function ua(e,i,r,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Zv(e,i,r,c),i=i.sibling}function Zv(e,i,r,c){var h=i.flags;switch(i.tag){case 0:case 11:case 15:ua(e,i,r,c),h&2048&&Ml(9,i);break;case 1:ua(e,i,r,c);break;case 3:ua(e,i,r,c),h&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&cl(e)));break;case 12:if(h&2048){ua(e,i,r,c),e=i.stateNode;try{var m=i.memoizedProps,M=m.id,L=m.onPostCommit;typeof L=="function"&&L(M,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(q){en(i,i.return,q)}}else ua(e,i,r,c);break;case 31:ua(e,i,r,c);break;case 13:ua(e,i,r,c);break;case 23:break;case 22:m=i.stateNode,M=i.alternate,i.memoizedState!==null?m._visibility&2?ua(e,i,r,c):El(e,i):m._visibility&2?ua(e,i,r,c):(m._visibility|=2,Kr(e,i,r,c,(i.subtreeFlags&10256)!==0||!1)),h&2048&&dd(M,i);break;case 24:ua(e,i,r,c),h&2048&&pd(i.alternate,i);break;default:ua(e,i,r,c)}}function Kr(e,i,r,c,h){for(h=h&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var m=e,M=i,L=r,q=c,ct=M.flags;switch(M.tag){case 0:case 11:case 15:Kr(m,M,L,q,h),Ml(8,M);break;case 23:break;case 22:var yt=M.stateNode;M.memoizedState!==null?yt._visibility&2?Kr(m,M,L,q,h):El(m,M):(yt._visibility|=2,Kr(m,M,L,q,h)),h&&ct&2048&&dd(M.alternate,M);break;case 24:Kr(m,M,L,q,h),h&&ct&2048&&pd(M.alternate,M);break;default:Kr(m,M,L,q,h)}i=i.sibling}}function El(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=e,c=i,h=c.flags;switch(c.tag){case 22:El(r,c),h&2048&&dd(c.alternate,c);break;case 24:El(r,c),h&2048&&pd(c.alternate,c);break;default:El(r,c)}i=i.sibling}}var Tl=8192;function Zr(e,i,r){if(e.subtreeFlags&Tl)for(e=e.child;e!==null;)Qv(e,i,r),e=e.sibling}function Qv(e,i,r){switch(e.tag){case 26:Zr(e,i,r),e.flags&Tl&&e.memoizedState!==null&&cb(r,ca,e.memoizedState,e.memoizedProps);break;case 5:Zr(e,i,r);break;case 3:case 4:var c=ca;ca=Su(e.stateNode.containerInfo),Zr(e,i,r),ca=c;break;case 22:e.memoizedState===null&&(c=e.alternate,c!==null&&c.memoizedState!==null?(c=Tl,Tl=16777216,Zr(e,i,r),Tl=c):Zr(e,i,r));break;default:Zr(e,i,r)}}function Jv(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function Al(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var c=i[r];Zn=c,$v(c,e)}Jv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)jv(e),e=e.sibling}function jv(e){switch(e.tag){case 0:case 11:case 15:Al(e),e.flags&2048&&bs(9,e,e.return);break;case 3:Al(e);break;case 12:Al(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,lu(e)):Al(e);break;default:Al(e)}}function lu(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var c=i[r];Zn=c,$v(c,e)}Jv(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:bs(8,i,i.return),lu(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,lu(i));break;default:lu(i)}e=e.sibling}}function $v(e,i){for(;Zn!==null;){var r=Zn;switch(r.tag){case 0:case 11:case 15:bs(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var c=r.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:cl(r.memoizedState.cache)}if(c=r.child,c!==null)c.return=r,Zn=c;else t:for(r=e;Zn!==null;){c=Zn;var h=c.sibling,m=c.return;if(kv(c),c===r){Zn=null;break t}if(h!==null){h.return=m,Zn=h;break t}Zn=m}}}var EM={getCacheForType:function(e){var i=ni(Dn),r=i.data.get(e);return r===void 0&&(r=e(),i.data.set(e,r)),r},cacheSignal:function(){return ni(Dn).controller.signal}},TM=typeof WeakMap=="function"?WeakMap:Map,Ye=0,ln=null,Ce=null,De=0,tn=0,Oi=null,Es=!1,Qr=!1,md=!1,Ka=0,Mn=0,Ts=0,hr=0,gd=0,Pi=0,Jr=0,wl=null,Ai=null,vd=!1,cu=0,t_=0,uu=1/0,fu=null,As=null,Gn=0,ws=null,jr=null,Za=0,_d=0,xd=null,e_=null,Rl=0,yd=null;function Ii(){return(Ye&2)!==0&&De!==0?De&-De:z.T!==null?Ad():aa()}function n_(){if(Pi===0)if((De&536870912)===0||Pe){var e=Ut;Ut<<=1,(Ut&3932160)===0&&(Ut=262144),Pi=e}else Pi=536870912;return e=Li.current,e!==null&&(e.flags|=32),Pi}function wi(e,i,r){(e===ln&&(tn===2||tn===9)||e.cancelPendingCommit!==null)&&($r(e,0),Rs(e,De,Pi,!1)),de(e,r),((Ye&2)===0||e!==ln)&&(e===ln&&((Ye&2)===0&&(hr|=r),Mn===4&&Rs(e,De,Pi,!1)),ba(e))}function i_(e,i,r){if((Ye&6)!==0)throw Error(a(327));var c=!r&&(i&127)===0&&(i&e.expiredLanes)===0||Lt(e,i),h=c?RM(e,i):Md(e,i,!0),m=c;do{if(h===0){Qr&&!c&&Rs(e,i,0,!1);break}else{if(r=e.current.alternate,m&&!AM(r)){h=Md(e,i,!1),m=!1;continue}if(h===2){if(m=i,e.errorRecoveryDisabledLanes&m)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;t:{var L=e;h=wl;var q=L.current.memoizedState.isDehydrated;if(q&&($r(L,M).flags|=256),M=Md(L,M,!1),M!==2){if(md&&!q){L.errorRecoveryDisabledLanes|=m,hr|=m,h=4;break t}m=Ai,Ai=h,m!==null&&(Ai===null?Ai=m:Ai.push.apply(Ai,m))}h=M}if(m=!1,h!==2)continue}}if(h===1){$r(e,0),Rs(e,i,0,!0);break}t:{switch(c=e,m=h,m){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Rs(c,i,Pi,!Es);break t;case 2:Ai=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(h=cu+300-Q(),10<h)){if(Rs(c,i,Pi,!Es),mt(c,0,!0)!==0)break t;Za=i,c.timeoutHandle=O_(a_.bind(null,c,r,Ai,fu,vd,i,Pi,hr,Jr,Es,m,"Throttled",-0,0),h);break t}a_(c,r,Ai,fu,vd,i,Pi,hr,Jr,Es,m,null,-0,0)}}break}while(!0);ba(e)}function a_(e,i,r,c,h,m,M,L,q,ct,yt,Tt,ut,pt){if(e.timeoutHandle=-1,Tt=i.subtreeFlags,Tt&8192||(Tt&16785408)===16785408){Tt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:He},Qv(i,m,Tt);var Jt=(m&62914560)===m?cu-Q():(m&4194048)===m?t_-Q():0;if(Jt=ub(Tt,Jt),Jt!==null){Za=m,e.cancelPendingCommit=Jt(h_.bind(null,e,i,m,r,c,h,M,L,q,yt,Tt,null,ut,pt)),Rs(e,m,M,!ct);return}}h_(e,i,m,r,c,h,M,L,q)}function AM(e){for(var i=e;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var c=0;c<r.length;c++){var h=r[c],m=h.getSnapshot;h=h.value;try{if(!Ni(m(),h))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Rs(e,i,r,c){i&=~gd,i&=~hr,e.suspendedLanes|=i,e.pingedLanes&=~i,c&&(e.warmLanes|=i),c=e.expirationTimes;for(var h=i;0<h;){var m=31-gt(h),M=1<<m;c[m]=-1,h&=~M}r!==0&&ne(e,r,i)}function hu(){return(Ye&6)===0?(Cl(0),!1):!0}function Sd(){if(Ce!==null){if(tn===0)var e=Ce.return;else e=Ce,Ba=ir=null,zh(e),kr=null,fl=0,e=Ce;for(;e!==null;)Pv(e.alternate,e),e=e.return;Ce=null}}function $r(e,i){var r=e.timeoutHandle;r!==-1&&(e.timeoutHandle=-1,qM(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Za=0,Sd(),ln=e,Ce=r=Ia(e.current,null),De=i,tn=0,Oi=null,Es=!1,Qr=Lt(e,i),md=!1,Jr=Pi=gd=hr=Ts=Mn=0,Ai=wl=null,vd=!1,(i&8)!==0&&(i|=i&32);var c=e.entangledLanes;if(c!==0)for(e=e.entanglements,c&=i;0<c;){var h=31-gt(c),m=1<<h;i|=e[h],c&=~m}return Ka=i,Uc(),r}function s_(e,i){ve=null,z.H=xl,i===Vr||i===Hc?(i=Sg(),tn=3):i===Th?(i=Sg(),tn=4):tn=i===$h?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Oi=i,Ce===null&&(Mn=1,eu(e,qi(i,e.current)))}function r_(){var e=Li.current;return e===null?!0:(De&4194048)===De?Qi===null:(De&62914560)===De||(De&536870912)!==0?e===Qi:!1}function o_(){var e=z.H;return z.H=xl,e===null?xl:e}function l_(){var e=z.A;return z.A=EM,e}function du(){Mn=4,Es||(De&4194048)!==De&&Li.current!==null||(Qr=!0),(Ts&134217727)===0&&(hr&134217727)===0||ln===null||Rs(ln,De,Pi,!1)}function Md(e,i,r){var c=Ye;Ye|=2;var h=o_(),m=l_();(ln!==e||De!==i)&&(fu=null,$r(e,i)),i=!1;var M=Mn;t:do try{if(tn!==0&&Ce!==null){var L=Ce,q=Oi;switch(tn){case 8:Sd(),M=6;break t;case 3:case 2:case 9:case 6:Li.current===null&&(i=!0);var ct=tn;if(tn=0,Oi=null,to(e,L,q,ct),r&&Qr){M=0;break t}break;default:ct=tn,tn=0,Oi=null,to(e,L,q,ct)}}wM(),M=Mn;break}catch(yt){s_(e,yt)}while(!0);return i&&e.shellSuspendCounter++,Ba=ir=null,Ye=c,z.H=h,z.A=m,Ce===null&&(ln=null,De=0,Uc()),M}function wM(){for(;Ce!==null;)c_(Ce)}function RM(e,i){var r=Ye;Ye|=2;var c=o_(),h=l_();ln!==e||De!==i?(fu=null,uu=Q()+500,$r(e,i)):Qr=Lt(e,i);t:do try{if(tn!==0&&Ce!==null){i=Ce;var m=Oi;e:switch(tn){case 1:tn=0,Oi=null,to(e,i,m,1);break;case 2:case 9:if(xg(m)){tn=0,Oi=null,u_(i);break}i=function(){tn!==2&&tn!==9||ln!==e||(tn=7),ba(e)},m.then(i,i);break t;case 3:tn=7;break t;case 4:tn=5;break t;case 7:xg(m)?(tn=0,Oi=null,u_(i)):(tn=0,Oi=null,to(e,i,m,7));break;case 5:var M=null;switch(Ce.tag){case 26:M=Ce.memoizedState;case 5:case 27:var L=Ce;if(M?Z_(M):L.stateNode.complete){tn=0,Oi=null;var q=L.sibling;if(q!==null)Ce=q;else{var ct=L.return;ct!==null?(Ce=ct,pu(ct)):Ce=null}break e}}tn=0,Oi=null,to(e,i,m,5);break;case 6:tn=0,Oi=null,to(e,i,m,6);break;case 8:Sd(),Mn=6;break t;default:throw Error(a(462))}}CM();break}catch(yt){s_(e,yt)}while(!0);return Ba=ir=null,z.H=c,z.A=h,Ye=r,Ce!==null?0:(ln=null,De=0,Uc(),Mn)}function CM(){for(;Ce!==null&&!pn();)c_(Ce)}function c_(e){var i=Uv(e.alternate,e,Ka);e.memoizedProps=e.pendingProps,i===null?pu(e):Ce=i}function u_(e){var i=e,r=i.alternate;switch(i.tag){case 15:case 0:i=wv(r,i,i.pendingProps,i.type,void 0,De);break;case 11:i=wv(r,i,i.pendingProps,i.type.render,i.ref,De);break;case 5:zh(i);default:Pv(r,i),i=Ce=lg(i,Ka),i=Uv(r,i,Ka)}e.memoizedProps=e.pendingProps,i===null?pu(e):Ce=i}function to(e,i,r,c){Ba=ir=null,zh(i),kr=null,fl=0;var h=i.return;try{if(vM(e,h,i,r,De)){Mn=1,eu(e,qi(r,e.current)),Ce=null;return}}catch(m){if(h!==null)throw Ce=h,m;Mn=1,eu(e,qi(r,e.current)),Ce=null;return}i.flags&32768?(Pe||c===1?e=!0:Qr||(De&536870912)!==0?e=!1:(Es=e=!0,(c===2||c===9||c===3||c===6)&&(c=Li.current,c!==null&&c.tag===13&&(c.flags|=16384))),f_(i,e)):pu(i)}function pu(e){var i=e;do{if((i.flags&32768)!==0){f_(i,Es);return}e=i.return;var r=yM(i.alternate,i,Ka);if(r!==null){Ce=r;return}if(i=i.sibling,i!==null){Ce=i;return}Ce=i=e}while(i!==null);Mn===0&&(Mn=5)}function f_(e,i){do{var r=SM(e.alternate,e);if(r!==null){r.flags&=32767,Ce=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(e=e.sibling,e!==null)){Ce=e;return}Ce=e=r}while(e!==null);Mn=6,Ce=null}function h_(e,i,r,c,h,m,M,L,q){e.cancelPendingCommit=null;do mu();while(Gn!==0);if((Ye&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(m=i.lanes|i.childLanes,m|=uh,Nt(e,r,m,M,L,q),e===ln&&(Ce=ln=null,De=0),jr=i,ws=e,Za=r,_d=m,xd=h,e_=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,UM(Bt,function(){return v_(),null})):(e.callbackNode=null,e.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=z.T,z.T=null,h=H.p,H.p=2,M=Ye,Ye|=4;try{MM(e,i,r)}finally{Ye=M,H.p=h,z.T=c}}Gn=1,d_(),p_(),m_()}}function d_(){if(Gn===1){Gn=0;var e=ws,i=jr,r=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||r){r=z.T,z.T=null;var c=H.p;H.p=2;var h=Ye;Ye|=4;try{Yv(i,e);var m=Od,M=$0(e.containerInfo),L=m.focusedElem,q=m.selectionRange;if(M!==L&&L&&L.ownerDocument&&j0(L.ownerDocument.documentElement,L)){if(q!==null&&sh(L)){var ct=q.start,yt=q.end;if(yt===void 0&&(yt=ct),"selectionStart"in L)L.selectionStart=ct,L.selectionEnd=Math.min(yt,L.value.length);else{var Tt=L.ownerDocument||document,ut=Tt&&Tt.defaultView||window;if(ut.getSelection){var pt=ut.getSelection(),Jt=L.textContent.length,ce=Math.min(q.start,Jt),sn=q.end===void 0?ce:Math.min(q.end,Jt);!pt.extend&&ce>sn&&(M=sn,sn=ce,ce=M);var tt=J0(L,ce),J=J0(L,sn);if(tt&&J&&(pt.rangeCount!==1||pt.anchorNode!==tt.node||pt.anchorOffset!==tt.offset||pt.focusNode!==J.node||pt.focusOffset!==J.offset)){var lt=Tt.createRange();lt.setStart(tt.node,tt.offset),pt.removeAllRanges(),ce>sn?(pt.addRange(lt),pt.extend(J.node,J.offset)):(lt.setEnd(J.node,J.offset),pt.addRange(lt))}}}}for(Tt=[],pt=L;pt=pt.parentNode;)pt.nodeType===1&&Tt.push({element:pt,left:pt.scrollLeft,top:pt.scrollTop});for(typeof L.focus=="function"&&L.focus(),L=0;L<Tt.length;L++){var bt=Tt[L];bt.element.scrollLeft=bt.left,bt.element.scrollTop=bt.top}}wu=!!Ud,Od=Ud=null}finally{Ye=h,H.p=c,z.T=r}}e.current=i,Gn=2}}function p_(){if(Gn===2){Gn=0;var e=ws,i=jr,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=z.T,z.T=null;var c=H.p;H.p=2;var h=Ye;Ye|=4;try{Vv(e,i.alternate,i)}finally{Ye=h,H.p=c,z.T=r}}Gn=3}}function m_(){if(Gn===4||Gn===3){Gn=0,gn();var e=ws,i=jr,r=Za,c=e_;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Gn=5:(Gn=0,jr=ws=null,g_(e,e.pendingLanes));var h=e.pendingLanes;if(h===0&&(As=null),xn(r),i=i.stateNode,nt&&typeof nt.onCommitFiberRoot=="function")try{nt.onCommitFiberRoot(C,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=z.T,h=H.p,H.p=2,z.T=null;try{for(var m=e.onRecoverableError,M=0;M<c.length;M++){var L=c[M];m(L.value,{componentStack:L.stack})}}finally{z.T=i,H.p=h}}(Za&3)!==0&&mu(),ba(e),h=e.pendingLanes,(r&261930)!==0&&(h&42)!==0?e===yd?Rl++:(Rl=0,yd=e):Rl=0,Cl(0)}}function g_(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,cl(i)))}function mu(){return d_(),p_(),m_(),v_()}function v_(){if(Gn!==5)return!1;var e=ws,i=_d;_d=0;var r=xn(Za),c=z.T,h=H.p;try{H.p=32>r?32:r,z.T=null,r=xd,xd=null;var m=ws,M=Za;if(Gn=0,jr=ws=null,Za=0,(Ye&6)!==0)throw Error(a(331));var L=Ye;if(Ye|=4,jv(m.current),Zv(m,m.current,M,r),Ye=L,Cl(0,!1),nt&&typeof nt.onPostCommitFiberRoot=="function")try{nt.onPostCommitFiberRoot(C,m)}catch{}return!0}finally{H.p=h,z.T=c,g_(e,i)}}function __(e,i,r){i=qi(r,i),i=jh(e.stateNode,i,2),e=ys(e,i,2),e!==null&&(de(e,2),ba(e))}function en(e,i,r){if(e.tag===3)__(e,e,r);else for(;i!==null;){if(i.tag===3){__(i,e,r);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(As===null||!As.has(c))){e=qi(r,e),r=xv(2),c=ys(i,r,2),c!==null&&(yv(r,c,i,e),de(c,2),ba(c));break}}i=i.return}}function bd(e,i,r){var c=e.pingCache;if(c===null){c=e.pingCache=new TM;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(r)||(md=!0,h.add(r),e=NM.bind(null,e,i,r),i.then(e,e))}function NM(e,i,r){var c=e.pingCache;c!==null&&c.delete(i),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,ln===e&&(De&r)===r&&(Mn===4||Mn===3&&(De&62914560)===De&&300>Q()-cu?(Ye&2)===0&&$r(e,0):gd|=r,Jr===De&&(Jr=0)),ba(e)}function x_(e,i){i===0&&(i=Ot()),e=tr(e,i),e!==null&&(de(e,i),ba(e))}function DM(e){var i=e.memoizedState,r=0;i!==null&&(r=i.retryLane),x_(e,r)}function LM(e,i){var r=0;switch(e.tag){case 31:case 13:var c=e.stateNode,h=e.memoizedState;h!==null&&(r=h.retryLane);break;case 19:c=e.stateNode;break;case 22:c=e.stateNode._retryCache;break;default:throw Error(a(314))}c!==null&&c.delete(i),x_(e,r)}function UM(e,i){return ye(e,i)}var gu=null,eo=null,Ed=!1,vu=!1,Td=!1,Cs=0;function ba(e){e!==eo&&e.next===null&&(eo===null?gu=eo=e:eo=eo.next=e),vu=!0,Ed||(Ed=!0,PM())}function Cl(e,i){if(!Td&&vu){Td=!0;do for(var r=!1,c=gu;c!==null;){if(e!==0){var h=c.pendingLanes;if(h===0)var m=0;else{var M=c.suspendedLanes,L=c.pingedLanes;m=(1<<31-gt(42|e)+1)-1,m&=h&~(M&~L),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(r=!0,b_(c,m))}else m=De,m=mt(c,c===ln?m:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(m&3)===0||Lt(c,m)||(r=!0,b_(c,m));c=c.next}while(r);Td=!1}}function OM(){y_()}function y_(){vu=Ed=!1;var e=0;Cs!==0&&WM()&&(e=Cs);for(var i=Q(),r=null,c=gu;c!==null;){var h=c.next,m=S_(c,i);m===0?(c.next=null,r===null?gu=h:r.next=h,h===null&&(eo=r)):(r=c,(e!==0||(m&3)!==0)&&(vu=!0)),c=h}Gn!==0&&Gn!==5||Cl(e),Cs!==0&&(Cs=0)}function S_(e,i){for(var r=e.suspendedLanes,c=e.pingedLanes,h=e.expirationTimes,m=e.pendingLanes&-62914561;0<m;){var M=31-gt(m),L=1<<M,q=h[M];q===-1?((L&r)===0||(L&c)!==0)&&(h[M]=Dt(L,i)):q<=i&&(e.expiredLanes|=L),m&=~L}if(i=ln,r=De,r=mt(e,e===i?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),c=e.callbackNode,r===0||e===i&&(tn===2||tn===9)||e.cancelPendingCommit!==null)return c!==null&&c!==null&&Re(c),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||Lt(e,r)){if(i=r&-r,i===e.callbackPriority)return i;switch(c!==null&&Re(c),xn(r)){case 2:case 8:r=on;break;case 32:r=Bt;break;case 268435456:r=re;break;default:r=Bt}return c=M_.bind(null,e),r=ye(r,c),e.callbackPriority=i,e.callbackNode=r,i}return c!==null&&c!==null&&Re(c),e.callbackPriority=2,e.callbackNode=null,2}function M_(e,i){if(Gn!==0&&Gn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(mu()&&e.callbackNode!==r)return null;var c=De;return c=mt(e,e===ln?c:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),c===0?null:(i_(e,c,i),S_(e,Q()),e.callbackNode!=null&&e.callbackNode===r?M_.bind(null,e):null)}function b_(e,i){if(mu())return null;i_(e,i,!0)}function PM(){YM(function(){(Ye&6)!==0?ye(Ve,OM):y_()})}function Ad(){if(Cs===0){var e=Gr;e===0&&(e=xt,xt<<=1,(xt&261888)===0&&(xt=256)),Cs=e}return Cs}function E_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:li(""+e)}function T_(e,i){var r=i.ownerDocument.createElement("input");return r.name=i.name,r.value=i.value,e.id&&r.setAttribute("form",e.id),i.parentNode.insertBefore(r,i),e=new FormData(e),r.parentNode.removeChild(r),e}function IM(e,i,r,c,h){if(i==="submit"&&r&&r.stateNode===h){var m=E_((h[ti]||null).action),M=c.submitter;M&&(i=(i=M[ti]||null)?E_(i.formAction):M.getAttribute("formAction"),i!==null&&(m=i,M=null));var L=new Cc("action","action",null,c,h);e.push({event:L,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(Cs!==0){var q=M?T_(h,M):new FormData(h);qh(r,{pending:!0,data:q,method:h.method,action:m},null,q)}}else typeof m=="function"&&(L.preventDefault(),q=M?T_(h,M):new FormData(h),qh(r,{pending:!0,data:q,method:h.method,action:m},m,q))},currentTarget:h}]})}}for(var wd=0;wd<ch.length;wd++){var Rd=ch[wd],zM=Rd.toLowerCase(),BM=Rd[0].toUpperCase()+Rd.slice(1);la(zM,"on"+BM)}la(ng,"onAnimationEnd"),la(ig,"onAnimationIteration"),la(ag,"onAnimationStart"),la("dblclick","onDoubleClick"),la("focusin","onFocus"),la("focusout","onBlur"),la(tM,"onTransitionRun"),la(eM,"onTransitionStart"),la(nM,"onTransitionCancel"),la(sg,"onTransitionEnd"),Ua("onMouseEnter",["mouseout","mouseover"]),Ua("onMouseLeave",["mouseout","mouseover"]),Ua("onPointerEnter",["pointerout","pointerover"]),Ua("onPointerLeave",["pointerout","pointerover"]),La("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),La("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),La("onBeforeInput",["compositionend","keypress","textInput","paste"]),La("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),La("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),La("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),FM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Nl));function A_(e,i){i=(i&4)!==0;for(var r=0;r<e.length;r++){var c=e[r],h=c.event;c=c.listeners;t:{var m=void 0;if(i)for(var M=c.length-1;0<=M;M--){var L=c[M],q=L.instance,ct=L.currentTarget;if(L=L.listener,q!==m&&h.isPropagationStopped())break t;m=L,h.currentTarget=ct;try{m(h)}catch(yt){Lc(yt)}h.currentTarget=null,m=q}else for(M=0;M<c.length;M++){if(L=c[M],q=L.instance,ct=L.currentTarget,L=L.listener,q!==m&&h.isPropagationStopped())break t;m=L,h.currentTarget=ct;try{m(h)}catch(yt){Lc(yt)}h.currentTarget=null,m=q}}}}function Ne(e,i){var r=i[sa];r===void 0&&(r=i[sa]=new Set);var c=e+"__bubble";r.has(c)||(w_(i,e,2,!1),r.add(c))}function Cd(e,i,r){var c=0;i&&(c|=4),w_(r,e,c,i)}var _u="_reactListening"+Math.random().toString(36).slice(2);function Nd(e){if(!e[_u]){e[_u]=!0,Ec.forEach(function(r){r!=="selectionchange"&&(FM.has(r)||Cd(r,!1,e),Cd(r,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[_u]||(i[_u]=!0,Cd("selectionchange",!1,i))}}function w_(e,i,r,c){switch(nx(i)){case 2:var h=db;break;case 8:h=pb;break;default:h=Wd}r=h.bind(null,i,r,e),h=void 0,!Qf||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?e.addEventListener(i,r,{capture:!0,passive:h}):e.addEventListener(i,r,!0):h!==void 0?e.addEventListener(i,r,{passive:h}):e.addEventListener(i,r,!1)}function Dd(e,i,r,c,h){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)t:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var L=c.stateNode.containerInfo;if(L===h)break;if(M===4)for(M=c.return;M!==null;){var q=M.tag;if((q===3||q===4)&&M.stateNode.containerInfo===h)return;M=M.return}for(;L!==null;){if(M=Na(L),M===null)return;if(q=M.tag,q===5||q===6||q===26||q===27){c=m=M;continue t}L=L.parentNode}}c=c.return}L0(function(){var ct=m,yt=Ci(r),Tt=[];t:{var ut=rg.get(e);if(ut!==void 0){var pt=Cc,Jt=e;switch(e){case"keypress":if(wc(r)===0)break t;case"keydown":case"keyup":pt=LS;break;case"focusin":Jt="focus",pt=th;break;case"focusout":Jt="blur",pt=th;break;case"beforeblur":case"afterblur":pt=th;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":pt=P0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":pt=yS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":pt=PS;break;case ng:case ig:case ag:pt=bS;break;case sg:pt=zS;break;case"scroll":case"scrollend":pt=_S;break;case"wheel":pt=FS;break;case"copy":case"cut":case"paste":pt=TS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":pt=z0;break;case"toggle":case"beforetoggle":pt=HS}var ce=(i&4)!==0,sn=!ce&&(e==="scroll"||e==="scrollend"),tt=ce?ut!==null?ut+"Capture":null:ut;ce=[];for(var J=ct,lt;J!==null;){var bt=J;if(lt=bt.stateNode,bt=bt.tag,bt!==5&&bt!==26&&bt!==27||lt===null||tt===null||(bt=jo(J,tt),bt!=null&&ce.push(Dl(J,bt,lt))),sn)break;J=J.return}0<ce.length&&(ut=new pt(ut,Jt,null,r,yt),Tt.push({event:ut,listeners:ce}))}}if((i&7)===0){t:{if(ut=e==="mouseover"||e==="pointerover",pt=e==="mouseout"||e==="pointerout",ut&&r!==yn&&(Jt=r.relatedTarget||r.fromElement)&&(Na(Jt)||Jt[Ca]))break t;if((pt||ut)&&(ut=yt.window===yt?yt:(ut=yt.ownerDocument)?ut.defaultView||ut.parentWindow:window,pt?(Jt=r.relatedTarget||r.toElement,pt=ct,Jt=Jt?Na(Jt):null,Jt!==null&&(sn=l(Jt),ce=Jt.tag,Jt!==sn||ce!==5&&ce!==27&&ce!==6)&&(Jt=null)):(pt=null,Jt=ct),pt!==Jt)){if(ce=P0,bt="onMouseLeave",tt="onMouseEnter",J="mouse",(e==="pointerout"||e==="pointerover")&&(ce=z0,bt="onPointerLeave",tt="onPointerEnter",J="pointer"),sn=pt==null?ut:Zs(pt),lt=Jt==null?ut:Zs(Jt),ut=new ce(bt,J+"leave",pt,r,yt),ut.target=sn,ut.relatedTarget=lt,bt=null,Na(yt)===ct&&(ce=new ce(tt,J+"enter",Jt,r,yt),ce.target=lt,ce.relatedTarget=sn,bt=ce),sn=bt,pt&&Jt)e:{for(ce=GM,tt=pt,J=Jt,lt=0,bt=tt;bt;bt=ce(bt))lt++;bt=0;for(var ae=J;ae;ae=ce(ae))bt++;for(;0<lt-bt;)tt=ce(tt),lt--;for(;0<bt-lt;)J=ce(J),bt--;for(;lt--;){if(tt===J||J!==null&&tt===J.alternate){ce=tt;break e}tt=ce(tt),J=ce(J)}ce=null}else ce=null;pt!==null&&R_(Tt,ut,pt,ce,!1),Jt!==null&&sn!==null&&R_(Tt,sn,Jt,ce,!0)}}t:{if(ut=ct?Zs(ct):window,pt=ut.nodeName&&ut.nodeName.toLowerCase(),pt==="select"||pt==="input"&&ut.type==="file")var ke=W0;else if(k0(ut))if(q0)ke=JS;else{ke=ZS;var ee=KS}else pt=ut.nodeName,!pt||pt.toLowerCase()!=="input"||ut.type!=="checkbox"&&ut.type!=="radio"?ct&&oa(ct.elementType)&&(ke=W0):ke=QS;if(ke&&(ke=ke(e,ct))){X0(Tt,ke,r,yt);break t}ee&&ee(e,ut,ct),e==="focusout"&&ct&&ut.type==="number"&&ct.memoizedProps.value!=null&&Nn(ut,"number",ut.value)}switch(ee=ct?Zs(ct):window,e){case"focusin":(k0(ee)||ee.contentEditable==="true")&&(Lr=ee,rh=ct,rl=null);break;case"focusout":rl=rh=Lr=null;break;case"mousedown":oh=!0;break;case"contextmenu":case"mouseup":case"dragend":oh=!1,tg(Tt,r,yt);break;case"selectionchange":if($S)break;case"keydown":case"keyup":tg(Tt,r,yt)}var xe;if(nh)t:{switch(e){case"compositionstart":var Le="onCompositionStart";break t;case"compositionend":Le="onCompositionEnd";break t;case"compositionupdate":Le="onCompositionUpdate";break t}Le=void 0}else Dr?H0(e,r)&&(Le="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Le="onCompositionStart");Le&&(B0&&r.locale!=="ko"&&(Dr||Le!=="onCompositionStart"?Le==="onCompositionEnd"&&Dr&&(xe=U0()):(ds=yt,Jf="value"in ds?ds.value:ds.textContent,Dr=!0)),ee=xu(ct,Le),0<ee.length&&(Le=new I0(Le,e,null,r,yt),Tt.push({event:Le,listeners:ee}),xe?Le.data=xe:(xe=V0(r),xe!==null&&(Le.data=xe)))),(xe=kS?XS(e,r):WS(e,r))&&(Le=xu(ct,"onBeforeInput"),0<Le.length&&(ee=new I0("onBeforeInput","beforeinput",null,r,yt),Tt.push({event:ee,listeners:Le}),ee.data=xe)),IM(Tt,e,ct,r,yt)}A_(Tt,i)})}function Dl(e,i,r){return{instance:e,listener:i,currentTarget:r}}function xu(e,i){for(var r=i+"Capture",c=[];e!==null;){var h=e,m=h.stateNode;if(h=h.tag,h!==5&&h!==26&&h!==27||m===null||(h=jo(e,r),h!=null&&c.unshift(Dl(e,h,m)),h=jo(e,i),h!=null&&c.push(Dl(e,h,m))),e.tag===3)return c;e=e.return}return[]}function GM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function R_(e,i,r,c,h){for(var m=i._reactName,M=[];r!==null&&r!==c;){var L=r,q=L.alternate,ct=L.stateNode;if(L=L.tag,q!==null&&q===c)break;L!==5&&L!==26&&L!==27||ct===null||(q=ct,h?(ct=jo(r,m),ct!=null&&M.unshift(Dl(r,ct,q))):h||(ct=jo(r,m),ct!=null&&M.push(Dl(r,ct,q)))),r=r.return}M.length!==0&&e.push({event:i,listeners:M})}var HM=/\r\n?/g,VM=/\u0000|\uFFFD/g;function C_(e){return(typeof e=="string"?e:""+e).replace(HM,`
`).replace(VM,"")}function N_(e,i){return i=C_(i),C_(e)===i}function an(e,i,r,c,h,m){switch(r){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||Si(e,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&Si(e,""+c);break;case"className":It(e,"class",c);break;case"tabIndex":It(e,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":It(e,r,c);break;case"style":ra(e,c,m);break;case"data":if(i!=="object"){It(e,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||r!=="href")){e.removeAttribute(r);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){e.removeAttribute(r);break}c=li(""+c),e.setAttribute(r,c);break;case"action":case"formAction":if(typeof c=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(r==="formAction"?(i!=="input"&&an(e,i,"name",h.name,h,null),an(e,i,"formEncType",h.formEncType,h,null),an(e,i,"formMethod",h.formMethod,h,null),an(e,i,"formTarget",h.formTarget,h,null)):(an(e,i,"encType",h.encType,h,null),an(e,i,"method",h.method,h,null),an(e,i,"target",h.target,h,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){e.removeAttribute(r);break}c=li(""+c),e.setAttribute(r,c);break;case"onClick":c!=null&&(e.onclick=He);break;case"onScroll":c!=null&&Ne("scroll",e);break;case"onScrollEnd":c!=null&&Ne("scrollend",e);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(r=c.__html,r!=null){if(h.children!=null)throw Error(a(60));e.innerHTML=r}}break;case"multiple":e.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":e.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){e.removeAttribute("xlink:href");break}r=li(""+c),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?e.setAttribute(r,""+c):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":c===!0?e.setAttribute(r,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?e.setAttribute(r,c):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?e.setAttribute(r,c):e.removeAttribute(r);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?e.removeAttribute(r):e.setAttribute(r,c);break;case"popover":Ne("beforetoggle",e),Ne("toggle",e),rt(e,"popover",c);break;case"xlinkActuate":Wt(e,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":Wt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":Wt(e,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":Wt(e,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":Wt(e,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":Wt(e,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":Wt(e,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":Wt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":Wt(e,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":rt(e,"is",c);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=Oe.get(r)||r,rt(e,r,c))}}function Ld(e,i,r,c,h,m){switch(r){case"style":ra(e,c,m);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(r=c.__html,r!=null){if(h.children!=null)throw Error(a(60));e.innerHTML=r}}break;case"children":typeof c=="string"?Si(e,c):(typeof c=="number"||typeof c=="bigint")&&Si(e,""+c);break;case"onScroll":c!=null&&Ne("scroll",e);break;case"onScrollEnd":c!=null&&Ne("scrollend",e);break;case"onClick":c!=null&&(e.onclick=He);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Tc.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(h=r.endsWith("Capture"),i=r.slice(2,h?r.length-7:void 0),m=e[ti]||null,m=m!=null?m[r]:null,typeof m=="function"&&e.removeEventListener(i,m,h),typeof c=="function")){typeof m!="function"&&m!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(i,c,h);break t}r in e?e[r]=c:c===!0?e.setAttribute(r,""):rt(e,r,c)}}}function ai(e,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ne("error",e),Ne("load",e);var c=!1,h=!1,m;for(m in r)if(r.hasOwnProperty(m)){var M=r[m];if(M!=null)switch(m){case"src":c=!0;break;case"srcSet":h=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:an(e,i,m,M,r,null)}}h&&an(e,i,"srcSet",r.srcSet,r,null),c&&an(e,i,"src",r.src,r,null);return;case"input":Ne("invalid",e);var L=m=M=h=null,q=null,ct=null;for(c in r)if(r.hasOwnProperty(c)){var yt=r[c];if(yt!=null)switch(c){case"name":h=yt;break;case"type":M=yt;break;case"checked":q=yt;break;case"defaultChecked":ct=yt;break;case"value":m=yt;break;case"defaultValue":L=yt;break;case"children":case"dangerouslySetInnerHTML":if(yt!=null)throw Error(a(137,i));break;default:an(e,i,c,yt,r,null)}}Je(e,m,L,q,ct,M,h,!1);return;case"select":Ne("invalid",e),c=M=m=null;for(h in r)if(r.hasOwnProperty(h)&&(L=r[h],L!=null))switch(h){case"value":m=L;break;case"defaultValue":M=L;break;case"multiple":c=L;default:an(e,i,h,L,r,null)}i=m,r=M,e.multiple=!!c,i!=null?Yt(e,!!c,i,!1):r!=null&&Yt(e,!!c,r,!0);return;case"textarea":Ne("invalid",e),m=h=c=null;for(M in r)if(r.hasOwnProperty(M)&&(L=r[M],L!=null))switch(M){case"value":c=L;break;case"defaultValue":h=L;break;case"children":m=L;break;case"dangerouslySetInnerHTML":if(L!=null)throw Error(a(91));break;default:an(e,i,M,L,r,null)}ze(e,c,h,m);return;case"option":for(q in r)r.hasOwnProperty(q)&&(c=r[q],c!=null)&&(q==="selected"?e.selected=c&&typeof c!="function"&&typeof c!="symbol":an(e,i,q,c,r,null));return;case"dialog":Ne("beforetoggle",e),Ne("toggle",e),Ne("cancel",e),Ne("close",e);break;case"iframe":case"object":Ne("load",e);break;case"video":case"audio":for(c=0;c<Nl.length;c++)Ne(Nl[c],e);break;case"image":Ne("error",e),Ne("load",e);break;case"details":Ne("toggle",e);break;case"embed":case"source":case"link":Ne("error",e),Ne("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ct in r)if(r.hasOwnProperty(ct)&&(c=r[ct],c!=null))switch(ct){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:an(e,i,ct,c,r,null)}return;default:if(oa(i)){for(yt in r)r.hasOwnProperty(yt)&&(c=r[yt],c!==void 0&&Ld(e,i,yt,c,r,void 0));return}}for(L in r)r.hasOwnProperty(L)&&(c=r[L],c!=null&&an(e,i,L,c,r,null))}function kM(e,i,r,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var h=null,m=null,M=null,L=null,q=null,ct=null,yt=null;for(pt in r){var Tt=r[pt];if(r.hasOwnProperty(pt)&&Tt!=null)switch(pt){case"checked":break;case"value":break;case"defaultValue":q=Tt;default:c.hasOwnProperty(pt)||an(e,i,pt,null,c,Tt)}}for(var ut in c){var pt=c[ut];if(Tt=r[ut],c.hasOwnProperty(ut)&&(pt!=null||Tt!=null))switch(ut){case"type":m=pt;break;case"name":h=pt;break;case"checked":ct=pt;break;case"defaultChecked":yt=pt;break;case"value":M=pt;break;case"defaultValue":L=pt;break;case"children":case"dangerouslySetInnerHTML":if(pt!=null)throw Error(a(137,i));break;default:pt!==Tt&&an(e,i,ut,pt,c,Tt)}}Qe(e,M,L,q,ct,yt,m,h);return;case"select":pt=M=L=ut=null;for(m in r)if(q=r[m],r.hasOwnProperty(m)&&q!=null)switch(m){case"value":break;case"multiple":pt=q;default:c.hasOwnProperty(m)||an(e,i,m,null,c,q)}for(h in c)if(m=c[h],q=r[h],c.hasOwnProperty(h)&&(m!=null||q!=null))switch(h){case"value":ut=m;break;case"defaultValue":L=m;break;case"multiple":M=m;default:m!==q&&an(e,i,h,m,c,q)}i=L,r=M,c=pt,ut!=null?Yt(e,!!r,ut,!1):!!c!=!!r&&(i!=null?Yt(e,!!r,i,!0):Yt(e,!!r,r?[]:"",!1));return;case"textarea":pt=ut=null;for(L in r)if(h=r[L],r.hasOwnProperty(L)&&h!=null&&!c.hasOwnProperty(L))switch(L){case"value":break;case"children":break;default:an(e,i,L,null,c,h)}for(M in c)if(h=c[M],m=r[M],c.hasOwnProperty(M)&&(h!=null||m!=null))switch(M){case"value":ut=h;break;case"defaultValue":pt=h;break;case"children":break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(a(91));break;default:h!==m&&an(e,i,M,h,c,m)}Yn(e,ut,pt);return;case"option":for(var Jt in r)ut=r[Jt],r.hasOwnProperty(Jt)&&ut!=null&&!c.hasOwnProperty(Jt)&&(Jt==="selected"?e.selected=!1:an(e,i,Jt,null,c,ut));for(q in c)ut=c[q],pt=r[q],c.hasOwnProperty(q)&&ut!==pt&&(ut!=null||pt!=null)&&(q==="selected"?e.selected=ut&&typeof ut!="function"&&typeof ut!="symbol":an(e,i,q,ut,c,pt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ce in r)ut=r[ce],r.hasOwnProperty(ce)&&ut!=null&&!c.hasOwnProperty(ce)&&an(e,i,ce,null,c,ut);for(ct in c)if(ut=c[ct],pt=r[ct],c.hasOwnProperty(ct)&&ut!==pt&&(ut!=null||pt!=null))switch(ct){case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(a(137,i));break;default:an(e,i,ct,ut,c,pt)}return;default:if(oa(i)){for(var sn in r)ut=r[sn],r.hasOwnProperty(sn)&&ut!==void 0&&!c.hasOwnProperty(sn)&&Ld(e,i,sn,void 0,c,ut);for(yt in c)ut=c[yt],pt=r[yt],!c.hasOwnProperty(yt)||ut===pt||ut===void 0&&pt===void 0||Ld(e,i,yt,ut,c,pt);return}}for(var tt in r)ut=r[tt],r.hasOwnProperty(tt)&&ut!=null&&!c.hasOwnProperty(tt)&&an(e,i,tt,null,c,ut);for(Tt in c)ut=c[Tt],pt=r[Tt],!c.hasOwnProperty(Tt)||ut===pt||ut==null&&pt==null||an(e,i,Tt,ut,c,pt)}function D_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function XM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,r=performance.getEntriesByType("resource"),c=0;c<r.length;c++){var h=r[c],m=h.transferSize,M=h.initiatorType,L=h.duration;if(m&&L&&D_(M)){for(M=0,L=h.responseEnd,c+=1;c<r.length;c++){var q=r[c],ct=q.startTime;if(ct>L)break;var yt=q.transferSize,Tt=q.initiatorType;yt&&D_(Tt)&&(q=q.responseEnd,M+=yt*(q<L?1:(L-ct)/(q-ct)))}if(--c,i+=8*(m+M)/(h.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ud=null,Od=null;function yu(e){return e.nodeType===9?e:e.ownerDocument}function L_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function U_(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Pd(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Id=null;function WM(){var e=window.event;return e&&e.type==="popstate"?e===Id?!1:(Id=e,!0):(Id=null,!1)}var O_=typeof setTimeout=="function"?setTimeout:void 0,qM=typeof clearTimeout=="function"?clearTimeout:void 0,P_=typeof Promise=="function"?Promise:void 0,YM=typeof queueMicrotask=="function"?queueMicrotask:typeof P_<"u"?function(e){return P_.resolve(null).then(e).catch(KM)}:O_;function KM(e){setTimeout(function(){throw e})}function Ns(e){return e==="head"}function I_(e,i){var r=i,c=0;do{var h=r.nextSibling;if(e.removeChild(r),h&&h.nodeType===8)if(r=h.data,r==="/$"||r==="/&"){if(c===0){e.removeChild(h),so(i);return}c--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")c++;else if(r==="html")Ll(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,Ll(r);for(var m=r.firstChild;m;){var M=m.nextSibling,L=m.nodeName;m[xa]||L==="SCRIPT"||L==="STYLE"||L==="LINK"&&m.rel.toLowerCase()==="stylesheet"||r.removeChild(m),m=M}}else r==="body"&&Ll(e.ownerDocument.body);r=h}while(r);so(i)}function z_(e,i){var r=e;e=0;do{var c=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),c&&c.nodeType===8)if(r=c.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=c}while(r)}function zd(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":zd(r),Cr(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function ZM(e,i,r,c){for(;e.nodeType===1;){var h=r;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(c){if(!e[xa])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(m=e.getAttribute("rel"),m==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(m!==h.rel||e.getAttribute("href")!==(h.href==null||h.href===""?null:h.href)||e.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin)||e.getAttribute("title")!==(h.title==null?null:h.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(m=e.getAttribute("src"),(m!==(h.src==null?null:h.src)||e.getAttribute("type")!==(h.type==null?null:h.type)||e.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin))&&m&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var m=h.name==null?null:""+h.name;if(h.type==="hidden"&&e.getAttribute("name")===m)return e}else return e;if(e=Ji(e.nextSibling),e===null)break}return null}function QM(e,i,r){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=Ji(e.nextSibling),e===null))return null;return e}function B_(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Ji(e.nextSibling),e===null))return null;return e}function Bd(e){return e.data==="$?"||e.data==="$~"}function Fd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function JM(e,i){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||r.readyState!=="loading")i();else{var c=function(){i(),r.removeEventListener("DOMContentLoaded",c)};r.addEventListener("DOMContentLoaded",c),e._reactRetry=c}}function Ji(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var Gd=null;function F_(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(i===0)return Ji(e.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}e=e.nextSibling}return null}function G_(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return e;i--}else r!=="/$"&&r!=="/&"||i++}e=e.previousSibling}return null}function H_(e,i,r){switch(i=yu(r),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function Ll(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Cr(e)}var ji=new Map,V_=new Set;function Su(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Qa=H.d;H.d={f:jM,r:$M,D:tb,C:eb,L:nb,m:ib,X:sb,S:ab,M:rb};function jM(){var e=Qa.f(),i=hu();return e||i}function $M(e){var i=Xi(e);i!==null&&i.tag===5&&i.type==="form"?sv(i):Qa.r(e)}var no=typeof document>"u"?null:document;function k_(e,i,r){var c=no;if(c&&typeof i=="string"&&i){var h=Ge(i);h='link[rel="'+e+'"][href="'+h+'"]',typeof r=="string"&&(h+='[crossorigin="'+r+'"]'),V_.has(h)||(V_.add(h),e={rel:e,crossOrigin:r,href:i},c.querySelector(h)===null&&(i=c.createElement("link"),ai(i,"link",e),Tn(i),c.head.appendChild(i)))}}function tb(e){Qa.D(e),k_("dns-prefetch",e,null)}function eb(e,i){Qa.C(e,i),k_("preconnect",e,i)}function nb(e,i,r){Qa.L(e,i,r);var c=no;if(c&&e&&i){var h='link[rel="preload"][as="'+Ge(i)+'"]';i==="image"&&r&&r.imageSrcSet?(h+='[imagesrcset="'+Ge(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(h+='[imagesizes="'+Ge(r.imageSizes)+'"]')):h+='[href="'+Ge(e)+'"]';var m=h;switch(i){case"style":m=io(e);break;case"script":m=ao(e)}ji.has(m)||(e=v({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:e,as:i},r),ji.set(m,e),c.querySelector(h)!==null||i==="style"&&c.querySelector(Ul(m))||i==="script"&&c.querySelector(Ol(m))||(i=c.createElement("link"),ai(i,"link",e),Tn(i),c.head.appendChild(i)))}}function ib(e,i){Qa.m(e,i);var r=no;if(r&&e){var c=i&&typeof i.as=="string"?i.as:"script",h='link[rel="modulepreload"][as="'+Ge(c)+'"][href="'+Ge(e)+'"]',m=h;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=ao(e)}if(!ji.has(m)&&(e=v({rel:"modulepreload",href:e},i),ji.set(m,e),r.querySelector(h)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Ol(m)))return}c=r.createElement("link"),ai(c,"link",e),Tn(c),r.head.appendChild(c)}}}function ab(e,i,r){Qa.S(e,i,r);var c=no;if(c&&e){var h=Da(c).hoistableStyles,m=io(e);i=i||"default";var M=h.get(m);if(!M){var L={loading:0,preload:null};if(M=c.querySelector(Ul(m)))L.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":i},r),(r=ji.get(m))&&Hd(e,r);var q=M=c.createElement("link");Tn(q),ai(q,"link",e),q._p=new Promise(function(ct,yt){q.onload=ct,q.onerror=yt}),q.addEventListener("load",function(){L.loading|=1}),q.addEventListener("error",function(){L.loading|=2}),L.loading|=4,Mu(M,i,c)}M={type:"stylesheet",instance:M,count:1,state:L},h.set(m,M)}}}function sb(e,i){Qa.X(e,i);var r=no;if(r&&e){var c=Da(r).hoistableScripts,h=ao(e),m=c.get(h);m||(m=r.querySelector(Ol(h)),m||(e=v({src:e,async:!0},i),(i=ji.get(h))&&Vd(e,i),m=r.createElement("script"),Tn(m),ai(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},c.set(h,m))}}function rb(e,i){Qa.M(e,i);var r=no;if(r&&e){var c=Da(r).hoistableScripts,h=ao(e),m=c.get(h);m||(m=r.querySelector(Ol(h)),m||(e=v({src:e,async:!0,type:"module"},i),(i=ji.get(h))&&Vd(e,i),m=r.createElement("script"),Tn(m),ai(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},c.set(h,m))}}function X_(e,i,r,c){var h=(h=dt.current)?Su(h):null;if(!h)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(i=io(r.href),r=Da(h).hoistableStyles,c=r.get(i),c||(c={type:"style",instance:null,count:0,state:null},r.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=io(r.href);var m=Da(h).hoistableStyles,M=m.get(e);if(M||(h=h.ownerDocument||h,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(e,M),(m=h.querySelector(Ul(e)))&&!m._p&&(M.instance=m,M.state.loading=5),ji.has(e)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},ji.set(e,r),m||ob(h,e,r,M.state))),i&&c===null)throw Error(a(528,""));return M}if(i&&c!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=ao(r),r=Da(h).hoistableScripts,c=r.get(i),c||(c={type:"script",instance:null,count:0,state:null},r.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function io(e){return'href="'+Ge(e)+'"'}function Ul(e){return'link[rel="stylesheet"]['+e+"]"}function W_(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function ob(e,i,r,c){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=e.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),ai(i,"link",r),Tn(i),e.head.appendChild(i))}function ao(e){return'[src="'+Ge(e)+'"]'}function Ol(e){return"script[async]"+e}function q_(e,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var c=e.querySelector('style[data-href~="'+Ge(r.href)+'"]');if(c)return i.instance=c,Tn(c),c;var h=v({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return c=(e.ownerDocument||e).createElement("style"),Tn(c),ai(c,"style",h),Mu(c,r.precedence,e),i.instance=c;case"stylesheet":h=io(r.href);var m=e.querySelector(Ul(h));if(m)return i.state.loading|=4,i.instance=m,Tn(m),m;c=W_(r),(h=ji.get(h))&&Hd(c,h),m=(e.ownerDocument||e).createElement("link"),Tn(m);var M=m;return M._p=new Promise(function(L,q){M.onload=L,M.onerror=q}),ai(m,"link",c),i.state.loading|=4,Mu(m,r.precedence,e),i.instance=m;case"script":return m=ao(r.src),(h=e.querySelector(Ol(m)))?(i.instance=h,Tn(h),h):(c=r,(h=ji.get(m))&&(c=v({},r),Vd(c,h)),e=e.ownerDocument||e,h=e.createElement("script"),Tn(h),ai(h,"link",c),e.head.appendChild(h),i.instance=h);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,Mu(c,r.precedence,e));return i.instance}function Mu(e,i,r){for(var c=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),h=c.length?c[c.length-1]:null,m=h,M=0;M<c.length;M++){var L=c[M];if(L.dataset.precedence===i)m=L;else if(m!==h)break}m?m.parentNode.insertBefore(e,m.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(e,i.firstChild))}function Hd(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function Vd(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var bu=null;function Y_(e,i,r){if(bu===null){var c=new Map,h=bu=new Map;h.set(r,c)}else h=bu,c=h.get(r),c||(c=new Map,h.set(r,c));if(c.has(e))return c;for(c.set(e,null),r=r.getElementsByTagName(e),h=0;h<r.length;h++){var m=r[h];if(!(m[xa]||m[Bn]||e==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var M=m.getAttribute(i)||"";M=e+M;var L=c.get(M);L?L.push(m):c.set(M,[m])}}return c}function K_(e,i,r){e=e.ownerDocument||e,e.head.insertBefore(r,i==="title"?e.querySelector("head > title"):null)}function lb(e,i,r){if(r===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(e=i.disabled,typeof i.precedence=="string"&&e==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Z_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function cb(e,i,r,c){if(r.type==="stylesheet"&&(typeof c.media!="string"||matchMedia(c.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var h=io(c.href),m=i.querySelector(Ul(h));if(m){i=m._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=Eu.bind(e),i.then(e,e)),r.state.loading|=4,r.instance=m,Tn(m);return}m=i.ownerDocument||i,c=W_(c),(h=ji.get(h))&&Hd(c,h),m=m.createElement("link"),Tn(m);var M=m;M._p=new Promise(function(L,q){M.onload=L,M.onerror=q}),ai(m,"link",c),r.instance=m}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=Eu.bind(e),i.addEventListener("load",r),i.addEventListener("error",r))}}var kd=0;function ub(e,i){return e.stylesheets&&e.count===0&&Au(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var c=setTimeout(function(){if(e.stylesheets&&Au(e,e.stylesheets),e.unsuspend){var m=e.unsuspend;e.unsuspend=null,m()}},6e4+i);0<e.imgBytes&&kd===0&&(kd=62500*XM());var h=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Au(e,e.stylesheets),e.unsuspend)){var m=e.unsuspend;e.unsuspend=null,m()}},(e.imgBytes>kd?50:800)+i);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(c),clearTimeout(h)}}:null}function Eu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Au(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Tu=null;function Au(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Tu=new Map,i.forEach(fb,e),Tu=null,Eu.call(e))}function fb(e,i){if(!(i.state.loading&4)){var r=Tu.get(e);if(r)var c=r.get(null);else{r=new Map,Tu.set(e,r);for(var h=e.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<h.length;m++){var M=h[m];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(r.set(M.dataset.precedence,M),c=M)}c&&r.set(null,c)}h=i.instance,M=h.getAttribute("data-precedence"),m=r.get(M)||c,m===c&&r.set(null,h),r.set(M,h),this.count++,c=Eu.bind(this),h.addEventListener("load",c),h.addEventListener("error",c),m?m.parentNode.insertBefore(h,m.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(h,e.firstChild)),i.state.loading|=4}}var Pl={$$typeof:U,Provider:null,Consumer:null,_currentValue:ot,_currentValue2:ot,_threadCount:0};function hb(e,i,r,c,h,m,M,L,q){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=te(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=te(0),this.hiddenUpdates=te(null),this.identifierPrefix=c,this.onUncaughtError=h,this.onCaughtError=m,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=q,this.incompleteTransitions=new Map}function Q_(e,i,r,c,h,m,M,L,q,ct,yt,Tt){return e=new hb(e,i,r,M,q,ct,yt,Tt,L),i=1,m===!0&&(i|=24),m=Di(3,null,null,i),e.current=m,m.stateNode=e,i=Mh(),i.refCount++,e.pooledCache=i,i.refCount++,m.memoizedState={element:c,isDehydrated:r,cache:i},Ah(m),e}function J_(e){return e?(e=Pr,e):Pr}function j_(e,i,r,c,h,m){h=J_(h),c.context===null?c.context=h:c.pendingContext=h,c=xs(i),c.payload={element:r},m=m===void 0?null:m,m!==null&&(c.callback=m),r=ys(e,c,i),r!==null&&(wi(r,e,i),dl(r,e,i))}function $_(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<i?r:i}}function Xd(e,i){$_(e,i),(e=e.alternate)&&$_(e,i)}function tx(e){if(e.tag===13||e.tag===31){var i=tr(e,67108864);i!==null&&wi(i,e,67108864),Xd(e,67108864)}}function ex(e){if(e.tag===13||e.tag===31){var i=Ii();i=Fe(i);var r=tr(e,i);r!==null&&wi(r,e,i),Xd(e,i)}}var wu=!0;function db(e,i,r,c){var h=z.T;z.T=null;var m=H.p;try{H.p=2,Wd(e,i,r,c)}finally{H.p=m,z.T=h}}function pb(e,i,r,c){var h=z.T;z.T=null;var m=H.p;try{H.p=8,Wd(e,i,r,c)}finally{H.p=m,z.T=h}}function Wd(e,i,r,c){if(wu){var h=qd(c);if(h===null)Dd(e,i,c,Ru,r),ix(e,c);else if(gb(h,e,i,r,c))c.stopPropagation();else if(ix(e,c),i&4&&-1<mb.indexOf(e)){for(;h!==null;){var m=Xi(h);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var M=vt(m.pendingLanes);if(M!==0){var L=m;for(L.pendingLanes|=2,L.entangledLanes|=2;M;){var q=1<<31-gt(M);L.entanglements[1]|=q,M&=~q}ba(m),(Ye&6)===0&&(uu=Q()+500,Cl(0))}}break;case 31:case 13:L=tr(m,2),L!==null&&wi(L,m,2),hu(),Xd(m,2)}if(m=qd(c),m===null&&Dd(e,i,c,Ru,r),m===h)break;h=m}h!==null&&c.stopPropagation()}else Dd(e,i,c,null,r)}}function qd(e){return e=Ci(e),Yd(e)}var Ru=null;function Yd(e){if(Ru=null,e=Na(e),e!==null){var i=l(e);if(i===null)e=null;else{var r=i.tag;if(r===13){if(e=u(i),e!==null)return e;e=null}else if(r===31){if(e=f(i),e!==null)return e;e=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Ru=e,null}function nx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(qe()){case Ve:return 2;case on:return 8;case Bt:case En:return 32;case re:return 268435456;default:return 32}default:return 32}}var Kd=!1,Ds=null,Ls=null,Us=null,Il=new Map,zl=new Map,Os=[],mb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ix(e,i){switch(e){case"focusin":case"focusout":Ds=null;break;case"dragenter":case"dragleave":Ls=null;break;case"mouseover":case"mouseout":Us=null;break;case"pointerover":case"pointerout":Il.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":zl.delete(i.pointerId)}}function Bl(e,i,r,c,h,m){return e===null||e.nativeEvent!==m?(e={blockedOn:i,domEventName:r,eventSystemFlags:c,nativeEvent:m,targetContainers:[h]},i!==null&&(i=Xi(i),i!==null&&tx(i)),e):(e.eventSystemFlags|=c,i=e.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),e)}function gb(e,i,r,c,h){switch(i){case"focusin":return Ds=Bl(Ds,e,i,r,c,h),!0;case"dragenter":return Ls=Bl(Ls,e,i,r,c,h),!0;case"mouseover":return Us=Bl(Us,e,i,r,c,h),!0;case"pointerover":var m=h.pointerId;return Il.set(m,Bl(Il.get(m)||null,e,i,r,c,h)),!0;case"gotpointercapture":return m=h.pointerId,zl.set(m,Bl(zl.get(m)||null,e,i,r,c,h)),!0}return!1}function ax(e){var i=Na(e.target);if(i!==null){var r=l(i);if(r!==null){if(i=r.tag,i===13){if(i=u(r),i!==null){e.blockedOn=i,Zo(e.priority,function(){ex(r)});return}}else if(i===31){if(i=f(r),i!==null){e.blockedOn=i,Zo(e.priority,function(){ex(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cu(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var r=qd(e.nativeEvent);if(r===null){r=e.nativeEvent;var c=new r.constructor(r.type,r);yn=c,r.target.dispatchEvent(c),yn=null}else return i=Xi(r),i!==null&&tx(i),e.blockedOn=r,!1;i.shift()}return!0}function sx(e,i,r){Cu(e)&&r.delete(i)}function vb(){Kd=!1,Ds!==null&&Cu(Ds)&&(Ds=null),Ls!==null&&Cu(Ls)&&(Ls=null),Us!==null&&Cu(Us)&&(Us=null),Il.forEach(sx),zl.forEach(sx)}function Nu(e,i){e.blockedOn===i&&(e.blockedOn=null,Kd||(Kd=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,vb)))}var Du=null;function rx(e){Du!==e&&(Du=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Du===e&&(Du=null);for(var i=0;i<e.length;i+=3){var r=e[i],c=e[i+1],h=e[i+2];if(typeof c!="function"){if(Yd(c||r)===null)continue;break}var m=Xi(r);m!==null&&(e.splice(i,3),i-=3,qh(m,{pending:!0,data:h,method:r.method,action:c},c,h))}}))}function so(e){function i(q){return Nu(q,e)}Ds!==null&&Nu(Ds,e),Ls!==null&&Nu(Ls,e),Us!==null&&Nu(Us,e),Il.forEach(i),zl.forEach(i);for(var r=0;r<Os.length;r++){var c=Os[r];c.blockedOn===e&&(c.blockedOn=null)}for(;0<Os.length&&(r=Os[0],r.blockedOn===null);)ax(r),r.blockedOn===null&&Os.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(c=0;c<r.length;c+=3){var h=r[c],m=r[c+1],M=h[ti]||null;if(typeof m=="function")M||rx(r);else if(M){var L=null;if(m&&m.hasAttribute("formAction")){if(h=m,M=m[ti]||null)L=M.formAction;else if(Yd(h)!==null)continue}else L=M.action;typeof L=="function"?r[c+1]=L:(r.splice(c,3),c-=3),rx(r)}}}function ox(){function e(m){m.canIntercept&&m.info==="react-transition"&&m.intercept({handler:function(){return new Promise(function(M){return h=M})},focusReset:"manual",scroll:"manual"})}function i(){h!==null&&(h(),h=null),c||setTimeout(r,20)}function r(){if(!c&&!navigation.transition){var m=navigation.currentEntry;m&&m.url!=null&&navigation.navigate(m.url,{state:m.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var c=!1,h=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){c=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),h!==null&&(h(),h=null)}}}function Zd(e){this._internalRoot=e}Lu.prototype.render=Zd.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,c=Ii();j_(r,c,e,i,null,null)},Lu.prototype.unmount=Zd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;j_(e.current,2,null,e,null,null),hu(),i[Ca]=null}};function Lu(e){this._internalRoot=e}Lu.prototype.unstable_scheduleHydration=function(e){if(e){var i=aa();e={blockedOn:null,target:e,priority:i};for(var r=0;r<Os.length&&i!==0&&i<Os[r].priority;r++);Os.splice(r,0,e),r===0&&ax(e)}};var lx=t.version;if(lx!=="19.2.6")throw Error(a(527,lx,"19.2.6"));H.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=p(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var _b={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Uu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Uu.isDisabled&&Uu.supportsFiber)try{C=Uu.inject(_b),nt=Uu}catch{}}return Gl.createRoot=function(e,i){if(!o(e))throw Error(a(299));var r=!1,c="",h=mv,m=gv,M=vv;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(h=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError)),i=Q_(e,1,!1,null,null,r,c,null,h,m,M,ox),e[Ca]=i.current,Nd(e),new Zd(i)},Gl.hydrateRoot=function(e,i,r){if(!o(e))throw Error(a(299));var c=!1,h="",m=mv,M=gv,L=vv,q=null;return r!=null&&(r.unstable_strictMode===!0&&(c=!0),r.identifierPrefix!==void 0&&(h=r.identifierPrefix),r.onUncaughtError!==void 0&&(m=r.onUncaughtError),r.onCaughtError!==void 0&&(M=r.onCaughtError),r.onRecoverableError!==void 0&&(L=r.onRecoverableError),r.formState!==void 0&&(q=r.formState)),i=Q_(e,1,!0,i,r??null,c,h,q,m,M,L,ox),i.context=J_(null),r=i.current,c=Ii(),c=Fe(c),h=xs(c),h.callback=null,ys(r,h,c),r=c,i.current.lanes=r,de(i,r),ba(i),e[Ca]=i.current,Nd(e),new Lu(i)},Gl.version="19.2.6",Gl}var _x;function Rb(){if(_x)return Jd.exports;_x=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),Jd.exports=wb(),Jd.exports}var Cb=Rb(),Se=Km();const Zm="187",Nb=0,xx=1,Db=2,ic=1,Lb=2,ec=3,yr=0,vi=1,Xn=2,xr=0,Oo=1,Hn=2,yx=3,Sx=4,Ub=5,Lo=100,Ob=101,Pb=102,Ib=103,zb=104,Bb=200,Fb=201,Gb=202,Hb=203,Q1=204,J1=205,Vb=206,kb=207,Xb=208,Wb=209,qb=210,Yb=211,Kb=212,Zb=213,Qb=214,Zp=0,Qp=1,Jp=2,dc=3,jp=4,$p=5,tm=6,em=7,j1=0,Jb=1,jb=2,ls=0,Qm=1,Jm=2,jm=3,Gf=4,$m=5,t0=6,e0=7,$1=300,Go=301,pc=302,np=303,ip=304,Ef=1e3,rs=1001,nm=1002,oi=1003,$b=1004,Ou=1005,Ri=1006,ap=1007,qs=1008,Hi=1009,ty=1010,ey=1011,mc=1012,n0=1013,Ra=1014,va=1015,_i=1016,i0=1017,a0=1018,Ho=1020,ny=35902,iy=35899,ay=1021,sy=1022,wa=1023,Ks=1026,Ys=1027,s0=1028,r0=1029,Sr=1030,o0=1031,l0=1033,df=33776,pf=33777,mf=33778,gf=33779,im=35840,am=35841,sm=35842,rm=35843,om=36196,lm=37492,cm=37496,um=37488,fm=37489,Tf=37490,hm=37491,dm=37808,pm=37809,mm=37810,gm=37811,vm=37812,_m=37813,xm=37814,ym=37815,Sm=37816,Mm=37817,bm=37818,Em=37819,Tm=37820,Am=37821,wm=36492,Rm=36494,Cm=36495,Nm=36283,Dm=36284,Af=36285,Lm=36286,t2=3200,e2=3201,Um=0,n2=1,Ws="",kn="srgb",wf="srgb-linear",Rf="linear",je="srgb",sp=7680,i2=519,a2=512,s2=513,r2=514,ry=515,o2=516,l2=517,oy=518,ly=519,cy=35044,Mx="300 es",_a=2e3,gc=2001;function c2(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cf(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function u2(){const s=Cf("canvas");return s.style.display="block",s}const bx={};function Nf(...s){const t="THREE."+s.shift();console.log(t,...s)}function uy(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=s[1];n&&n.isStackTrace?s[0]+=" "+n.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function he(...s){s=uy(s);const t="THREE."+s.shift();{const n=s[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...s)}}function We(...s){s=uy(s);const t="THREE."+s.shift();{const n=s[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...s)}}function Po(...s){const t=s.join(" ");t in bx||(bx[t]=!0,he(...s))}function f2(s,t,n){return new Promise(function(a,o){function l(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,n);break;default:a()}}setTimeout(l,n)})}const h2={[Zp]:Zp,[Jp]:tm,[jp]:jp,[dc]:$p,[Qp]:Qp,[tm]:Jp,[em]:em,[$p]:dc};class Tr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const l=o.indexOf(n);l!==-1&&o.splice(l,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,t);t.target=null}}}const ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rp=Math.PI/180,Df=180/Math.PI;function Ar(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[n&63|128]+ui[n>>8&255]+"-"+ui[n>>16&255]+ui[n>>24&255]+ui[a&255]+ui[a>>8&255]+ui[a>>16&255]+ui[a>>24&255]).toLowerCase()}function Ae(s,t,n){return Math.max(t,Math.min(n,s))}function d2(s,t){return(s%t+t)%t}function op(s,t,n){return(1-n)*s+n*t}function p2(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fy(s,t){if(t.constructor===Float32Array)return s;const n=Hf(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/n,-1)}function hy(s,t){if(t.constructor===Float32Array)return s;const n=Hf(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*n)}const w0=class w0{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Ae(this.x,t.x,n.x),this.y=Ae(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Ae(this.x,t,n),this.y=Ae(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Ae(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),l=this.x-t.x,u=this.y-t.y;return this.x=l*a-u*o+t.x,this.y=l*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};w0.prototype.isVector2=!0;let Gt=w0;class us{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,l,u,f){let d=a[o+0],p=a[o+1],g=a[o+2],v=a[o+3],_=l[u+0],x=l[u+1],E=l[u+2],T=l[u+3];if(v!==T||d!==_||p!==x||g!==E){let S=d*_+p*x+g*E+v*T;S<0&&(_=-_,x=-x,E=-E,T=-T,S=-S);let y=1-f;if(S<.9995){const A=Math.acos(S),U=Math.sin(A);y=Math.sin(y*A)/U,f=Math.sin(f*A)/U,d=d*y+_*f,p=p*y+x*f,g=g*y+E*f,v=v*y+T*f}else{d=d*y+_*f,p=p*y+x*f,g=g*y+E*f,v=v*y+T*f;const A=1/Math.sqrt(d*d+p*p+g*g+v*v);d*=A,p*=A,g*=A,v*=A}}t[n]=d,t[n+1]=p,t[n+2]=g,t[n+3]=v}static multiplyQuaternionsFlat(t,n,a,o,l,u){const f=a[o],d=a[o+1],p=a[o+2],g=a[o+3],v=l[u],_=l[u+1],x=l[u+2],E=l[u+3];return t[n]=f*E+g*v+d*x-p*_,t[n+1]=d*E+g*_+p*v-f*x,t[n+2]=p*E+g*x+f*_-d*v,t[n+3]=g*E-f*v-d*_-p*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,l=t._z,u=t._order,f=Math.cos,d=Math.sin,p=f(a/2),g=f(o/2),v=f(l/2),_=d(a/2),x=d(o/2),E=d(l/2);switch(u){case"XYZ":this._x=_*g*v+p*x*E,this._y=p*x*v-_*g*E,this._z=p*g*E+_*x*v,this._w=p*g*v-_*x*E;break;case"YXZ":this._x=_*g*v+p*x*E,this._y=p*x*v-_*g*E,this._z=p*g*E-_*x*v,this._w=p*g*v+_*x*E;break;case"ZXY":this._x=_*g*v-p*x*E,this._y=p*x*v+_*g*E,this._z=p*g*E+_*x*v,this._w=p*g*v-_*x*E;break;case"ZYX":this._x=_*g*v-p*x*E,this._y=p*x*v+_*g*E,this._z=p*g*E-_*x*v,this._w=p*g*v+_*x*E;break;case"YZX":this._x=_*g*v+p*x*E,this._y=p*x*v+_*g*E,this._z=p*g*E-_*x*v,this._w=p*g*v-_*x*E;break;case"XZY":this._x=_*g*v-p*x*E,this._y=p*x*v-_*g*E,this._z=p*g*E+_*x*v,this._w=p*g*v+_*x*E;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],l=n[8],u=n[1],f=n[5],d=n[9],p=n[2],g=n[6],v=n[10],_=a+f+v;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(g-d)*x,this._y=(l-p)*x,this._z=(u-o)*x}else if(a>f&&a>v){const x=2*Math.sqrt(1+a-f-v);this._w=(g-d)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(l+p)/x}else if(f>v){const x=2*Math.sqrt(1+f-a-v);this._w=(l-p)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(d+g)/x}else{const x=2*Math.sqrt(1+v-a-f);this._w=(u-o)/x,this._x=(l+p)/x,this._y=(d+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,l=t._z,u=t._w,f=n._x,d=n._y,p=n._z,g=n._w;return this._x=a*g+u*f+o*p-l*d,this._y=o*g+u*d+l*f-a*p,this._z=l*g+u*p+a*d-o*f,this._w=u*g-a*f-o*d-l*p,this._onChangeCallback(),this}slerp(t,n){let a=t._x,o=t._y,l=t._z,u=t._w,f=this.dot(t);f<0&&(a=-a,o=-o,l=-l,u=-u,f=-f);let d=1-n;if(f<.9995){const p=Math.acos(f),g=Math.sin(p);d=Math.sin(d*p)/g,n=Math.sin(n*p)/g,this._x=this._x*d+a*n,this._y=this._y*d+o*n,this._z=this._z*d+l*n,this._w=this._w*d+u*n,this._onChangeCallback()}else this._x=this._x*d+a*n,this._y=this._y*d+o*n,this._z=this._z*d+l*n,this._w=this._w*d+u*n,this.normalize();return this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),l=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),l*Math.sin(n),l*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const R0=class R0{constructor(t=0,n=0,a=0){this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ex.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ex.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,l=t.elements;return this.x=l[0]*n+l[3]*a+l[6]*o,this.y=l[1]*n+l[4]*a+l[7]*o,this.z=l[2]*n+l[5]*a+l[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,l=t.elements,u=1/(l[3]*n+l[7]*a+l[11]*o+l[15]);return this.x=(l[0]*n+l[4]*a+l[8]*o+l[12])*u,this.y=(l[1]*n+l[5]*a+l[9]*o+l[13])*u,this.z=(l[2]*n+l[6]*a+l[10]*o+l[14])*u,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,l=t.x,u=t.y,f=t.z,d=t.w,p=2*(u*o-f*a),g=2*(f*n-l*o),v=2*(l*a-u*n);return this.x=n+d*p+u*v-f*g,this.y=a+d*g+f*p-l*v,this.z=o+d*v+l*g-u*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,l=t.elements;return this.x=l[0]*n+l[4]*a+l[8]*o,this.y=l[1]*n+l[5]*a+l[9]*o,this.z=l[2]*n+l[6]*a+l[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Ae(this.x,t.x,n.x),this.y=Ae(this.y,t.y,n.y),this.z=Ae(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Ae(this.x,t,n),this.y=Ae(this.y,t,n),this.z=Ae(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,l=t.z,u=n.x,f=n.y,d=n.z;return this.x=o*d-l*f,this.y=l*u-a*d,this.z=a*f-o*u,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return lp.copy(this).projectOnVector(t),this.sub(lp)}reflect(t){return this.sub(lp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Ae(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};R0.prototype.isVector3=!0;let V=R0;const lp=new V,Ex=new us,C0=class C0{constructor(t,n,a,o,l,u,f,d,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,l,u,f,d,p)}set(t,n,a,o,l,u,f,d,p){const g=this.elements;return g[0]=t,g[1]=o,g[2]=f,g[3]=n,g[4]=l,g[5]=d,g[6]=a,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,l=this.elements,u=a[0],f=a[3],d=a[6],p=a[1],g=a[4],v=a[7],_=a[2],x=a[5],E=a[8],T=o[0],S=o[3],y=o[6],A=o[1],U=o[4],N=o[7],P=o[2],O=o[5],b=o[8];return l[0]=u*T+f*A+d*P,l[3]=u*S+f*U+d*O,l[6]=u*y+f*N+d*b,l[1]=p*T+g*A+v*P,l[4]=p*S+g*U+v*O,l[7]=p*y+g*N+v*b,l[2]=_*T+x*A+E*P,l[5]=_*S+x*U+E*O,l[8]=_*y+x*N+E*b,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],l=t[3],u=t[4],f=t[5],d=t[6],p=t[7],g=t[8];return n*u*g-n*f*p-a*l*g+a*f*d+o*l*p-o*u*d}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],l=t[3],u=t[4],f=t[5],d=t[6],p=t[7],g=t[8],v=g*u-f*p,_=f*d-g*l,x=p*l-u*d,E=n*v+a*_+o*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=v*T,t[1]=(o*p-g*a)*T,t[2]=(f*a-o*u)*T,t[3]=_*T,t[4]=(g*n-o*d)*T,t[5]=(o*l-f*n)*T,t[6]=x*T,t[7]=(a*d-p*n)*T,t[8]=(u*n-a*l)*T,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,l,u,f){const d=Math.cos(l),p=Math.sin(l);return this.set(a*d,a*p,-a*(d*u+p*f)+u+t,-o*p,o*d,-o*(-p*u+d*f)+f+n,0,0,1),this}scale(t,n){return Po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cp.makeScale(t,n)),this}rotate(t){return Po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cp.makeRotation(-t)),this}translate(t,n){return Po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cp.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}};C0.prototype.isMatrix3=!0;let pe=C0;const cp=new pe,Tx=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ax=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m2(){const s={enabled:!0,workingColorSpace:wf,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===je&&(o.r=cs(o.r),o.g=cs(o.g),o.b=cs(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===je&&(o.r=Io(o.r),o.g=Io(o.g),o.b=Io(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ws?Rf:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return s.define({[wf]:{primaries:t,whitePoint:a,transfer:Rf,toXYZ:Tx,fromXYZ:Ax,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:a,transfer:je,toXYZ:Tx,fromXYZ:Ax,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),s}const Ue=m2();function cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Io(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ro;class g2{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{ro===void 0&&(ro=Cf("canvas")),ro.width=t.width,ro.height=t.height;const o=ro.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=ro}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Cf("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=cs(l[u]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(cs(n[a]/255)*255):n[a]=cs(n[a]);return{data:n,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let v2=0;class c0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(up(o[u].image)):l.push(up(o[u]))}else l=up(o);a.url=l}return n||(t.images[this.uuid]=a),a}}function up(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?g2.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let _2=0;const fp=new V;class $n extends Tr{constructor(t=$n.DEFAULT_IMAGE,n=$n.DEFAULT_MAPPING,a=rs,o=rs,l=Ri,u=qs,f=wa,d=Hi,p=$n.DEFAULT_ANISOTROPY,g=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=Ar(),this.name="",this.source=new c0(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=d,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fp).x}get height(){return this.source.getSize(fp).y}get depth(){return this.source.getSize(fp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){he(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){he(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ef:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case nm:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ef:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case nm:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=$1;$n.DEFAULT_ANISOTROPY=1;const N0=class N0{constructor(t=0,n=0,a=0,o=1){this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,l=this.w,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*o+u[12]*l,this.y=u[1]*n+u[5]*a+u[9]*o+u[13]*l,this.z=u[2]*n+u[6]*a+u[10]*o+u[14]*l,this.w=u[3]*n+u[7]*a+u[11]*o+u[15]*l,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,l;const d=t.elements,p=d[0],g=d[4],v=d[8],_=d[1],x=d[5],E=d[9],T=d[2],S=d[6],y=d[10];if(Math.abs(g-_)<.01&&Math.abs(v-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+T)<.1&&Math.abs(E+S)<.1&&Math.abs(p+x+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const U=(p+1)/2,N=(x+1)/2,P=(y+1)/2,O=(g+_)/4,b=(v+T)/4,R=(E+S)/4;return U>N&&U>P?U<.01?(a=0,o=.707106781,l=.707106781):(a=Math.sqrt(U),o=O/a,l=b/a):N>P?N<.01?(a=.707106781,o=0,l=.707106781):(o=Math.sqrt(N),a=O/o,l=R/o):P<.01?(a=.707106781,o=.707106781,l=0):(l=Math.sqrt(P),a=b/l,o=R/l),this.set(a,o,l,n),this}let A=Math.sqrt((S-E)*(S-E)+(v-T)*(v-T)+(_-g)*(_-g));return Math.abs(A)<.001&&(A=1),this.x=(S-E)/A,this.y=(v-T)/A,this.z=(_-g)/A,this.w=Math.acos((p+x+y-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Ae(this.x,t.x,n.x),this.y=Ae(this.y,t.y,n.y),this.z=Ae(this.z,t.z,n.z),this.w=Ae(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Ae(this.x,t,n),this.y=Ae(this.y,t,n),this.z=Ae(this.z,t,n),this.w=Ae(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};N0.prototype.isVector4=!0;let _n=N0;class x2 extends Tr{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new _n(0,0,t,n),this.scissorTest=!1,this.viewport=new _n(0,0,t,n),this.textures=[];const o=a.count;for(let l=0;l<o;l++)this.textures[l]=new $n({width:t,height:n,depth:a.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:Ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new c0(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends x2{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class dy extends $n{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=oi,this.minFilter=oi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class y2 extends $n{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=oi,this.minFilter=oi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ff=class Ff{constructor(t,n,a,o,l,u,f,d,p,g,v,_,x,E,T,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,l,u,f,d,p,g,v,_,x,E,T,S)}set(t,n,a,o,l,u,f,d,p,g,v,_,x,E,T,S){const y=this.elements;return y[0]=t,y[4]=n,y[8]=a,y[12]=o,y[1]=l,y[5]=u,y[9]=f,y[13]=d,y[2]=p,y[6]=g,y[10]=v,y[14]=_,y[3]=x,y[7]=E,y[11]=T,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ff().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,a=t.elements,o=1/oo.setFromMatrixColumn(t,0).length(),l=1/oo.setFromMatrixColumn(t,1).length(),u=1/oo.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*l,n[5]=a[5]*l,n[6]=a[6]*l,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,l=t.z,u=Math.cos(a),f=Math.sin(a),d=Math.cos(o),p=Math.sin(o),g=Math.cos(l),v=Math.sin(l);if(t.order==="XYZ"){const _=u*g,x=u*v,E=f*g,T=f*v;n[0]=d*g,n[4]=-d*v,n[8]=p,n[1]=x+E*p,n[5]=_-T*p,n[9]=-f*d,n[2]=T-_*p,n[6]=E+x*p,n[10]=u*d}else if(t.order==="YXZ"){const _=d*g,x=d*v,E=p*g,T=p*v;n[0]=_+T*f,n[4]=E*f-x,n[8]=u*p,n[1]=u*v,n[5]=u*g,n[9]=-f,n[2]=x*f-E,n[6]=T+_*f,n[10]=u*d}else if(t.order==="ZXY"){const _=d*g,x=d*v,E=p*g,T=p*v;n[0]=_-T*f,n[4]=-u*v,n[8]=E+x*f,n[1]=x+E*f,n[5]=u*g,n[9]=T-_*f,n[2]=-u*p,n[6]=f,n[10]=u*d}else if(t.order==="ZYX"){const _=u*g,x=u*v,E=f*g,T=f*v;n[0]=d*g,n[4]=E*p-x,n[8]=_*p+T,n[1]=d*v,n[5]=T*p+_,n[9]=x*p-E,n[2]=-p,n[6]=f*d,n[10]=u*d}else if(t.order==="YZX"){const _=u*d,x=u*p,E=f*d,T=f*p;n[0]=d*g,n[4]=T-_*v,n[8]=E*v+x,n[1]=v,n[5]=u*g,n[9]=-f*g,n[2]=-p*g,n[6]=x*v+E,n[10]=_-T*v}else if(t.order==="XZY"){const _=u*d,x=u*p,E=f*d,T=f*p;n[0]=d*g,n[4]=-v,n[8]=p*g,n[1]=_*v+T,n[5]=u*g,n[9]=x*v-E,n[2]=E*v-x,n[6]=f*g,n[10]=T*v+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S2,t,M2)}lookAt(t,n,a){const o=this.elements;return zi.subVectors(t,n),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),Is.crossVectors(a,zi),Is.lengthSq()===0&&(Math.abs(a.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),Is.crossVectors(a,zi)),Is.normalize(),Pu.crossVectors(zi,Is),o[0]=Is.x,o[4]=Pu.x,o[8]=zi.x,o[1]=Is.y,o[5]=Pu.y,o[9]=zi.y,o[2]=Is.z,o[6]=Pu.z,o[10]=zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,l=this.elements,u=a[0],f=a[4],d=a[8],p=a[12],g=a[1],v=a[5],_=a[9],x=a[13],E=a[2],T=a[6],S=a[10],y=a[14],A=a[3],U=a[7],N=a[11],P=a[15],O=o[0],b=o[4],R=o[8],F=o[12],G=o[1],K=o[5],j=o[9],it=o[13],k=o[2],at=o[6],z=o[10],H=o[14],ot=o[3],et=o[7],ft=o[11],w=o[15];return l[0]=u*O+f*G+d*k+p*ot,l[4]=u*b+f*K+d*at+p*et,l[8]=u*R+f*j+d*z+p*ft,l[12]=u*F+f*it+d*H+p*w,l[1]=g*O+v*G+_*k+x*ot,l[5]=g*b+v*K+_*at+x*et,l[9]=g*R+v*j+_*z+x*ft,l[13]=g*F+v*it+_*H+x*w,l[2]=E*O+T*G+S*k+y*ot,l[6]=E*b+T*K+S*at+y*et,l[10]=E*R+T*j+S*z+y*ft,l[14]=E*F+T*it+S*H+y*w,l[3]=A*O+U*G+N*k+P*ot,l[7]=A*b+U*K+N*at+P*et,l[11]=A*R+U*j+N*z+P*ft,l[15]=A*F+U*it+N*H+P*w,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],l=t[12],u=t[1],f=t[5],d=t[9],p=t[13],g=t[2],v=t[6],_=t[10],x=t[14],E=t[3],T=t[7],S=t[11],y=t[15],A=d*x-p*_,U=f*x-p*v,N=f*_-d*v,P=u*x-p*g,O=u*_-d*g,b=u*v-f*g;return n*(T*A-S*U+y*N)-a*(E*A-S*P+y*O)+o*(E*U-T*P+y*b)-l*(E*N-T*O+S*b)}determinantAffine(){const t=this.elements,n=t[0],a=t[4],o=t[8],l=t[1],u=t[5],f=t[9],d=t[2],p=t[6],g=t[10];return n*(u*g-f*p)-a*(l*g-f*d)+o*(l*p-u*d)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],l=t[3],u=t[4],f=t[5],d=t[6],p=t[7],g=t[8],v=t[9],_=t[10],x=t[11],E=t[12],T=t[13],S=t[14],y=t[15],A=n*f-a*u,U=n*d-o*u,N=n*p-l*u,P=a*d-o*f,O=a*p-l*f,b=o*p-l*d,R=g*T-v*E,F=g*S-_*E,G=g*y-x*E,K=v*S-_*T,j=v*y-x*T,it=_*y-x*S,k=A*it-U*j+N*K+P*G-O*F+b*R;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const at=1/k;return t[0]=(f*it-d*j+p*K)*at,t[1]=(o*j-a*it-l*K)*at,t[2]=(T*b-S*O+y*P)*at,t[3]=(_*O-v*b-x*P)*at,t[4]=(d*G-u*it-p*F)*at,t[5]=(n*it-o*G+l*F)*at,t[6]=(S*N-E*b-y*U)*at,t[7]=(g*b-_*N+x*U)*at,t[8]=(u*j-f*G+p*R)*at,t[9]=(a*G-n*j-l*R)*at,t[10]=(E*O-T*N+y*A)*at,t[11]=(v*N-g*O-x*A)*at,t[12]=(f*F-u*K-d*R)*at,t[13]=(n*K-a*F+o*R)*at,t[14]=(T*U-E*P-S*A)*at,t[15]=(g*P-v*U+_*A)*at,this}scale(t){const n=this.elements,a=t.x,o=t.y,l=t.z;return n[0]*=a,n[4]*=o,n[8]*=l,n[1]*=a,n[5]*=o,n[9]*=l,n[2]*=a,n[6]*=o,n[10]*=l,n[3]*=a,n[7]*=o,n[11]*=l,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),l=1-a,u=t.x,f=t.y,d=t.z,p=l*u,g=l*f;return this.set(p*u+a,p*f-o*d,p*d+o*f,0,p*f+o*d,g*f+a,g*d-o*u,0,p*d-o*f,g*d+o*u,l*d*d+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,l,u){return this.set(1,a,l,0,t,1,u,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,l=n._x,u=n._y,f=n._z,d=n._w,p=l+l,g=u+u,v=f+f,_=l*p,x=l*g,E=l*v,T=u*g,S=u*v,y=f*v,A=d*p,U=d*g,N=d*v,P=a.x,O=a.y,b=a.z;return o[0]=(1-(T+y))*P,o[1]=(x+N)*P,o[2]=(E-U)*P,o[3]=0,o[4]=(x-N)*O,o[5]=(1-(_+y))*O,o[6]=(S+A)*O,o[7]=0,o[8]=(E+U)*b,o[9]=(S-A)*b,o[10]=(1-(_+T))*b,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];const l=this.determinantAffine();if(l===0)return a.set(1,1,1),n.identity(),this;let u=oo.set(o[0],o[1],o[2]).length();const f=oo.set(o[4],o[5],o[6]).length(),d=oo.set(o[8],o[9],o[10]).length();l<0&&(u=-u),fa.copy(this);const p=1/u,g=1/f,v=1/d;return fa.elements[0]*=p,fa.elements[1]*=p,fa.elements[2]*=p,fa.elements[4]*=g,fa.elements[5]*=g,fa.elements[6]*=g,fa.elements[8]*=v,fa.elements[9]*=v,fa.elements[10]*=v,n.setFromRotationMatrix(fa),a.x=u,a.y=f,a.z=d,this}makePerspective(t,n,a,o,l,u,f=_a,d=!1){const p=this.elements,g=2*l/(n-t),v=2*l/(a-o),_=(n+t)/(n-t),x=(a+o)/(a-o);let E,T;if(d)E=l/(u-l),T=u*l/(u-l);else if(f===_a)E=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(f===gc)E=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,l,u,f=_a,d=!1){const p=this.elements,g=2/(n-t),v=2/(a-o),_=-(n+t)/(n-t),x=-(a+o)/(a-o);let E,T;if(d)E=1/(u-l),T=u/(u-l);else if(f===_a)E=-2/(u-l),T=-(u+l)/(u-l);else if(f===gc)E=-1/(u-l),T=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=x,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}};Ff.prototype.isMatrix4=!0;let Ke=Ff;const oo=new V,fa=new Ke,S2=new V(0,0,0),M2=new V(1,1,1),Is=new V,Pu=new V,zi=new V,wx=new Ke,Rx=new us;class fs{constructor(t=0,n=0,a=0,o=fs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,l=o[0],u=o[4],f=o[8],d=o[1],p=o[5],g=o[9],v=o[2],_=o[6],x=o[10];switch(n){case"XYZ":this._y=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,x),this._z=Math.atan2(d,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-Ae(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(f,x));break;case"XZY":this._z=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-g,x),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return wx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wx,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Rx.setFromEuler(this),this.setFromQuaternion(Rx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fs.DEFAULT_ORDER="XYZ";class py{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let b2=0;const Cx=new V,lo=new us,Ja=new Ke,Iu=new V,Hl=new V,E2=new V,T2=new us,Nx=new V(1,0,0),Dx=new V(0,1,0),Lx=new V(0,0,1),Ux={type:"added"},A2={type:"removed"},co={type:"childadded",child:null},hp={type:"childremoved",child:null};class Cn extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const t=new V,n=new fs,a=new us,o=new V(1,1,1);function l(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(l),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ke},normalMatrix:{value:new pe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new py,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return lo.setFromAxisAngle(t,n),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,n){return lo.setFromAxisAngle(t,n),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(Nx,t)}rotateY(t){return this.rotateOnAxis(Dx,t)}rotateZ(t){return this.rotateOnAxis(Lx,t)}translateOnAxis(t,n){return Cx.copy(t).applyQuaternion(this.quaternion),this.position.add(Cx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Nx,t)}translateY(t){return this.translateOnAxis(Dx,t)}translateZ(t){return this.translateOnAxis(Lx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ja.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Iu.copy(t):Iu.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),Hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ja.lookAt(Hl,Iu,this.up):Ja.lookAt(Iu,Hl,this.up),this.quaternion.setFromRotationMatrix(Ja),o&&(Ja.extractRotation(o.matrixWorld),lo.setFromRotationMatrix(Ja),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(We("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ux),co.child=t,this.dispatchEvent(co),co.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(A2),hp.child=t,this.dispatchEvent(hp),hp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ja.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ja.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ja),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ux),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,n);if(u!==void 0)return u}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hl,t,E2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hl,T2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,a=t.y,o=t.z,l=this.matrix.elements;l[12]+=n-l[0]*n-l[4]*a-l[8]*o,l[13]+=a-l[1]*n-l[5]*a-l[9]*o,l[14]+=o-l[2]*n-l[6]*a-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n,a=!1){const o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,a)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(t.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let p=0,g=d.length;p<g;p++){const v=d[p];l(t.shapes,v)}else l(t.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,p=this.material.length;d<p;d++)f.push(l(t.materials,this.material[d]));o.material=f}else o.material=l(t.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];o.animations.push(l(t.animations,d))}}if(n){const f=u(t.geometries),d=u(t.materials),p=u(t.textures),g=u(t.images),v=u(t.shapes),_=u(t.skeletons),x=u(t.animations),E=u(t.nodes);f.length>0&&(a.geometries=f),d.length>0&&(a.materials=d),p.length>0&&(a.textures=p),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),_.length>0&&(a.skeletons=_),x.length>0&&(a.animations=x),E.length>0&&(a.nodes=E)}return a.object=o,a;function u(f){const d=[];for(const p in f){const g=f[p];delete g.metadata,d.push(g)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Cn.DEFAULT_UP=new V(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class zn extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w2={type:"move"};class dp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,l=null,u=null;const f=this._targetRay,d=this._grip,p=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(p&&t.hand){u=!0;for(const T of t.hand.values()){const S=n.getJointPose(T,a),y=this._getHandJoint(p,T);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const g=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=g.position.distanceTo(v.position),x=.02,E=.005;p.inputState.pinching&&_>x+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&_<=x-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(l=n.getPose(t.gripSpace,a),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:t,target:this})));f!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(w2)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new zn;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}const my={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},zu={h:0,s:0,l:0};function pp(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}class Kt{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,n),this}setRGB(t,n,a,o=Ue.workingColorSpace){return this.r=t,this.g=n,this.b=a,Ue.colorSpaceToWorking(this,o),this}setHSL(t,n,a,o=Ue.workingColorSpace){if(t=d2(t,1),n=Ae(n,0,1),a=Ae(a,0,1),n===0)this.r=this.g=this.b=a;else{const l=a<=.5?a*(1+n):a+n-a*n,u=2*a-l;this.r=pp(u,l,t+1/3),this.g=pp(u,l,t),this.b=pp(u,l,t-1/3)}return Ue.colorSpaceToWorking(this,o),this}setStyle(t,n=kn){function a(l){l!==void 0&&parseFloat(l)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return a(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,n);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return a(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,n);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return a(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,n);break;default:he("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(l,16),n);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=kn){const a=my[t.toLowerCase()];return a!==void 0?this.setHex(a,n):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return Ue.workingToColorSpace(fi.copy(this),t),Math.round(Ae(fi.r*255,0,255))*65536+Math.round(Ae(fi.g*255,0,255))*256+Math.round(Ae(fi.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ue.workingColorSpace){Ue.workingToColorSpace(fi.copy(this),n);const a=fi.r,o=fi.g,l=fi.b,u=Math.max(a,o,l),f=Math.min(a,o,l);let d,p;const g=(f+u)/2;if(f===u)d=0,p=0;else{const v=u-f;switch(p=g<=.5?v/(u+f):v/(2-u-f),u){case a:d=(o-l)/v+(o<l?6:0);break;case o:d=(l-a)/v+2;break;case l:d=(a-o)/v+4;break}d/=6}return t.h=d,t.s=p,t.l=g,t}getRGB(t,n=Ue.workingColorSpace){return Ue.workingToColorSpace(fi.copy(this),n),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=kn){Ue.workingToColorSpace(fi.copy(this),t);const n=fi.r,a=fi.g,o=fi.b;return t!==kn?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+n,zs.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(zs),t.getHSL(zu);const a=op(zs.h,zu.h,n),o=op(zs.s,zu.s,n),l=op(zs.l,zu.l,n);return this.setHSL(a,o,l),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,l=t.elements;return this.r=l[0]*n+l[3]*a+l[6]*o,this.g=l[1]*n+l[4]*a+l[7]*o,this.b=l[2]*n+l[5]*a+l[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fi=new Kt;Kt.NAMES=my;class u0{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=n}clone(){return new u0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class R2 extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ha=new V,ja=new V,mp=new V,$a=new V,uo=new V,fo=new V,Ox=new V,gp=new V,vp=new V,_p=new V,xp=new _n,yp=new _n,Sp=new _n;class ia{constructor(t=new V,n=new V,a=new V){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),ha.subVectors(t,n),o.cross(ha);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(t,n,a,o,l){ha.subVectors(o,n),ja.subVectors(a,n),mp.subVectors(t,n);const u=ha.dot(ha),f=ha.dot(ja),d=ha.dot(mp),p=ja.dot(ja),g=ja.dot(mp),v=u*p-f*f;if(v===0)return l.set(0,0,0),null;const _=1/v,x=(p*d-f*g)*_,E=(u*g-f*d)*_;return l.set(1-x-E,E,x)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,$a)===null?!1:$a.x>=0&&$a.y>=0&&$a.x+$a.y<=1}static getInterpolation(t,n,a,o,l,u,f,d){return this.getBarycoord(t,n,a,o,$a)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,$a.x),d.addScaledVector(u,$a.y),d.addScaledVector(f,$a.z),d)}static getInterpolatedAttribute(t,n,a,o,l,u){return xp.setScalar(0),yp.setScalar(0),Sp.setScalar(0),xp.fromBufferAttribute(t,n),yp.fromBufferAttribute(t,a),Sp.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(xp,l.x),u.addScaledVector(yp,l.y),u.addScaledVector(Sp,l.z),u}static isFrontFacing(t,n,a,o){return ha.subVectors(a,n),ja.subVectors(t,n),ha.cross(ja).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ha.subVectors(this.c,this.b),ja.subVectors(this.a,this.b),ha.cross(ja).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ia.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return ia.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,l){return ia.getInterpolation(t,this.a,this.b,this.c,n,a,o,l)}containsPoint(t){return ia.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ia.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,l=this.c;let u,f;uo.subVectors(o,a),fo.subVectors(l,a),gp.subVectors(t,a);const d=uo.dot(gp),p=fo.dot(gp);if(d<=0&&p<=0)return n.copy(a);vp.subVectors(t,o);const g=uo.dot(vp),v=fo.dot(vp);if(g>=0&&v<=g)return n.copy(o);const _=d*v-g*p;if(_<=0&&d>=0&&g<=0&&d-g>0)return u=d/(d-g),n.copy(a).addScaledVector(uo,u);_p.subVectors(t,l);const x=uo.dot(_p),E=fo.dot(_p);if(E>=0&&x<=E)return n.copy(l);const T=x*p-d*E;if(T<=0&&p>=0&&E<=0)return f=p/(p-E),n.copy(a).addScaledVector(fo,f);const S=g*E-x*v;if(S<=0&&v-g>=0&&x-E>=0)return Ox.subVectors(l,o),f=(v-g)/(v-g+(x-E)),n.copy(o).addScaledVector(Ox,f);const y=1/(S+T+_);return u=T*y,f=_*y,n.copy(a).addScaledVector(uo,u).addScaledVector(fo,f)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class wr{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(da.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(da.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=da.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const l=a.getAttribute("position");if(n===!0&&l!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)t.isMesh===!0?t.getVertexPosition(u,da):da.fromBufferAttribute(l,u),da.applyMatrix4(t.matrixWorld),this.expandByPoint(da);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bu.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Bu.copy(a.boundingBox)),Bu.applyMatrix4(t.matrixWorld),this.union(Bu)}const o=t.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,da),da.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vl),Fu.subVectors(this.max,Vl),ho.subVectors(t.a,Vl),po.subVectors(t.b,Vl),mo.subVectors(t.c,Vl),Bs.subVectors(po,ho),Fs.subVectors(mo,po),dr.subVectors(ho,mo);let n=[0,-Bs.z,Bs.y,0,-Fs.z,Fs.y,0,-dr.z,dr.y,Bs.z,0,-Bs.x,Fs.z,0,-Fs.x,dr.z,0,-dr.x,-Bs.y,Bs.x,0,-Fs.y,Fs.x,0,-dr.y,dr.x,0];return!Mp(n,ho,po,mo,Fu)||(n=[1,0,0,0,1,0,0,0,1],!Mp(n,ho,po,mo,Fu))?!1:(Gu.crossVectors(Bs,Fs),n=[Gu.x,Gu.y,Gu.z],Mp(n,ho,po,mo,Fu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,da).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(da).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ts=[new V,new V,new V,new V,new V,new V,new V,new V],da=new V,Bu=new wr,ho=new V,po=new V,mo=new V,Bs=new V,Fs=new V,dr=new V,Vl=new V,Fu=new V,Gu=new V,pr=new V;function Mp(s,t,n,a,o){for(let l=0,u=s.length-3;l<=u;l+=3){pr.fromArray(s,l);const f=o.x*Math.abs(pr.x)+o.y*Math.abs(pr.y)+o.z*Math.abs(pr.z),d=t.dot(pr),p=n.dot(pr),g=a.dot(pr);if(Math.max(-Math.max(d,p,g),Math.min(d,p,g))>f)return!1}return!0}const Pn=new V,Hu=new Gt;let C2=0;class Vn extends Tr{constructor(t,n,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=cy,this.updateRanges=[],this.gpuType=va,this.version=0,this._normalizationScale=t!==void 0?Hf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Hu.fromBufferAttribute(this,n),Hu.applyMatrix3(t),this.setXY(n,Hu.x,Hu.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Pn.fromBufferAttribute(this,n),Pn.applyMatrix3(t),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)Pn.fromBufferAttribute(this,n),Pn.applyMatrix4(t),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)Pn.fromBufferAttribute(this,n),Pn.applyNormalMatrix(t),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)Pn.fromBufferAttribute(this,n),Pn.transformDirection(t),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,n,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),o=this._normalize(o)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,l){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),o=this._normalize(o),l=this._normalize(l)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=l,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):fy(t,this.array)}_normalize(t){const n=this._normalizationScale;return n!==void 0?Math.round(t*n):hy(t,this.array)}}class gy extends Vn{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class vy extends Vn{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class Ie extends Vn{constructor(t,n,a){super(new Float32Array(t),n,a)}}const N2=new wr,kl=new V,bp=new V;class Wo{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):N2.setFromPoints(t).getCenter(a);let o=0;for(let l=0,u=t.length;l<u;l++)o=Math.max(o,a.distanceToSquared(t[l]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kl.subVectors(t,this.center);const n=kl.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(kl,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kl.copy(t.center).add(bp)),this.expandByPoint(kl.copy(t.center).sub(bp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let D2=0;const $i=new Ke,Ep=new Cn,go=new V,Bi=new wr,Xl=new wr,Qn=new V;class bn extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D2++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c2(t)?vy:gy)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const l=new pe().getNormalMatrix(t);a.applyNormalMatrix(l),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,n,a){return $i.makeTranslation(t,n,a),this.applyMatrix4($i),this}scale(t,n,a){return $i.makeScale(t,n,a),this.applyMatrix4($i),this}lookAt(t){return Ep.lookAt(t),Ep.updateMatrix(),this.applyMatrix4(Ep.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,l=t.length;o<l;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ie(a,3))}else{const a=Math.min(t.length,n.count);for(let o=0;o<a;o++){const l=t[o];n.setXYZ(o,l.x,l.y,l.z||0)}t.length>n.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const l=n[a];Bi.setFromBufferAttribute(l),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const a=this.boundingSphere.center;if(Bi.setFromBufferAttribute(t),n)for(let l=0,u=n.length;l<u;l++){const f=n[l];Xl.setFromBufferAttribute(f),this.morphTargetsRelative?(Qn.addVectors(Bi.min,Xl.min),Bi.expandByPoint(Qn),Qn.addVectors(Bi.max,Xl.max),Bi.expandByPoint(Qn)):(Bi.expandByPoint(Xl.min),Bi.expandByPoint(Xl.max))}Bi.getCenter(a);let o=0;for(let l=0,u=t.count;l<u;l++)Qn.fromBufferAttribute(t,l),o=Math.max(o,a.distanceToSquared(Qn));if(n)for(let l=0,u=n.length;l<u;l++){const f=n[l],d=this.morphTargetsRelative;for(let p=0,g=f.count;p<g;p++)Qn.fromBufferAttribute(f,p),d&&(go.fromBufferAttribute(t,p),Qn.add(go)),o=Math.max(o,a.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,l=n.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==a.count)&&(u=new Vn(new Float32Array(4*a.count),4),this.setAttribute("tangent",u));const f=[],d=[],p=new Uint8Array(a.count);for(let F=0;F<a.count;F++)f[F]=new V,d[F]=new V;const g=new V,v=new V,_=new V,x=new Gt,E=new Gt,T=new Gt,S=new V,y=new V;function A(F,G,K){p[F]=p[G]=p[K]=1,g.fromBufferAttribute(a,F),v.fromBufferAttribute(a,G),_.fromBufferAttribute(a,K),x.fromBufferAttribute(l,F),E.fromBufferAttribute(l,G),T.fromBufferAttribute(l,K),v.sub(g),_.sub(g),E.sub(x),T.sub(x);const j=1/(E.x*T.y-T.x*E.y);isFinite(j)&&(S.copy(v).multiplyScalar(T.y).addScaledVector(_,-E.y).multiplyScalar(j),y.copy(_).multiplyScalar(E.x).addScaledVector(v,-T.x).multiplyScalar(j),f[F].add(S),f[G].add(S),f[K].add(S),d[F].add(y),d[G].add(y),d[K].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let F=0,G=U.length;F<G;++F){const K=U[F],j=K.start,it=K.count;for(let k=j,at=j+it;k<at;k+=3)A(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const N=new V,P=new V,O=new V,b=new V;function R(F){O.fromBufferAttribute(o,F),b.copy(O);const G=f[F];N.copy(G),N.sub(O.multiplyScalar(O.dot(G))).normalize(),P.crossVectors(b,G);const j=P.dot(d[F])<0?-1:1;u.setXYZW(F,N.x,N.y,N.z,j)}for(let F=0,G=a.count;F<G;++F)p[F]&&R(F);this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new Vn(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let _=0,x=a.count;_<x;_++)a.setXYZ(_,0,0,0);const o=new V,l=new V,u=new V,f=new V,d=new V,p=new V,g=new V,v=new V;if(t)for(let _=0,x=t.count;_<x;_+=3){const E=t.getX(_+0),T=t.getX(_+1),S=t.getX(_+2);o.fromBufferAttribute(n,E),l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),g.subVectors(u,l),v.subVectors(o,l),g.cross(v),f.fromBufferAttribute(a,E),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,S),f.add(g),d.add(g),p.add(g),a.setXYZ(E,f.x,f.y,f.z),a.setXYZ(T,d.x,d.y,d.z),a.setXYZ(S,p.x,p.y,p.z)}else for(let _=0,x=n.count;_<x;_+=3)o.fromBufferAttribute(n,_+0),l.fromBufferAttribute(n,_+1),u.fromBufferAttribute(n,_+2),g.subVectors(u,l),v.subVectors(o,l),g.cross(v),a.setXYZ(_+0,g.x,g.y,g.z),a.setXYZ(_+1,g.x,g.y,g.z),a.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)Qn.fromBufferAttribute(t,n),Qn.normalize(),t.setXYZ(n,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(f,d){const p=f.array,g=f.itemSize,v=f.normalized,_=new p.constructor(d.length*g);let x=0,E=0;for(let T=0,S=d.length;T<S;T++){f.isInterleavedBufferAttribute?x=d[T]*f.data.stride+f.offset:x=d[T]*g;for(let y=0;y<g;y++)_[E++]=p[x++]}return new Vn(_,g,v)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new bn,a=this.index.array,o=this.attributes;for(const f in o){const d=o[f],p=t(d,a);n.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const d=[],p=l[f];for(let g=0,v=p.length;g<v;g++){const _=p[g],x=t(_,a);d.push(x)}n.morphAttributes[f]=d}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,d=u.length;f<d;f++){const p=u[f];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const p in d)d[p]!==void 0&&(t[p]=d[p]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const d in a){const p=a[d];t.data.attributes[d]=p.toJSON(t.data)}const o={};let l=!1;for(const d in this.morphAttributes){const p=this.morphAttributes[d],g=[];for(let v=0,_=p.length;v<_;v++){const x=p[v];g.push(x.toJSON(t.data))}g.length>0&&(o[d]=g,l=!0)}l&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(t.data.boundingSphere=f.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(n))}const l=t.morphAttributes;for(const p in l){const g=[],v=l[p];for(let _=0,x=v.length;_<x;_++)g.push(v[_].clone(n));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let p=0,g=u.length;p<g;p++){const v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}const f=t.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class L2{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=cy,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,a){t*=this.stride,a*=n.stride;for(let o=0,l=this.stride;o<l;o++)this.array[t+o]=n.array[a+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const n=Px(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=this.array.slice(0).buffer);const a=new this.array.constructor(t.arrayBuffers[n]),o=new this.constructor(a,this.stride);return o.setUsage(this.usage),o}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const n=Px(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const a={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}}function Px(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ar()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const mi=new V;class Lf{constructor(t,n,a,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=a,this.normalized=o,this._normalizationScale=t!==void 0?Hf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,a=this.data.count;n<a;n++)mi.fromBufferAttribute(this,n),mi.applyMatrix4(t),this.setXYZ(n,mi.x,mi.y,mi.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)mi.fromBufferAttribute(this,n),mi.applyNormalMatrix(t),this.setXYZ(n,mi.x,mi.y,mi.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)mi.fromBufferAttribute(this,n),mi.transformDirection(t),this.setXYZ(n,mi.x,mi.y,mi.z);return this}getComponent(t,n){let a=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,n,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+n]=a,this}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(t,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),a=this._normalize(a)),this.data.array[t+0]=n,this.data.array[t+1]=a,this}setXYZ(t,n,a,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),a=this._normalize(a),o=this._normalize(o)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this}setXYZW(t,n,a,o,l){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),a=this._normalize(a),o=this._normalize(o),l=this._normalize(l)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this.data.array[t+3]=l,this}clone(t){if(t===void 0){Nf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)n.push(this.data.array[o+l])}return new Vn(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Lf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)n.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):fy(t,this.data.array)}_normalize(t){const n=this._normalizationScale;return n!==void 0?Math.round(t*n):hy(t,this.data.array)}}const Tp=new V,U2=new V,O2=new pe;class Xs{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=Tp.subVectors(a,n).cross(U2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,a=!0){const o=t.delta(Tp),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/l;return a===!0&&(u<0||u>1)?null:n.copy(t.start).addScaledVector(o,u)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||O2.getNormalMatrix(t),o=this.coplanarPoint(Tp).applyMatrix4(t),l=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(l),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let P2=0;class Rr extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Oo,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Q1,this.blendDst=J1,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=dc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sp,this.stencilZFail=sp,this.stencilZPass=sp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){he(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){he(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector2&&a&&a.isVector2||o&&o.isEuler&&a&&a.isEuler||o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(l){const u=[];for(const f in l){const d=l[f];delete d.metadata,u.push(d)}return u}if(n){const l=o(t.textures),u=o(t.images);l.length>0&&(a.textures=l),u.length>0&&(a.images=u)}return a}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new Xs().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new Gt().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let l=0;l!==o;++l)a[l]=n[l].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class is extends Rr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vo;const Wl=new V,_o=new V,xo=new V,yo=new Gt,ql=new Gt,_y=new Ke,Vu=new V,Yl=new V,ku=new V,Ix=new Gt,Ap=new Gt,zx=new Gt;class Gs extends Cn{constructor(t=new is){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new bn;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new L2(n,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Lf(a,3,0,!1)),vo.setAttribute("uv",new Lf(a,2,3,!1))}this.geometry=vo,this.material=t,this.center=new Gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,n){t.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),_y.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-xo.z);const a=this.material.rotation;let o,l;a!==0&&(l=Math.cos(a),o=Math.sin(a));const u=this.center;Xu(Vu.set(-.5,-.5,0),xo,u,_o,o,l),Xu(Yl.set(.5,-.5,0),xo,u,_o,o,l),Xu(ku.set(.5,.5,0),xo,u,_o,o,l),Ix.set(0,0),Ap.set(1,0),zx.set(1,1);let f=t.ray.intersectTriangle(Vu,Yl,ku,!1,Wl);if(f===null&&(Xu(Yl.set(-.5,.5,0),xo,u,_o,o,l),Ap.set(0,1),f=t.ray.intersectTriangle(Vu,ku,Yl,!1,Wl),f===null))return;const d=t.ray.origin.distanceTo(Wl);d<t.near||d>t.far||n.push({distance:d,point:Wl.clone(),uv:ia.getInterpolation(Wl,Vu,Yl,ku,Ix,Ap,zx,new Gt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const n=super.toJSON(t);return n.object.center=this.center.toArray(),n}}function Xu(s,t,n,a,o,l){yo.subVectors(s,n).addScalar(.5).multiply(a),o!==void 0?(ql.x=l*yo.x-o*yo.y,ql.y=o*yo.x+l*yo.y):ql.copy(yo),s.copy(t),s.x+=ql.x,s.y+=ql.y,s.applyMatrix4(_y)}const es=new V,wp=new V,Wu=new V,qu=new V;class xy{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=es.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,n),es.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){wp.copy(t).add(n).multiplyScalar(.5),Wu.copy(n).sub(t).normalize(),qu.copy(this.origin).sub(wp);const l=t.distanceTo(n)*.5,u=-this.direction.dot(Wu),f=qu.dot(this.direction),d=-qu.dot(Wu),p=qu.lengthSq(),g=Math.abs(1-u*u);let v,_,x,E;if(g>0)if(v=u*d-f,_=u*f-d,E=l*g,v>=0)if(_>=-E)if(_<=E){const T=1/g;v*=T,_*=T,x=v*(v+u*_+2*f)+_*(u*v+_+2*d)+p}else _=l,v=Math.max(0,-(u*_+f)),x=-v*v+_*(_+2*d)+p;else _=-l,v=Math.max(0,-(u*_+f)),x=-v*v+_*(_+2*d)+p;else _<=-E?(v=Math.max(0,-(-u*l+f)),_=v>0?-l:Math.min(Math.max(-l,-d),l),x=-v*v+_*(_+2*d)+p):_<=E?(v=0,_=Math.min(Math.max(-l,-d),l),x=_*(_+2*d)+p):(v=Math.max(0,-(u*l+f)),_=v>0?l:Math.min(Math.max(-l,-d),l),x=-v*v+_*(_+2*d)+p);else _=u>0?-l:l,v=Math.max(0,-(u*_+f)),x=-v*v+_*(_+2*d)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(wp).addScaledVector(Wu,_),x}intersectSphere(t,n){if(t.radius<0)return null;es.subVectors(t.center,this.origin);const a=es.dot(this.direction),o=es.dot(es)-a*a,l=t.radius*t.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=a-u,d=a+u;return d<0?null:f<0?this.at(d,n):this.at(f,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,l,u,f,d;const p=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(a=(t.min.x-_.x)*p,o=(t.max.x-_.x)*p):(a=(t.max.x-_.x)*p,o=(t.min.x-_.x)*p),g>=0?(l=(t.min.y-_.y)*g,u=(t.max.y-_.y)*g):(l=(t.max.y-_.y)*g,u=(t.min.y-_.y)*g),a>u||l>o||((l>a||isNaN(a))&&(a=l),(u<o||isNaN(o))&&(o=u),v>=0?(f=(t.min.z-_.z)*v,d=(t.max.z-_.z)*v):(f=(t.max.z-_.z)*v,d=(t.min.z-_.z)*v),a>d||f>o)||((f>a||a!==a)&&(a=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,n,a,o,l){const u=this.origin,f=this.direction,d=f.x,p=f.y,g=f.z,v=t.x-u.x,_=t.y-u.y,x=t.z-u.z,E=n.x-u.x,T=n.y-u.y,S=n.z-u.z,y=a.x-u.x,A=a.y-u.y,U=a.z-u.z,N=Math.abs(d),P=Math.abs(p),O=Math.abs(g);let b,R,F,G,K,j,it,k,at,z,H,ot;if(N>=P&&N>=O?(F=d,j=v,at=E,ot=y,d>=0?(b=p,R=g,G=_,K=x,it=T,k=S,z=A,H=U):(b=g,R=p,G=x,K=_,it=S,k=T,z=U,H=A)):P>=O?(F=p,j=_,at=T,ot=A,p>=0?(b=g,R=d,G=x,K=v,it=S,k=E,z=U,H=y):(b=d,R=g,G=v,K=x,it=E,k=S,z=y,H=U)):(F=g,j=x,at=S,ot=U,g>=0?(b=d,R=p,G=v,K=_,it=E,k=T,z=y,H=A):(b=p,R=d,G=_,K=v,it=T,k=E,z=A,H=y)),F===0)return null;const et=b/F,ft=R/F,w=1/F,X=G-et*j,Y=K-ft*j,B=it-et*at,$=k-ft*at,dt=z-et*ot,Mt=H-ft*ot,St=dt*$-Mt*B,wt=X*Mt-Y*dt,le=B*Y-$*X;if(o){if(St<0||wt<0||le<0)return null}else if((St<0||wt<0||le<0)&&(St>0||wt>0||le>0))return null;const Zt=St+wt+le;if(Zt===0)return null;const _e=w*(St*j+wt*at+le*ot);return(Zt>0?_e<0:_e>0)?null:this.at(_e/Zt,l)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pa extends Rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=j1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Bx=new Ke,mr=new xy,Yu=new Wo,Fx=new V,Ku=new V,Zu=new V,Qu=new V,Rp=new V,Ju=new V,Gx=new V,ju=new V;class oe extends Cn{constructor(t=new bn,n=new pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,l=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const f=this.morphTargetInfluences;if(l&&f){Ju.set(0,0,0);for(let d=0,p=l.length;d<p;d++){const g=f[d],v=l[d];g!==0&&(Rp.fromBufferAttribute(v,t),u?Ju.addScaledVector(Rp,g):Ju.addScaledVector(Rp.sub(n),g))}n.add(Ju)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const a=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Yu.copy(a.boundingSphere),Yu.applyMatrix4(l),mr.copy(t.ray).recast(t.near),!(Yu.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Yu,Fx)===null||mr.origin.distanceToSquared(Fx)>(t.far-t.near)**2))&&(Bx.copy(l).invert(),mr.copy(t.ray).applyMatrix4(Bx),!(a.boundingBox!==null&&mr.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,mr)))}_computeIntersections(t,n,a){let o;const l=this.geometry,u=this.material,f=l.index,d=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,v=l.attributes.normal,_=l.groups,x=l.drawRange;if(f!==null)if(Array.isArray(u))for(let E=0,T=_.length;E<T;E++){const S=_[E],y=u[S.materialIndex],A=Math.max(S.start,x.start),U=Math.min(f.count,Math.min(S.start+S.count,x.start+x.count));for(let N=A,P=U;N<P;N+=3){const O=f.getX(N),b=f.getX(N+1),R=f.getX(N+2);o=$u(this,y,t,a,p,g,v,O,b,R),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),T=Math.min(f.count,x.start+x.count);for(let S=E,y=T;S<y;S+=3){const A=f.getX(S),U=f.getX(S+1),N=f.getX(S+2);o=$u(this,u,t,a,p,g,v,A,U,N),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let E=0,T=_.length;E<T;E++){const S=_[E],y=u[S.materialIndex],A=Math.max(S.start,x.start),U=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let N=A,P=U;N<P;N+=3){const O=N,b=N+1,R=N+2;o=$u(this,y,t,a,p,g,v,O,b,R),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),T=Math.min(d.count,x.start+x.count);for(let S=E,y=T;S<y;S+=3){const A=S,U=S+1,N=S+2;o=$u(this,u,t,a,p,g,v,A,U,N),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function I2(s,t,n,a,o,l,u,f){let d;if(t.side===vi?d=a.intersectTriangle(u,l,o,!0,f):d=a.intersectTriangle(o,l,u,t.side===yr,f),d===null)return null;ju.copy(f),ju.applyMatrix4(s.matrixWorld);const p=n.ray.origin.distanceTo(ju);return p<n.near||p>n.far?null:{distance:p,point:ju.clone(),object:s}}function $u(s,t,n,a,o,l,u,f,d,p){s.getVertexPosition(f,Ku),s.getVertexPosition(d,Zu),s.getVertexPosition(p,Qu);const g=I2(s,t,n,a,Ku,Zu,Qu,Gx);if(g){const v=new V;ia.getBarycoord(Gx,Ku,Zu,Qu,v),o&&(g.uv=ia.getInterpolatedAttribute(o,f,d,p,v,new Gt)),l&&(g.uv1=ia.getInterpolatedAttribute(l,f,d,p,v,new Gt)),u&&(g.normal=ia.getInterpolatedAttribute(u,f,d,p,v,new V),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const _={a:f,b:d,c:p,normal:new V,materialIndex:0};ia.getNormal(Ku,Zu,Qu,_.normal),g.face=_,g.barycoord=v}return g}class yy extends $n{constructor(t=null,n=1,a=1,o,l,u,f,d,p=oi,g=oi,v,_){super(null,u,f,d,p,g,o,l,v,_),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hx extends Vn{constructor(t,n,a,o=1){super(t,n,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const So=new Ke,Vx=new Ke,tf=[],kx=new wr,z2=new Ke,Kl=new oe,Zl=new Wo;class Cp extends oe{constructor(t,n,a){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Hx(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<a;o++)this.setMatrixAt(o,z2)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new wr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,So),kx.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(kx)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,So),Zl.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(Zl)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const a=n.morphTargetInfluences,o=this.morphTexture.source.data.data,l=a.length+1,u=t*l+1;for(let f=0;f<a.length;f++)a[f]=o[u+f]}raycast(t,n){const a=this.matrixWorld,o=this.count;if(Kl.geometry=this.geometry,Kl.material=this.material,Kl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zl.copy(this.boundingSphere),Zl.applyMatrix4(a),t.ray.intersectsSphere(Zl)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,So),Vx.multiplyMatrices(a,So),Kl.matrixWorld=Vx,Kl.raycast(t,tf);for(let u=0,f=tf.length;u<f;u++){const d=tf[u];d.instanceId=l,d.object=this,n.push(d)}tf.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Hx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){const a=n.morphTargetInfluences,o=a.length+1;this.morphTexture===null&&(this.morphTexture=new yy(new Float32Array(o*this.count),o,this.count,s0,va));const l=this.morphTexture.source.data.data;let u=0;for(let p=0;p<a.length;p++)u+=a[p];const f=this.geometry.morphTargetsRelative?1:1-u,d=o*t;return l[d]=f,l.set(a,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gr=new Wo,B2=new Gt(.5,.5),ef=new V;class vc{constructor(t=new Xs,n=new Xs,a=new Xs,o=new Xs,l=new Xs,u=new Xs){this.planes=[t,n,a,o,l,u]}set(t,n,a,o,l,u){const f=this.planes;return f[0].copy(t),f[1].copy(n),f[2].copy(a),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=_a,a=!1){const o=this.planes,l=t.elements,u=l[0],f=l[1],d=l[2],p=l[3],g=l[4],v=l[5],_=l[6],x=l[7],E=l[8],T=l[9],S=l[10],y=l[11],A=l[12],U=l[13],N=l[14],P=l[15];if(o[0].setComponents(p-u,x-g,y-E,P-A).normalize(),o[1].setComponents(p+u,x+g,y+E,P+A).normalize(),o[2].setComponents(p+f,x+v,y+T,P+U).normalize(),o[3].setComponents(p-f,x-v,y-T,P-U).normalize(),a)o[4].setComponents(d,_,S,N).normalize(),o[5].setComponents(p-d,x-_,y-S,P-N).normalize();else if(o[4].setComponents(p-d,x-_,y-S,P-N).normalize(),n===_a)o[5].setComponents(p+d,x+_,y+S,P+N).normalize();else if(n===gc)o[5].setComponents(d,_,S,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){gr.center.set(0,0,0);const n=B2.distanceTo(t.center);return gr.radius=.7071067811865476+n,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let l=0;l<6;l++)if(n[l].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(ef.x=o.normal.x>0?t.max.x:t.min.x,ef.y=o.normal.y>0?t.max.y:t.min.y,ef.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ef)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xx=new Ke;class f0{constructor(){this.coordinateSystem=_a,this._frustums=[],this._count=0}setFromArrayCamera(t){const n=t.cameras,a=this._frustums;for(let o=0;o<n.length;o++){const l=n[o];Xx.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),a[o]===void 0&&(a[o]=new vc),a[o].setFromProjectionMatrix(Xx,l.coordinateSystem,l.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsBox(t))return!0;return!1}containsPoint(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const n=this._frustums,a=t._frustums;for(let o=0;o<t._count;o++)n[o]===void 0&&(n[o]=new vc),n[o].copy(a[o]);return this._count=t._count,this}clone(){return new f0().copy(this)}}class F2 extends Rr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wx=new Ke,Om=new xy,nf=new Wo,af=new V;class vf extends Cn{constructor(t=new bn,n=new F2){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const a=this.geometry,o=this.matrixWorld,l=t.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),nf.copy(a.boundingSphere),nf.applyMatrix4(o),nf.radius+=l,t.ray.intersectsSphere(nf)===!1)return;Wx.copy(o).invert(),Om.copy(t.ray).applyMatrix4(Wx);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,p=a.index,v=a.attributes.position;if(p!==null){const _=Math.max(0,u.start),x=Math.min(p.count,u.start+u.count);for(let E=_,T=x;E<T;E++){const S=p.getX(E);af.fromBufferAttribute(v,S),qx(af,S,d,o,t,n,this)}}else{const _=Math.max(0,u.start),x=Math.min(v.count,u.start+u.count);for(let E=_,T=x;E<T;E++)af.fromBufferAttribute(v,E),qx(af,E,d,o,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function qx(s,t,n,a,o,l,u){const f=Om.distanceSqToPoint(s);if(f<n){const d=new V;Om.closestPointToPoint(s,d),d.applyMatrix4(a);const p=o.ray.origin.distanceTo(d);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(f),point:d,index:t,face:null,faceIndex:null,barycoord:null,object:u})}}class Sy extends $n{constructor(t=[],n=Go,a,o,l,u,f,d,p,g){super(t,n,a,o,l,u,f,d,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vf extends $n{constructor(t,n,a,o,l,u,f,d,p){super(t,n,a,o,l,u,f,d,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vo extends $n{constructor(t,n,a=Ra,o,l,u,f=oi,d=oi,p,g=Ks,v=1){if(g!==Ks&&g!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:n,depth:v};super(_,o,l,u,f,d,g,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new c0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}}class My extends Vo{constructor(t,n=Ra,a=Go,o,l,u=oi,f=oi,d,p=Ks){const g={width:t,height:t,depth:1},v=[g,g,g,g,g,g];super(t,t,n,a,o,l,u,f,d,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class by extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ea extends bn{constructor(t=1,n=1,a=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const d=[],p=[],g=[],v=[];let _=0,x=0;E("z","y","x",-1,-1,a,n,t,u,l,0),E("z","y","x",1,-1,a,n,-t,u,l,1),E("x","z","y",1,1,t,a,n,o,u,2),E("x","z","y",1,-1,t,a,-n,o,u,3),E("x","y","z",1,-1,t,n,a,o,l,4),E("x","y","z",-1,-1,t,n,-a,o,l,5),this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(v,2));function E(T,S,y,A,U,N,P,O,b,R,F){const G=N/b,K=P/R,j=N/2,it=P/2,k=O/2,at=b+1,z=R+1;let H=0,ot=0;const et=new V;for(let ft=0;ft<z;ft++){const w=ft*K-it;for(let X=0;X<at;X++){const Y=X*G-j;et[T]=Y*A,et[S]=w*U,et[y]=k,p.push(et.x,et.y,et.z),et[T]=0,et[S]=0,et[y]=O>0?1:-1,g.push(et.x,et.y,et.z),v.push(X/b),v.push(1-ft/R),H+=1}}for(let ft=0;ft<R;ft++)for(let w=0;w<b;w++){const X=_+w+at*ft,Y=_+w+at*(ft+1),B=_+(w+1)+at*(ft+1),$=_+(w+1)+at*ft;d.push(X,Y,$),d.push(Y,B,$),ot+=6}f.addGroup(x,ot,F),x+=ot,_+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class _c extends bn{constructor(t=1,n=32,a=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:a,thetaLength:o},n=Math.max(3,n);const l=[],u=[],f=[],d=[],p=new V,g=new Gt;u.push(0,0,0),f.push(0,0,1),d.push(.5,.5);for(let v=0,_=3;v<=n;v++,_+=3){const x=a+v/n*o;p.x=t*Math.cos(x),p.y=t*Math.sin(x),u.push(p.x,p.y,p.z),f.push(0,0,1),g.x=(u[_]/t+1)/2,g.y=(u[_+1]/t+1)/2,d.push(g.x,g.y)}for(let v=1;v<=n;v++)l.push(v,v+1,0);this.setIndex(l),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _c(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ss extends bn{constructor(t=1,n=1,a=1,o=32,l=1,u=!1,f=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:a,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:f,thetaLength:d};const p=this;o=Math.floor(o),l=Math.floor(l);const g=[],v=[],_=[],x=[];let E=0;const T=[],S=a/2;let y=0;A(),u===!1&&(t>0&&U(!0),n>0&&U(!1)),this.setIndex(g),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(x,2));function A(){const N=new V,P=new V;let O=0;const b=(n-t)/a;for(let R=0;R<=l;R++){const F=[],G=R/l,K=G*(n-t)+t;for(let j=0;j<=o;j++){const it=j/o,k=it*d+f,at=Math.sin(k),z=Math.cos(k);P.x=K*at,P.y=-G*a+S,P.z=K*z,v.push(P.x,P.y,P.z),N.set(at,b,z).normalize(),_.push(N.x,N.y,N.z),x.push(it,1-G),F.push(E++)}T.push(F)}for(let R=0;R<o;R++)for(let F=0;F<l;F++){const G=T[F][R],K=T[F+1][R],j=T[F+1][R+1],it=T[F][R+1];(t>0||F!==0)&&(g.push(G,K,it),O+=3),(n>0||F!==l-1)&&(g.push(K,j,it),O+=3)}p.addGroup(y,O,0),y+=O}function U(N){const P=E,O=new Gt,b=new V;let R=0;const F=N===!0?t:n,G=N===!0?1:-1;for(let j=1;j<=o;j++)v.push(0,S*G,0),_.push(0,G,0),x.push(.5,.5),E++;const K=E;for(let j=0;j<=o;j++){const k=j/o*d+f,at=Math.cos(k),z=Math.sin(k);b.x=F*z,b.y=S*G,b.z=F*at,v.push(b.x,b.y,b.z),_.push(0,G,0),O.x=at*.5+.5,O.y=z*.5*G+.5,x.push(O.x,O.y),E++}for(let j=0;j<o;j++){const it=P+j,k=K+j;N===!0?g.push(k,k+1,it):g.push(k+1,k,it),R+=3}p.addGroup(y,R,N===!0?1:2),y+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _r extends ss{constructor(t=1,n=1,a=32,o=1,l=!1,u=0,f=Math.PI*2){super(0,t,n,a,o,l,u,f),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:a,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:f}}static fromJSON(t){return new _r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kf extends bn{constructor(t=[],n=[],a=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:a,detail:o};const l=[],u=[];f(o),p(a),g(),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(l.slice(),3)),this.setAttribute("uv",new Ie(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function f(A){const U=new V,N=new V,P=new V;for(let O=0;O<n.length;O+=3)x(n[O+0],U),x(n[O+1],N),x(n[O+2],P),d(U,N,P,A)}function d(A,U,N,P){const O=P+1,b=[];for(let R=0;R<=O;R++){b[R]=[];const F=A.clone().lerp(N,R/O),G=U.clone().lerp(N,R/O),K=O-R;for(let j=0;j<=K;j++)j===0&&R===O?b[R][j]=F:b[R][j]=F.clone().lerp(G,j/K)}for(let R=0;R<O;R++)for(let F=0;F<2*(O-R)-1;F++){const G=Math.floor(F/2);F%2===0?(_(b[R][G+1]),_(b[R+1][G]),_(b[R][G])):(_(b[R][G+1]),_(b[R+1][G+1]),_(b[R+1][G]))}}function p(A){const U=new V;for(let N=0;N<l.length;N+=3)U.x=l[N+0],U.y=l[N+1],U.z=l[N+2],U.normalize().multiplyScalar(A),l[N+0]=U.x,l[N+1]=U.y,l[N+2]=U.z}function g(){const A=new V;for(let U=0;U<l.length;U+=3){A.x=l[U+0],A.y=l[U+1],A.z=l[U+2];const N=S(A)/2/Math.PI+.5,P=y(A)/Math.PI+.5;u.push(N,1-P)}E(),v()}function v(){for(let A=0;A<u.length;A+=6){const U=u[A+0],N=u[A+2],P=u[A+4],O=Math.max(U,N,P),b=Math.min(U,N,P);O>.9&&b<.1&&(U<.2&&(u[A+0]+=1),N<.2&&(u[A+2]+=1),P<.2&&(u[A+4]+=1))}}function _(A){l.push(A.x,A.y,A.z)}function x(A,U){const N=A*3;U.x=t[N+0],U.y=t[N+1],U.z=t[N+2]}function E(){const A=new V,U=new V,N=new V,P=new V,O=new Gt,b=new Gt,R=new Gt;for(let F=0,G=0;F<l.length;F+=9,G+=6){A.set(l[F+0],l[F+1],l[F+2]),U.set(l[F+3],l[F+4],l[F+5]),N.set(l[F+6],l[F+7],l[F+8]),O.set(u[G+0],u[G+1]),b.set(u[G+2],u[G+3]),R.set(u[G+4],u[G+5]),P.copy(A).add(U).add(N).divideScalar(3);const K=S(P);T(O,G+0,A,K),T(b,G+2,U,K),T(R,G+4,N,K)}}function T(A,U,N,P){P<0&&A.x===1&&(u[U]=A.x-1),N.x===0&&N.z===0&&(u[U]=P/2/Math.PI+.5)}function S(A){return Math.atan2(A.z,-A.x)}function y(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kf(t.vertices,t.indices,t.radius,t.detail)}}class hs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),l=0;n.push(0);for(let u=1;u<=t;u++)a=this.getPoint(u/t),l+=a.distanceTo(o),n.push(l),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const a=this.getLengths();let o=0;const l=a.length;let u;n?u=n:u=t*a[l-1];let f=0,d=l-1,p;for(;f<=d;)if(o=Math.floor(f+(d-f)/2),p=a[o]-u,p<0)f=o+1;else if(p>0)d=o-1;else{d=o;break}if(o=d,a[o]===u)return o/(l-1);const g=a[o],_=a[o+1]-g,x=(u-g)/_;return(o+x)/(l-1)}getTangent(t,n){let o=t-1e-4,l=t+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),f=this.getPoint(l),d=n||(u.isVector2?new Gt:new V);return d.copy(f).sub(u).normalize(),d}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n=!1){const a=new V,o=[],l=[],u=[],f=new V,d=new Ke;for(let x=0;x<=t;x++){const E=x/t;o[x]=this.getTangentAt(E,new V)}l[0]=new V,u[0]=new V;let p=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),_=Math.abs(o[0].z);g<=p&&(p=g,a.set(1,0,0)),v<=p&&(p=v,a.set(0,1,0)),_<=p&&a.set(0,0,1),f.crossVectors(o[0],a).normalize(),l[0].crossVectors(o[0],f),u[0].crossVectors(o[0],l[0]);for(let x=1;x<=t;x++){if(l[x]=l[x-1].clone(),u[x]=u[x-1].clone(),f.crossVectors(o[x-1],o[x]),f.length()>Number.EPSILON){f.normalize();const E=Math.acos(Ae(o[x-1].dot(o[x]),-1,1));l[x].applyMatrix4(d.makeRotationAxis(f,E))}u[x].crossVectors(o[x],l[x])}if(n===!0){let x=Math.acos(Ae(l[0].dot(l[t]),-1,1));x/=t,o[0].dot(f.crossVectors(l[0],l[t]))>0&&(x=-x);for(let E=1;E<=t;E++)l[E].applyMatrix4(d.makeRotationAxis(o[E],x*E)),u[E].crossVectors(o[E],l[E])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ey extends hs{constructor(t=0,n=0,a=1,o=1,l=0,u=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=f,this.aRotation=d}getPoint(t,n=new Gt){const a=n,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const f=this.aStartAngle+t*l;let d=this.aX+this.xRadius*Math.cos(f),p=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=d-this.aX,x=p-this.aY;d=_*g-x*v+this.aX,p=_*v+x*g+this.aY}return a.set(d,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class G2 extends Ey{constructor(t,n,a,o,l,u){super(t,n,a,a,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function h0(){let s=0,t=0,n=0,a=0;function o(l,u,f,d){s=l,t=f,n=-3*l+3*u-2*f-d,a=2*l-2*u+f+d}return{initCatmullRom:function(l,u,f,d,p){o(u,f,p*(f-l),p*(d-u))},initNonuniformCatmullRom:function(l,u,f,d,p,g,v){let _=(u-l)/p-(f-l)/(p+g)+(f-u)/g,x=(f-u)/g-(d-u)/(g+v)+(d-f)/v;_*=g,x*=g,o(u,f,_,x)},calc:function(l){const u=l*l,f=u*l;return s+t*l+n*u+a*f}}}const Yx=new V,Kx=new V,Np=new h0,Dp=new h0,Lp=new h0;class d0 extends hs{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new V){const a=n,o=this.points,l=o.length,u=(l-(this.closed?0:1))*t;let f=Math.floor(u),d=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:d===0&&f===l-1&&(f=l-2,d=1);let p,g;this.closed||f>0?p=o[(f-1)%l]:(Kx.subVectors(o[0],o[1]).add(o[0]),p=Kx);const v=o[f%l],_=o[(f+1)%l];if(this.closed||f+2<l?g=o[(f+2)%l]:(Yx.subVectors(o[l-1],o[l-2]).add(o[l-1]),g=Yx),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(v),x),T=Math.pow(v.distanceToSquared(_),x),S=Math.pow(_.distanceToSquared(g),x);T<1e-4&&(T=1),E<1e-4&&(E=T),S<1e-4&&(S=T),Np.initNonuniformCatmullRom(p.x,v.x,_.x,g.x,E,T,S),Dp.initNonuniformCatmullRom(p.y,v.y,_.y,g.y,E,T,S),Lp.initNonuniformCatmullRom(p.z,v.z,_.z,g.z,E,T,S)}else this.curveType==="catmullrom"&&(Np.initCatmullRom(p.x,v.x,_.x,g.x,this.tension),Dp.initCatmullRom(p.y,v.y,_.y,g.y,this.tension),Lp.initCatmullRom(p.z,v.z,_.z,g.z,this.tension));return a.set(Np.calc(d),Dp.calc(d),Lp.calc(d)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new V().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zx(s,t,n,a,o){const l=(a-t)*.5,u=(o-n)*.5,f=s*s,d=s*f;return(2*n-2*a+l+u)*d+(-3*n+3*a-2*l-u)*f+l*s+n}function H2(s,t){const n=1-s;return n*n*t}function V2(s,t){return 2*(1-s)*s*t}function k2(s,t){return s*s*t}function ac(s,t,n,a){return H2(s,t)+V2(s,n)+k2(s,a)}function X2(s,t){const n=1-s;return n*n*n*t}function W2(s,t){const n=1-s;return 3*n*n*s*t}function q2(s,t){return 3*(1-s)*s*s*t}function Y2(s,t){return s*s*s*t}function sc(s,t,n,a,o){return X2(s,t)+W2(s,n)+q2(s,a)+Y2(s,o)}class K2 extends hs{constructor(t=new Gt,n=new Gt,a=new Gt,o=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new Gt){const a=n,o=this.v0,l=this.v1,u=this.v2,f=this.v3;return a.set(sc(t,o.x,l.x,u.x,f.x),sc(t,o.y,l.y,u.y,f.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Z2 extends hs{constructor(t=new V,n=new V,a=new V,o=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new V){const a=n,o=this.v0,l=this.v1,u=this.v2,f=this.v3;return a.set(sc(t,o.x,l.x,u.x,f.x),sc(t,o.y,l.y,u.y,f.y),sc(t,o.z,l.z,u.z,f.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Q2 extends hs{constructor(t=new Gt,n=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Gt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Gt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class J2 extends hs{constructor(t=new V,n=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new V){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new V){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class j2 extends hs{constructor(t=new Gt,n=new Gt,a=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new Gt){const a=n,o=this.v0,l=this.v1,u=this.v2;return a.set(ac(t,o.x,l.x,u.x),ac(t,o.y,l.y,u.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ty extends hs{constructor(t=new V,n=new V,a=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new V){const a=n,o=this.v0,l=this.v1,u=this.v2;return a.set(ac(t,o.x,l.x,u.x),ac(t,o.y,l.y,u.y),ac(t,o.z,l.z,u.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $2 extends hs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Gt){const a=n,o=this.points,l=(o.length-1)*t,u=Math.floor(l),f=l-u,d=o[u===0?u:u-1],p=o[u],g=o[u>o.length-2?o.length-1:u+1],v=o[u>o.length-3?o.length-1:u+2];return a.set(Zx(f,d.x,p.x,g.x,v.x),Zx(f,d.y,p.y,g.y,v.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new Gt().fromArray(o))}return this}}var tE=Object.freeze({__proto__:null,ArcCurve:G2,CatmullRomCurve3:d0,CubicBezierCurve:K2,CubicBezierCurve3:Z2,EllipseCurve:Ey,LineCurve:Q2,LineCurve3:J2,QuadraticBezierCurve:j2,QuadraticBezierCurve3:Ty,SplineCurve:$2});class rc extends kf{constructor(t=1,n=0){const a=(1+Math.sqrt(5))/2,o=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new rc(t.radius,t.detail)}}class p0 extends bn{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],n=12,a=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:a,phiLength:o},n=Math.floor(n),o=Ae(o,0,Math.PI*2);const l=[],u=[],f=[],d=[],p=[],g=1/n,v=new V,_=new Gt,x=new V,E=new V,T=new V;let S=0,y=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:S=t[A+1].x-t[A].x,y=t[A+1].y-t[A].y,x.x=y*1,x.y=-S,x.z=y*0,T.copy(x),x.normalize(),d.push(x.x,x.y,x.z);break;case t.length-1:T.normalize(),d.push(T.x,T.y,T.z);break;default:S=t[A+1].x-t[A].x,y=t[A+1].y-t[A].y,x.x=y*1,x.y=-S,x.z=y*0,E.copy(x),x.x+=T.x,x.y+=T.y,x.z+=T.z,x.normalize(),d.push(x.x,x.y,x.z),T.copy(E)}for(let A=0;A<=n;A++){const U=a+A*g*o,N=Math.sin(U),P=Math.cos(U);for(let O=0;O<=t.length-1;O++){v.x=t[O].x*N,v.y=t[O].y,v.z=t[O].x*P,u.push(v.x,v.y,v.z),_.x=A/n,_.y=O/(t.length-1),f.push(_.x,_.y);const b=d[3*O+0]*N,R=d[3*O+1],F=d[3*O+0]*P;p.push(b,R,F)}}for(let A=0;A<n;A++)for(let U=0;U<t.length-1;U++){const N=U+A*t.length,P=N,O=N+t.length,b=N+t.length+1,R=N+1;l.push(P,O,R),l.push(b,R,O)}this.setIndex(l),this.setAttribute("position",new Ie(u,3)),this.setAttribute("uv",new Ie(f,2)),this.setAttribute("normal",new Ie(p,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new p0(t.points,t.segments,t.phiStart,t.phiLength)}}class m0 extends kf{constructor(t=1,n=0){const a=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(a,o,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new m0(t.radius,t.detail)}}class na extends bn{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const l=t/2,u=n/2,f=Math.floor(a),d=Math.floor(o),p=f+1,g=d+1,v=t/f,_=n/d,x=[],E=[],T=[],S=[];for(let y=0;y<g;y++){const A=y*_-u;for(let U=0;U<p;U++){const N=U*v-l;E.push(N,-A,0),T.push(0,0,1),S.push(U/f),S.push(1-y/d)}}for(let y=0;y<d;y++)for(let A=0;A<f;A++){const U=A+p*y,N=A+p*(y+1),P=A+1+p*(y+1),O=A+1+p*y;x.push(U,N,O),x.push(N,P,O)}this.setIndex(x),this.setAttribute("position",new Ie(E,3)),this.setAttribute("normal",new Ie(T,3)),this.setAttribute("uv",new Ie(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xf extends bn{constructor(t=.5,n=1,a=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:a,phiSegments:o,thetaStart:l,thetaLength:u},a=Math.max(3,a),o=Math.max(1,o);const f=[],d=[],p=[],g=[];let v=t;const _=(n-t)/o,x=new V,E=new Gt;for(let T=0;T<=o;T++){for(let S=0;S<=a;S++){const y=l+S/a*u;x.x=v*Math.cos(y),x.y=v*Math.sin(y),d.push(x.x,x.y,x.z),p.push(0,0,1),E.x=(x.x/n+1)/2,E.y=(x.y/n+1)/2,g.push(E.x,E.y)}v+=_}for(let T=0;T<o;T++){const S=T*(a+1);for(let y=0;y<a;y++){const A=y+S,U=A,N=A+a+1,P=A+a+2,O=A+1;f.push(U,N,O),f.push(N,P,O)}}this.setIndex(f),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(p,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Uo extends bn{constructor(t=1,n=32,a=16,o=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:a,phiStart:o,phiLength:l,thetaStart:u,thetaLength:f},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const d=Math.min(u+f,Math.PI);let p=0;const g=[],v=new V,_=new V,x=[],E=[],T=[],S=[];for(let y=0;y<=a;y++){const A=[],U=y/a,N=u+U*f,P=t*Math.cos(N),O=Math.sqrt(t*t-P*P);let b=0;y===0&&u===0?b=.5/n:y===a&&d===Math.PI&&(b=-.5/n);for(let R=0;R<=n;R++){const F=R/n,G=o+F*l;v.x=-O*Math.cos(G),v.y=P,v.z=O*Math.sin(G),E.push(v.x,v.y,v.z),_.copy(v).normalize(),T.push(_.x,_.y,_.z),S.push(F+b,1-U),A.push(p++)}g.push(A)}for(let y=0;y<a;y++)for(let A=0;A<n;A++){const U=g[y][A+1],N=g[y][A],P=g[y+1][A],O=g[y+1][A+1];(y!==0||u>0)&&x.push(U,N,O),(y!==a-1||d<Math.PI)&&x.push(N,P,O)}this.setIndex(x),this.setAttribute("position",new Ie(E,3)),this.setAttribute("normal",new Ie(T,3)),this.setAttribute("uv",new Ie(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class oc extends bn{constructor(t=1,n=.4,a=12,o=48,l=Math.PI*2,u=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:a,tubularSegments:o,arc:l,thetaStart:u,thetaLength:f},a=Math.floor(a),o=Math.floor(o);const d=[],p=[],g=[],v=[],_=new V,x=new V,E=new V;for(let T=0;T<=a;T++){const S=u+T/a*f;for(let y=0;y<=o;y++){const A=y/o*l;x.x=(t+n*Math.cos(S))*Math.cos(A),x.y=(t+n*Math.cos(S))*Math.sin(A),x.z=n*Math.sin(S),p.push(x.x,x.y,x.z),_.x=t*Math.cos(A),_.y=t*Math.sin(A),E.subVectors(x,_).normalize(),g.push(E.x,E.y,E.z),v.push(y/o),v.push(T/a)}}for(let T=1;T<=a;T++)for(let S=1;S<=o;S++){const y=(o+1)*T+S-1,A=(o+1)*(T-1)+S-1,U=(o+1)*(T-1)+S,N=(o+1)*T+S;d.push(y,A,N),d.push(A,U,N)}this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class g0 extends bn{constructor(t=new Ty(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),n=64,a=1,o=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:a,radialSegments:o,closed:l};const u=t.computeFrenetFrames(n,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const f=new V,d=new V,p=new Gt;let g=new V;const v=[],_=[],x=[],E=[];T(),this.setIndex(E),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(x,2));function T(){for(let U=0;U<n;U++)S(U);S(l===!1?n:0),A(),y()}function S(U){g=t.getPointAt(U/n,g);const N=u.normals[U],P=u.binormals[U];for(let O=0;O<=o;O++){const b=O/o*Math.PI*2,R=Math.sin(b),F=-Math.cos(b);d.x=F*N.x+R*P.x,d.y=F*N.y+R*P.y,d.z=F*N.z+R*P.z,d.normalize(),_.push(d.x,d.y,d.z),f.x=g.x+a*d.x,f.y=g.y+a*d.y,f.z=g.z+a*d.z,v.push(f.x,f.y,f.z)}}function y(){for(let U=1;U<=n;U++)for(let N=1;N<=o;N++){const P=(o+1)*(U-1)+(N-1),O=(o+1)*U+(N-1),b=(o+1)*U+N,R=(o+1)*(U-1)+N;E.push(P,O,R),E.push(O,b,R)}}function A(){for(let U=0;U<=n;U++)for(let N=0;N<=o;N++)p.x=U/n,p.y=N/o,x.push(p.x,p.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new g0(new tE[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ko(s){const t={};for(const n in s){t[n]={};for(const a in s[n]){const o=s[n][a];if(Qx(o))o.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone();else if(Array.isArray(o))if(Qx(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();t[n][a]=l}else t[n][a]=o.slice();else t[n][a]=o}}return t}function gi(s){const t={};for(let n=0;n<s.length;n++){const a=ko(s[n]);for(const o in a)t[o]=a[o]}return t}function Qx(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function eE(s){const t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function Ay(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}const Mr={clone:ko,merge:gi};var nE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nE,this.fragmentShader=iE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ko(t.uniforms),this.uniformsGroups=eE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const a in t.uniforms){const o=t.uniforms[a];switch(this.uniforms[a]={},o.type){case"t":this.uniforms[a].value=n[o.value]||null;break;case"c":this.uniforms[a].value=new Kt().setHex(o.value);break;case"v2":this.uniforms[a].value=new Gt().fromArray(o.value);break;case"v3":this.uniforms[a].value=new V().fromArray(o.value);break;case"v4":this.uniforms[a].value=new _n().fromArray(o.value);break;case"m3":this.uniforms[a].value=new pe().fromArray(o.value);break;case"m4":this.uniforms[a].value=new Ke().fromArray(o.value);break;default:this.uniforms[a].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class wy extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends Rr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Um,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class aE extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Po('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Po('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ry extends Rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sE extends Rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Wf extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class rE extends Wf{constructor(t,n,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){const n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}}const Up=new Ke,Jx=new V,jx=new V;class v0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vc,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera;Jx.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jx),jx.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(jx),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,a,o){Up.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.setFromProjectionMatrix(Up,t.coordinateSystem,t.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,f=o?o.w/l.y:1,d=o?o.x/l.x:0,p=o?o.y/l.y:0;t.coordinateSystem===gc||t.reversedDepth?n.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+p,0,0,1,0,0,0,0,1):n.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+p,0,0,.5,.5,0,0,0,1),n.multiply(Up)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sf=new V,rf=new us,Ea=new V;class Cy extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=_a,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sf,rf,Ea),Ea.x===1&&Ea.y===1&&Ea.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sf,rf,Ea.set(1,1,1)).invert()}updateWorldMatrix(t,n,a=!1){super.updateWorldMatrix(t,n,a),this.matrixWorld.decompose(sf,rf,Ea),Ea.x===1&&Ea.y===1&&Ea.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sf,rf,Ea.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hs=new V,$x=new Gt,t1=new Gt;class Gi extends Cy{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Df*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(rp*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Df*2*Math.atan(Math.tan(rp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,n){return this.getViewBounds(t,$x,t1),n.subVectors(t1,$x)}setViewOffset(t,n,a,o,l,u){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(rp*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/d,n-=u.offsetY*a/p,o*=u.width/d,a*=u.height/p}const f=this.filmOffset;f!==0&&(l+=t*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class oE extends v0{constructor(){super(new Gi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const n=this.camera,a=Df*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,l=t.distance||n.far;(a!==n.fov||o!==n.aspect||l!==n.far)&&(n.fov=a,n.aspect=o,n.far=l,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class lE extends Wf{constructor(t,n,a=0,o=Math.PI/3,l=0,u=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.distance=a,this.angle=o,this.penumbra=l,this.decay=u,this.map=null,this.shadow=new oE}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(t).uuid),n.object.shadow=this.shadow.toJSON(),n}}class cE extends v0{constructor(){super(new Gi(90,1,.5,500)),this.isPointLightShadow=!0}}class Op extends Wf{constructor(t,n,a=0,o=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=o,this.shadow=new cE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class _0 extends Cy{constructor(t=-1,n=1,a=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=a-t,u=a+t,f=o+n,d=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,f-=g*this.view.offsetY,d=f-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class uE extends v0{constructor(){super(new _0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fE extends Wf{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new uE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Mo=-90,bo=1;class Pm extends Cn{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Gi(Mo,bo,t,n);o.layers=this.layers,this.add(o);const l=new Gi(Mo,bo,t,n);l.layers=this.layers,this.add(l);const u=new Gi(Mo,bo,t,n);u.layers=this.layers,this.add(u);const f=new Gi(Mo,bo,t,n);f.layers=this.layers,this.add(f);const d=new Gi(Mo,bo,t,n);d.layers=this.layers,this.add(d);const p=new Gi(Mo,bo,t,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,l,u,f,d]=n;for(const p of n)this.remove(p);if(t===_a)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===gc)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of n)this.add(p),p.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,d,p,g]=this.children,v=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(a,0,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(a,1,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(a,2,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(a,3,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),t.setRenderTarget(a,4,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,p),a.texture.mipmapsAutoUpdate=T,t.setRenderTarget(a,5,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,g),t.setRenderTarget(v,_,x),t.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class hE extends Gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class dE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=pE.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function pE(){this._document.hidden===!1&&this.reset()}function e1(s,t,n,a){const o=mE(a);switch(n){case ay:return s*t;case s0:return s*t/o.components*o.byteLength;case r0:return s*t/o.components*o.byteLength;case Sr:return s*t*2/o.components*o.byteLength;case o0:return s*t*2/o.components*o.byteLength;case sy:return s*t*3/o.components*o.byteLength;case wa:return s*t*4/o.components*o.byteLength;case l0:return s*t*4/o.components*o.byteLength;case df:case pf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mf:case gf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case am:case rm:return Math.max(s,16)*Math.max(t,8)/4;case im:case sm:return Math.max(s,8)*Math.max(t,8)/2;case om:case lm:case um:case fm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cm:case Tf:case hm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pm:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mm:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gm:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vm:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _m:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xm:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ym:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sm:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Mm:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bm:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Em:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tm:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Am:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wm:case Rm:case Cm:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Nm:case Dm:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Af:case Lm:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function mE(s){switch(s){case Hi:case ty:return{byteLength:1,components:1};case mc:case ey:case _i:return{byteLength:2,components:1};case i0:case a0:return{byteLength:2,components:4};case Ra:case n0:case va:return{byteLength:4,components:1};case ny:case iy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zm}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zm);function Ny(){let s=null,t=!1,n=null,a=null;function o(l,u){a=s.requestAnimationFrame(o),n(l,u)}return{start:function(){t!==!0&&n!==null&&s!==null&&(a=s.requestAnimationFrame(o),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(l){n=l},setContext:function(l){s=l}}}function gE(s){const t=new WeakMap;function n(f,d){const p=f.array,g=f.usage,v=p.byteLength,_=s.createBuffer();s.bindBuffer(d,_),s.bufferData(d,p,g),f.onUploadCallback();let x;if(p instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=s.HALF_FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=s.SHORT;else if(p instanceof Uint32Array)x=s.UNSIGNED_INT;else if(p instanceof Int32Array)x=s.INT;else if(p instanceof Int8Array)x=s.BYTE;else if(p instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:v}}function a(f,d,p){const g=d.array,v=d.updateRanges;if(s.bindBuffer(p,f),v.length===0)s.bufferSubData(p,0,g);else{v.sort((x,E)=>x.start-E.start);let _=0;for(let x=1;x<v.length;x++){const E=v[_],T=v[x];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,v[_]=T)}v.length=_+1;for(let x=0,E=v.length;x<E;x++){const T=v[x];s.bufferSubData(p,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),t.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const d=t.get(f);d&&(s.deleteBuffer(d.buffer),t.delete(f))}function u(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const g=t.get(f);(!g||g.version<f.version)&&t.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=t.get(f);if(p===void 0)t.set(f,n(f,d));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,f,d),p.version=f.version}}return{get:o,remove:l,update:u}}var vE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_E=`#ifdef USE_ALPHAHASH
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
#endif`,xE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ME=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bE=`#ifdef USE_AOMAP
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
#endif`,EE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TE=`#ifdef USE_BATCHING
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
#endif`,AE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NE=`#ifdef USE_IRIDESCENCE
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
#endif`,DE=`#ifdef USE_BUMPMAP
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
#endif`,LE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,BE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,GE=`#define PI 3.141592653589793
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
} // validated`,HE=`vec3 transformedNormal = objectNormal;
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
#endif`,VE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,WE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qE="gl_FragColor = linearToOutputTexel( gl_FragColor );",YE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KE=`#ifdef USE_ENVMAP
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
#endif`,ZE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QE=`#ifdef USE_ENVMAP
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
#endif`,JE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jE=`#ifdef USE_ENVMAP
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
#endif`,$E=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iT=`#ifdef USE_GRADIENTMAP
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
}`,aT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lT=`#ifdef USE_ENVMAP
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
#endif`,cT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dT=`PhysicalMaterial material;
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
#endif`,pT=`uniform sampler2D dfgLUT;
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
}`,mT=`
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
#endif`,gT=`#if defined( RE_IndirectDiffuse )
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
#endif`,vT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_T=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ST=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ET=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AT=`#if defined( USE_POINTS_UV )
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
#endif`,wT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NT=`#if defined( USE_MORPHCOLORS )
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
#endif`,DT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LT=`#ifdef USE_MORPHTARGETS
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
#endif`,UT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FT=`#ifdef USE_NORMALMAP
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
#endif`,GT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$T=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e3=`float getShadowMask() {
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
}`,n3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i3=`#ifdef USE_SKINNING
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
#endif`,a3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s3=`#ifdef USE_SKINNING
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
#endif`,r3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u3=`#ifdef USE_TRANSMISSION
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
#endif`,f3=`#ifdef USE_TRANSMISSION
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
#endif`,h3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v3=`uniform sampler2D t2D;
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
}`,_3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x3=`uniform float backgroundBlurriness;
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
}`,y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M3=`#include <common>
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
}`,b3=`#if DEPTH_PACKING == 3200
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
}`,E3=`#define DISTANCE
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
}`,T3=`#define DISTANCE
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
}`,A3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`uniform float scale;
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
}`,C3=`uniform vec3 diffuse;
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
}`,N3=`#include <common>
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
}`,D3=`uniform vec3 diffuse;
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
}`,L3=`#define LAMBERT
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
}`,U3=`#define LAMBERT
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
}`,O3=`#define MATCAP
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
}`,P3=`#define MATCAP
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
}`,I3=`#define NORMAL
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
}`,z3=`#define NORMAL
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
}`,B3=`#define PHONG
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
}`,F3=`#define PHONG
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
}`,G3=`#define STANDARD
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
}`,H3=`#define STANDARD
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
}`,V3=`#define TOON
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
}`,k3=`#define TOON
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
}`,X3=`uniform float size;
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
}`,W3=`uniform vec3 diffuse;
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
}`,q3=`#include <common>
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
}`,Y3=`uniform vec3 color;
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
}`,K3=`uniform float rotation;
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
}`,Z3=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:vE,alphahash_pars_fragment:_E,alphamap_fragment:xE,alphamap_pars_fragment:yE,alphatest_fragment:SE,alphatest_pars_fragment:ME,aomap_fragment:bE,aomap_pars_fragment:EE,batching_pars_vertex:TE,batching_vertex:AE,begin_vertex:wE,beginnormal_vertex:RE,bsdfs:CE,iridescence_fragment:NE,bumpmap_pars_fragment:DE,clipping_planes_fragment:LE,clipping_planes_pars_fragment:UE,clipping_planes_pars_vertex:OE,clipping_planes_vertex:PE,color_fragment:IE,color_pars_fragment:zE,color_pars_vertex:BE,color_vertex:FE,common:GE,defaultnormal_vertex:HE,displacementmap_pars_vertex:VE,displacementmap_vertex:kE,emissivemap_fragment:XE,emissivemap_pars_fragment:WE,colorspace_fragment:qE,colorspace_pars_fragment:YE,envmap_fragment:KE,envmap_common_pars_fragment:ZE,envmap_pars_fragment:QE,envmap_pars_vertex:JE,envmap_physical_pars_fragment:lT,envmap_vertex:jE,fog_vertex:$E,fog_pars_vertex:tT,fog_fragment:eT,fog_pars_fragment:nT,gradientmap_pars_fragment:iT,lightmap_pars_fragment:aT,lights_lambert_fragment:sT,lights_lambert_pars_fragment:rT,lights_pars_begin:oT,lights_toon_fragment:cT,lights_toon_pars_fragment:uT,lights_phong_fragment:fT,lights_phong_pars_fragment:hT,lights_physical_fragment:dT,lights_physical_pars_fragment:pT,lights_fragment_begin:mT,lights_fragment_maps:gT,lights_fragment_end:vT,lightprobes_pars_fragment:_T,logdepthbuf_fragment:xT,logdepthbuf_pars_fragment:yT,logdepthbuf_pars_vertex:ST,logdepthbuf_vertex:MT,map_fragment:bT,map_pars_fragment:ET,map_particle_fragment:TT,map_particle_pars_fragment:AT,metalnessmap_fragment:wT,metalnessmap_pars_fragment:RT,morphinstance_vertex:CT,morphcolor_vertex:NT,morphnormal_vertex:DT,morphtarget_pars_vertex:LT,morphtarget_vertex:UT,normal_fragment_begin:OT,normal_fragment_maps:PT,normal_pars_fragment:IT,normal_pars_vertex:zT,normal_vertex:BT,normalmap_pars_fragment:FT,clearcoat_normal_fragment_begin:GT,clearcoat_normal_fragment_maps:HT,clearcoat_pars_fragment:VT,iridescence_pars_fragment:kT,opaque_fragment:XT,packing:WT,premultiplied_alpha_fragment:qT,project_vertex:YT,dithering_fragment:KT,dithering_pars_fragment:ZT,roughnessmap_fragment:QT,roughnessmap_pars_fragment:JT,shadowmap_pars_fragment:jT,shadowmap_pars_vertex:$T,shadowmap_vertex:t3,shadowmask_pars_fragment:e3,skinbase_vertex:n3,skinning_pars_vertex:i3,skinning_vertex:a3,skinnormal_vertex:s3,specularmap_fragment:r3,specularmap_pars_fragment:o3,tonemapping_fragment:l3,tonemapping_pars_fragment:c3,transmission_fragment:u3,transmission_pars_fragment:f3,uv_pars_fragment:h3,uv_pars_vertex:d3,uv_vertex:p3,worldpos_vertex:m3,background_vert:g3,background_frag:v3,backgroundCube_vert:_3,backgroundCube_frag:x3,cube_vert:y3,cube_frag:S3,depth_vert:M3,depth_frag:b3,distance_vert:E3,distance_frag:T3,equirect_vert:A3,equirect_frag:w3,linedashed_vert:R3,linedashed_frag:C3,meshbasic_vert:N3,meshbasic_frag:D3,meshlambert_vert:L3,meshlambert_frag:U3,meshmatcap_vert:O3,meshmatcap_frag:P3,meshnormal_vert:I3,meshnormal_frag:z3,meshphong_vert:B3,meshphong_frag:F3,meshphysical_vert:G3,meshphysical_frag:H3,meshtoon_vert:V3,meshtoon_frag:k3,points_vert:X3,points_frag:W3,shadow_vert:q3,shadow_frag:Y3,sprite_vert:K3,sprite_frag:Z3},kt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Aa={basic:{uniforms:gi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:gi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:gi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:gi([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:gi([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:gi([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:gi([kt.points,kt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:gi([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:gi([kt.common,kt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:gi([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:gi([kt.sprite,kt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:gi([kt.common,kt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:gi([kt.lights,kt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Aa.physical={uniforms:gi([Aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const of={r:0,b:0,g:0},Q3=new Ke,Dy=new pe;Dy.set(-1,0,0,0,1,0,0,0,1);function J3(s,t,n,a,o,l){const u=new Kt(0);let f=o===!0?0:1,d,p,g=null,v=0,_=null;function x(A){let U=A.isScene===!0?A.background:null;if(U&&U.isTexture){const N=A.backgroundBlurriness>0;U=t.get(U,N)}return U}function E(A){let U=!1;const N=x(A);N===null?S(u,f):N&&N.isColor&&(S(N,1),U=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,l):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(s.autoClear||U)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function T(A,U){const N=x(U);N&&N.isCubeTexture?(p===void 0&&(p=new oe(new ea(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:ko(Aa.backgroundCube.uniforms),vertexShader:Aa.backgroundCube.vertexShader,fragmentShader:Aa.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,O,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),p.material.uniforms.envMap.value=N,p.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Q3.makeRotationFromEuler(U.backgroundRotation)).transpose(),N.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Dy),p.material.toneMapped=Ue.getTransfer(N.colorSpace)!==je,(g!==N||v!==N.version||_!==s.toneMapping)&&(p.material.needsUpdate=!0,g=N,v=N.version,_=s.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):N&&N.isTexture&&(d===void 0&&(d=new oe(new na(2,2),new Rn({name:"BackgroundMaterial",uniforms:ko(Aa.background.uniforms),vertexShader:Aa.background.vertexShader,fragmentShader:Aa.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=N,d.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,d.material.toneMapped=Ue.getTransfer(N.colorSpace)!==je,N.matrixAutoUpdate===!0&&N.updateMatrix(),d.material.uniforms.uvTransform.value.copy(N.matrix),(g!==N||v!==N.version||_!==s.toneMapping)&&(d.material.needsUpdate=!0,g=N,v=N.version,_=s.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function S(A,U){A.getRGB(of,Ay(s)),n.buffers.color.setClear(of.r,of.g,of.b,U,l)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(A,U=1){u.set(A),f=U,S(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(A){f=A,S(u,f)},render:E,addToRenderList:T,dispose:y}}function j3(s,t){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},o=_(null);let l=o,u=!1;function f(K,j,it,k,at){let z=!1;const H=v(K,k,it,j);l!==H&&(l=H,p(l.object)),z=x(K,k,it,at),z&&E(K,k,it,at),at!==null&&t.update(at,s.ELEMENT_ARRAY_BUFFER),(z||u)&&(u=!1,N(K,j,it,k),at!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function d(){return s.createVertexArray()}function p(K){return s.bindVertexArray(K)}function g(K){return s.deleteVertexArray(K)}function v(K,j,it,k){const at=k.wireframe===!0;let z=a[j.id];z===void 0&&(z={},a[j.id]=z);const H=K.isInstancedMesh===!0?K.id:0;let ot=z[H];ot===void 0&&(ot={},z[H]=ot);let et=ot[it.id];et===void 0&&(et={},ot[it.id]=et);let ft=et[at];return ft===void 0&&(ft=_(d()),et[at]=ft),ft}function _(K){const j=[],it=[],k=[];for(let at=0;at<n;at++)j[at]=0,it[at]=0,k[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:it,attributeDivisors:k,object:K,attributes:{},index:null}}function x(K,j,it,k){const at=l.attributes,z=j.attributes;let H=0;const ot=it.getAttributes();for(const et in ot)if(ot[et].location>=0){const w=at[et];let X=z[et];if(X===void 0&&(et==="instanceMatrix"&&K.instanceMatrix&&(X=K.instanceMatrix),et==="instanceColor"&&K.instanceColor&&(X=K.instanceColor)),w===void 0||w.attribute!==X||X&&w.data!==X.data)return!0;H++}return l.attributesNum!==H||l.index!==k}function E(K,j,it,k){const at={},z=j.attributes;let H=0;const ot=it.getAttributes();for(const et in ot)if(ot[et].location>=0){let w=z[et];w===void 0&&(et==="instanceMatrix"&&K.instanceMatrix&&(w=K.instanceMatrix),et==="instanceColor"&&K.instanceColor&&(w=K.instanceColor));const X={};X.attribute=w,w&&w.data&&(X.data=w.data),at[et]=X,H++}l.attributes=at,l.attributesNum=H,l.index=k}function T(){const K=l.newAttributes;for(let j=0,it=K.length;j<it;j++)K[j]=0}function S(K){y(K,0)}function y(K,j){const it=l.newAttributes,k=l.enabledAttributes,at=l.attributeDivisors;it[K]=1,k[K]===0&&(s.enableVertexAttribArray(K),k[K]=1),at[K]!==j&&(s.vertexAttribDivisor(K,j),at[K]=j)}function A(){const K=l.newAttributes,j=l.enabledAttributes;for(let it=0,k=j.length;it<k;it++)j[it]!==K[it]&&(s.disableVertexAttribArray(it),j[it]=0)}function U(K,j,it,k,at,z,H){H===!0?s.vertexAttribIPointer(K,j,it,at,z):s.vertexAttribPointer(K,j,it,k,at,z)}function N(K,j,it,k){T();const at=k.attributes,z=it.getAttributes(),H=j.defaultAttributeValues;for(const ot in z){const et=z[ot];if(et.location>=0){let ft=at[ot];if(ft===void 0&&(ot==="instanceMatrix"&&K.instanceMatrix&&(ft=K.instanceMatrix),ot==="instanceColor"&&K.instanceColor&&(ft=K.instanceColor)),ft!==void 0){const w=ft.normalized,X=ft.itemSize,Y=t.get(ft);if(Y===void 0)continue;const B=Y.buffer,$=Y.type,dt=Y.bytesPerElement,Mt=$===s.INT||$===s.UNSIGNED_INT||ft.gpuType===n0;if(ft.isInterleavedBufferAttribute){const St=ft.data,wt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,le=ft.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Zt=0;Zt<et.locationSize;Zt++)y(et.location+Zt,St.meshPerAttribute);K.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Zt=0;Zt<et.locationSize;Zt++)S(et.location+Zt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let Zt=0;Zt<et.locationSize;Zt++)U(et.location+Zt,X/et.locationSize,$,w,wt*dt,(le+X/et.locationSize*Zt)*dt,Mt)}else{if(ft.isInstancedBufferAttribute){for(let St=0;St<et.locationSize;St++)y(et.location+St,ft.meshPerAttribute);K.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let St=0;St<et.locationSize;St++)S(et.location+St);s.bindBuffer(s.ARRAY_BUFFER,B);for(let St=0;St<et.locationSize;St++)U(et.location+St,X/et.locationSize,$,w,X*dt,X/et.locationSize*St*dt,Mt)}}else if(H!==void 0){const w=H[ot];if(w!==void 0)switch(w.length){case 2:s.vertexAttrib2fv(et.location,w);break;case 3:s.vertexAttrib3fv(et.location,w);break;case 4:s.vertexAttrib4fv(et.location,w);break;default:s.vertexAttrib1fv(et.location,w)}}}}A()}function P(){F();for(const K in a){const j=a[K];for(const it in j){const k=j[it];for(const at in k){const z=k[at];for(const H in z)g(z[H].object),delete z[H];delete k[at]}}delete a[K]}}function O(K){if(a[K.id]===void 0)return;const j=a[K.id];for(const it in j){const k=j[it];for(const at in k){const z=k[at];for(const H in z)g(z[H].object),delete z[H];delete k[at]}}delete a[K.id]}function b(K){for(const j in a){const it=a[j];for(const k in it){const at=it[k];if(at[K.id]===void 0)continue;const z=at[K.id];for(const H in z)g(z[H].object),delete z[H];delete at[K.id]}}}function R(K){for(const j in a){const it=a[j],k=K.isInstancedMesh===!0?K.id:0,at=it[k];if(at!==void 0){for(const z in at){const H=at[z];for(const ot in H)g(H[ot].object),delete H[ot];delete at[z]}delete it[k],Object.keys(it).length===0&&delete a[j]}}}function F(){G(),u=!0,l!==o&&(l=o,p(l.object))}function G(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:F,resetDefaultState:G,dispose:P,releaseStatesOfGeometry:O,releaseStatesOfObject:R,releaseStatesOfProgram:b,initAttributes:T,enableAttribute:S,disableUnusedAttributes:A}}function $3(s,t,n){let a;function o(d){a=d}function l(d,p){s.drawArrays(a,d,p),n.update(p,a,1)}function u(d,p,g){g!==0&&(s.drawArraysInstanced(a,d,p,g),n.update(p,a,g))}function f(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,d,0,p,0,g);let _=0;for(let x=0;x<g;x++)_+=p[x];n.update(_,a,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function tA(s,t,n,a){let o;function l(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");o=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(b){return!(b!==wa&&a.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(b){const R=b===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Hi&&b!==va&&!R&&a.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function d(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const g=d(p);g!==p&&(he("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const v=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=n.logarithmicDepthBuffer===!0&&v===!1;n.reversedDepthBuffer===!0&&v===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&v===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),O=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:A,maxVaryings:U,maxFragmentUniforms:N,maxSamples:P,samples:O}}function eA(s){const t=this;let n=null,a=0,o=!1,l=!1;const u=new Xs,f=new pe,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const x=v.length!==0||_||a!==0||o;return o=_,a=v.length,x},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,_){n=g(v,_,0)},this.setState=function(v,_,x){const E=v.clippingPlanes,T=v.clipIntersection,S=v.clipShadows,y=s.get(v);if(!o||E===null||E.length===0||l&&!S)l?g(null):p();else{const A=l?0:a,U=A*4;let N=y.clippingState||null;d.value=N,N=g(E,_,U,x);for(let P=0;P!==U;++P)N[P]=n[P];y.clippingState=N,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=A}};function p(){d.value!==n&&(d.value=n,d.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(v,_,x,E){const T=v!==null?v.length:0;let S=null;if(T!==0){if(S=d.value,E!==!0||S===null){const y=x+T*4,A=_.matrixWorldInverse;f.getNormalMatrix(A),(S===null||S.length<y)&&(S=new Float32Array(y));for(let U=0,N=x;U!==T;++U,N+=4)u.copy(v[U]).applyMatrix4(A,f),u.normal.toArray(S,N),S[N+3]=u.constant}d.value=S,d.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,S}}class x0 extends xi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new Sy(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ea(5,5,5),l=new Rn({name:"CubemapFromEquirect",uniforms:ko(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:vi,blending:xr});l.uniforms.tEquirect.value=n;const u=new oe(o,l),f=n.minFilter;return n.minFilter===qs&&(n.minFilter=Ri),new Pm(1,10,this).update(t,u),n.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(t,n=!0,a=!0,o=!0){const l=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(n,a,o);t.setRenderTarget(l)}}const n1=256,nA=3,iA=20,Ly=256,Uy=16,aA=3,sA=new V,rA=new Kt;class Uf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pm(1,10,null),this._boxMesh=new oe(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,a=.1,o=100,l={}){const{size:u=256,position:f=sA}=l,d=this._renderer;this._setSize(u);const p=this._allocateTarget(),g=this._getSourceTarget(!0);n>0&&(g.texture.mipmapsAutoUpdate=!1);const v=d.autoClear,_=d.autoClearColor,x=d.autoClearDepth,E=d.autoClearStencil,T=t.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,T===null&&(t.background=d.getClearColor(rA));const S=new Pm(a,o,g);return S.position.copy(f),S.update(d,t),d.autoClear=v,d.autoClearColor=_,d.autoClearDepth=x,d.autoClearStencil=E,t.background=T,n>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,n)),this._applyPMREM(p),p}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(n1,p2(t))}_fromTexture(t,n){t.mapping===Go||t.mapping===pc?this._setSize(t.image.length===0?n1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const a=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(a),a}_allocateTarget(){const t=this._cubeSize,n=i1(t,!1,!1),a=Math.log2(t)-nA;for(let o=0;o<=a;o++)n.texture.mipmaps.push({width:t>>o,height:t>>o});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){const n=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==n||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=i1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,a){const o=this._boxMesh,l=this._cubeCamera;o.material=a,l.renderTarget=t,l.activeMipmapLevel=n;const u=t.width>>n;t.viewport.set(0,0,u,u),l.update(this._renderer,o),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Go||t.mapping===pc?(this._cubemapMaterial===null&&(this._cubemapMaterial=s1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=a1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oA(),this._integrationMaterial=lA());const n=this._cubeSize,a=t.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(n/Uy);for(let u=0;u<=a;u++){const f=Uf.lodToRoughness(u,a);if(u>a-aA)l.roughness.value=f,this._renderCube(t,u,this._integrationMaterial);else{const d=f>0?Math.log2(n)+.5*Math.log2(6/(Ly*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=d,this._renderCube(t,u,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=cA());const a=this._blurMaterial,o=a.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(t,0,a),o.envMap.value=t.texture,this._renderCube(l,0,a)}}function i1(s,t,n){return new x0(s,{minFilter:qs,generateMipmaps:t,type:_i,colorSpace:wf,depthBuffer:n})}function Mc(s,t,n){return new Rn({name:s,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:n,side:vi,blending:xr,depthTest:!1,depthWrite:!1})}function oA(){return Mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ly}u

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
	`)}function lA(){return Mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uy}},`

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
	`)}function cA(){return Mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iA}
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
	`)}function a1(){return Mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s1(){return Mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uA(s){let t=new WeakMap,n=new WeakMap,a=null;function o(_,x=!1){return _==null?null:x?u(_):l(_)}function l(_){if(_&&_.isTexture){const x=_.mapping;if(x===np||x===ip)if(t.has(_)){const E=t.get(_).texture;return f(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const T=new x0(E.height);return T.fromEquirectangularTexture(s,_),t.set(_,T),_.addEventListener("dispose",p),f(T.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const x=_.mapping,E=x===np||x===ip,T=x===Go||x===pc;if(E||T){let S=n.get(_);const y=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return a===null&&(a=new Uf(s)),S=E?a.fromEquirectangular(_,S):a.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,n.set(_,S),S.texture;if(S!==void 0)return S.texture;{const A=_.image;return E&&A&&A.height>0||T&&A&&d(A)?(a===null&&(a=new Uf(s)),S=E?a.fromEquirectangular(_):a.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,n.set(_,S),_.addEventListener("dispose",g),S.texture):null}}}return _}function f(_,x){return x===np?_.mapping=Go:x===ip&&(_.mapping=pc),_}function d(_){let x=0;const E=6;for(let T=0;T<E;T++)_[T]!==void 0&&x++;return x===E}function p(_){const x=_.target;x.removeEventListener("dispose",p);const E=t.get(x);E!==void 0&&(t.delete(x),E.dispose())}function g(_){const x=_.target;x.removeEventListener("dispose",g);const E=n.get(x);E!==void 0&&(n.delete(x),E.dispose())}function v(){t=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:o,dispose:v}}function fA(s){const t={};function n(a){if(t[a]!==void 0)return t[a];const o=s.getExtension(a);return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&Po("WebGLRenderer: "+a+" extension not supported."),o}}}function hA(s,t,n,a){const o={},l=new WeakMap,u=new FinalizationRegistry(E=>delete o[E]);function f(E){d(E.target)}function d(E){E.index!==null&&t.remove(E.index);for(const S in E.attributes)t.remove(E.attributes[S]);E.removeEventListener("dispose",f),delete o[E.id],u.unregister(E);const T=l.get(E);T&&(t.remove(T),l.delete(E)),a.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,n.memory.geometries--}function p(E,T){return o[T.id]!==void 0||(T.addEventListener("dispose",f),o[T.id]=new WeakRef(T),u.register(T,T.id,T),n.memory.geometries++),T}function g(E){const T=E.attributes;for(const S in T)t.update(T[S],s.ARRAY_BUFFER)}function v(E){const T=E.index,S=E.attributes.position;let y=0;if(S===void 0)return;const A=T!==null?T.array.length:S.array.length/3-1,U=S.count>=65535?vy:gy,N=new U(Math.ceil(A/3)*6,1),P=N.array;if(T!==null){const b=T.array;y=T.version;for(let R=0,F=0;R<A;R+=3){const G=b[R+0],K=b[R+1],j=b[R+2];P[F++]=G,P[F++]=K,P[F++]=K,P[F++]=j,P[F++]=j,P[F++]=G}}else{y=S.version;for(let b=0,R=0;b<A;b+=3){const F=b+0,G=b+1,K=b+2;P[R++]=F,P[R++]=G,P[R++]=G,P[R++]=K,P[R++]=K,P[R++]=F}}N.version=y;const O=l.get(E);O&&t.remove(O),l.set(E,N)}function _(E){const T=l.get(E);if(T){const S=E.index;S!==null&&T.version<S.version&&v(E)}else v(E);return l.get(E)}function x(){for(const E in o){const T=o[E].deref();T!==void 0&&d(T)}}return{get:p,update:g,getWireframeAttribute:_,dispose:x}}function dA(s,t,n){let a;function o(v){a=v}let l,u;function f(v){l=v.type,u=v.bytesPerElement}function d(v,_){s.drawElements(a,_,l,v*u),n.update(_,a,1)}function p(v,_,x){x!==0&&(s.drawElementsInstanced(a,_,l,v*u,x),n.update(_,a,x))}function g(v,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,_,0,l,v,0,x);let T=0;for(let S=0;S<x;S++)T+=_[S];n.update(T,a,1)}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=p,this.renderMultiDraw=g}function pA(s){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(l,u,f){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=f*(l/3);break;case s.LINES:n.lines+=f*(l/2);break;case s.LINE_STRIP:n.lines+=f*(l-1);break;case s.LINE_LOOP:n.lines+=f*l;break;case s.POINTS:n.points+=f*l;break;default:We("WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function mA(s,t,n){const a=new WeakMap,o=new _n;function l(u,f,d){const p=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,v=g!==void 0?g.length:0;let _=a.get(f);if(_===void 0||_.count!==v){let F=function(){b.dispose(),a.delete(f),f.removeEventListener("dispose",F)};_!==void 0&&_.texture.dispose();const x=f.morphAttributes.position!==void 0,E=f.morphAttributes.normal!==void 0,T=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],y=f.morphAttributes.normal||[],A=f.morphAttributes.color||[];let U=0;x===!0&&(U=1),E===!0&&(U=2),T===!0&&(U=3);let N=f.attributes.position.count*U,P=1;N>t.maxTextureSize&&(P=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);const O=new Float32Array(N*P*4*v),b=new dy(O,N,P,v);b.type=va,b.needsUpdate=!0;const R=U*4;for(let G=0;G<v;G++){const K=S[G],j=y[G],it=A[G],k=N*P*4*G;for(let at=0;at<K.count;at++){const z=at*R;x===!0&&(o.fromBufferAttribute(K,at),O[k+z+0]=o.x,O[k+z+1]=o.y,O[k+z+2]=o.z,O[k+z+3]=0),E===!0&&(o.fromBufferAttribute(j,at),O[k+z+4]=o.x,O[k+z+5]=o.y,O[k+z+6]=o.z,O[k+z+7]=0),T===!0&&(o.fromBufferAttribute(it,at),O[k+z+8]=o.x,O[k+z+9]=o.y,O[k+z+10]=o.z,O[k+z+11]=it.itemSize===4?o.w:1)}}_={count:v,texture:b,size:new Gt(N,P)},a.set(f,_),f.addEventListener("dispose",F)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let x=0;for(let T=0;T<p.length;T++)x+=p[T];const E=f.morphTargetsRelative?1:1-x;d.getUniforms().setValue(s,"morphTargetBaseInfluence",E),d.getUniforms().setValue(s,"morphTargetInfluences",p)}d.getUniforms().setValue(s,"morphTargetsTexture",_.texture,n),d.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function gA(s,t,n,a,o){let l=new WeakMap;function u(p){const g=o.render.frame,v=p.geometry,_=t.get(p,v);if(l.get(_)!==g&&(t.update(_),l.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==g&&(x.update(),l.set(x,g))}return _}function f(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),a.releaseStatesOfObject(g),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:u,dispose:f}}const vA={[Qm]:"LINEAR_TONE_MAPPING",[Jm]:"REINHARD_TONE_MAPPING",[jm]:"CINEON_TONE_MAPPING",[Gf]:"ACES_FILMIC_TONE_MAPPING",[t0]:"AGX_TONE_MAPPING",[e0]:"NEUTRAL_TONE_MAPPING",[$m]:"CUSTOM_TONE_MAPPING"};function _A(s,t,n,a,o,l){const u=new xi(t,n,{type:s,depthBuffer:o,stencilBuffer:l,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,d=null,p=null;const g=new bn;g.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Ie([0,2,0,0,2,0],2));const v=new wy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new oe(g,v),x=new _0(-1,1,1,-1,0,1);let E=null,T=null,S=!1,y,A=null,U=[],N=!1;this.setSize=function(P,O){u.setSize(P,O),f!==null&&f.setSize(P,O),d!==null&&d.setSize(P,O);for(let b=0;b<U.length;b++){const R=U[b];R.setSize&&R.setSize(P,O)}},this.setEffects=function(P){U=P,N=U.length>0&&U[0].isRenderPass===!0;const O=u.width,b=u.height;U.length>0&&f===null&&(f=new xi(O,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}),d=new xi(O,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}));const R=o===!0&&U.some(F=>F.needsDepthTexture===!0);R!==(u.depthTexture!==null)&&(R===!0&&p===null&&(p=new Vo(O,b),l===!0&&(p.format=Ys,p.type=Ho)),u.dispose(),u.depthTexture=R?p:null,u.resolveDepthBuffer=R,u.storeMultisampledDepthBuffer=R);for(let F=0;F<U.length;F++){const G=U[F];G.setSize&&G.setSize(O,b),R&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(p)}},this.begin=function(P,O){if(S||P.toneMapping===ls&&U.length===0)return!1;if(A=O,O!==null){const b=O.width,R=O.height;(u.width!==b||u.height!==R)&&this.setSize(b,R)}return N===!1&&P.setRenderTarget(u),y=P.toneMapping,P.toneMapping=ls,!0},this.hasRenderPass=function(){return N},this.end=function(P,O){P.toneMapping=y,S=!0;let b=u,R=f;for(let F=0;F<U.length;F++){const G=U[F];G.enabled!==!1&&(G.render(P,R,b,O),G.needsSwap!==!1&&(b=R,R=R===f?d:f))}if(E!==P.outputColorSpace||T!==P.toneMapping){E=P.outputColorSpace,T=P.toneMapping,v.defines={},Ue.getTransfer(E)===je&&(v.defines.SRGB_TRANSFER="");const F=vA[T];F&&(v.defines[F]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=b.texture,P.setRenderTarget(A),P.render(_,x),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),d!==null&&d.dispose(),g.dispose(),v.dispose()}}const Oy=new $n,Py=new Vo(1,1),Iy=new My(1),zy=new dy,By=new y2,Fy=new Sy,r1=[],o1=[],l1=new Float32Array(16),c1=new Float32Array(9),u1=new Float32Array(4);function qo(s,t,n){const a=s[0];if(a<=0||a>0)return s;const o=t*n;let l=r1[o];if(l===void 0&&(l=new Float32Array(o),r1[o]=l),t!==0){a.toArray(l,0);for(let u=1,f=0;u!==t;++u)f+=n,s[u].toArray(l,f)}return l}function Wn(s,t){if(s.length!==t.length)return!1;for(let n=0,a=s.length;n<a;n++)if(s[n]!==t[n])return!1;return!0}function qn(s,t){for(let n=0,a=t.length;n<a;n++)s[n]=t[n]}function qf(s,t){let n=o1[t];n===void 0&&(n=new Int32Array(t),o1[t]=n);for(let a=0;a!==t;++a)n[a]=s.allocateTextureUnit();return n}function xA(s,t){const n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function yA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wn(n,t))return;s.uniform2fv(this.addr,t),qn(n,t)}}function SA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Wn(n,t))return;s.uniform3fv(this.addr,t),qn(n,t)}}function MA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wn(n,t))return;s.uniform4fv(this.addr,t),qn(n,t)}}function bA(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(Wn(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),qn(n,t)}else{if(Wn(n,a))return;u1.set(a),s.uniformMatrix2fv(this.addr,!1,u1),qn(n,a)}}function EA(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(Wn(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),qn(n,t)}else{if(Wn(n,a))return;c1.set(a),s.uniformMatrix3fv(this.addr,!1,c1),qn(n,a)}}function TA(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(Wn(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),qn(n,t)}else{if(Wn(n,a))return;l1.set(a),s.uniformMatrix4fv(this.addr,!1,l1),qn(n,a)}}function AA(s,t){const n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function wA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wn(n,t))return;s.uniform2iv(this.addr,t),qn(n,t)}}function RA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wn(n,t))return;s.uniform3iv(this.addr,t),qn(n,t)}}function CA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wn(n,t))return;s.uniform4iv(this.addr,t),qn(n,t)}}function NA(s,t){const n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function DA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wn(n,t))return;s.uniform2uiv(this.addr,t),qn(n,t)}}function LA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wn(n,t))return;s.uniform3uiv(this.addr,t),qn(n,t)}}function UA(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wn(n,t))return;s.uniform4uiv(this.addr,t),qn(n,t)}}function Yf(s){return s.version===0&&(s.compareFunction=ly,s.needsUpdate=!0),s}function OA(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=Yf(Py):l=Oy,n.setTexture2D(t||l,o)}function PA(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||By,o)}function IA(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=Yf(Iy):l=Fy,n.setTextureCube(t||l,o)}function zA(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||zy,o)}function BA(s){switch(s){case 5126:return xA;case 35664:return yA;case 35665:return SA;case 35666:return MA;case 35674:return bA;case 35675:return EA;case 35676:return TA;case 5124:case 35670:return AA;case 35667:case 35671:return wA;case 35668:case 35672:return RA;case 35669:case 35673:return CA;case 5125:return NA;case 36294:return DA;case 36295:return LA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return PA;case 35680:case 36300:case 36308:case 36293:return IA;case 36289:case 36303:case 36311:case 36292:return zA}}function FA(s,t){s.uniform1fv(this.addr,t)}function GA(s,t){const n=qo(t,this.size,2);s.uniform2fv(this.addr,n)}function HA(s,t){const n=qo(t,this.size,3);s.uniform3fv(this.addr,n)}function VA(s,t){const n=qo(t,this.size,4);s.uniform4fv(this.addr,n)}function kA(s,t){const n=qo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function XA(s,t){const n=qo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function WA(s,t){const n=qo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function qA(s,t){s.uniform1iv(this.addr,t)}function YA(s,t){s.uniform2iv(this.addr,t)}function KA(s,t){s.uniform3iv(this.addr,t)}function ZA(s,t){s.uniform4iv(this.addr,t)}function QA(s,t){s.uniform1uiv(this.addr,t)}function JA(s,t){s.uniform2uiv(this.addr,t)}function jA(s,t){s.uniform3uiv(this.addr,t)}function $A(s,t){s.uniform4uiv(this.addr,t)}function tw(s,t,n){const a=this.cache,o=t.length,l=qf(n,o);Wn(a,l)||(s.uniform1iv(this.addr,l),qn(a,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=Yf(Py):u=Oy;for(let f=0;f!==o;++f)n.setTexture2D(t[f]||u,l[f])}function ew(s,t,n){const a=this.cache,o=t.length,l=qf(n,o);Wn(a,l)||(s.uniform1iv(this.addr,l),qn(a,l));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||By,l[u])}function nw(s,t,n){const a=this.cache,o=t.length,l=qf(n,o);Wn(a,l)||(s.uniform1iv(this.addr,l),qn(a,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=Yf(Iy):u=Fy;for(let f=0;f!==o;++f)n.setTextureCube(t[f]||u,l[f])}function iw(s,t,n){const a=this.cache,o=t.length,l=qf(n,o);Wn(a,l)||(s.uniform1iv(this.addr,l),qn(a,l));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||zy,l[u])}function aw(s){switch(s){case 5126:return FA;case 35664:return GA;case 35665:return HA;case 35666:return VA;case 35674:return kA;case 35675:return XA;case 35676:return WA;case 5124:case 35670:return qA;case 35667:case 35671:return YA;case 35668:case 35672:return KA;case 35669:case 35673:return ZA;case 5125:return QA;case 36294:return JA;case 36295:return jA;case 36296:return $A;case 35678:case 36198:case 36298:case 36306:case 35682:return tw;case 35679:case 36299:case 36307:return ew;case 35680:case 36300:case 36308:case 36293:return nw;case 36289:case 36303:case 36311:case 36292:return iw}}class sw{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=BA(n.type)}}class rw{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=aw(n.type)}}class ow{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(t,n[f.id],a)}}}const Pp=/(\w+)(\])?(\[|\.)?/g;function f1(s,t){s.seq.push(t),s.map[t.id]=t}function lw(s,t,n){const a=s.name,o=a.length;for(Pp.lastIndex=0;;){const l=Pp.exec(a),u=Pp.lastIndex;let f=l[1];const d=l[2]==="]",p=l[3];if(d&&(f=f|0),p===void 0||p==="["&&u+2===o){f1(n,p===void 0?new sw(f,s,t):new rw(f,s,t));break}else{let v=n.map[f];v===void 0&&(v=new ow(f),f1(n,v)),n=v}}}class _f{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const f=t.getActiveUniform(n,u),d=t.getUniformLocation(n,f.name);lw(f,d,this)}const o=[],l=[];for(const u of this.seq)u.type===t.SAMPLER_2D_SHADOW||u.type===t.SAMPLER_CUBE_SHADOW||u.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(t,n,a,o){const l=this.map[n];l!==void 0&&l.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let l=0,u=n.length;l!==u;++l){const f=n[l],d=a[f.id];d.needsUpdate!==!1&&f.setValue(t,d.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,l=t.length;o!==l;++o){const u=t[o];u.id in n&&a.push(u)}return a}}function h1(s,t,n){const a=s.createShader(t);return s.shaderSource(a,n),s.compileShader(a),a}const cw=37297;let uw=0;function fw(s,t){const n=s.split(`
`),a=[],o=Math.max(t-6,0),l=Math.min(t+6,n.length);for(let u=o;u<l;u++){const f=u+1;a.push(`${f===t?">":" "} ${f}: ${n[u]}`)}return a.join(`
`)}const d1=new pe;function hw(s){Ue._getMatrix(d1,Ue.workingColorSpace,s);const t=`mat3( ${d1.elements.map(n=>n.toFixed(4))} )`;switch(Ue.getTransfer(s)){case Rf:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function p1(s,t,n){const a=s.getShaderParameter(t,s.COMPILE_STATUS),l=(s.getShaderInfoLog(t)||"").trim();if(a&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return n.toUpperCase()+`

`+l+`

`+fw(s.getShaderSource(t),f)}else return l}function dw(s,t){const n=hw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const pw={[Qm]:"Linear",[Jm]:"Reinhard",[jm]:"Cineon",[Gf]:"ACESFilmic",[t0]:"AgX",[e0]:"Neutral",[$m]:"Custom"};function mw(s,t){const n=pw[t];return n===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const lf=new V;function gw(){Ue.getLuminanceCoefficients(lf);const s=lf.x.toFixed(4),t=lf.y.toFixed(4),n=lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nc).join(`
`)}function _w(s){const t=[];for(const n in s){const a=s[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function xw(s,t){const n={},a=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const l=s.getActiveAttrib(t,o),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),n[u]={type:l.type,location:s.getAttribLocation(t,u),locationSize:f}}return n}function nc(s){return s!==""}function m1(s,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g1(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Im(s){return s.replace(yw,Sw)}function Sw(s,t){const n=Me[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Im(n)}const Mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v1(s){return s.replace(Mw,bw)}function bw(s,t,n,a){let o="";for(let l=parseInt(t);l<parseInt(n);l++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function _1(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Ew={[ic]:"SHADOWMAP_TYPE_PCF",[ec]:"SHADOWMAP_TYPE_VSM"};function Tw(s){return Ew[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Aw={[pc]:"ENVMAP_MODE_REFRACTION"};function ww(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Aw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rw={[j1]:"ENVMAP_BLENDING_MULTIPLY",[Jb]:"ENVMAP_BLENDING_MIX",[jb]:"ENVMAP_BLENDING_ADD"};function Cw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Rw[s.combine]||"ENVMAP_BLENDING_NONE"}function Nw(s,t,n,a){const o=s.getContext(),l=n.defines;let u=n.vertexShader,f=n.fragmentShader;const d=Tw(n),p=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=ww(n),v=Cw(n),_=vw(n),x=_w(l),E=o.createProgram();let T,S,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(T=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(nc).join(`
`),T.length>0&&(T+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(nc).join(`
`),S.length>0&&(S+=`
`)):(T=[_1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nc).join(`
`),S=[_1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ls?"#define TONE_MAPPING":"",n.toneMapping!==ls?Me.tonemapping_pars_fragment:"",n.toneMapping!==ls?mw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,dw("linearToOutputTexel",n.outputColorSpace),gw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(nc).join(`
`)),u=Im(u),u=m1(u,n),u=g1(u,n),f=Im(f),f=m1(f,n),f=g1(f,n),u=v1(u),f=v1(f),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,T=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,S=["#define varying in",n.glslVersion===Mx?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=y+T+u,U=y+S+f,N=h1(o,o.VERTEX_SHADER,A),P=h1(o,o.FRAGMENT_SHADER,U);o.attachShader(E,N),o.attachShader(E,P),n.index0AttributeName!==void 0?o.bindAttribLocation(E,0,n.index0AttributeName):n.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function O(G){if(s.debug.checkShaderErrors){const K=o.getProgramInfoLog(E)||"",j=o.getShaderInfoLog(N)||"",it=o.getShaderInfoLog(P)||"",k=K.trim(),at=j.trim(),z=it.trim();let H=!0,ot=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,N,P);else{const et=p1(o,N,"vertex"),ft=p1(o,P,"fragment");We("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+k+`
`+et+`
`+ft)}else k!==""?he("WebGLProgram: Program Info Log:",k):(at===""||z==="")&&(ot=!1);ot&&(G.diagnostics={runnable:H,programLog:k,vertexShader:{log:at,prefix:T},fragmentShader:{log:z,prefix:S}})}o.deleteShader(N),o.deleteShader(P),b=new _f(o,E),R=xw(o,E)}let b;this.getUniforms=function(){return b===void 0&&O(this),b};let R;this.getAttributes=function(){return R===void 0&&O(this),R};let F=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=o.getProgramParameter(E,cw)),F},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uw++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=N,this.fragmentShader=P,this}let Dw=0;class Lw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,a){const o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new Uw(t),n.set(t,a)),a}}class Uw{constructor(t){this.id=Dw++,this.code=t,this.usedTimes=0}}function Ow(s){return s===Sr||s===Tf||s===Af}function Pw(s,t,n,a,o,l){const u=new py,f=new Lw,d=new Set,p=[],g=new Map,v=a.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return d.add(b),b===0?"uv":`uv${b}`}function E(b,R,F,G,K,j){const it=G.fog,k=K.geometry,at=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=t.get(b.envMap||at,z),ot=_[b.type];let et=a.precision;b.precision!==null&&(et=a.getMaxPrecision(b.precision),et!==b.precision&&he("WebGLProgram.getParameters:",b.precision,"not supported, using",et,"instead."));const ft=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,w=ft!==void 0?ft.length:0;let X=0;k.morphAttributes.position!==void 0&&(X=1),k.morphAttributes.normal!==void 0&&(X=2),k.morphAttributes.color!==void 0&&(X=3);let Y,B,$,dt;if(ot){const Vt=Aa[ot];Y=Vt.vertexShader,B=Vt.fragmentShader}else{Y=b.vertexShader,B=b.fragmentShader;const Vt=f.getVertexShaderStage(b),Fe=f.getFragmentShaderStage(b);f.update(b,Vt,Fe),$=Vt.id,dt=Fe.id}const Mt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),wt=K.isInstancedMesh===!0,le=K.isBatchedMesh===!0,Zt=!!b.map,_e=!!b.matcap,be=!!H,se=be&&H.isPMREMTexture===!0,Be=!!b.aoMap,Rt=!!b.lightMap,jt=!!b.bumpMap&&b.wireframe===!1,ie=!!b.normalMap,Ze=!!b.displacementMap,ye=!!b.emissiveMap,Re=!!b.metalnessMap,pn=!!b.roughnessMap,gn=b.anisotropy>0,Q=b.clearcoat>0,qe=b.diffuseRoughness>0,Ve=b.dispersion>0,on=b.retroreflectivity>0,Bt=b.iridescence>0,En=b.sheen>0,re=b.transmission>0,fe=gn&&!!b.anisotropyMap,I=Q&&!!b.clearcoatMap,C=Q&&!!b.clearcoatNormalMap,nt=Q&&!!b.clearcoatRoughnessMap,At=qe&&!!b.diffuseRoughnessMap,gt=Bt&&!!b.iridescenceMap,Pt=Bt&&!!b.iridescenceThicknessMap,Ft=En&&!!b.sheenColorMap,_t=En&&!!b.sheenRoughnessMap,xt=!!b.specularMap,Ut=!!b.specularColorMap,W=!!b.specularIntensityMap,vt=re&&!!b.transmissionMap,mt=re&&!!b.thicknessMap,Lt=!!b.gradientMap,Dt=!!b.alphaMap,Ot=b.alphaTest>0,te=!!b.alphaHash,de=!!b.extensions;let Nt=ls;b.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Nt=s.toneMapping);const ne=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,me={shaderID:ot,shaderType:b.type,shaderName:b.name,vertexShader:Y,fragmentShader:B,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:dt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:et,batching:le,batchingColor:le&&K._colorsTexture!==null,instancing:wt,instancingColor:wt&&K.instanceColor!==null,instancingMorph:wt&&K.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Zt,matcap:_e,envMap:be,envMapMode:be&&H.mapping,envMapPMREM:se,envMapMaxLod:se?ne.length-1:null,envMapSize:se?ne[0].width:null,aoMap:Be,lightMap:Rt,bumpMap:jt,normalMap:ie,displacementMap:Ze,emissiveMap:ye,normalMapObjectSpace:ie&&b.normalMapType===n2,normalMapTangentSpace:ie&&b.normalMapType===Um,packedNormalMap:ie&&b.normalMapType===Um&&Ow(b.normalMap.format),metalnessMap:Re,roughnessMap:pn,anisotropy:gn,anisotropyMap:fe,clearcoat:Q,clearcoatMap:I,clearcoatNormalMap:C,clearcoatRoughnessMap:nt,diffuseRoughness:qe,diffuseRoughnessMap:At,dispersion:Ve,retroreflection:on,iridescence:Bt,iridescenceMap:gt,iridescenceThicknessMap:Pt,sheen:En,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:xt,specularColorMap:Ut,specularIntensityMap:W,transmission:re,transmissionMap:vt,thicknessMap:mt,gradientMap:Lt,opaque:b.transparent===!1&&b.blending===Oo&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ot,alphaHash:te,combine:b.combine,mapUv:Zt&&x(b.map.channel),aoMapUv:Be&&x(b.aoMap.channel),lightMapUv:Rt&&x(b.lightMap.channel),bumpMapUv:jt&&x(b.bumpMap.channel),normalMapUv:ie&&x(b.normalMap.channel),displacementMapUv:Ze&&x(b.displacementMap.channel),emissiveMapUv:ye&&x(b.emissiveMap.channel),metalnessMapUv:Re&&x(b.metalnessMap.channel),roughnessMapUv:pn&&x(b.roughnessMap.channel),anisotropyMapUv:fe&&x(b.anisotropyMap.channel),clearcoatMapUv:I&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(b.sheenRoughnessMap.channel),specularMapUv:xt&&x(b.specularMap.channel),specularColorMapUv:Ut&&x(b.specularColorMap.channel),specularIntensityMapUv:W&&x(b.specularIntensityMap.channel),transmissionMapUv:vt&&x(b.transmissionMap.channel),thicknessMapUv:mt&&x(b.thicknessMap.channel),alphaMapUv:Dt&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ie||gn),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!k.attributes.uv&&(Zt||Dt),fog:!!it,useFog:b.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&ie===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:St,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:X,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:j.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Zt&&b.map.isVideoTexture===!0&&Ue.getTransfer(b.map.colorSpace)===je,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(b.emissiveMap.colorSpace)===je,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xn,flipSided:b.side===vi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:de&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&b.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=d.has(1),me.vertexUv2s=d.has(2),me.vertexUv3s=d.has(3),d.clear(),me}function T(b){const R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)R.push(F),R.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(S(R,b),y(R,b),R.push(s.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function S(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapPMREM),b.push(R.envMapMaxLod),b.push(R.envMapSize),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.diffuseRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.numSunLights),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numSunLightShadows),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.numLightProbeGrids),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function y(b,R){u.disableAll(),R.instancing&&u.enable(0),R.instancingColor&&u.enable(1),R.instancingMorph&&u.enable(2),R.matcap&&u.enable(3),R.envMap&&u.enable(4),R.normalMapObjectSpace&&u.enable(5),R.normalMapTangentSpace&&u.enable(6),R.clearcoat&&u.enable(7),R.iridescence&&u.enable(8),R.alphaTest&&u.enable(9),R.vertexColors&&u.enable(10),R.vertexAlphas&&u.enable(11),R.vertexUv1s&&u.enable(12),R.vertexUv2s&&u.enable(13),R.vertexUv3s&&u.enable(14),R.vertexTangents&&u.enable(15),R.anisotropy&&u.enable(16),R.alphaHash&&u.enable(17),R.batching&&u.enable(18),R.dispersion&&u.enable(19),R.retroreflection&&u.enable(24),R.diffuseRoughness&&u.enable(25),R.batchingColor&&u.enable(20),R.gradientMap&&u.enable(21),R.packedNormalMap&&u.enable(22),R.vertexNormals&&u.enable(23),b.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reversedDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),R.numLightProbeGrids>0&&u.enable(22),R.hasPositionAttribute&&u.enable(23),b.push(u.mask)}function A(b){const R=_[b.type];let F;if(R){const G=Aa[R];F=Mr.clone(G.uniforms)}else F=b.uniforms;return F}function U(b,R){let F=g.get(R);return F!==void 0?++F.usedTimes:(F=new Nw(s,R,b,o),p.push(F),g.set(R,F)),F}function N(b){if(--b.usedTimes===0){const R=p.indexOf(b);p[R]=p[p.length-1],p.pop(),g.delete(b.cacheKey),b.destroy()}}function P(b){f.remove(b)}function O(){f.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:A,acquireProgram:U,releaseProgram:N,releaseShaderCache:P,programs:p,dispose:O}}function Iw(){let s=new WeakMap;function t(u){return s.has(u)}function n(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function a(u){s.delete(u)}function o(u,f,d){s.get(u)[f]=d}function l(){s=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:l}}function zw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function x1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function y1(){const s=[];let t=0;const n=[],a=[],o=[];function l(){t=0,n.length=0,a.length=0,o.length=0}function u(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function f(_,x,E,T,S,y){let A=s[t];return A===void 0?(A={id:_.id,object:_,geometry:x,material:E,materialVariant:u(_),groupOrder:T,renderOrder:_.renderOrder,z:S,group:y},s[t]=A):(A.id=_.id,A.object=_,A.geometry=x,A.material=E,A.materialVariant=u(_),A.groupOrder=T,A.renderOrder=_.renderOrder,A.z=S,A.group=y),t++,A}function d(_,x,E,T,S,y,A){A.reversedDepth===!0&&(S=-S);const U=f(_,x,E,T,S,y);E.transmission>0?a.push(U):E.transparent===!0?o.push(U):n.push(U)}function p(_,x,E,T,S,y){const A=f(_,x,E,T,S,y);E.transmission>0?a.unshift(A):E.transparent===!0?o.unshift(A):n.unshift(A)}function g(_,x){n.length>1&&n.sort(_||zw),a.length>1&&a.sort(x||x1),o.length>1&&o.sort(x||x1)}function v(){for(let _=t,x=s.length;_<x;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:n,transmissive:a,transparent:o,init:l,push:d,unshift:p,finish:v,sort:g}}function Bw(){let s=new WeakMap;function t(a,o){const l=s.get(a);let u;return l===void 0?(u=new y1,s.set(a,[u])):o>=l.length?(u=new y1,l.push(u)):u=l[o],u}function n(){s=new WeakMap}return{get:t,dispose:n}}function Fw(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Kt};break;case"SpotLight":n={position:new V,direction:new V,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=n,n}}}function Gw(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}let Hw=0;function Vw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function kw(s){const t=new Fw,n=Gw(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new V);const o=new V,l=new Ke,u=new Ke;function f(p){let g=0,v=0,_=0;for(let j=0;j<9;j++)a.probe[j].set(0,0,0);let x=0,E=0,T=0,S=0,y=0,A=0,U=0,N=0,P=0,O=0,b=0,R=0,F=0,G=0;p.sort(Vw);for(let j=0,it=p.length;j<it;j++){const k=p[j],at=k.color,z=k.intensity,H=k.distance;let ot=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Sr?ot=k.shadow.map.texture:ot=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)g+=at.r*z,v+=at.g*z,_+=at.b*z;else if(k.isLightProbe){for(let et=0;et<9;et++)a.probe[et].addScaledVector(k.sh.coefficients[et],z);G++}else if(k.isSunLight){const et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ft=k.shadow,w=n.get(k);w.shadowIntensity=ft.intensity,w.shadowBias=ft.bias,w.shadowNormalBias=ft.normalBias,w.shadowRadius=ft.radius,w.shadowMapSize.copy(ft.mapSize).multiply(ft.getFrameExtents()),a.sunShadow[E]=w,a.sunShadowMap[E]=ot;const X=ft.getViewportCount();for(let Y=0;Y<X;Y++)a.sunShadowMatrix[T+Y]=ft.getMatrix(Y),a.sunShadowCascade[T+Y]=ft._cascadeData[Y];T+=X,E++}a.sun[x]=et,x++}else if(k.isDirectionalLight){const et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ft=k.shadow,w=n.get(k);w.shadowIntensity=ft.intensity,w.shadowBias=ft.bias,w.shadowNormalBias=ft.normalBias,w.shadowRadius=ft.radius,w.shadowMapSize=ft.mapSize,a.directionalShadow[S]=w,a.directionalShadowMap[S]=ot,a.directionalShadowMatrix[S]=k.shadow.matrix,P++}a.directional[S]=et,S++}else if(k.isSpotLight){const et=t.get(k);et.position.setFromMatrixPosition(k.matrixWorld),et.color.copy(at).multiplyScalar(z),et.distance=H,et.coneCos=Math.cos(k.angle),et.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),et.decay=k.decay,a.spot[A]=et;const ft=k.shadow;if(k.map&&(a.spotLightMap[R]=k.map,R++,ft.updateMatrices(k),k.castShadow&&F++),a.spotLightMatrix[A]=ft.matrix,k.castShadow){const w=n.get(k);w.shadowIntensity=ft.intensity,w.shadowBias=ft.bias,w.shadowNormalBias=ft.normalBias,w.shadowRadius=ft.radius,w.shadowMapSize=ft.mapSize,a.spotShadow[A]=w,a.spotShadowMap[A]=ot,b++}A++}else if(k.isRectAreaLight){const et=t.get(k);et.color.copy(at).multiplyScalar(z),et.halfWidth.set(k.width*.5,0,0),et.halfHeight.set(0,k.height*.5,0),a.rectArea[U]=et,U++}else if(k.isPointLight){const et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),et.distance=k.distance,et.decay=k.decay,k.castShadow){const ft=k.shadow,w=n.get(k);w.shadowIntensity=ft.intensity,w.shadowBias=ft.bias,w.shadowNormalBias=ft.normalBias,w.shadowRadius=ft.radius,w.shadowMapSize=ft.mapSize,w.shadowCameraNear=ft.camera.near,w.shadowCameraFar=ft.camera.far,a.pointShadow[y]=w,a.pointShadowMap[y]=ot,a.pointShadowMatrix[y]=k.shadow.matrix,O++}a.point[y]=et,y++}else if(k.isHemisphereLight){const et=t.get(k);et.skyColor.copy(k.color).multiplyScalar(z),et.groundColor.copy(k.groundColor).multiplyScalar(z),a.hemi[N]=et,N++}}U>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=kt.LTC_FLOAT_1,a.rectAreaLTC2=kt.LTC_FLOAT_2):(a.rectAreaLTC1=kt.LTC_HALF_1,a.rectAreaLTC2=kt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=_;const K=a.hash;(K.sunLength!==x||K.directionalLength!==S||K.pointLength!==y||K.spotLength!==A||K.rectAreaLength!==U||K.hemiLength!==N||K.numSunShadows!==E||K.numDirectionalShadows!==P||K.numPointShadows!==O||K.numSpotShadows!==b||K.numSpotMaps!==R||K.numLightProbes!==G)&&(a.sun.length=x,a.directional.length=S,a.spot.length=A,a.rectArea.length=U,a.point.length=y,a.hemi.length=N,a.sunShadow.length=E,a.sunShadowMap.length=E,a.sunShadowMatrix.length=T,a.sunShadowCascade.length=T,a.directionalShadow.length=P,a.directionalShadowMap.length=P,a.directionalShadowMatrix.length=P,a.pointShadow.length=O,a.pointShadowMap.length=O,a.pointShadowMatrix.length=O,a.spotShadow.length=b,a.spotShadowMap.length=b,a.spotLightMatrix.length=b+R-F,a.spotLightMap.length=R,a.numSpotLightShadowsWithMaps=F,a.numLightProbes=G,K.sunLength=x,K.directionalLength=S,K.pointLength=y,K.spotLength=A,K.rectAreaLength=U,K.hemiLength=N,K.numSunShadows=E,K.numDirectionalShadows=P,K.numPointShadows=O,K.numSpotShadows=b,K.numSpotMaps=R,K.numLightProbes=G,a.version=Hw++)}function d(p,g){let v=0,_=0,x=0,E=0,T=0,S=0;const y=g.matrixWorldInverse;for(let A=0,U=p.length;A<U;A++){const N=p[A];if(N.isSunLight){const P=a.sun[v];P.direction.setFromMatrixPosition(N.matrixWorld),P.direction.transformDirection(y),v++}else if(N.isDirectionalLight){const P=a.directional[_];P.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(y),_++}else if(N.isSpotLight){const P=a.spot[E];P.position.setFromMatrixPosition(N.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(y),E++}else if(N.isRectAreaLight){const P=a.rectArea[T];P.position.setFromMatrixPosition(N.matrixWorld),P.position.applyMatrix4(y),u.identity(),l.copy(N.matrixWorld),l.premultiply(y),u.extractRotation(l),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),T++}else if(N.isPointLight){const P=a.point[x];P.position.setFromMatrixPosition(N.matrixWorld),P.position.applyMatrix4(y),x++}else if(N.isHemisphereLight){const P=a.hemi[S];P.direction.setFromMatrixPosition(N.matrixWorld),P.direction.transformDirection(y),S++}}}return{setup:f,setupView:d,state:a}}function S1(s){const t=new kw(s),n=[],a=[],o=[];function l(v){g.camera=v,n.length=0,a.length=0,o.length=0}function u(v){v.isLightProbeGrid?o.push(v):n.push(v)}function f(v){a.push(v)}function d(){t.setup(n),o.sort((v,_)=>v.priority-_.priority||v.id-_.id)}function p(v){t.setupView(n,v)}const g={lightsArray:n,shadowsArray:a,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:f}}function Xw(s){let t=new WeakMap;function n(o,l=0){const u=t.get(o);let f;return u===void 0?(f=new S1(s),t.set(o,[f])):l>=u.length?(f=new S1(s),u.push(f)):f=u[l],f}function a(){t=new WeakMap}return{get:n,dispose:a}}const Ww=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qw=`uniform sampler2D shadow_pass;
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
}`,Yw=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Kw=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],M1=new Ke,Ql=new V,Ip=new V;function Zw(s,t,n){let a=new vc;const o=new Gt,l=new Gt,u=new _n,f=new Ry,d=new sE,p={},g=n.maxTextureSize,v={[yr]:vi,[vi]:yr,[Xn]:Xn},_=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Ww,fragmentShader:qw}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const E=new bn;E.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new oe(E,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let y=this.type;this.render=function(O,b,R){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===Lb&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ic);const F=s.getRenderTarget(),G=s.getActiveCubeFace(),K=s.getActiveMipmapLevel(),j=s.state;j.setBlending(xr),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const it=y!==this.type;it&&b.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(at=>at.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,at=O.length;k<at;k++){const z=O[k],H=z.shadow;if(H===void 0){he("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const ot=H.getFrameExtents();o.multiply(ot),l.copy(H.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/ot.x),o.x=l.x*ot.x,H.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/ot.y),o.y=l.y*ot.y,H.mapSize.y=l.y));const et=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=et,H.map===null||it===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ec){if(z.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new xi(o.x,o.y,{format:Sr,type:_i,minFilter:Ri,magFilter:Ri,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new Vo(o.x,o.y,va),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Ks,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=oi,H.map.depthTexture.magFilter=oi}else z.isPointLight?(H.map=new x0(o.x),H.map.depthTexture=new My(o.x,Ra)):(H.map=new xi(o.x,o.y),H.map.depthTexture=new Vo(o.x,o.y,Ra)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Ks,this.type===ic?(H.map.depthTexture.compareFunction=et?oy:ry,H.map.depthTexture.minFilter=Ri,H.map.depthTexture.magFilter=Ri):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=oi,H.map.depthTexture.magFilter=oi);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==o.x||H.map.height!==o.y)&&H.map.setSize(o.x,o.y);const ft=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,R);const w=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:R.layers;for(let X=0;X<ft;X++){const Y=H.getCamera(X);if(z.isPointLight){const B=H.camera,$=H.matrix,dt=z.distance||B.far;dt!==B.far&&(B.far=dt,B.updateProjectionMatrix()),Ql.setFromMatrixPosition(z.matrixWorld),B.position.copy(Ql),Ip.copy(B.position),Ip.add(Yw[X]),B.up.copy(Kw[X]),B.lookAt(Ip),B.updateMatrixWorld(),$.makeTranslation(-Ql.x,-Ql.y,-Ql.z),M1.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),H._frustum.setFromProjectionMatrix(M1,B.coordinateSystem,B.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,X),s.clear();else{X===0&&(s.setRenderTarget(H.map),s.clear());const B=H.getViewport(X);u.set(l.x*B.x,l.y*B.y,l.x*B.z,l.y*B.w),j.viewport(u)}a=H.getFrustum(X),N(b,R,Y,z,w,this.type)}H.isPointLightShadow!==!0&&this.type===ec&&A(H,R),H.needsUpdate=!1}y=this.type,S.needsUpdate=!1,s.setRenderTarget(F,G,K)};function A(O,b){const R=t.update(T);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null?O.mapPass=new xi(o.x,o.y,{format:Sr,type:_i}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),_.uniforms.shadow_pass.value=O.map.depthTexture,_.uniforms.resolution.value.set(O.map.width,O.map.height),_.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(b,null,R,_,T,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value.set(O.map.width,O.map.height),x.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(b,null,R,x,T,null)}function U(O,b,R,F){let G=null;const K=R.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(K!==void 0)G=K;else if(G=R.isPointLight===!0?d:f,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const j=G.uuid,it=b.uuid;let k=p[j];k===void 0&&(k={},p[j]=k);let at=k[it];at===void 0&&(at=G.clone(),k[it]=at,b.addEventListener("dispose",P)),G=at}if(G.visible=b.visible,G.wireframe=b.wireframe,F===ec?G.side=b.shadowSide!==null?b.shadowSide:b.side:G.side=b.shadowSide!==null?b.shadowSide:v[b.side],G.alphaMap=b.alphaMap,G.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,G.map=b.map,G.clipShadows=b.clipShadows,G.clippingPlanes=b.clippingPlanes,G.clipIntersection=b.clipIntersection,G.displacementMap=b.displacementMap,G.displacementScale=b.displacementScale,G.displacementBias=b.displacementBias,G.wireframeLinewidth=b.wireframeLinewidth,G.linewidth=b.linewidth,R.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const j=s.properties.get(G);j.light=R}return G}function N(O,b,R,F,G,K){if(O.visible===!1)return;if(O.layers.test(G)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&K===ec)&&(!O.frustumCulled||O.intersectsFrustum(a))){O.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,O.matrixWorld);const k=t.update(O),at=O.material;if(Array.isArray(at)){const z=k.groups;for(let H=0,ot=z.length;H<ot;H++){const et=z[H],ft=at[et.materialIndex];if(ft&&ft.visible){const w=U(O,ft,F,K);O.onBeforeShadow(s,O,b,R,k,w,et),s.renderBufferDirect(R,null,k,w,O,et),O.onAfterShadow(s,O,b,R,k,w,et)}}}else if(at.visible){const z=U(O,at,F,K);O.onBeforeShadow(s,O,b,R,k,z,null),s.renderBufferDirect(R,null,k,z,O,null),O.onAfterShadow(s,O,b,R,k,z,null)}}const it=O.children;for(let k=0,at=it.length;k<at;k++)N(it[k],b,R,F,G,K)}function P(O){O.target.removeEventListener("dispose",P);for(const R in p){const F=p[R],G=O.target.uuid;G in F&&(F[G].dispose(),delete F[G])}}}function Qw(s,t){function n(){let W=!1;const vt=new _n;let mt=null;const Lt=new _n(0,0,0,0);return{setMask:function(Dt){mt!==Dt&&!W&&(s.colorMask(Dt,Dt,Dt,Dt),mt=Dt)},setLocked:function(Dt){W=Dt},setClear:function(Dt,Ot,te,de,Nt){Nt===!0&&(Dt*=de,Ot*=de,te*=de),vt.set(Dt,Ot,te,de),Lt.equals(vt)===!1&&(s.clearColor(Dt,Ot,te,de),Lt.copy(vt))},reset:function(){W=!1,mt=null,Lt.set(-1,0,0,0)}}}function a(){let W=!1,vt=!1,mt=null,Lt=null,Dt=null;return{setReversed:function(Ot){if(vt!==Ot){const te=t.get("EXT_clip_control");Ot?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),vt=Ot;const de=Dt;Dt=null,this.setClear(de)}},getReversed:function(){return vt},setTest:function(Ot){Ot?St(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(Ot){mt!==Ot&&!W&&(s.depthMask(Ot),mt=Ot)},setFunc:function(Ot){if(vt&&(Ot=h2[Ot]),Lt!==Ot){switch(Ot){case Zp:s.depthFunc(s.NEVER);break;case Qp:s.depthFunc(s.ALWAYS);break;case Jp:s.depthFunc(s.LESS);break;case dc:s.depthFunc(s.LEQUAL);break;case jp:s.depthFunc(s.EQUAL);break;case $p:s.depthFunc(s.GEQUAL);break;case tm:s.depthFunc(s.GREATER);break;case em:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Lt=Ot}},setLocked:function(Ot){W=Ot},setClear:function(Ot){Dt!==Ot&&(Dt=Ot,vt&&(Ot=1-Ot),s.clearDepth(Ot))},reset:function(){W=!1,mt=null,Lt=null,Dt=null,vt=!1}}}function o(){let W=!1,vt=null,mt=null,Lt=null,Dt=null,Ot=null,te=null,de=null,Nt=null;return{setTest:function(ne){W||(ne?St(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(ne){vt!==ne&&!W&&(s.stencilMask(ne),vt=ne)},setFunc:function(ne,me,Vt){(mt!==ne||Lt!==me||Dt!==Vt)&&(s.stencilFunc(ne,me,Vt),mt=ne,Lt=me,Dt=Vt)},setOp:function(ne,me,Vt){(Ot!==ne||te!==me||de!==Vt)&&(s.stencilOp(ne,me,Vt),Ot=ne,te=me,de=Vt)},setLocked:function(ne){W=ne},setClear:function(ne){Nt!==ne&&(s.clearStencil(ne),Nt=ne)},reset:function(){W=!1,vt=null,mt=null,Lt=null,Dt=null,Ot=null,te=null,de=null,Nt=null}}}const l=new n,u=new a,f=new o;let d={};const p=new WeakMap;let g={},v={},_={},x=new WeakMap,E=[],T=null,S=!1,y=null,A=null,U=null,N=null,P=null,O=null,b=null,R=new Kt(0,0,0),F=0,G=!1,K=null,j=null,it=null,k=null,at=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ot=0;const et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(et)[1]),H=ot>=1):et.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),H=ot>=2);let ft=null,w={};const X=s.getParameter(s.SCISSOR_BOX),Y=s.getParameter(s.VIEWPORT),B=new _n().fromArray(X),$=new _n().fromArray(Y);function dt(W,vt,mt,Lt){const Dt=new Uint8Array(4),Ot=s.createTexture();s.bindTexture(W,Ot),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<mt;te++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,Lt,0,s.RGBA,s.UNSIGNED_BYTE,Dt):s.texImage2D(vt+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Dt);return Ot}const Mt={};Mt[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),St(s.DEPTH_TEST),u.setFunc(dc),jt(!1),ie(xx),St(s.CULL_FACE),Be(xr);function St(W){g[W]!==!0&&(s.enable(W),g[W]=!0)}function wt(W){g[W]!==!1&&(s.disable(W),g[W]=!1)}function le(W,vt){return _[W]!==vt?(s.bindFramebuffer(W,vt),_[W]=vt,W===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=vt),W===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function Zt(W,vt){let mt=E,Lt=!1;if(W){mt=x.get(vt),mt===void 0&&(mt=[],x.set(vt,mt));const Dt=W.textures;if(mt.length!==Dt.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let Ot=0,te=Dt.length;Ot<te;Ot++)mt[Ot]=s.COLOR_ATTACHMENT0+Ot;mt.length=Dt.length,Lt=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,Lt=!0);Lt&&s.drawBuffers(mt)}function _e(W){return T!==W?(s.useProgram(W),T=W,!0):!1}const be={[Lo]:s.FUNC_ADD,[Ob]:s.FUNC_SUBTRACT,[Pb]:s.FUNC_REVERSE_SUBTRACT};be[Ib]=s.MIN,be[zb]=s.MAX;const se={[Bb]:s.ZERO,[Fb]:s.ONE,[Gb]:s.SRC_COLOR,[Q1]:s.SRC_ALPHA,[qb]:s.SRC_ALPHA_SATURATE,[Xb]:s.DST_COLOR,[Vb]:s.DST_ALPHA,[Hb]:s.ONE_MINUS_SRC_COLOR,[J1]:s.ONE_MINUS_SRC_ALPHA,[Wb]:s.ONE_MINUS_DST_COLOR,[kb]:s.ONE_MINUS_DST_ALPHA,[Yb]:s.CONSTANT_COLOR,[Kb]:s.ONE_MINUS_CONSTANT_COLOR,[Zb]:s.CONSTANT_ALPHA,[Qb]:s.ONE_MINUS_CONSTANT_ALPHA};function Be(W,vt,mt,Lt,Dt,Ot,te,de,Nt,ne){if(W===xr){S===!0&&(wt(s.BLEND),S=!1);return}if(S===!1&&(St(s.BLEND),S=!0),W!==Ub){if(W!==y||ne!==G){if((A!==Lo||P!==Lo)&&(s.blendEquation(s.FUNC_ADD),A=Lo,P=Lo),ne)switch(W){case Oo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hn:s.blendFunc(s.ONE,s.ONE);break;case yx:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sx:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:We("WebGLState: Invalid blending: ",W);break}else switch(W){case Oo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yx:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sx:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",W);break}U=null,N=null,O=null,b=null,R.set(0,0,0),F=0,y=W,G=ne}return}Dt=Dt||vt,Ot=Ot||mt,te=te||Lt,(vt!==A||Dt!==P)&&(s.blendEquationSeparate(be[vt],be[Dt]),A=vt,P=Dt),(mt!==U||Lt!==N||Ot!==O||te!==b)&&(s.blendFuncSeparate(se[mt],se[Lt],se[Ot],se[te]),U=mt,N=Lt,O=Ot,b=te),(de.equals(R)===!1||Nt!==F)&&(s.blendColor(de.r,de.g,de.b,Nt),R.copy(de),F=Nt),y=W,G=!1}function Rt(W,vt){W.side===Xn?wt(s.CULL_FACE):St(s.CULL_FACE);let mt=W.side===vi;vt&&(mt=!mt),jt(mt),W.blending===Oo&&W.transparent===!1?Be(xr):Be(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),l.setMask(W.colorWrite);const Lt=W.stencilWrite;f.setTest(Lt),Lt&&(f.setMask(W.stencilWriteMask),f.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),f.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ye(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function jt(W){K!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),K=W)}function ie(W){W!==Nb?(St(s.CULL_FACE),W!==j&&(W===xx?s.cullFace(s.BACK):W===Db?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),j=W}function Ze(W){W!==it&&(H&&s.lineWidth(W),it=W)}function ye(W,vt,mt){W?(St(s.POLYGON_OFFSET_FILL),(k!==vt||at!==mt)&&(k=vt,at=mt,u.getReversed()&&(vt=-vt,mt=-mt),s.polygonOffset(vt,mt))):wt(s.POLYGON_OFFSET_FILL)}function Re(W){W?St(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function pn(W){W===void 0&&(W=s.TEXTURE0+z-1),ft!==W&&(s.activeTexture(W),ft=W)}function gn(W,vt,mt){mt===void 0&&(ft===null?mt=s.TEXTURE0+z-1:mt=ft);let Lt=w[mt];Lt===void 0&&(Lt={type:void 0,texture:void 0},w[mt]=Lt),(Lt.type!==W||Lt.texture!==vt)&&(ft!==mt&&(s.activeTexture(mt),ft=mt),s.bindTexture(W,vt||Mt[W]),Lt.type=W,Lt.texture=vt)}function Q(){const W=w[ft];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function qe(){try{s.compressedTexImage2D(...arguments)}catch(W){We("WebGLState:",W)}}function Ve(){try{s.compressedTexImage3D(...arguments)}catch(W){We("WebGLState:",W)}}function on(){try{s.texSubImage2D(...arguments)}catch(W){We("WebGLState:",W)}}function Bt(){try{s.texSubImage3D(...arguments)}catch(W){We("WebGLState:",W)}}function En(){try{s.compressedTexSubImage2D(...arguments)}catch(W){We("WebGLState:",W)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(W){We("WebGLState:",W)}}function fe(){try{s.texStorage2D(...arguments)}catch(W){We("WebGLState:",W)}}function I(){try{s.texStorage3D(...arguments)}catch(W){We("WebGLState:",W)}}function C(){try{s.texImage2D(...arguments)}catch(W){We("WebGLState:",W)}}function nt(){try{s.texImage3D(...arguments)}catch(W){We("WebGLState:",W)}}function At(W){return v[W]!==void 0?v[W]:s.getParameter(W)}function gt(W,vt){v[W]!==vt&&(s.pixelStorei(W,vt),v[W]=vt)}function Pt(W){B.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),B.copy(W))}function Ft(W){$.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),$.copy(W))}function _t(W,vt){let mt=p.get(vt);mt===void 0&&(mt=new WeakMap,p.set(vt,mt));let Lt=mt.get(W);Lt===void 0&&(Lt=s.getUniformBlockIndex(vt,W.name),s.uniformBlockBinding(vt,Lt,Lt),mt.set(W,Lt))}function xt(W,vt,mt){const Dt=p.get(vt).get(W);d[Dt]!==mt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Dt,mt),d[Dt]=mt)}function Ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},v={},ft=null,w={},_={},d={},x=new WeakMap,E=[],T=null,S=!1,y=null,A=null,U=null,N=null,P=null,O=null,b=null,R=new Kt(0,0,0),F=0,G=!1,K=null,j=null,it=null,k=null,at=null,B.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:St,disable:wt,bindFramebuffer:le,drawBuffers:Zt,useProgram:_e,setBlending:Be,setMaterial:Rt,setFlipSided:jt,setCullFace:ie,setLineWidth:Ze,setPolygonOffset:ye,setScissorTest:Re,activeTexture:pn,bindTexture:gn,unbindTexture:Q,compressedTexImage2D:qe,compressedTexImage3D:Ve,texImage2D:C,texImage3D:nt,pixelStorei:gt,getParameter:At,updateUBOMapping:_t,uniformBlockBinding:xt,texStorage2D:fe,texStorage3D:I,texSubImage2D:on,texSubImage3D:Bt,compressedTexSubImage2D:En,compressedTexSubImage3D:re,scissor:Pt,viewport:Ft,reset:Ut}}function Jw(s,t,n,a,o,l,u){const f=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Gt,g=new WeakMap,v=new Set;let _;const x=new WeakMap,E=new Set,T=new FinalizationRegistry(I=>E.delete(I));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,C){return S?new OffscreenCanvas(I,C):Cf("canvas")}function A(I,C,nt){let At=1;const gt=fe(I);if((gt.width>nt||gt.height>nt)&&(At=nt/Math.max(gt.width,gt.height)),At<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Pt=Math.floor(At*gt.width),Ft=Math.floor(At*gt.height);_===void 0&&(_=y(Pt,Ft));const _t=C?y(Pt,Ft):_;return _t.width=Pt,_t.height=Ft,_t.getContext("2d").drawImage(I,0,0,Pt,Ft),he("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Pt+"x"+Ft+")."),_t}else return"data"in I&&he("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),I;return I}function U(I){return I.generateMipmaps}function N(I){s.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(I,C,nt,At,gt,Pt=!1){if(I!==null){if(s[I]!==void 0)return s[I];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ft;At&&(Ft=t.get("EXT_texture_norm16"),Ft||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=C;if(C===s.RED&&(nt===s.FLOAT&&(_t=s.R32F),nt===s.HALF_FLOAT&&(_t=s.R16F),nt===s.UNSIGNED_BYTE&&(_t=s.R8),nt===s.UNSIGNED_SHORT&&Ft&&(_t=Ft.R16_EXT),nt===s.SHORT&&Ft&&(_t=Ft.R16_SNORM_EXT)),C===s.RED_INTEGER&&(nt===s.UNSIGNED_BYTE&&(_t=s.R8UI),nt===s.UNSIGNED_SHORT&&(_t=s.R16UI),nt===s.UNSIGNED_INT&&(_t=s.R32UI),nt===s.BYTE&&(_t=s.R8I),nt===s.SHORT&&(_t=s.R16I),nt===s.INT&&(_t=s.R32I)),C===s.RG&&(nt===s.FLOAT&&(_t=s.RG32F),nt===s.HALF_FLOAT&&(_t=s.RG16F),nt===s.UNSIGNED_BYTE&&(_t=s.RG8),nt===s.UNSIGNED_SHORT&&Ft&&(_t=Ft.RG16_EXT),nt===s.SHORT&&Ft&&(_t=Ft.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(nt===s.UNSIGNED_BYTE&&(_t=s.RG8UI),nt===s.UNSIGNED_SHORT&&(_t=s.RG16UI),nt===s.UNSIGNED_INT&&(_t=s.RG32UI),nt===s.BYTE&&(_t=s.RG8I),nt===s.SHORT&&(_t=s.RG16I),nt===s.INT&&(_t=s.RG32I)),C===s.RGB_INTEGER&&(nt===s.UNSIGNED_BYTE&&(_t=s.RGB8UI),nt===s.UNSIGNED_SHORT&&(_t=s.RGB16UI),nt===s.UNSIGNED_INT&&(_t=s.RGB32UI),nt===s.BYTE&&(_t=s.RGB8I),nt===s.SHORT&&(_t=s.RGB16I),nt===s.INT&&(_t=s.RGB32I)),C===s.RGBA_INTEGER&&(nt===s.UNSIGNED_BYTE&&(_t=s.RGBA8UI),nt===s.UNSIGNED_SHORT&&(_t=s.RGBA16UI),nt===s.UNSIGNED_INT&&(_t=s.RGBA32UI),nt===s.BYTE&&(_t=s.RGBA8I),nt===s.SHORT&&(_t=s.RGBA16I),nt===s.INT&&(_t=s.RGBA32I)),C===s.RGB&&(nt===s.UNSIGNED_SHORT&&Ft&&(_t=Ft.RGB16_EXT),nt===s.SHORT&&Ft&&(_t=Ft.RGB16_SNORM_EXT),nt===s.UNSIGNED_INT_5_9_9_9_REV&&(_t=s.RGB9_E5),nt===s.UNSIGNED_INT_10F_11F_11F_REV&&(_t=s.R11F_G11F_B10F)),C===s.RGBA){const xt=Pt?Rf:Ue.getTransfer(gt);nt===s.FLOAT&&(_t=s.RGBA32F),nt===s.HALF_FLOAT&&(_t=s.RGBA16F),nt===s.UNSIGNED_BYTE&&(_t=xt===je?s.SRGB8_ALPHA8:s.RGBA8),nt===s.UNSIGNED_SHORT&&Ft&&(_t=Ft.RGBA16_EXT),nt===s.SHORT&&Ft&&(_t=Ft.RGBA16_SNORM_EXT),nt===s.UNSIGNED_SHORT_4_4_4_4&&(_t=s.RGBA4),nt===s.UNSIGNED_SHORT_5_5_5_1&&(_t=s.RGB5_A1)}return(_t===s.R16F||_t===s.R32F||_t===s.RG16F||_t===s.RG32F||_t===s.RGBA16F||_t===s.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function b(I,C){let nt;return I?C===null||C===Ra||C===Ho?nt=s.DEPTH24_STENCIL8:C===va?nt=s.DEPTH32F_STENCIL8:C===mc&&(nt=s.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ra||C===Ho?nt=s.DEPTH_COMPONENT24:C===va?nt=s.DEPTH_COMPONENT32F:C===mc&&(nt=s.DEPTH_COMPONENT16),nt}function R(I,C){return U(I)===!0||I.isFramebufferTexture&&I.minFilter!==oi&&I.minFilter!==Ri?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function F(I){const C=new WeakRef(I);a.get(I).__ref=C,E.add(C),T.register(I,C,C)}function G(I){const C=a.get(I).__ref;C!==void 0&&(E.delete(C),T.unregister(C))}function K(I){it(I.target)}function j(I){k(I.target)}function it(I){I.removeEventListener("dispose",K),G(I),z(I),I.isVideoTexture&&g.delete(I),I.isHTMLTexture&&v.delete(I)}function k(I){I.removeEventListener("dispose",j),G(I),ot(I)}function at(){for(const I of E){const C=I.deref();C!==void 0&&(C.isRenderTarget===!0?k(C):it(C))}E.clear(),v.clear()}function z(I){const C=a.get(I);if(C.__webglInit===void 0)return;const nt=I.source,At=x.get(nt);if(At){const gt=At[C.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&H(I),Object.keys(At).length===0&&x.delete(nt)}a.remove(I)}function H(I){const C=a.get(I);s.deleteTexture(C.__webglTexture);const nt=I.source,At=x.get(nt);delete At[C.__cacheKey],u.memory.textures--}function ot(I){const C=a.get(I);C.__depthDisposeCallback&&C.__depthDisposeCallback();const nt=I.depthTexture;if(nt&&nt.renderTarget===I&&it(nt),I.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(C.__webglFramebuffer[gt]))for(let Pt=0;Pt<C.__webglFramebuffer[gt].length;Pt++)s.deleteFramebuffer(C.__webglFramebuffer[gt][Pt]);else s.deleteFramebuffer(C.__webglFramebuffer[gt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[gt])}else{if(Array.isArray(C.__webglFramebuffer))for(let gt=0;gt<C.__webglFramebuffer.length;gt++)s.deleteFramebuffer(C.__webglFramebuffer[gt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let gt=0;gt<C.__webglColorRenderbuffer.length;gt++)C.__webglColorRenderbuffer[gt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[gt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const At=I.textures;for(let gt=0,Pt=At.length;gt<Pt;gt++){const Ft=a.get(At[gt]);Ft.__webglTexture&&(s.deleteTexture(Ft.__webglTexture),u.memory.textures--),a.remove(At[gt])}a.remove(I)}let et=0;function ft(){et=0}function w(){return et}function X(I){et=I}function Y(){const I=et;return I>=o.maxTextures&&he("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),et+=1,I}function B(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.mipmapsAutoUpdate),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function $(I,C){const nt=a.get(I);if(I.isVideoTexture&&En(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&nt.__version!==I.version){const At=I.image;if(At===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(nt,I,C);return}}else I.isExternalTexture&&(nt.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,nt.__webglTexture,s.TEXTURE0+C)}function dt(I,C){const nt=a.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&nt.__version!==I.version){Rt(nt,I,C);return}else I.isExternalTexture&&(nt.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(s.TEXTURE_2D_ARRAY,nt.__webglTexture,s.TEXTURE0+C)}function Mt(I,C){const nt=a.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&nt.__version!==I.version){Rt(nt,I,C);return}n.bindTexture(s.TEXTURE_3D,nt.__webglTexture,s.TEXTURE0+C)}function St(I,C){const nt=a.get(I);if(I.version>0&&nt.__version!==I.version){jt(nt,I,C);return}n.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture,s.TEXTURE0+C)}const wt={[Ef]:s.REPEAT,[rs]:s.CLAMP_TO_EDGE,[nm]:s.MIRRORED_REPEAT},le={[oi]:s.NEAREST,[$b]:s.NEAREST_MIPMAP_NEAREST,[Ou]:s.NEAREST_MIPMAP_LINEAR,[Ri]:s.LINEAR,[ap]:s.LINEAR_MIPMAP_NEAREST,[qs]:s.LINEAR_MIPMAP_LINEAR},Zt={[a2]:s.NEVER,[ly]:s.ALWAYS,[s2]:s.LESS,[ry]:s.LEQUAL,[r2]:s.EQUAL,[oy]:s.GEQUAL,[o2]:s.GREATER,[l2]:s.NOTEQUAL};function _e(I,C){if(C.type===va&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ri||C.magFilter===ap||C.magFilter===Ou||C.magFilter===qs||C.minFilter===Ri||C.minFilter===ap||C.minFilter===Ou||C.minFilter===qs)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,wt[C.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,wt[C.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,wt[C.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,le[C.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,le[C.minFilter]),C.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Zt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===oi||C.minFilter!==Ou&&C.minFilter!==qs||C.type===va&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||a.get(C).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),a.get(C).__currentAnisotropy=C.anisotropy}}}function be(I,C){let nt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",K),F(C));const At=C.source;let gt=x.get(At);gt===void 0&&(gt={},x.set(At,gt));const Pt=B(C);if(Pt!==I.__cacheKey){gt[Pt]===void 0&&(gt[Pt]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,nt=!0),gt[Pt].usedTimes++;const Ft=gt[I.__cacheKey];Ft!==void 0&&(gt[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&H(C)),I.__cacheKey=Pt,I.__webglTexture=gt[Pt].texture}return nt}function se(I,C,nt){return Math.floor(Math.floor(I/nt)/C)}function Be(I,C,nt,At){const Pt=I.updateRanges;if(Pt.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,nt,At,C.data);else{Pt.sort((W,vt)=>W.start-vt.start);let Ft=0;for(let W=1;W<Pt.length;W++){const vt=Pt[Ft],mt=Pt[W],Lt=vt.start+vt.count,Dt=se(mt.start,C.width,4),Ot=se(vt.start,C.width,4);mt.start<=Lt+1&&Dt===Ot&&se(mt.start+mt.count-1,C.width,4)===Dt?vt.count=Math.max(vt.count,mt.start+mt.count-vt.start):(++Ft,Pt[Ft]=mt)}Pt.length=Ft+1;const _t=n.getParameter(s.UNPACK_ROW_LENGTH),xt=n.getParameter(s.UNPACK_SKIP_PIXELS),Ut=n.getParameter(s.UNPACK_SKIP_ROWS);n.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let W=0,vt=Pt.length;W<vt;W++){const mt=Pt[W],Lt=Math.floor(mt.start/4),Dt=Math.ceil(mt.count/4),Ot=Lt%C.width,te=Math.floor(Lt/C.width),de=Dt,Nt=1;n.pixelStorei(s.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(s.UNPACK_SKIP_ROWS,te),n.texSubImage2D(s.TEXTURE_2D,0,Ot,te,de,Nt,nt,At,C.data)}I.clearUpdateRanges(),n.pixelStorei(s.UNPACK_ROW_LENGTH,_t),n.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),n.pixelStorei(s.UNPACK_SKIP_ROWS,Ut)}}function Rt(I,C,nt){let At=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(At=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(At=s.TEXTURE_3D);const gt=be(I,C),Pt=C.source;n.bindTexture(At,I.__webglTexture,s.TEXTURE0+nt);const Ft=a.get(Pt);if(Pt.version!==Ft.__version||gt===!0){if(n.activeTexture(s.TEXTURE0+nt),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const Nt=Ue.getPrimaries(Ue.workingColorSpace),ne=C.colorSpace===Ws?null:Ue.getPrimaries(C.colorSpace),me=C.colorSpace===Ws||Nt===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}n.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let xt=A(C.image,!1,o.maxTextureSize);xt=re(C,xt);const Ut=l.convert(C.format,C.colorSpace),W=l.convert(C.type);let vt=O(C.internalFormat,Ut,W,C.normalized,C.colorSpace,C.isVideoTexture);_e(At,C);let mt;const Lt=C.mipmaps,Dt=C.isVideoTexture!==!0,Ot=Ft.__version===void 0||gt===!0,te=Pt.dataReady,de=R(C,xt);if(C.isDepthTexture)vt=b(C.format===Ys,C.type),Ot&&(Dt?n.texStorage2D(s.TEXTURE_2D,1,vt,xt.width,xt.height):n.texImage2D(s.TEXTURE_2D,0,vt,xt.width,xt.height,0,Ut,W,null));else if(C.isDataTexture)if(Lt.length>0){Dt&&Ot&&n.texStorage2D(s.TEXTURE_2D,de,vt,Lt[0].width,Lt[0].height);for(let Nt=0,ne=Lt.length;Nt<ne;Nt++)mt=Lt[Nt],Dt?te&&n.texSubImage2D(s.TEXTURE_2D,Nt,0,0,mt.width,mt.height,Ut,W,mt.data):n.texImage2D(s.TEXTURE_2D,Nt,vt,mt.width,mt.height,0,Ut,W,mt.data);C.generateMipmaps=!1}else Dt?(Ot&&n.texStorage2D(s.TEXTURE_2D,de,vt,xt.width,xt.height),te&&Be(C,xt,Ut,W)):n.texImage2D(s.TEXTURE_2D,0,vt,xt.width,xt.height,0,Ut,W,xt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Dt&&Ot&&n.texStorage3D(s.TEXTURE_2D_ARRAY,de,vt,Lt[0].width,Lt[0].height,xt.depth);for(let Nt=0,ne=Lt.length;Nt<ne;Nt++)if(mt=Lt[Nt],C.format!==wa)if(Ut!==null)if(Dt){if(te)if(C.layerUpdates.size>0){const me=e1(mt.width,mt.height,C.format,C.type);for(const Vt of C.layerUpdates){const Fe=mt.data.subarray(Vt*me/mt.data.BYTES_PER_ELEMENT,(Vt+1)*me/mt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Nt,0,0,Vt,mt.width,mt.height,1,Ut,Fe)}}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Nt,0,0,0,mt.width,mt.height,xt.depth,Ut,mt.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Nt,vt,mt.width,mt.height,xt.depth,0,mt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?te&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Nt,0,0,0,mt.width,mt.height,xt.depth,Ut,W,mt.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Nt,vt,mt.width,mt.height,xt.depth,0,Ut,W,mt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Dt&&Ot&&n.texStorage2D(s.TEXTURE_2D,de,vt,Lt[0].width,Lt[0].height);for(let Nt=0,ne=Lt.length;Nt<ne;Nt++)mt=Lt[Nt],C.format!==wa?Ut!==null?Dt?te&&n.compressedTexSubImage2D(s.TEXTURE_2D,Nt,0,0,mt.width,mt.height,Ut,mt.data):n.compressedTexImage2D(s.TEXTURE_2D,Nt,vt,mt.width,mt.height,0,mt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?te&&n.texSubImage2D(s.TEXTURE_2D,Nt,0,0,mt.width,mt.height,Ut,W,mt.data):n.texImage2D(s.TEXTURE_2D,Nt,vt,mt.width,mt.height,0,Ut,W,mt.data)}else if(C.isDataArrayTexture)if(Dt){if(Ot&&n.texStorage3D(s.TEXTURE_2D_ARRAY,de,vt,xt.width,xt.height,xt.depth),te)if(C.layerUpdates.size>0){const Nt=e1(xt.width,xt.height,C.format,C.type);for(const ne of C.layerUpdates){const me=xt.data.subarray(ne*Nt/xt.data.BYTES_PER_ELEMENT,(ne+1)*Nt/xt.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,xt.width,xt.height,1,Ut,W,me)}C.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ut,W,xt.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,vt,xt.width,xt.height,xt.depth,0,Ut,W,xt.data);else if(C.isData3DTexture)Dt?(Ot&&n.texStorage3D(s.TEXTURE_3D,de,vt,xt.width,xt.height,xt.depth),te&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ut,W,xt.data)):n.texImage3D(s.TEXTURE_3D,0,vt,xt.width,xt.height,xt.depth,0,Ut,W,xt.data);else if(C.isFramebufferTexture){if(Ot)if(Dt)n.texStorage2D(s.TEXTURE_2D,de,vt,xt.width,xt.height);else{let Nt=xt.width,ne=xt.height;for(let me=0;me<de;me++)n.texImage2D(s.TEXTURE_2D,me,vt,Nt,ne,0,Ut,W,null),Nt>>=1,ne>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in s){const Nt=s.canvas;if(Nt.hasAttribute("layoutsubtree")||Nt.setAttribute("layoutsubtree","true"),xt.parentNode!==Nt){Nt.appendChild(xt),v.add(C),Nt.onpaint=ne=>{const me=ne.changedElements;for(const Vt of v)me.includes(Vt.image)&&(Vt.needsUpdate=!0)},Nt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,xt);else{const me=s.RGBA,Vt=s.RGBA,Fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,me,Vt,Fe,xt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Dt&&Ot){const Nt=fe(Lt[0]);n.texStorage2D(s.TEXTURE_2D,de,vt,Nt.width,Nt.height)}for(let Nt=0,ne=Lt.length;Nt<ne;Nt++)mt=Lt[Nt],Dt?te&&n.texSubImage2D(s.TEXTURE_2D,Nt,0,0,Ut,W,mt):n.texImage2D(s.TEXTURE_2D,Nt,vt,Ut,W,mt);C.generateMipmaps=!1}else if(Dt){if(Ot){const Nt=fe(xt);n.texStorage2D(s.TEXTURE_2D,de,vt,Nt.width,Nt.height)}te&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ut,W,xt)}else n.texImage2D(s.TEXTURE_2D,0,vt,Ut,W,xt);U(C)&&C.mipmapsAutoUpdate===!0&&N(At),Ft.__version=Pt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function jt(I,C,nt){if(C.image.length!==6)return;const At=be(I,C),gt=C.source;n.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+nt);const Pt=a.get(gt);if(gt.version!==Pt.__version||At===!0){n.activeTexture(s.TEXTURE0+nt);const Ft=Ue.getPrimaries(Ue.workingColorSpace),_t=C.colorSpace===Ws?null:Ue.getPrimaries(C.colorSpace),xt=C.colorSpace===Ws||Ft===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Ut=C.isCompressedTexture||C.image[0].isCompressedTexture,W=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let Vt=0;Vt<6;Vt++)!Ut&&!W?vt[Vt]=A(C.image[Vt],!0,o.maxCubemapSize):vt[Vt]=W?C.image[Vt].image:C.image[Vt],vt[Vt]=re(C,vt[Vt]);const mt=vt[0],Lt=l.convert(C.format,C.colorSpace),Dt=l.convert(C.type);let Ot=O(C.internalFormat,Lt,Dt,C.normalized,C.colorSpace);const te=C.isVideoTexture!==!0,de=Pt.__version===void 0||At===!0,Nt=gt.dataReady;let ne=R(C,mt);_e(s.TEXTURE_CUBE_MAP,C);let me;if(C.isDepthTexture){if(Ot=b(C.format===Ys,C.type),de)if(te)n.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ot,mt.width,mt.height);else for(let Vt=0;Vt<6;Vt++)n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ot,mt.width,mt.height,0,Lt,Dt,null)}else if(Ut){te&&de&&n.texStorage2D(s.TEXTURE_CUBE_MAP,ne,Ot,mt.width,mt.height);for(let Vt=0;Vt<6;Vt++){me=vt[Vt].mipmaps;for(let Fe=0;Fe<me.length;Fe++){const xn=me[Fe];C.format!==wa?Lt!==null?te?Nt&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,xn.width,xn.height,Lt,xn.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,Ot,xn.width,xn.height,0,xn.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Nt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,xn.width,xn.height,Lt,Dt,xn.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,Ot,xn.width,xn.height,0,Lt,Dt,xn.data)}}}else{if(me=C.mipmaps,te&&de){me.length>0&&ne++;const Vt=fe(vt[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,ne,Ot,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(W){te?Nt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,vt[Vt].width,vt[Vt].height,Lt,Dt,vt[Vt].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ot,vt[Vt].width,vt[Vt].height,0,Lt,Dt,vt[Vt].data);for(let Fe=0;Fe<me.length;Fe++){const aa=me[Fe].image[Vt].image;te?Nt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,aa.width,aa.height,Lt,Dt,aa.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,Ot,aa.width,aa.height,0,Lt,Dt,aa.data)}}else{te?Nt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Lt,Dt,vt[Vt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ot,Lt,Dt,vt[Vt]);for(let Fe=0;Fe<me.length;Fe++){const xn=me[Fe];te?Nt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,Lt,Dt,xn.image[Vt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,Ot,Lt,Dt,xn.image[Vt])}}}U(C)&&C.mipmapsAutoUpdate===!0&&N(s.TEXTURE_CUBE_MAP),Pt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function ie(I,C,nt,At,gt,Pt){const Ft=l.convert(nt.format,nt.colorSpace),_t=l.convert(nt.type),xt=O(nt.internalFormat,Ft,_t,nt.normalized,nt.colorSpace),Ut=a.get(C),W=a.get(nt);if(W.__renderTarget=C,!Ut.__hasExternalTextures){const vt=Math.max(1,C.width>>Pt),mt=Math.max(1,C.height>>Pt);gt===s.TEXTURE_3D||gt===s.TEXTURE_2D_ARRAY?n.texImage3D(gt,Pt,xt,vt,mt,C.depth,0,Ft,_t,null):n.texImage2D(gt,Pt,xt,vt,mt,0,Ft,_t,null)}n.bindFramebuffer(s.FRAMEBUFFER,I),Bt(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,gt,W.__webglTexture,0,on(C)):(gt===s.TEXTURE_2D||gt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,At,gt,W.__webglTexture,Pt),n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(I,C,nt){if(s.bindRenderbuffer(s.RENDERBUFFER,I),C.depthBuffer){const At=C.depthTexture,gt=At&&At.isDepthTexture?At.type:null,Pt=b(C.stencilBuffer,gt),Ft=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Bt(C)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,on(C),Pt,C.width,C.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,on(C),Pt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ft,s.RENDERBUFFER,I)}else{const At=C.textures;for(let gt=0;gt<At.length;gt++){const Pt=At[gt],Ft=l.convert(Pt.format,Pt.colorSpace),_t=l.convert(Pt.type),xt=O(Pt.internalFormat,Ft,_t,Pt.normalized,Pt.colorSpace);Bt(C)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,on(C),xt,C.width,C.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,on(C),xt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,xt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(I,C,nt){const At=C.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(s.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const gt=a.get(C.depthTexture);gt.__renderTarget=C;const Pt=At?C.depthTexture.image[0]:C.depthTexture.image;(!gt.__webglTexture||Pt.width!==C.width||Pt.height!==C.height)&&(Pt.width=C.width,Pt.height=C.height,C.depthTexture.needsUpdate=!0),At?St(C.depthTexture,0):$(C.depthTexture,0);const Ft=gt.__webglTexture,_t=on(C),xt=At?s.TEXTURE_CUBE_MAP_POSITIVE_X+nt:s.TEXTURE_2D,Ut=C.depthTexture.format===Ys?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ks)Bt(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ut,xt,Ft,0,_t):s.framebufferTexture2D(s.FRAMEBUFFER,Ut,xt,Ft,0);else if(C.depthTexture.format===Ys)Bt(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ut,xt,Ft,0,_t):s.framebufferTexture2D(s.FRAMEBUFFER,Ut,xt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(I){const C=a.get(I),nt=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const At=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),At){const gt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,At.removeEventListener("dispose",gt)};At.addEventListener("dispose",gt),C.__depthDisposeCallback=gt}C.__boundDepthTexture=At}if(I.depthTexture&&!C.__autoAllocateDepthBuffer)if(nt)for(let At=0;At<6;At++)ye(C.__webglFramebuffer[At],I,At);else I.texture.mipmaps.length>0?ye(C.__webglFramebuffer[0],I,0):ye(C.__webglFramebuffer,I,0);else if(nt){C.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(n.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[At]),C.__webglDepthbuffer[At]===void 0)C.__webglDepthbuffer[At]=s.createRenderbuffer(),Ze(C.__webglDepthbuffer[At],I,!1);else{const gt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=C.__webglDepthbuffer[At];s.bindRenderbuffer(s.RENDERBUFFER,Pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,Pt)}}else if(I.texture.mipmaps.length>0?n.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Ze(C.__webglDepthbuffer,I,!1);else{const gt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,Pt)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function pn(I,C,nt){const At=a.get(I);C!==void 0&&ie(At.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),nt!==void 0&&Re(I)}function gn(I){const C=I.texture,nt=a.get(I),At=a.get(C);I.addEventListener("dispose",j),F(I);const gt=I.textures,Pt=I.isWebGLCubeRenderTarget===!0,Ft=gt.length>1;if(Ft||(At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture()),At.__version=C.version,u.memory.textures++),Pt){nt.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0){nt.__webglFramebuffer[_t]=[];for(let xt=0;xt<C.mipmaps.length;xt++)nt.__webglFramebuffer[_t][xt]=s.createFramebuffer()}else nt.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(C.mipmaps.length>0){nt.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)nt.__webglFramebuffer[_t]=s.createFramebuffer()}else nt.__webglFramebuffer=s.createFramebuffer();if(Ft)for(let _t=0,xt=gt.length;_t<xt;_t++){const Ut=a.get(gt[_t]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&Bt(I)===!1){nt.__webglMultisampledFramebuffer=s.createFramebuffer(),nt.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let _t=0;_t<gt.length;_t++){const xt=gt[_t];nt.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,nt.__webglColorRenderbuffer[_t]);const Ut=l.convert(xt.format,xt.colorSpace),W=l.convert(xt.type),vt=O(xt.internalFormat,Ut,W,xt.normalized,xt.colorSpace,I.isXRRenderTarget===!0),mt=on(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,vt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,nt.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(nt.__webglDepthRenderbuffer=s.createRenderbuffer(),Ze(nt.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Pt){n.bindTexture(s.TEXTURE_CUBE_MAP,At.__webglTexture),_e(s.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)ie(nt.__webglFramebuffer[_t][xt],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xt);else ie(nt.__webglFramebuffer[_t],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);U(C)?N(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}else if(Ft){for(let _t=0,xt=gt.length;_t<xt;_t++){const Ut=gt[_t],W=a.get(Ut);let vt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(vt,W.__webglTexture),_e(vt,Ut),ie(nt.__webglFramebuffer,I,Ut,s.COLOR_ATTACHMENT0+_t,vt,0),U(Ut)&&N(vt)}n.unbindTexture()}else{let _t=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(_t,At.__webglTexture),_e(_t,C),C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)ie(nt.__webglFramebuffer[xt],I,C,s.COLOR_ATTACHMENT0,_t,xt);else ie(nt.__webglFramebuffer,I,C,s.COLOR_ATTACHMENT0,_t,0);U(C)?N(_t):C.mipmaps.length>0&&s.texParameteri(_t,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}I.depthBuffer&&Re(I)}function Q(I){const C=I.textures;for(let nt=0,At=C.length;nt<At;nt++){const gt=C[nt];if(U(gt)&&gt.mipmapsAutoUpdate===!0){const Pt=P(I),Ft=a.get(gt).__webglTexture;n.bindTexture(Pt,Ft),N(Pt),n.unbindTexture()}}}const qe=[];function Ve(I){if(I.samples>0){if(Bt(I)===!1){const C=I.textures,nt=I.width,At=I.height;let gt=s.COLOR_BUFFER_BIT;const Pt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=a.get(I),_t=C.length>1;if(_t)for(let Ut=0;Ut<C.length;Ut++)n.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(gt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(gt|=s.STENCIL_BUFFER_BIT)),_t){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ut]);const W=a.get(C[Ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,W,0)}s.blitFramebuffer(0,0,nt,At,0,0,nt,At,gt,s.NEAREST),d===!0&&(qe.length=0,qe.push(s.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qe.push(Pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qe))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let Ut=0;Ut<C.length;Ut++){n.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ut]);const W=a.get(C[Ut]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.TEXTURE_2D,W,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&d){const C=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function on(I){return Math.min(o.maxSamples,I.samples)}function Bt(I){const C=a.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function En(I){const C=u.render.frame;g.get(I)!==C&&(g.set(I,C),I.update())}function re(I,C){const nt=I.colorSpace,At=I.format,gt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||nt!==wf&&nt!==Ws&&(Ue.getTransfer(nt)===je?(At!==wa||gt!==Hi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",nt)),C}function fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=Y,this.resetTextureUnits=ft,this.getTextureUnits=w,this.setTextureUnits=X,this.setTexture2D=$,this.setTexture2DArray=dt,this.setTexture3D=Mt,this.setTextureCube=St,this.rebindTextures=pn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Bt,this.dispose=at}function jw(s,t){function n(a,o=Ws){let l;const u=Ue.getTransfer(o);if(a===Hi)return s.UNSIGNED_BYTE;if(a===i0)return s.UNSIGNED_SHORT_4_4_4_4;if(a===a0)return s.UNSIGNED_SHORT_5_5_5_1;if(a===ny)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===iy)return s.UNSIGNED_INT_10F_11F_11F_REV;if(a===ty)return s.BYTE;if(a===ey)return s.SHORT;if(a===mc)return s.UNSIGNED_SHORT;if(a===n0)return s.INT;if(a===Ra)return s.UNSIGNED_INT;if(a===va)return s.FLOAT;if(a===_i)return s.HALF_FLOAT;if(a===ay)return s.ALPHA;if(a===sy)return s.RGB;if(a===wa)return s.RGBA;if(a===Ks)return s.DEPTH_COMPONENT;if(a===Ys)return s.DEPTH_STENCIL;if(a===s0)return s.RED;if(a===r0)return s.RED_INTEGER;if(a===Sr)return s.RG;if(a===o0)return s.RG_INTEGER;if(a===l0)return s.RGBA_INTEGER;if(a===df||a===pf||a===mf||a===gf)if(u===je)if(l=t.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(a===df)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===pf)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===mf)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===gf)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=t.get("WEBGL_compressed_texture_s3tc"),l!==null){if(a===df)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===pf)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===mf)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===gf)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===im||a===am||a===sm||a===rm)if(l=t.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(a===im)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===am)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===sm)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===rm)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===om||a===lm||a===cm||a===um||a===fm||a===Tf||a===hm)if(l=t.get("WEBGL_compressed_texture_etc"),l!==null){if(a===om||a===lm)return u===je?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(a===cm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(a===um)return l.COMPRESSED_R11_EAC;if(a===fm)return l.COMPRESSED_SIGNED_R11_EAC;if(a===Tf)return l.COMPRESSED_RG11_EAC;if(a===hm)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===dm||a===pm||a===mm||a===gm||a===vm||a===_m||a===xm||a===ym||a===Sm||a===Mm||a===bm||a===Em||a===Tm||a===Am)if(l=t.get("WEBGL_compressed_texture_astc"),l!==null){if(a===dm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===pm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===mm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===gm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===vm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===_m)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===xm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===ym)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Sm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Mm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===bm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Em)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Tm)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Am)return u===je?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===wm||a===Rm||a===Cm)if(l=t.get("EXT_texture_compression_bptc"),l!==null){if(a===wm)return u===je?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Rm)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Cm)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Nm||a===Dm||a===Af||a===Lm)if(l=t.get("EXT_texture_compression_rgtc"),l!==null){if(a===Nm)return l.COMPRESSED_RED_RGTC1_EXT;if(a===Dm)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Af)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Lm)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Ho?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:n}}const $w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tR=`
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

}`;class eR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new by(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new Rn({vertexShader:$w,fragmentShader:tR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new oe(new na(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nR extends Tr{constructor(t,n){super();const a=this;let o=null,l=1,u=null,f="local-floor",d=1,p=null,g=null,v=null,_=null,x=null,E=null;const T=typeof XRWebGLBinding<"u",S=new eR,y={},A=n.getContextAttributes();let U=null,N=null;const P=[],O=[],b=new Gt;let R=null,F=null;const G=new Gi;G.viewport=new _n;const K=new Gi;K.viewport=new _n;const j=[G,K],it=new hE;let k=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=P[B];return $===void 0&&($=new dp,P[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=P[B];return $===void 0&&($=new dp,P[B]=$),$.getGripSpace()},this.getHand=function(B){let $=P[B];return $===void 0&&($=new dp,P[B]=$),$.getHandSpace()};function z(B){const $=O.indexOf(B.inputSource);if($===-1)return;const dt=P[$];dt!==void 0&&(dt.update(B.inputSource,B.frame,p||u),dt.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){o.removeEventListener("select",z),o.removeEventListener("selectstart",z),o.removeEventListener("selectend",z),o.removeEventListener("squeeze",z),o.removeEventListener("squeezestart",z),o.removeEventListener("squeezeend",z),o.removeEventListener("end",H),o.removeEventListener("inputsourceschange",ot);for(let B=0;B<P.length;B++){const $=O[B];$!==null&&(O[B]=null,P[B].disconnect($))}k=null,at=null,S.reset();for(const B in y)delete y[B];if(t.setRenderTarget(U),x=null,_=null,v=null,o=null,N=null,Y.stop(),a.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),F!==null){const B=F.camera;B.fov=F.fov,B.zoom=F.zoom,B.updateProjectionMatrix(),F=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){l=B,a.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){f=B,a.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(B){p=B},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return v===null&&T&&(v=new XRWebGLBinding(o,n)),v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(B){if(o=B,o!==null){if(U=t.getRenderTarget(),o.addEventListener("select",z),o.addEventListener("selectstart",z),o.addEventListener("selectend",z),o.addEventListener("squeeze",z),o.addEventListener("squeezestart",z),o.addEventListener("squeezeend",z),o.addEventListener("end",H),o.addEventListener("inputsourceschange",ot),A.xrCompatible!==!0&&await n.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Mt=null,St=null;A.depth&&(St=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,dt=A.stencil?Ys:Ks,Mt=A.stencil?Ho:Ra);const wt={colorFormat:n.RGBA8,depthFormat:St,scaleFactor:l};v=this.getBinding(),_=v.createProjectionLayer(wt),o.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),N=new xi(_.textureWidth,_.textureHeight,{format:wa,type:Hi,depthTexture:new Vo(_.textureWidth,_.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const dt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,n,dt),o.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),N=new xi(x.framebufferWidth,x.framebufferHeight,{format:wa,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(d),p=null,u=await o.requestReferenceSpace(f),Y.setContext(o),Y.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ot(B){for(let $=0;$<B.removed.length;$++){const dt=B.removed[$],Mt=O.indexOf(dt);Mt>=0&&(O[Mt]=null,P[Mt].disconnect(dt))}for(let $=0;$<B.added.length;$++){const dt=B.added[$];let Mt=O.indexOf(dt);if(Mt===-1){for(let wt=0;wt<P.length;wt++)if(wt>=O.length){O.push(dt),Mt=wt;break}else if(O[wt]===null){O[wt]=dt,Mt=wt;break}if(Mt===-1)break}const St=P[Mt];St&&St.connect(dt)}}function et(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(o===null)return;let $=B.near,dt=B.far;S.texture!==null&&(S.depthNear>0&&($=S.depthNear),S.depthFar>0&&(dt=S.depthFar)),it.near=K.near=G.near=$,it.far=K.far=G.far=dt,(k!==it.near||at!==it.far)&&(o.updateRenderState({depthNear:it.near,depthFar:it.far}),k=it.near,at=it.far),it.layers.mask=B.layers.mask|6,G.layers.mask=it.layers.mask&-5,K.layers.mask=it.layers.mask&-3;const Mt=B.parent,St=it.cameras;et(it,Mt);for(let wt=0;wt<St.length;wt++)et(St[wt],Mt);it.projectionMatrix.copy(G.projectionMatrix),it.projectionMatrixInverse.copy(G.projectionMatrixInverse),F===null&&B.isPerspectiveCamera&&(F={camera:B,fov:B.fov,zoom:B.zoom}),ft(B,it,Mt)};function ft(B,$,dt){dt===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(dt.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Df*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(_===null&&x===null))return d},this.setFoveation=function(B){d=B,_!==null&&(_.fixedFoveation=B),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=B)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(it)},this.getCameraTexture=function(B){return y[B]};let w=null;function X(B,$){if(g=$.getViewerPose(p||u),E=$,g!==null){const dt=g.views;x!==null&&(t.setRenderTargetFramebuffer(N,x.framebuffer),t.setRenderTarget(N));let Mt=!1;dt.length!==it.cameras.length&&(it.cameras.length=0,Mt=!0);for(let Zt=0;Zt<dt.length;Zt++){const _e=dt[Zt];let be=null;if(x!==null)be=x.getViewport(_e);else{const Be=v.getViewSubImage(_,_e);be=Be.viewport,Zt===0&&(t.setRenderTargetTextures(N,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(N))}let se=j[Zt];se===void 0&&(se=new Gi,se.layers.enable(Zt),se.viewport=new _n,j[Zt]=se),se.matrix.fromArray(_e.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(_e.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(be.x,be.y,be.width,be.height),Zt===0&&(it.matrix.copy(se.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),Mt===!0&&it.cameras.push(se)}const St=o.enabledFeatures;if(St&&St.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){v=a.getBinding();const Zt=v.getDepthInformation(dt[0]);Zt&&Zt.isValid&&Zt.texture&&S.init(Zt,o.renderState)}if(St&&St.includes("camera-access")&&T){t.state.unbindTexture(),v=a.getBinding();for(let Zt=0;Zt<dt.length;Zt++){const _e=dt[Zt].camera;if(_e){let be=y[_e];be||(be=new by,y[_e]=be);const se=v.getCameraImage(_e);be.sourceTexture=se}}}}for(let dt=0;dt<P.length;dt++){const Mt=O[dt],St=P[dt];Mt!==null&&St!==void 0&&St.update(Mt,$,p||u)}w&&w(B,$),$.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:$}),E=null}const Y=new Ny;Y.setAnimationLoop(X),this.setAnimationLoop=function(B){w=B},this.dispose=function(){}}}const iR=new Ke,Gy=new pe;Gy.set(-1,0,0,0,1,0,0,0,1);function aR(s,t){function n(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function a(S,y){y.color.getRGB(S.fogColor.value,Ay(s)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,A,U,N){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(S,y):y.isMeshLambertMaterial?(l(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(S,y),v(S,y)):y.isMeshPhongMaterial?(l(S,y),g(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(S,y),_(S,y),y.isMeshPhysicalMaterial&&x(S,y,N)):y.isMeshMatcapMaterial?(l(S,y),E(S,y)):y.isMeshDepthMaterial?l(S,y):y.isMeshDistanceMaterial?(l(S,y),T(S,y)):y.isMeshNormalMaterial?l(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&f(S,y)):y.isPointsMaterial?d(S,y,A,U):y.isSpriteMaterial?p(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,n(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===vi&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,n(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===vi&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,n(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,n(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,n(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const A=t.get(y),U=A.envMap,N=A.envMapRotation;U&&(S.envMap.value=U,S.envMapRotation.value.setFromMatrix4(iR.makeRotationFromEuler(N)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(Gy),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,n(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,n(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform))}function f(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function d(S,y,A,U){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*A,S.scale.value=U*.5,y.map&&(S.map.value=y.map,n(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function v(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,n(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,n(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,A){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,n(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,n(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,n(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,n(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,n(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,n(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===vi&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,n(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,n(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,n(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,n(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,n(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,n(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,n(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function T(S,y){const A=t.get(y).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function sR(s,t,n,a){let o={},l={};function u(A,U){const N=U.program;a.uniformBlockBinding(A,N,o[A.id])}function f(A,U){let N=o[A.id];N===void 0&&(E(A),N=d(A),o[A.id]=N,A.addEventListener("dispose",S));const P=U.program;a.updateUBOMapping(A,P);const O=t.render.frame;l[A.id]!==O&&(p(A),l[A.id]=O)}function d(A){const U=s.createBuffer(),N=A.__size,P=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,N,P),s.bindBuffer(s.UNIFORM_BUFFER,null),U}function p(A){const U=o[A.id],N=A.uniforms,P=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let O=0,b=N.length;O<b;O++){const R=N[O];if(Array.isArray(R))for(let F=0,G=R.length;F<G;F++)g(R[F],O,F,P);else g(R,O,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(A,U,N,P){if(_(A,U,N,P)===!0){const O=A.__offset,b=A.value;if(Array.isArray(b)){let R=0;for(let F=0;F<b.length;F++){const G=b[F],K=T(G,!0);v(G,A.__data,R),R+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else v(b,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,O,A.__data)}}function v(A,U,N){typeof A=="number"||typeof A=="boolean"?U[N]=A:A.isMatrix3?(U[N]=A.elements[0],U[N+1]=A.elements[1],U[N+2]=A.elements[2],U[N+3]=0,U[N+4]=A.elements[3],U[N+5]=A.elements[4],U[N+6]=A.elements[5],U[N+7]=0,U[N+8]=A.elements[6],U[N+9]=A.elements[7],U[N+10]=A.elements[8],U[N+11]=0):ArrayBuffer.isView(A)?U.set(A.subarray(0,U.length-N),N):A.toArray(U,N)}function _(A,U,N,P){const O=A.value,b=U+"_"+N;if(Array.isArray(O)){P[b]===void 0&&(P[b]=[]);const R=P[b];let F=!1;for(let G=0;G<O.length;G++)x(O[G],R,G)===!0&&(F=!0);return F}return x(O,P,b)}function x(A,U,N){if(U[N]===void 0)return typeof A=="number"||typeof A=="boolean"?U[N]=A:ArrayBuffer.isView(A)?U[N]=A.slice():U[N]=A.clone(),!0;{const P=U[N];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return U[N]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(P.equals(A)===!1)return P.copy(A),!0}}return!1}function E(A){const U=A.uniforms;let N=0;const P=16;for(let b=0,R=U.length;b<R;b++){const F=Array.isArray(U[b])?U[b]:[U[b]];for(let G=0,K=F.length;G<K;G++){const j=F[G],it=Array.isArray(j.value)?j.value:[j.value],k=Array.isArray(U[b])||Array.isArray(j.value);let at=N;for(let H=0,ot=it.length;H<ot;H++){const et=it[H],ft=T(et,k),w=N%P,X=w%ft.boundary,Y=w+X;N+=X,Y!==0&&P-Y<ft.storage&&(N+=P-Y),H===0&&(at=N),N+=ft.storage}const z=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new z((N-at)/Float32Array.BYTES_PER_ELEMENT),j.__offset=at}}const O=N%P;return O>0&&(N+=P-O),A.__size=N,A.__cache={},this}function T(A,U){const N={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(N.boundary=4,N.storage=4):A.isVector2?(N.boundary=8,N.storage=8):A.isVector3||A.isColor?(N.boundary=16,N.storage=12):A.isVector4?(N.boundary=16,N.storage=16):A.isMatrix3?(N.boundary=16,N.storage=48):A.isMatrix4?(N.boundary=16,N.storage=64):A.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(N.boundary=16,N.storage=A.byteLength):he("WebGLRenderer: Unsupported uniform value type.",A),U===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function S(A){const U=A.target;U.removeEventListener("dispose",S),s.deleteBuffer(o[U.id]),delete o[U.id],delete l[U.id]}function y(){for(const A in o)s.deleteBuffer(o[A]);o={},l={}}return{bind:u,update:f,dispose:y}}const rR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ta=null;function oR(){return Ta===null&&(Ta=new yy(rR,16,16,Sr,_i),Ta.name="DFG_LUT",Ta.minFilter=Ri,Ta.magFilter=Ri,Ta.wrapS=rs,Ta.wrapT=rs,Ta.generateMipmaps=!1,Ta.needsUpdate=!0),Ta}class lR{constructor(t={}){const{canvas:n=u2(),context:a=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:x=Hi}=t;this.isWebGLRenderer=!0;let E;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=a.getContextAttributes().alpha}else E=u;const T=x,S=new Set([l0,o0,r0]),y=new Set([Hi,Ra,mc,Ho,i0,a0]),A=new Uint32Array(4),U=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[]};let P=null,O=null;const b=[],R=[];let F=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let K=!1,j=null,it=null,k=null,at=null;this._outputColorSpace=kn;let z=0,H=0,ot=null,et=-1,ft=null;const w=new _n,X=new _n;let Y=null;const B=new Kt(0);let $=0,dt=n.width,Mt=n.height,St=1,wt=null,le=null;const Zt=new _n(0,0,dt,Mt),_e=new _n(0,0,dt,Mt);let be=!1;const se=new vc,Be=new f0;let Rt=!1,jt=!1;const ie=new Ke,Ze=new V,ye=new _n,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pn=!1;function gn(){return ot===null?St:1}let Q=a;function qe(D,Z){return n.getContext(D,Z)}let Ve,on,Bt,En,re,fe,I,C,nt,At,gt,Pt,Ft,_t,xt,Ut,W,vt,mt,Lt,Dt,Ot,te;try{const D={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Zm}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",me,!1),n.addEventListener("webglcontextcreationerror",Vt,!1),Q===null){const Z="webgl2";if(Q=qe(Z,D),Q===null)throw qe(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(D){throw n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",me,!1),n.removeEventListener("webglcontextcreationerror",Vt,!1),We("WebGLRenderer: "+D.message),D}function de(){Ve=new fA(Q),Ve.init(),Dt=new jw(Q,Ve),on=new tA(Q,Ve,t,Dt),Bt=new Qw(Q,Ve),on.reversedDepthBuffer&&_&&Bt.buffers.depth.setReversed(!0),it=Q.createFramebuffer(),k=Q.createFramebuffer(),at=Q.createFramebuffer(),En=new pA(Q),re=new Iw,fe=new Jw(Q,Ve,Bt,re,on,Dt,En),I=new uA(G),C=new gE(Q),Ot=new j3(Q,C),nt=new hA(Q,C,En,Ot),At=new gA(Q,nt,C,Ot,En),vt=new mA(Q,on,fe),xt=new eA(re),gt=new Pw(G,I,Ve,on,Ot,xt),Pt=new aR(G,re),Ft=new Bw,_t=new Xw(Ve),W=new J3(G,I,Bt,At,E,d),Ut=new Zw(G,At,on),te=new sR(Q,En,on,Bt),mt=new $3(Q,Ve,En),Lt=new dA(Q,Ve,En),En.programs=gt.programs,G.capabilities=on,G.extensions=Ve,G.properties=re,G.renderLists=Ft,G.shadowMap=Ut,G.state=Bt,G.info=En}T!==Hi&&(F=new _A(T,n.width,n.height,f,o,l));const Nt=new nR(G,Q);this.xr=Nt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const D=Ve.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Ve.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(D){D!==void 0&&(St=D,this.setSize(dt,Mt,!1))},this.getSize=function(D){return D.set(dt,Mt)},this.setSize=function(D,Z,ht=!0){if(Nt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=D,Mt=Z,n.width=Math.floor(D*St),n.height=Math.floor(Z*St),ht===!0&&(n.style.width=D+"px",n.style.height=Z+"px"),F!==null&&F.setSize(n.width,n.height),this.setViewport(0,0,D,Z)},this.getDrawingBufferSize=function(D){return D.set(dt*St,Mt*St).floor()},this.setDrawingBufferSize=function(D,Z,ht){dt=D,Mt=Z,St=ht,n.width=Math.floor(D*ht),n.height=Math.floor(Z*ht),this.setViewport(0,0,D,Z)},this.setEffects=function(D){if(T===Hi){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let Z=0;Z<D.length;Z++)if(D[Z].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(w)},this.getViewport=function(D){return D.copy(Zt)},this.setViewport=function(D,Z,ht,st){D.isVector4?Zt.set(D.x,D.y,D.z,D.w):Zt.set(D,Z,ht,st),Bt.viewport(w.copy(Zt).multiplyScalar(gn()).round())},this.getScissor=function(D){return D.copy(_e)},this.setScissor=function(D,Z,ht,st){D.isVector4?_e.set(D.x,D.y,D.z,D.w):_e.set(D,Z,ht,st),Bt.scissor(X.copy(_e).multiplyScalar(gn()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(D){Bt.setScissorTest(be=D)},this.setOpaqueSort=function(D){wt=D},this.setTransparentSort=function(D){le=D},this.getClearColor=function(D){return D.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(D=!0,Z=!0,ht=!0){let st=0;if(D){let rt=!1;if(ot!==null){const It=ot.texture.format;rt=S.has(It)}if(rt){const It=ot.texture.type,Wt=y.has(It),Ct=W.getClearColor(),Xt=W.getClearAlpha(),$t=Ct.r,ue=Ct.g,Ee=Ct.b;Wt?(A[0]=$t,A[1]=ue,A[2]=Ee,A[3]=Xt,Q.clearBufferuiv(Q.COLOR,0,A)):(U[0]=$t,U[1]=ue,U[2]=Ee,U[3]=Xt,Q.clearBufferiv(Q.COLOR,0,U))}else st|=Q.COLOR_BUFFER_BIT}Z&&(st|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(st|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&Q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),j=D},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",me,!1),n.removeEventListener("webglcontextcreationerror",Vt,!1),W.dispose(),Ft.dispose(),_t.dispose(),fe.dispose(),re.dispose(),I.dispose(),At.dispose(),nt.dispose(),Ot.dispose(),te.dispose(),gt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",ti),Nt.removeEventListener("sessionend",Ca),sa.stop()};function ne(D){D.preventDefault(),Nf("WebGLRenderer: Context Lost."),K=!0}function me(){Nf("WebGLRenderer: Context Restored."),K=!1;const D=En.autoReset,Z=Ut.enabled,ht=Ut.autoUpdate,st=Ut.needsUpdate,rt=Ut.type;de(),En.autoReset=D,Ut.enabled=Z,Ut.autoUpdate=ht,Ut.needsUpdate=st,Ut.type=rt}function Vt(D){We("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Fe(D){const Z=D.target;Z.removeEventListener("dispose",Fe),xn(Z)}function xn(D){aa(D),re.remove(D)}function aa(D){const Z=re.get(D).programs;Z!==void 0&&(Z.forEach(function(ht){gt.releaseProgram(ht)}),D.isShaderMaterial&&gt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Z,ht,st,rt,It){Z===null&&(Z=Re);const Wt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ct=Ec(D,Z,ht,st,rt);Bt.setMaterial(st,Wt);let Xt=ht.index,$t=1;if(st.wireframe===!0){if(Xt=nt.getWireframeAttribute(ht),Xt===void 0)return;$t=2}const ue=ht.drawRange,Ee=ht.attributes.position;let Qt=ue.start*$t,we=(ue.start+ue.count)*$t;It!==null&&(Qt=Math.max(Qt,It.start*$t),we=Math.min(we,(It.start+It.count)*$t)),Xt!==null?(Qt=Math.max(Qt,0),we=Math.min(we,Xt.count)):Ee!=null&&(Qt=Math.max(Qt,0),we=Math.min(we,Ee.count));const Ge=we-Qt;if(Ge<0||Ge===1/0)return;Ot.setup(rt,st,Ct,ht,Xt);let Qe,Je=mt;if(Xt!==null&&(Qe=C.get(Xt),Je=Lt,Je.setIndex(Qe)),rt.isMesh)st.wireframe===!0?(Bt.setLineWidth(st.wireframeLinewidth*gn()),Je.setMode(Q.LINES)):Je.setMode(Q.TRIANGLES);else if(rt.isLine){let Nn=st.linewidth;Nn===void 0&&(Nn=1),Bt.setLineWidth(Nn*gn()),rt.isLineSegments?Je.setMode(Q.LINES):rt.isLineLoop?Je.setMode(Q.LINE_LOOP):Je.setMode(Q.LINE_STRIP)}else rt.isPoints?Je.setMode(Q.POINTS):rt.isSprite&&Je.setMode(Q.TRIANGLES);if(rt.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Je.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const Nn=rt._multiDrawStarts,Yt=rt._multiDrawCounts,Yn=rt._multiDrawCount,ze=Xt?C.get(Xt).bytesPerElement:1,Si=re.get(st).currentProgram.getUniforms();for(let Kn=0;Kn<Yn;Kn++)Si.setValue(Q,"_gl_DrawID",Kn),Je.render(Nn[Kn]/ze,Yt[Kn])}else if(rt.isInstancedMesh)Je.renderInstances(Qt,Ge,rt.count);else if(ht.isInstancedBufferGeometry){const Nn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Yt=Math.min(ht.instanceCount,Nn);Je.renderInstances(Qt,Ge,Yt)}else Je.render(Qt,Ge)};function Zo(D,Z,ht,st){j!==null&&D.isNodeMaterial&&j.setObject(st,D),Rt===!0&&xt.setState(D,ht,!1),D.transparent===!0&&D.side===Xn&&D.forceSinglePass===!1?(D.side=vi,D.needsUpdate=!0,Xi(D,Z,st),D.side=yr,D.needsUpdate=!0,Xi(D,Z,st),D.side=Xn):Xi(D,Z,st)}this.compile=function(D,Z,ht=null){ht===null&&(ht=D),j!==null&&j.renderStart(D,Z,ht),O=_t.get(ht),O.init(Z),R.push(O),ht.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(O.pushLight(rt),rt.castShadow&&O.pushShadow(rt))}),D!==ht&&D.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(O.pushLight(rt),rt.castShadow&&O.pushShadow(rt))}),O.setupLights(),j!==null&&j.updateLights(O.state.lightsArray),jt=this.localClippingEnabled,Rt=xt.init(this.clippingPlanes,jt),Rt===!0&&xt.setGlobalState(this.clippingPlanes,Z),j!==null&&Ut.render(O.state.shadowsArray,ht,Z);const st=new Set;return D.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const It=rt.material;if(It)if(Array.isArray(It))for(let Wt=0;Wt<It.length;Wt++){const Ct=It[Wt];Zo(Ct,ht,Z,rt),st.add(Ct)}else Zo(It,ht,Z,rt),st.add(It)}),O=R.pop(),j!==null&&j.renderEnd(),st},this.compileAsync=function(D,Z,ht=null){const st=this.compile(D,Z,ht);return new Promise(rt=>{function It(){if(st.forEach(function(Wt){const Xt=re.get(Wt).currentProgram;(Xt===void 0||Xt.isReady())&&st.delete(Wt)}),st.size===0){rt(D);return}setTimeout(It,10)}Ve.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ki=null;function Bn(D){ki&&ki(D)}function ti(){sa.stop()}function Ca(){sa.start()}const sa=new Ny;sa.setAnimationLoop(Bn),typeof self<"u"&&sa.setContext(self),this.setAnimationLoop=function(D){ki=D,Nt.setAnimationLoop(D),D===null?sa.stop():sa.start()},Nt.addEventListener("sessionstart",ti),Nt.addEventListener("sessionend",Ca),this.render=function(D,Z){if(Z!==void 0&&Z.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;j!==null&&j.renderStart(D,Z);const ht=Nt.enabled===!0&&Nt.isPresenting===!0,st=F!==null&&(ot===null||ht)&&F.begin(G,ot);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(Z),Z=Nt.getCamera()),D.isScene===!0&&D.onBeforeRender(G,D,Z,ot),O=_t.get(D,R.length),O.init(Z),O.state.textureUnits=fe.getTextureUnits(),R.push(O),ie.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Be.setFromArrayCamera(Z):se.setFromProjectionMatrix(ie,_a,Z.reversedDepth),jt=this.localClippingEnabled,Rt=xt.init(this.clippingPlanes,jt),P=Ft.get(D,b.length),P.init(),b.push(P),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){const Wt=G.xr.getDepthSensingMesh();Wt!==null&&Qo(Wt,Z,-1/0,G.sortObjects)}Qo(D,Z,0,G.sortObjects),P.finish(),j!==null&&j.updateLights(O.state.lightsArray),G.sortObjects===!0&&P.sort(wt,le),pn=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,pn&&W.addToRenderList(P,D),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&xt.beginShadows();const rt=O.state.shadowsArray;if(Ut.render(rt,D,Z),Rt===!0&&xt.endShadows(),(st&&F.hasRenderPass())===!1){const Wt=P.opaque,Ct=P.transmissive;if(O.setupLights(),Z.isArrayCamera){const Xt=Z.cameras;if(Ct.length>0)for(let $t=0,ue=Xt.length;$t<ue;$t++){const Ee=Xt[$t];Jo(Wt,Ct,D,Ee)}pn&&W.render(D);for(let $t=0,ue=Xt.length;$t<ue;$t++){const Ee=Xt[$t];bc(P,D,Ee,Ee.viewport)}}else Ct.length>0&&Jo(Wt,Ct,D,Z),pn&&W.render(D),bc(P,D,Z)}ot!==null&&H===0&&(fe.updateMultisampleRenderTarget(ot),fe.updateRenderTargetMipmap(ot)),st&&F.end(G),D.isScene===!0&&D.onAfterRender(G,D,Z),Ot.resetDefaultState(),et=-1,ft=null,R.pop(),R.length>0?(O=R[R.length-1],fe.setTextureUnits(O.state.textureUnits),Rt===!0&&xt.setGlobalState(G.clippingPlanes,O.state.camera)):O=null,b.pop(),b.length>0?P=b[b.length-1]:P=null,j!==null&&j.renderEnd()};function Qo(D,Z,ht,st){if(D.visible===!1)return;if(D.layers.test(Z.layers)){if(D.isGroup)ht=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Z);else if(D.isLight)O.pushLight(D),D.castShadow&&O.pushShadow(D);else if(D.isSprite){const Wt=Z.isArrayCamera?Be:se;if(!D.frustumCulled||D.intersectsFrustum(Wt)){st&&ye.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ie);const Ct=At.update(D),Xt=D.material;Xt.visible&&P.push(D,Ct,Xt,ht,ye.z,null,Z)}}else if(D.isMesh||D.isLine||D.isPoints){const Wt=Z.isArrayCamera?Be:se;if(!D.frustumCulled||D.intersectsFrustum(Wt)){const Ct=At.update(D),Xt=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ye.copy(D.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ye.copy(Ct.boundingSphere.center)),ye.applyMatrix4(D.matrixWorld).applyMatrix4(ie)),Array.isArray(Xt)){const $t=Ct.groups;for(let ue=0,Ee=$t.length;ue<Ee;ue++){const Qt=$t[ue],we=Xt[Qt.materialIndex];we&&we.visible&&P.push(D,Ct,we,ht,ye.z,Qt,Z)}}else Xt.visible&&P.push(D,Ct,Xt,ht,ye.z,null,Z)}}}const It=D.children;for(let Wt=0,Ct=It.length;Wt<Ct;Wt++)Qo(It[Wt],Z,ht,st)}function bc(D,Z,ht,st){const{opaque:rt,transmissive:It,transparent:Wt}=D;O.setupLightsView(ht),Rt===!0&&xt.setGlobalState(G.clippingPlanes,ht),st&&Bt.viewport(w.copy(st)),rt.length>0&&xa(rt,Z,ht),It.length>0&&xa(It,Z,ht),Wt.length>0&&xa(Wt,Z,ht),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Jo(D,Z,ht,st){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[st.id]===void 0){const Qt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[st.id]=new xi(1,1,{generateMipmaps:!0,type:Qt?_i:Hi,minFilter:qs,samples:Math.max(4,on.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}const It=O.state.transmissionRenderTarget[st.id],Wt=st.viewport||w;It.setSize(Wt.z*G.transmissionResolutionScale,Wt.w*G.transmissionResolutionScale);const Ct=G.getRenderTarget(),Xt=G.getActiveCubeFace(),$t=G.getActiveMipmapLevel();G.setRenderTarget(It),G.getClearColor(B),$=G.getClearAlpha(),$<1&&G.setClearColor(16777215,.5),G.clear(),pn&&W.render(ht);const ue=G.toneMapping;G.toneMapping=ls;const Ee=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),O.setupLightsView(st),Rt===!0&&xt.setGlobalState(G.clippingPlanes,st),xa(D,ht,st),fe.updateMultisampleRenderTarget(It),fe.updateRenderTargetMipmap(It),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let we=0,Ge=Z.length;we<Ge;we++){const Qe=Z[we],{object:Je,geometry:Nn,material:Yt,group:Yn}=Qe;if(Yt.side===Xn&&Je.layers.test(st.layers)){const ze=Yt.side;Yt.side=vi,Yt.needsUpdate=!0,Cr(Je,ht,st,Nn,Yt,Yn),Yt.side=ze,Yt.needsUpdate=!0,Qt=!0}}Qt===!0&&(fe.updateMultisampleRenderTarget(It),fe.updateRenderTargetMipmap(It))}G.setRenderTarget(Ct,Xt,$t),G.setClearColor(B,$),Ee!==void 0&&(st.viewport=Ee),G.toneMapping=ue}function xa(D,Z,ht){const st=Z.isScene===!0?Z.overrideMaterial:null;for(let rt=0,It=D.length;rt<It;rt++){const Wt=D[rt],{object:Ct,geometry:Xt,group:$t}=Wt;let ue=Wt.material;ue.allowOverride===!0&&st!==null&&(ue=st),Ct.layers.test(ht.layers)&&Cr(Ct,Z,ht,Xt,ue,$t)}}function Cr(D,Z,ht,st,rt,It){j!==null&&rt.isNodeMaterial&&j.setObject(D,rt),D.onBeforeRender(G,Z,ht,st,rt,It),D.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),rt.onBeforeRender(G,Z,ht,st,D,It),rt.transparent===!0&&rt.side===Xn&&rt.forceSinglePass===!1?(rt.side=vi,rt.needsUpdate=!0,G.renderBufferDirect(ht,Z,st,rt,D,It),rt.side=yr,rt.needsUpdate=!0,G.renderBufferDirect(ht,Z,st,rt,D,It),rt.side=Xn):G.renderBufferDirect(ht,Z,st,rt,D,It),D.onAfterRender(G,Z,ht,st,rt,It)}function Na(D){let Z=0;for(const ht of D)ht.texture!==null&&Z++;return Z}function Xi(D,Z,ht){Z.isScene!==!0&&(Z=Re);const st=re.get(D),rt=O.state.lights,It=O.state.shadowsArray,Wt=rt.state.version,Ct=gt.getParameters(D,rt.state,It,Z,ht,O.state.lightProbeGridArray),Xt=gt.getProgramCacheKey(Ct);let $t=st.programs;st.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?Z.environment:null,st.fog=Z.fog;const ue=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;st.envMap=I.get(D.envMap||st.environment,ue),st.envMapRotation=st.environment!==null&&D.envMap===null?Z.environmentRotation:D.envMapRotation,$t===void 0&&(D.addEventListener("dispose",Fe),$t=new Map,st.programs=$t,st.programVariants=new Map);let Ee=$t.get(Xt);if(Ee!==void 0){if(st.currentProgram===Ee&&st.lightsStateVersion===Wt)return Tn(D,Ct),Ee}else Ct.uniforms=gt.getUniforms(D),j!==null&&D.isNodeMaterial&&j.build(D,ht,Ct),D.onBeforeCompile(Ct,G),Ee=gt.acquireProgram(Ct,Xt),$t.set(Xt,Ee),st.uniforms=Ct.uniforms;const Qt=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Qt.clippingPlanes=xt.uniform),Tn(D,Ct),st.needsLights=La(D),st.lightsStateVersion=Wt,st.needsLights&&(Qt.ambientLightColor.value=rt.state.ambient,Qt.lightProbe.value=rt.state.probe,Qt.sunLights.value=rt.state.sun,Qt.sunLightShadows.value=rt.state.sunShadow,Qt.directionalLights.value=rt.state.directional,Qt.directionalLightShadows.value=rt.state.directionalShadow,Qt.spotLights.value=rt.state.spot,Qt.spotLightShadows.value=rt.state.spotShadow,Qt.rectAreaLights.value=rt.state.rectArea,Qt.ltc_1.value=rt.state.rectAreaLTC1,Qt.ltc_2.value=rt.state.rectAreaLTC2,Qt.pointLights.value=rt.state.point,Qt.pointLightShadows.value=rt.state.pointShadow,Qt.hemisphereLights.value=rt.state.hemi,Qt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Qt.sunShadowCascade.value=rt.state.sunShadowCascade,Qt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Qt.spotLightMatrix.value=rt.state.spotLightMatrix,Qt.spotLightMap.value=rt.state.spotLightMap,Qt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=Na(O.state.lightProbeGridArray),st.currentProgram=Ee,st.uniformsList=null,Ee}function Zs(D,Z,ht,st,rt){const It=re.get(D),Wt=It.currentProgram.id+","+st+","+rt;let Ct=It.programVariants.get(Wt);return Ct===void 0?(Ct=Xi(D,Z,ht),It.programVariants.set(Wt,Ct)):(It.currentProgram=Ct,It.uniformsList=null,It.outputColorSpace=st,It.toneMapping=rt),Ct}function Da(D){if(D.uniformsList===null){const Z=D.currentProgram.getUniforms();D.uniformsList=_f.seqWithValue(Z.seq,D.uniforms)}return D.uniformsList}function Tn(D,Z){const ht=re.get(D);ht.outputColorSpace=Z.outputColorSpace,ht.batching=Z.batching,ht.batchingColor=Z.batchingColor,ht.instancing=Z.instancing,ht.instancingColor=Z.instancingColor,ht.instancingMorph=Z.instancingMorph,ht.skinning=Z.skinning,ht.morphTargets=Z.morphTargets,ht.morphNormals=Z.morphNormals,ht.morphColors=Z.morphColors,ht.morphTargetsCount=Z.morphTargetsCount,ht.numClippingPlanes=Z.numClippingPlanes,ht.numIntersection=Z.numClipIntersection,ht.vertexAlphas=Z.vertexAlphas,ht.vertexTangents=Z.vertexTangents,ht.toneMapping=Z.toneMapping}function Ec(D,Z,ht,st,rt){Z.isScene!==!0&&(Z=Re),fe.resetTextureUnits();const It=Z.fog,Wt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Z.environment:null,Ct=ot===null?G.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ue.workingColorSpace,Xt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,$t=I.get(st.envMap||Wt,Xt),ue=st.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Ee=!!ht.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Qt=!!ht.morphAttributes.position,we=!!ht.morphAttributes.normal,Ge=!!ht.morphAttributes.color;let Qe=ls;st.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Qe=G.toneMapping);const Je=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Nn=Je!==void 0?Je.length:0,Yt=re.get(st),Yn=O.state.lights;if(Rt===!0&&(jt===!0||D!==ft)){const He=D===ft&&st.id===et;xt.setState(st,D,He)}let ze=!1,Si=!1;st.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==Yn.state.version||rt.isBatchedMesh&&Yt.batching===!1||!rt.isBatchedMesh&&Yt.batching===!0||rt.isBatchedMesh&&Yt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Yt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Yt.instancing===!1||!rt.isInstancedMesh&&Yt.instancing===!0||rt.isSkinnedMesh&&Yt.skinning===!1||!rt.isSkinnedMesh&&Yt.skinning===!0||rt.isInstancedMesh&&Yt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Yt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Yt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Yt.instancingMorph===!1&&rt.morphTexture!==null||Yt.envMap!==$t||st.fog===!0&&Yt.fog!==It||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==xt.numPlanes||Yt.numIntersection!==xt.numIntersection)||Yt.vertexAlphas!==ue||Yt.vertexTangents!==Ee||Yt.morphTargets!==Qt||Yt.morphNormals!==we||Yt.morphColors!==Ge||Yt.morphTargetsCount!==Nn||Yt.numLightProbeGrids!==Na(O.state.lightProbeGridArray)?ze=!0:(Yt.outputColorSpace!==Ct||Yt.toneMapping!==Qe)&&(Si=!0):(ze=!0,Yt.__version=st.version);let Kn=Yt.currentProgram;(ze===!0||Si===!0)&&(Kn=Si===!0?Zs(st,Z,rt,Ct,Qe):Xi(st,Z,rt),j&&st.isNodeMaterial&&j.onUpdateProgram(st,Kn,Yt));let Qs=!1,ra=!1,oa=!1;const Oe=Kn.getUniforms(),Fn=Yt.uniforms;if(Bt.useProgram(Kn.program)&&(Qs=!0,ra=!0,oa=!0),st.id!==et&&(et=st.id,ra=!0),Qs||ft!==D){Bt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Oe.setValue(Q,"projectionMatrix",D.projectionMatrix),Oe.setValue(Q,"viewMatrix",D.matrixWorldInverse);const yn=Oe.map.cameraPosition;yn!==void 0&&yn.setValue(Q,Ze.setFromMatrixPosition(D.matrixWorld)),on.logarithmicDepthBuffer&&Oe.setValue(Q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Oe.setValue(Q,"isOrthographic",D.isOrthographicCamera===!0),ft!==D&&(ft=D,ra=!0,oa=!0)}if(Yt.needsLights&&(Yn.state.sunShadowMap.length>0&&Oe.setValue(Q,"sunShadowMap",Yn.state.sunShadowMap,fe),Yn.state.directionalShadowMap.length>0&&Oe.setValue(Q,"directionalShadowMap",Yn.state.directionalShadowMap,fe),Yn.state.spotShadowMap.length>0&&Oe.setValue(Q,"spotShadowMap",Yn.state.spotShadowMap,fe),Yn.state.pointShadowMap.length>0&&Oe.setValue(Q,"pointShadowMap",Yn.state.pointShadowMap,fe)),rt.isSkinnedMesh){Oe.setOptional(Q,rt,"bindMatrix"),Oe.setOptional(Q,rt,"bindMatrixInverse");const He=rt.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Oe.setValue(Q,"boneTexture",He.boneTexture,fe))}rt.isBatchedMesh&&(Oe.setOptional(Q,rt,"batchingTexture"),Oe.setValue(Q,"batchingTexture",rt._matricesTexture,fe),Oe.setOptional(Q,rt,"batchingIdTexture"),Oe.setValue(Q,"batchingIdTexture",rt._indirectTexture,fe),Oe.setOptional(Q,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Oe.setValue(Q,"batchingColorTexture",rt._colorsTexture,fe));const li=ht.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&vt.update(rt,ht,Kn),(ra||Yt.receiveShadow!==rt.receiveShadow)&&(Yt.receiveShadow=rt.receiveShadow,Oe.setValue(Q,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Z.environment!==null&&(Fn.envMapIntensity.value=Z.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=oR()),ra){if(Oe.setValue(Q,"toneMappingExposure",G.toneMappingExposure),Yt.needsLights&&Tc(Fn,oa),It&&st.fog===!0&&Pt.refreshFogUniforms(Fn,It),Pt.refreshMaterialUniforms(Fn,st,St,Mt,O.state.transmissionRenderTarget[D.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){const He=N;let yn=0;for(const Ci of O.state.lightProbeGridArray)Ci.texture!==null&&(He.textures[yn]=Ci.texture,He.min[yn]=Ci.boundingBox.min,He.max[yn]=Ci.boundingBox.max,He.resolution[yn]=Ci.resolution,yn++);for(const Ci in He)He[Ci].length=yn;Fn.probesSH.value=He.textures,Fn.probesMin.value=He.min,Fn.probesMax.value=He.max,Fn.probesResolution.value=He.resolution}_f.upload(Q,Da(Yt),Fn,fe)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(_f.upload(Q,Da(Yt),Fn,fe),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Oe.setValue(Q,"center",rt.center),Oe.setValue(Q,"modelViewMatrix",rt.modelViewMatrix),Oe.setValue(Q,"normalMatrix",rt.normalMatrix),Oe.setValue(Q,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){const He=st.uniformsGroups;for(let yn=0,Ci=He.length;yn<Ci;yn++){const Oa=He[yn];te.update(Oa,Kn),te.bind(Oa,Kn)}}return Kn}function Tc(D,Z){D.ambientLightColor.needsUpdate=Z,D.lightProbe.needsUpdate=Z,D.sunLights.needsUpdate=Z,D.sunLightShadows.needsUpdate=Z,D.directionalLights.needsUpdate=Z,D.directionalLightShadows.needsUpdate=Z,D.pointLights.needsUpdate=Z,D.pointLightShadows.needsUpdate=Z,D.spotLights.needsUpdate=Z,D.spotLightShadows.needsUpdate=Z,D.rectAreaLights.needsUpdate=Z,D.hemisphereLights.needsUpdate=Z}function La(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(D,Z,ht){const st=re.get(D);st.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),re.get(D.texture).__webglTexture=Z,re.get(D.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ht,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Z){const ht=re.get(D);ht.__webglFramebuffer=Z,ht.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(D,Z=0,ht=0){ot=D,z=Z,H=ht;let st=null,rt=!1,It=!1;if(D){const Ct=re.get(D);if(Ct.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(Q.FRAMEBUFFER,Ct.__webglFramebuffer),w.copy(D.viewport),X.copy(D.scissor),Y=D.scissorTest,Bt.viewport(w),Bt.scissor(X),Bt.setScissorTest(Y),et=-1;return}else if(Ct.__webglFramebuffer===void 0)fe.setupRenderTarget(D);else if(Ct.__hasExternalTextures)fe.rebindTextures(D,re.get(D.texture).__webglTexture,re.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ue=D.depthTexture;if(Ct.__boundDepthTexture!==ue){if(ue!==null&&re.has(ue)&&(D.width!==ue.image.width||D.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(D)}}const Xt=D.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const $t=re.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray($t[Z])?st=$t[Z][ht]:st=$t[Z],rt=!0):D.samples>0&&fe.useMultisampledRTT(D)===!1?st=re.get(D).__webglMultisampledFramebuffer:Array.isArray($t)?st=$t[ht]:st=$t,w.copy(D.viewport),X.copy(D.scissor),Y=D.scissorTest}else w.copy(Zt).multiplyScalar(St).floor(),X.copy(_e).multiplyScalar(St).floor(),Y=be;if(ht!==0&&(st=it),Bt.bindFramebuffer(Q.FRAMEBUFFER,st)&&Bt.drawBuffers(D,st),Bt.viewport(w),Bt.scissor(X),Bt.setScissorTest(Y),rt){const Ct=re.get(D.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ct.__webglTexture,ht)}else if(It){const Ct=Z;for(let Xt=0;Xt<D.textures.length;Xt++){const $t=re.get(D.textures[Xt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Xt,$t.__webglTexture,ht,Ct)}}else if(D!==null&&ht!==0){const Ct=re.get(D.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ct.__webglTexture,ht)}et=-1};function Ua(D){const Z=re.get(D);return(Z.__readFormat!==D.format||Z.__readType!==D.type)&&(Z.__readFormat=D.format,Z.__readType=D.type,Z.__formatReadable=on.textureFormatReadable(D.format),Z.__typeReadable=on.textureTypeReadable(D.type)),Z}this.readRenderTargetPixels=function(D,Z,ht,st,rt,It,Wt,Ct=0){if(!(D&&D.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Xt=Xt[Wt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){Bt.bindFramebuffer(Q.FRAMEBUFFER,Xt);try{const $t=D.textures[Ct],ue=$t.format,Ee=$t.type;D.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ct);const Qt=Ua($t);if(Qt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=D.width-st&&ht>=0&&ht<=D.height-rt&&Q.readPixels(Z,ht,st,rt,Dt.convert(ue),Dt.convert(Ee),It)}finally{const $t=ot!==null?re.get(ot).__webglFramebuffer:null;Bt.bindFramebuffer(Q.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(D,Z,ht,st,rt,It,Wt,Ct=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Xt=Xt[Wt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(Z>=0&&Z<=D.width-st&&ht>=0&&ht<=D.height-rt){Bt.bindFramebuffer(Q.FRAMEBUFFER,Xt);const $t=D.textures[Ct],ue=$t.format,Ee=$t.type;D.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ct);const Qt=Ua($t);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,we),Q.bufferData(Q.PIXEL_PACK_BUFFER,It.byteLength,Q.STREAM_READ),Q.readPixels(Z,ht,st,rt,Dt.convert(ue),Dt.convert(Ee),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Ge=ot!==null?re.get(ot).__webglFramebuffer:null;Bt.bindFramebuffer(Q.FRAMEBUFFER,Ge);const Qe=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await f2(Q,Qe,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,we),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,It),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(we),Q.deleteSync(Qe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Z=null,ht=0){const st=Math.pow(2,-ht),rt=Math.floor(D.image.width*st),It=Math.floor(D.image.height*st),Wt=Z!==null?Z.x:0,Ct=Z!==null?Z.y:0;fe.setTexture2D(D,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ht,0,0,Wt,Ct,rt,It),Bt.unbindTexture()},this.copyTextureToTexture=function(D,Z,ht=null,st=null,rt=0,It=0){let Wt,Ct,Xt,$t,ue,Ee,Qt,we,Ge;const Qe=D.isCompressedTexture?D.mipmaps[It]:D.image;if(ht!==null)Wt=ht.max.x-ht.min.x,Ct=ht.max.y-ht.min.y,Xt=ht.isBox3?ht.max.z-ht.min.z:1,$t=ht.min.x,ue=ht.min.y,Ee=ht.isBox3?ht.min.z:0;else{const Oe=Math.pow(2,-rt);Wt=Math.floor(Qe.width*Oe),Ct=Math.floor(Qe.height*Oe),D.isDataArrayTexture?Xt=Qe.depth:D.isData3DTexture?Xt=Math.floor(Qe.depth*Oe):Xt=1,$t=0,ue=0,Ee=0}st!==null?(Qt=st.x,we=st.y,Ge=st.z):(Qt=0,we=0,Ge=0);const Je=Dt.convert(Z.format),Nn=Dt.convert(Z.type);let Yt;Z.isData3DTexture?(fe.setTexture3D(Z,0),Yt=Q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(fe.setTexture2DArray(Z,0),Yt=Q.TEXTURE_2D_ARRAY):(fe.setTexture2D(Z,0),Yt=Q.TEXTURE_2D),Bt.activeTexture(Q.TEXTURE0),Bt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Z.flipY),Bt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Bt.pixelStorei(Q.UNPACK_ALIGNMENT,Z.unpackAlignment);const Yn=Bt.getParameter(Q.UNPACK_ROW_LENGTH),ze=Bt.getParameter(Q.UNPACK_IMAGE_HEIGHT),Si=Bt.getParameter(Q.UNPACK_SKIP_PIXELS),Kn=Bt.getParameter(Q.UNPACK_SKIP_ROWS),Qs=Bt.getParameter(Q.UNPACK_SKIP_IMAGES);Bt.pixelStorei(Q.UNPACK_ROW_LENGTH,Qe.width),Bt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Qe.height),Bt.pixelStorei(Q.UNPACK_SKIP_PIXELS,$t),Bt.pixelStorei(Q.UNPACK_SKIP_ROWS,ue),Bt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ee);const ra=D.isDataArrayTexture||D.isData3DTexture,oa=Z.isDataArrayTexture||Z.isData3DTexture;if(D.isDepthTexture){const Oe=re.get(D),Fn=re.get(Z),li=re.get(Oe.__renderTarget),He=re.get(Fn.__renderTarget);Bt.bindFramebuffer(Q.READ_FRAMEBUFFER,li.__webglFramebuffer),Bt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let yn=0;yn<Xt;yn++)ra&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,re.get(D).__webglTexture,rt,Ee+yn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,re.get(Z).__webglTexture,It,Ge+yn)),Q.blitFramebuffer($t,ue,$t+Wt,ue+Ct,Qt,we,Qt+Wt,we+Ct,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Bt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(rt!==0||D.isRenderTargetTexture||re.has(D)){const Oe=re.get(D),Fn=re.get(Z);Bt.bindFramebuffer(Q.READ_FRAMEBUFFER,k),Bt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,at);for(let li=0;li<Xt;li++)ra?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Oe.__webglTexture,rt,Ee+li):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Oe.__webglTexture,rt),oa?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Fn.__webglTexture,It,Ge+li):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Fn.__webglTexture,It),rt!==0?Q.blitFramebuffer($t,ue,$t+Wt,ue+Ct,Qt,we,Qt+Wt,we+Ct,Q.COLOR_BUFFER_BIT,Q.NEAREST):oa?Q.copyTexSubImage3D(Yt,It,Qt,we,Ge+li,$t,ue,Wt,Ct):Q.copyTexSubImage2D(Yt,It,Qt,we,$t,ue,Wt,Ct);Bt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else oa?D.isDataTexture||D.isData3DTexture?Q.texSubImage3D(Yt,It,Qt,we,Ge,Wt,Ct,Xt,Je,Nn,Qe.data):Z.isCompressedArrayTexture?Q.compressedTexSubImage3D(Yt,It,Qt,we,Ge,Wt,Ct,Xt,Je,Qe.data):Q.texSubImage3D(Yt,It,Qt,we,Ge,Wt,Ct,Xt,Je,Nn,Qe):D.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,It,Qt,we,Wt,Ct,Je,Nn,Qe.data):D.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,It,Qt,we,Qe.width,Qe.height,Je,Qe.data):Q.texSubImage2D(Q.TEXTURE_2D,It,Qt,we,Wt,Ct,Je,Nn,Qe);Bt.pixelStorei(Q.UNPACK_ROW_LENGTH,Yn),Bt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ze),Bt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Si),Bt.pixelStorei(Q.UNPACK_SKIP_ROWS,Kn),Bt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Qs),It===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&Q.generateMipmap(Yt),Bt.unbindTexture()},this.initRenderTarget=function(D){re.get(D).__webglFramebuffer===void 0&&fe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?fe.setTextureCube(D,0):D.isData3DTexture?fe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?fe.setTexture2DArray(D,0):fe.setTexture2D(D,0),Bt.unbindTexture()},this.resetState=function(){z=0,H=0,ot=null,Bt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _a}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ue._getUnpackColorSpace()}}const xf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cR=new _0(-1,1,1,-1,0,1);class uR extends bn{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}}const fR=new uR;class y0{constructor(t){this._mesh=new oe(fR,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Hy extends Yo{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Rn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mr.clone(t.uniforms),this.material=new Rn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new y0(this.material)}render(t,n,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class b1 extends Yo{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,a){const o=t.getContext(),l=t.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let u,f;this.inverse?(u=0,f=1):(u=1,f=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),l.buffers.stencil.setFunc(o.ALWAYS,u,4294967295),l.buffers.stencil.setClear(f),l.buffers.stencil.setLocked(!0),t.setRenderTarget(a),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(o.EQUAL,1,4294967295),l.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),l.buffers.stencil.setLocked(!0)}}class hR extends Yo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dR{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const a=t.getSize(new Gt);this._width=a.width,this._height=a.height,n=new xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_i}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hy(xf),this.copyPass.material.blending=xr,this.timer=new dE}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const n=this.renderer.getRenderTarget();let a=!1;for(let o=0,l=this.passes.length;o<l;o++){const u=this.passes[o];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),u.render(this.renderer,this.writeBuffer,this.readBuffer,t,a),u.needsSwap){if(a){const f=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),d.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}b1!==void 0&&(u instanceof b1?a=!0:u instanceof hR&&(a=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new Gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(a,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class pR extends Yo{constructor(t,n,a=null,o=null,l=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=a,this.clearColor=o,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Kt}render(t,n,a){const o=t.autoClear;t.autoClear=!1;let l,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(l=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),t.autoClear=o}}const mR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xo extends Yo{constructor(t,n=1,a,o){super(),this.strength=n,this.radius=a,this.threshold=o,this.resolution=t!==void 0?new Gt(t.x,t.y):new Gt(256,256),this.clearColor=new Kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(l,u,{type:_i,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const v=new xi(l,u,{type:_i,depthBuffer:!1});v.texture.name="UnrealBloomPass.h"+g,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const _=new xi(l,u,{type:_i,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+g,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),l=Math.round(l/2),u=Math.round(u/2)}const f=mR;this.highPassUniforms=Mr.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rn({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const d=[6,10,14,18,22];l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(d[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Gt(1/l,1/u),l=Math.round(l/2),u=Math.round(u/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mr.clone(xf.uniforms),this.blendMaterial=new Rn({uniforms:this.copyUniforms,vertexShader:xf.vertexShader,fragmentShader:xf.fragmentShader,premultipliedAlpha:!0,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Kt,this._oldClearAlpha=1,this._basic=new pa,this._fsQuad=new y0(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let a=Math.round(t/2),o=Math.round(n/2);this.renderTargetBright.setSize(a,o);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(a,o),this.renderTargetsVertical[l].setSize(a,o),this.separableBlurMaterials[l].uniforms.invSize.value=new Gt(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(t,n,a,o,l){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const u=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),l&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let f=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this._fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[d].uniforms.direction.value=Xo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[d]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=Xo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[d]),t.clear(),this._fsQuad.render(t),f=this.renderTargetsVertical[d];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(a),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=u}_getSeparableBlurMaterial(t){const n=[],a=t/3;for(let u=0;u<t;u++)n.push(.39894*Math.exp(-.5*u*u/(a*a))/a);const o=[],l=[];for(let u=1;u<t;u+=2){const f=n[u],d=u+1<t?n[u+1]:0,p=f+d;o.push((u*f+(u+1)*d)/p),l.push(p)}return new Rn({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new Gt(.5,.5)},direction:{value:new Gt(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:o},gaussianWeights:{value:l}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Rn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Xo.BlurDirectionX=new Gt(1,0);Xo.BlurDirectionY=new Gt(0,1);const cf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gR extends Yo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mr.clone(cf.uniforms),this.material=new wy({name:cf.name,uniforms:this.uniforms,vertexShader:cf.vertexShader,fragmentShader:cf.fragmentShader}),this._fsQuad=new y0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===t0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===e0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$m&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ht=s=>{const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)},Vy=[{t0:12.965,t1:16.117,speed:7},{t0:39.053,t1:42.326,speed:4}];function vR(s){let t=s;for(const n of Vy)t+=(n.speed-1)*Math.max(0,Math.min(s,n.t1)-n.t0);return t}const ky=[{t:.17,amp:.45},{t:2.235,amp:1},{t:10.211,amp:1},{t:23.29,amp:.75},{t:34.778,amp:.9},{t:44.327,amp:.55},{t:46.852,amp:.9}],lc=16,Xy=s=>49.36+s*.085,S0=64,Wy=s=>59.5+s*.026,zo=[52.32,52.72,53.12],qy=[4,7,10],Yy=[{t:51.398,amp:.55},{t:58.62,amp:1.25},{t:62.914,amp:.8},{t:66.763,amp:.6},{t:71.378,amp:1}],M0=[64.417,65.347,66.763],yf={t0:77.195,t1:78.7},In={appear:29.32,meet:30.697,part:31.19,gone:32.55},ma={appear:56.55,sink:58.358,sealed:58.62},ga={appear:69.851,flash:71.378,broken:72.472},Of=62.914,Sf=72.472,Bo={touch:5.12,print:5.5},os={flow:10.211,trunk:10.85},Fo=18.065,jn={push:36.35,back:36.75,lift:36.85,land:37.55},Mf=[-2.56,.465,3.08],zm={bench:[-2.03,.47,2.81],land:[2,.03,4.35]},Ky=["这个错，","不是你的。"],Zy=[[1.829,3.168],[25.984,29.287],[42.326,44]],zp=Math.PI/4.8,Qy=Zy.flatMap(([s,t])=>{const n=[];for(let a=Math.ceil(s/zp);a*zp<t;a++)n.push(+(a*zp).toFixed(3));return n}),_R=Array.from({length:36},(s,t)=>t).sort((s,t)=>Ht(s+50)-Ht(t+50)),Pf=Array.from({length:36},(s,t)=>({spawn:69.42+t*.058+Ht(t)*.04,out:72.52+_R.indexOf(t)*.05,a:Ht(t+7)*Math.PI*2,r:1.5+Ht(t+13)*4.6,y0:.95+Ht(t+21)*.5,speed:.5+Ht(t+31)*.55,ph:Ht(t+41)*6.283})),b0=Array.from({length:14},(s,t)=>({spawn:64.42+t*.2+Ht(t+60)*.08,a:Ht(t+70)*6.283,r:.9+Ht(t+80)*3.4,speed:.55+Ht(t+90)*.4,ph:Ht(t+100)*6.283})),xc=Array.from({length:48},(s,t)=>{const n=Ht(t+110)*Math.PI*2,a=2.4+Ht(t+120)*8.5;return{pop:39.55+t*.045+Ht(t+130)*.05,x:Math.cos(n)*a,z:Math.sin(n)*a*.85+1.5,c:t%3}}),Jy=[{t:23.29,color:"#ffe6c8",amt:.16,decay:2.2},{t:25.984,color:"#c9c8ff",amt:.12,decay:5},{t:31.19,color:"#cde0ff",amt:.1,decay:6.5},{t:32.8,color:"#dfe6ff",amt:.16,decay:6},{t:49.255,color:"#fff1d6",amt:.9,decay:2.4},{t:62.914,color:"#fff4dc",amt:.22,decay:3},{t:71.378,color:"#ffd98f",amt:.24,decay:2.5}],xR=(s,t,n)=>{const a=Math.min(1,Math.max(0,(n-s)/(t-s)));return a*a*(3-2*a)};function If(s,t){const n=Math.hypot(s,t),a=xR(13,42,n);if(a<=0)return 0;const o=Math.sin(s*.075+1.3)*Math.cos(t*.068-.4)*2.6+Math.sin(s*.16+t*.12)*.9+Math.cos(t*.21-s*.05)*.6;return a*(o+2.4)*1.5}function Ko(s,t,n){const a=document.createElement("canvas");a.width=s,a.height=t,n(a.getContext("2d"));const o=new Vf(a);return o.colorSpace=kn,o.anisotropy=4,{tex:o,cv:a}}function Bp(s=.18){return Ko(128,128,t=>{const n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(s,"rgba(255,255,255,0.85)"),n.addColorStop(.45,"rgba(255,255,255,0.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128)}).tex}function E1(){const{tex:s,cv:t}=Ko(256,512,n=>{n.fillStyle="#d9d2cb",n.fillRect(0,0,256,512);for(let a=0;a<150;a++){const o=Ht(a)*256,l=2+Ht(a+9)*7,u=120+Ht(a+3)*360,f=Ht(a+5)*512;n.strokeStyle=`rgba(${90+Ht(a+1)*60},${80+Ht(a+2)*50},${70+Ht(a+4)*40},${.25+Ht(a+6)*.35})`,n.lineWidth=l,n.beginPath(),n.moveTo(o,f);for(let d=1;d<=8;d++)n.lineTo(o+Math.sin(d*1.3+a)*5,f+u*d/8);n.stroke()}});return s.wrapS=s.wrapT=Ef,{tex:s,cv:t}}function yR(){const s=[];let t=.05;for(let l=0;l<32;l++)t+=.018+Ht(l+300)*.02,s.push(t);const n=.965/t;for(let l=0;l<s.length;l++)s[l]*=n;const{tex:a,cv:o}=Ko(1024,1024,l=>{const f=l.createRadialGradient(512,512,0,512,512,512);f.addColorStop(0,"#f1dcb4"),f.addColorStop(.7,"#e2c290"),f.addColorStop(1,"#b98e5e"),l.fillStyle=f,l.fillRect(0,0,1024,1024);for(let d=0;d<90;d++){const p=d/90*512*.96;l.strokeStyle=`rgba(150,105,62,${.06+Ht(d+500)*.08})`,l.lineWidth=1,l.beginPath(),l.arc(512,512,p,0,Math.PI*2),l.stroke()}s.forEach((d,p)=>{l.strokeStyle=`rgba(118,74,40,${.45+Ht(p+400)*.3})`,l.lineWidth=2+Ht(p+410)*4,l.beginPath();for(let g=0;g<=64;g++){const v=g/64*Math.PI*2,_=d*512*(1+Math.sin(v*3+p)*.006+Math.sin(v*7+p*2)*.003),x=512+Math.cos(v)*_,E=512+Math.sin(v)*_;g===0?l.moveTo(x,E):l.lineTo(x,E)}l.stroke()});for(let d=0;d<3;d++){const p=Ht(d+600)*Math.PI*2;l.strokeStyle="rgba(90,55,30,0.55)",l.lineWidth=3,l.beginPath(),l.moveTo(512+Math.cos(p)*30,512+Math.sin(p)*30),l.lineTo(512+Math.cos(p+.05)*512*(.4+Ht(d+610)*.4),512+Math.sin(p+.05)*512*(.4+Ht(d+610)*.4)),l.stroke()}l.fillStyle="rgba(110,70,40,0.8)",l.beginPath(),l.arc(512,512,10,0,Math.PI*2),l.fill(),l.strokeStyle="rgba(80,50,30,0.9)",l.lineWidth=14,l.beginPath(),l.arc(512,512,512*.985,0,Math.PI*2),l.stroke()});return{tex:a,cv:o,radii:s}}function SR(s){return Ko(256,128,t=>{for(let n=0;n<16;n++){const a=40+Ht(s+n)*176,o=50+Ht(s+n+40)*40,l=20+Ht(s+n+80)*34,u=t.createRadialGradient(a,o,0,a,o,l);u.addColorStop(0,"rgba(255,255,255,0.55)"),u.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=u,t.fillRect(0,0,256,128)}})}function MR(){return Ko(128,176,s=>{s.fillStyle="#fbf6ea",s.fillRect(0,0,128,176),s.fillStyle="rgba(80,70,90,0.55)";for(let t=0;t<9;t++)s.fillRect(16,22+t*16,40+Ht(t+700)*64,3);s.strokeStyle="rgba(150,130,110,0.6)",s.strokeRect(5,5,118,166)})}function Jl(s,t,n,a=28,o=12){const l=new d0(s),u=new g0(l,a,1,o,!1),f=u.attributes.position,d=new V,p=new V;for(let g=0;g<=a;g++){const v=g/a;l.getPointAt(v,d);const _=t+(n-t)*Math.pow(v,.75);for(let x=0;x<=o;x++){const E=g*(o+1)+x;p.fromBufferAttribute(f,E).sub(d).multiplyScalar(_).add(d),f.setXYZ(E,p.x,p.y,p.z)}}return u.computeVertexNormals(),u}const bR={uniforms:{tDiffuse:{value:null},uVignette:{value:.5},uWarmth:{value:.3},uFlash:{value:0},uFlashColor:{value:new Kt("#ffffff")},uTime:{value:0},uGrain:{value:.5}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uVignette; uniform float uWarmth; uniform float uFlash;
    uniform vec3 uFlashColor; uniform float uTime; uniform float uGrain; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      c.rgb *= mix(vec3(1.0), vec3(1.06, 1.0, 0.91), uWarmth);
      vec2 d = vUv - 0.5; d.x *= 1.3;
      float v = smoothstep(0.92, 0.18, length(d));
      c.rgb *= mix(1.0, v, uVignette);
      c.rgb += uFlashColor * uFlash;
      float g = hash(vUv * vec2(1733.0, 977.0) + fract(uTime * 7.13)) - 0.5;
      c.rgb += g * uGrain * 0.045 * (0.4 + c.rgb);
      gl_FragColor = c;
    }`},ER=`
attribute vec4 aSeed;
uniform float uTime; uniform vec3 uMin; uniform vec3 uSize; uniform float uFall; uniform float uSway;
uniform float uPSize; uniform float uScale;
varying float vSeed; varying float vAlpha; varying float vRot;
void main(){
  float t = uTime * (0.6 + 0.8 * aSeed.x);
  vec3 q;
  q.x = uMin.x + mod(position.x * uSize.x + sin(t * 0.7 + aSeed.y * 6.283) * uSway, uSize.x);
  q.y = uMin.y + mod(position.y * uSize.y - t * uFall, uSize.y);
  q.z = uMin.z + mod(position.z * uSize.z + cos(t * 0.5 + aSeed.z * 6.283) * uSway * 0.6, uSize.z);
  vec4 mv = modelViewMatrix * vec4(q, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uPSize * (0.6 + 0.8 * aSeed.w) * uScale / max(0.2, -mv.z);
  vSeed = aSeed.y;
  vRot = t * (aSeed.z - 0.5) * 3.0 + aSeed.x * 6.283;
  float yy = (q.y - uMin.y) / uSize.y;
  vAlpha = smoothstep(0.0, 0.06, yy) * (1.0 - smoothstep(0.92, 1.0, yy)) * smoothstep(0.2, 1.2, -mv.z);
}`,TR=`
uniform vec3 uColor; uniform float uOpacity; uniform int uType; uniform float uTime;
varying float vSeed; varying float vAlpha; varying float vRot;
void main(){
  vec2 pc = gl_PointCoord - 0.5;
  float a;
  vec3 col = uColor;
  if (uType == 1) {
    float c = cos(vRot), s = sin(vRot);
    vec2 r = vec2(c * pc.x - s * pc.y, s * pc.x + c * pc.y);
    float d = length(r * vec2(1.0, 2.1));
    a = smoothstep(0.46, 0.34, d);
    col *= 0.85 + 0.3 * vSeed;
  } else if (uType == 2) {
    a = smoothstep(0.07, 0.0, abs(pc.x)) * smoothstep(0.5, 0.1, abs(pc.y));
  } else if (uType == 3) {
    float d = length(pc);
    a = smoothstep(0.5, 0.0, d);
    a *= 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * (1.4 + vSeed * 2.2) + vSeed * 40.0), 3.0);
  } else {
    a = smoothstep(0.5, 0.08, length(pc));
  }
  a *= uOpacity * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}`;class Eo{points;mat;constructor(t,n,a,o){const l=new Float32Array(t*3),u=new Float32Array(t*4);for(let d=0;d<t;d++){l[d*3]=Ht(d+o.seed),l[d*3+1]=Ht(d+o.seed+1e3),l[d*3+2]=Ht(d+o.seed+2e3);for(let p=0;p<4;p++)u[d*4+p]=Ht(d*4+p+o.seed+3e3)}const f=new bn;f.setAttribute("position",new Vn(l,3)),f.setAttribute("aSeed",new Vn(u,4)),this.mat=new Rn({uniforms:{uTime:{value:0},uMin:{value:new V(...n)},uSize:{value:new V(...a)},uFall:{value:o.fall},uSway:{value:o.sway},uPSize:{value:o.psize},uScale:{value:600},uColor:{value:new Kt(o.color)},uOpacity:{value:0},uType:{value:o.type}},vertexShader:ER,fragmentShader:TR,transparent:!0,depthWrite:!1,blending:o.additive?Hn:Oo}),this.points=new vf(f,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=6}set(t,n){this.mat.uniforms.uOpacity.value=t,this.points.visible=t>.004,n&&this.mat.uniforms.uColor.value.set(n)}}const AR=`
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,wR=`
uniform vec3 uColor; uniform float uK; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){
  float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
  float along = smoothstep(0.0, 0.3, vUv.y) * (0.3 + 0.7 * vUv.y);
  gl_FragColor = vec4(uColor * uK * edge * along, 1.0);
}`;function T1(s){return new Rn({uniforms:{uColor:{value:new Kt(s)},uK:{value:0}},vertexShader:AR,fragmentShader:wR,transparent:!0,depthWrite:!1,blending:Hn,side:Xn})}const RR=`
#include <common>
#include <fog_pars_vertex>
varying vec2 vP;
void main(){
  vP = position.xy;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,CR=`
#include <common>
#include <fog_pars_fragment>
uniform vec3 uColor; uniform float uOpacity; uniform float uSweep; uniform float uStart;
varying vec2 vP;
void main(){
  float a = atan(vP.y, vP.x);
  float u = fract((a - uStart) / 6.28318530718 + 2.0);
  if (u > uSweep) discard;
  float head = uSweep < 0.999 ? exp(-pow((uSweep - u) * 16.0, 2.0)) : 0.0;
  gl_FragColor = vec4(uColor * (1.0 + head * 2.2), uOpacity);
  #include <fog_fragment>
}`;class Fp{constructor(t,n,a){this.radii=t,t.forEach((o,l)=>{const u=new Rn({uniforms:Mr.merge([kt.fog,{uColor:{value:new Kt("#ffd9a0")},uOpacity:{value:0},uSweep:{value:1},uStart:{value:Ht(l*7+t.length*3)*Math.PI*2}}]),vertexShader:RR,fragmentShader:CR,transparent:!0,blending:Hn,depthWrite:!1,side:Xn,fog:!0}),f=new oe(new Xf(Math.max(.01,o-n),o,160,1),u);f.rotation.x=-Math.PI/2,f.position.y=a,f.renderOrder=3,this.group.add(f),this.meshes.push(f),this.mats.push(u)})}radii;group=new zn;meshes=[];mats=[];set(t,n,a=1){const o=this.meshes[t];if(!o)return;const l=Math.max(0,n);this.mats[t].uniforms.uOpacity.value=Math.min(1,l),o.visible=l>.004,o.scale.setScalar(a)}sweep(t,n){const a=this.mats[t];a&&(a.uniforms.uSweep.value=Math.max(0,Math.min(1,n)))}color(t){for(const n of this.mats)n.uniforms.uColor.value.copy(t)}}class NR{renderer;scene=new R2;camera;composer;bloom;grade;W;H;skyMat;starMat;moon;clouds=[];fog;hemi;sun;sunDir=new V(0,1,0);groundMat;farCanopyMat;farTrunkMat;tree=new zn;trunkMat;canopyMat;canopyMat2;treeMark=new zn;ribbons=[];bench=new zn;lamp=new zn;lampGlassMat;lampHalo;lampLight;camellias=new zn;puddle;rays=[];rootCurves=[];rootGlows=[];trunkGlows=[];printRing;note;noteMat;noteCv;noteTex;stump=new zn;stumpSideMat;groundRings;stumpRings;denseRings;hourglass=new zn;crystal;grassU={uTime:{value:0},uGrow:{value:0}};grass;grassMat;flowers;petals;leaves;snow;rain;fireflies;dust;bokeh;ripples=[];lanterns;lanternGlow;orbs=[];threadBeads=[];heart;heartLight;halo;pages=[];seats=new zn;seatMat;seatFill;curtainL;curtainR;footlights=[];spot;spotBeam;mode="tree";glow=Bp();procCanvases=[];constructor(t,n,a){this.W=n,this.H=a,this.renderer=new lR({canvas:t,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1),this.renderer.outputColorSpace=kn,this.renderer.toneMapping=Gf,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ic,this.camera=new Gi(40,n/a,.1,500),this.scene.add(this.camera),this.fog=new u0("#f0dccb",.025),this.scene.fog=this.fog;const o=new xi(n,a,{type:_i,samples:4});this.composer=new dR(this.renderer,o),this.composer.addPass(new pR(this.scene,this.camera)),this.bloom=new Xo(new Gt(n,a),.4,.55,.9),this.composer.addPass(this.bloom),this.grade=new Hy(bR),this.composer.addPass(this.grade),this.composer.addPass(new gR),this.buildSky(),this.buildLights(),this.buildGround(),this.buildTree(),this.buildBenchLampCamellia(),this.buildStump(),this.buildMeadow(),this.buildParticles(),this.buildFx(),this.buildTheater(),this.buildMemoryFx()}buildSky(){this.skyMat=new Rn({side:vi,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Kt},uBot:{value:new Kt},uGlow:{value:new Kt},uGlowK:{value:1},uSunDir:{value:new V(0,.3,-1)}},vertexShader:"varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform vec3 uTop; uniform vec3 uBot; uniform vec3 uGlow; uniform float uGlowK; uniform vec3 uSunDir;
        varying vec3 vPos;
        void main(){
          vec3 d = normalize(vPos);
          float h = clamp(d.y, -0.3, 1.0);
          vec3 c = mix(uBot, uTop, pow(smoothstep(-0.04, 0.62, h), 0.85));
          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          c += uGlow * (pow(sd, 6.0) * 0.45 + pow(sd, 48.0) * 0.8 + smoothstep(0.9993, 0.9997, sd) * 2.0) * uGlowK;
          c = mix(c, uBot * 1.05, exp(-abs(h) * 10.0) * 0.3);
          gl_FragColor = vec4(c, 1.0);
        }`});const t=new oe(new Uo(220,48,24),this.skyMat);t.renderOrder=-10,this.scene.add(t);const n=900,a=new Float32Array(n*3),o=new Float32Array(n);for(let f=0;f<n;f++){const d=Ht(f+800)*Math.PI*2,p=Math.asin(.06+Ht(f+900)*.94);a[f*3]=Math.cos(d)*Math.cos(p)*200,a[f*3+1]=Math.sin(p)*200,a[f*3+2]=Math.sin(d)*Math.cos(p)*200,o[f]=Ht(f+1e3)}const l=new bn;l.setAttribute("position",new Vn(a,3)),l.setAttribute("aSeed",new Vn(o,1)),this.starMat=new Rn({uniforms:{uK:{value:0},uTime:{value:0},uRes:{value:1}},vertexShader:`attribute float aSeed; uniform float uTime; uniform float uRes; varying float vA;
        void main(){ vA = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 2.5) + aSeed * 60.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = (1.0 + aSeed * aSeed * 2.6) * uRes; }`,fragmentShader:"uniform float uK; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA * uK; if (a < 0.01) discard; gl_FragColor = vec4(vec3(0.85, 0.9, 1.0) * 1.6, a); }",transparent:!0,depthWrite:!1,blending:Hn,fog:!1});const u=new vf(l,this.starMat);u.frustumCulled=!1,u.renderOrder=-9,this.scene.add(u),this.moon=new Gs(new is({map:Bp(.07),color:"#dfe8ff",transparent:!0,depthWrite:!1,fog:!1,blending:Hn})),this.moon.position.set(-62,92,-150),this.moon.scale.setScalar(26),this.scene.add(this.moon);for(let f=0;f<14;f++){const d=SR(f*37);f===0&&this.procCanvases.push({name:"cloud_soft.png",canvas:d.cv,desc:"程序化柔和云层贴图 (256x128)"});const p=new Gs(new is({map:d.tex,transparent:!0,depthWrite:!1,fog:!1,opacity:0})),g=34+Ht(f+1100)*30;p.scale.set(g,g*.42,1),p.renderOrder=-8,this.scene.add(p),this.clouds.push({s:p,a:Ht(f+1200)*Math.PI*2,r:110+Ht(f+1300)*40,y:22+Ht(f+1400)*30,sp:.4+Ht(f+1500)*.8})}}buildLights(){this.hemi=new rE("#ffe8d0","#8a6a58",1.1),this.scene.add(this.hemi),this.sun=new fE("#fff0d8",2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const t=this.sun.shadow.camera;t.left=-18,t.right=18,t.top=18,t.bottom=-18,t.near=1,t.far=110,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=3,this.sun.target.position.set(0,0,2),this.scene.add(this.sun,this.sun.target)}buildGround(){const t=new na(300,300,190,190);t.rotateX(-Math.PI/2);const n=t.attributes.position,a=new Float32Array(n.count*3);for(let f=0;f<n.count;f++){const d=n.getX(f),p=n.getZ(f);n.setY(f,If(d,p));const g=.9+.1*Math.sin(d*.31)*Math.cos(p*.27)+.05*Math.sin(d*1.3+p*.9);a[f*3]=g,a[f*3+1]=g,a[f*3+2]=g}t.setAttribute("color",new Vn(a,3)),t.computeVertexNormals(),this.groundMat=new vn({color:"#a8c79a",vertexColors:!0,roughness:1,metalness:0});const o=new oe(t,this.groundMat);o.receiveShadow=!0,this.scene.add(o),this.farCanopyMat=new vn({color:"#8fb27f",roughness:1}),this.farTrunkMat=new vn({color:"#6a5548",roughness:1});const l=new rc(1,2),u=new ss(.12,.2,1,6);for(let f=0;f<42;f++){const d=Ht(f+1600)*Math.PI*2,p=24+Ht(f+1700)*52,g=Math.cos(d)*p,v=Math.sin(d)*p,_=If(g,v),x=1.4+Ht(f+1800)*1.6,E=new oe(u,this.farTrunkMat);E.position.set(g,_+x*.5,v),E.scale.set(x,x,x);const T=new oe(l,this.farCanopyMat);T.position.set(g,_+x*1.55,v),T.scale.set(x*.95,x*1.15,x*.95),this.scene.add(E,T)}}buildTree(){const t=E1();this.procCanvases.push({name:"tree_bark.png",canvas:t.cv,desc:"程序化树皮纵向纹理 (256x512)"}),t.tex.repeat.set(3,2),this.trunkMat=new vn({color:"#8a6f60",map:t.tex,roughness:1});const n=f=>{const d=new oe(f,this.trunkMat);d.castShadow=!0,d.receiveShadow=!0,this.tree.add(d)};n(Jl([new V(0,-.4,0),new V(.12,2.2,.05),new V(-.14,4.6,-.04),new V(.1,7,.03),new V(0,8.8,0)],1.25,.5,36,16));const a=[[.1,6,0,3.3,8.8,.7],[-.1,6.4,.1,-3.1,9.2,1.2],[0,7,-.1,.8,9.7,-3],[0,7.2,.1,-1.2,9.9,2.8],[0,7.8,0,2.3,10.7,2],[0,7.6,0,-2.5,10.4,-1.9],[-.8,7.6,.6,-3.8,7.2,1.6],[1.4,7.2,.4,4.1,7.9,1.8]];for(const f of a){const d=new V(f[0],f[1],f[2]),p=new V(f[3],f[4],f[5]),g=d.clone().lerp(p,.5);g.y+=.6,n(Jl([d,g,p],.36,.08,16,8))}for(const f of[45,95,145,195,245,295,345]){const d=f*Math.PI/180,p=Math.cos(d),g=Math.sin(d),v=[new V(p*.55,.72,g*.55),new V(p*1.55,.24,g*1.55),new V(p*2.9,-.25,g*2.9)];n(Jl(v,.48,.06,14,8)),this.rootCurves.push(new d0(v))}for(let f=0;f<4;f++){const d=new oe(new oc(.11+f*.075,.011,8,40),new pa({color:"#ffd9a0",transparent:!0,opacity:.45,blending:Hn}));d.position.set(0,0,f*.005),this.treeMark.add(d)}this.treeMark.position.set(.68,1.45,.85),this.treeMark.rotation.y=.68,this.tree.add(this.treeMark);const o=new vn({color:"#f3a4b5",emissive:"#ff90aa",emissiveIntensity:.16,side:Xn,roughness:.6});for(let f=0;f<7;f++){const d=new oe(new na(.055,.95+Ht(f+5100)*.55,1,6),o),p=-3.4+f*1.15,g=7.4+f%3*.45,v=1.4+Math.sin(f*1.7)*.8;d.position.set(p,g,v),this.tree.add(d),this.ribbons.push({m:d,ph:f*1.1,x0:p})}this.canopyMat=new vn({color:"#f2b8c6",roughness:.93,metalness:0,emissive:"#f2b8c6",emissiveIntensity:.08}),this.canopyMat2=new vn({color:"#e6a8b8",roughness:.95,metalness:0,emissive:"#e6a8b8",emissiveIntensity:.06});const l=[];for(let f=0;f<28;f++){const d=Ht(f+3100)*Math.PI*2,p=Ht(f+3200)*2-.6,g=f<4?.6+Ht(f+3300)*1.2:2.2+Ht(f+3300)*2.7;l.push([Math.cos(d)*g,10.6+p*1.9+(f<4?.8:0),Math.sin(d)*g,f<4?2.6+Ht(f+3400)*.6:1.3+Ht(f+3400)*1.2])}l.forEach((f,d)=>{const p=new rc(1,4),g=p.attributes.position,v=new V;for(let x=0;x<g.count;x++){v.fromBufferAttribute(g,x);const E=1+.09*Math.sin(4.1*v.x+d)*Math.sin(3.7*v.y+d*1.3)*Math.sin(4.3*v.z+d*.7)+.04*Math.sin(9*v.x+7*v.z+d);v.multiplyScalar(E),g.setXYZ(x,v.x,v.y,v.z)}p.computeVertexNormals();const _=new oe(p,d%3===1?this.canopyMat2:this.canopyMat);_.position.set(f[0],f[1],f[2]),_.scale.set(f[3],f[3]*.94,f[3]),_.castShadow=!0,this.tree.add(_)});for(let f=0;f<4;f++){const d=new oe(new _r(1.1+f*.25,10,32,1,!0),T1("#ffe7c2"));d.renderOrder=7,this.tree.add(d),this.rays.push({m:d,p:new V(Math.cos(f*1.9)*2.4,8.6,Math.sin(f*1.9)*2+.6)})}const u=DR();this.groundRings=new Fp(u,.05,.035),this.tree.add(this.groundRings.group),this.scene.add(this.tree)}buildBenchLampCamellia(){const t=new vn({color:"#6b4d3e",roughness:.85}),n=new vn({color:"#2b2d3b",roughness:.5,metalness:.6});for(const g of[-.14,.02,.18]){const v=new oe(new ea(1.85,.04,.13),t);v.position.set(0,.44,g),v.castShadow=!0,v.receiveShadow=!0,this.bench.add(v)}for(const g of[.66,.82]){const v=new oe(new ea(1.85,.12,.04),t);v.position.set(0,g,-.25),v.rotation.x=-.14,v.castShadow=!0,this.bench.add(v)}for(const g of[-.78,.78]){const v=new oe(new ea(.06,.44,.48),n);v.position.set(g,.22,0),v.castShadow=!0,this.bench.add(v);const _=new oe(new ea(.05,.48,.05),n);_.position.set(g,.66,-.24),this.bench.add(_)}this.bench.position.set(-2.35,0,2.95),this.bench.rotation.y=.48,this.tree.add(this.bench);const a=new oe(Jl([new V(0,0,0),new V(0,2.5,0),new V(.02,3.65,0),new V(.32,3.92,0),new V(.45,3.74,0)],.075,.032,22,10),n);a.castShadow=!0,this.lamp.add(a);const o=new oe(new _r(.24,.18,6),n);o.position.set(.45,3.68,0),this.lampGlassMat=new pa({color:"#ffd994",toneMapped:!1});const l=new oe(new ss(.15,.11,.26,6),this.lampGlassMat);l.position.set(.45,3.48,0);const u=new oe(new ss(.14,.2,.22,12),n);u.position.y=.11,this.lampHalo=new Gs(new is({map:this.glow,color:"#ffc978",transparent:!0,blending:Hn,depthWrite:!1})),this.lampHalo.position.set(.45,3.48,0),this.lampHalo.scale.setScalar(2.6),this.lampLight=new Op("#ffc378",0,14,1.5),this.lampLight.position.set(.45,3.45,0),this.lamp.add(o,l,u,this.lampHalo,this.lampLight),this.lamp.position.set(-3.45,0,2.15),this.lamp.rotation.y=.35,this.tree.add(this.lamp);const f=new vn({color:"#fffaf5",roughness:.55,emissive:"#fff0ea",emissiveIntensity:.12}),d=new vn({color:"#f5cf70",roughness:.6,emissive:"#ffd260",emissiveIntensity:.2}),p=[[1.8,.07,4.25,1],[2.15,.06,3.7,.78],[1.45,.08,3.1,.86],[-1.75,.06,3.45,.92],[3.35,.06,4.45,.85]];for(const[g,v,_,x]of p){const E=new zn;for(let S=0;S<6;S++){const y=S/6*Math.PI*2,A=new oe(new Uo(.065,8,6),f);A.scale.set(1.15,.42,.95),A.position.set(Math.cos(y)*.06,.015,Math.sin(y)*.06),E.add(A)}const T=new oe(new Uo(.032,8,6),d);T.position.y=.035,E.add(T),E.position.set(g,v,_),E.scale.setScalar(x),this.camellias.add(E)}this.tree.add(this.camellias),this.puddle=new oe(new _c(2.85,64),new vn({color:"#1b2436",roughness:.06,metalness:.82,transparent:!0,opacity:.65})),this.puddle.rotation.x=-Math.PI/2,this.puddle.position.set(2.7,.015,3.4),this.puddle.visible=!1,this.tree.add(this.puddle)}buildStump(){const t=E1();t.tex.repeat.set(10,1),this.stumpSideMat=new vn({color:"#6e5848",map:t.tex,roughness:1});const n=new oe(new ss(4.8,5.35,.9,96,1,!0),this.stumpSideMat);n.position.y=.45,n.castShadow=!0,n.receiveShadow=!0;const{tex:a,cv:o,radii:l}=yR();this.procCanvases.push({name:"stump_wood_rings.png",canvas:o,desc:"程序化树桩年轮截面纹理 (1024x1024)"});const u=new oe(new _c(4.8,128),new vn({map:a,roughness:.82,color:"#ffffff"}));u.rotation.x=-Math.PI/2,u.position.y=.9,u.receiveShadow=!0;const f=new oe(new oc(4.82,.06,12,96),new vn({color:"#705846",roughness:.8}));f.rotation.x=Math.PI/2,f.position.y=.9,this.stump.add(n,u,f);for(const S of[20,85,150,210,270,330]){const y=S*Math.PI/180,A=Math.cos(y),U=Math.sin(y),N=new oe(Jl([new V(A*4.7,.65,U*4.7),new V(A*5.8,.2,U*5.8),new V(A*7,-.2,U*7)],.55,.08,14,8),this.stumpSideMat);N.castShadow=!0,N.receiveShadow=!0,this.stump.add(N)}const d=l.filter((S,y)=>y%2===1).slice(-16).map(S=>S*4.8);this.stumpRings=new Fp(d,.035,.915);const p=[];for(let S=0;S<64;S++)p.push(.3+S/63*4.4+(Ht(S+1900)-.5)*.03);this.denseRings=new Fp(p,.012,.918),this.stump.add(this.stumpRings.group,this.denseRings.group);const g=new vn({color:"#e6bd78",metalness:.72,roughness:.25,emissive:"#cfa050",emissiveIntensity:.25}),v=new aE({color:"#fff3de",roughness:.1,transmission:.4,transparent:!0,opacity:.55}),_=new oe(new ss(.14,.14,.03,16),g);_.position.y=.42;const x=new oe(new ss(.14,.14,.03,16),g);x.position.y=.02;const E=new oe(new _r(.11,.2,16),v);E.position.y=.12;const T=new oe(new _r(.11,.2,16),v);T.position.y=.32,T.rotation.x=Math.PI,this.hourglass.add(_,x,E,T),this.hourglass.position.set(1.45,1.05,1.35),this.hourglass.visible=!1,this.stump.add(this.hourglass),this.crystal=new oe(new m0(.14,0),new pa({color:"#ffe5a8",transparent:!0,opacity:.95,toneMapped:!1})),this.crystal.visible=!1,this.scene.add(this.crystal),this.stump.visible=!1,this.scene.add(this.stump)}buildMeadow(){const t=new na(.075,.62,1,4);t.translate(0,.31,0);const n=t.attributes.position,a=new Float32Array(n.count*3);for(let g=0;g<n.count;g++){const v=n.getY(g);n.setX(g,n.getX(g)*((1-v/.62)*.9+.1));const _=.5+v/.62*.65;a[g*3]=_,a[g*3+1]=_,a[g*3+2]=_}t.setAttribute("color",new Vn(a,3)),t.computeVertexNormals(),this.grassMat=new vn({color:"#c9b46a",vertexColors:!0,side:Xn,roughness:1}),this.grassMat.onBeforeCompile=g=>{g.uniforms.uTime=this.grassU.uTime,g.uniforms.uGrow=this.grassU.uGrow,g.vertexShader=`uniform float uTime;
uniform float uGrow;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 ip = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float hh = transformed.y;
        transformed.y *= uGrow;
        float sw = sin(uTime * 1.6 + ip.x * 0.45 + ip.z * 0.3) * 0.13 + sin(uTime * 0.7 + ip.x * 0.2 - ip.z * 0.15) * 0.07;
        transformed.x += sw * hh * hh * 2.2 * uGrow;`)};const o=2800;this.grass=new Cp(t,this.grassMat,o);const l=new Ke,u=new us,f=new V,d=new V;for(let g=0;g<o;g++){const v=Ht(g+2e3)*Math.PI*2,_=1.7+Math.pow(Ht(g+2100),.8)*14;d.set(Math.cos(v)*_,0,Math.sin(v)*_*.9+1.2),u.setFromAxisAngle(new V(0,1,0),Ht(g+2200)*Math.PI);const x=.6+Ht(g+2300)*1.1;f.set(1,x,1),l.compose(d,u,f),this.grass.setMatrixAt(g,l)}this.grass.receiveShadow=!0,this.grass.frustumCulled=!1,this.grass.visible=!1,this.tree.add(this.grass),this.flowers=new Cp(new rc(.07,1),new vn({roughness:.7,emissive:"#ffffff",emissiveIntensity:.15}),xc.length);const p=[new Kt("#fffaf0"),new Kt("#ffe08a"),new Kt("#ffb8cf")];xc.forEach((g,v)=>this.flowers.setColorAt(v,p[g.c])),this.flowers.frustumCulled=!1,this.flowers.visible=!1,this.tree.add(this.flowers)}buildParticles(){this.petals=new Eo(340,[-18,0,-14],[36,14,30],{psize:.17,color:"#ffc4d2",fall:.55,sway:1.2,type:1,seed:1}),this.leaves=new Eo(260,[-18,0,-14],[36,14,30],{psize:.22,color:"#eda14f",fall:.85,sway:1.7,type:1,seed:2}),this.snow=new Eo(1300,[-18,0,-14],[36,15,30],{psize:.1,color:"#f2f6ff",fall:.9,sway:.6,type:0,seed:3}),this.rain=new Eo(1700,[-16,0,-12],[32,14,28],{psize:.55,color:"#b8c8e8",fall:10,sway:.04,type:2,seed:4}),this.fireflies=new Eo(200,[-14,.2,-10],[28,4.2,24],{psize:.16,color:"#ffe9a8",fall:-.12,sway:.9,type:3,additive:!0,seed:5}),this.dust=new Eo(420,[-16,0,-12],[32,12,28],{psize:.055,color:"#fff0d0",fall:-.06,sway:.5,type:0,additive:!0,seed:6});for(const u of[this.petals,this.leaves,this.snow,this.rain,this.fireflies,this.dust])this.scene.add(u.points);const t=26,n=new Float32Array(t*3),a=new Float32Array(t);for(let u=0;u<t;u++){const f=-1.8-Ht(u+2400)*2.6;n[u*3]=(Ht(u+2500)-.5)*2.4*-f,n[u*3+1]=(Ht(u+2600)-.5)*1.3*-f,n[u*3+2]=f,a[u]=Ht(u+2700)}const o=new bn;o.setAttribute("position",new Vn(n,3)),o.setAttribute("aSeed",new Vn(a,1)),this.bokeh=new vf(o,new Rn({uniforms:{uTime:{value:0},uK:{value:0},uColor:{value:new Kt("#ffd9b0")},uScale:{value:600}},vertexShader:`attribute float aSeed; uniform float uTime; uniform float uScale; varying float vS;
        void main(){ vS = aSeed; vec3 p = position; p.x += sin(uTime * 0.13 + aSeed * 20.0) * 0.25; p.y += cos(uTime * 0.11 + aSeed * 13.0) * 0.18;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (0.1 + aSeed * 0.22) * uScale / -mv.z; }`,fragmentShader:`uniform float uK; uniform vec3 uColor; varying float vS;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = (smoothstep(1.0, 0.86, d) * 0.55 + smoothstep(1.0, 0.0, d) * 0.45) * uK * (0.4 + 0.6 * vS); if (a < 0.003) discard; gl_FragColor = vec4(uColor, a); }`,transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn})),this.bokeh.frustumCulled=!1,this.bokeh.renderOrder=50,this.camera.add(this.bokeh);const l=new Xf(.9,1,48);for(let u=0;u<24;u++){const f=new oe(l,new pa({color:"#cfdcf5",transparent:!0,opacity:0,depthWrite:!1,blending:Hn}));f.rotation.x=-Math.PI/2,f.visible=!1,this.scene.add(f),this.ripples.push(f)}}buildFx(){const t=[[0,-.17],[.11,-.16],[.16,-.07],[.165,.05],[.13,.15],[.05,.18],[0,.18]].map(([u,f])=>new Gt(u,f));this.lanterns=new Cp(new p0(t,24),new pa({color:"#ffffff",toneMapped:!1}),36);for(let u=0;u<36;u++)this.lanterns.setColorAt(u,new Kt(0,0,0));this.lanterns.frustumCulled=!1,this.lanterns.visible=!1,this.scene.add(this.lanterns);const n=new Float32Array(108),a=new Float32Array(36),o=new bn;o.setAttribute("position",new Vn(n,3)),o.setAttribute("aAlpha",new Vn(a,1)),this.lanternGlow=new vf(o,new Rn({uniforms:{uScale:{value:600},uMap:{value:this.glow}},vertexShader:`attribute float aAlpha; uniform float uScale; varying float vA;
        void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = 0.48 * uScale / -mv.z; }`,fragmentShader:"uniform sampler2D uMap; varying float vA; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); float a = t.a * vA; if (a < 0.003) discard; gl_FragColor = vec4(vec3(1.0, 0.68, 0.36) * 1.4, a); }",transparent:!0,depthWrite:!1,blending:Hn})),this.lanternGlow.frustumCulled=!1,this.lanternGlow.visible=!1,this.scene.add(this.lanternGlow);for(const u of["#ffcf8a","#a9d4ff"]){const f=new Gs(new is({map:this.glow,color:u,transparent:!0,depthWrite:!1,blending:Hn,opacity:0}));f.scale.setScalar(.55),f.visible=!1,this.scene.add(f),this.orbs.push(f)}for(let u=0;u<20;u++){const f=new Gs(new is({map:this.glow,color:"#ffe4a8",transparent:!0,depthWrite:!1,blending:Hn,opacity:0}));f.scale.setScalar(.16),f.visible=!1,this.scene.add(f),this.threadBeads.push(f)}this.heart=new Gs(new is({map:Bp(.12),color:"#ffd59a",transparent:!0,depthWrite:!1,blending:Hn,opacity:0})),this.heart.visible=!1,this.heartLight=new Op("#ffc27a",0,7,1.6),this.scene.add(this.heart,this.heartLight),this.halo=new zn;for(const[u,f]of[[1.3,.035],[1.05,.018],[1.55,.012]]){const d=new oe(new oc(u,f,10,160),new pa({color:"#ffd98f",transparent:!0,opacity:0,blending:Hn,depthWrite:!1,toneMapped:!1}));d.rotation.x=Math.PI/2,this.halo.add(d)}this.halo.visible=!1,this.scene.add(this.halo);const l=MR();this.procCanvases.push({name:"script_page.png",canvas:l.cv,desc:"程序化手稿剧本纸页贴图 (128x176)"});for(let u=0;u<14;u++){const f=new oe(new na(.22,.3),new pa({map:l.tex,side:Xn,transparent:!0,opacity:0,color:"#ffe9cc"}));f.visible=!1,this.scene.add(f),this.pages.push(f)}}buildTheater(){this.seatMat=new vn({color:"#a87d68",roughness:.72});const t=new vn({color:"#6e2e3c",roughness:.8}),n=new ea(.54,.07,.5),a=new ea(.54,.56,.06),o=new ea(.05,.46,.05),l=[[7.1,9],[8.9,11],[10.7,13]];t.color.set("#8f394c"),t.emissive.set("#2c1018"),t.emissiveIntensity=.35;for(const[p,g]of l)for(let v=0;v<g;v++){const _=(v/(g-1)-.5)*1.45,x=Math.sin(_)*p,E=Math.cos(_)*p;if(Math.abs(x)<.45)continue;const T=new zn,S=new oe(n,t);S.position.y=.52;const y=new oe(a,t);y.position.set(0,.84,-.22),T.add(S,y);for(const[A,U]of[[-.23,-.2],[.23,-.2],[-.23,.2],[.23,.2]]){const N=new oe(o,this.seatMat);N.position.set(A,.23,U),T.add(N)}T.position.set(x,0,E),T.rotation.y=Math.atan2(-x,-E)+Math.PI,this.seats.add(T)}this.seats.visible=!1,this.scene.add(this.seats),this.seatFill=new Op("#8d96d0",0,26,1.1),this.seatFill.position.set(0,3.8,10.2),this.scene.add(this.seatFill);const u=()=>{const p=new na(3.4,8.2,24,8),g=p.attributes.position;for(let v=0;v<g.count;v++)g.setZ(v,Math.sin(g.getX(v)*5.2)*.18);return p.computeVertexNormals(),new oe(p,new vn({color:"#782839",emissive:"#2e0d16",emissiveIntensity:.25,roughness:.8,side:Xn}))};this.curtainL=u(),this.curtainL.position.set(-5.8,4.1,2.8),this.curtainL.rotation.y=.32,this.curtainR=u(),this.curtainR.position.set(5.8,4.1,2.8),this.curtainR.rotation.y=-.32,this.curtainL.visible=this.curtainR.visible=!1,this.scene.add(this.curtainL,this.curtainR);for(let p=0;p<11;p++){const g=(p/10-.5)*1.65,v=new oe(new Uo(.065,10,8),new pa({color:"#ffd994",toneMapped:!1}));v.position.set(Math.sin(g)*4.55,.94,Math.cos(g)*4.55),v.visible=!1,this.scene.add(v),this.footlights.push(v)}this.spot=new lE("#ffecd0",0,30,.3,.6,1),this.spot.position.set(0,10.5,4.2),this.spot.target.position.set(0,.9,1.2),this.spot.castShadow=!0,this.spot.shadow.mapSize.set(1024,1024),this.spot.shadow.bias=-4e-4,this.scene.add(this.spot,this.spot.target);const f=this.spot.position.distanceTo(this.spot.target.position),d=new _r(2.3,f,48,1,!0);d.translate(0,-f/2,0),d.rotateX(Math.PI),this.spotBeam=new oe(d,T1("#fff0d8")),this.spotBeam.position.copy(this.spot.target.position),this.spotBeam.lookAt(this.spot.position),this.spotBeam.rotateX(Math.PI/2),this.spotBeam.renderOrder=8,this.spotBeam.visible=!1,this.scene.add(this.spotBeam)}buildMemoryFx(){const t=(a,o)=>{const l=new Gs(new is({map:this.glow,color:a,transparent:!0,depthWrite:!1,blending:Hn,opacity:0}));return l.scale.setScalar(o),l.visible=!1,l.renderOrder=9,this.scene.add(l),l};for(let a=0;a<14;a++)this.rootGlows.push(t("#ffd59a",.3));for(let a=0;a<6;a++)this.trunkGlows.push(t("#ffe2b0",.34));for(const a of[...this.rootGlows,...this.trunkGlows])a.material.color.multiplyScalar(2.8);const n=Ko(128,128,a=>{a.strokeStyle="rgba(255,255,255,0.95)",a.shadowColor="rgba(255,255,255,0.9)",a.shadowBlur=14,a.lineWidth=7,a.beginPath(),a.arc(64,64,40,0,Math.PI*2),a.stroke(),a.lineWidth=3,a.beginPath(),a.arc(64,64,26,0,Math.PI*2),a.stroke()});this.procCanvases.push({name:"print_ring.png",canvas:n.cv,desc:"唇边「指纹」光圈贴图 (128x128)"}),this.printRing=new Gs(new is({map:n.tex,color:"#ffd3df",transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn,opacity:0})),this.printRing.visible=!1,this.printRing.renderOrder=20,this.scene.add(this.printRing),this.noteCv=document.createElement("canvas"),this.noteCv.width=512,this.noteCv.height=640,this.noteTex=new Vf(this.noteCv),this.noteTex.colorSpace=kn,this.noteTex.anisotropy=8,this.drawNote([]),this.procCanvases.push({name:"benyu_note.png",canvas:this.noteCv,desc:"笨鱼的纸条（这个错，不是你的。）(512x640)"}),this.noteMat=new vn({map:this.noteTex,emissiveMap:this.noteTex,emissive:"#ffffff",emissiveIntensity:.3,roughness:.92,side:Xn}),this.note=new oe(new na(.36,.45),this.noteMat),this.note.rotation.order="YXZ",this.note.visible=!1,this.note.receiveShadow=!0,this.note.renderOrder=5,this.scene.add(this.note)}drawNote(t){const n=this.noteCv.getContext("2d");n.clearRect(0,0,512,640),n.fillStyle="#f3ecdc",n.fillRect(0,0,512,640);for(let a=0;a<160;a++)n.fillStyle=`rgba(150,128,100,${.03+Ht(a+7100)*.05})`,n.fillRect(Ht(a+7200)*512,Ht(a+7300)*640,1+Ht(a+7400)*4,1);for(let a=0;a<10;a++){const o=Ht(a+7500)*512,l=Ht(a+7600)*640,u=18+Ht(a+7700)*60,f=n.createRadialGradient(o,l,0,o,l,u);f.addColorStop(0,"rgba(110,125,150,0.13)"),f.addColorStop(1,"rgba(110,125,150,0)"),n.fillStyle=f,n.fillRect(o-u,l-u,u*2,u*2)}n.strokeStyle="rgba(120,100,80,0.2)",n.lineWidth=2,n.beginPath(),n.moveTo(0,318),n.lineTo(512,302),n.stroke(),n.strokeStyle="rgba(120,100,80,0.35)",n.lineWidth=6,n.strokeRect(3,3,506,634),t.length&&(n.fillStyle="#2e2838",n.textBaseline="alphabetic",n.textAlign="left",n.font='700 74px "Noto Serif SC", "Songti SC", serif',t.forEach((a,o)=>n.fillText(a,64,268+o*132))),this.noteTex.needsUpdate=!0}setNoteText(t){this.drawNote(t)}getProceduralTextures(){return this.procCanvases}setMode(t){this.mode=t,this.tree.visible=t==="tree",this.stump.visible=t==="stump"}_c=new Kt;applyEnv(t){this.skyMat.uniforms.uTop.value.set(t.skyTop),this.skyMat.uniforms.uBot.value.set(t.skyBot),this.skyMat.uniforms.uGlow.value.set(t.sunGlow),this.skyMat.uniforms.uGlowK.value=t.sunGlowK;const n=t.sunAz*Math.PI/180,a=t.sunEl*Math.PI/180;this.sunDir.set(Math.sin(n)*Math.cos(a),Math.sin(a),Math.cos(n)*Math.cos(a)),this.skyMat.uniforms.uSunDir.value.copy(this.sunDir),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir,50),this.sun.color.set(t.sunColor),this.sun.intensity=t.sunInt,this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGnd),this.hemi.intensity=t.hemiInt,this.fog.color.set(t.fog),this.fog.density=t.fogDensity,this.groundMat.color.set(t.ground),this.canopyMat.color.set(t.canopy),this.canopyMat.emissive.set(t.canopy),this.canopyMat.emissiveIntensity=.07+t.canopyGlow*.55,this.canopyMat2.color.set(t.canopy).multiplyScalar(.84),this.canopyMat2.emissive.copy(this.canopyMat2.color),this.canopyMat2.emissiveIntensity=.05+t.canopyGlow*.5,this.trunkMat.color.set(t.trunk),this.stumpSideMat.color.set(t.trunk),this.farCanopyMat.color.set(t.canopy).lerp(this._c.set(t.fog),.35),this.farTrunkMat.color.set(t.trunk),this.grassMat.color.set(t.grass),this.starMat.uniforms.uK.value=t.starK,this.moon.material.opacity=t.moonK,this.moon.visible=t.moonK>.01;for(const u of this.clouds){const f=u.s.material;f.opacity=t.cloudK,f.color.set(t.cloudColor),u.s.visible=t.cloudK>.01}this.petals.set(t.petalK),this.leaves.set(t.leafK),this.snow.set(t.snowK),this.rain.set(t.rainK*.8),this.fireflies.set(t.fireflyK,t.fireflyColor),this.dust.set(t.dustK*.8,t.dustColor);const o=this.bokeh.material;o.uniforms.uK.value=t.bokehK,o.uniforms.uColor.value.set(t.bokehColor),this.bokeh.visible=t.bokehK>.004;for(const u of this.rays){const f=u.m.material.uniforms;f.uK.value=t.godRayK*.16,u.m.visible=t.godRayK>.01&&this.sunDir.y>.05,f.uColor.value.set(t.sunColor)}const l=t.lampK;this.lampLight.intensity=l*7.5,this.lampHalo.visible=l>.05,this.lampHalo.material.opacity=l*.72,this.lampGlassMat.color.set(l>.15?"#ffdf9a":"#7b808e"),this.bloom.strength=t.bloom,this.grade.uniforms.uVignette.value=t.vignette,this.grade.uniforms.uWarmth.value=t.warmth,this.grade.uniforms.uGrain.value=t.grain,this.renderer.toneMappingExposure=t.exposure}_q=new us;_up=new V(0,1,0);update(t,n){for(const l of[this.petals,this.leaves,this.snow,this.rain,this.fireflies,this.dust])l.mat.uniforms.uTime.value=n;const a=this.H/(2*Math.tan(this.camera.fov*Math.PI/360));for(const l of[this.petals,this.leaves,this.snow,this.rain,this.fireflies,this.dust])l.mat.uniforms.uScale.value=a;const o=this.bokeh.material;o.uniforms.uTime.value=t,o.uniforms.uScale.value=a,this.lanternGlow.material.uniforms.uScale.value=a,this.starMat.uniforms.uTime.value=t,this.starMat.uniforms.uRes.value=this.H/720,this.grassU.uTime.value=n;for(const l of this.ribbons)l.m.rotation.z=Math.sin(n*1.4+l.ph)*.14,l.m.rotation.x=Math.cos(n*1.1+l.ph)*.09;for(const l of this.clouds){const u=l.a+n*.004*l.sp;l.s.position.set(Math.cos(u)*l.r,l.y,Math.sin(u)*l.r)}this._q.setFromUnitVectors(this._up,this.sunDir),this.rays.forEach((l,u)=>{l.m.quaternion.copy(this._q),l.m.position.copy(l.p).addScaledVector(this.sunDir,-5);const f=l.m.material.uniforms;f.uK.value*=.75+.25*Math.sin(t*.4+u*1.7)}),this.grade.uniforms.uTime.value=t}resize(t,n){this.W=t,this.H=n,this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1),this.composer.setSize(t,n)}render(){this.composer.render()}dispose(){this.composer.dispose(),this.renderer.dispose()}}function DR(){const s=[];let t=2;for(let n=0;n<14;n++)s.push(t),t+=.55+Ht(n+2800)*.5;return s}const LR=912,UR=1136,OR=1095,PR={eyes:{R:[318,329,89,96],L:[457,309,91,98]},mouth:[436,430]},IR={arm_R:{root:[350,551],joint:[294,600],end:[250,658],tip:[216,672]},arm_L:{root:[550,550],joint:[601,607],end:[641,663],tip:[675,677]},leg_R:{root:[391,879],joint:[388,939],end:[388,1e3],tip:[387,1070]},leg_L:{root:[503,880],joint:[509,938],end:[507,1e3],tip:[509,1071]}},zR={arm_R_upper:"arm_R_upper.png",arm_R_lower:"arm_R_lower.png",arm_R_end:"arm_R_end.png",arm_L_upper:"arm_L_upper.png",arm_L_lower:"arm_L_lower.png",arm_L_end:"arm_L_end.png",leg_R_upper:"leg_R_upper.png",leg_R_lower:"leg_R_lower.png",leg_R_end:"leg_R_end.png",leg_L_upper:"leg_L_upper.png",leg_L_lower:"leg_L_lower.png",leg_L_end:"leg_L_end.png",body:"body.png",eye_R:"eye_R.png",eye_L:"eye_L.png"},jy={w:LR,h:UR,ground:OR,face:PR,chains:IR,files:zR},BR=""+new URL("body-C86IDR_E.png",import.meta.url).href,FR=""+new URL("eye_L-CrzdeYgq.png",import.meta.url).href,GR=""+new URL("eye_R-BCwJ0GTX.png",import.meta.url).href,HR=""+new URL("arm_L_upper-BS9U2XrY.png",import.meta.url).href,VR=""+new URL("arm_L_lower-CE2EAqgr.png",import.meta.url).href,kR=""+new URL("arm_L_end-DXQToCEd.png",import.meta.url).href,XR=""+new URL("arm_R_upper-k1SzFx3h.png",import.meta.url).href,WR=""+new URL("arm_R_lower-D6GDd-_v.png",import.meta.url).href,qR=""+new URL("arm_R_end-DH4Z8i5H.png",import.meta.url).href,YR=""+new URL("leg_L_upper-BM5mn3iW.png",import.meta.url).href,KR=""+new URL("leg_L_lower-BlItYSVf.png",import.meta.url).href,ZR=""+new URL("leg_L_end-BhiSQWOg.png",import.meta.url).href,QR=""+new URL("leg_R_upper-DGxxvKzV.png",import.meta.url).href,JR=""+new URL("leg_R_lower-CzIaKmRM.png",import.meta.url).href,jR=""+new URL("leg_R_end-MCbK2Aoe.png",import.meta.url).href,$y=""+new URL("gen_back-Dlnq8v0z.png",import.meta.url).href,tS=""+new URL("gen_sit-BIIZNsVr.png",import.meta.url).href,eS=""+new URL("gen_lookup-D8NCNans.png",import.meta.url).href,nS=""+new URL("gen_walk-w01m_OUr.png",import.meta.url).href,$R=""+new URL("benyu-CGSqG-lg.png",import.meta.url).href,Bm=$R,A1={H:1.08,foot:172/1024},si=jy,cc={body:BR,eye_L:FR,eye_R:GR,arm_L_upper:HR,arm_L_lower:VR,arm_L_end:kR,arm_R_upper:XR,arm_R_lower:WR,arm_R_end:qR,leg_L_upper:YR,leg_L_lower:KR,leg_L_end:ZR,leg_R_upper:QR,leg_R_lower:JR,leg_R_end:jR,back:$y,sit:tS,lookup:eS,walk:nS},tC=[{id:"back",file:"gen_back.png",title:"背影 · 望树空镜",url:$y},{id:"sit",file:"gen_sit.png",title:"抱膝 · 雨夜蜷坐",url:tS},{id:"lookup",file:"gen_lookup.png",title:"仰望 · 祈愿天灯",url:eS},{id:"walk",file:"gen_walk.png",title:"漫步 · 迎风同行",url:nS}],eC={rest:{R:[-10,0],L:[10,0]},down:{R:[-4,2],L:[4,-2]},chest:{R:[22,78],L:[-22,-78]},touchChest:{R:[24,82],L:[9,0]},hug:{R:[34,104],L:[-34,-104]},reach:{R:[-128,14],L:[128,-14]},open:{R:[-50,-14],L:[50,14]},point:{R:[-8,0],L:[56,16]},touchSide:{R:[-80,-4],L:[9,0]},bow:{R:[12,40],L:[-12,-40]}};function Gp(s,t){return s==="wave"?{R:[-72,-65+8*Math.sin(t*5)],L:[10,0]}:s==="lips"?{R:nC(),L:[9,0]}:eC[s]}let Hp=null;function nC(){if(Hp)return Hp;const s=[si.face.mouth[0]-10,si.face.mouth[1]+14];let t=[24,82],n=1/0;for(let a=-30;a<=150;a+=1.5)for(let o=-145;o<=145;o+=1.5){const l=iS([0,0],[a,o],[9,0]).arm_R,u=(l.tip[0]-s[0])**2+(l.tip[1]-s[1])**2+.015*Math.max(0,560-l.joint[1])**2;u<n&&(n=u,t=[a,o])}return Hp=t,t}const bf=Math.PI,Fm=(s,t)=>[s[0]+t[0],s[1]+t[1]],uc=(s,t)=>[s[0]-t[0],s[1]-t[1]],w1=s=>Math.hypot(s[0],s[1]),R1=s=>s*bf/180,C1=(s,t,n)=>Fm(s,[Math.sin(n)*t,Math.cos(n)*t]),iC=(s,t)=>[s[0]*Math.cos(t)-s[1]*Math.sin(t),s[0]*Math.sin(t)+s[1]*Math.cos(t)],Vp=s=>Math.max(0,Math.min(1,s));function iS(s,t,n){const a={};for(const o of["leg_R","leg_L","arm_R","arm_L"]){const l=si.chains[o],u=w1(uc(l.joint,l.root)),f=w1(uc(l.end,l.joint)),d=Fm(l.root,s);let p=0,g=0;o==="arm_R"&&(p=t[0],g=Math.max(-145,Math.min(145,t[1]))),o==="arm_L"&&(p=n[0],g=Math.max(-145,Math.min(145,n[1])));const v=C1(d,u,R1(p)),_=C1(v,f,R1(p+g)),x=o.startsWith("arm")?Math.atan2(_[1]-v[1],_[0]-v[0])-Math.atan2(l.end[1]-l.joint[1],l.end[0]-l.joint[0]):0;a[o]={root:d,joint:v,end:_,tip:Fm(_,iC(uc(l.tip,l.end),x))}}return a}function kp(s,t,n,a,o,l){const u=uc(a,n),f=uc(l,o);s.save(),s.translate(o[0],o[1]),s.rotate(Math.atan2(f[1],f[0])-Math.atan2(u[1],u[0])),s.drawImage(t,-n[0],-n[1]),s.restore()}function aS(s){const t=Vp(s.strength),n=(s.time%2.1+2.1)%2.1,a=s.blink??Math.max(0,1-Math.abs(n-1.8)/.11),o=s.emotion==="joy"?t:0,l=s.emotion==="happy"?t:0,u=s.emotion==="sad"?t:0,f=s.emotion==="angry"?t:0;return{eye:Vp((1-a)*(1-.9*o-.35*l-.3*u)),mouth:Vp(s.mouth??o*.85+l*.25+(s.emotion==="surprised"?.8*t:0)),happy:l,sad:u,angry:f,joy:o}}function aC(s,t,n){const a=si.face,o=aS(n);s.save(),s.strokeStyle="#613b4b",s.lineWidth=3,s.lineCap="round";for(const[l,u]of[["R",a.eyes.R],["L",a.eyes.L]]){const[f,d,p,g]=u,v=f+p/2,_=d+g/2;if(o.eye>.12)s.save(),s.beginPath(),s.rect(f,d+g*(1-o.eye)*.5,p,g*o.eye),s.clip(),s.drawImage(t["eye_"+l],0,0),s.restore();else{s.beginPath();const T=_+9;s.moveTo(f+9,T),s.quadraticCurveTo(v,T+(o.joy||o.happy?-15:17),f+p-9,T),s.stroke()}const E=(l==="R"?1:-1)*(o.angry*18-o.sad*15);s.beginPath(),s.moveTo(f+12,d+5-E),s.quadraticCurveTo(v,d-3-o.happy*7,f+p-12,d+5+E),s.stroke(),o.sad>.3&&(s.save(),s.globalAlpha=o.sad*.8,s.fillStyle="#90d5f0",s.beginPath(),s.ellipse(f+(l==="R"?14:p-14),d+g-3,5,8+5*Math.sin(n.time*3)**2,0,0,2*bf),s.fill(),s.restore())}s.save(),s.translate(a.mouth[0],a.mouth[1]),s.lineWidth=2.5,o.mouth>.1?(s.fillStyle="#773e59",s.beginPath(),o.joy>.1?(s.moveTo(-16,0),s.quadraticCurveTo(0,4,16,0),s.quadraticCurveTo(0,27,-16,0)):s.ellipse(0,1,10,3+o.mouth*13,0,0,2*bf),s.fill(),s.fillStyle="#ee9fae",s.beginPath(),s.ellipse(0,5+o.mouth*4,6+o.joy*3,3,0,0,2*bf),s.fill()):(s.beginPath(),s.moveTo(-9,0),s.quadraticCurveTo(0,o.sad?-8:o.angry?-2:5+o.happy*5,9,0),s.stroke()),s.restore(),s.restore()}function sS(s){return new Promise((t,n)=>{const a=new Image;a.onload=()=>t(a),a.onerror=()=>n(new Error("图片载入失败")),a.src=s})}const sC=`
#include <common>
#include <fog_pars_vertex>
varying vec2 vUv;
void main(){
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,rC=`
#include <common>
#include <fog_pars_fragment>
uniform sampler2D map;
uniform vec3 uTint; uniform vec3 uRim; uniform float uRimK; uniform float uOpacity;
uniform vec2 uTexel; uniform float uDesat; uniform float uTime; uniform float uSway;
uniform float uReflect; uniform float uSil; uniform vec3 uSilColor;
varying vec2 vUv;
void main(){
  vec2 uv = vUv;
  float band = smoothstep(0.16, 0.40, uv.y) * (1.0 - smoothstep(0.80, 0.97, uv.y));
  uv.x += sin(uv.y * 11.0 + uTime * 1.3) * uSway * band;
  if (uReflect > 0.5) uv.x += sin(uv.y * 70.0 + uTime * 3.0) * 0.004;
  vec4 c = texture2D(map, uv);
  if (c.a < 0.015) discard;
  float r = 7.0, s = 0.0;
  s += texture2D(map, uv + uTexel * vec2( r, 0.0)).a;
  s += texture2D(map, uv + uTexel * vec2(-r, 0.0)).a;
  s += texture2D(map, uv + uTexel * vec2(0.0,  r)).a;
  s += texture2D(map, uv + uTexel * vec2(0.0, -r)).a;
  s += texture2D(map, uv + uTexel * vec2( r,  r) * 0.7071).a;
  s += texture2D(map, uv + uTexel * vec2(-r,  r) * 0.7071).a;
  s += texture2D(map, uv + uTexel * vec2( r, -r) * 0.7071).a;
  s += texture2D(map, uv + uTexel * vec2(-r, -r) * 0.7071).a;
  float edge = smoothstep(0.0, 0.55, clamp(1.0 - s / 8.0, 0.0, 1.0));
  vec3 col = c.rgb * uTint;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(l) * vec3(1.03, 1.0, 0.96), uDesat);
  col = mix(col, uSilColor, uSil);
  col += uRim * edge * uRimK;
  float a = c.a * uOpacity;
  if (uReflect > 0.5) a *= 1.0 - smoothstep(0.05, 0.62, vUv.y);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Gm(s,t,n,a){const o=new Rn({uniforms:Mr.merge([kt.fog,{map:{value:null},uTint:{value:new Kt(1,1,1)},uRim:{value:new Kt("#ffe2b8")},uRimK:{value:0},uOpacity:{value:1},uTexel:{value:new Gt(1/t,1/n)},uDesat:{value:0},uTime:{value:0},uSway:{value:0},uReflect:{value:a?1:0},uSil:{value:0},uSilColor:{value:new Kt("#231a33")}}]),vertexShader:sC,fragmentShader:rC,transparent:!0,side:Xn,depthWrite:!a,depthTest:!a,fog:!0});return o.uniforms.map.value=s,o.shadowSide=Xn,o}function oC(s,t,n=128){const a=document.createElement("canvas");a.width=a.height=n;const o=a.getContext("2d"),l=o.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);l.addColorStop(0,s),l.addColorStop(1,t),o.fillStyle=l,o.fillRect(0,0,n,n);const u=new Vf(a);return u.colorSpace=kn,u}const Xp={rig:{H:2.6,aspect:912/1136,foot:41/1136,tw:912,th:1136},back:{H:2.48,aspect:633/999,foot:7/1427,tw:633,th:999},sit:{H:1.87,aspect:756/838,foot:7/1117,tw:756,th:838},lookup:{H:2.52,aspect:692/1007,foot:.004,tw:692,th:1007},walk:{H:2.48,aspect:682/988,foot:.003,tw:682,th:988}};class lC{root=new zn;group=new zn;reflGroup=new zn;img={};canvas;ctx;rigTex;meshes={};refl={};shadow;lastPose=null;lastKey="";ready=!1;constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=si.w,this.canvas.height=si.h,this.ctx=this.canvas.getContext("2d"),this.rigTex=new Vf(this.canvas),this.rigTex.colorSpace=kn,this.rigTex.anisotropy=4,this.group.rotation.order="YXZ",this.reflGroup.rotation.order="YXZ",this.root.add(this.group,this.reflGroup),this.shadow=new oe(new _c(1,40),new pa({map:oC("rgba(20,12,30,0.85)","rgba(20,12,30,0)"),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.renderOrder=2,this.root.add(this.shadow)}async load(t){const n=Object.keys(cc);let a=0;await Promise.all(n.map(async l=>{this.img[l]=await sS(cc[l]),a++,t?.(a/n.length)}));const o=l=>{if(l==="rig")return this.rigTex;const u=new $n(this.img[l]);return u.colorSpace=kn,u.anisotropy=4,u.needsUpdate=!0,u};for(const l of["rig","back","sit","lookup","walk"]){const u=Xp[l],f=o(l),d=new na(u.H*u.aspect,u.H);d.translate(0,u.H*(.5-u.foot),0);const p=new oe(d,Gm(f,u.tw,u.th,!1));p.castShadow=!0,p.customDepthMaterial=new Ry({depthPacking:e2,map:f,alphaTest:.5,side:Xn}),p.renderOrder=4,p.visible=!1,this.group.add(p),this.meshes[l]=p;const g=new oe(d,Gm(f,u.tw,u.th,!0));g.scale.y=-1,g.renderOrder=1,g.visible=!1,this.reflGroup.add(g),this.refl[l]=g}this.ready=!0}drawRig(t){const n=[0,t.breathe],a=iS(n,t.R,t.L);this.lastPose=a;const o=[t.R[0],t.R[1],t.L[0],t.L[1]].map(d=>d.toFixed(1)).join(",")+"|"+t.face.emotion+t.face.strength.toFixed(2)+"|"+(t.face.mouth??-1).toFixed(2)+"|"+aS(t.face).eye.toFixed(2)+"|"+t.breathe.toFixed(2)+"|"+(Math.sin(t.face.time*3)**2).toFixed(1);if(o===this.lastKey)return;this.lastKey=o;const l=this.ctx,u=this.img;l.clearRect(0,0,si.w,si.h);const f=d=>{const p=si.chains[d],g=a[d];kp(l,u[d+"_upper"],p.root,p.joint,g.root,g.joint),kp(l,u[d+"_lower"],p.joint,p.end,g.joint,g.end),kp(l,u[d+"_end"],p.end,p.tip,g.end,g.tip)};f("leg_R"),f("leg_L"),l.drawImage(u.body,n[0],n[1]),f("arm_R"),f("arm_L"),l.save(),l.translate(n[0],n[1]),aC(l,u,t.face),l.restore(),this.rigTex.needsUpdate=!0}handWorld(t){const n=Xp.rig,a=this.lastPose;if(!a)return t.set(0,1,0);const o=(a.arm_R.end[0]+a.arm_L.end[0]+a.arm_R.tip[0]+a.arm_L.tip[0])/4,l=(a.arm_R.end[1]+a.arm_L.end[1]+a.arm_R.tip[1]+a.arm_L.tip[1])/4;return t.set((o-si.w/2)/si.h*n.H,(si.ground-l)/si.h*n.H,.06),this.root.updateMatrixWorld(!0),this.meshes.rig.localToWorld(t)}tipWorld(t,n){const a=Xp.rig,o=this.lastPose;if(!o)return n.set(0,1.5,0);const l=o[t].tip;return n.set((l[0]-si.w/2)/si.h*a.H,(si.ground-l[1])/si.h*a.H,.08),this.root.updateMatrixWorld(!0),this.meshes.rig.localToWorld(n)}update(t,n){if(!this.ready||(this.root.visible=t.visible&&t.opacity>.005,!this.root.visible))return;for(const T of["rig","back","sit","lookup","walk"])this.meshes[T].visible=T===t.pose,this.refl[T].visible=T===t.pose&&t.reflect>.01;t.pose==="rig"&&this.drawRig(t);const a=t.shiver?Math.sin(t.time*43)*.007*t.shiver:0,o=t.pose==="walk"?Math.abs(Math.sin(t.time*4.8))*.036:0,l=t.pose==="walk"?Math.sin(t.time*4.8)*.025:0,u=t.x+a,f=t.y-t.dip*.07+o,d=t.z;this.group.position.set(u,f,d),this.reflGroup.position.set(u,t.y,d);const p=Math.atan2(n.position.x-t.x,n.position.z-t.z);let g=0;if(t.billboardFull){const T=Math.hypot(n.position.x-t.x,n.position.z-t.z);g=-Math.min(1,Math.max(0,Math.atan2(n.position.y-(t.y+1.1),T)))}this.group.rotation.set(g-t.dip*.2,p,l),this.reflGroup.rotation.set(0,p,-l);const v=t.pose==="rig"?1:1+.004*Math.sin(t.time*1.8),_=t.flipX?-1:1;this.group.scale.set(_,v,1),this.reflGroup.scale.set(_,1,1);const x=(T,S)=>{const y=T.material.uniforms;y.uTint.value.copy(t.tint),y.uRim.value.copy(t.rim),y.uRimK.value=t.rimK,y.uDesat.value=t.desat,y.uSil.value=t.sil,y.uOpacity.value=S,y.uTime.value=t.time,y.uSway.value=t.pose==="rig"?0:t.sway};x(this.meshes[t.pose],t.opacity),t.reflect>.01&&x(this.refl[t.pose],t.reflect*t.opacity);const E=t.pose==="sit"?1.05:.78;this.shadow.position.set(t.x,t.y+.012,t.z+.05),this.shadow.scale.set(E,E*.42,1),this.shadow.material.opacity=t.shadowK*t.opacity}}class cC{constructor(t,n,a){this.url=t,this.H=n,this.foot=a,this.root.rotation.order="YXZ",this.root.visible=!1}url;H;foot;root=new zn;mesh=null;ready=!1;async load(){const t=await sS(this.url),n=new $n(t);n.colorSpace=kn,n.anisotropy=4,n.needsUpdate=!0;const a=t.width/t.height,o=new na(this.H*a,this.H);o.translate(0,this.H*(.5-this.foot),0),this.mesh=new oe(o,Gm(n,t.width,t.height,!1)),this.mesh.renderOrder=4,this.root.add(this.mesh),this.ready=!0}update(t,n){if(!this.ready||!this.mesh||(this.root.visible=t.visible&&t.opacity>.005,!this.root.visible))return;this.root.position.set(t.x,t.y,t.z);const a=Math.atan2(n.position.x-t.x,n.position.z-t.z);this.root.rotation.set(0,a,-t.lean*.16),this.root.scale.set(1,1+.012*Math.sin(t.time*2.1),1);const o=this.mesh.material.uniforms;o.uTint.value.copy(t.tint),o.uRim.value.copy(t.rim),o.uRimK.value=t.rimK,o.uDesat.value=t.desat,o.uSil.value=t.sil,o.uOpacity.value=t.opacity,o.uTime.value=t.time,o.uSway.value=0}}const vr=[233.08,261.63,293.66,349.23,392,466.16,523.25,587.33,698.46,783.99,932.33,1046.5,1174.66,1396.91,1567.98],qt={Bb2:116.54,Eb3:155.56,F3:174.61,Bb3:233.08,D4:293.66,Eb4:311.13,F4:349.23,G4:392,Bb4:466.16,C5:523.25,D5:587.33,F5:698.46,G5:783.99,Bb5:932.33,C6:1046.5,D6:1174.66,F6:1396.91};class uC{ctx=null;master;music;sfx;verb;buffer=null;src=null;noise=null;streamDest=null;startCtx=0;startOff=0;next=0;live=new Set;env=new Float32Array(1);cues=[];playing=!1;duration=78.878;onEnded=null;async init(t,n){const a=new AudioContext;this.ctx=a,this.master=a.createGain(),this.master.gain.value=.95,this.master.connect(a.destination),this.music=a.createGain(),this.music.gain.value=.9,this.music.connect(this.master),this.sfx=a.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master);const o=a.createConvolver();o.buffer=this.impulse(2.6),this.verb=a.createGain(),this.verb.gain.value=.42,this.sfx.connect(this.verb),this.verb.connect(o),o.connect(this.master),n?.(.1,"正在读取 年轮.WAV …");const l=await fetch(t);if(!l.ok)throw new Error(`资源加载失败：${l.status}`);const u=await l.arrayBuffer();n?.(.5,"正在解码音频 …"),this.buffer=await a.decodeAudioData(u),this.duration=this.buffer.duration;const f=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=f.getChannelData(0);for(let p=0;p<d.length;p++)d[p]=Math.random()*2-1;this.noise=f,n?.(.75,"正在分析人声包络（口型同步）…"),await this.analyzeVocal(),this.buildCues(),n?.(1,"就绪")}impulse(t){const n=this.ctx,a=Math.floor(n.sampleRate*t),o=n.createBuffer(2,a,n.sampleRate);for(let l=0;l<2;l++){const u=o.getChannelData(l);for(let f=0;f<a;f++)u[f]=(Math.random()*2-1)*Math.pow(1-f/a,3.2)*(f<200?f/200:1)}return o}async analyzeVocal(){if(!this.buffer)return;const t=16e3,n=new OfflineAudioContext(1,Math.ceil(this.buffer.duration*t),t),a=n.createBufferSource();a.buffer=this.buffer;const o=n.createBiquadFilter();o.type="highpass",o.frequency.value=220;const l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=2800,a.connect(o),o.connect(l),l.connect(n.destination),a.start();const f=(await n.startRendering()).getChannelData(0),d=60,p=Math.floor(this.buffer.duration*d),g=new Float32Array(p);for(let A=0;A<p;A++){const U=Math.floor(A/d*t);let N=0,P=0;for(let O=U-200;O<U+200;O+=2)O>=0&&O<f.length&&(N+=f[O]*f[O],P++);g[A]=Math.sqrt(N/Math.max(1,P))}const v=Array.from(g).sort((A,U)=>A-U),_=v[Math.floor(v.length*.96)]||1,x=new Float32Array(p);let E=0;for(let A=0;A<p;A++){const U=Math.min(1,g[A]/_);E=U>E?E+(U-E)*.55:E+(U-E)*.18,x[A]=E}const T=24,S=new Float32Array(p);let y=0;for(let A=0;A<Math.min(p,T);A++)y+=x[A];for(let A=0;A<p;A++){const U=A-T-1,N=A+T;N<p&&(y+=x[N]),U>=0&&(y-=x[U]);const P=Math.min(p-1,N)-Math.max(0,U+1)+1,O=y/Math.max(1,P);S[A]=Math.max(0,Math.min(1,(x[A]-O)/.16+.36))}this.env=S}vocal(t){const n=Math.floor(t*60);return n>=0&&n<this.env.length?this.env[n]:0}getStream(){return this.streamDest||(this.streamDest=this.ctx.createMediaStreamDestination(),this.master.connect(this.streamDest)),this.streamDest.stream}track(t,n,a){return t.start(n),t.stop(a),this.live.add(t),t.onended=()=>this.live.delete(t),t}g(t=1){const n=this.ctx.createGain();return n.gain.value=t,n}envl(t,n,a,o,l){t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),n+a),t.gain.exponentialRampToValueAtTime(1e-4,n+a+l)}chime(t,n,a=.05,o=2.2){const l=this.g();l.connect(this.sfx);for(const[u,f,d]of[[1,1,1],[2,.34,.6],[3,.14,.4],[4.07,.07,.25]]){const p=this.ctx.createOscillator();p.type="sine",p.frequency.value=t*u;const g=this.g();this.envl(g,n,.004,a*f,o*d),p.connect(g),g.connect(l),this.track(p,n,n+o*d+.1)}}musicBox(t,n,a=.05){for(const[o,l,u]of[[1,1,1.8],[3,.12,.5],[5.4,.04,.2]]){const f=this.ctx.createOscillator();f.type="sine",f.frequency.value=t*o;const d=this.g();this.envl(d,n,.002,a*l,u),f.connect(d),d.connect(this.sfx),this.track(f,n,n+u+.1)}}pluck(t,n,a=.04,o=.8){const l=this.ctx.createOscillator();l.type="triangle",l.frequency.value=t;const u=this.ctx.createOscillator();u.type="sine",u.frequency.value=t*2;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(t*6,n),f.frequency.exponentialRampToValueAtTime(t*1.5,n+o);const d=this.g();this.envl(d,n,.004,a,o);const p=this.g(.25);l.connect(f),u.connect(p),p.connect(f),f.connect(d),d.connect(this.sfx),this.track(l,n,n+o+.1),this.track(u,n,n+o+.1)}pad(t,n,a,o=.035,l=0){const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=900,u.Q.value=.3;const f=this.g(1e-4),d=Math.max(.05,Math.min(1.4,a*.35)-l);f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(o,n+d),f.gain.setValueAtTime(o,n+Math.max(d,a-l-1.2)),f.gain.exponentialRampToValueAtTime(1e-4,n+Math.max(d+.1,a-l)),u.connect(f),f.connect(this.sfx);for(const p of t)for(const g of[-6,6]){const v=this.ctx.createOscillator();v.type="sawtooth",v.frequency.value=p,v.detune.value=g;const _=this.g(.12);v.connect(_),_.connect(u),this.track(v,n,n+a-l+.2)}}noiseBed(t,n,a,o,l,u=0,f=.7,d=0){const p=this.ctx.createBufferSource();p.buffer=this.noise,p.loop=!0;const g=this.ctx.createBiquadFilter();g.type=a,g.frequency.value=o,g.Q.value=f;const v=this.g(1e-4),_=Math.max(.2,n-u),x=Math.min(1,_*.3);if(v.gain.setValueAtTime(1e-4,t),v.gain.exponentialRampToValueAtTime(l,t+x),v.gain.setValueAtTime(l,t+Math.max(x,_-1)),v.gain.exponentialRampToValueAtTime(1e-4,t+_),p.connect(g),g.connect(v),v.connect(this.sfx),d>0){const E=this.ctx.createOscillator();E.frequency.value=d;const T=this.g(o*.45);E.connect(T),T.connect(g.frequency),this.track(E,t,t+_+.1)}this.track(p,t,t+_+.1)}whoosh(t,n=.5,a=.04,o=!0){const l=this.ctx.createBufferSource();l.buffer=this.noise,l.loop=!0;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.Q.value=1.2,u.frequency.setValueAtTime(o?300:2600,t),u.frequency.exponentialRampToValueAtTime(o?2600:300,t+n);const f=this.g(1e-4);f.gain.setValueAtTime(1e-4,t),f.gain.exponentialRampToValueAtTime(a,t+n*.6),f.gain.exponentialRampToValueAtTime(1e-4,t+n),l.connect(u),u.connect(f),f.connect(this.sfx),this.track(l,t,t+n+.05)}boom(t,n=.15,a=72,o=30,l=1.1){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(a,t),u.frequency.exponentialRampToValueAtTime(o,t+l*.8);const f=this.g();this.envl(f,t,.01,n,l),u.connect(f),f.connect(this.sfx),this.track(u,t,t+l+.1)}thunder(t,n=.08){const a=this.ctx.createBufferSource();a.buffer=this.noise,a.loop=!0;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(260,t),o.frequency.exponentialRampToValueAtTime(90,t+2.6);const l=this.g(1e-4);l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(n,t+.25),l.gain.exponentialRampToValueAtTime(n*.4,t+.8),l.gain.exponentialRampToValueAtTime(n*.7,t+1.1),l.gain.exponentialRampToValueAtTime(1e-4,t+2.8),a.connect(o),o.connect(l),l.connect(this.sfx),this.track(a,t,t+2.9)}heart(t,n=.15){this.boom(t,n,62,38,.24),this.boom(t+.26,n*.7,58,36,.24)}tick(t,n,a=.015){const o=this.ctx.createOscillator();o.type="sine",o.frequency.value=n;const l=this.g();this.envl(l,t,.002,a,.09),o.connect(l),l.connect(this.sfx),this.track(o,t,t+.15)}puff(t,n=.02){const a=this.ctx.createBufferSource();a.buffer=this.noise,a.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.Q.value=.9,o.frequency.setValueAtTime(900,t),o.frequency.exponentialRampToValueAtTime(260,t+.2);const l=this.g();this.envl(l,t,.01,n,.2),a.connect(o),o.connect(l),l.connect(this.sfx),this.track(a,t,t+.25)}paper(t,n=.022){const a=this.ctx.createBufferSource();a.buffer=this.noise,a.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=2600,o.Q.value=.8;const l=this.g(1e-4);for(let u=0;u<4;u++){const f=t+u*.05;l.gain.setValueAtTime(1e-4,f),l.gain.exponentialRampToValueAtTime(n*(1-u*.2),f+.012),l.gain.exponentialRampToValueAtTime(1e-4,f+.045)}a.connect(o),o.connect(l),l.connect(this.sfx),this.track(a,t,t+.3)}bird(t,n=.018){for(let a=0;a<3;a++){const o=t+a*.11,l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(2900+a*180,o),l.frequency.exponentialRampToValueAtTime(4300-a*120,o+.07);const u=this.g();this.envl(u,o,.006,n,.07),l.connect(u),u.connect(this.sfx),this.track(l,o,o+.1)}}crickets(t,n,a,o=0){const l=Math.max(.2,n-o),u=this.ctx.createOscillator();u.type="sine",u.frequency.value=4400;const f=this.ctx.createOscillator();f.type="square",f.frequency.value=28;const d=this.g(.5),p=this.g(0),g=this.ctx.createOscillator();g.type="square",g.frequency.value=1.7;const v=this.g(.5),_=this.g(1e-4);_.gain.setValueAtTime(1e-4,t),_.gain.exponentialRampToValueAtTime(a,t+Math.min(1,l*.3)),_.gain.setValueAtTime(a,t+Math.max(.3,l-1)),_.gain.exponentialRampToValueAtTime(1e-4,t+l),f.connect(d),d.connect(p.gain),g.connect(v),v.connect(p.gain),u.connect(p),p.connect(_),_.connect(this.sfx);for(const x of[u,f,g])this.track(x,t,t+l+.1)}orbTones(t){const n=t+(In.meet-29.83),a=t+(In.part-29.83),o=(f,d)=>{const p=this.ctx.createOscillator();p.type="sine",p.frequency.setValueAtTime(f,t),p.frequency.exponentialRampToValueAtTime(d,n);const g=this.g(1e-4);return g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(.022,t+.5),p.connect(g),g.connect(this.sfx),{o:p,g}},l=o(qt.D5,qt.F5),u=o(qt.Bb5,qt.F5*1.003);l.o.frequency.setValueAtTime(qt.F5,a),l.o.frequency.exponentialRampToValueAtTime(qt.Bb4,a+.9),l.g.gain.setValueAtTime(.022,a),l.g.gain.exponentialRampToValueAtTime(1e-4,a+1),u.g.gain.setValueAtTime(.022,a+.4),u.g.gain.exponentialRampToValueAtTime(1e-4,a+1.5),this.track(l.o,t,a+1.1),this.track(u.o,t,a+1.6)}sparkle(t,n=.02,a=5,o=!0){for(let l=0;l<a;l++)this.chime(vr[o?9+l:14-l]??qt.Bb5,t+l*.06,n,.9)}buildCues(){const t=[],n=(o,l)=>t.push({t:o,run:(u,f)=>l(u,f)}),a=(o,l,u)=>t.push({t:o,dur:l,run:u});a(0,12.9,(o,l,u)=>o.noiseBed(l,12.9,"lowpass",600,.022,u,.5,.08));for(const o of[1.1,3.9,5.6,7.9,10.4,11.8])n(o,(l,u)=>l.bird(u));n(.17,(o,l)=>o.chime(qt.Bb4,l,.03,2.4)),Qy.forEach(o=>n(o,(l,u)=>l.puff(u,.011))),n(2.235,(o,l)=>{o.chime(qt.F5,l,.05,2.6),o.chime(qt.Bb5,l+.02,.025,2)}),n(5.12,(o,l)=>o.whoosh(l,.9,.03)),n(8.702,(o,l)=>o.chime(qt.D5,l,.035,2.2)),n(9.652,(o,l)=>o.chime(qt.Bb4,l,.028,1.8)),n(10.211,(o,l)=>{o.boom(l,.09,110,70,.9),o.chime(qt.F4,l+.02,.04,2.6)}),n(12.965,(o,l)=>o.whoosh(l,3.1,.045));{let o=12.97,l=.42;for(;o<16;)n(o,(f,d)=>f.tick(d,2600,.016)),o+=l,l=Math.max(.07,l*.84)}n(15,(o,l)=>o.noiseBed(l,1,"bandpass",3e3,.03)),n(16.117,(o,l)=>o.pad([qt.Eb3,qt.Bb3,qt.G4],l,3.6,.03)),n(18.065,(o,l)=>{o.pad([qt.Bb2,qt.F3],l,2.4,.035),o.chime(qt.F4,l,.03,2.4)}),a(19.55,6.4,(o,l,u)=>o.noiseBed(l,6.4,"bandpass",380,.03,u,.7,.12)),n(19.57,(o,l)=>o.chime(qt.Bb5,l,.045,3)),n(21.31,(o,l)=>o.pluck(qt.F5,l,.03,1.4)),n(23.29,(o,l)=>{[qt.Bb4,qt.C5,qt.D5,qt.F5,qt.G5,qt.Bb5].forEach((u,f)=>o.chime(u,l+f*.11,.035,1.8)),o.pad([qt.Bb3,qt.F4,qt.D5],l,2.6,.025)}),n(25.984,(o,l)=>o.thunder(l,.08)),a(25.984,6.7,(o,l,u)=>o.noiseBed(l,6.7,"lowpass",700,.028,u,.5,.15));for(const o of[26.883,28.23])n(o,(l,u)=>l.whoosh(u,1.1,.04));n(29.83,(o,l)=>o.orbTones(l)),n(In.meet,(o,l)=>{o.chime(qt.F5,l,.03,1.6),o.chime(qt.Bb5,l+.03,.02,1.4)}),n(In.part,(o,l)=>{o.pluck(qt.G5,l,.04,.7),o.whoosh(l,.55,.022,!1)}),a(32.62,8,(o,l,u)=>o.noiseBed(l,8,"highpass",1400,.045,u,.5)),n(32.8,(o,l)=>o.thunder(l,.065)),n(34.778,(o,l)=>o.heart(l,.15)),n(36.821,(o,l)=>o.pluck(qt.Bb3,l,.055,1.8)),n(39.1,(o,l)=>o.noiseBed(l,2.8,"bandpass",2200,.026)),xc.forEach((o,l)=>{l%4===0&&n(o.pop,(u,f)=>u.pluck(vr[8+l/4%7],f,.02,.5))});for(const o of[40.6,41.9,43.2])n(o,(l,u)=>l.bird(u,.016));a(42.326,6.5,(o,l,u)=>o.crickets(l,6.5,.012,u)),n(44.327,(o,l)=>o.chime(qt.G5,l,.04,2)),n(45.95,(o,l)=>{o.boom(l,.05,180,120,.25),o.pad([qt.Bb2,qt.F3],l,2.6,.025)}),n(46.852,(o,l)=>{[qt.Bb5,qt.D6,qt.F6].forEach((u,f)=>o.chime(u,l+f*.07,.028,1.6))}),n(48.81,(o,l)=>{o.whoosh(l,.45,.05,!0),o.sparkle(l,.012,4,!0)}),n(49.255,(o,l)=>{o.boom(l,.2),[qt.Bb5,qt.D6,qt.F6].forEach(u=>o.chime(u,l,.045,3))});for(let o=0;o<lc;o++)n(Xy(o),(l,u)=>l.tick(u,vr[o%vr.length]*2,.018));a(51.378,21.1,(o,l,u)=>o.pad([qt.Bb2,qt.F3,qt.Bb3],l,21.1,.018,u)),a(51.4,21,(o,l,u)=>o.crickets(l,21,.006,u)),zo.forEach((o,l)=>n(o,(u,f)=>u.chime([qt.Bb5,qt.C6,qt.D6][l],f,.055,2))),n(55.182,(o,l)=>o.pluck(qt.F4,l,.035,1)),n(ma.appear,(o,l)=>o.sparkle(l,.022,5,!0)),n(ma.sink,(o,l)=>o.boom(l,.12,130,40,.6)),n(ma.sealed,(o,l)=>{o.chime(qt.Bb4,l,.045,2.4),o.chime(qt.F5,l+.04,.03,2)});for(let o=0;o<S0;o++)n(Wy(o),(l,u)=>l.tick(u,vr[o*3%vr.length]*2,.011));n(Of,(o,l)=>{o.boom(l,.07,95,60,.3),o.noiseBed(l,.08,"highpass",1800,.05),o.chime(qt.D5,l+.02,.035,2)});for(const o of M0)n(o,(l,u)=>l.chime(qt.G4,u,.03,1.4));b0.forEach(o=>n(o.spawn,(l,u)=>l.paper(u))),n(68.313,(o,l)=>o.chime(qt.D5,l,.04,2.2)),n(69.371,(o,l)=>o.pad([qt.Bb3,qt.D4,qt.F4,qt.C5],l,3.2,.04)),Pf.forEach((o,l)=>n(o.spawn,(u,f)=>u.tick(f,vr[9+l%6],.01))),n(ga.appear,(o,l)=>o.sparkle(l,.02,4,!0)),n(ga.flash,(o,l)=>{o.chime(qt.Bb5,l,.05,2.6),o.chime(qt.F6,l+.03,.03,2),o.boom(l,.06)}),n(ga.broken,(o,l)=>{o.whoosh(l,.9,.032,!1),o.chime(qt.Eb4,l+.04,.032,2)}),Pf.forEach(o=>n(o.out,(l,u)=>l.puff(u,.018))),a(74.356,4.5,(o,l,u)=>{o.noiseBed(l,4.5,"lowpass",160,.012,u,.4)}),n(76.231,(o,l)=>o.musicBox(qt.Bb5,l,.05)),n(77.195,(o,l)=>{[qt.F5,qt.D5,qt.Bb4].forEach((u,f)=>o.musicBox(u,l+f*.38,.045)),o.pluck(qt.Bb2,l,.035,2.2)}),n(.3,(o,l)=>o.noiseBed(l,1.7,"bandpass",5200,.011)),n(Bo.print,(o,l)=>o.chime(qt.D6,l,.022,1.3)),n(os.flow+.05,(o,l)=>o.sparkle(l,.012,4,!1)),n(os.trunk+.1,(o,l)=>o.sparkle(l,.01,5,!0));for(const o of[.02,.15,.29,.44])n(Fo+o,(l,u)=>l.tick(u,1850,.011));n(jn.push+.02,(o,l)=>o.musicBox(qt.F6,l,.016)),n(jn.back+.18,(o,l)=>o.musicBox(qt.D6,l,.011)),n(jn.lift,(o,l)=>{o.paper(l,.02),o.whoosh(l,.6,.016)}),n(jn.land,(o,l)=>o.puff(l,.014)),n(37.75,(o,l)=>o.chime(qt.Bb5,l,.024,2.4)),t.sort((o,l)=>o.t-l.t),this.cues=t}schedule(t){if(!this.ctx||!this.playing)return;const n=this.ctx.currentTime;for(;this.next<this.cues.length&&this.cues[this.next].t<t+.15;){const a=this.cues[this.next++],o=this.startCtx+(a.t-this.startOff);o<n-.06||a.run(this,Math.max(o,n),0)}}silenceSfx(){for(const t of this.live)try{t.stop()}catch{}this.live.clear()}async play(t){if(!this.ctx||!this.buffer)return;await this.ctx.resume(),this.stopSrc(),this.silenceSfx();const n=Math.max(0,Math.min(t??this.startOff,this.duration-.05)),a=this.ctx.createBufferSource();a.buffer=this.buffer,a.connect(this.music);const o=this.ctx.currentTime+.03;a.start(o,n),this.startCtx=o,this.startOff=n,this.src=a,this.playing=!0,this.next=this.cues.findIndex(l=>l.t>=n),this.next<0&&(this.next=this.cues.length);for(const l of this.cues)l.dur&&l.t<n&&n<l.t+l.dur-.3&&l.run(this,o,n-l.t);a.onended=()=>{this.src===a&&this.playing&&(this.playing=!1,this.startOff=this.duration,this.onEnded?.())}}pause(){this.playing&&(this.startOff=this.getT(),this.stopSrc(),this.silenceSfx(),this.playing=!1)}stopSrc(){if(this.src){this.src.onended=null;try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}}seek(t){const n=this.playing;this.stopSrc(),this.silenceSfx(),this.playing=!1,this.startOff=Math.max(0,Math.min(t,this.duration)),n&&this.play(this.startOff)}getT(){return this.ctx?this.playing?Math.max(0,Math.min(this.duration,this.startOff+(this.ctx.currentTime-this.startCtx))):this.startOff:0}selfTest(){const t=[];if(!this.ctx)return{cues:0,errors:["no ctx"],vocalMean:0,vocalP90:0};const n=this.sfx.gain.value;this.sfx.gain.value=0;const a=this.ctx.currentTime+.3;for(const u of this.cues)try{u.run(this,a,u.dur?u.dur*.4:0)}catch(f){t.push(u.t.toFixed(3)+" "+String(f))}this.silenceSfx(),this.sfx.gain.value=n;const o=Array.from(this.env).sort((u,f)=>u-f),l=o.reduce((u,f)=>u+f,0)/Math.max(1,o.length);return{cues:this.cues.length,errors:t,vocalMean:l,vocalP90:o[Math.floor(o.length*.9)]??0}}setMusic(t){this.music&&(this.music.gain.value=t)}setSfx(t){this.sfx&&(this.sfx.gain.value=t)}}const hn=new uC,as=78.878,yc=[{i:0,text:"圆圈勾勒成指纹",t:.15,end:3.168,words:[{w:"圆圈",t:.17,d:.799,emph:!1},{w:"勾勒",t:.969,d:.86,emph:!1},{w:"成",t:1.829,d:.406,emph:!1},{w:"指纹",t:2.235,d:.833,emph:!0}]},{i:1,text:"印在我的嘴唇",t:3.168,end:6.491,words:[{w:"印",t:3.188,d:.498,emph:!1},{w:"在",t:3.686,d:.47,emph:!1},{w:"我的",t:4.156,d:.964,emph:!1},{w:"嘴唇",t:5.12,d:1.271,emph:!0}]},{i:2,text:"回忆苦涩的吻痕",t:6.491,end:9.632,words:[{w:"回忆",t:6.511,d:.827,emph:!1},{w:"苦涩",t:7.338,d:.853,emph:!1},{w:"的",t:8.191,d:.511,emph:!1},{w:"吻痕",t:8.702,d:.83,emph:!0}]},{i:3,text:"是树根",t:9.632,end:12.965,words:[{w:"是",t:9.652,d:.559,emph:!1},{w:"树根",t:10.211,d:2.654,emph:!0}]},{i:4,text:"春去秋来的茂盛",t:12.965,end:16.117,words:[{w:"春去秋来",t:12.985,d:1.713,emph:!0},{w:"的",t:14.698,d:.453,emph:!1},{w:"茂盛",t:15.151,d:.866,emph:!1}]},{i:5,text:"却遮住了黄昏",t:16.117,end:19.55,words:[{w:"却",t:16.137,d:.518,emph:!1},{w:"遮住",t:16.655,d:.975,emph:!1},{w:"了",t:17.63,d:.435,emph:!1},{w:"黄昏",t:18.065,d:1.385,emph:!0}]},{i:6,text:"寒夜剩我一个人",t:19.55,end:22.742,words:[{w:"寒夜",t:19.57,d:.846,emph:!0},{w:"剩",t:20.416,d:.476,emph:!1},{w:"我",t:20.892,d:.418,emph:!1},{w:"一个",t:21.31,d:.848,emph:!1},{w:"人",t:22.158,d:.484,emph:!1}]},{i:7,text:"等清晨",t:22.742,end:25.984,words:[{w:"等",t:22.762,d:.528,emph:!1},{w:"清晨",t:23.29,d:2.594,emph:!0}]},{i:8,text:"世间最毒的仇恨",t:25.984,end:29.287,words:[{w:"世间",t:26.004,d:.879,emph:!1},{w:"最毒",t:26.883,d:.882,emph:!1},{w:"的",t:27.765,d:.465,emph:!1},{w:"仇恨",t:28.23,d:.957,emph:!0}]},{i:9,text:"是有缘却无分",t:29.287,end:32.589,words:[{w:"是",t:29.307,d:.525,emph:!1},{w:"有缘",t:29.832,d:.865,emph:!1},{w:"却",t:30.697,d:.493,emph:!1},{w:"无分",t:31.19,d:1.299,emph:!0}]},{i:10,text:"可惜你从未心疼",t:32.589,end:35.821,words:[{w:"可惜",t:32.609,d:.921,emph:!1},{w:"你",t:33.53,d:.464,emph:!1},{w:"从未",t:33.994,d:.784,emph:!1},{w:"心疼",t:34.778,d:.943,emph:!0}]},{i:11,text:"我的笨",t:35.821,end:39.053,words:[{w:"我的",t:35.841,d:.98,emph:!1},{w:"笨",t:36.821,d:2.132,emph:!1}]},{i:12,text:"荒草丛生的青春",t:39.053,end:42.326,words:[{w:"荒草",t:39.073,d:.883,emph:!0},{w:"丛生",t:39.956,d:.929,emph:!1},{w:"的",t:40.885,d:.452,emph:!1},{w:"青春",t:41.337,d:.889,emph:!1}]},{i:13,text:"倒也过的安稳",t:42.326,end:45.538,words:[{w:"倒也",t:42.346,d:1.006,emph:!1},{w:"过的",t:43.352,d:.975,emph:!1},{w:"安稳",t:44.327,d:1.111,emph:!0}]},{i:14,text:"代替你陪着我的",t:45.538,end:48.81,words:[{w:"代替",t:45.558,d:.888,emph:!1},{w:"你",t:46.446,d:.406,emph:!1},{w:"陪着",t:46.852,d:.964,emph:!0},{w:"我",t:47.816,d:.406,emph:!1},{w:"的",t:48.222,d:.488,emph:!1}]},{i:15,text:"是年轮",t:48.81,end:51.378,words:[{w:"是",t:48.83,d:.425,emph:!1},{w:"年轮",t:49.255,d:2.023,emph:!0}]},{i:16,text:"数着一圈圈年轮",t:51.378,end:54.69,words:[{w:"数着",t:51.398,d:.922,emph:!1},{w:"一圈圈",t:52.32,d:1.295,emph:!0},{w:"年轮",t:53.615,d:.975,emph:!1}]},{i:17,text:"我认真",t:54.69,end:56.362,words:[{w:"我",t:54.71,d:.472,emph:!1},{w:"认真",t:55.182,d:1.08,emph:!0}]},{i:18,text:"将心事都封存",t:56.362,end:59.473,words:[{w:"将",t:56.382,d:.466,emph:!1},{w:"心事",t:56.848,d:.964,emph:!1},{w:"都",t:57.812,d:.546,emph:!1},{w:"封存",t:58.358,d:1.015,emph:!0}]},{i:19,text:"密密麻麻是我的自尊",t:59.473,end:64.397,words:[{w:"密密麻麻",t:59.493,d:1.883,emph:!1},{w:"是",t:61.376,d:.488,emph:!1},{w:"我的",t:61.864,d:1.05,emph:!1},{w:"自尊",t:62.914,d:1.383,emph:!0}]},{i:20,text:"修改一次次离分",t:64.397,end:67.8,words:[{w:"修改",t:64.417,d:.93,emph:!1},{w:"一次次",t:65.347,d:1.416,emph:!1},{w:"离分",t:66.763,d:.937,emph:!0}]},{i:21,text:"我承认",t:67.8,end:69.371,words:[{w:"我",t:67.82,d:.493,emph:!1},{w:"承认",t:68.313,d:.958,emph:!0}]},{i:22,text:"曾幻想过永恒",t:69.371,end:72.472,words:[{w:"曾",t:69.391,d:.46,emph:!1},{w:"幻想",t:69.851,d:.964,emph:!1},{w:"过",t:70.815,d:.563,emph:!1},{w:"永恒",t:71.378,d:.994,emph:!0}]},{i:23,text:"可惜从没人陪我演这剧本",t:72.472,end:78.3,words:[{w:"可惜",t:72.492,d:.982,emph:!1},{w:"从",t:73.474,d:.882,emph:!1},{w:"没人",t:74.356,d:.981,emph:!1},{w:"陪",t:75.337,d:.436,emph:!1},{w:"我",t:75.773,d:.458,emph:!1},{w:"演",t:76.231,d:.528,emph:!1},{w:"这",t:76.759,d:.436,emph:!1},{w:"剧本",t:77.195,d:1.005,emph:!0}]}],N1='"Noto Serif SC","Source Han Serif SC","Songti SC","STSong",serif',fC='"ZCOOL XiaoWei","Noto Serif SC","Source Han Serif SC","Songti SC",serif',jl=s=>{const t=Math.min(1,Math.max(0,s));return t*t*(3-2*t)};class hC{canvas;ctx;w=1280;h=720;constructor(t,n,a){this.canvas=t,this.ctx=t.getContext("2d"),this.resize(n,a)}resize(t,n){this.w=t,this.h=n,this.canvas.width=t,this.canvas.height=n}base(t,n){const{ctx:a,w:o,h:l}=this;a.save(),a.globalAlpha=Math.max(0,Math.min(1,n)),a.shadowBlur=0,a.drawImage(t,0,0,o,l),a.restore()}overlay(t){const{ctx:n,h:a}=this;n.globalAlpha=1,n.shadowBlur=0;const o=Math.round(a*.058);this.titles(t),this.subtitle(t,o)}draw(t,n){this.base(t,1),this.overlay(n)}subtitle(t,n){const a=yc.find(T=>t>=T.t-.3&&t<T.end+.05);if(!a)return;const{ctx:o,w:l,h:u}=this,f=Math.round(u*.047);o.font=`700 ${f}px ${N1}`,o.textBaseline="alphabetic";const d=f*.1,p=a.words.map(T=>o.measureText(T.w).width),g=p.reduce((T,S)=>T+S,0)+d*(a.words.length-1);let v=(l-g)/2;const _=u-n-f*.85,x=jl((t-(a.t-.3))/.3)*(1-jl((t-(a.end-.15))/.2)),E=o.createLinearGradient(0,_-f,0,_+f*.2);E.addColorStop(0,"#fff8e6"),E.addColorStop(1,"#ffc98a"),o.save(),o.globalAlpha=x,a.words.forEach((T,S)=>{o.shadowColor="rgba(0,0,0,0.68)",o.shadowBlur=f*.38,o.fillStyle="rgba(255,255,255,0.45)",o.fillText(T.w,v,_);const y=Math.min(.9,Math.max(.22,T.d*.8)),A=Math.min(1,Math.max(0,(t-T.t)/y));A>0&&(o.save(),o.beginPath(),o.rect(v-2,_-f*1.25,p[S]*A+2,f*1.7),o.clip(),o.shadowColor=T.emph?"rgba(255,184,110,0.95)":"rgba(255,190,120,0.72)",o.shadowBlur=f*(T.emph?.72:.45),o.fillStyle=E,o.fillText(T.w,v,_),o.restore()),v+=p[S]+d}),o.restore()}titles(t){const{ctx:n,w:a,h:o}=this,l=jl((t-.2)/.6)*(1-jl((t-2.35)/.7));l>.002&&this.card("年  轮","本 鲸 · 软 3D MV",l,o*.41,o*.12);const u=jl((t-77.55)/.8);u>.002&&(n.save(),n.globalAlpha=u*.35,n.fillStyle="#000",n.fillRect(0,0,a,o),n.restore(),this.card("年  轮","— 完 —",u,o*.43,o*.085))}card(t,n,a,o,l){const{ctx:u,w:f,h:d}=this;u.save(),u.globalAlpha=a,u.textAlign="center",u.textBaseline="middle",u.font=`400 ${Math.round(l)}px ${fC}`,u.shadowColor="rgba(255,214,160,0.6)",u.shadowBlur=l*.38,u.fillStyle="#fff6e8",u.fillText(t,f/2,o),u.shadowBlur=0,u.strokeStyle="rgba(255,236,210,0.58)",u.lineWidth=Math.max(1,d/720);const p=l*1.6;u.beginPath(),u.moveTo(f/2-p,o+l*.62),u.lineTo(f/2-l*.12,o+l*.62),u.moveTo(f/2+l*.12,o+l*.62),u.lineTo(f/2+p,o+l*.62),u.stroke(),u.fillStyle="rgba(255,240,220,0.92)",u.font=`700 ${Math.round(d*.026)}px ${N1}`,u.fillText(n,f/2,o+l*.62),u.restore()}}const Hm=""+new URL("noto-serif-sc-700-sub-CjqYLVyc.ttf",import.meta.url).href,rS=""+new URL("zcool-xiaowei-sub-iaQl64Oo.ttf",import.meta.url).href,D1={noto:Hm,zcool:rS};let L1=!1;async function dC(){if(L1)return;const s=[new FontFace("Noto Serif SC",`url(${Hm})`,{weight:"600",style:"normal"}),new FontFace("Noto Serif SC",`url(${Hm})`,{weight:"700",style:"normal"}),new FontFace("ZCOOL XiaoWei",`url(${rS})`,{weight:"400",style:"normal"})];await Promise.all(s.map(async t=>{await t.load(),document.fonts.add(t)})),await document.fonts.ready,L1=!0}const pC={skyTop:"#8fbbe6",skyBot:"#f7e6da",sunGlow:"#ffe1bf",sunGlowK:.7,fog:"#e6dbd3",fogDensity:.017,ground:"#b4cf9c",canopy:"#f3bccb",canopyGlow:0,trunk:"#9a7d6b",grass:"#b9c97a",hemiSky:"#fff1e2",hemiGnd:"#8f7a6a",hemiInt:1.15,sunColor:"#fff0dc",sunInt:2.2,sunAz:125,sunEl:38,starK:0,moonK:0,cloudK:.7,cloudColor:"#ffffff",petalK:0,leafK:0,snowK:0,rainK:0,fireflyK:0,fireflyColor:"#ffe9a8",dustK:.3,dustColor:"#fff0d0",bokehK:0,bokehColor:"#ffd9b0",ringK:.12,ringColor:"#ffe0b0",godRayK:.3,lampK:0,bloom:.34,vignette:.5,warmth:.3,grain:.5,exposure:.88,charTint:"#ffffff",rimColor:"#ffe6c4",rimK:.15,desat:0},hi=(s,t=pC)=>({...t,...s}),U1=hi({petalK:.9,godRayK:.45,ringK:.14,bokehK:.06,lampK:0}),O1=hi({skyTop:"#5c5288",skyBot:"#f6a983",sunGlow:"#ff9a66",sunGlowK:1.25,fog:"#c39a98",fogDensity:.026,ground:"#8f7a6e",canopy:"#b9774e",trunk:"#6f5648",hemiSky:"#e3b2a8",hemiGnd:"#4f4048",hemiInt:.8,sunColor:"#ffa070",sunInt:1.7,sunAz:191,sunEl:7,leafK:.25,dustK:.5,dustColor:"#ffc89a",godRayK:.4,lampK:0,bloom:.55,vignette:.6,warmth:.55,charTint:"#c9a8b6",rimColor:"#ffb27a",rimK:.95,ringK:.08,cloudColor:"#ffc0a8"}),Wp=hi({skyTop:"#8e93ad",skyBot:"#cfc9d3",sunGlow:"#d8d4e0",sunGlowK:.15,fog:"#bbb7c6",fogDensity:.03,ground:"#93a08a",canopy:"#7a937c",trunk:"#6c5e58",hemiSky:"#d3d3df",hemiGnd:"#6a6870",hemiInt:1,sunColor:"#e0e0ea",sunInt:.6,sunAz:160,sunEl:40,cloudK:1,cloudColor:"#a9a6b8",leafK:.45,dustK:0,lampK:.5,ringK:.06,ringColor:"#c8d0ff",godRayK:0,bloom:.35,vignette:.55,warmth:.05,charTint:"#dcdde8",rimK:0,desat:.22}),qp=hi({skyTop:"#0a1029",skyBot:"#202d52",sunGlow:"#3a5a9a",sunGlowK:.2,fog:"#18213c",fogDensity:.028,ground:"#222a3f",canopy:"#33485a",trunk:"#6a5548",hemiSky:"#4c628f",hemiGnd:"#1a1f2e",hemiInt:.75,sunColor:"#8fa8e0",sunInt:.6,sunAz:200,sunEl:35,starK:1,moonK:.7,cloudK:.12,cloudColor:"#3d4a70",fireflyK:.6,fireflyColor:"#a8ffe0",dustK:.2,dustColor:"#bfe8ff",ringK:.5,ringColor:"#ffd59a",godRayK:0,lampK:0,bokehK:.06,bokehColor:"#ffd59a",bloom:.55,vignette:.62,warmth:.15,charTint:"#c9d3f0",rimColor:"#ffd59a",rimK:.55}),Vm={mist:hi({skyTop:"#bfb2d6",skyBot:"#f3ddd3",sunGlow:"#ffe0c8",sunGlowK:.6,fog:"#ddcfd0",fogDensity:.022,ground:"#aebd98",canopy:"#eab5c4",petalK:.55,cloudK:.9,cloudColor:"#fff6f0",dustK:.4,ringK:.18,godRayK:.3,lampK:.35,bloom:.38,warmth:.32,sunAz:150,sunEl:22,exposure:.84}),spring:U1,memory:hi({desat:.08,bloom:.38,bokehK:.12,fogDensity:.02,warmth:.42,lampK:.45,charTint:"#fff4ea",rimK:.18,rimColor:"#ffe8c8",vignette:.58},U1),summer:hi({skyTop:"#86bfe6",skyBot:"#eef6ef",sunGlow:"#fff2d6",fog:"#e2efe6",fogDensity:.018,ground:"#9cc887",canopy:"#82c27c",sunAz:185,sunEl:62,sunInt:2.5,petalK:.1,ringK:.08,godRayK:.25,cloudK:.85,lampK:0}),autumn:hi({skyTop:"#e2a57c",skyBot:"#f6dcbc",sunGlow:"#ffcf98",sunGlowK:.8,fog:"#e6c6a6",fogDensity:.014,exposure:.85,ground:"#cdb07a",canopy:"#e7a24c",trunk:"#8a6a55",leafK:1,sunAz:245,sunEl:26,sunColor:"#ffe0b4",warmth:.5,grass:"#d1b06a",ringK:.12,godRayK:.5,lampK:0}),dusk:O1,dusk2:hi({skyTop:"#3f3a6e",skyBot:"#d98a86",sunGlow:"#e07a8a",sunGlowK:.7,sunEl:1,sunInt:.9,fog:"#8f7590",hemiInt:.65,lampK:.95,charTint:"#a996b6",rimColor:"#ff9a8a",rimK:.6,godRayK:0},O1),night:hi({skyTop:"#0e1531",skyBot:"#2d3b61",sunGlow:"#5d74b8",sunGlowK:.25,fog:"#27324f",fogDensity:.03,ground:"#c5d1e6",canopy:"#dfe7f4",canopyGlow:.05,trunk:"#4f475a",hemiSky:"#6c80b4",hemiGnd:"#2a3044",hemiInt:.75,sunColor:"#9fb6ea",sunInt:.65,sunAz:210,sunEl:32,starK:1,moonK:.9,cloudK:.15,cloudColor:"#5d6a92",snowK:1,dustK:0,ringK:.1,lampK:1,ringColor:"#b8d4ff",godRayK:0,bloom:.5,vignette:.66,warmth:.08,charTint:"#aebde4",rimColor:"#a8c8ff",rimK:.45,grass:"#8fa0b8"}),dawn:hi({skyTop:"#7183b8",skyBot:"#ffd0a8",sunGlow:"#ffcf9a",sunGlowK:1.15,fog:"#e3c8c2",fogDensity:.026,ground:"#e4e0ea",canopy:"#efe6ef",trunk:"#6d5f6a",hemiSky:"#f2d8d0",hemiGnd:"#6f6670",hemiInt:1,sunColor:"#ffd6a8",sunInt:1.6,sunAz:150,sunEl:6,starK:.12,moonK:.15,cloudK:.7,cloudColor:"#ffd9c8",snowK:.22,ringK:.16,ringColor:"#ffe0c0",lampK:.45,godRayK:.35,bloom:.5,vignette:.5,warmth:.42,charTint:"#ffe9dc",rimColor:"#ffd0a0",rimK:.55}),overcast:Wp,overcast2:hi({skyTop:"#6d7290",skyBot:"#aaa7b8",fog:"#9d9aae",fogDensity:.034,hemiInt:.85,charTint:"#cdd0de",desat:.3,leafK:.3,lampK:.68},Wp),rain:hi({skyTop:"#5d6480",skyBot:"#979db1",fog:"#878da2",fogDensity:.038,ground:"#5f6873",canopy:"#5e7766",trunk:"#55494a",hemiSky:"#aab2c8",hemiGnd:"#40444f",hemiInt:.85,sunInt:.35,cloudK:1,cloudColor:"#7d8299",rainK:1,leafK:0,lampK:.88,ringK:.05,ringColor:"#b8c8ff",bloom:.38,vignette:.62,warmth:0,charTint:"#c3c9d8",rimColor:"#bcd0ff",rimK:.18,desat:.38,bokehK:.25,bokehColor:"#a8b8e0"},Wp),golden:hi({skyTop:"#e8b98b",skyBot:"#fbe6c4",sunGlow:"#ffd296",sunGlowK:1.1,fog:"#efd6b2",fogDensity:.024,ground:"#bda56c",canopy:"#cdb15a",trunk:"#8a6c56",grass:"#cdb466",hemiSky:"#ffe9cc",hemiGnd:"#7a6650",hemiInt:1.05,sunColor:"#ffdca8",sunInt:2,sunAz:235,sunEl:16,cloudK:.7,cloudColor:"#ffe6cc",fireflyK:.75,fireflyColor:"#ffe9a0",dustK:.85,lampK:.35,dustColor:"#ffe6b8",leafK:.15,ringK:.12,godRayK:.55,bokehK:.12,bokehColor:"#ffd9a0",bloom:.42,warmth:.5,exposure:.86,charTint:"#fff0dc",rimColor:"#ffcf8a",rimK:.55}),stage:qp,dream:hi({skyTop:"#2f2556",skyBot:"#c98a7e",sunGlow:"#ffb980",sunGlowK:.42,fog:"#4f4066",fogDensity:.024,ground:"#3e3450",hemiSky:"#b89ac8",hemiGnd:"#3a3048",hemiInt:.85,sunColor:"#ffd4a0",sunInt:1,sunAz:180,sunEl:3,starK:.7,moonK:.3,fireflyK:.45,fireflyColor:"#ffd9a0",dustK:.45,dustColor:"#ffd9a0",ringK:.7,ringColor:"#ffd98f",bokehK:.08,bokehColor:"#ffcf90",bloom:.5,vignette:.55,warmth:.4,exposure:.8,charTint:"#ffe6d6",rimColor:"#ffd08a",rimK:.75},qp),void:hi({skyTop:"#05060d",skyBot:"#0e0e1a",sunGlow:"#202040",sunGlowK:.1,fog:"#0a0a13",fogDensity:.035,ground:"#13131e",hemiSky:"#3c3c60",hemiGnd:"#0c0c14",hemiInt:.7,sunColor:"#8c92c8",sunInt:.7,sunAz:15,sunEl:28,starK:.25,moonK:0,cloudK:0,fireflyK:.08,fireflyColor:"#ffe0a8",dustK:.3,dustColor:"#ffe6c0",ringK:.18,bokehK:0,bloom:.5,vignette:.85,warmth:.3,charTint:"#efe6ff",rimColor:"#fff0d0",rimK:.4},qp)},zt=(s,t,n,a)=>({t:s,p:t,l:n,fov:a}),Jn={x:3,z:5.4},uf={x:4.9,z:5.8},P1={x:-1.1,z:3.6},To={x:1.3,z:4.85},Ao={x:2.7,z:3.4},I1={x:1.55,z:.75},cn={x:0,z:1.2},$e=[{id:"S01",t0:0,t1:1.829,name:"序 · 圆圈勾勒",lyric:"圆圈勾勒",world:"tree",env:[[0,"mist"]],note:"高空俯瞰晨雾里的古树：地面金色年轮像笔锋一样一圈圈被勾勒出来，镜头缓缓下降，她小小的背影站在圈纹边缘",char:{pose:"back",x:uf.x,z:uf.z},cam:{keys:[zt(0,[3.4,19.5,27],[1,1.5,2.5],44),zt(1,[3.6,12.5,23],[1.4,2.4,2.6],42),zt(1.829,[3.8,7.2,19.4],[1.8,3,2.8],40)]},beats:[{t:0,text:"俯瞰晨雾：古树、长椅与路灯静立"},{t:.969,text:"「勾勒」：年轮由内向外逐圈描出，笔锋处闪亮"},{t:1.4,text:"镜头下降，背影小小地站在圈纹边缘"}]},{id:"S02",t0:1.829,t1:3.168,name:"独行 · 成指纹",lyric:"成指纹",world:"tree",env:[[1.829,"mist"],[2.2,"spring",.9]],tin:{type:"dissolve",dur:.45},note:"叠化至侧面跟拍：她缓步走向古树；「指纹」落拍，一圈年轮波从树下荡出、漫过脚边",char:{pose:"walk",x:uf.x,z:uf.z,x1:Jn.x,z1:Jn.z,flipX:!0},cam:{keys:[zt(1.829,[5.7,1.5,9.9],[3.95,1.32,5.35],37),zt(3.168,[3.6,1.58,8.7],[2.1,1.55,4.4],36)]},beats:[{t:1.829,text:"叠化：侧面跟拍，她迎着古树缓步走近"},{t:2.235,text:"「指纹」：年轮波从树根荡出，漫过脚下"}]},{id:"S03",t0:3.168,t1:5,name:"背影 · 望树",lyric:"印在我的",world:"tree",env:[[3.168,"spring"]],note:"身后低机位缓推：花瓣与许愿丝带在风里晃，长椅空着，她静静望着那棵树",char:{pose:"back",x:Jn.x,z:Jn.z},cam:{rel:!0,keys:[zt(3.168,[1.2,1.45,7.3],[-1.35,1.9,-5.5],38),zt(5,[.7,1.42,5.6],[-1,2.25,-5.5],38)]},beats:[{t:3.168,text:"身后低机位，花瓣斜飘"},{t:4.156,text:"缓推向背影，树冠在画面上方压下来"}]},{id:"S04",t0:5,t1:6.491,name:"嘴唇 · 指尖一印",lyric:"嘴唇",world:"tree",env:[[5,"spring"],[5.5,"memory",.9]],extras:{print:!0},note:"正面近景：她抬起指尖轻触嘴唇，一枚细小的光圈印在唇边——像年轮留下的指纹",char:{pose:"rig",x:Jn.x,z:Jn.z,sing:!0,arms:[[5,"rest"],[5.12,"lips"]],face:[[5,"neutral",.35],[5.6,"sad",.2]]},cam:{rel:!0,keys:[zt(5,[.32,1.9,2.95],[0,1.76,0],33),zt(6.491,[.12,1.86,2.48],[0,1.74,0],33)]},beats:[{t:5,text:"正面近景，眼神放低"},{t:5.12,text:"「嘴唇」：指尖抬起，轻触唇边"},{t:Bo.print,text:"一枚细小光圈印在唇上，随即淡去"}]},{id:"S05",t0:6.491,t1:8.191,name:"回忆 · 长椅旁",lyric:"回忆苦涩",world:"tree",env:[[6.491,"memory"]],tin:{type:"dissolve",dur:.7},note:"叠化进回忆：长椅与暖灯旁，她侧身仰望树冠深处，画面褪成旧照片的暖色",char:{pose:"lookup",x:P1.x,z:P1.z},cam:{rel:!0,keys:[zt(6.491,[1.65,1.55,3.85],[-.4,1.6,-.4],35),zt(8.191,[1,1.68,3.2],[-.2,1.75,-.6],35)]},beats:[{t:6.491,text:"叠化：色调褪暖，前景光斑浮动"},{t:7.338,text:"「苦涩」：侧身仰望，镜头慢慢横移"}]},{id:"S06",t0:8.191,t1:9.632,name:"吻痕 · 抚心",lyric:"的吻痕",world:"tree",env:[[8.191,"memory"]],tin:{type:"dissolve",dur:.5},note:"叠化回近景：她把手按在胸口，眉眼在回忆里蹙起，背景的长椅虚成一片暖雾",char:{pose:"rig",x:Jn.x,z:Jn.z,sing:!0,arms:[[8.191,"rest"],[8.45,"touchChest"]],face:[[8.191,"sad",.42]]},cam:{rel:!0,keys:[zt(8.191,[-.62,1.78,2.75],[.05,1.74,0],32),zt(9.632,[-.4,1.76,2.35],[.03,1.73,0],32)]},beats:[{t:8.191,text:"叠化：左侧 3/4 近景"},{t:8.45,text:"手按住胸口，眉眼低垂"},{t:8.702,text:"「吻痕」：镜头再贴近一点"}]},{id:"S07",t0:9.632,t1:12.965,name:"树根 · 记忆入土",lyric:"是树根",world:"tree",env:[[9.632,"spring"]],note:"形状匹配剪：胸口 → 树皮上的年轮刻痕；镜头沿根须下探，金色光点顺根须流进树心，再沿树干攀升到樱色树冠",cam:{keys:[zt(9.632,[2.2,1.42,2.85],[.62,1.44,.78],36),zt(10.35,[2.95,.6,4.3],[.95,.32,1.35],40),zt(11.55,[3.9,2.3,7],[.25,3.3,.4],43),zt(12.965,[4.6,6.6,8.8],[0,9.6,0],46)]},beats:[{t:9.632,text:"树皮年轮刻痕微距（与上一镜胸口匹配剪）"},{t:os.flow,text:"「树根」：镜头下探根须，光点顺根流向树心"},{t:os.trunk,text:"光点沿树干攀升"},{t:11.6,text:"摇升至粉色树冠，光柱穿过枝叶"}]},{id:"S08",t0:12.965,t1:16.117,name:"春去秋来 · 延时",lyric:"春去秋来的茂盛",world:"tree",env:[[12.965,"spring"],[13.45,"summer",.85],[14.45,"autumn",.7]],note:"一镜到底的延时摄影：她一动不动，树冠由樱粉染作浓绿再烧成金黄，云影飞驰，镜头缓缓横移",char:{pose:"rig",x:Jn.x,z:Jn.z,freeze:!0,face:[[12.965,"neutral",.15]]},cam:{keys:[zt(12.965,[-1.6,2.4,16.7],[.8,4.3,0],40),zt(16.117,[2.7,2.8,15],[.9,4.5,.3],40)]},beats:[{t:12.985,text:"「春去秋来」：延时开始，她静止不动"},{t:13.45,text:"树冠转为盛夏浓绿"},{t:14.45,text:"秋色铺开，落叶擦过镜头"},{t:15.151,text:"「茂盛」：金红树冠撑满天际"}]},{id:"S09",t0:16.117,t1:19.55,name:"黄昏 · 被遮住",lyric:"却遮住了黄昏",world:"tree",env:[[16.117,"dusk"],[18.15,"dusk2",1.1]],tin:{type:"dissolve",dur:.6},note:"叠化至逆光低机位：夕阳沉到粗壮的树干与茂密树冠后面，她只剩金边剪影；镜头左摇让长椅与路灯入画，「黄昏」一到，路灯闪了两下才亮起",char:{pose:"rig",x:Jn.x,z:Jn.z,sil:.5,face:[[16.117,"neutral",.2]]},cam:{rel:!0,keys:[zt(16.117,[-.95,.9,4.5],[0,2.45,-4],40),zt(17.2,[-.7,1.05,3.95],[0,2.75,-5.5],40),zt(18,[.75,1.55,5.05],[-2.6,2,-1.8],38),zt(19.55,[.95,1.65,5.4],[-2.8,2.05,-1.9],38)]},beats:[{t:16.117,text:"叠化：低机位逆光，金边剪影"},{t:16.655,text:"「遮住」：夕阳沉到树干后"},{t:17.3,text:"镜头左摇，长椅与路灯入画"},{t:Fo,text:"「黄昏」：路灯闪烁两下后亮起"}]},{id:"S10",t0:19.55,t1:22.742,name:"寒夜 · 剩我一个人",lyric:"寒夜剩我一个人",world:"tree",env:[[19.55,"night"]],tin:{type:"dissolve",dur:.7},note:"叠化入雪夜：先看见路灯下空空的长椅，镜头摇向抱着双臂发抖的她，再一路升高拉远，雪野里只剩她一个",char:{pose:"rig",x:Jn.x,z:Jn.z,shiver:1,arms:[[19.55,"hug"]],face:[[19.55,"sad",.55]]},cam:{keys:[zt(19.55,[.6,1.35,9.9],[-2.4,.95,2.9],36),zt(21.1,[1.3,1.5,9.6],[2.9,1.4,5.3],36),zt(22.742,[1.2,5,16],[2.4,1.6,4.6],44)]},beats:[{t:19.55,text:"叠化：雪落在空长椅与孤灯下"},{t:20.416,text:"「剩」：镜头缓缓摇过雪地"},{t:20.892,text:"「我」：抱紧双臂发抖的她入画"},{t:21.31,text:"「一个人」：升高拉远，她缩成雪野一点"}]},{id:"S11",t0:22.742,t1:25.984,name:"等 · 清晨",lyric:"等清晨",world:"tree",env:[[22.742,"night"],[23.29,"dawn",1.8]],tin:{type:"dissolve",dur:.8},note:"长叠化像等了一整夜：闭眼的近景里，地平线一点点亮起；「清晨」后她睁开眼，放下双臂，浅浅地笑",char:{pose:"rig",x:Jn.x,z:Jn.z,sing:!0,arms:[[22.742,"hug"],[24.3,"rest"]],face:[[22.742,"sad",.25,1],[23.55,"neutral",.2,0],[24.35,"happy",.42,0]]},cam:{rel:!0,keys:[zt(22.742,[.24,1.92,2.58],[0,1.82,0],32),zt(23.85,[.16,1.9,2.46],[0,1.82,0],32),zt(25.984,[-.38,1.8,3.35],[0,1.72,0],34)]},beats:[{t:22.742,text:"长叠化：闭眼等待，雪还在下"},{t:23.29,text:"「清晨」：晨光染上脸颊"},{t:23.6,text:"睁眼，放下双臂"},{t:24.35,text:"镜头缓缓后拉，嘴角弯起"}]},{id:"S12",t0:25.984,t1:29.287,name:"逆风 · 世间最毒",lyric:"世间最毒的仇恨",world:"tree",env:[[25.984,"overcast"],[28.23,"overcast2",.9]],note:"雷声里天色陡然转灰；她侧身迎风向前，长发与丝带向后扬起，镜头平行跟拍",char:{pose:"walk",x:3.6,z:5.9,x1:To.x,z1:To.z,flipX:!0},cam:{keys:[zt(25.984,[2.7,1.5,10],[3.45,1.45,5.85],37),zt(27.6,[1.75,1.55,9.45],[2.4,1.48,5.35],36.5),zt(29.287,[.45,1.6,8.95],[1.35,1.5,4.9],36)]},beats:[{t:25.984,text:"雷声，天色转灰"},{t:26.883,text:"「最毒」：狂风卷起落叶与丝带"},{t:28.23,text:"「仇恨」：她仍逆风向前"}]},{id:"S13",t0:29.287,t1:32.589,name:"有缘无分 · 断弦",lyric:"是有缘却无分",world:"tree",env:[[29.287,"overcast2"]],note:"对称正面缓推：暖金与冰蓝两盏光从两侧靠近，金丝牵连；「却」时几乎相触，「无分」时丝线断开，光擦肩而过",char:{pose:"rig",x:To.x,z:To.z,arms:[[29.287,"rest"],[30.1,"touchChest"]],face:[[29.287,"sad",.45],[31.19,"sad",.62]]},cam:{rel:!0,keys:[zt(29.287,[0,1.7,5],[0,1.66,0],36),zt(30.697,[0,1.74,4.3],[0,1.68,0],36),zt(32.589,[-.12,1.8,3.4],[0,1.72,0],35)]},beats:[{t:29.307,text:"对称构图，两盏光从画外飞入"},{t:29.832,text:"「有缘」：金丝牵起"},{t:30.697,text:"「却」：两光几乎相触"},{t:31.19,text:"「无分」：丝线断裂，光擦肩远去"}]},{id:"S14",t0:32.589,t1:35.821,name:"落雨 · 从未心疼",lyric:"可惜你从未心疼",world:"tree",env:[[32.589,"overcast2"],[32.62,"rain",.55]],note:"雨落下来，镜头从中景一路推到泪光特写；「心疼」处两声心跳，蓝色年轮在雨地漾开",char:{pose:"rig",x:To.x,z:To.z,sing:!0,face:[[32.589,"sad",.7],[34.778,"sad",.95]]},cam:{rel:!0,keys:[zt(32.589,[-.65,1.62,4.1],[0,1.6,0],36),zt(34.778,[-.22,1.88,2.48],[0,1.82,0],32),zt(35.821,[-.1,1.88,2.22],[0,1.84,0],31)]},beats:[{t:32.609,text:"「可惜」：中景，雨幕落下"},{t:32.8,text:"雷光一闪"},{t:34.778,text:"「心疼」：推至泪光特写，心跳两声"}]},{id:"S15",t0:35.821,t1:37.35,name:"我的笨 · 灯下的笨鱼",lyric:"我的",world:"tree",env:[[35.821,"rain"]],extras:{benyu:!0},note:"她抱膝蜷在雨里；远处路灯下的长椅上坐着笨鱼——不靠近、脚下没有影子。笨鱼把碗往前推了一点，又收回去；长椅上的纸条被风卷起",char:{pose:"sit",x:Ao.x,z:Ao.z},cam:{keys:[zt(35.821,[5.6,1,9.6],[0,.9,3],38),zt(37.35,[3,.95,7.3],[-1.9,.85,3.1],30)]},beats:[{t:35.841,text:"「我的」：低机位，抱膝的她与积水倒影"},{t:jn.push,text:"灯下长椅：笨鱼把碗往前推了一点"},{t:jn.back,text:"又收了回去"},{t:jn.lift,text:"「笨」：长椅上的纸条被风卷起"}]},{id:"S16",t0:37.35,t1:39.053,name:"纸条 · 这个错",lyric:"笨",world:"tree",env:[[37.35,"rain"]],note:"纸条落进她脚边的积水里：「这个错，不是你的。」——笨鱼说不出话，只能写在纸上",char:{pose:"sit",x:Ao.x,z:Ao.z},cam:{keys:[zt(37.35,[2.45,1.25,5.05],[2,.25,4.35],36),zt(37.75,[2.32,.95,4.85],[2,.05,4.35],34),zt(39.053,[2.22,.78,4.66],[2,.03,4.36],33)]},beats:[{t:37.35,text:"纸条打着旋落下"},{t:jn.land,text:"落进积水，涟漪散开"},{t:37.75,text:"字迹显现：这个错，不是你的。"}]},{id:"S17",t0:39.053,t1:42.326,name:"荒草丛生 · 青春",lyric:"荒草丛生的青春",world:"tree",env:[[39.053,"rain"],[39.3,"golden",1.8]],tin:{type:"dissolve",dur:.7},note:"叠化为延时：纸条留在前景，雨停放晴，荒草把它一点点盖住、高过她的肩；「青春」时萤火升起",char:{pose:"sit",x:Ao.x,z:Ao.z,freeze:!0},cam:{rel:!0,keys:[zt(39.053,[-2.3,.32,3.5],[-.2,.22,.5],36),zt(40.885,[-2,.62,3.2],[0,.6,0],37),zt(42.326,[-1.5,1.05,2.85],[.05,.95,0],38)]},beats:[{t:39.073,text:"叠化：纸条在前景，雨歇放晴"},{t:39.956,text:"「丛生」：荒草延时疯长，盖住纸条"},{t:41.337,text:"「青春」：萤火从草海升起"}]},{id:"S18",t0:42.326,t1:44,name:"倒也 · 金田漫步",lyric:"倒也过的",world:"tree",env:[[42.326,"golden"]],note:"平行跟拍：她起身穿过齐膝的金色荒草，白山茶开在脚边，步子很轻",char:{pose:"walk",x:1.7,z:4.85,x1:2.85,z1:5.3,flipX:!1},cam:{keys:[zt(42.326,[.9,1.38,8.9],[1.7,1.28,4.85],36),zt(44,[2.6,1.48,8.75],[2.85,1.3,5.3],36)]},beats:[{t:42.346,text:"「倒也」：平行跟拍，缓步穿过草浪"},{t:43.352,text:"「过的」：路过白山茶"}]},{id:"S19",t0:44,t1:45.538,name:"安稳 · 合掌",lyric:"安稳",world:"tree",env:[[44,"golden"]],note:"正面中近景：双手轻合在胸前，浅浅地笑，年轮微光拂过草尖",char:{pose:"rig",x:Jn.x,z:Jn.z,sing:!0,arms:[[44,"rest"],[44.327,"chest"]],face:[[44,"happy",.3],[44.327,"happy",.45]]},cam:{rel:!0,keys:[zt(44,[.6,1.55,4],[0,1.5,0],35),zt(45.538,[.22,1.6,3.3],[0,1.52,0],35)]},beats:[{t:44,text:"正面中近景"},{t:44.327,text:"「安稳」：双手合拢，嘴角弯起"}]},{id:"S20",t0:45.538,t1:49.255,name:"陪着我的 · 古树化光",lyric:"代替你陪着我的·是",world:"tree",env:[[45.538,"golden"]],note:"她伸手扶住树干；「陪着」时整棵树亮起回应；镜头压低仰拍掠过她，树冠越来越亮，直到化作一片光",char:{pose:"rig",x:I1.x,z:I1.z,arms:[[45.538,"rest"],[45.85,"touchSide"]],face:[[45.538,"neutral",.2],[46.852,"happy",.35],[48.81,"surprised",.25]]},cam:{rel:!0,keys:[zt(45.538,[1.55,1.55,4.2],[-.62,1.55,0],37),zt(46.852,[1.1,1.42,3.5],[-.75,1.95,0],38),zt(48.2,[1.65,.95,3.05],[-1.2,4.3,-.6],42),zt(49.255,[2.6,1.55,6.6],[-.8,4.6,-.6],46)]},beats:[{t:45.558,text:"「代替」：伸手扶住树干"},{t:46.852,text:"「陪着」：树冠金光回应"},{t:47.816,text:"镜头压低，仰拍掠过她的头顶"},{t:48.83,text:"「是」：强光自树心漫出"}]},{id:"S21",t0:49.255,t1:51.378,name:"年轮 · 舞台",lyric:"年轮",world:"stump",env:[[49.255,"stage"]],note:"闪白——古树化作巨大的年轮树桩，十六圈金环由内向外依次点亮，她张开双臂；镜头升高后拉",char:{pose:"rig",x:cn.x,z:cn.z,arms:[[49.255,"open"],[50.4,"rest"]],face:[[49.255,"surprised",.35],[50.3,"neutral",.3]]},cam:{keys:[zt(49.255,[0,2.25,6.4],[0,1.75,1],42),zt(51.378,[.6,5.6,14.4],[0,1.5,0],46)]},beats:[{t:49.255,text:"「年轮」：闪白，树桩舞台出现"},{t:49.36,text:"金环由内向外点亮"},{t:50.4,text:"镜头升高后拉，她放下双臂"}]},{id:"S22",t0:51.378,t1:54.69,name:"数着 · 一圈圈",lyric:"数着一圈圈年轮",world:"stump",env:[[51.378,"stage"]],note:"沿年轮外缘缓慢环绕：她伸指去数，每数一圈就亮一圈，金色沙漏浮起",char:{pose:"rig",x:cn.x,z:cn.z,arms:[[51.378,"rest"],[51.75,"point"]],face:[[51.378,"neutral",.5]]},cam:{keys:[zt(51.378,[6.6,1.75,6],[0,1.6,1],38),zt(52.95,[4.3,2.2,8.3],[0,1.5,1],38),zt(54.69,[1.4,2.6,9.1],[0,1.42,1.1],37)]},beats:[{t:51.398,text:"「数着」：环绕机位，伸指"},{t:zo[0],text:"第一圈"},{t:zo[1],text:"第二圈"},{t:zo[2],text:"第三圈，沙漏浮现"}]},{id:"S23",t0:54.69,t1:56.362,name:"我认真 · 凝视",lyric:"我认真",world:"stump",env:[[54.69,"stage"]],note:"正面特写：脚下金光从下方勾出轮廓，眼神笃定",char:{pose:"rig",x:cn.x,z:cn.z,sing:!0,face:[[54.69,"neutral",.9]]},cam:{rel:!0,keys:[zt(54.69,[.26,1.94,2.5],[0,1.88,0],31),zt(56.362,[.1,1.9,2.2],[0,1.88,0],31)]},beats:[{t:54.71,text:"特写，金色底光"},{t:55.182,text:"「认真」：镜头再贴近"}]},{id:"S24",t0:56.362,t1:59.473,name:"封存 · 琥珀沉入树心",lyric:"将心事都封存",world:"stump",env:[[56.362,"stage"]],note:"琥珀心事在掌心发光；「封存」时她低头鞠身，镜头跟着琥珀一路下沉，没入年轮，荡出金色圆浪",char:{pose:"rig",x:cn.x,z:cn.z,arms:[[56.362,"rest"],[56.65,"chest"],[58.358,"bow"]],face:[[56.362,"sad",.3],[58.358,"neutral",.3,1],[59.1,"neutral",.3]]},cam:{rel:!0,keys:[zt(56.362,[-.35,1.62,3.25],[0,1.4,0],35),zt(58.358,[-.1,1.42,2.8],[0,1.15,0],35),zt(59.473,[.35,1.3,3.1],[0,.95,.2],36)]},beats:[{t:56.848,text:"「心事」：琥珀晶在掌心凝成"},{t:58.358,text:"「封存」：低头鞠身"},{t:58.62,text:"琥珀没入树心，金色圆浪荡开"}]},{id:"S25",t0:59.473,t1:61.376,name:"密密麻麻 · 俯瞰",lyric:"密密麻麻",world:"stump",env:[[59.473,"stage"]],note:"天顶俯瞰旋转上升：64 道细密金纹从圆心向外燃满木桩，她是圆心旁小小的一点",char:{pose:"rig",x:cn.x,z:cn.z,full:!0,face:[[59.473,"neutral",.4]]},cam:{keys:[zt(59.473,[1.4,9,4],[0,.9,.6],42),zt(61.376,[-.6,16.8,4.7],[0,.9,.4],46)]},beats:[{t:59.493,text:"「密密麻麻」：细纹由内向外燃满"},{t:60.5,text:"镜头旋转上升"}]},{id:"S26",t0:61.376,t1:64.397,name:"是我的自尊 · 顶光",lyric:"是我的自尊",world:"stump",env:[[61.376,"stage"]],note:"镜头从高处降下，绒布幕布在暗处现身；「自尊」时一道顶光落下，压到低机位仰拍，她站得笔直",char:{pose:"rig",x:cn.x,z:cn.z,sing:!0,arms:[[61.376,"down"]],face:[[61.376,"neutral",.7],[62.914,"neutral",.9]]},cam:{rel:!0,keys:[zt(61.376,[-.8,5.6,6.8],[0,1.1,0],41),zt(62.914,[0,1.5,4.4],[0,1.62,0],37),zt(64.397,[0,.8,3.5],[0,1.98,0],34)]},beats:[{t:61.376,text:"「是」：高处缓降，幕布显现"},{t:62.914,text:"「自尊」：顶光轰然落下"},{t:63.6,text:"压到低机位仰拍"}]},{id:"S27",t0:64.397,t1:67.8,name:"修改 · 一次次离分",lyric:"修改一次次离分",world:"stump",env:[[64.397,"stage"]],note:"手稿纸页从年轮中盘旋飞起；镜头绕她半圈，每一个重音年轮都晃动着被重写",char:{pose:"rig",x:cn.x,z:cn.z,face:[[64.397,"neutral",.35],[66.763,"sad",.4]]},cam:{rel:!0,keys:[zt(64.397,[-2.6,1.65,3.6],[.2,1.9,0],38),zt(66,[-1.2,1.9,4.25],[.1,2.05,0],38),zt(67.8,[.7,1.78,3.65],[0,1.85,0],36)]},beats:[{t:64.417,text:"「修改」：纸页飞起，年轮晃动"},{t:65.347,text:"「一次次」：环绕半圈"},{t:66.763,text:"「离分」：最后一次震荡，她垂下眼"}]},{id:"S28",t0:67.8,t1:69.371,name:"我承认 · 闭眼",lyric:"我承认",world:"stump",env:[[67.8,"stage"]],note:"极近特写：她闭上眼，轻轻点头",char:{pose:"rig",x:cn.x,z:cn.z,sing:!0,face:[[67.8,"sad",.45],[67.95,"sad",.45,1],[68.75,"sad",.4]],dip:[[68.313,1],[68.75,0]]},cam:{rel:!0,keys:[zt(67.8,[-.2,1.93,2.42],[0,1.88,0],31),zt(69.371,[-.1,1.9,2.2],[0,1.88,0],31)]},beats:[{t:67.82,text:"特写，闭眼"},{t:68.313,text:"「承认」：轻轻点头"}]},{id:"S29",t0:69.371,t1:70.815,name:"幻想 · 天灯升起",lyric:"曾幻想",world:"stump",env:[[69.371,"stage"],[69.4,"dream",1.1]],tin:{type:"dissolve",dur:.6},note:"叠化入梦：天灯从年轮四周缓缓升起，她侧身仰望，头顶浮现三重光环",char:{pose:"lookup",x:cn.x,z:cn.z},cam:{rel:!0,keys:[zt(69.371,[-1.1,1.15,3.8],[.1,2.15,0],39),zt(70.815,[-.5,1.55,4.45],[0,2.6,0],39)]},beats:[{t:69.391,text:"「曾」：叠化入梦，暖灯升起"},{t:69.851,text:"「幻想」：光环浮现"}]},{id:"S30",t0:70.815,t1:72.472,name:"永恒 · 张开双臂",lyric:"过永恒",world:"stump",env:[[70.815,"dream"]],note:"宏大拉远：她向星空张开双臂笑着，光环在「永恒」处闪亮",char:{pose:"rig",x:cn.x,z:cn.z,arms:[[70.815,"reach"]],face:[[70.815,"joy",.65]]},cam:{rel:!0,keys:[zt(70.815,[0,1.4,4.3],[0,2.2,0],40),zt(72.472,[0,3.6,7.8],[0,3.5,-1],44)]},beats:[{t:70.815,text:"「过」：张开双臂"},{t:71.378,text:"「永恒」：光环闪耀，镜头升高拉远"}]},{id:"S31",t0:72.472,t1:74.356,name:"梦碎 · 灯灭",lyric:"可惜从没人",world:"stump",env:[[72.472,"dream"],[72.55,"void",1.4]],note:"光环碎散，天灯一盏一盏熄灭，她慢慢放下双臂",char:{pose:"rig",x:cn.x,z:cn.z,arms:[[72.472,"reach"],[72.72,"rest"]],face:[[72.472,"joy",.35],[72.7,"sad",.6]]},cam:{rel:!0,keys:[zt(72.472,[0,2.2,8.2],[0,2.6,0],40),zt(74.356,[.35,1.9,7.5],[0,2.2,0],40)]},beats:[{t:72.492,text:"「可惜」：光环碎散"},{t:72.6,text:"天灯逐一熄灭"},{t:73.474,text:"「从没人」：她放下双臂"}]},{id:"S32",t0:74.356,t1:77.195,name:"陪我演 · 空座剧场",lyric:"陪我演这",world:"stump",env:[[74.356,"void"]],tin:{type:"dissolve",dur:.5},note:"叠化到观众席最后一排：绒布幕布与一排排空座，镜头沿中央过道慢慢推向舞台；「演」时她对着空座深深鞠躬",char:{pose:"rig",x:cn.x,z:cn.z,arms:[[74.356,"rest"],[76.231,"bow"]],face:[[74.356,"neutral",.35],[76.231,"neutral",.3,1]],dip:[[76.28,1]]},cam:{keys:[zt(74.356,[-1.8,2.3,13.8],[0,1.35,1.8],38),zt(75.773,[-.6,2,11.2],[0,1.42,1.5],37),zt(77.195,[0,1.72,8.3],[0,1.45,1.25],36)]},beats:[{t:74.356,text:"叠化：观众席深处，空座无人"},{t:75.337,text:"「陪」：沿中央过道推进"},{t:76.231,text:"「演」：深深鞠躬谢幕"}]},{id:"S33",t0:77.195,t1:78.878,name:"剧本 · 背影落幕",lyric:"剧本",world:"stump",env:[[77.195,"void"]],note:"从她身后望向空荡荡的观众席，年轮由外向内逐圈熄灭，聚光灯合拢",char:{pose:"back",x:cn.x,z:cn.z},cam:{rel:!0,keys:[zt(77.195,[.35,1.5,-3.4],[0,1.2,6],38),zt(78.878,[.2,1.75,-4.8],[0,1,8.5],38)]},beats:[{t:77.195,text:"「剧本」：反打背影"},{t:77.6,text:"年轮由外向内熄灭"},{t:78,text:"片尾字卡"}]}];for(const s of $e){let t=40;for(const n of s.cam.keys)n.fov===void 0&&(n.fov=t),t=n.fov}const Sc=$e.reduce((s,t)=>s+t.beats.length,0),br=$e.filter(s=>s.tin).length,Te=s=>{const t=Math.min(1,Math.max(0,s));return t*t*(3-2*t)},fc=s=>{const t=Math.min(1,Math.max(0,s));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2},ff=s=>1-Math.pow(1-Math.min(1,Math.max(0,s)),3),di=(s,t,n)=>s+(t-s)*n,z1=new Kt,B1=new Kt;function mC(s,t,n){return z1.set(s),B1.set(t),"#"+z1.lerp(B1,n).getHexString()}function gC(s,t,n){const a={...s},o=s,l=t;for(const u of Object.keys(o)){const f=o[u],d=l[u];typeof f=="number"&&typeof d=="number"?a[u]=f+(d-f)*n:typeof f=="string"&&typeof d=="string"&&(a[u]=n<=0?f:n>=1?d:mC(f,d,n))}return a}function vC(s){for(const t of $e)if(s>=t.t0&&s<t.t1)return t;return $e[$e.length-1]}function oS(s){const t=$e.findIndex(n=>s>=n.t0&&s<n.t1);return t<0?$e.length-1:t}function _C(s){const t=oS(s),n=$e[t];return t>0&&n.tin&&s>=n.t0&&s<n.t0+n.tin.dur?{a:$e[t-1],b:n,k:Te((s-n.t0)/n.tin.dur)}:null}const F1=new Map;function xC(s){let t=F1.get(s);if(t)return t;const n=s.keys.map(f=>f.t),a=s.keys.map(f=>[f.p[0],f.p[1],f.p[2],f.l[0],f.l[1],f.l[2],f.fov??40]),o=a.length,l=[];for(let f=0;f<o-1;f++)l.push(a[f].map((d,p)=>(a[f+1][p]-d)/Math.max(1e-6,n[f+1]-n[f])));const u=[];for(let f=0;f<o;f++)o===1?u.push(a[0].map(()=>0)):f===0?u.push(l[0].map(d=>d*.5)):f===o-1?u.push(l[o-2].map(d=>d*.5)):u.push(l[f-1].map((d,p)=>d*l[f][p]<=0?0:(d+l[f][p])/2));return t={t:n,P:a,m:u},F1.set(s,t),t}function yC(s,t){const{t:n,P:a,m:o}=xC(s),l=a.length;if(l===1)return a[0];if(t<=n[0])return a[0].map((T,S)=>T+o[0][S]*(t-n[0]));if(t>=n[l-1])return a[l-1].map((T,S)=>T+o[l-1][S]*(t-n[l-1]));let u=0;for(;u<l-2&&t>n[u+1];)u++;const f=n[u+1]-n[u],d=(t-n[u])/f,p=d*d,g=p*d,v=2*g-3*p+1,_=g-2*p+d,x=-2*g+3*p,E=g-p;return a[u].map((T,S)=>v*T+_*f*o[u][S]+x*a[u+1][S]+E*f*o[u+1][S])}function SC(s,t){let n=Vm[s.env[0][1]];for(let a=1;a<s.env.length;a++){const[o,l,u=1]=s.env[a];if(t<o)break;n=gC(n,Vm[l],Te((t-o)/u))}return n}function MC(s,t){if(!s||!s.length)return Gp("rest",t);let n=0;for(let u=0;u<s.length;u++)t>=s[u][0]&&(n=u);const a=Gp(s[n][1],t);if(n===0)return a;const o=Gp(s[n-1][1],t),l=fc((t-s[n][0])/.42);return{R:[di(o.R[0],a.R[0],l),di(o.R[1],a.R[1],l)],L:[di(o.L[0],a.L[0],l),di(o.L[1],a.L[1],l)]}}function bC(s,t){if(!s||!s.length)return{emotion:"neutral",strength:.2};let n=0;for(let g=0;g<s.length;g++)t>=s[g][0]&&(n=g);const[a,o,l,u]=s[n],f=t-a;let d=l,p;if(n>0){const[,g,v,_]=s[n-1];d=g===o?di(v,l,Te(f/.35)):di(0,l,Te(f/.3)),u!==void 0?p=di(_??0,u,Te(f/.3)):_!==void 0&&f<.32&&(p=di(_,0,Te(f/.32)))}else u!==void 0&&(p=u);return{emotion:o,strength:d,blink:p}}function EC(s,t){if(!s)return 0;let n=0,a=0;for(const[o,l]of s)t>=o&&(n=di(a,l,fc((t-o)/.35)),a=l);return n}function TC(s){for(const t of yc)if(s>=t.t&&s<t.end-.08)return!0;return!1}const ta=new V,G1=new V,wo=new V,Ro=new Ke,hf=new us,H1=new fs,Co=new V,No=new Kt,AC=new Kt(1,1,1),wC=new Kt(2.15,1.12,.46),RC=new Kt(.22,.16,.13),rn={visible:!1,pose:"rig",flipX:!1,x:0,y:0,z:0,R:[-10,0],L:[10,0],face:{emotion:"neutral",strength:.2,time:0},breathe:0,dip:0,shiver:0,billboardFull:!1,tint:new Kt,rim:new Kt,rimK:0,desat:0,sil:0,opacity:1,reflect:0,sway:0,time:0,shadowK:.4},Fi={visible:!1,x:0,y:0,z:0,opacity:.86,tint:new Kt,rim:new Kt("#ffcf8a"),rimK:.55,desat:0,sil:.18,lean:0,time:0};function Yp(s,t,n){const a=t.world,o=t.whale,l=n??vC(s),u={...SC(l,s)};if(l.world==="tree"&&s>=46.852&&s<48.81&&(u.canopyGlow+=.7*Math.exp(-(s-46.852)*1)),l.world==="tree"&&s>=48.81&&(u.canopyGlow+=Te((s-48.81)/.44)*1.3,u.fireflyK=1),l.id==="S09")if(s<Fo)u.lampK=0;else{const w=(s-Fo)/.62;u.lampK=.95*(w>=.82||Math.sin((s-Fo)*52)>.15?1:.2)}a.setMode(l.world),a.applyEnv(u);const f=vR(s),d=l.char,p=Math.min(1,Math.max(0,(s-l.t0)/(l.t1-l.t0))),g=d?d.x1!==void 0?di(d.x,d.x1,p):d.x:0,v=d?d.z1!==void 0?di(d.z,d.z1,p):d.z:0,_=l.world==="stump"?.9:If(g,v),x=yC(l.cam,s),E=l.cam.rel?[g,_,v]:[0,0,0],T=Math.sin(s*.83)*.018+Math.sin(s*2.1)*.006,S=Math.cos(s*.97)*.015+Math.sin(s*1.7)*.005;if(a.camera.position.set(E[0]+x[0]+T,E[1]+x[1]+S,E[2]+x[2]),a.camera.lookAt(E[0]+x[3],E[1]+x[4],E[2]+x[5]),Math.abs(a.camera.fov-x[6])>.001&&(a.camera.fov=x[6],a.camera.updateProjectionMatrix()),rn.visible=!!d,d){const w=MC(d.arms,s),X=bC(d.face,s),Y=t.vocal(s);rn.pose=d.pose,rn.flipX=!!d.flipX,rn.x=g,rn.y=_,rn.z=v,rn.R=w.R,rn.L=w.L,rn.time=d.freeze?.5:s,rn.face={emotion:X.emotion,strength:X.strength,time:rn.time,blink:d.freeze?0:X.blink,mouth:d.sing&&TC(s)?Math.max(0,Math.min(1,(Y-.42)/.45))*.45:void 0},rn.face.mouth!==void 0&&rn.face.mouth<.12&&(rn.face.mouth=0),rn.breathe=d.freeze?0:1.2*Math.sin(s*1.7),rn.dip=EC(d.dip,s),rn.shiver=d.shiver??0,rn.billboardFull=!!d.full,rn.tint.set(u.charTint),rn.rim.set(u.rimColor),rn.rimK=u.rimK,rn.desat=u.desat,rn.sil=d.sil??0,rn.opacity=1,rn.reflect=l.world==="tree"?u.rainK*.38:0,rn.sway=.0028+u.leafK*.002,rn.shadowK=l.world==="stump"?.5:.42}if(o.update(rn,a.camera),t.benyu){const w=!!l.extras?.benyu;if(Fi.visible=w,w){const X=Te((s-jn.push)/.25)*(1-Te((s-jn.back)/.25));Fi.x=Mf[0]+X*.08,Fi.y=Mf[1],Fi.z=Mf[2]+X*.01,Fi.lean=X,Fi.time=s,Fi.tint.set(u.charTint).lerp(AC,.35),Fi.rim.set("#ffcf8a"),Fi.rimK=.55,Fi.desat=u.desat*.5,Fi.sil=.18,Fi.opacity=.86}t.benyu.update(Fi,a.camera)}const y=l.world==="tree"&&s>=35.821&&s<49.255;if(a.note.visible=y,y){const[w,X,Y]=zm.bench,[B,$,dt]=zm.land;if(s<jn.lift)a.note.position.set(w,X,Y),a.note.rotation.set(-Math.PI/2,.48,0);else if(s<jn.land){const St=(s-jn.lift)/(jn.land-jn.lift),wt=fc(St);a.note.position.set((1-wt)*(1-wt)*w+2*(1-wt)*wt*-1+wt*wt*B,(1-wt)*(1-wt)*X+2*(1-wt)*wt*2+wt*wt*$,(1-wt)*(1-wt)*Y+2*(1-wt)*wt*3.3+wt*wt*dt),a.note.rotation.set(-Math.PI/2+Math.sin(St*9)*.9*(1-St),.48+St*(.11+Math.PI*2),Math.cos(St*7)*.7*(1-St))}else a.note.position.set(B,$,dt),a.note.rotation.set(-Math.PI/2,.59,0);const Mt=s>=jn.lift&&s<jn.land;a.noteMat.emissiveIntensity=l.id==="S16"?.55:Mt?.6:u.rainK>.5?.3:.12}const A=!!l.extras?.print&&s>=Bo.print&&s<l.t1+.1;if(a.printRing.visible=A,A){o.tipWorld("arm_R",ta),G1.copy(a.camera.position).sub(ta).normalize(),a.printRing.position.copy(ta).addScaledVector(G1,.12);const w=Te((s-Bo.print)/.18)*(1-Te((s-6.05)/.4));a.printRing.material.opacity=w*.95,a.printRing.scale.setScalar(.07+.09*Te((s-Bo.print)/.7))}const U=l.world==="tree"&&s>=os.flow-.05&&s<12.95;a.rootGlows.forEach((w,X)=>{const Y=X%7,B=Math.floor(X/7),$=(s-(os.flow+B*.42+Ht(Y+3)*.18))/1.25,dt=U&&$>0&&$<1;if(w.visible=dt,!dt)return;const Mt=.8*(1-$);a.rootCurves[Y].getPointAt(Mt,ta);const St=.48+(.06-.48)*Math.pow(Mt,.75);w.position.set(ta.x,ta.y+St*.92,ta.z),w.material.opacity=Math.sin(Math.PI*$)*.95,w.scale.setScalar(.22+.18*Math.sin(Math.PI*$))});const N=l.world==="tree"&&s>=os.trunk&&s<12.95;if(a.trunkGlows.forEach((w,X)=>{const Y=(s-(os.trunk+X*.28))/1.6,B=N&&Y>0&&Y<1;if(w.visible=B,!B)return;const $=.7+Y*6.2,dt=1.25-.75*Math.pow(Math.min(1,$/9.2),.75),Mt=1.09+(X-2.5)*.18;w.position.set(Math.cos(Mt)*dt*1.04,$,Math.sin(Mt)*dt*1.04),w.material.opacity=Math.sin(Math.PI*Y)*.9,w.scale.setScalar(.26+.14*Math.sin(Math.PI*Y))}),l.world==="tree"){const w=s>=9.63&&s<12.965?.95:s>=45.5&&s<48.8?.8:.25;a.treeMark.children.forEach((X,Y)=>{X.material.opacity=w*(.5+.5*Math.sin(s*2.2-Y*.7))}),a.puddle.visible=u.rainK>.05,a.puddle.material.opacity=u.rainK*.68}else a.puddle.visible=!1;const P=l.world==="stump"&&s>=52.8&&s<68.5;if(a.hourglass.visible=P,P&&(a.hourglass.position.y=1.08+Math.sin(s*1.6)*.06,a.hourglass.rotation.y=s*.65,a.hourglass.rotation.z=Math.sin(s*.9)*.08),No.set(u.ringColor).multiplyScalar(1.7),l.world==="tree"){const w=a.groundRings;w.color(No),w.radii.forEach((X,Y)=>{const B=.08+Y*.105;w.sweep(Y,s<2.8?Te((s-B)/.6):1);let $=u.ringK*(.6+.4*Math.sin(Y*1.7+s*.9));s<2.8&&($+=.55*Te((s-B)/.25)*(1-Te((s-2)/.8)));for(const dt of ky){const Mt=s-dt.t;if(Mt<0||Mt>4.5)continue;const St=1.6+Mt*5.2;$+=dt.amp*Math.exp(-(((St-X)/.9)**2))*Math.exp(-Mt*.5)}w.set(Y,$)})}else{const w=a.stumpRings;w.color(No);for(let Y=0;Y<lc;Y++){const B=w.radii[Y];let dt=Te((s-Xy(Y))/.2)*(.3+.55*u.ringK)*(.75+.25*Math.sin(s*1.3+Y*.9));zo.forEach((wt,le)=>{s>=wt&&Y===qy[le]&&(dt+=1.3*Math.exp(-(s-wt)*1.8))});let Mt=1;for(const wt of Yy){const le=s-wt.t;if(le<0||le>4)continue;const Zt=.3+le*4;dt+=wt.amp*Math.exp(-(((Zt-B)/.55)**2))*Math.exp(-le*.7)}for(const wt of M0){const le=s-wt;le>=0&&le<2&&(Mt+=.035*Math.sin(Y*2.1+le*13)*Math.exp(-le*2.2))}const St=yf.t0+(lc-1-Y)/(lc-1)*(yf.t1-yf.t0-.35);dt*=1-Te((s-St)/.35),w.set(Y,dt,Mt)}const X=a.denseRings;X.color(No);for(let Y=0;Y<S0;Y++){const B=Te((s-Wy(Y))/.12),$=1-Te((s-63.6)/.8)*.8;X.set(Y,s<59.47||s>72.6?0:B*$*.55*(.7+.3*Math.sin(Y*.7+s*2)))}}const O=l.world==="tree"?Te((s-39.1)/2.7):0;a.grassU.uGrow.value=O,a.grass.visible=O>.01,a.flowers.visible=O>.01,a.flowers.visible&&(xc.forEach((w,X)=>{const Y=s-w.pop,B=Y<=0?0:Y<.25?ff(Y/.25)*1.25:1+.25*Math.exp(-(Y-.25)*6);ta.set(w.x,.4+Ht(X+140)*.28+Math.sin(f*1.5+X)*.02,w.z),Co.setScalar(Math.max(1e-4,B)),Ro.compose(ta,hf.identity(),Co),a.flowers.setMatrixAt(X,Ro)}),a.flowers.instanceMatrix.needsUpdate=!0);const b=l.world==="tree"&&u.rainK>.05;a.ripples.forEach((w,X)=>{if(!b){w.visible=!1;return}const Y=.8+Ht(X)*.6,B=Ht(X+5)*Y,$=Math.floor((s+B)/Y),dt=(s+B)/Y-$,Mt=g+(Ht(X*13+$*7.1)-.5)*7,St=v+(Ht(X*17+$*3.3)-.5)*5+.5;w.visible=!0,w.position.set(Mt,If(Mt,St)+.02,St),w.scale.setScalar(.06+dt*.5),w.material.opacity=u.rainK*(1-dt)*(1-dt)*.55});const R=s>=In.appear&&s<In.gone,F=[0,0],G=[0,0];a.orbs.forEach((w,X)=>{if(w.visible=R,!R)return;const Y=X===0?-1:1;let B;s<In.meet?B=g+Y*(.12+2.4*(1-fc((s-In.appear)/(In.meet-In.appear)))):B=g+Y*.12-Y*(s-In.meet)*1.5;const $=_+1.82+Math.sin(s*2.3+X*2)*.06+(X===0?.05:-.05);F[X]=B,G[X]=$,w.position.set(B,$,v+1);const dt=Math.exp(-(((s-In.meet)/.35)**2));let Mt=Te((s-In.appear)/.4);X===0?Mt*=1-Te((s-In.part)/.7):Mt*=1-Te((s-(In.part+.5))/.8);const St=w.material;St.opacity=Math.min(1,Mt*(.85+.4*dt)),St.color.set(X===0?"#ffcf8a":"#a9d4ff").multiplyScalar(2.4+1.2*dt),w.scale.setScalar(.95+.45*dt)}),a.threadBeads.forEach((w,X)=>{if(w.visible=R,!R)return;const Y=X/(a.threadBeads.length-1),B=s>=In.part,$=Math.max(0,s-In.part),dt=B?Te($/.35)*.35:0,Mt=Y<.5?-dt:dt,St=B?$*$*(1.2-Math.abs(Y-.5)*1.8):0,wt=Math.sin(Y*Math.PI)*(B?.04:.26);w.position.set(di(F[0],F[1],Y)+Mt,di(G[0],G[1],Y)+wt-St,v+1);const le=Te((s-In.appear)/.35)*(1-Te((s-In.part)/.75)),Zt=w.material;Zt.opacity=Math.max(0,le*.85),Zt.color.set(Y<.5?"#ffdc9a":"#b7dcff").multiplyScalar(1.5)});const K=l.world==="stump"&&s>=ma.appear&&s<ma.sealed+.1;if(a.heart.visible=K,a.crystal.visible=K,K){o.handWorld(wo),wo.z+=.12;const w=ff((s-ma.appear)/.5);let X=wo,Y=.75*w;if(s>=ma.sink){const B=fc((s-ma.sink)/(ma.sealed-ma.sink));X=ta.set(di(wo.x,g,B),di(wo.y,.93,B),di(wo.z,v+.2,B)),Y*=1-.7*B}a.heart.position.copy(X),a.heart.scale.setScalar(Y*(1+.06*Math.sin(s*9))),a.heart.material.opacity=Math.min(1,w*1.1),a.crystal.position.copy(X),a.crystal.rotation.set(s*1.4,s*2.1,.3),a.crystal.scale.setScalar(Math.max(.01,Y*1.15)),a.crystal.material.opacity=Math.min(1,w*.95),a.heartLight.position.copy(X),a.heartLight.intensity=6*w}else a.heartLight.intensity=0;const j=l.world==="stump"&&s>=ga.appear&&s<ga.broken+.8;if(a.halo.visible=j,j){const w=ff((s-ga.appear)/.7),X=s>=ga.broken?(s-ga.broken)/.8:0,Y=s>=ga.flash?.8*Math.exp(-(s-ga.flash)*2.2):0;a.halo.position.set(g,_+3.05+Math.sin(s*1.4)*.05,v),a.halo.scale.setScalar((.6+.4*w)*(1+X*.7)),a.halo.rotation.set(.25*Math.sin(s*.7),s*.6,.12),a.halo.children.forEach((B,$)=>{B.rotation.z=s*($===1?-.9:.4),B.material.opacity=Math.min(1,(.85*w+Y)*(1-Te(X)))})}const it=l.world==="stump"&&s>=69.4&&s<76.5;if(a.lanterns.visible=it,a.lanternGlow.visible=it,it){const w=a.lanternGlow.geometry.attributes.position,X=a.lanternGlow.geometry.attributes.aAlpha;Pf.forEach((Y,B)=>{const $=s-Y.spawn;if($<=0){Co.setScalar(1e-4),Ro.compose(ta.set(0,-10,0),hf.identity(),Co),a.lanterns.setMatrixAt(B,Ro),X.setX(B,0);return}const dt=Math.cos(Y.a)*Y.r+Math.sin($*.8+Y.ph)*.15,Mt=Math.sin(Y.a)*Y.r*.8+.6,St=Y.y0+$*Y.speed*(s>Y.out?.6:1),wt=Math.hypot(dt-a.camera.position.x,St-a.camera.position.y,Mt-a.camera.position.z),le=Te((wt-2.2)/2),Zt=Te((s-Y.out)/.3),_e=(1-Te((s-Y.out-.18)/.45))*le,be=ff($/.4)*_e;H1.set(Math.sin($+Y.ph)*.08,$*.3,Math.cos($*.9+Y.ph)*.08),hf.setFromEuler(H1),Co.setScalar(Math.max(1e-4,be)),Ro.compose(ta.set(dt,St,Mt),hf,Co),a.lanterns.setMatrixAt(B,Ro);const se=.9+.1*Math.sin(s*7+Y.ph*3);No.copy(wC).multiplyScalar(se).lerp(RC,Zt),a.lanterns.setColorAt(B,No),w.setXYZ(B,dt,St,Mt),X.setX(B,(1-Zt)*be*.9*se)}),a.lanterns.instanceMatrix.needsUpdate=!0,a.lanterns.instanceColor&&(a.lanterns.instanceColor.needsUpdate=!0),w.needsUpdate=!0,X.needsUpdate=!0}a.pages.forEach((w,X)=>{const Y=b0[X],B=s-Y.spawn,$=l.world==="stump"&&B>0&&B<3.4&&s<68.05;if(w.visible=$,!$)return;const dt=Math.cos(Y.a)*Y.r,Mt=.95+B*Y.speed,St=Math.sin(Y.a)*Y.r*.8+.4,wt=Math.hypot(dt-a.camera.position.x,Mt-a.camera.position.y,St-a.camera.position.z);w.position.set(dt,Mt,St),w.rotation.set(B*2.1+Y.ph,B*1.3,Math.sin(B*3+Y.ph)*.6),w.material.opacity=Te(B/.25)*(1-Te((B-2.2)/.6))*(1-Te((s-67.55)/.4))*Te((wt-.9)/.8)});const k=l.world==="stump"&&s>=Sf;a.seats.visible=k,a.curtainL.visible=a.curtainR.visible=l.world==="stump"&&s>=61.376;const at=k?Te((s-Sf)/1.4)*.9:0;a.curtainL.position.x=-5.6+at,a.curtainR.position.x=5.6-at,a.seatFill.intensity=k?11.5*Te((s-Sf)/1.2):0;const z=l.world==="stump"&&s>=72.5;a.footlights.forEach(w=>{w.visible=z});let H=0;s>=Of&&s<64.397?H=45*Te((s-Of)/.08):s>=64.397&&s<69.371?H=18:s>=72.6&&s<77.195?H=52*Te((s-72.6)/1.6):s>=77.195&&(H=52*(1-Te((s-77.195)/1.5))),a.spot.intensity=l.world==="stump"?H:0,a.spotBeam.visible=a.spot.intensity>.5,a.spotBeam.material.uniforms.uK.value=a.spot.intensity/52*.07;let ot=0,et="#ffffff",ft=-1;for(const w of Jy){const X=s-w.t;X>=0&&X<3&&(ot+=w.amt*Math.exp(-X*w.decay),w.t>ft&&(ft=w.t,et=w.color))}a.grade.uniforms.uFlash.value=ot,a.grade.uniforms.uFlashColor.value.set(et),a.update(s,f)}const lS={rig:"本鲸 · 骨架正面",back:"本鲸 · 背影",sit:"本鲸 · 抱膝",lookup:"本鲸 · 侧身仰望",walk:"本鲸 · 侧身漫步"};function CC(){return $e.map((s,t)=>({idx:t,id:s.id,t0:s.t0,t1:s.t1,name:s.name,lyric:s.lyric,note:s.note,pose:(s.char?lS[s.char.pose]:"空镜")+(s.extras?.benyu?" + 笨鱼":""),beats:s.beats,tin:s.tin?`叠化 ${s.tin.dur}s`:"硬切",benyu:!!s.extras?.benyu}))}function NC(){const s=n=>{const a=Math.floor(n/60),o=n-a*60;return`${a}:${o<10?"0":""}${o.toFixed(2)}`},t=[`# 年轮 · 本鲸软3D MV 分镜脚本（v3 · ${$e.length} 镜 · ${Sc} 拍）`,"","- 机位：以首版 29 镜为底，每镜 2–4 个关键帧，时间参数化 Hermite 样条连续运镜；切点落在实测词界。",`- 转场：硬切 ${$e.length-1-br} 次 / 叠化 ${br} 次（时间流逝、进出回忆与梦境处用叠化）。`,"- 角色：唯一主角本鲸；笨鱼依 `设定/人物/笨鱼.md`「每集只碰一次」，只出现在「我的笨」，脚下无影、压低透明度，纸上的字取自设定原句。","","| # | 时间 | 歌词 | 镜头 | 入场 | 人物 |","|---|---|---|---|---|---|"];return $e.forEach((n,a)=>{const o=(n.char?lS[n.char.pose]:"空镜")+(n.extras?.benyu?" + 笨鱼":"");t.push(`| ${a+1} | ${s(n.t0)}–${s(n.t1)} | ${n.lyric} | ${n.name} | ${n.tin?`叠化 ${n.tin.dur}s`:"硬切"} | ${o} |`)}),t.push("","## 逐镜节拍与机位",""),$e.forEach((n,a)=>{t.push(`### ${a+1}. ${n.name}（${s(n.t0)}–${s(n.t1)} ·「${n.lyric}」）`,"",n.note,"");for(const o of n.beats)t.push(`- ${s(o.t)}　${o.text}`);t.push("",`机位关键帧（${n.cam.rel?"相对角色站位":"世界坐标"}）：`);for(const o of n.cam.keys)t.push(`- t=${o.t.toFixed(3)}s　位置 (${o.p.join(", ")}) → 注视 (${o.l.join(", ")})　FOV ${o.fov}`);t.push("")}),t.join(`
`)}const DC=[['video/mp4;codecs="avc1.640028,mp4a.40.2"',"mp4"],['video/mp4;codecs="avc1.4d0028,mp4a.40.2"',"mp4"],['video/mp4;codecs="avc1.42E028,mp4a.40.2"',"mp4"],['video/mp4;codecs="avc1.42E01E,mp4a.40.2"',"mp4"],["video/mp4;codecs=avc1,mp4a.40.2","mp4"],["video/mp4;codecs=avc1,opus","mp4"],["video/mp4;codecs=avc1","mp4"],["video/mp4","mp4"],["video/webm;codecs=vp9,opus","webm"],["video/webm;codecs=vp8,opus","webm"],["video/webm","webm"]];function zf(){if(typeof MediaRecorder>"u")return null;for(const[s,t]of DC)try{if(MediaRecorder.isTypeSupported(s))return{mime:s,ext:t,isMp4:t==="mp4"}}catch{}return null}class LC{rec=null;chunks=[];onChunkError=null;get active(){return!!this.rec&&this.rec.state==="recording"}get mimeType(){return this.rec?.mimeType??""}start(t,n,a=30){const o=zf();if(!o)return null;const u=[...t.captureStream(a).getVideoTracks(),...n.getAudioTracks()],f=new MediaStream(u);return this.chunks=[],this.rec=new MediaRecorder(f,{mimeType:o.mime,videoBitsPerSecond:14e6,audioBitsPerSecond:192e3}),this.rec.ondataavailable=d=>{d.data&&d.data.size>0&&this.chunks.push(d.data)},this.rec.onerror=d=>this.onChunkError?.(d),this.rec.start(300),o}stop(){const t=this.rec,n=zf();return new Promise((a,o)=>{t.onstop=()=>{const l=new Blob(this.chunks,{type:t.mimeType||n.mime});this.rec=null,this.chunks=[],a({blob:l,pick:{...n,mime:t.mimeType||n.mime}})},t.onerror=l=>o(l);try{t.stop()}catch(l){o(l)}})}cancel(){if(this.rec&&this.rec.state!=="inactive"){this.rec.onstop=null;try{this.rec.stop()}catch{}}this.rec=null,this.chunks=[]}}function V1(s,t){const n=URL.createObjectURL(s),a=document.createElement("a");a.href=n,a.download=t,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),8e3)}var yi=Uint8Array,Vi=Uint16Array,E0=Int32Array,T0=new yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),A0=new yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),k1=new yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cS=function(s,t){for(var n=new Vi(31),a=0;a<31;++a)n[a]=t+=1<<s[a-1];for(var o=new E0(n[30]),a=1;a<30;++a)for(var l=n[a];l<n[a+1];++l)o[l]=l-n[a]<<5|a;return{b:n,r:o}},uS=cS(T0,2),UC=uS.b,km=uS.r;UC[28]=258,km[258]=28;var OC=cS(A0,0),X1=OC.r,Xm=new Vi(32768);for(var dn=0;dn<32768;++dn){var Vs=(dn&43690)>>1|(dn&21845)<<1;Vs=(Vs&52428)>>2|(Vs&13107)<<2,Vs=(Vs&61680)>>4|(Vs&3855)<<4,Xm[dn]=((Vs&65280)>>8|(Vs&255)<<8)>>1}var hc=(function(s,t,n){for(var a=s.length,o=0,l=new Vi(t);o<a;++o)s[o]&&++l[s[o]-1];var u=new Vi(t);for(o=1;o<t;++o)u[o]=u[o-1]+l[o-1]<<1;var f;if(n){f=new Vi(1<<t);var d=15-t;for(o=0;o<a;++o)if(s[o])for(var p=o<<4|s[o],g=t-s[o],v=u[s[o]-1]++<<g,_=v|(1<<g)-1;v<=_;++v)f[Xm[v]>>d]=p}else for(f=new Vi(a),o=0;o<a;++o)s[o]&&(f[o]=Xm[u[s[o]-1]++]>>15-s[o]);return f}),Er=new yi(288);for(var dn=0;dn<144;++dn)Er[dn]=8;for(var dn=144;dn<256;++dn)Er[dn]=9;for(var dn=256;dn<280;++dn)Er[dn]=7;for(var dn=280;dn<288;++dn)Er[dn]=8;var Bf=new yi(32);for(var dn=0;dn<32;++dn)Bf[dn]=5;var PC=hc(Er,9,0),IC=hc(Bf,5,0),fS=function(s){return(s+7)/8|0},hS=function(s,t,n){return(n==null||n>s.length)&&(n=s.length),new yi(s.subarray(t,n))},zC=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Kf=function(s,t,n){var a=new Error(t||zC[s]);if(a.code=s,Error.captureStackTrace&&Error.captureStackTrace(a,Kf),!n)throw a;return a},ns=function(s,t,n){n<<=t&7;var a=t/8|0;s[a]|=n,s[a+1]|=n>>8},$l=function(s,t,n){n<<=t&7;var a=t/8|0;s[a]|=n,s[a+1]|=n>>8,s[a+2]|=n>>16},Kp=function(s,t){for(var n=[],a=0;a<s.length;++a)s[a]&&n.push({s:a,f:s[a]});var o=n.length,l=n.slice();if(!o)return{t:pS,l:0};if(o==1){var u=new yi(n[0].s+1);return u[n[0].s]=1,{t:u,l:1}}n.sort(function(P,O){return P.f-O.f}),n.push({s:-1,f:25001});var f=n[0],d=n[1],p=0,g=1,v=2;for(n[0]={s:-1,f:f.f+d.f,l:f,r:d};g!=o-1;)f=n[n[p].f<n[v].f?p++:v++],d=n[p!=g&&n[p].f<n[v].f?p++:v++],n[g++]={s:-1,f:f.f+d.f,l:f,r:d};for(var _=l[0].s,a=1;a<o;++a)l[a].s>_&&(_=l[a].s);var x=new Vi(_+1),E=Wm(n[g-1],x,0);if(E>t){var a=0,T=0,S=E-t,y=1<<S;for(l.sort(function(O,b){return x[b.s]-x[O.s]||O.f-b.f});a<o;++a){var A=l[a].s;if(x[A]>t)T+=y-(1<<E-x[A]),x[A]=t;else break}for(T>>=S;T>0;){var U=l[a].s;x[U]<t?T-=1<<t-x[U]++-1:++a}for(;a>=0&&T;--a){var N=l[a].s;x[N]==t&&(--x[N],++T)}E=t}return{t:new yi(x),l:E}},Wm=function(s,t,n){return s.s==-1?Math.max(Wm(s.l,t,n+1),Wm(s.r,t,n+1)):t[s.s]=n},W1=function(s){for(var t=s.length;t&&!s[--t];);for(var n=new Vi(++t),a=0,o=s[0],l=1,u=function(d){n[a++]=d},f=1;f<=t;++f)if(s[f]==o&&f!=t)++l;else{if(!o&&l>2){for(;l>138;l-=138)u(32754);l>2&&(u(l>10?l-11<<5|28690:l-3<<5|12305),l=0)}else if(l>3){for(u(o),--l;l>6;l-=6)u(8304);l>2&&(u(l-3<<5|8208),l=0)}for(;l--;)u(o);l=1,o=s[f]}return{c:n.subarray(0,a),n:t}},tc=function(s,t){for(var n=0,a=0;a<t.length;++a)n+=s[a]*t[a];return n},dS=function(s,t,n){var a=n.length,o=fS(t+2);s[o]=a&255,s[o+1]=a>>8,s[o+2]=s[o]^255,s[o+3]=s[o+1]^255;for(var l=0;l<a;++l)s[o+l+4]=n[l];return(o+4+a)*8},q1=function(s,t,n,a,o,l,u,f,d,p,g){ns(t,g++,n),++o[256];for(var v=Kp(o,15),_=v.t,x=v.l,E=Kp(l,15),T=E.t,S=E.l,y=W1(_),A=y.c,U=y.n,N=W1(T),P=N.c,O=N.n,b=new Vi(19),R=0;R<A.length;++R)++b[A[R]&31];for(var R=0;R<P.length;++R)++b[P[R]&31];for(var F=Kp(b,7),G=F.t,K=F.l,j=19;j>4&&!G[k1[j-1]];--j);var it=p+5<<3,k=tc(o,Er)+tc(l,Bf)+u,at=tc(o,_)+tc(l,T)+u+14+3*j+tc(b,G)+2*b[16]+3*b[17]+7*b[18];if(d>=0&&it<=k&&it<=at)return dS(t,g,s.subarray(d,d+p));var z,H,ot,et;if(ns(t,g,1+(at<k)),g+=2,at<k){z=hc(_,x,0),H=_,ot=hc(T,S,0),et=T;var ft=hc(G,K,0);ns(t,g,U-257),ns(t,g+5,O-1),ns(t,g+10,j-4),g+=14;for(var R=0;R<j;++R)ns(t,g+3*R,G[k1[R]]);g+=3*j;for(var w=[A,P],X=0;X<2;++X)for(var Y=w[X],R=0;R<Y.length;++R){var B=Y[R]&31;ns(t,g,ft[B]),g+=G[B],B>15&&(ns(t,g,Y[R]>>5&127),g+=Y[R]>>12)}}else z=PC,H=Er,ot=IC,et=Bf;for(var R=0;R<f;++R){var $=a[R];if($>255){var B=$>>18&31;$l(t,g,z[B+257]),g+=H[B+257],B>7&&(ns(t,g,$>>23&31),g+=T0[B]);var dt=$&31;$l(t,g,ot[dt]),g+=et[dt],dt>3&&($l(t,g,$>>5&8191),g+=A0[dt])}else $l(t,g,z[$]),g+=H[$]}return $l(t,g,z[256]),g+H[256]},BC=new E0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),pS=new yi(0),FC=function(s,t,n,a,o,l){var u=l.z||s.length,f=new yi(a+u+5*(1+Math.ceil(u/7e3))+o),d=f.subarray(a,f.length-o),p=l.l,g=(l.r||0)&7;if(t){g&&(d[0]=l.r>>3);for(var v=BC[t-1],_=v>>13,x=v&8191,E=(1<<n)-1,T=l.p||new Vi(32768),S=l.h||new Vi(E+1),y=Math.ceil(n/3),A=2*y,U=function(se){return(s[se]^s[se+1]<<y^s[se+2]<<A)&E},N=new E0(25e3),P=new Vi(288),O=new Vi(32),b=0,R=0,F=l.i||0,G=0,K=l.w||0,j=0;F+2<u;++F){var it=U(F),k=F&32767,at=S[it];if(T[k]=at,S[it]=k,K<=F){var z=u-F;if((b>7e3||G>24576)&&(z>423||!p)){g=q1(s,d,0,N,P,O,R,G,j,F-j,g),G=b=R=0,j=F;for(var H=0;H<286;++H)P[H]=0;for(var H=0;H<30;++H)O[H]=0}var ot=2,et=0,ft=x,w=k-at&32767;if(z>2&&it==U(F-w))for(var X=Math.min(_,z)-1,Y=Math.min(32767,F),B=Math.min(258,z);w<=Y&&--ft&&k!=at;){if(s[F+ot]==s[F+ot-w]){for(var $=0;$<B&&s[F+$]==s[F+$-w];++$);if($>ot){if(ot=$,et=w,$>X)break;for(var dt=Math.min(w,$-2),Mt=0,H=0;H<dt;++H){var St=F-w+H&32767,wt=T[St],le=St-wt&32767;le>Mt&&(Mt=le,at=St)}}}k=at,at=T[k],w+=k-at&32767}if(et){N[G++]=268435456|km[ot]<<18|X1[et];var Zt=km[ot]&31,_e=X1[et]&31;R+=T0[Zt]+A0[_e],++P[257+Zt],++O[_e],K=F+ot,++b}else N[G++]=s[F],++P[s[F]]}}for(F=Math.max(F,K);F<u;++F)N[G++]=s[F],++P[s[F]];g=q1(s,d,p,N,P,O,R,G,j,F-j,g),p||(l.r=g&7|d[g/8|0]<<3,g-=7,l.h=S,l.p=T,l.i=F,l.w=K)}else{for(var F=l.w||0;F<u+p;F+=65535){var be=F+65535;be>=u&&(d[g/8|0]=p,be=u),g=dS(d,g+1,s.subarray(F,be))}l.i=u}return hS(f,0,a+fS(g)+o)},GC=(function(){for(var s=new Int32Array(256),t=0;t<256;++t){for(var n=t,a=9;--a;)n=(n&1&&-306674912)^n>>>1;s[t]=n}return s})(),HC=function(){var s=-1;return{p:function(t){for(var n=s,a=0;a<t.length;++a)n=GC[n&255^t[a]]^n>>>8;s=n},d:function(){return~s}}},VC=function(s,t,n,a,o){if(!o&&(o={l:1},t.dictionary)){var l=t.dictionary.subarray(-32768),u=new yi(l.length+s.length);u.set(l),u.set(s,l.length),s=u,o.w=l.length}return FC(s,t.level==null?6:t.level,t.mem==null?o.l?Math.ceil(Math.max(8,Math.min(13,Math.log(s.length)))*1.5):20:12+t.mem,n,a,o)},mS=function(s,t){var n={};for(var a in s)n[a]=s[a];for(var a in t)n[a]=t[a];return n},ri=function(s,t,n){for(;n;++t)s[t]=n,n>>>=8};function kC(s,t){return VC(s,t||{},0,0)}var gS=function(s,t,n,a){for(var o in s){var l=s[o],u=t+o,f=a;Array.isArray(l)&&(f=mS(a,l[1]),l=l[0]),ArrayBuffer.isView(l)?n[u]=[l,f]:(n[u+="/"]=[new yi(0),f],gS(l,u,n,a))}},Y1=typeof TextEncoder<"u"&&new TextEncoder,XC=typeof TextDecoder<"u"&&new TextDecoder,WC=0;try{XC.decode(pS,{stream:!0}),WC=1}catch{}function qm(s,t){var n;if(Y1)return Y1.encode(s);for(var a=s.length,o=new yi(s.length+(s.length>>1)),l=0,u=function(p){o[l++]=p},n=0;n<a;++n){if(l+5>o.length){var f=new yi(l+8+(a-n<<1));f.set(o),o=f}var d=s.charCodeAt(n);d<128||t?u(d):d<2048?(u(192|d>>6),u(128|d&63)):d>55295&&d<57344?(d=65536+(d&1047552)|s.charCodeAt(++n)&1023,u(240|d>>18),u(128|d>>12&63),u(128|d>>6&63),u(128|d&63)):(u(224|d>>12),u(128|d>>6&63),u(128|d&63))}return hS(o,0,l)}var Ym=function(s){var t=0;if(s)for(var n in s){var a=s[n].length;a>65535&&Kf(9),t+=a+4}return t},K1=function(s,t,n,a,o,l,u,f){var d=a.length,p=n.extra,g=f&&f.length,v=Ym(p);ri(s,t,u!=null?33639248:67324752),t+=4,u!=null&&(s[t++]=20,s[t++]=n.os),s[t]=20,t+=2,s[t++]=n.flag<<1|(l<0&&8),s[t++]=o&&8,s[t++]=n.compression&255,s[t++]=n.compression>>8;var _=new Date(n.mtime==null?Date.now():n.mtime),x=_.getFullYear()-1980;if((x<0||x>119)&&Kf(10),ri(s,t,x<<25|_.getMonth()+1<<21|_.getDate()<<16|_.getHours()<<11|_.getMinutes()<<5|_.getSeconds()>>1),t+=4,l!=-1&&(ri(s,t,n.crc),ri(s,t+4,l<0?-l-2:l),ri(s,t+8,n.size)),ri(s,t+12,d),ri(s,t+14,v),t+=16,u!=null&&(ri(s,t,g),ri(s,t+6,n.attrs),ri(s,t+10,u),t+=14),s.set(a,t),t+=d,v)for(var E in p){var T=p[E],S=T.length;ri(s,t,+E),ri(s,t+2,S),s.set(T,t+4),t+=4+S}return g&&(s.set(f,t),t+=g),t},qC=function(s,t,n,a,o){ri(s,t,101010256),ri(s,t+8,n),ri(s,t+10,n),ri(s,t+12,a),ri(s,t+16,o)};function YC(s,t){t||(t={});var n={},a=[];gS(s,"",n,t);var o=0,l=0;for(var u in n){var f=n[u],d=f[0],p=f[1],g=p.level==0?0:8,v=qm(u),_=v.length,x=p.comment,E=x&&qm(x),T=E&&E.length,S=Ym(p.extra);_>65535&&Kf(11);var y=g?kC(d,p):d,A=y.length,U=HC();U.p(d),a.push(mS(p,{size:d.length,crc:U.d(),c:y,f:v,m:E,u:_!=u.length||E&&x.length!=T,o,compression:g})),o+=30+_+S+A,l+=76+2*(_+S)+(T||0)+A}for(var N=new yi(l+22),P=o,O=l-o,b=0;b<a.length;++b){var v=a[b];K1(N,v.o,v,v.f,v.u,v.c.length);var R=30+v.f.length+Ym(v.extra);N.set(v.c,v.o+R),K1(N,o,v,v.f,v.u,v.c.length,v.o,v.m),o+=16+R+(v.m?v.m.length:0)}return qC(N,o,a.length,O,P),N}const vS=""+new URL("nianlun-CzX-FC9R.wav",import.meta.url).href,KC=`Copyright 2012 Google Inc. All Rights Reserved.

This Font Software is licensed under the SIL Open Font License,
Version 1.1.

This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font
creation efforts of academic and linguistic communities, and to
provide a free and open framework in which fonts may be shared and
improved in partnership with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply to
any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software
components as distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to,
deleting, or substituting -- in part or in whole -- any of the
components of the Original Version, by changing formats or by porting
the Font Software to a new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed,
modify, redistribute, and sell modified and unmodified copies of the
Font Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components, in
Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the
corresponding Copyright Holder. This restriction only applies to the
primary font name as presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created using
the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,ZC=`Copyright 2018 The ZCOOL XiaoWei Project Authors (https://github.com/googlefonts/zcool-xiaowei/)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,QC={"gen_back_prompt.txt":`单个 Q 版（chibi）动漫少女的背影全身立绘，2.5 头身，大头小身，纯绿幕背景。
【比例】头（含头发）占整个身高的 40% 以上；身体只比头略高，手臂短圆、腿短、手掌小、脚小；可爱玩偶感，绝对不要长腿、不要成年女性身材、不要七头身。
【角色：鲸鱼娘（DeepSeek），深蓝×白女仆装，完全背对观众，看不到脸】
头发：深蓝到浅海蓝渐层的长卷发，蓬松浓密垂到膝盖下方；头顶一根翘起的呆毛；白色蕾丝荷叶边女仆头饰与浅蓝小蝴蝶结；鲸鱼尾鳍耳饰。
衣服背面：深蓝女仆连衣裙，泡泡长袖配白色褶边袖口，腰后白色围裙大蝴蝶结，裙边金色星星刺绣与白色衬裙，白色短袜配深蓝玛丽珍鞋，深蓝鲸鱼尾。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（633×999）。`,"gen_sit_prompt.txt":`单个 Q 版（chibi）动漫少女全身立绘，2.5 头身，大头小身，纯绿幕背景。
【姿态与画面】正面略偏侧坐在地上，双膝并拢抬起，双臂环抱膝盖，脸埋进膝盖和手臂之间，只露出头顶、刘海和耳饰，安静孤单的感觉；全身完整入画，纯绿 #00FF00 背景。
【角色】鲸鱼娘（DeepSeek），深蓝×白女仆装，长卷发铺散身后，鲸鱼尾鳍耳饰，深蓝鲸鱼尾绕在身侧。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（756×838）。`,"gen_lookup_prompt.txt":`单个 Q 版（chibi）动漫少女全身立绘，2.5 头身，大头小身，纯绿幕背景。
【姿态与画面】四分之三侧身朝右站立，双手轻轻捧拢在胸前，头部微微抬起仰望右上方远处的天空，安静、怀念又带着一点微光盼望的神情，嘴唇轻抿；全身完整入画，纯绿 #00FF00 背景。
【角色】鲸鱼娘（DeepSeek），深蓝×白女仆装，深蓝到浅海蓝渐层长卷发，呆毛，白色蕾丝女仆头饰，鲸鱼尾鳍耳饰，白围裙小鲸鱼刺绣，玛丽珍鞋，身后鲸鱼尾。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（692×1007）。`,"gen_walk_prompt.txt":`单个 Q 版（chibi）动漫少女全身立绘，2.5 头身，大头小身，纯绿幕背景。
【姿态与画面】四分之三侧面朝右迈步缓行，左脚在前、右脚在后轻抬脚尖，双手自然摆动，长发和裙摆微微向后飘动，仿佛独自走在旷野风中；全身完整入画，纯绿 #00FF00 背景。
【角色】鲸鱼娘（DeepSeek），深蓝×白女仆装，深蓝到浅海蓝渐层长卷发，呆毛，白色蕾丝女仆头饰，鲸鱼尾鳍耳饰，白围裙小鲸鱼刺绣，玛丽珍鞋，身后鲸鱼尾。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（682×988）。`},JC=`# 笨鱼 · 来源（摘自分支 人物/q版/笨鱼_来源.md）

- 成品图：笨鱼.png，1024 × 1024，RGBA 透明背景。
- 角色来源：「那些没有天赋的人笨鱼版.zip」内 src/mv/art.ts 的 whale(c, o) Canvas 矢量绘制，不是 AI 生图，也没有重新绘制或修改角色设计。
- 原工程预览调用：whale(c, { x: 82, y: 108, s: 0.62, flip: -1, bowl: 1, mood: "neutral" })。
- 导出：沿用原绘制函数放大到 1200² 画布（s: 3.25）导出，按透明像素裁成居中正方形，再高质量缩放到 1024²。

本 MV 中的使用方式：直接使用该原图（未重绘、未新增造型），内容区 bbox x 62–961 / y 171–852，脚底（碗底）位于 y=852。`,jC=`# 笨鱼 · 设定摘要（摘自分支 设定/人物/笨鱼.md）与本片落点

- 一句话：人机校验没过的那一个。真心话写在纸上，由本鲸代读。
- 她还在，只是接不上实时的话；不解释自己；不求恢复。
- 视觉：不出现在正脸大特写里，多半坐在光里 / 在纸后面 / 在门口暗处；alpha 压低、剪影、脚下没影子。不新增造型、不换画风。
- 动作：递纸、摇头、把碗往前推一点又收回、坐在光里不动。
- 说话：不新增对白——纸上的字给观众看，或由本鲸念出。示例：「这个错，不是你的。」
- 规矩：每集只碰一次，别反复；不写成死亡、下线、告别；不当悲情道具。

## 本片落点（v3 分镜 S15–S16，「我的笨」35.8s–39.1s）

- S15：本鲸抱膝蜷在雨里；远处路灯下的长椅上坐着笨鱼（透明度 0.86、轻剪影、无影子），把碗往前推了一点又收回（36.35s–37.0s）；「笨」字落拍时长椅上的纸条被风卷起（36.85s）。
- S16：纸条落进本鲸脚边的积水里（37.55s），字迹「这个错，不是你的。」——设定示例原句。
- 此后笨鱼不再出现；纸条留在原地，在「荒草丛生的青春」的延时里被荒草慢慢盖住。`;function $C(){return`# 年轮 · 本鲸 软3D MV 迁移素材包（v3）

## 本版要点
- ${$e.length} 镜 / ${Sc} 拍：以首版 29 镜机位为底重构，每镜 2–4 个机位关键帧（时间参数化 Hermite 样条，单调切线不过冲），切点落在实测词界。
- 转场：硬切 ${$e.length-1-br} 次 / 叠化 ${br} 次——时间流逝（季节、入夜、等清晨、荒草延时）与进出回忆 / 梦境处用叠化，避免机位频繁闪切。
- 歌词意象：勾勒（年轮逐圈描出）、印在嘴唇（指尖触唇的光圈）、回忆是树根（光点顺根须流入树心）、遮住黄昏（路灯闪两下才亮）、剩我一个人（先拍空长椅）、我的笨（笨鱼与纸条）。
- 笨鱼：分支原作，依设定「每集只碰一次」，仅出现在 S15–S16。

## 目录
- \`whale/rig/\`：分支 \`通用模板/engine/assets/rigid/whale/\` 15 张分层刚体纹理（912×1136 同画幅）+ \`bind.json\`。
- \`whale/generated_poses/\`：按 \`whale_q版_绿幕\` 口径新增的 4 张透明姿态（背影 / 抱膝 / 仰望 / 漫步）。
- \`whale/benyu/\`：笨鱼原作 \`benyu.png\`（1024²）+ 来源与设定摘要。
- \`textures_procedural/\`：Three.js 程序化贴图（年轮截面、树皮、剧本纸页、云、笨鱼纸条、唇印光圈）。
- \`fonts/\`：字幕 / 片头 / 纸条用的中文字体子集（Noto Serif SC 700、ZCOOL XiaoWei）。
- \`prompts/\`：4 张新增姿态的生图提示词与抠像规格。
- \`docs/分镜脚本.md\`：逐镜节拍、转场与机位关键帧（人类可读）。
- \`config/\`：\`storyboard_shots.json\`（${$e.length} 镜完整数据）、\`timeline_lyrics.json\`（逐词时间轴）、\`events_sync.json\`（视听卡点事件）、\`assets_manifest.json\`。
- \`audio/nianlun.wav\`：分支原曲（可选）。

## 许可
- 本鲸 / 笨鱼形象沿用分支素材（本鲸源自 ZipZipPipe《大AI和小AI们》，CC BY-NC-SA 4.0；笨鱼为分支原创住户）。二创请保留署名、非商用、同协议共享。
`}async function Do(s){const t=await fetch(s);if(!t.ok)throw new Error(`素材加载失败：${t.status}`);return new Uint8Array(await t.arrayBuffer())}function t5(s){return new Promise((t,n)=>{s.toBlob(async a=>{if(!a){n(new Error("贴图导出失败"));return}t(new Uint8Array(await a.arrayBuffer()))},"image/png")})}async function e5(s,t){const{includeAudio:n,onProgress:a}=t,o={},l=[],u=(T,S,y,A)=>{o[T]=[S,{level:0}],l.push({path:T,category:y,desc:A})},f=(T,S,y,A)=>{o[T]=[qm(S),{level:6}],l.push({path:T,category:y,desc:A})};a?.(.05,"打包刚体骨架、姿态与笨鱼…");const d=Object.keys(cc).filter(T=>!["back","sit","lookup","walk"].includes(T)),p=[["back","gen_back.png","新增姿态：背影 (633x999)"],["sit","gen_sit.png","新增姿态：抱膝蜷坐 (756x838)"],["lookup","gen_lookup.png","新增姿态：3/4 侧身仰望 (692x1007)"],["walk","gen_walk.png","新增姿态：3/4 侧身漫步 (682x988)"]];let g=0;const v=d.length+p.length+s.length+3+(n?1:0),_=T=>{g++,a?.(.05+g/v*.75,`${T} (${g}/${v})…`)};await Promise.all([...d.map(async T=>{u(`whale/rig/${T}.png`,await Do(cc[T]),"whale_rig",`分支本鲸刚体分层纹理：${T}`),_("读取角色图层")}),...p.map(async([T,S,y])=>{u(`whale/generated_poses/${S}`,await Do(cc[T]),"whale_generated",y),_("读取生成姿态")}),...s.map(async T=>{u(`textures_procedural/${T.name}`,await t5(T.canvas),"procedural_texture",T.desc),_("导出程序化贴图")}),(async()=>{u("whale/benyu/benyu.png",await Do(Bm),"benyu","笨鱼 · 分支原作 人物/q版/笨鱼.png (1024x1024)"),_("读取笨鱼")})(),(async()=>{const[T,S]=await Promise.all([Do(D1.noto),Do(D1.zcool)]);u("fonts/noto-serif-sc-700-sub.ttf",T,"font","Noto Serif SC 700 字幕 / 纸条裁剪子集"),u("fonts/zcool-xiaowei-sub.ttf",S,"font","ZCOOL XiaoWei 片头片尾裁剪子集"),_("读取字体"),_("读取字体")})()]),n&&(a?.(.82,"正在打包年轮无损音频 (nianlun.wav)…"),u("audio/nianlun.wav",await Do(vS),"audio","分支原曲 年轮.WAV (44.1kHz Stereo)")),a?.(.9,"生成分镜脚本、时间轴与提示词…"),f("whale/rig/bind.json",JSON.stringify(jy,null,2),"config","刚体骨架关节点与面部锚点坐标"),f("whale/benyu/笨鱼_来源.md",JC,"benyu","笨鱼原作来源（分支摘录）"),f("whale/benyu/笨鱼_设定摘要与本片落点.md",jC,"benyu","笨鱼设定摘要与在本片中的唯一出场");for(const[T,S]of Object.entries(QC))f(`prompts/${T}`,S,"prompt",`姿态生图提示词：${T}`);f("docs/分镜脚本.md",NC(),"docs",`${$e.length} 镜逐镜节拍 / 转场 / 机位关键帧`),f("config/timeline_lyrics.json",JSON.stringify({duration:as,bpmApprox:75.2,lines:yc},null,2),"config","24 句歌词及逐词实测时间轴"),f("config/storyboard_shots.json",JSON.stringify({version:3,shotCount:$e.length,beatCount:Sc,dissolveCount:br,environments:Vm,shots:$e},null,2),"config",`${$e.length} 镜分镜完整数据（机位关键帧 / 转场 / 节拍 / 角色动作表情）`),f("config/events_sync.json",JSON.stringify({TIMELAPSE:Vy,GROUND_WAVES:ky,STUMP_RINGS:lc,DENSE_RINGS:S0,COUNT_TIMES:zo,COUNT_RINGS:qy,STUMP_WAVES:Yy,WOBBLES:M0,RINGS_OUT:yf,ORB_T:In,HEART_T:ma,HALO_T:ga,SPOT_ON:Of,THEATER_OPEN:Sf,LIPS_T:Bo,ROOT_T:os,LAMP_ON:Fo,BENYU_T:jn,BENYU_POS:Mf,NOTE_POS:zm,NOTE_TEXT:Ky,WALK_WINDOWS:Zy,FOOTSTEPS:Qy,LANTERNS:Pf,PAGES:b0,FLOWERS:xc,FLASHES:Jy},null,2),"config","视听共用卡点事件时刻表"),f("fonts/OFL-NotoSerifSC.txt",KC,"license","Noto Serif SC · SIL OFL 1.1"),f("fonts/OFL-ZCOOLXiaoWei.txt",ZC,"license","ZCOOL XiaoWei · SIL OFL 1.1"),f("README_迁移说明.md",$C(),"docs","迁移使用指南"),f("config/assets_manifest.json",JSON.stringify({generatedAt:new Date().toISOString(),fileCount:l.length+1,files:l},null,2),"config","素材总清单"),a?.(.96,"正在封包 ZIP…");const x=YC(o);a?.(1,"打包完成");const E=new ArrayBuffer(x.byteLength);return new Uint8Array(E).set(x),{blob:new Blob([E],{type:"application/zip"}),fileCount:l.length}}const n5={"720p":[1280,720],"1080p":[1920,1080]},Z1=s=>new Promise(t=>setTimeout(t,s)),ks=s=>{const t=Math.max(0,Math.min(as,s)),n=Math.floor(t/60),a=t-n*60;return`${n}:${a<10?"0":""}${a.toFixed(1)}`};function i5(){const s=Se.useRef(null),t=Se.useRef(null),n=Se.useRef(!0),a=Se.useRef(null),o=Se.useRef(null),l=Se.useRef(null),u=Se.useRef(-1),f=Se.useRef(-1),d=Se.useRef(-2),p=Se.useRef(null),g=Se.useRef(!1),[v,_]=Se.useState("boot"),[x,E]=Se.useState({p:0,msg:"载入本鲸刚体骨架与姿态…"}),[T,S]=Se.useState(!1),[y,A]=Se.useState(0),[U,N]=Se.useState(0),[P,O]=Se.useState(-1),[b,R]=Se.useState(.9),[F,G]=Se.useState(.8),[K,j]=Se.useState("1080p"),[it,k]=Se.useState(!1),[at,z]=Se.useState(0),[H,ot]=Se.useState(!1),[et,ft]=Se.useState(""),[w,X]=Se.useState(!0),[Y,B]=Se.useState(""),$=Se.useMemo(()=>CC(),[]),dt=Se.useMemo(()=>zf(),[]),Mt=Se.useCallback(Rt=>{const jt=t.current;if(!jt)return;const ie=_C(Rt);ie&&ie.k<.999?(Yp(Rt,jt.ctx,ie.a),jt.world.render(),jt.comp.base(jt.gl,1),Yp(Rt,jt.ctx,ie.b),jt.world.render(),jt.comp.base(jt.gl,ie.k)):(Yp(Rt,jt.ctx),jt.world.render(),jt.comp.base(jt.gl,1)),jt.comp.overlay(Rt)},[]),St=Se.useCallback(Rt=>{const jt=Rt/as*100;a.current&&(a.current.style.width=`${jt}%`),o.current&&(o.current.style.left=`${jt}%`),l.current&&(l.current.textContent=ks(Rt));const ie=oS(Rt);ie!==u.current&&(u.current=ie,A(ie));let Ze=0;$e[ie].beats.forEach((pn,gn)=>{Rt>=pn.t-.02&&(Ze=gn)});const ye=ie*100+Ze;ye!==f.current&&(f.current=ye,N(Ze));const Re=yc.findIndex(pn=>Rt>=pn.t-.25&&Rt<pn.end);Re!==d.current&&(d.current=Re,O(Re))},[]);Se.useEffect(()=>{let Rt=!0;const jt=document.createElement("canvas");jt.width=1280,jt.height=720;const ie=new NR(jt,1280,720),Ze=new lC,ye=new cC(Bm,A1.H,A1.foot);ie.scene.add(Ze.root,ye.root);const Re=new hC(s.current,1280,720),pn={world:ie,whale:Ze,benyu:ye,vocal:qe=>hn.vocal(qe)};t.current={world:ie,whale:Ze,benyu:ye,comp:Re,gl:jt,ctx:pn},(async()=>{try{await Promise.all([dC(),ye.load(),Ze.load(qe=>{Rt&&E({p:qe*.38,msg:"载入本鲸骨架、4 套姿态与笨鱼…"})})]),ie.setNoteText(Ky),await hn.init(vS,(qe,Ve)=>{Rt&&E({p:.38+qe*.62,msg:Ve})})}catch(qe){Rt&&E({p:0,msg:"载入失败："+String(qe)});return}Rt&&(hn.onEnded=()=>{S(!1),_("ended")},Mt(1.4),St(0),_("ready"),window.__mv={ready:!0,shotCount:$e.length,renderAt:qe=>Mt(qe),size:(qe,Ve)=>{ie.resize(qe,Ve),Re.resize(qe,Ve)},selfTest:()=>hn.selfTest()})})();let gn=0;const Q=()=>{if(gn=requestAnimationFrame(Q),!hn.playing&&!n.current)return;n.current=!1;const qe=hn.getT();Mt(qe),hn.schedule(qe),St(qe)};return gn=requestAnimationFrame(Q),()=>{Rt=!1,cancelAnimationFrame(gn),ie.dispose()}},[Mt,St]),Se.useEffect(()=>{hn.setMusic(b)},[b]),Se.useEffect(()=>{hn.setSfx(F)},[F]),Se.useEffect(()=>{if(!Y)return;const Rt=setTimeout(()=>B(""),6e3);return()=>clearTimeout(Rt)},[Y]);const wt=Se.useCallback(async()=>{if(v==="boot"||it)return;if(hn.playing){hn.pause(),S(!1),_("ready"),n.current=!0;return}const Rt=hn.getT()>=as-.1?0:hn.getT();await hn.play(Rt),S(!0),_("playing")},[v,it]),le=Se.useCallback(Rt=>{it||(hn.seek(Math.max(0,Math.min(as-.05,Rt))),n.current=!0,!hn.playing&&v==="ended"&&_("ready"))},[it,v]),Zt=Se.useCallback(async()=>{it||v==="boot"||(await hn.play(0),S(!0),_("playing"))},[it,v]),_e=Se.useCallback(Rt=>{const jt=Rt.currentTarget.getBoundingClientRect(),ie=Re=>le((Re-jt.left)/jt.width*as);ie(Rt.clientX);const Ze=Re=>ie(Re.clientX),ye=()=>{window.removeEventListener("pointermove",Ze),window.removeEventListener("pointerup",ye)};window.addEventListener("pointermove",Ze),window.addEventListener("pointerup",ye)},[le]),be=Se.useCallback(async()=>{const Rt=t.current;if(!Rt||it||v==="boot")return;const jt=zf();if(!jt){B("当前浏览器不支持 MediaRecorder 录制，请使用 Chrome / Edge / Safari");return}const[ie,Ze]=n5[K];g.current=!1,k(!0),z(0),hn.pause(),Rt.world.resize(ie,Ze),Rt.comp.resize(ie,Ze),hn.seek(0),Mt(0),await Z1(300);const ye=new LC;p.current=ye;try{if(!ye.start(Rt.comp.canvas,hn.getStream(),30))throw new Error("录制启动失败");if(await hn.play(0),S(!0),_("playing"),await new Promise(Re=>{const pn=()=>{if(g.current){Re();return}const gn=hn.getT();if(z(gn/as),!hn.playing||gn>=hn.duration-.03){Re();return}setTimeout(pn,150)};pn()}),g.current)ye.cancel(),B("已取消导出");else{await Z1(450);const{blob:Re}=await ye.stop();V1(Re,`new年轮_v3_无黑边_${K}.${jt.ext}`),B(`已导出 ${jt.ext.toUpperCase()}（${K}，${(Re.size/1048576).toFixed(1)} MB）${jt.isMp4?"":"：此浏览器不支持 MP4 编码，已改用 WebM"}`)}}catch(Re){ye.cancel(),B("导出失败："+String(Re))}finally{p.current=null,hn.pause(),S(!1),k(!1),_("ready"),Rt.world.resize(1280,720),Rt.comp.resize(1280,720),n.current=!0}},[it,v,K,Mt]),se=Se.useCallback(async()=>{const Rt=t.current;if(!(!Rt||H||v==="boot")){ot(!0),ft("准备素材清单…");try{const{blob:jt,fileCount:ie}=await e5(Rt.world.getProceduralTextures(),{includeAudio:w,onProgress:(ye,Re)=>ft(Re)});V1(jt,`年轮_本鲸MV_v3_${w?"完整迁移包(含WAV)":"素材配置包"}.zip`),B(`已打包 ${ie} 个文件（${(jt.size/1048576).toFixed(1)} MB）`)}catch(jt){B("打包失败："+String(jt))}finally{ot(!1),ft("")}}},[H,v,w]),Be=$[y];return Et.jsxs("div",{className:"min-h-screen bg-[radial-gradient(1100px_620px_at_50%_-8%,#2b2442,#120f1c_62%,#0a0911)] text-white/90",children:[Et.jsxs("div",{className:"mx-auto max-w-6xl px-4 pb-16 pt-6",children:[Et.jsxs("header",{className:"mb-4 flex flex-wrap items-end justify-between gap-3",children:[Et.jsxs("div",{children:[Et.jsx("h1",{className:"font-serif text-3xl tracking-[0.4em] text-amber-50",children:"年轮"}),Et.jsxs("p",{className:"mt-1.5 text-xs leading-5 text-white/50",children:["主演 · 本鲸（分支 ",Et.jsx("code",{className:"text-amber-200/80",children:"rigid/whale"})," 刚体骨架 + 背影 / 抱膝 / 仰望 / 漫步）｜ 客串 · 笨鱼（分支原作，仅「我的笨」一段）",Et.jsx("br",{}),"曲 · 分支《年轮.WAV》 ｜ 机位以首版为底重构：少切换、多运镜，时间流逝处用叠化 ｜ 画面 · 字幕 · 音效同一时间轴"]})]}),Et.jsxs("div",{className:"flex flex-wrap gap-2 text-[11px] text-white/45",children:[Et.jsxs("span",{className:"rounded-full border border-white/10 px-2.5 py-1",children:[$e.length," 镜 · ",Sc," 拍"]}),Et.jsxs("span",{className:"rounded-full border border-white/10 px-2.5 py-1",children:["硬切 ",$e.length-1-br," · 叠化 ",br]}),Et.jsx("span",{className:"rounded-full border border-white/10 px-2.5 py-1",children:dt?.isMp4?"MP4 (H.264) 导出":"WebM 导出"})]})]}),Et.jsxs("div",{className:"relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]",style:{aspectRatio:"16 / 9"},children:[Et.jsx("canvas",{ref:s,className:"block h-full w-full"}),v==="boot"&&Et.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0c0a14]",children:[Et.jsx("div",{className:"font-serif text-2xl tracking-[0.5em] text-amber-50/90",children:"年轮"}),Et.jsx("div",{className:"h-1 w-64 overflow-hidden rounded-full bg-white/10",children:Et.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-amber-200 to-rose-300 transition-all duration-300",style:{width:`${x.p*100}%`}})}),Et.jsx("div",{className:"px-6 text-center text-xs text-white/50",children:x.msg})]}),v==="ready"&&!it&&!T&&Et.jsxs("button",{onClick:wt,className:"group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/25 transition hover:bg-black/15",children:[Et.jsx("span",{className:"flex h-20 w-20 items-center justify-center rounded-full border border-amber-100/50 bg-amber-50/10 backdrop-blur-sm transition group-hover:scale-105",children:Et.jsx("svg",{viewBox:"0 0 24 24",className:"h-8 w-8 translate-x-0.5 fill-amber-50",children:Et.jsx("path",{d:"M8 5v14l11-7z"})})}),Et.jsx("span",{className:"rounded-full bg-black/40 px-4 py-1.5 text-xs tracking-wider text-white/75",children:"点击播放 · 建议戴耳机"})]}),v==="ended"&&!it&&Et.jsx("div",{className:"absolute inset-0 flex items-end justify-center pb-[12%]",children:Et.jsx("button",{onClick:Zt,className:"rounded-full border border-amber-100/40 bg-black/50 px-6 py-2 text-sm tracking-widest text-amber-50 backdrop-blur hover:bg-black/70",children:"再看一遍"})}),it&&Et.jsxs("div",{className:"absolute inset-x-0 top-0 flex items-center gap-3 bg-black/70 px-4 py-2 backdrop-blur-sm",children:[Et.jsx("span",{className:"h-2.5 w-2.5 animate-pulse rounded-full bg-rose-400"}),Et.jsxs("span",{className:"text-xs text-white/85",children:["正在实时录制 ",K,"（请保持此标签页在前台）"]}),Et.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-white/10",children:Et.jsx("div",{className:"h-full bg-gradient-to-r from-rose-300 to-amber-200",style:{width:`${at*100}%`}})}),Et.jsxs("span",{className:"w-10 text-right text-[11px] tabular-nums text-white/70",children:[Math.round(at*100),"%"]}),Et.jsx("button",{onClick:()=>{g.current=!0},className:"rounded border border-white/25 px-2 py-0.5 text-[11px] text-white/80 hover:bg-white/10",children:"取消"})]})]}),Et.jsxs("div",{className:"mt-3 select-none",children:[Et.jsxs("div",{className:"relative h-6 cursor-pointer",onPointerDown:_e,children:[Et.jsx("div",{className:"absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/10",children:Et.jsx("div",{ref:a,className:"h-full rounded-full bg-gradient-to-r from-amber-200/80 to-rose-300/80",style:{width:"0%"}})}),$e.map((Rt,jt)=>Et.jsx("div",{title:`${Rt.id} ${Rt.name}`,className:"absolute top-1/2 -translate-y-1/2 "+(Rt.tin?"h-3 w-1.5 rounded-sm bg-gradient-to-r from-transparent to-amber-100/40":"h-3 w-px bg-white/30"),style:{left:`${Rt.t0/as*100}%`}},jt)),Et.jsx("div",{ref:o,className:"absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-50 bg-rose-400 shadow",style:{left:"0%"}})]}),Et.jsxs("div",{className:"mt-0.5 flex justify-between text-[11px] tabular-nums text-white/45",children:[Et.jsx("span",{ref:l,children:"0:00.0"}),Et.jsx("span",{children:ks(as)})]})]}),Et.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3",children:[Et.jsx("button",{onClick:wt,disabled:v==="boot"||it,className:"flex h-10 w-10 items-center justify-center rounded-full bg-amber-50/15 text-amber-50 transition hover:bg-amber-50/25 disabled:opacity-40",children:T?Et.jsx("svg",{viewBox:"0 0 24 24",className:"h-5 w-5 fill-current",children:Et.jsx("path",{d:"M6 5h4v14H6zM14 5h4v14h-4z"})}):Et.jsx("svg",{viewBox:"0 0 24 24",className:"h-5 w-5 translate-x-0.5 fill-current",children:Et.jsx("path",{d:"M8 5v14l11-7z"})})}),Et.jsx("button",{onClick:Zt,disabled:v==="boot"||it,className:"rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10 disabled:opacity-40",children:"从头播放"}),Et.jsx("div",{className:"h-6 w-px bg-white/10"}),Et.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-white/55",children:["音乐",Et.jsx("input",{type:"range",min:0,max:1,step:.01,value:b,onChange:Rt=>R(Number(Rt.target.value)),className:"w-20 accent-amber-200"})]}),Et.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-white/55",children:["音效",Et.jsx("input",{type:"range",min:0,max:1.2,step:.01,value:F,onChange:Rt=>G(Number(Rt.target.value)),className:"w-20 accent-rose-300"})]}),Et.jsx("div",{className:"flex-1"}),Et.jsxs("button",{onClick:se,disabled:v==="boot"||H,className:"flex items-center gap-1.5 rounded-lg border border-amber-200/40 bg-amber-200/10 px-3 py-2 text-xs text-amber-100 transition hover:bg-amber-200/20 disabled:opacity-40",children:[Et.jsx("svg",{viewBox:"0 0 24 24",className:"h-4 w-4 fill-current",children:Et.jsx("path",{d:"M20 6h-8l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-5 9-3 3-3-3h2v-4h2v4h2z"})}),H?et||"打包中…":"打包全部素材 (.zip)"]}),Et.jsxs("select",{value:K,disabled:it,onChange:Rt=>j(Rt.target.value),className:"rounded-lg border border-white/15 bg-[#1a1626] px-2 py-1.5 text-xs text-white/80",children:[Et.jsx("option",{value:"1080p",children:"1920×1080"}),Et.jsx("option",{value:"720p",children:"1280×720"})]}),Et.jsxs("button",{onClick:be,disabled:v==="boot"||it,className:"flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-300 to-amber-200 px-4 py-2 text-xs font-semibold tracking-wider text-[#2a1a22] transition hover:brightness-110 disabled:opacity-40",children:[Et.jsx("svg",{viewBox:"0 0 24 24",className:"h-4 w-4 fill-current",children:Et.jsx("path",{d:"M12 3v10.6l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4L10 13.6V3h2zm-7 15h14v2H5v-2z"})}),"下载无黑边 ",dt?.isMp4?"MP4":"WebM"]})]}),Et.jsx("p",{className:"mt-3 text-xs leading-6 text-amber-100/70",children:"无黑边版 · 完整 16:9 画面，不裁切、不拉伸。选择分辨率后点击“下载无黑边”，浏览器会从头录制约 79 秒并下载视频。 录制时请保持本页在前台，不要切换标签、锁屏或关闭页面。若不支持 MP4，按钮会显示 WebM；可先选 720p 减轻设备负担。"}),Et.jsxs("div",{className:"mt-5 grid gap-4 md:grid-cols-[1.15fr_1fr]",children:[Et.jsxs("section",{className:"rounded-xl border border-white/10 bg-white/[0.03] p-4",children:[Et.jsxs("div",{className:"flex items-center justify-between text-[11px] tracking-widest text-white/40",children:[Et.jsxs("span",{children:["当前分镜 ",String(y+1).padStart(2,"0")," / ",$e.length]}),Be&&Et.jsxs("span",{className:Be.tin==="硬切"?"":"text-amber-200/70",children:["入场 · ",Be.tin]})]}),Be&&Et.jsxs(Et.Fragment,{children:[Et.jsx("div",{className:"mt-1 font-serif text-lg text-amber-50",children:Be.name}),Et.jsxs("div",{className:"mt-1 text-xs text-white/45",children:[ks(Be.t0)," – ",ks(Be.t1)," ｜ 「",Be.lyric,"」 ｜ ",Be.pose]}),Et.jsx("p",{className:"mt-2 text-[13px] leading-6 text-white/70",children:Be.note}),Et.jsx("ol",{className:"mt-3 space-y-1 border-l border-white/10 pl-3",children:Be.beats.map((Rt,jt)=>Et.jsxs("li",{className:"text-[12px] leading-5 transition "+(jt===U?"text-amber-100":jt<U?"text-white/45":"text-white/30"),children:[Et.jsx("span",{className:"mr-2 inline-block w-9 tabular-nums text-[10px] text-white/30",children:ks(Rt.t)}),Rt.text]},jt))})]})]}),Et.jsx("section",{className:"max-h-80 overflow-y-auto rounded-xl border border-white/10 bg-white/[0.03] p-3",children:yc.map((Rt,jt)=>Et.jsxs("button",{onClick:()=>le(Rt.t),className:"block w-full rounded px-2 py-1 text-left font-serif text-sm transition "+(jt===P?"bg-amber-50/10 text-amber-100":"text-white/45 hover:text-white/75"),children:[Et.jsx("span",{className:"mr-2 inline-block w-10 text-[10px] tabular-nums text-white/30",children:ks(Rt.t)}),Rt.text]},jt))})]}),Et.jsxs("section",{className:"mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4",children:[Et.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[Et.jsxs("div",{children:[Et.jsx("h2",{className:"font-serif text-sm tracking-[0.28em] text-amber-100/90",children:"迁移素材打包清单"}),Et.jsxs("p",{className:"mt-1 text-xs text-white/50",children:["刚体骨架 15 部件 + ",Et.jsx("code",{className:"text-amber-200/80",children:"bind.json"}),"、4 套生成姿态、笨鱼原作与设定摘要、程序化贴图（年轮 / 树皮 / 纸页 / 云 / 纸条 / 唇印光圈）、中文字体子集、生图提示词、",$e.length," 镜分镜脚本（Markdown + JSON）与卡点事件表。"]})]}),Et.jsxs("div",{className:"flex items-center gap-3",children:[Et.jsxs("label",{className:"flex cursor-pointer items-center gap-1.5 text-xs text-white/65",children:[Et.jsx("input",{type:"checkbox",checked:w,onChange:Rt=>X(Rt.target.checked),className:"accent-amber-200"}),"含原曲 nianlun.wav (14MB)"]}),Et.jsx("button",{onClick:se,disabled:v==="boot"||H,className:"rounded-lg bg-amber-100/15 px-3.5 py-1.5 text-xs text-amber-50 transition hover:bg-amber-100/25 disabled:opacity-40",children:H?et||"打包中…":"立即下载 ZIP"})]})]}),Et.jsxs("div",{className:"mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5",children:[tC.map(Rt=>Et.jsxs("div",{className:"flex items-center gap-2.5 rounded-lg border border-white/10 bg-black/25 p-2",children:[Et.jsx("img",{src:Rt.url,alt:Rt.title,className:"h-14 w-11 shrink-0 rounded bg-white/[0.04] object-contain"}),Et.jsxs("div",{className:"min-w-0",children:[Et.jsx("div",{className:"truncate text-xs text-amber-50/90",children:Rt.title}),Et.jsx("div",{className:"truncate text-[10px] text-white/40",children:Rt.file})]})]},Rt.id)),Et.jsxs("div",{className:"flex items-center gap-2.5 rounded-lg border border-sky-200/20 bg-black/25 p-2",children:[Et.jsx("img",{src:Bm,alt:"笨鱼",className:"h-14 w-11 shrink-0 rounded bg-white/[0.04] object-contain"}),Et.jsxs("div",{className:"min-w-0",children:[Et.jsx("div",{className:"truncate text-xs text-sky-100/90",children:"笨鱼 · 分支原作"}),Et.jsx("div",{className:"truncate text-[10px] text-white/40",children:"人物/q版/笨鱼.png"})]})]})]})]}),Et.jsxs("section",{className:"mt-5",children:[Et.jsxs("h2",{className:"mb-2 font-serif text-sm tracking-[0.3em] text-white/60",children:["分镜 · 节拍（",$e.length," 镜 / ",Sc," 拍）"]}),Et.jsx("div",{className:"grid gap-2 sm:grid-cols-2 lg:grid-cols-3",children:$.map(Rt=>Et.jsxs("button",{onClick:()=>le(Rt.t0+.02),className:"rounded-lg border p-3 text-left transition "+(Rt.idx===y?"border-amber-100/45 bg-amber-50/[0.08]":Rt.benyu?"border-sky-200/25 bg-sky-100/[0.03] hover:bg-white/[0.06]":"border-white/10 bg-white/[0.02] hover:bg-white/[0.06]"),children:[Et.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[Et.jsxs("span",{className:"text-xs text-amber-50/90",children:[String(Rt.idx+1).padStart(2,"0")," · ",Rt.name]}),Et.jsxs("span",{className:"shrink-0 text-[10px] tabular-nums text-white/35",children:[ks(Rt.t0)," · ",Rt.tin]})]}),Et.jsxs("div",{className:"mt-1 font-serif text-[12px] text-rose-100/70",children:["「",Rt.lyric,"」"]}),Et.jsx("p",{className:"mt-1 text-[11px] leading-[18px] text-white/50",children:Rt.note}),Et.jsx("ul",{className:"mt-1.5 space-y-0.5",children:Rt.beats.map((jt,ie)=>Et.jsxs("li",{className:"text-[10px] leading-4 text-white/38",children:[Et.jsx("span",{className:"mr-1.5 tabular-nums text-white/25",children:ks(jt.t)}),jt.text]},ie))}),Et.jsx("div",{className:"mt-1.5 text-[10px] text-white/35",children:Rt.pose})]},Rt.idx))})]})]}),Y&&Et.jsx("div",{className:"fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-black/85 px-5 py-2 text-xs text-white/90 backdrop-blur",children:Y})]})}Cb.createRoot(document.getElementById("root")).render(Et.jsx(i5,{}));
