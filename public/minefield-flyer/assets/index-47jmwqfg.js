var DE=Object.defineProperty;var LE=(t,e,n)=>{for(var i in e)DE(t,i,{get:e[i],set:n[i],enumerable:!0,configurable:!0})};var sr={};LE(sr,{unstable_now:()=>Xi,unstable_IdlePriority:()=>Nu,unstable_ImmediatePriority:()=>Du,unstable_LowPriority:()=>Lu,unstable_NormalPriority:()=>ar,unstable_Profiling:()=>Wv,unstable_UserBlockingPriority:()=>Uu,unstable_cancelCallback:()=>Ou,unstable_forceFrameRate:()=>Xv,unstable_getCurrentPriorityLevel:()=>Iu,unstable_next:()=>qv,unstable_requestPaint:()=>Pu,unstable_runWithPriority:()=>Yv,unstable_scheduleCallback:()=>rr,unstable_shouldYield:()=>Fu,unstable_wrapCallback:()=>Zv},{unstable_now:(gI)=>Xi=gI,unstable_IdlePriority:(gI)=>Nu=gI,unstable_ImmediatePriority:(gI)=>Du=gI,unstable_LowPriority:(gI)=>Lu=gI,unstable_NormalPriority:(gI)=>ar=gI,unstable_Profiling:(gI)=>Wv=gI,unstable_UserBlockingPriority:(gI)=>Uu=gI,unstable_cancelCallback:(gI)=>Ou=gI,unstable_forceFrameRate:(gI)=>Xv=gI,unstable_getCurrentPriorityLevel:(gI)=>Iu=gI,unstable_next:(gI)=>qv=gI,unstable_requestPaint:(gI)=>Pu=gI,unstable_runWithPriority:(gI)=>Yv=gI,unstable_scheduleCallback:(gI)=>rr=gI,unstable_shouldYield:(gI)=>Fu=gI,unstable_wrapCallback:(gI)=>Zv=gI});var Ei=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var UE=class extends Ei{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},jr=new UE;var OE={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},IE=class{#t=OE;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},as=new IE;function Dy(t){setTimeout(t,0)}var vd=typeof window>"u"||"Deno"in globalThis;function Qe(){}function Oy(t,e){return typeof t==="function"?t(e):t}function El(t){return typeof t==="number"&&t>=0&&t!==1/0}function pu(t,e){return Math.max(t+(e||0)-Date.now(),0)}function Wi(t,e){return typeof t==="function"?t(e):t}function Qn(t,e){return typeof t==="function"?t(e):t}function mu(t,e){let{type:n="all",exact:i,fetchStatus:s,predicate:a,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==Tl(r,e.options))return!1}else if(!tr(e.queryKey,r))return!1}if(n!=="all"){let l=e.isActive();if(n==="active"&&!l)return!1;if(n==="inactive"&&l)return!1}if(typeof o==="boolean"&&e.isStale()!==o)return!1;if(s&&s!==e.state.fetchStatus)return!1;if(a&&!a(e))return!1;return!0}function gu(t,e){let{exact:n,status:i,predicate:s,mutationKey:a}=t;if(a){if(!e.options.mutationKey)return!1;if(n){if(rs(e.options.mutationKey)!==rs(a))return!1}else if(!tr(e.options.mutationKey,a))return!1}if(i&&e.state.status!==i)return!1;if(s&&!s(e))return!1;return!0}function Tl(t,e){return(e?.queryKeyHashFn||rs)(t)}function rs(t){return JSON.stringify(t,(e,n)=>yd(n)?Object.keys(n).sort().reduce((i,s)=>(i[s]=n[s],i),{}):n)}function tr(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>tr(t[n],e[n]));return!1}var PE=Object.prototype.hasOwnProperty;function _d(t,e,n=0){if(t===e)return t;if(n>500)return e;let i=Ly(t)&&Ly(e);if(!i&&!(yd(t)&&yd(e)))return e;let a=(i?t:Object.keys(t)).length,r=i?e:Object.keys(e),o=r.length,l=i?Array(o):{},c=0;for(let f=0;f<o;f++){let d=i?f:r[f],u=t[d],p=e[d];if(u===p){if(l[d]=u,i?f<a:PE.call(t,d))c++;continue}if(u===null||p===null||typeof u!=="object"||typeof p!=="object"){l[d]=p;continue}let v=_d(u,p,n+1);if(l[d]=v,v===u)c++}return a===o&&c===a?t:l}function $r(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let n in t)if(t[n]!==e[n])return!1;return!0}function Ly(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function yd(t){if(!Uy(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!Uy(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function Uy(t){return Object.prototype.toString.call(t)==="[object Object]"}function Iy(t){return new Promise((e)=>{as.setTimeout(e,t)})}function wl(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return _d(t,e);return e}function Py(t,e,n=0){let i=[...t,e];return n&&i.length>n?i.slice(1):i}function Fy(t,e,n=0){let i=[e,...t];return n&&i.length>n?i.slice(0,-1):i}var to=Symbol();function yu(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===to)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function eo(t,e){if(typeof t==="function")return t(...e);return!!t}function By(t,e,n){let i=!1,s;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(s??=e(),i)return s;if(i=!0,s.aborted)n();else s.addEventListener("abort",n,{once:!0});return s}}),t}var os=(()=>{let t=()=>vd;return{isServer(){return t()},setIsServer(e){t=e}}})();function Al(){let t,e,n=new Promise((s,a)=>{t=s,e=a});n.status="pending",n.catch(()=>{});function i(s){Object.assign(n,s),delete n.resolve,delete n.reject}return n.resolve=(s)=>{i({status:"fulfilled",value:s}),t(s)},n.reject=(s)=>{i({status:"rejected",reason:s}),e(s)},n}var zy=Dy;function FE(){let t=[],e=0,n=(o)=>{o()},i=(o)=>{o()},s=zy,a=(o)=>{if(e)t.push(o);else s(()=>{n(o)})},r=()=>{let o=t;if(t=[],o.length)s(()=>{i(()=>{o.forEach((l)=>{n(l)})})})};return{batch:(o)=>{let l;e++;try{l=o()}finally{if(e--,!e)r()}return l},batchCalls:(o)=>(...l)=>{a(()=>{o(...l)})},schedule:a,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{i=o},setScheduler:(o)=>{s=o}}}var Ae=FE();var BE=class extends Ei{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},no=new BE;function zE(t){return Math.min(1000*2**t,30000)}function xd(t){return(t??"online")==="online"?no.isOnline():!0}var vu=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function _u(t){let e=!1,n=0,i,s=Al(),a=()=>s.status!=="pending",r=(S)=>{if(!a()){let g=new vu(S);u(g),t.onCancel?.(g)}},o=()=>{e=!0},l=()=>{e=!1},c=()=>jr.isFocused()&&(t.networkMode==="always"||no.isOnline())&&t.canRun(),f=()=>xd(t.networkMode)&&t.canRun(),d=(S)=>{if(!a())i?.(),s.resolve(S)},u=(S)=>{if(!a())i?.(),s.reject(S)},p=()=>new Promise((S)=>{i=(g)=>{if(a()||c())S(g)},t.onPause?.()}).then(()=>{if(i=void 0,!a())t.onContinue?.()}),v=()=>{if(a())return;let S,g=n===0?t.initialPromise:void 0;try{S=g??t.fn()}catch(h){S=Promise.reject(h)}Promise.resolve(S).then(d).catch((h)=>{if(a())return;let m=t.retry??(os.isServer()?0:3),_=t.retryDelay??zE,x=typeof _==="function"?_(n,h):_,T=m===!0||typeof m==="number"&&n<m||typeof m==="function"&&m(n,h);if(e||!T){u(h);return}n++,t.onFail?.(n,h),Iy(x).then(()=>c()?void 0:p()).then(()=>{if(e)u(h);else v()})})};return{promise:s,status:()=>s.status,cancel:r,continue:()=>(i?.(),s),cancelRetry:o,continueRetry:l,canStart:f,start:()=>{if(f())v();else p().then(v);return s}}}var xu=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),El(this.gcTime))this.#t=as.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(os.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)as.clearTimeout(this.#t),this.#t=void 0}};function Gy(t){return{onFetch:(e,n)=>{let i=e.options,s=e.fetchOptions?.meta?.fetchMore?.direction,a=e.state.data?.pages||[],r=e.state.data?.pageParams||[],o={pages:[],pageParams:[]},l=0,c=async()=>{let f=!1,d=(v)=>{By(v,()=>e.signal,()=>f=!0)},u=yu(e.options,e.fetchOptions),p=async(v,S,g)=>{if(f)return Promise.reject(e.signal.reason);if(S==null&&v.pages.length)return Promise.resolve(v);let m=(()=>{let A={client:e.client,queryKey:e.queryKey,pageParam:S,direction:g?"backward":"forward",meta:e.options.meta};return d(A),A})(),_=await u(m),{maxPages:x}=e.options,T=g?Fy:Py;return{pages:T(v.pages,_,x),pageParams:T(v.pageParams,S,x)}};if(s&&a.length){let v=s==="backward",S=v?HE:Hy,g={pages:a,pageParams:r},h=S(i,g);o=await p(g,h,v)}else{let v=t??a.length;do{let S=l===0?r[0]??i.initialPageParam:Hy(i,o);if(l>0&&S==null)break;o=await p(o,S),l++}while(l<v)}return o};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function Hy(t,{pages:e,pageParams:n}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,n[i],n):void 0}function HE(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var Wy=class extends xu{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t){super();this.#r=!1,this.#o=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#a=t.client,this.#i=this.#a.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=Vy(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#s?.promise}setOptions(t){if(this.options={...this.#o,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Vy(this.options);if(e.data!==void 0)this.setState(ky(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#i.remove(this)}setData(t,e){let n=wl(this.state.data,t,this.options);return this.#l({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#l({type:"setState",state:t})}cancel(t){let e=this.#s?.promise;return this.#s?.cancel(t),e?e.then(Qe).catch(Qe):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>Qn(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===to||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>Wi(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!pu(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#s?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#s?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#i.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#s)if(this.#r||this.#u())this.#s.cancel({revert:!0});else this.#s.cancelRetry();this.scheduleGc()}this.#i.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#u(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#l({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#s?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#s)return this.#s.continueRetry(),this.#s.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let l=this.observers.find((c)=>c.options.queryFn);if(l)this.setOptions(l.options)}let n=new AbortController,i=(l)=>{Object.defineProperty(l,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},s=()=>{let l=yu(this.options,e),f=(()=>{let d={client:this.#a,queryKey:this.queryKey,meta:this.meta};return i(d),d})();if(this.#r=!1,this.options.persister)return this.options.persister(l,f,this);return l(f)},r=(()=>{let l={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#a,state:this.state,fetchFn:s};return i(l),l})();if((this.#t==="infinite"?Gy(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#l({type:"fetch",meta:r.fetchOptions?.meta});this.#s=_u({initialPromise:e?.initialPromise,fn:r.fetchFn,onCancel:(l)=>{if(l instanceof vu&&l.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(l,c)=>{this.#l({type:"failed",failureCount:l,error:c})},onPause:()=>{this.#l({type:"pause"})},onContinue:()=>{this.#l({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let l=await this.#s.start();if(l===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(l),this.#i.config.onSuccess?.(l,this),this.#i.config.onSettled?.(l,this.state.error,this),l}catch(l){if(l instanceof vu){if(l.silent)return this.#s.promise;else if(l.revert){if(this.state.data===void 0)throw l;return this.state.data}}throw this.#l({type:"error",error:l}),this.#i.config.onError?.(l,this),this.#i.config.onSettled?.(this.state.data,l,this),l}finally{this.scheduleGc()}}#l(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...Sd(n.data,this.options),fetchMeta:t.meta??null};case"success":let i={...n,...ky(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?i:void 0,i;case"error":let s=t.error;return{...n,error:s,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),Ae.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#i.notify({query:this,type:"updated",action:t})})}};function Sd(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:xd(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function ky(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Vy(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,i=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?i??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var Md=class extends Ei{constructor(t,e){super();this.options=e,this.#t=t,this.#r=null,this.#o=Al(),this.bindMethods(),this.setOptions(e)}#t;#e=void 0;#n=void 0;#i=void 0;#a;#s;#o;#r;#u;#l;#p;#h;#f;#c;#m=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#e.addObserver(this),Xy(this.#e,this.options))this.#d();else this.updateResult();this.#_()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return bd(this.#e,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return bd(this.#e,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#x(),this.#S(),this.#e.removeObserver(this)}setOptions(t){let e=this.options,n=this.#e;if(this.options=this.#t.defaultQueryOptions(t),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof Qn(this.options.enabled,this.#e)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#b(),this.#e.setOptions(this.options),e._defaulted&&!$r(this.options,e))this.#t.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#e,observer:this});let i=this.hasListeners();if(i&&qy(this.#e,n,this.options,e))this.#d();if(this.updateResult(),i&&(this.#e!==n||Qn(this.options.enabled,this.#e)!==Qn(e.enabled,this.#e)||Wi(this.options.staleTime,this.#e)!==Wi(e.staleTime,this.#e)))this.#g();let s=this.#y();if(i&&(this.#e!==n||Qn(this.options.enabled,this.#e)!==Qn(e.enabled,this.#e)||s!==this.#c))this.#v(s)}getOptimisticResult(t){let e=this.#t.getQueryCache().build(this.#t,t),n=this.createResult(e,t);if(kE(this,n))this.#i=n,this.#s=this.options,this.#a=this.#e.state;return n}getCurrentResult(){return this.#i}trackResult(t,e){return new Proxy(t,{get:(n,i)=>{if(this.trackProp(i),e?.(i),i==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(n,i)}})}trackProp(t){this.#m.add(t)}getCurrentQuery(){return this.#e}refetch({...t}={}){return this.fetch({...t})}fetchOptimistic(t){let e=this.#t.defaultQueryOptions(t),n=this.#t.getQueryCache().build(this.#t,e);return n.fetch().then(()=>this.createResult(n,e))}fetch(t){return this.#d({...t,cancelRefetch:t.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#i))}#d(t){this.#b();let e=this.#e.fetch(this.options,t);if(!t?.throwOnError)e=e.catch(Qe);return e}#g(){this.#x();let t=Wi(this.options.staleTime,this.#e);if(os.isServer()||this.#i.isStale||!El(t))return;let n=pu(this.#i.dataUpdatedAt,t)+1;this.#h=as.setTimeout(()=>{if(!this.#i.isStale)this.updateResult()},n)}#y(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#e):this.options.refetchInterval)??!1}#v(t){if(this.#S(),this.#c=t,os.isServer()||Qn(this.options.enabled,this.#e)===!1||!El(this.#c)||this.#c===0)return;this.#f=as.setInterval(()=>{if(this.options.refetchIntervalInBackground||jr.isFocused())this.#d()},this.#c)}#_(){this.#g(),this.#v(this.#y())}#x(){if(this.#h!==void 0)as.clearTimeout(this.#h),this.#h=void 0}#S(){if(this.#f!==void 0)as.clearInterval(this.#f),this.#f=void 0}createResult(t,e){let n=this.#e,i=this.options,s=this.#i,a=this.#a,r=this.#s,l=t!==n?t.state:this.#n,{state:c}=t,f={...c},d=!1,u;if(e._optimisticResults){let M=this.hasListeners(),R=!M&&Xy(t,e),U=M&&qy(t,n,e,i);if(R||U)f={...f,...Sd(c.data,t.options)};if(e._optimisticResults==="isRestoring")f.fetchStatus="idle"}let{error:p,errorUpdatedAt:v,status:S}=f;u=f.data;let g=!1;if(e.placeholderData!==void 0&&u===void 0&&S==="pending"){let M;if(s?.isPlaceholderData&&e.placeholderData===r?.placeholderData)M=s.data,g=!0;else M=typeof e.placeholderData==="function"?e.placeholderData(this.#p?.state.data,this.#p):e.placeholderData;if(M!==void 0)S="success",u=wl(s?.data,M,e),d=!0}if(e.select&&u!==void 0&&!g)if(s&&u===a?.data&&e.select===this.#u)u=this.#l;else try{this.#u=e.select,u=e.select(u),u=wl(s?.data,u,e),this.#l=u,this.#r=null}catch(M){this.#r=M}if(this.#r)p=this.#r,u=this.#l,v=Date.now(),S="error";let h=f.fetchStatus==="fetching",m=S==="pending",_=S==="error",x=m&&h,T=u!==void 0,y={status:S,fetchStatus:f.fetchStatus,isPending:m,isSuccess:S==="success",isError:_,isInitialLoading:x,isLoading:x,data:u,dataUpdatedAt:f.dataUpdatedAt,error:p,errorUpdatedAt:v,failureCount:f.fetchFailureCount,failureReason:f.fetchFailureReason,errorUpdateCount:f.errorUpdateCount,isFetched:t.isFetched(),isFetchedAfterMount:f.dataUpdateCount>l.dataUpdateCount||f.errorUpdateCount>l.errorUpdateCount,isFetching:h,isRefetching:h&&!m,isLoadingError:_&&!T,isPaused:f.fetchStatus==="paused",isPlaceholderData:d,isRefetchError:_&&T,isStale:Ed(t,e),refetch:this.refetch,promise:this.#o,isEnabled:Qn(e.enabled,t)!==!1};if(this.options.experimental_prefetchInRender){let M=y.data!==void 0,R=y.status==="error"&&!M,U=(X)=>{if(R)X.reject(y.error);else if(M)X.resolve(y.data)},C=()=>{let X=this.#o=y.promise=Al();U(X)},z=this.#o;switch(z.status){case"pending":if(t.queryHash===n.queryHash)U(z);break;case"fulfilled":if(R||y.data!==z.value)C();break;case"rejected":if(!R||y.error!==z.reason)C();break}}return y}updateResult(){let t=this.#i,e=this.createResult(this.#e,this.options);if(this.#a=this.#e.state,this.#s=this.options,this.#a.data!==void 0)this.#p=this.#e;if($r(e,t))return;this.#i=e;let n=()=>{if(!t)return!0;let{notifyOnChangeProps:i}=this.options,s=typeof i==="function"?i():i;if(s==="all"||!s&&!this.#m.size)return!0;let a=new Set(s??this.#m);if(this.options.throwOnError)a.add("error");return Object.keys(this.#i).some((r)=>{let o=r;return this.#i[o]!==t[o]&&a.has(o)})};this.#M({listeners:n()})}#b(){let t=this.#t.getQueryCache().build(this.#t,this.options);if(t===this.#e)return;let e=this.#e;if(this.#e=t,this.#n=t.state,this.hasListeners())e?.removeObserver(this),t.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#_()}#M(t){Ae.batch(()=>{if(t.listeners)this.listeners.forEach((e)=>{e(this.#i)});this.#t.getQueryCache().notify({query:this.#e,type:"observerResultsUpdated"})})}};function GE(t,e){return Qn(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&Qn(e.retryOnMount,t)===!1)}function Xy(t,e){return GE(t,e)||t.state.data!==void 0&&bd(t,e,e.refetchOnMount)}function bd(t,e,n){if(Qn(e.enabled,t)!==!1&&Wi(e.staleTime,t)!=="static"){let i=typeof n==="function"?n(t):n;return i==="always"||i!==!1&&Ed(t,e)}return!1}function qy(t,e,n,i){return(t!==e||Qn(i.enabled,t)===!1)&&(!n.suspense||t.state.status!=="error")&&Ed(t,n)}function Ed(t,e){return Qn(e.enabled,t)!==!1&&t.isStaleByTime(Wi(e.staleTime,t))}function kE(t,e){if(!$r(t.getCurrentResult(),e))return!0;return!1}var Yy=class extends xu{#t;#e;#n;#i;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||Td(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#i?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#a({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#i=_u({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(a,r)=>{this.#a({type:"failed",failureCount:a,error:r})},onPause:()=>{this.#a({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let i=this.state.status==="pending",s=!this.#i.canStart();try{if(i)e();else{if(this.#a({type:"pending",variables:t,isPaused:s}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let r=await this.options.onMutate?.(t,n);if(r!==this.state.context)this.#a({type:"pending",context:r,variables:t,isPaused:s})}let a=await this.#i.start();return await this.#n.config.onSuccess?.(a,t,this.state.context,this,n),await this.options.onSuccess?.(a,t,this.state.context,n),await this.#n.config.onSettled?.(a,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(a,null,t,this.state.context,n),this.#a({type:"success",data:a}),a}catch(a){try{await this.#n.config.onError?.(a,t,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(a,t,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,a,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,a,t,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#a({type:"error",error:a}),a}finally{this.#n.runNext(this)}}#a(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),Ae.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function Td(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Rl=class extends Ei{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let i=new Yy({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(i),i}add(t){this.#t.add(t);let e=Su(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=Su(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let i=n.indexOf(t);if(i!==-1)n.splice(i,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=Su(t);if(typeof e==="string"){let i=this.#e.get(e)?.find((s)=>s.state.status==="pending");return!i||i===t}else return!0}runNext(t){let e=Su(t);if(typeof e==="string")return this.#e.get(e)?.find((i)=>i!==t&&i.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){Ae.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>gu(e,n))}findAll(t={}){return this.getAll().filter((e)=>gu(t,e))}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return Ae.batch(()=>Promise.all(t.map((e)=>e.continue().catch(Qe))))}};function Su(t){return t.options.scope?.id}var wd=class extends Ei{#t;#e=void 0;#n;#i;constructor(t,e){super();this.#t=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;if(this.options=this.#t.defaultMutationOptions(t),!$r(this.options,e))this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#n,observer:this});if(e?.mutationKey&&this.options.mutationKey&&rs(e.mutationKey)!==rs(this.options.mutationKey))this.reset();else if(this.#n?.state.status==="pending")this.#n.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#n?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#s(t)}getCurrentResult(){return this.#e}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#a(),this.#s()}mutate(t,e){return this.#i=e,this.#n?.removeObserver(this),this.#n=this.#t.getMutationCache().build(this.#t,this.options),this.#n.addObserver(this),this.#n.execute(t)}#a(){let t=this.#n?.state??Td();this.#e={...t,isPending:t.status==="pending",isSuccess:t.status==="success",isError:t.status==="error",isIdle:t.status==="idle",mutate:this.mutate,reset:this.reset}}#s(t){Ae.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,n=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};if(t?.type==="success"){try{this.#i.onSuccess?.(t.data,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(t.data,null,e,n,i)}catch(s){Promise.reject(s)}}else if(t?.type==="error"){try{this.#i.onError?.(t.error,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(void 0,t.error,e,n,i)}catch(s){Promise.reject(s)}}}this.listeners.forEach((e)=>{e(this.#e)})})}};var Zy=class extends Ei{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let i=e.queryKey,s=e.queryHash??Tl(i,e),a=this.get(s);if(!a)a=new Wy({client:t,queryKey:i,queryHash:s,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(i)}),this.add(a);return a}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){Ae.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>mu(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>mu(t,n)):e}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var Ad=class{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t={}){this.#t=t.queryCache||new Zy,this.#e=t.mutationCache||new Rl,this.#n=t.defaultOptions||{},this.#i=new Map,this.#a=new Map,this.#s=0}mount(){if(this.#s++,this.#s!==1)return;this.#o=jr.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#r=no.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#s--,this.#s!==0)return;this.#o?.(),this.#o=void 0,this.#r?.(),this.#r=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),i=n.state.data;if(i===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(Wi(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(i)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let i=n.data;return[e,i]})}setQueryData(t,e,n){let i=this.defaultQueryOptions({queryKey:t}),a=this.#t.get(i.queryHash)?.state.data,r=Oy(e,a);if(r===void 0)return;return this.#t.build(this,i).setData(r,{...n,manual:!0})}setQueriesData(t,e,n){return Ae.batch(()=>this.#t.findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;Ae.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return Ae.batch(()=>(n.findAll(t).forEach((i)=>{i.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},i=Ae.batch(()=>this.#t.findAll(t).map((s)=>s.cancel(n)));return Promise.all(i).then(Qe).catch(Qe)}invalidateQueries(t,e={}){return Ae.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},i=Ae.batch(()=>this.#t.findAll(t).filter((s)=>!s.isDisabled()&&!s.isStatic()).map((s)=>{let a=s.fetch(void 0,n);if(!n.throwOnError)a=a.catch(Qe);return s.state.fetchStatus==="paused"?Promise.resolve():a}));return Promise.all(i).then(Qe)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(Wi(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(Qe).catch(Qe)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(Qe).catch(Qe)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(no.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#i.set(rs(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((i)=>{if(tr(t,i.queryKey))Object.assign(n,i.defaultOptions)}),n}setMutationDefaults(t,e){this.#a.set(rs(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#a.values()],n={};return e.forEach((i)=>{if(tr(t,i.mutationKey))Object.assign(n,i.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Tl(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===to)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var VE=Symbol.for("react.strict_mode");var WE=Symbol.for("react.consumer"),XE=Symbol.for("react.context");var Qy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qE=Object.assign,Jy={};function Cl(t,e,n){this.props=t,this.context=e,this.refs=Jy,this.updater=n||Qy}Cl.prototype.isReactComponent={};Cl.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Cl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Ky(){}Ky.prototype=Cl.prototype;function jy(t,e,n){this.props=t,this.context=e,this.refs=Jy,this.updater=n||Qy}var Rd=jy.prototype=new Ky;Rd.constructor=jy;qE(Rd,Cl.prototype);Rd.isPureReactComponent=!0;var er={H:null,A:null,T:null,S:null};var Cd=VE;var bu=er;var nr=function(t){return t={$$typeof:XE,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:WE,_context:t},t};var io=function(t,e){return er.H.useCallback(t,e)},ir=function(t){return er.H.useContext(t)};var ci=function(t,e){return er.H.useEffect(t,e)};var Ts=function(t){return er.H.useRef(t)},Cn=function(t){return er.H.useState(t)},so=function(t,e,n){return er.H.useSyncExternalStore(t,e,n)};var Nd="19.2.5";var YE=Symbol.for("react.transitional.element");function $y(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var s in e)s!=="key"&&(n[s]=e[s])}else n=e;return e=n.ref,{$$typeof:YE,type:t,key:i,ref:e!==void 0?e:null,props:n}}var Dt=$y,pe=$y;var Dd=nr(void 0),Nl=(t)=>{let e=ir(Dd);if(t)return t;if(!e)throw Error("No QueryClient set, use QueryClientProvider to set one");return e},Ld=({client:t,children:e})=>(ci(()=>(t.mount(),()=>{t.unmount()}),[t]),Dt(Dd.Provider,{value:t,children:e}));function ZE(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var QE=nr(ZE()),tv=()=>ir(QE);var ev=(t,e,n)=>{let i=n?.state.error&&typeof t.throwOnError==="function"?eo(t.throwOnError,[n.state.error,n]):t.throwOnError;if(t.suspense||t.experimental_prefetchInRender||i){if(!e.isReset())t.retryOnMount=!1}},nv=(t)=>{ci(()=>{t.clearReset()},[t])},iv=({result:t,errorResetBoundary:e,throwOnError:n,query:i,suspense:s})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(s&&t.data===void 0||eo(n,[t.error,i]));var sv=nr(!1),av=()=>ir(sv),eO=sv.Provider;var rv=(t)=>{if(t.suspense){let n=(s)=>s==="static"?s:Math.max(s??1000,1000),i=t.staleTime;if(t.staleTime=typeof i==="function"?(...s)=>n(i(...s)):n(i),typeof t.gcTime==="number")t.gcTime=Math.max(t.gcTime,1000)}},ov=(t,e)=>t.isLoading&&t.isFetching&&!e,lv=(t,e)=>t?.suspense&&e.isPending,Ud=(t,e,n)=>e.fetchOptimistic(t).catch(()=>{n.clearReset()});function cv(t,e,n){let i=av(),s=tv(),a=Nl(n),r=a.defaultQueryOptions(t);a.getDefaultOptions().queries?._experimental_beforeQuery?.(r);let o=a.getQueryCache().get(r.queryHash);r._optimisticResults=i?"isRestoring":"optimistic",rv(r),ev(r,s,o),nv(s);let l=!a.getQueryCache().get(r.queryHash),[c]=Cn(()=>new e(a,r)),f=c.getOptimisticResult(r),d=!i&&t.subscribed!==!1;if(so(io((u)=>{let p=d?c.subscribe(Ae.batchCalls(u)):Qe;return c.updateResult(),p},[c,d]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),ci(()=>{c.setOptions(r)},[r,c]),lv(r,f))throw Ud(r,c,s);if(iv({result:f,errorResetBoundary:s,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw f.error;if(a.getDefaultOptions().queries?._experimental_afterQuery?.(r,f),r.experimental_prefetchInRender&&!os.isServer()&&ov(f,i))(l?Ud(r,c,s):o?.promise)?.catch(Qe).finally(()=>{c.updateResult()});return!r.notifyOnChangeProps?c.trackResult(f):f}function Od(t,e){return cv(t,Md,e)}function Id(t,e){let n=Nl(e),[i]=Cn(()=>new wd(n,t));ci(()=>{i.setOptions(t)},[i,t]);let s=so(io((r)=>i.subscribe(Ae.batchCalls(r)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),a=io((r,o)=>{i.mutate(r,o).catch(Qe)},[i]);if(s.error&&eo(i.options.throwOnError,[s.error]))throw s.error;return{...s,mutate:a,mutateAsync:s.mutate}}var uv,JE;function KE(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function hv(t){if(typeof document>"u"||document.body===null)return;let e=KE(t),n;try{n=JE?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let i=document.getElementById("hatch-space-failure-notice");if(i===null)i=document.createElement("div"),i.id="hatch-space-failure-notice",i.setAttribute("role","alert"),Object.assign(i.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(i);i.textContent=n??e,i.hidden=!1,clearTimeout(uv),uv=setTimeout(()=>{if(i!==null)i.hidden=!0},6000)}var dv=["light","dark"],jE=["blue","green","red","purple","pink","orange","monochrome"];function Pd(t,e){return typeof e==="string"&&t.includes(e)}function $E(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!Pd(dv,e.colorScheme)||!Pd(jE,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function Fd(t){let e=t.dataset.hatchColorScheme,n=Pd(dv,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function tT(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,Fd(e)}var fv=!1;function pv(){if(fv||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(fv=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>Fd(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=$E(e.data);if(n==null)return;tT(n,t)});Fd(t)}function mv(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((i)=>i!==null&&typeof i==="object").map((i)=>({path:Array.isArray(i.path)?i.path.map(String):[],message:eT(i)}))}function gv(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function eT(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var yv=15000,nT=300000,iT=new Set([401,403,404]);function vv(t){let e=null,n=!1,i=null,s=null,a=!1,r=!1,o=null,l=null,c=new Set,f=(m)=>{for(let _ of[...c])_(m)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",u=()=>{if(l!=null)clearTimeout(l),l=null;if(n||c.size===0||!d())return;l=setTimeout(()=>{l=null,h().finally(u)},i??yv)},p=(m)=>{i=null,a=!0;let _=m.present.map(({since_ms:R,...U})=>({...U,sinceMs:R})),x={you:m.you,host:m.host,present:_},T=e,A=T!=null&&JSON.stringify(T)===JSON.stringify(x);if(!A)e=x;s=m.cursor;let y=[];if(T!=null){let R=new Map(T.present.map((C)=>[C.id,C])),U=new Map(_.map((C)=>[C.id,C]));for(let C of _)if(!R.has(C.id))y.push({type:"join",person:C});for(let C of T.present)if(!U.has(C.id))y.push({type:"leave",person:C})}let M=m.resync===!0||r;r=!1;for(let R of m.changes){if(R.call_id!=null&&t.isKnownCall(R.call_id))continue;M=!0,y.push({type:"change",by:R.by,atMs:R.at_ms})}if(M)t.refresh();if(y.length===0&&!A)f();for(let R of y)f(R)},v=()=>(n=!0,e=null,f(),null),S=()=>{if(i=Math.min((i??yv)*2,nT),s=null,r=a,e!=null)e=null,f();return null},g=async()=>{let m=new URL(globalThis.location?.href??"https://hatch.invalid/");m.hash="",m.search="";let _=new URL(s==null?"./_viewer":`./_viewer/${encodeURIComponent(s)}`,m),x;try{x=await globalThis.fetch(_.toString(),{headers:{accept:"application/json"}})}catch{return e}let T=await x.json().catch(()=>null);if(x.ok&&T?.ok!==!0)return v();if(!x.ok){let A=T?.error?.code;if(typeof A!=="string")return e;if(iT.has(x.status))return a?S():v();if(A==="peer_operation_unavailable")return S();return e}return p(T?.result),e},h=()=>{if(n)return Promise.resolve(null);return o??=g().catch(()=>e).finally(()=>{o=null}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(c.size>0&&d())h().finally(u);else u()});return{get:h,current:()=>e,subscribe(m){if(c.add(m),c.size===1)h().finally(u);return()=>{c.delete(m),u()}}}}class ws extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,i=!1,s,a=[],r=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=i,this.code=s,this.issues=a,this.detail=r,this.name="SpaceActionError"}}var sT=new Set([400,401,403,404,409,413,415,422]),aT=3,rT=1000,_v=30000,Gd=!0;function oT(t,e){if(e instanceof ws&&sT.has(e.status))return!1;return e instanceof ws&&e.retrySafe&&t<aT}function lT(t,e){let n=Math.min(_v,rT*2**t);return(e instanceof ws&&e.retryAfterMs!=null?Math.min(_v,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var Jn=new Ad({mutationCache:new Rl({onSuccess:(t,e,n,i)=>{if(i.meta?.skipAutoInvalidate===!0)return;if(i.options.onSuccess===void 0&&i.options.onSettled===void 0)Ov("all"),Ll();else Ll({refetchType:"none"})},onError:(t,e,n,i)=>{if(Gd&&i.options.onError===void 0&&i.options.onSettled===void 0)hv(t)}}),defaultOptions:{queries:{retry:oT,retryDelay:lT,staleTime:30000,refetchOnWindowFocus:!1}}});Jn.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)Jn.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});Jn.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)Jn.getQueryCache().remove(t.query)});var xv="__hatchAuditSettle";function cT(t=Jn){if(typeof window>"u")return;let e=window;if(typeof e[xv]==="function")return;e[xv]=()=>t.isFetching()+t.isMutating()}cT();pv();var uT="hatch:space:query-invalidated",hT="hatch:space-action-auth-refresh-required",fT="hatch:space-action-auth-refresh-result",dT="hatch:space-unavailable",Dv="space_unavailable",pT=["notary_missing","notary_expired","notary_invalid","credential_stale"],mT=1e4,Lv=1000,Uv=30000,gT=30000;function yT(t){return typeof t==="object"&&t!=null&&t.type===uT}function vT(t){return pT.includes(t)}function _T(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return vT(e.code)}function Sv(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===Dv}function bv(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:hT,reason:t,requestId:e},"*"),!0}function xT(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:dT,reason:Dv,actionCallId:t},"*"),!0}function ST(t,e){return typeof t==="object"&&t!=null&&t.type===fT&&t.requestId===e}function bT(){return`refresh-${Fv()}`}function MT(t){let e=bT(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return bv(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((i,s)=>{let a=n.setTimeout(()=>{r(),s(Error("space action auth refresh timed out"))},mT),r=()=>{n.clearTimeout(a),n.removeEventListener("message",o)},o=(l)=>{if(l.source!==n.parent)return;if(!ST(l.data,e))return;if(r(),l.data.ok===!0){i(l.data);return}let c=typeof l.data.error==="string"&&l.data.error.length>0?l.data.error:"space action auth refresh failed";s(Error(c))};if(n.addEventListener("message",o),!bv(t,e))r(),s(Error("space action auth refresh is unavailable"))})}function ET(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",i=null;try{i=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(i==null||i.length===0)return null;try{let s=new URL(t,n);return s.searchParams.set("viewer_assertion",i),s.toString()}catch{return null}}function TT(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var ao=new Map,Eu=new Map,Bd=!1,Dl=[];function Ul(){return Date.now()}function kd(t){let e=t-gT;while(!0){let n=Dl[0];if(n==null||n.tsMs>=e)break;Dl.shift()}}function wT(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function Mv(t,e){if(e.length>t.length)return!1;return e.every((n,i)=>wT(n,t[i]))}function AT(t,e){return Mv(t,e)||Mv(e,t)}function RT(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function Ov(t){let e=Ul();kd(e),Dl.push({target:t,tsMs:e})}function Ev(t,e){let n=Ul();return kd(n),Dl.some((i)=>i.tsMs>=e&&(i.target==="all"||AT(t,i.target)))}function Tv(t){let e=Ul();return kd(e),Dl.some((n)=>n.tsMs>=t)}function CT(t){let e=Ul();if(ao.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(ao.get(t)===e)ao.delete(t)},Uv)}function NT(t){let e=Ul();for(let[n,i]of Eu)if(e-i>Uv*2)Eu.delete(n);Eu.set(t,e)}function wv(t){if(Bd)return;Bd=!0,Jn.cancelQueries(),xT(t)}function Mu(){if(!Bd)return;throw new ws("Space is no longer available",404)}function DT(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function LT(t,e,n){let i=n==null?void 0:ao.get(n);if(i==null){Av(t,e);return}if(Ev(e,i))return;window.setTimeout(()=>{if(Ev(e,i))return;Av(t,e)},Lv)}function UT(t,e){let n=e==null?void 0:ao.get(e);if(n==null){zd(t);return}if(Tv(n))return;window.setTimeout(()=>{if(Tv(n))return;zd(t)},Lv)}var Ll=Jn.invalidateQueries.bind(Jn);Jn.invalidateQueries=(...t)=>{let e=RT(t);if(e!=null)Ov(e);return Ll(...t)};function Av(t,e){if(t===Jn)return Ll({queryKey:e});return t.invalidateQueries({queryKey:e})}function zd(t){if(t===Jn)return Ll();return t.invalidateQueries()}var Rv=!1;function OT(t=Jn){if(Rv||typeof window>"u")return;Rv=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!yT(e.data))return;let n=DT(e.data);if(n!=null)NT(n);let i=TT(e.data);if(i==null)return;if(i.length===0){UT(t,n);return}for(let s of i)LT(t,s,n)})}OT();var IT="./actions";function PT(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function Iv(t={}){let e=t.endpoint??PT(IT),n=t.fetch??globalThis.fetch,i=(a,r,o,l)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":l},body:JSON.stringify({action:a,args:r??{},actionCallId:l})}),s=async(a,r)=>{let o=await a.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${r} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(a,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let o=async(l)=>{Mu();let c=Fv();CT(c);let f=await i(r,l,e,c);if(!f.ok){let d=await Nv(f);if(f.status===404&&Sv(d))wv(c),Mu();if(_T(d)){let u=await MT(d.error.code);if(!("retrySafe"in d)||d.retrySafe!==!0)throw new ws("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=ET(e,u.iframeSrc);if(p==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);Mu();let v=await i(r,l,p,c);if(!v.ok){let S=await Nv(v);if(v.status===404&&Sv(S))wv(c),Mu();throw Cv(r,"failed after auth refresh",v,S)}return s(v,r)}throw Cv(r,"failed",f,d)}return s(f,r)};return(l)=>o(l).catch((c)=>{if(!Gd||c instanceof ws)throw c;throw new ws(Hd,0,void 0,!1,void 0,[],String(c))})}})}function Cv(t,e,n,i){let s=mv(i),a=kT(t,e,n.status,i);return new ws(!Gd?HT(i,a):s.length>0?gv(s):GT(n.status,i),n.status,XT(n),FT(i),Wd(i),s,a)}function FT(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var BT="Something went wrong. Please try again.",zT="The app is busy right now. Please try again in a moment.",Hd="The app could not confirm the result. Reload to check your changes before trying again.",Vd=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function HT(t,e){let n=Pv(t),i=Wd(t);return i!==void 0&&Vd.has(i)&&n!==void 0&&n.length>0?n:e}function GT(t,e){let n=Pv(e),i=Wd(e);if(i!==void 0&&Vd.has(i)&&n!==void 0&&n.length>0)return n;if(i==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(i==="action_outcome_unknown")return Hd;if(n!==void 0&&/^response validation failed\b/.test(n))return Hd;if(t<502&&n!==void 0&&WT(n))return n;return t===429||t>=502?zT:BT}function kT(t,e,n,i){let s=typeof i==="string"?i:JSON.stringify(i??null);return`action ${t} ${e}: ${n} ${s}`}function Pv(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var VT=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function WT(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!VT.test(t)}function Wd(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&Vd.has(n)?n:void 0}function XT(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let i=Date.parse(e);if(Number.isFinite(i))return Math.max(0,i-Date.now());return}async function Nv(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function Fv(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var pI=vv({isKnownCall:(t)=>ao.has(t)||Eu.has(t),refresh:()=>{zd(Jn)}});function $b(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($b)}catch(t){console.error(t)}}function qd(t,e){var n=t.length;t.push(e);t:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<Tu(s,e))t[i]=e,t[n]=s,n=i;else break t}}function ls(t){return t.length===0?null:t[0]}function Cu(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>Tu(o,n))l<s&&0>Tu(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>Tu(c,n))t[i]=c,t[l]=n,i=l;else break t}}return e}function Tu(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var Xi=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Yd=performance,Xi=function(){return Yd.now()};else wu=Date,Zd=wu.now(),Xi=function(){return wu.now()-Zd};var Yd,wu,Zd,As=[],pa=[],qT=1,Ti=null,Hn=3,Qd=!1,Ol=!1,Il=!1,Kd=!1,zv=typeof setTimeout==="function"?setTimeout:null,Hv=typeof clearTimeout==="function"?clearTimeout:null,Bv=typeof setImmediate<"u"?setImmediate:null;function Au(t){for(var e=ls(pa);e!==null;){if(e.callback===null)Cu(pa);else if(e.startTime<=t)Cu(pa),e.sortIndex=e.expirationTime,qd(As,e);else break;e=ls(pa)}}function jd(t){if(Il=!1,Au(t),!Ol)if(ls(As)!==null)Ol=!0,oo||(oo=!0,ro());else{var e=ls(pa);e!==null&&$d(jd,e.startTime-t)}}var oo=!1,Pl=-1,Gv=5,kv=-1;function Vv(){return Kd?!0:sr.unstable_now()-kv<Gv?!1:!0}function Xd(){if(Kd=!1,oo){var t=sr.unstable_now();kv=t;var e=!0;try{t:{Ol=!1,Il&&(Il=!1,Hv(Pl),Pl=-1),Qd=!0;var n=Hn;try{e:{Au(t);for(Ti=ls(As);Ti!==null&&!(Ti.expirationTime>t&&Vv());){var i=Ti.callback;if(typeof i==="function"){Ti.callback=null,Hn=Ti.priorityLevel;var s=i(Ti.expirationTime<=t);if(t=sr.unstable_now(),typeof s==="function"){Ti.callback=s,Au(t),e=!0;break e}Ti===ls(As)&&Cu(As),Au(t)}else Cu(As);Ti=ls(As)}if(Ti!==null)e=!0;else{var a=ls(pa);a!==null&&$d(jd,a.startTime-t),e=!1}}break t}finally{Ti=null,Hn=n,Qd=!1}e=void 0}}finally{e?ro():oo=!1}}}var ro;if(typeof Bv==="function")ro=function(){Bv(Xd)};else if(typeof MessageChannel<"u")Ru=new MessageChannel,Jd=Ru.port2,Ru.port1.onmessage=Xd,ro=function(){Jd.postMessage(null)};else ro=function(){zv(Xd,0)};var Ru,Jd;function $d(t,e){Pl=zv(function(){t(sr.unstable_now())},e)}var Nu=5,Du=1,Lu=4,ar=3,Wv=null,Uu=2,Ou=function(t){t.callback=null},Xv=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Gv=0<t?Math.floor(1000/t):5},Iu=function(){return Hn},qv=function(t){switch(Hn){case 1:case 2:case 3:var e=3;break;default:e=Hn}var n=Hn;Hn=e;try{return t()}finally{Hn=n}},Pu=function(){Kd=!0},Yv=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Hn;Hn=t;try{return e()}finally{Hn=n}},rr=function(t,e,n){var i=sr.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5000}return s=n+s,t={id:qT++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,qd(pa,t),ls(As)===null&&t===ls(pa)&&(Il?(Hv(Pl),Pl=-1):Il=!0,$d(jd,n-i))):(t.sortIndex=s,qd(As,t),Ol||Qd||(Ol=!0,oo||(oo=!0,ro()))),t},Fu=Vv,Zv=function(t){var e=Hn;return function(){var n=Hn;Hn=e;try{return t.apply(this,arguments)}finally{Hn=n}}};function Qv(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qv)}catch(t){console.error(t)}}function YT(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ma(){}var ZT={d:{f:ma,r:function(){throw Error(YT(522))},D:ma,C:ma,L:ma,m:ma,X:ma,S:ma,M:ma},p:0,findDOMNode:null};var tp=ZT;Qv();function tt(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function JT(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Tc(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function _x(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function xx(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Jv(t){if(Tc(t)!==t)throw Error(tt(188))}function KT(t){var e=t.alternate;if(!e){if(e=Tc(t),e===null)throw Error(tt(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Jv(s),t;if(a===i)return Jv(s),e;a=a.sibling}throw Error(tt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(tt(189))}}if(n.alternate!==i)throw Error(tt(190))}if(n.tag!==3)throw Error(tt(188));return n.stateNode.current===n?t:e}function Sx(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Sx(t),e!==null)return e;t=t.sibling}return null}var Ge=Object.assign,jT=Symbol.for("react.element"),Bu=Symbol.for("react.transitional.element"),Vl=Symbol.for("react.portal"),po=Symbol.for("react.fragment"),bx=Symbol.for("react.strict_mode"),Up=Symbol.for("react.profiler"),Mx=Symbol.for("react.consumer"),Is=Symbol.for("react.context"),Nm=Symbol.for("react.forward_ref"),Op=Symbol.for("react.suspense"),Ip=Symbol.for("react.suspense_list"),Dm=Symbol.for("react.memo"),ga=Symbol.for("react.lazy"),Pp=Symbol.for("react.activity"),$T=Symbol.for("react.memo_cache_sentinel"),Kv=Symbol.iterator;function Fl(t){if(t===null||typeof t!=="object")return null;return t=Kv&&t[Kv]||t["@@iterator"],typeof t==="function"?t:null}var tw=Symbol.for("react.client.reference");function Fp(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===tw?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case po:return"Fragment";case Up:return"Profiler";case bx:return"StrictMode";case Op:return"Suspense";case Ip:return"SuspenseList";case Pp:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case Vl:return"Portal";case Is:return t.displayName||"Context";case Mx:return(t._context.displayName||"Context")+".Consumer";case Nm:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Dm:return e=t.displayName||null,e!==null?e:Fp(t.type)||"Memo";case ga:e=t._payload,t=t._init;try{return Fp(t(e))}catch(n){}}return null}var Wl=Array.isArray,Ht=bu,be=tp,dr={pending:!1,data:null,method:null,action:null},Bp=[],mo=-1;function ds(t){return{current:t}}function wn(t){0>mo||(t.current=Bp[mo],Bp[mo]=null,mo--)}function Pe(t,e){mo++,Bp[mo]=t.current,t.current=e}var fs=ds(null),hc=ds(null),Aa=ds(null),ph=ds(null);function mh(t,e){switch(Pe(Aa,e),Pe(hc,t),Pe(fs,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?nx(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=nx(e),t=kb(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}wn(fs),Pe(fs,t)}function Uo(){wn(fs),wn(hc),wn(Aa)}function zp(t){t.memoizedState!==null&&Pe(ph,t);var e=fs.current,n=kb(e,t.type);e!==n&&(Pe(hc,t),Pe(fs,n))}function gh(t){hc.current===t&&(wn(fs),wn(hc)),ph.current===t&&(wn(ph),bc._currentValue=dr)}var ep,jv;function lr(t){if(ep===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ep=e&&e[1]||"",jv=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ep+t+jv}var np=!1;function ip(t,e){if(!t||np)return"";np=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var u=p}Reflect.construct(t,[],d)}else{try{d.call()}catch(p){u=p}t.call(d.prototype)}}else{try{throw Error()}catch(p){u=p}(d=t())&&typeof d.catch==="function"&&d.catch(function(){})}}catch(p){if(p&&u&&typeof p.stack==="string")return[p.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=i&&0<=s);break}}}finally{np=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?lr(n):""}function ew(t,e){switch(t.tag){case 26:case 27:case 5:return lr(t.type);case 16:return lr("Lazy");case 13:return t.child!==e&&e!==null?lr("Suspense Fallback"):lr("Suspense");case 19:return lr("SuspenseList");case 0:case 15:return ip(t.type,!1);case 11:return ip(t.type.render,!1);case 1:return ip(t.type,!0);case 31:return lr("Activity");default:return""}}function $v(t){try{var e="",n=null;do e+=ew(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Hp=Object.prototype.hasOwnProperty,Lm=rr,sp=Ou,nw=Fu,iw=Pu,pi=Xi,sw=Iu,Ex=Du,Tx=Uu,yh=ar,aw=Lu,wx=Nu,rw=void 0,ow=void 0,wc=null,mi=null;function ba(t){if(typeof rw==="function"&&ow(t),mi&&typeof mi.setStrictMode==="function")try{mi.setStrictMode(wc,t)}catch(e){}}var gi=Math.clz32?Math.clz32:uw,{log:lw,LN2:cw}=Math;function uw(t){return t>>>=0,t===0?32:31-(lw(t)/cw|0)|0}var zu=256,Hu=262144,Gu=4194304;function cr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Vh(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var s=0,a=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=cr(i):(r&=o,r!==0?s=cr(r):n||(n=o&~t,n!==0&&(s=cr(n))))):(o=i&~a,o!==0?s=cr(o):r!==0?s=cr(r):n||(n=i&~t,n!==0&&(s=cr(n)))),s===0?0:e!==0&&e!==s&&(e&a)===0&&(a=s&-s,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:s}function Ac(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function hw(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ax(){var t=Gu;return Gu<<=1,(Gu&62914560)===0&&(Gu=4194304),t}function ap(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Wh(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function fw(t,e,n,i,s,a){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:o,expirationTimes:l,hiddenUpdates:c}=t;for(n=r&~n;0<n;){var f=31-gi(n),d=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var p=u[f];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&Rx(t,i,0),a!==0&&s===0&&t.tag!==0&&(t.suspendedLanes|=a&~(r&~e))}function Rx(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-gi(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function Cx(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-gi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}function Nx(t,e){var n=e&-e;return n=(n&42)!==0?1:Dx(n),(n&(t.suspendedLanes|e))!==0?0:n}function Dx(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Um(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Lx(){var t=be.p;if(t!==0)return t;return t=window.event,t===void 0?32:Kb(t.type)}function t_(t,e){var n=be.p;try{return be.p=t,e()}finally{be.p=n}}var Ba=Math.random().toString(36).slice(2),Dn="__reactFiber$"+Ba,ai="__reactProps$"+Ba,Rc="__reactContainer$"+Ba,Gp="__reactEvents$"+Ba,dw="__reactListeners$"+Ba,pw="__reactHandles$"+Ba,e_="__reactResources$"+Ba,Cc="__reactMarker$"+Ba;function Om(t){delete t[Dn],delete t[ai],delete t[Gp],delete t[dw],delete t[pw]}function go(t){var e=t[Dn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Rc]||n[Dn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ox(t);t!==null;){if(n=t[Dn])return n;t=ox(t)}return e}t=n,n=t.parentNode}return null}function Wo(t){if(t=t[Dn]||t[Rc]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Xl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(tt(33))}function wo(t){var e=t[e_];return e||(e=t[e_]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Tn(t){t[Cc]=!0}var Ux=new Set,Ox={};function Tr(t,e){Oo(t,e),Oo(t+"Capture",e)}function Oo(t,e){Ox[t]=e;for(t=0;t<e.length;t++)Ux.add(e[t])}var mw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),n_={},i_={};function gw(t){if(Hp.call(i_,t))return!0;if(Hp.call(n_,t))return!1;if(mw.test(t))return i_[t]=!0;return n_[t]=!0,!1}function ju(t,e,n){if(gw(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function ku(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Rs(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Ai(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ix(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function yw(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get==="function"&&typeof i.set==="function"){var{get:s,set:a}=i;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function kp(t){if(!t._valueTracker){var e=Ix(t)?"checked":"value";t._valueTracker=yw(t,e,""+t[e])}}function Px(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Ix(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function vh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var vw=/[\n"\\]/g;function Ni(t){return t.replace(vw,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Vp(t,e,n,i,s,a,r,o){if(t.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.type=r:t.removeAttribute("type"),e!=null)if(r==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Ai(e)}else t.value!==""+Ai(e)&&(t.value=""+Ai(e));else r!=="submit"&&r!=="reset"||t.removeAttribute("value");e!=null?Wp(t,r,Ai(e)):n!=null?Wp(t,r,Ai(n)):i!=null&&t.removeAttribute("value"),s==null&&a!=null&&(t.defaultChecked=!!a),s!=null&&(t.checked=s&&typeof s!=="function"&&typeof s!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.name=""+Ai(o):t.removeAttribute("name")}function Fx(t,e,n,i,s,a,r,o){if(a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&typeof a!=="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!==void 0&&e!==null)){kp(t);return}n=n!=null?""+Ai(n):"",e=e!=null?""+Ai(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:s,i=typeof i!=="function"&&typeof i!=="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(t.name=r),kp(t)}function Wp(t,e,n){e==="number"&&vh(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Ao(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{n=""+Ai(n),e=null;for(s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Bx(t,e,n){if(e!=null&&(e=""+Ai(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Ai(n):""}function zx(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(tt(92));if(Wl(i)){if(1<i.length)throw Error(tt(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Ai(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),kp(t)}function Io(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var _w=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function s_(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!=="number"||n===0||_w.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Hx(t,e,n){if(e!=null&&typeof e!=="object")throw Error(tt(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var s in e)i=e[s],e.hasOwnProperty(s)&&n[s]!==i&&s_(t,s,i)}else for(var a in e)e.hasOwnProperty(a)&&s_(t,a,e[a])}function Im(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Sw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $u(t){return Sw.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ps(){}var Xp=null;function Pm(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var yo=null,Ro=null;function a_(t){var e=Wo(t);if(e&&(t=e.stateNode)){var n=t[ai]||null;t:switch(t=e.stateNode,e.type){case"input":if(Vp(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Ni(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=i[ai]||null;if(!s)throw Error(tt(90));Vp(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&Px(i)}break t;case"textarea":Bx(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Ao(t,!!n.multiple,e,!1)}}}var rp=!1;function Gx(t,e,n){if(rp)return t(e,n);rp=!0;try{var i=t(e);return i}finally{if(rp=!1,yo!==null||Ro!==null){if(nf(),yo&&(e=yo,t=Ro,Ro=yo=null,a_(e),t))for(e=0;e<t.length;e++)a_(t[e])}}}function fc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[ai]||null;if(i===null)return null;n=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(tt(231,e,typeof n));return n}var Gs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qp=!1;if(Gs)try{ur={},Object.defineProperty(ur,"passive",{get:function(){qp=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch(t){qp=!1}var ur,Ma=null,Fm=null,th=null;function kx(){if(th)return th;var t,e=Fm,n=e.length,i,s="value"in Ma?Ma.value:Ma.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return th=s.slice(t,1<i?1-i:void 0)}function eh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Vu(){return!0}function r_(){return!1}function ri(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Vu:r_,this.isPropagationStopped=r_,this}return Ge(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Vu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Vu)},persist:function(){},isPersistent:Vu}),e}var wr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xh=ri(wr),Nc=Ge({},wr,{view:0,detail:0}),bw=ri(Nc),op,lp,Bl,qh=Ge({},Nc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==Bl&&(Bl&&t.type==="mousemove"?(op=t.screenX-Bl.screenX,lp=t.screenY-Bl.screenY):lp=op=0,Bl=t),op},movementY:function(t){return"movementY"in t?t.movementY:lp}}),o_=ri(qh),Mw=Ge({},qh,{dataTransfer:0}),Ew=ri(Mw),Tw=Ge({},Nc,{relatedTarget:0}),cp=ri(Tw),ww=Ge({},wr,{animationName:0,elapsedTime:0,pseudoElement:0}),Aw=ri(ww),Rw=Ge({},wr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Cw=ri(Rw),Nw=Ge({},wr,{data:0}),l_=ri(Nw),Dw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Lw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Uw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ow(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Uw[t])?!!e[t]:!1}function Bm(){return Ow}var Iw=Ge({},Nc,{key:function(t){if(t.key){var e=Dw[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=eh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Lw[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bm,charCode:function(t){return t.type==="keypress"?eh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?eh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Pw=ri(Iw),Fw=Ge({},qh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),c_=ri(Fw),Bw=Ge({},Nc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bm}),zw=ri(Bw),Hw=Ge({},wr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gw=ri(Hw),kw=Ge({},qh,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Vw=ri(kw),Ww=Ge({},wr,{newState:0,oldState:0}),Xw=ri(Ww),qw=[9,13,27,32],zm=Gs&&"CompositionEvent"in window,jl=null;Gs&&"documentMode"in document&&(jl=document.documentMode);var Yw=Gs&&"TextEvent"in window&&!jl,Vx=Gs&&(!zm||jl&&8<jl&&11>=jl),u_=String.fromCharCode(32),h_=!1;function Wx(t,e){switch(t){case"keyup":return qw.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xx(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var vo=!1;function Zw(t,e){switch(t){case"compositionend":return Xx(e);case"keypress":if(e.which!==32)return null;return h_=!0,u_;case"textInput":return t=e.data,t===u_&&h_?null:t;default:return null}}function Qw(t,e){if(vo)return t==="compositionend"||!zm&&Wx(t,e)?(t=kx(),th=Fm=Ma=null,vo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Vx&&e.locale!=="ko"?null:e.data;default:return null}}var Jw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function f_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Jw[t.type]:e==="textarea"?!0:!1}function qx(t,e,n,i){yo?Ro?Ro.push(i):Ro=[i]:yo=i,e=Ph(e,"onChange"),0<e.length&&(n=new Xh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var $l=null,dc=null;function Kw(t){Bb(t,0)}function Yh(t){var e=Xl(t);if(Px(e))return t}function d_(t,e){if(t==="change")return e}var Yx=!1;if(Gs){if(Gs){if(Yl="oninput"in document,!Yl)nh=document.createElement("div"),nh.setAttribute("oninput","return;"),Yl=typeof nh.oninput==="function";ql=Yl}else ql=!1;Yx=ql&&(!document.documentMode||9<document.documentMode)}var ql,Yl,nh;function p_(){$l&&($l.detachEvent("onpropertychange",Zx),dc=$l=null)}function Zx(t){if(t.propertyName==="value"&&Yh(dc)){var e=[];qx(e,dc,t,Pm(t)),Gx(Kw,e)}}function jw(t,e,n){t==="focusin"?(p_(),$l=e,dc=n,$l.attachEvent("onpropertychange",Zx)):t==="focusout"&&p_()}function $w(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Yh(dc)}function tA(t,e){if(t==="click")return Yh(e)}function eA(t,e){if(t==="input"||t==="change")return Yh(e)}function nA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var yi=typeof Object.is==="function"?Object.is:nA;function pc(t,e){if(yi(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Hp.call(e,s)||!yi(t[s],e[s]))return!1}return!0}function m_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function g_(t,e){var n=m_(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=m_(n)}}function Qx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Qx(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Jx(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=vh(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(i){n=!1}if(n)t=e.contentWindow;else break;e=vh(t.document)}return e}function Hm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var iA=Gs&&"documentMode"in document&&11>=document.documentMode,_o=null,Yp=null,tc=null,Zp=!1;function y_(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Zp||_o==null||_o!==vh(i)||(i=_o,("selectionStart"in i)&&Hm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),tc&&pc(tc,i)||(tc=i,i=Ph(Yp,"onSelect"),0<i.length&&(e=new Xh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=_o)))}function or(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var xo={animationend:or("Animation","AnimationEnd"),animationiteration:or("Animation","AnimationIteration"),animationstart:or("Animation","AnimationStart"),transitionrun:or("Transition","TransitionRun"),transitionstart:or("Transition","TransitionStart"),transitioncancel:or("Transition","TransitionCancel"),transitionend:or("Transition","TransitionEnd")},up={},Kx={};Gs&&(Kx=document.createElement("div").style,("AnimationEvent"in window)||(delete xo.animationend.animation,delete xo.animationiteration.animation,delete xo.animationstart.animation),("TransitionEvent"in window)||delete xo.transitionend.transition);function Ar(t){if(up[t])return up[t];if(!xo[t])return t;var e=xo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Kx)return up[t]=e[n];return t}var jx=Ar("animationend"),$x=Ar("animationiteration"),tS=Ar("animationstart"),sA=Ar("transitionrun"),aA=Ar("transitionstart"),rA=Ar("transitioncancel"),eS=Ar("transitionend"),nS=new Map,Qp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qp.push("scrollEnd");function Zi(t,e){nS.set(t,e),Tr(e,[t])}var _h=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},wi=[],So=0,Gm=0;function Zh(){for(var t=So,e=Gm=So=0;e<t;){var n=wi[e];wi[e++]=null;var i=wi[e];wi[e++]=null;var s=wi[e];wi[e++]=null;var a=wi[e];if(wi[e++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&iS(n,s,a)}}function Qh(t,e,n,i){wi[So++]=t,wi[So++]=e,wi[So++]=n,wi[So++]=i,Gm|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function km(t,e,n,i){return Qh(t,e,n,i),xh(t)}function Rr(t,e){return Qh(t,null,null,e),xh(t)}function iS(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=t.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(s=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,s&&e!==null&&(s=31-gi(n),t=a.hiddenUpdates,i=t[s],i===null?t[s]=[e]:i.push(e),e.lane=n|536870912),a):null}function xh(t){if(50<cc)throw cc=0,gm=null,Error(tt(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var bo={};function oA(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(t,e,n,i){return new oA(t,e,n,i)}function Vm(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Bs(t,e){var n=t.alternate;return n===null?(n=fi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function sS(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function ih(t,e,n,i,s,a){var r=0;if(i=t,typeof t==="function")Vm(t)&&(r=1);else if(typeof t==="string")r=dR(t,n,fs.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Pp:return t=fi(31,n,e,s),t.elementType=Pp,t.lanes=a,t;case po:return pr(n.children,s,a,e);case bx:r=8,s|=24;break;case Up:return t=fi(12,n,e,s|2),t.elementType=Up,t.lanes=a,t;case Op:return t=fi(13,n,e,s),t.elementType=Op,t.lanes=a,t;case Ip:return t=fi(19,n,e,s),t.elementType=Ip,t.lanes=a,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case Is:r=10;break t;case Mx:r=9;break t;case Nm:r=11;break t;case Dm:r=14;break t;case ga:r=16,i=null;break t}r=29,n=Error(tt(130,t===null?"null":typeof t,"")),i=null}return e=fi(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function pr(t,e,n,i){return t=fi(7,t,i,e),t.lanes=n,t}function hp(t,e,n){return t=fi(6,t,null,e),t.lanes=n,t}function aS(t){var e=fi(18,null,null,0);return e.stateNode=t,e}function fp(t,e,n){return e=fi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var v_=new WeakMap;function Di(t,e){if(typeof t==="object"&&t!==null){var n=v_.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:$v(e)},v_.set(t,e),e}return{value:t,source:e,stack:$v(e)}}var Mo=[],Eo=0,Sh=null,mc=0,Ri=[],Ci=0,Oa=null,cs=1,us="";function Us(t,e){Mo[Eo++]=mc,Mo[Eo++]=Sh,Sh=t,mc=e}function rS(t,e,n){Ri[Ci++]=cs,Ri[Ci++]=us,Ri[Ci++]=Oa,Oa=t;var i=cs;t=us;var s=32-gi(i)-1;i&=~(1<<s),n+=1;var a=32-gi(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,cs=1<<32-gi(e)+s|n<<s|i,us=a+t}else cs=1<<a|n<<s|i,us=t}function Wm(t){t.return!==null&&(Us(t,1),rS(t,1,0))}function Xm(t){for(;t===Sh;)Sh=Mo[--Eo],Mo[Eo]=null,mc=Mo[--Eo],Mo[Eo]=null;for(;t===Oa;)Oa=Ri[--Ci],Ri[Ci]=null,us=Ri[--Ci],Ri[Ci]=null,cs=Ri[--Ci],Ri[Ci]=null}function oS(t,e){Ri[Ci++]=cs,Ri[Ci++]=us,Ri[Ci++]=Oa,cs=e.id,us=e.overflow,Oa=t}var Ln=null,He=null,he=!1,Ra=null,Li=!1,Jp=Error(tt(519));function Ia(t){var e=Error(tt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw gc(Di(e,t)),Jp}function __(t){var{stateNode:e,type:n,memoizedProps:i}=t;switch(e[Dn]=t,e[ai]=i,n){case"dialog":ie("cancel",e),ie("close",e);break;case"iframe":case"object":case"embed":ie("load",e);break;case"video":case"audio":for(n=0;n<xc.length;n++)ie(xc[n],e);break;case"source":ie("error",e);break;case"img":case"image":case"link":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"input":ie("invalid",e),Fx(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ie("invalid",e);break;case"textarea":ie("invalid",e),zx(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||Gb(e.textContent,n)?(i.popover!=null&&(ie("beforetoggle",e),ie("toggle",e)),i.onScroll!=null&&ie("scroll",e),i.onScrollEnd!=null&&ie("scrollend",e),i.onClick!=null&&(e.onclick=Ps),e=!0):e=!1,e||Ia(t,!0)}function x_(t){for(Ln=t.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:Ln=Ln.return}}function lo(t){if(t!==Ln)return!1;if(!he)return x_(t),he=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||Mm(t.type,t.memoizedProps);n=!n}if(n&&He&&Ia(t),x_(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(tt(317));He=rx(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(tt(317));He=rx(t)}else e===27?(e=He,za(t.type)?(t=Am,Am=null,He=t):He=e):He=Ln?Ii(t.stateNode.nextSibling):null;return!0}function xr(){He=Ln=null,he=!1}function dp(){var t=Ra;return t!==null&&(ii===null?ii=t:ii.push.apply(ii,t),Ra=null),t}function gc(t){Ra===null?Ra=[t]:Ra.push(t)}var Kp=ds(null),Cr=null,Fs=null;function va(t,e,n){Pe(Kp,e._currentValue),e._currentValue=n}function zs(t){t._currentValue=Kp.current,wn(Kp)}function jp(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function $p(t,e,n,i){var s=t.child;s!==null&&(s.return=t);for(;s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<e.length;l++)if(o.context===e[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),jp(a.return,n,t),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(tt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),jp(r,n,t),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Xo(t,e,n,i){t=null;for(var s=e,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(tt(387));if(r=r.memoizedProps,r!==null){var o=s.type;yi(s.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(s===ph.current){if(r=s.alternate,r===null)throw Error(tt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(t!==null?t.push(bc):t=[bc])}s=s.return}t!==null&&$p(e,t,n,i),e.flags|=262144}function bh(t){for(t=t.firstContext;t!==null;){if(!yi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Sr(t){Cr=t,Fs=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return lS(Cr,t)}function Wu(t,e){return Cr===null&&Sr(t),lS(t,e)}function lS(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Fs===null){if(t===null)throw Error(tt(308));Fs=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Fs=Fs.next=e;return n}var lA=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},cA=rr,uA=ar,un={$$typeof:Is,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qm(){return{controller:new lA,data:new Map,refCount:0}}function Dc(t){t.refCount--,t.refCount===0&&cA(uA,function(){t.controller.abort()})}var ec=null,tm=0,Po=0,Co=null;function hA(t,e){if(ec===null){var n=ec=[];tm=0,Po=yg(),Co={status:"pending",value:void 0,then:function(i){n.push(i)}}}return tm++,e.then(S_,S_),e}function S_(){if(--tm===0&&ec!==null){Co!==null&&(Co.status="fulfilled");var t=ec;ec=null,Po=0,Co=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function fA(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var s=0;s<n.length;s++)(0,n[s])(e)},function(s){i.status="rejected",i.reason=s;for(s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var b_=Ht.S;Ht.S=function(t,e){_b=pi(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&hA(t,e),b_!==null&&b_(t,e)};var mr=ds(null);function Ym(){var t=mr.current;return t!==null?t:Oe.pooledCache}function sh(t,e){e===null?Pe(mr,mr.current):Pe(mr,e.pool)}function cS(){var t=Ym();return t===null?null:{parent:un._currentValue,pool:t}}var qo=Error(tt(460)),Zm=Error(tt(474)),Jh=Error(tt(542)),Mh={then:function(){}};function M_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function uS(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Ps,Ps),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,T_(t),t;default:if(typeof e.status==="string")e.then(Ps,Ps);else{if(t=Oe,t!==null&&100<t.shellSuspendCounter)throw Error(tt(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=i}},function(i){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,T_(t),t}throw gr=e,qo}}function hr(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw gr=n,qo;throw n}}var gr=null;function E_(){if(gr===null)throw Error(tt(459));var t=gr;return gr=null,t}function T_(t){if(t===qo||t===Jh)throw Error(tt(483))}var No=null,yc=0;function Xu(t){var e=yc;return yc+=1,No===null&&(No=[]),uS(No,t,e)}function zl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function qu(t,e){if(e.$$typeof===jT)throw Error(tt(525));throw t=Object.prototype.toString.call(e),Error(tt(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function hS(t){function e(h,m){if(t){var _=h.deletions;_===null?(h.deletions=[m],h.flags|=16):_.push(m)}}function n(h,m){if(!t)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function s(h,m){return h=Bs(h,m),h.index=0,h.sibling=null,h}function a(h,m,_){if(h.index=_,!t)return h.flags|=1048576,m;if(_=h.alternate,_!==null)return _=_.index,_<m?(h.flags|=67108866,m):_;return h.flags|=67108866,m}function r(h){return t&&h.alternate===null&&(h.flags|=67108866),h}function o(h,m,_,x){if(m===null||m.tag!==6)return m=hp(_,h.mode,x),m.return=h,m;return m=s(m,_),m.return=h,m}function l(h,m,_,x){var T=_.type;if(T===po)return f(h,m,_.props.children,x,_.key);if(m!==null&&(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===ga&&hr(T)===m.type))return m=s(m,_.props),zl(m,_),m.return=h,m;return m=ih(_.type,_.key,_.props,null,h.mode,x),zl(m,_),m.return=h,m}function c(h,m,_,x){if(m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation)return m=fp(_,h.mode,x),m.return=h,m;return m=s(m,_.children||[]),m.return=h,m}function f(h,m,_,x,T){if(m===null||m.tag!==7)return m=pr(_,h.mode,x,T),m.return=h,m;return m=s(m,_),m.return=h,m}function d(h,m,_){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=hp(""+m,h.mode,_),m.return=h,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case Bu:return _=ih(m.type,m.key,m.props,null,h.mode,_),zl(_,m),_.return=h,_;case Vl:return m=fp(m,h.mode,_),m.return=h,m;case ga:return m=hr(m),d(h,m,_)}if(Wl(m)||Fl(m))return m=pr(m,h.mode,_,null),m.return=h,m;if(typeof m.then==="function")return d(h,Xu(m),_);if(m.$$typeof===Is)return d(h,Wu(h,m),_);qu(h,m)}return null}function u(h,m,_,x){var T=m!==null?m.key:null;if(typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint")return T!==null?null:o(h,m,""+_,x);if(typeof _==="object"&&_!==null){switch(_.$$typeof){case Bu:return _.key===T?l(h,m,_,x):null;case Vl:return _.key===T?c(h,m,_,x):null;case ga:return _=hr(_),u(h,m,_,x)}if(Wl(_)||Fl(_))return T!==null?null:f(h,m,_,x,null);if(typeof _.then==="function")return u(h,m,Xu(_),x);if(_.$$typeof===Is)return u(h,m,Wu(h,_),x);qu(h,_)}return null}function p(h,m,_,x,T){if(typeof x==="string"&&x!==""||typeof x==="number"||typeof x==="bigint")return h=h.get(_)||null,o(m,h,""+x,T);if(typeof x==="object"&&x!==null){switch(x.$$typeof){case Bu:return h=h.get(x.key===null?_:x.key)||null,l(m,h,x,T);case Vl:return h=h.get(x.key===null?_:x.key)||null,c(m,h,x,T);case ga:return x=hr(x),p(h,m,_,x,T)}if(Wl(x)||Fl(x))return h=h.get(_)||null,f(m,h,x,T,null);if(typeof x.then==="function")return p(h,m,_,Xu(x),T);if(x.$$typeof===Is)return p(h,m,_,Wu(m,x),T);qu(m,x)}return null}function v(h,m,_,x){for(var T=null,A=null,y=m,M=m=0,R=null;y!==null&&M<_.length;M++){y.index>M?(R=y,y=null):R=y.sibling;var U=u(h,y,_[M],x);if(U===null){y===null&&(y=R);break}t&&y&&U.alternate===null&&e(h,y),m=a(U,m,M),A===null?T=U:A.sibling=U,A=U,y=R}if(M===_.length)return n(h,y),he&&Us(h,M),T;if(y===null){for(;M<_.length;M++)y=d(h,_[M],x),y!==null&&(m=a(y,m,M),A===null?T=y:A.sibling=y,A=y);return he&&Us(h,M),T}for(y=i(y);M<_.length;M++)R=p(y,h,M,_[M],x),R!==null&&(t&&R.alternate!==null&&y.delete(R.key===null?M:R.key),m=a(R,m,M),A===null?T=R:A.sibling=R,A=R);return t&&y.forEach(function(C){return e(h,C)}),he&&Us(h,M),T}function S(h,m,_,x){if(_==null)throw Error(tt(151));for(var T=null,A=null,y=m,M=m=0,R=null,U=_.next();y!==null&&!U.done;M++,U=_.next()){y.index>M?(R=y,y=null):R=y.sibling;var C=u(h,y,U.value,x);if(C===null){y===null&&(y=R);break}t&&y&&C.alternate===null&&e(h,y),m=a(C,m,M),A===null?T=C:A.sibling=C,A=C,y=R}if(U.done)return n(h,y),he&&Us(h,M),T;if(y===null){for(;!U.done;M++,U=_.next())U=d(h,U.value,x),U!==null&&(m=a(U,m,M),A===null?T=U:A.sibling=U,A=U);return he&&Us(h,M),T}for(y=i(y);!U.done;M++,U=_.next())U=p(y,h,M,U.value,x),U!==null&&(t&&U.alternate!==null&&y.delete(U.key===null?M:U.key),m=a(U,m,M),A===null?T=U:A.sibling=U,A=U);return t&&y.forEach(function(z){return e(h,z)}),he&&Us(h,M),T}function g(h,m,_,x){if(typeof _==="object"&&_!==null&&_.type===po&&_.key===null&&(_=_.props.children),typeof _==="object"&&_!==null){switch(_.$$typeof){case Bu:t:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===po){if(m.tag===7){n(h,m.sibling),x=s(m,_.props.children),x.return=h,h=x;break t}}else if(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===ga&&hr(T)===m.type){n(h,m.sibling),x=s(m,_.props),zl(x,_),x.return=h,h=x;break t}n(h,m);break}else e(h,m);m=m.sibling}_.type===po?(x=pr(_.props.children,h.mode,x,_.key),x.return=h,h=x):(x=ih(_.type,_.key,_.props,null,h.mode,x),zl(x,_),x.return=h,h=x)}return r(h);case Vl:t:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(h,m.sibling),x=s(m,_.children||[]),x.return=h,h=x;break t}else{n(h,m);break}else e(h,m);m=m.sibling}x=fp(_,h.mode,x),x.return=h,h=x}return r(h);case ga:return _=hr(_),g(h,m,_,x)}if(Wl(_))return v(h,m,_,x);if(Fl(_)){if(T=Fl(_),typeof T!=="function")throw Error(tt(150));return _=T.call(_),S(h,m,_,x)}if(typeof _.then==="function")return g(h,m,Xu(_),x);if(_.$$typeof===Is)return g(h,m,Wu(h,_),x);qu(h,_)}return typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint"?(_=""+_,m!==null&&m.tag===6?(n(h,m.sibling),x=s(m,_),x.return=h,h=x):(n(h,m),x=hp(_,h.mode,x),x.return=h,h=x),r(h)):n(h,m)}return function(h,m,_,x){try{yc=0;var T=g(h,m,_,x);return No=null,T}catch(y){if(y===qo||y===Jh)throw y;var A=fi(29,y,null,h.mode);return A.lanes=x,A.return=h,A}finally{}}}var br=hS(!0),fS=hS(!1),ya=!1;function Qm(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function em(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function yr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function vr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Se&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,e=xh(t),iS(t,null,n),e}return Qh(t,i,e,n),xh(t)}function nc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Cx(t,n)}}function pp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var nm=!1;function ic(){if(nm){var t=Co;if(t!==null)throw t}}function sc(t,e,n,i){nm=!1;var s=t.updateQueue;ya=!1;var{firstBaseUpdate:a,lastBaseUpdate:r}=s,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?(oe&u)===u:(i&u)===u){u!==0&&u===Po&&(nm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=t,S=o;u=e;var g=n;switch(S.tag){case 1:if(v=S.payload,typeof v==="function"){d=v.call(g,d,u);break t}d=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,u=typeof v==="function"?v.call(g,d,u):v,u===null||u===void 0)break t;d=Ge({},d,u);break t;case 2:ya=!0}}u=o.callback,u!==null&&(t.flags|=64,p&&(t.flags|=8192),p=s.callbacks,p===null?s.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=d):f=f.next=p,r|=u;if(o=o.next,o===null)if(o=s.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}while(1);f===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Fa|=r,t.lanes=r,t.memoizedState=d}}function dS(t,e){if(typeof t!=="function")throw Error(tt(191,t));t.call(e)}function pS(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)dS(n[t],e)}var Fo=ds(null),Eh=ds(0);function w_(t,e){t=Xs,Pe(Eh,t),Pe(Fo,e),Xs=t|e.baseLanes}function im(){Pe(Eh,Xs),Pe(Fo,Fo.current)}function Jm(){Xs=Eh.current,wn(Fo),wn(Eh)}var vi=ds(null),Ui=null;function _a(t){var e=t.alternate;Pe(tn,tn.current&1),Pe(vi,t),Ui===null&&(e===null||Fo.current!==null?Ui=t:e.memoizedState!==null&&(Ui=t))}function sm(t){Pe(tn,tn.current),Pe(vi,t),Ui===null&&(Ui=t)}function mS(t){t.tag===22?(Pe(tn,tn.current),Pe(vi,t),Ui===null&&(Ui=t)):xa(t)}function xa(){Pe(tn,tn.current),Pe(vi,vi.current)}function hi(t){wn(vi),Ui===t&&(Ui=null),wn(tn)}var tn=ds(0);function Th(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Tm(n)||wm(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ks=0,Zt=null,Ue=null,ln=null,wh=!1,Do=!1,Mr=!1,Ah=0,vc=0,Lo=null,dA=0;function Je(){throw Error(tt(321))}function Km(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!yi(t[n],e[n]))return!1;return!0}function jm(t,e,n,i,s,a){return ks=a,Zt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ht.H=t===null||t.memoizedState===null?qS:cg,Mr=!1,a=n(i,s),Mr=!1,Do&&(a=yS(e,n,i,s)),gS(t),a}function gS(t){Ht.H=_c;var e=Ue!==null&&Ue.next!==null;if(ks=0,ln=Ue=Zt=null,wh=!1,vc=0,Lo=null,e)throw Error(tt(300));t===null||hn||(t=t.dependencies,t!==null&&bh(t)&&(hn=!0))}function yS(t,e,n,i){Zt=t;var s=0;do{if(Do&&(Lo=null),vc=0,Do=!1,25<=s)throw Error(tt(301));if(s+=1,ln=Ue=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ht.H=YS,a=e(n,i)}while(Do);return a}function pA(){var t=Ht.H,e=t.useState()[0];return e=typeof e.then==="function"?Lc(e):e,t=t.useState()[0],(Ue!==null?Ue.memoizedState:null)!==t&&(Zt.flags|=1024),e}function $m(){var t=Ah!==0;return Ah=0,t}function tg(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function eg(t){if(wh){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}wh=!1}ks=0,ln=Ue=Zt=null,Do=!1,vc=Ah=0,Lo=null}function Kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Zt.memoizedState=ln=t:ln=ln.next=t,ln}function en(){if(Ue===null){var t=Zt.alternate;t=t!==null?t.memoizedState:null}else t=Ue.next;var e=ln===null?Zt.memoizedState:ln.next;if(e!==null)ln=e,Ue=t;else{if(t===null){if(Zt.alternate===null)throw Error(tt(467));throw Error(tt(310))}Ue=t,t={memoizedState:Ue.memoizedState,baseState:Ue.baseState,baseQueue:Ue.baseQueue,queue:Ue.queue,next:null},ln===null?Zt.memoizedState=ln=t:ln=ln.next=t}return ln}function Kh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Lc(t){var e=vc;return vc+=1,Lo===null&&(Lo=[]),t=uS(Lo,t,e),e=Zt,(ln===null?e.memoizedState:ln.next)===null&&(e=e.alternate,Ht.H=e===null||e.memoizedState===null?qS:cg),t}function jh(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return Lc(t);if(t.$$typeof===Is)return Un(t)}throw Error(tt(438,String(t)))}function ng(t){var e=null,n=Zt.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=Zt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Kh(),Zt.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=$T;return e.index++,n}function Vs(t,e){return typeof e==="function"?e(t):e}function ah(t){var e=en();return ig(e,Ue,t)}function ig(t,e,n){var i=t.queue;if(i===null)throw Error(tt(311));i.lastRenderedReducer=n;var s=t.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}e.baseQueue=s=a,i.pending=null}if(a=t.baseState,s===null)t.memoizedState=a;else{e=s.next;var o=r=null,l=null,c=e,f=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(oe&d)===d:(ks&d)===d){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Po&&(f=!0);else if((ks&u)===u){c=c.next,u===Po&&(f=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,Zt.lanes|=u,Fa|=u;d=c.action,Mr&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else u={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Zt.lanes|=d,Fa|=d;c=c.next}while(c!==null&&c!==e);if(l===null?r=a:l.next=o,!yi(a,t.memoizedState)&&(hn=!0,f&&(n=Co,n!==null)))throw n;t.memoizedState=a,t.baseState=r,t.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function mp(t){var e=en(),n=e.queue;if(n===null)throw Error(tt(311));n.lastRenderedReducer=t;var{dispatch:i,pending:s}=n,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);yi(a,e.memoizedState)||(hn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function vS(t,e,n){var i=Zt,s=en(),a=he;if(a){if(n===void 0)throw Error(tt(407));n=n()}else n=e();var r=!yi((Ue||s).memoizedState,n);if(r&&(s.memoizedState=n,hn=!0),s=s.queue,sg(SS.bind(null,i,s,t),[t]),s.getSnapshot!==e||r||ln!==null&&ln.memoizedState.tag&1){if(i.flags|=2048,Bo(9,{destroy:void 0},xS.bind(null,i,s,n,e),null),Oe===null)throw Error(tt(349));a||(ks&127)!==0||_S(i,e,n)}return n}function _S(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Zt.updateQueue,e===null?(e=Kh(),Zt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function xS(t,e,n,i){e.value=n,e.getSnapshot=i,bS(e)&&MS(t)}function SS(t,e,n){return n(function(){bS(e)&&MS(t)})}function bS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!yi(t,n)}catch(i){return!0}}function MS(t){var e=Rr(t,2);e!==null&&si(e,t,2)}function am(t){var e=Kn();if(typeof t==="function"){var n=t;if(t=n(),Mr){ba(!0);try{n()}finally{ba(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vs,lastRenderedState:t},e}function ES(t,e,n,i){return t.baseState=n,ig(t,Ue,typeof i==="function"?i:Vs)}function mA(t,e,n,i,s){if(tf(t))throw Error(tt(485));if(t=e.action,t!==null){var a={payload:s,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ht.T!==null?n(!0):a.isTransition=!1,i(a),n=e.pending,n===null?(a.next=e.pending=a,TS(e,a)):(a.next=n.next,e.pending=n.next=a)}}function TS(t,e){var{action:n,payload:i}=e,s=t.state;if(e.isTransition){var a=Ht.T,r={};Ht.T=r;try{var o=n(s,i),l=Ht.S;l!==null&&l(r,o),A_(t,e,o)}catch(c){rm(t,e,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Ht.T=a}}else try{a=n(s,i),A_(t,e,a)}catch(c){rm(t,e,c)}}function A_(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(i){R_(t,e,i)},function(i){return rm(t,e,i)}):R_(t,e,n)}function R_(t,e,n){e.status="fulfilled",e.value=n,wS(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,TS(t,n)))}function rm(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,wS(e),e=e.next;while(e!==i)}t.action=null}function wS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function AS(t,e){return e}function C_(t,e){if(he){var n=Oe.formState;if(n!==null){t:{var i=Zt;if(he){if(He){e:{var s=He;for(var a=Li;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ii(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){He=Ii(s.nextSibling),i=s.data==="F!";break t}}Ia(i)}i=!1}i&&(e=n[0])}}return n=Kn(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:AS,lastRenderedState:e},n.queue=i,n=VS.bind(null,Zt,i),i.dispatch=n,i=am(!1),a=lg.bind(null,Zt,!1,i.queue),i=Kn(),s={state:e,dispatch:null,action:t,pending:null},i.queue=s,n=mA.bind(null,Zt,s,a,n),s.dispatch=n,i.memoizedState=t,[e,n,!1]}function N_(t){var e=en();return RS(e,Ue,t)}function RS(t,e,n){if(e=ig(t,e,AS)[0],t=ah(Vs)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var i=Lc(e)}catch(r){if(r===qo)throw Jh;throw r}else i=e;e=en();var s=e.queue,a=s.dispatch;return n!==e.memoizedState&&(Zt.flags|=2048,Bo(9,{destroy:void 0},gA.bind(null,s,n),null)),[i,a,t]}function gA(t,e){t.action=e}function D_(t){var e=en(),n=Ue;if(n!==null)return RS(e,n,t);en(),e=e.memoizedState,n=en();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function Bo(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=Zt.updateQueue,e===null&&(e=Kh(),Zt.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function CS(){return en().memoizedState}function rh(t,e,n,i){var s=Kn();Zt.flags|=t,s.memoizedState=Bo(1|e,{destroy:void 0},n,i===void 0?null:i)}function $h(t,e,n,i){var s=en();i=i===void 0?null:i;var a=s.memoizedState.inst;Ue!==null&&i!==null&&Km(i,Ue.memoizedState.deps)?s.memoizedState=Bo(e,a,n,i):(Zt.flags|=t,s.memoizedState=Bo(1|e,a,n,i))}function L_(t,e){rh(8390656,8,t,e)}function sg(t,e){$h(2048,8,t,e)}function yA(t){Zt.flags|=4;var e=Zt.updateQueue;if(e===null)e=Kh(),Zt.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function NS(t){var e=en().memoizedState;return yA({ref:e,nextImpl:t}),function(){if((Se&2)!==0)throw Error(tt(440));return e.impl.apply(void 0,arguments)}}function DS(t,e){return $h(4,2,t,e)}function LS(t,e){return $h(4,4,t,e)}function US(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function OS(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,$h(4,4,US.bind(null,e,t),n)}function ag(){}function IS(t,e){var n=en();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&Km(e,i[1]))return i[0];return n.memoizedState=[t,e],t}function PS(t,e){var n=en();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&Km(e,i[1]))return i[0];if(i=t(),Mr){ba(!0);try{t()}finally{ba(!1)}}return n.memoizedState=[i,e],i}function rg(t,e,n){if(n===void 0||(ks&1073741824)!==0&&(oe&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=Sb(),Zt.lanes|=t,Fa|=t,n}function FS(t,e,n,i){if(yi(n,e))return n;if(Fo.current!==null)return t=rg(t,n,i),yi(t,e)||(hn=!0),t;if((ks&42)===0||(ks&1073741824)!==0&&(oe&261930)===0)return hn=!0,t.memoizedState=n;return t=Sb(),Zt.lanes|=t,Fa|=t,e}function BS(t,e,n,i,s){var a=be.p;be.p=a!==0&&8>a?a:8;var r=Ht.T,o={};Ht.T=o,lg(t,!1,e,n);try{var l=s(),c=Ht.S;if(c!==null&&c(o,l),l!==null&&typeof l==="object"&&typeof l.then==="function"){var f=fA(l,i);ac(t,e,f,Oi(t))}else ac(t,e,i,Oi(t))}catch(d){ac(t,e,{then:function(){},status:"rejected",reason:d},Oi())}finally{be.p=a,r!==null&&o.types!==null&&(r.types=o.types),Ht.T=r}}function vA(){}function om(t,e,n,i){if(t.tag!==5)throw Error(tt(476));var s=zS(t).queue;BS(t,s,e,dr,n===null?vA:function(){return HS(t),n(i)})}function zS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:dr,baseState:dr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vs,lastRenderedState:dr},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vs,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function HS(t){var e=zS(t);e.next===null&&(e=t.alternate.memoizedState),ac(t,e.next.queue,{},Oi())}function og(){return Un(bc)}function GS(){return en().memoizedState}function kS(){return en().memoizedState}function _A(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Oi();t=yr(n);var i=vr(e,t,n);i!==null&&(si(i,e,n),nc(i,e,n)),e={cache:qm()},t.payload=e;return}e=e.return}}function xA(t,e,n){var i=Oi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},tf(t)?WS(e,n):(n=km(t,e,n,i),n!==null&&(si(n,t,i),XS(n,e,i)))}function VS(t,e,n){var i=Oi();ac(t,e,n,i)}function ac(t,e,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(tf(t))WS(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,yi(o,r))return Qh(t,e,s,0),Oe===null&&Zh(),!1}catch(l){}finally{}if(n=km(t,e,s,i),n!==null)return si(n,t,i),XS(n,e,i),!0}return!1}function lg(t,e,n,i){if(i={lane:2,revertLane:yg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},tf(t)){if(e)throw Error(tt(479))}else e=km(t,n,i,2),e!==null&&si(e,t,2)}function tf(t){var e=t.alternate;return t===Zt||e!==null&&e===Zt}function WS(t,e){Do=wh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function XS(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Cx(t,n)}}var _c={readContext:Un,use:jh,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je};_c.useEffectEvent=Je;var qS={readContext:Un,use:jh,useCallback:function(t,e){return Kn().memoizedState=[t,e===void 0?null:e],t},useContext:Un,useEffect:L_,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,rh(4194308,4,US.bind(null,e,t),n)},useLayoutEffect:function(t,e){return rh(4194308,4,t,e)},useInsertionEffect:function(t,e){rh(4,2,t,e)},useMemo:function(t,e){var n=Kn();e=e===void 0?null:e;var i=t();if(Mr){ba(!0);try{t()}finally{ba(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=Kn();if(n!==void 0){var s=n(e);if(Mr){ba(!0);try{n(e)}finally{ba(!1)}}}else s=e;return i.memoizedState=i.baseState=s,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},i.queue=t,t=t.dispatch=xA.bind(null,Zt,t),[i.memoizedState,t]},useRef:function(t){var e=Kn();return t={current:t},e.memoizedState=t},useState:function(t){t=am(t);var e=t.queue,n=VS.bind(null,Zt,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:ag,useDeferredValue:function(t,e){var n=Kn();return rg(n,t,e)},useTransition:function(){var t=am(!1);return t=BS.bind(null,Zt,t.queue,!0,!1),Kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=Zt,s=Kn();if(he){if(n===void 0)throw Error(tt(407));n=n()}else{if(n=e(),Oe===null)throw Error(tt(349));(oe&127)!==0||_S(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,L_(SS.bind(null,i,a,t),[t]),i.flags|=2048,Bo(9,{destroy:void 0},xS.bind(null,i,a,n,e),null),n},useId:function(){var t=Kn(),e=Oe.identifierPrefix;if(he){var n=us,i=cs;n=(i&~(1<<32-gi(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Ah++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=dA++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:og,useFormState:C_,useActionState:C_,useOptimistic:function(t){var e=Kn();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=lg.bind(null,Zt,!0,n),n.dispatch=e,[t,e]},useMemoCache:ng,useCacheRefresh:function(){return Kn().memoizedState=_A.bind(null,Zt)},useEffectEvent:function(t){var e=Kn(),n={impl:t};return e.memoizedState=n,function(){if((Se&2)!==0)throw Error(tt(440));return n.impl.apply(void 0,arguments)}}},cg={readContext:Un,use:jh,useCallback:IS,useContext:Un,useEffect:sg,useImperativeHandle:OS,useInsertionEffect:DS,useLayoutEffect:LS,useMemo:PS,useReducer:ah,useRef:CS,useState:function(){return ah(Vs)},useDebugValue:ag,useDeferredValue:function(t,e){var n=en();return FS(n,Ue.memoizedState,t,e)},useTransition:function(){var t=ah(Vs)[0],e=en().memoizedState;return[typeof t==="boolean"?t:Lc(t),e]},useSyncExternalStore:vS,useId:GS,useHostTransitionStatus:og,useFormState:N_,useActionState:N_,useOptimistic:function(t,e){var n=en();return ES(n,Ue,t,e)},useMemoCache:ng,useCacheRefresh:kS};cg.useEffectEvent=NS;var YS={readContext:Un,use:jh,useCallback:IS,useContext:Un,useEffect:sg,useImperativeHandle:OS,useInsertionEffect:DS,useLayoutEffect:LS,useMemo:PS,useReducer:mp,useRef:CS,useState:function(){return mp(Vs)},useDebugValue:ag,useDeferredValue:function(t,e){var n=en();return Ue===null?rg(n,t,e):FS(n,Ue.memoizedState,t,e)},useTransition:function(){var t=mp(Vs)[0],e=en().memoizedState;return[typeof t==="boolean"?t:Lc(t),e]},useSyncExternalStore:vS,useId:GS,useHostTransitionStatus:og,useFormState:D_,useActionState:D_,useOptimistic:function(t,e){var n=en();if(Ue!==null)return ES(n,Ue,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:ng,useCacheRefresh:kS};YS.useEffectEvent=NS;function gp(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n===null||n===void 0?e:Ge({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var lm={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Oi(),s=yr(i);s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=vr(t,s,i),e!==null&&(si(e,t,i),nc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Oi(),s=yr(i);s.tag=1,s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=vr(t,s,i),e!==null&&(si(e,t,i),nc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Oi(),i=yr(n);i.tag=2,e!==void 0&&e!==null&&(i.callback=e),e=vr(t,i,n),e!==null&&(si(e,t,n),nc(e,t,n))}};function U_(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!pc(n,i)||!pc(s,a):!0}function O_(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&lm.enqueueReplaceState(e,e.state,null)}function Er(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Ge({},n));for(var s in t)n[s]===void 0&&(n[s]=t[s])}return n}function SA(t){_h(t)}function bA(t){console.error(t)}function MA(t){_h(t)}function Rh(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function I_(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function cm(t,e,n){return n=yr(n),n.tag=3,n.payload={element:null},n.callback=function(){Rh(t,e)},n}function ZS(t){return t=yr(t),t.tag=3,t}function QS(t,e,n,i){var s=n.type.getDerivedStateFromError;if(typeof s==="function"){var a=i.value;t.payload=function(){return s(a)},t.callback=function(){I_(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(t.callback=function(){I_(e,n,i),typeof s!=="function"&&(Ca===null?Ca=new Set([this]):Ca.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function EA(t,e,n,i,s){if(n.flags|=32768,i!==null&&typeof i==="object"&&typeof i.then==="function"){if(e=n.alternate,e!==null&&Xo(e,n,s,!0),n=vi.current,n!==null){switch(n.tag){case 31:case 13:return Ui===null?Uh():n.alternate===null&&Ke===0&&(Ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Mh?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),Ap(t,i,s)),!1;case 22:return n.flags|=65536,i===Mh?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),Ap(t,i,s)),!1}throw Error(tt(435,n.tag))}return Ap(t,i,s),Uh(),!1}if(he)return e=vi.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,i!==Jp&&(t=Error(tt(422),{cause:i}),gc(Di(t,n)))):(i!==Jp&&(e=Error(tt(423),{cause:i}),gc(Di(e,n))),t=t.current.alternate,t.flags|=65536,s&=-s,t.lanes|=s,i=Di(i,n),s=cm(t.stateNode,i,s),pp(t,s),Ke!==4&&(Ke=2)),!1;var a=Error(tt(520),{cause:i});if(a=Di(a,n),lc===null?lc=[a]:lc.push(a),Ke!==4&&(Ke=2),e===null)return!0;i=Di(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=s&-s,n.lanes|=t,t=cm(n.stateNode,i,t),pp(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||a!==null&&typeof a.componentDidCatch==="function"&&(Ca===null||!Ca.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=ZS(s),QS(s,t,n,i),pp(n,s),!1}n=n.return}while(n!==null);return!1}var ug=Error(tt(461)),hn=!1;function Nn(t,e,n,i){e.child=t===null?fS(e,null,n,i):br(e,t.child,n,i)}function P_(t,e,n,i,s){n=n.render;var a=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;if(Sr(e),i=jm(t,e,n,r,a,s),o=$m(),t!==null&&!hn)return tg(t,e,s),Ws(t,e,s);return he&&o&&Wm(e),e.flags|=1,Nn(t,e,i,s),e.child}function F_(t,e,n,i,s){if(t===null){var a=n.type;if(typeof a==="function"&&!Vm(a)&&a.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=a,JS(t,e,a,i,s);return t=ih(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t}if(a=t.child,!hg(t,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:pc,n(r,i)&&t.ref===e.ref)return Ws(t,e,s)}return e.flags|=1,t=Bs(a,i),t.ref=e.ref,t.return=e,e.child=t}function JS(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(pc(a,i)&&t.ref===e.ref)if(hn=!1,e.pendingProps=i=a,hg(t,s))(t.flags&131072)!==0&&(hn=!0);else return e.lanes=t.lanes,Ws(t,e,s)}return um(t,e,n,i,s)}function KS(t,e,n,i){var s=i.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){i=e.child=t.child;for(s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,e.child=null;return B_(t,e,a,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&sh(e,a!==null?a.cachePool:null),a!==null?w_(e,a):im(),mS(e);else return i=e.lanes=536870912,B_(t,e,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(sh(e,a.cachePool),w_(e,a),xa(e),e.memoizedState=null):(t!==null&&sh(e,null),im(),xa(e));return Nn(t,e,s,n),e.child}function Zl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function B_(t,e,n,i,s){var a=Ym();return a=a===null?null:{parent:un._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&sh(e,null),im(),mS(e),t!==null&&Xo(t,e,i,!0),e.childLanes=s,null}function oh(t,e){return e=Ch({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function z_(t,e,n){return br(e,t.child,null,n),t=oh(e,e.pendingProps),t.flags|=2,hi(e),e.memoizedState=null,t}function TA(t,e,n){var i=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(he){if(i.mode==="hidden")return t=oh(e,i),e.lanes=536870912,Zl(null,t);if(sm(e),(t=He)?(t=Wb(t,Li),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:cs,overflow:us}:null,retryLane:536870912,hydrationErrors:null},n=aS(t),n.return=e,e.child=n,Ln=e,He=null)):t=null,t===null)throw Ia(e);return e.lanes=536870912,null}return oh(e,i)}var a=t.memoizedState;if(a!==null){var r=a.dehydrated;if(sm(e),s)if(e.flags&256)e.flags&=-257,e=z_(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(tt(558));else if(hn||Xo(t,e,n,!1),s=(n&t.childLanes)!==0,hn||s){if(i=Oe,i!==null&&(r=Nx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Rr(t,r),si(i,t,r),ug;Uh(),e=z_(t,e,n)}else t=a.treeContext,He=Ii(r.nextSibling),Ln=e,he=!0,Ra=null,Li=!1,t!==null&&oS(e,t),e=oh(e,i),e.flags|=4096;return e}return t=Bs(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function lh(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(tt(284));if(t===null||t.ref!==n)e.flags|=4194816}}function um(t,e,n,i,s){if(Sr(e),n=jm(t,e,n,i,void 0,s),i=$m(),t!==null&&!hn)return tg(t,e,s),Ws(t,e,s);return he&&i&&Wm(e),e.flags|=1,Nn(t,e,n,s),e.child}function H_(t,e,n,i,s,a){if(Sr(e),e.updateQueue=null,n=yS(e,i,n,s),gS(t),i=$m(),t!==null&&!hn)return tg(t,e,a),Ws(t,e,a);return he&&i&&Wm(e),e.flags|=1,Nn(t,e,n,a),e.child}function G_(t,e,n,i,s){if(Sr(e),e.stateNode===null){var a=bo,r=n.contextType;typeof r==="object"&&r!==null&&(a=Un(r)),a=new n(i,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=lm,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=i,a.state=e.memoizedState,a.refs={},Qm(e),r=n.contextType,a.context=typeof r==="object"&&r!==null?Un(r):bo,a.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(gp(e,n,r,i),a.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof a.getSnapshotBeforeUpdate==="function"||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(r=a.state,typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&lm.enqueueReplaceState(a,a.state,null),sc(e,i,a,s),ic(),a.state=e.memoizedState),typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!0}else if(t===null){a=e.stateNode;var o=e.memoizedProps,l=Er(n,o);a.props=l;var c=a.context,f=n.contextType;r=bo,typeof f==="object"&&f!==null&&(r=Un(f));var d=n.getDerivedStateFromProps;f=typeof d==="function"||typeof a.getSnapshotBeforeUpdate==="function",o=e.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(o||c!==r)&&O_(e,a,i,r),ya=!1;var u=e.memoizedState;a.state=u,sc(e,i,a,s),ic(),c=e.memoizedState,o||u!==c||ya?(typeof d==="function"&&(gp(e,n,d,i),c=e.memoizedState),(l=ya||U_(e,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==="function"&&(e.flags|=4194308)):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,em(t,e),r=e.memoizedProps,f=Er(n,r),a.props=f,d=e.pendingProps,u=a.context,c=n.contextType,l=bo,typeof c==="object"&&c!==null&&(l=Un(c)),o=n.getDerivedStateFromProps,(c=typeof o==="function"||typeof a.getSnapshotBeforeUpdate==="function")||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(r!==d||u!==l)&&O_(e,a,i,l),ya=!1,u=e.memoizedState,a.state=u,sc(e,i,a,s),ic();var p=e.memoizedState;r!==d||u!==p||ya||t!==null&&t.dependencies!==null&&bh(t.dependencies)?(typeof o==="function"&&(gp(e,n,o,i),p=e.memoizedState),(f=ya||U_(e,n,f,i,u,p,l)||t!==null&&t.dependencies!==null&&bh(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!=="function"&&typeof a.componentWillUpdate!=="function"||(typeof a.componentWillUpdate==="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate==="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate==="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),a.props=i,a.state=p,a.context=l,i=f):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return a=i,lh(t,e),i=(e.flags&128)!==0,a||i?(a=e.stateNode,n=i&&typeof n.getDerivedStateFromError!=="function"?null:a.render(),e.flags|=1,t!==null&&i?(e.child=br(e,t.child,null,s),e.child=br(e,null,n,s)):Nn(t,e,n,s),e.memoizedState=a.state,t=e.child):t=Ws(t,e,s),t}function k_(t,e,n,i){return xr(),e.flags|=256,Nn(t,e,n,i),e.child}var yp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vp(t){return{baseLanes:t,cachePool:cS()}}function _p(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=di),t}function jS(t,e,n){var i=e.pendingProps,s=!1,a=(e.flags&128)!==0,r;if((r=a)||(r=t!==null&&t.memoizedState===null?!1:(tn.current&2)!==0),r&&(s=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(he){if(s?_a(e):xa(e),(t=He)?(t=Wb(t,Li),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:cs,overflow:us}:null,retryLane:536870912,hydrationErrors:null},n=aS(t),n.return=e,e.child=n,Ln=e,He=null)):t=null,t===null)throw Ia(e);return wm(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;if(i=i.fallback,s)return xa(e),s=e.mode,o=Ch({mode:"hidden",children:o},s),i=pr(i,s,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=vp(n),i.childLanes=_p(t,r,n),e.memoizedState=yp,Zl(null,i);return _a(e),hm(e,o)}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)e.flags&256?(_a(e),e.flags&=-257,e=xp(t,e,n)):e.memoizedState!==null?(xa(e),e.child=t.child,e.flags|=128,e=null):(xa(e),o=i.fallback,s=e.mode,i=Ch({mode:"visible",children:i.children},s),o=pr(o,s,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,br(e,t.child,null,n),i=e.child,i.memoizedState=vp(n),i.childLanes=_p(t,r,n),e.memoizedState=yp,e=Zl(null,i));else if(_a(e),wm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(tt(419)),i.stack="",i.digest=r,gc({value:i,source:null,stack:null}),e=xp(t,e,n)}else if(hn||Xo(t,e,n,!1),r=(n&t.childLanes)!==0,hn||r){if(r=Oe,r!==null&&(i=Nx(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Rr(t,i),si(r,t,i),ug;Tm(o)||Uh(),e=xp(t,e,n)}else Tm(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,He=Ii(o.nextSibling),Ln=e,he=!0,Ra=null,Li=!1,t!==null&&oS(e,t),e=hm(e,i.children),e.flags|=4096);return e}if(s)return xa(e),o=i.fallback,s=e.mode,l=t.child,c=l.sibling,i=Bs(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Bs(c,o):(o=pr(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,Zl(null,i),i=e.child,o=t.child.memoizedState,o===null?o=vp(n):(s=o.cachePool,s!==null?(l=un._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=cS(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=_p(t,r,n),e.memoizedState=yp,Zl(t.child,i);return _a(e),n=t.child,t=n.sibling,n=Bs(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function hm(t,e){return e=Ch({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Ch(t,e){return t=fi(22,t,null,e),t.lanes=0,t}function xp(t,e,n){return br(e,t.child,null,n),t=hm(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function V_(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),jp(t.return,e,n)}function Sp(t,e,n,i,s,a){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function $S(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=tn.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Pe(tn,r),Nn(t,e,i,n),i=he?mc:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&V_(t,n,e);else if(t.tag===19)V_(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(s){case"forwards":n=e.child;for(s=null;n!==null;)t=n.alternate,t!==null&&Th(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Sp(e,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":n=null,s=e.child;for(e.child=null;s!==null;){if(t=s.alternate,t!==null&&Th(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Sp(e,!0,n,null,a,i);break;case"together":Sp(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function Ws(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Fa|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Xo(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(tt(153));if(e.child!==null){t=e.child,n=Bs(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Bs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function hg(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&bh(t)?!0:!1}function wA(t,e,n){switch(e.tag){case 3:mh(e,e.stateNode.containerInfo),va(e,un,t.memoizedState.cache),xr();break;case 27:case 5:zp(e);break;case 4:mh(e,e.stateNode.containerInfo);break;case 10:va(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,sm(e),null;break;case 13:var i=e.memoizedState;if(i!==null){if(i.dehydrated!==null)return _a(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return jS(t,e,n);return _a(e),t=Ws(t,e,n),t!==null?t.sibling:null}_a(e);break;case 19:var s=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Xo(t,e,n,!1),i=(n&e.childLanes)!==0),s){if(i)return $S(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Pe(tn,tn.current),i)break;else return null;case 22:return e.lanes=0,KS(t,e,n,e.pendingProps);case 24:va(e,un,t.memoizedState.cache)}return Ws(t,e,n)}function tb(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)hn=!0;else{if(!hg(t,n)&&(e.flags&128)===0)return hn=!1,wA(t,e,n);hn=(t.flags&131072)!==0?!0:!1}else hn=!1,he&&(e.flags&1048576)!==0&&rS(e,mc,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=hr(e.elementType),e.type=t,typeof t==="function")Vm(t)?(i=Er(t,i),e.tag=1,e=G_(null,e,t,i,n)):(e.tag=0,e=um(null,e,t,i,n));else{if(t!==void 0&&t!==null){var s=t.$$typeof;if(s===Nm){e.tag=11,e=P_(null,e,t,i,n);break t}else if(s===Dm){e.tag=14,e=F_(null,e,t,i,n);break t}}throw e=Fp(t)||t,Error(tt(306,e,""))}}return e;case 0:return um(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,s=Er(i,e.pendingProps),G_(t,e,i,s,n);case 3:t:{if(mh(e,e.stateNode.containerInfo),t===null)throw Error(tt(387));i=e.pendingProps;var a=e.memoizedState;s=a.element,em(t,e),sc(e,i,null,n);var r=e.memoizedState;if(i=r.cache,va(e,un,i),i!==a.cache&&$p(e,[un],n,!0),ic(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=k_(t,e,i,n);break t}else if(i!==s){s=Di(Error(tt(424)),e),gc(s),e=k_(t,e,i,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}He=Ii(t.firstChild),Ln=e,he=!0,Ra=null,Li=!0,n=fS(e,null,i,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(xr(),i===s){e=Ws(t,e,n);break t}Nn(t,e,i,n)}e=e.child}return e;case 26:return lh(t,e),t===null?(n=cx(e.type,null,e.pendingProps,null))?e.memoizedState=n:he||(n=e.type,t=e.pendingProps,i=Fh(Aa.current).createElement(n),i[Dn]=e,i[ai]=t,On(i,n,t),Tn(i),e.stateNode=i):e.memoizedState=cx(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return zp(e),t===null&&he&&(i=e.stateNode=Xb(e.type,e.pendingProps,Aa.current),Ln=e,Li=!0,s=He,za(e.type)?(Am=s,He=Ii(i.firstChild)):He=s),Nn(t,e,e.pendingProps.children,n),lh(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&he){if(s=i=He)i=tR(i,e.type,e.pendingProps,Li),i!==null?(e.stateNode=i,Ln=e,He=Ii(i.firstChild),Li=!1,s=!0):s=!1;s||Ia(e)}return zp(e),s=e.type,a=e.pendingProps,r=t!==null?t.memoizedProps:null,i=a.children,Mm(s,a)?i=null:r!==null&&Mm(s,r)&&(e.flags|=32),e.memoizedState!==null&&(s=jm(t,e,pA,null,null,n),bc._currentValue=s),lh(t,e),Nn(t,e,i,n),e.child;case 6:if(t===null&&he){if(t=n=He)n=eR(n,e.pendingProps,Li),n!==null?(e.stateNode=n,Ln=e,He=null,t=!0):t=!1;t||Ia(e)}return null;case 13:return jS(t,e,n);case 4:return mh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=br(e,null,i,n):Nn(t,e,i,n),e.child;case 11:return P_(t,e,e.type,e.pendingProps,n);case 7:return Nn(t,e,e.pendingProps,n),e.child;case 8:return Nn(t,e,e.pendingProps.children,n),e.child;case 12:return Nn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,va(e,e.type,i.value),Nn(t,e,i.children,n),e.child;case 9:return s=e.type._context,i=e.pendingProps.children,Sr(e),s=Un(s),i=i(s),e.flags|=1,Nn(t,e,i,n),e.child;case 14:return F_(t,e,e.type,e.pendingProps,n);case 15:return JS(t,e,e.type,e.pendingProps,n);case 19:return $S(t,e,n);case 31:return TA(t,e,n);case 22:return KS(t,e,n,e.pendingProps);case 24:return Sr(e),i=Un(un),t===null?(s=Ym(),s===null&&(s=Oe,a=qm(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),e.memoizedState={parent:i,cache:s},Qm(e),va(e,un,s)):((t.lanes&n)!==0&&(em(t,e),sc(e,null,null,n),ic()),s=t.memoizedState,a=e.memoizedState,s.parent!==i?(s={parent:i,cache:i},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),va(e,un,i)):(i=a.cache,va(e,un,i),i!==s.cache&&$p(e,[un],n,!0))),Nn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(tt(156,e.tag))}function Cs(t){t.flags|=4}function bp(t,e,n,i,s){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(s&335544128)===s)if(t.stateNode.complete)t.flags|=8192;else if(Eb())t.flags|=8192;else throw gr=Mh,Zm}else t.flags&=-16777217}function W_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Zb(e))if(Eb())t.flags|=8192;else throw gr=Mh,Zm}function Yu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Ax():536870912,t.lanes|=e,zo|=e)}function Hl(t,e){if(!he)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ze(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function AA(t,e,n){var i=e.pendingProps;switch(Xm(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ze(e),null;case 1:return ze(e),null;case 3:if(n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),zs(un),Uo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)lo(e)?Cs(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,dp());return ze(e),null;case 26:var{type:s,memoizedState:a}=e;return t===null?(Cs(e),a!==null?(ze(e),W_(e,a)):(ze(e),bp(e,s,null,i,n))):a?a!==t.memoizedState?(Cs(e),ze(e),W_(e,a)):(ze(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Cs(e),ze(e),bp(e,s,t,i,n)),null;case 27:if(gh(e),n=Aa.current,s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Cs(e);else{if(!i){if(e.stateNode===null)throw Error(tt(166));return ze(e),null}t=fs.current,lo(e)?__(e,t):(t=Xb(s,i,n),e.stateNode=t,Cs(e))}return ze(e),null;case 5:if(gh(e),s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Cs(e);else{if(!i){if(e.stateNode===null)throw Error(tt(166));return ze(e),null}if(a=fs.current,lo(e))__(e,a);else{var r=Fh(Aa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script></script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is==="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is==="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Dn]=e,a[ai]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=a;t:switch(On(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Cs(e)}}return ze(e),bp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Cs(e);else{if(typeof i!=="string"&&e.stateNode===null)throw Error(tt(166));if(t=Aa.current,lo(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,s=Ln,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}t[Dn]=e,t=t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Gb(t.nodeValue,n)?!0:!1,t||Ia(e,!0)}else t=Fh(t).createTextNode(i),t[Dn]=e,e.stateNode=t}return ze(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=lo(e),n!==null){if(t===null){if(!i)throw Error(tt(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(tt(557));t[Dn]=e}else xr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ze(e),t=!1}else n=dp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return hi(e),e;return hi(e),null}if((e.flags&128)!==0)throw Error(tt(558))}return ze(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(s=lo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(tt(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(tt(317));s[Dn]=e}else xr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ze(e),s=!1}else s=dp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),s=!0;if(!s){if(e.flags&256)return hi(e),e;return hi(e),null}}if(hi(e),(e.flags&128)!==0)return e.lanes=n,e;return n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Yu(e,e.updateQueue),ze(e),null;case 4:return Uo(),t===null&&zb(e.stateNode.containerInfo),ze(e),null;case 10:return zs(e.type),ze(e),null;case 19:if(wn(tn),i=e.memoizedState,i===null)return ze(e),null;if(s=(e.flags&128)!==0,a=i.rendering,a===null)if(s)Hl(i,!1);else{if(Ke!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=Th(t),a!==null){e.flags|=128,Hl(i,!1),t=a.updateQueue,e.updateQueue=t,Yu(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)sS(n,t),n=n.sibling;return Pe(tn,tn.current&1|2),he&&Us(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&pi()>Dh&&(e.flags|=128,s=!0,Hl(i,!1),e.lanes=4194304)}else{if(!s)if(t=Th(a),t!==null){if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,Yu(e,t),Hl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!he)return ze(e),null}else 2*pi()-i.renderingStartTime>Dh&&n!==536870912&&(e.flags|=128,s=!0,Hl(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(t=i.last,t!==null?t.sibling=a:e.child=a,i.last=a)}if(i.tail!==null)return t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=pi(),t.sibling=null,n=tn.current,Pe(tn,s?n&1|2:n&1),he&&Us(e,i.treeForkCount),t;return ze(e),null;case 22:case 23:return hi(e),Jm(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(ze(e),e.subtreeFlags&6&&(e.flags|=8192)):ze(e),n=e.updateQueue,n!==null&&Yu(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&wn(mr),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),zs(un),ze(e),null;case 25:return null;case 30:return null}throw Error(tt(156,e.tag))}function RA(t,e){switch(Xm(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return zs(un),Uo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return gh(e),null;case 31:if(e.memoizedState!==null){if(hi(e),e.alternate===null)throw Error(tt(340));xr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(hi(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(tt(340));xr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return wn(tn),null;case 4:return Uo(),null;case 10:return zs(e.type),null;case 22:case 23:return hi(e),Jm(),t!==null&&wn(mr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return zs(un),null;case 25:return null;default:return null}}function eb(t,e){switch(Xm(e),e.tag){case 3:zs(un),Uo();break;case 26:case 27:case 5:gh(e);break;case 4:Uo();break;case 31:e.memoizedState!==null&&hi(e);break;case 13:hi(e);break;case 19:wn(tn);break;case 10:zs(e.type);break;case 22:case 23:hi(e),Jm(),t!==null&&wn(mr);break;case 24:zs(un)}}function Uc(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ce(e,e.return,o)}}function Pa(t,e,n){try{var i=e.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=e;var l=n,c=o;try{c()}catch(f){Ce(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Ce(e,e.return,f)}}function nb(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{pS(e,n)}catch(i){Ce(t,t.return,i)}}}function ib(t,e,n){n.props=Er(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Ce(t,e,i)}}function rc(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n==="function"?t.refCleanup=n(i):n.current=i}}catch(s){Ce(t,e,s)}}function hs(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i==="function")try{i()}catch(s){Ce(t,e,s)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(s){Ce(t,e,s)}else n.current=null}function sb(t){var{type:e,memoizedProps:n,stateNode:i}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ce(t,t.return,s)}}function Mp(t,e,n){try{var i=t.stateNode;ZA(i,t.type,n,e),i[ai]=e}catch(s){Ce(t,t.return,s)}}function ab(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&za(t.type)||t.tag===4}function Ep(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ab(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&za(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fm(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=Ps));else if(i!==4&&(i===27&&za(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(fm(t,e,n),t=t.sibling;t!==null;)fm(t,e,n),t=t.sibling}function Nh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&za(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Nh(t,e,n),t=t.sibling;t!==null;)Nh(t,e,n),t=t.sibling}function rb(t){var{stateNode:e,memoizedProps:n}=t;try{for(var i=t.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);On(e,i,n),e[Dn]=t,e[ai]=n}catch(a){Ce(t,t.return,a)}}var Os=!1,cn=!1,Tp=!1,X_=typeof WeakSet==="function"?WeakSet:Set,En=null;function CA(t,e){if(t=t.containerInfo,Sm=Gh,t=Jx(t),Hm(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch(S){n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,d=t,u=null;e:for(;;){for(var p;;){if(d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)===null)break;u=d,d=p}for(;;){if(d===t)break e;if(u===n&&++c===s&&(o=r),u===a&&++f===i&&(l=r),(p=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;bm={focusedElem:t,selectionRange:n},Gh=!1;for(En=e;En!==null;)if(e=En,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,En=t;else for(;En!==null;){switch(e=En,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)s=t[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,n=e,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var v=Er(n.type,s);t=i.getSnapshotBeforeUpdate(v,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(S){Ce(n,n.return,S)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Em(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Em(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(tt(163))}if(t=e.sibling,t!==null){t.return=e.return,En=t;break}En=e.return}}function ob(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ds(t,n),i&4&&Uc(5,n);break;case 1:if(Ds(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Ce(n,n.return,r)}else{var s=Er(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(s,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Ce(n,n.return,r)}}i&64&&nb(n),i&512&&rc(n,n.return);break;case 3:if(Ds(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{pS(t,e)}catch(r){Ce(n,n.return,r)}}break;case 27:e===null&&i&4&&rb(n);case 26:case 5:Ds(t,n),e===null&&i&4&&sb(n),i&512&&rc(n,n.return);break;case 12:Ds(t,n);break;case 31:Ds(t,n),i&4&&ub(t,n);break;case 13:Ds(t,n),i&4&&hb(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=BA.bind(null,n),nR(t,n))));break;case 22:if(i=n.memoizedState!==null||Os,!i){e=e!==null&&e.memoizedState!==null||cn,s=Os;var a=cn;Os=i,(cn=e)&&!a?Ls(t,n,(n.subtreeFlags&8772)!==0):Ds(t,n),Os=s,cn=a}break;case 30:break;default:Ds(t,n)}}function lb(t){var e=t.alternate;e!==null&&(t.alternate=null,lb(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Om(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Xe=null,ni=!1;function Ns(t,e,n){for(n=n.child;n!==null;)cb(t,e,n),n=n.sibling}function cb(t,e,n){if(mi&&typeof mi.onCommitFiberUnmount==="function")try{mi.onCommitFiberUnmount(wc,n)}catch(a){}switch(n.tag){case 26:cn||hs(n,e),Ns(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:cn||hs(n,e);var i=Xe,s=ni;za(n.type)&&(Xe=n.stateNode,ni=!1),Ns(t,e,n),uc(n.stateNode),Xe=i,ni=s;break;case 5:cn||hs(n,e);case 6:if(i=Xe,s=ni,Xe=null,Ns(t,e,n),Xe=i,ni=s,Xe!==null)if(ni)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(n.stateNode)}catch(a){Ce(n,e,a)}else try{Xe.removeChild(n.stateNode)}catch(a){Ce(n,e,a)}break;case 18:Xe!==null&&(ni?(t=Xe,sx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Vo(t)):sx(Xe,n.stateNode));break;case 4:i=Xe,s=ni,Xe=n.stateNode.containerInfo,ni=!0,Ns(t,e,n),Xe=i,ni=s;break;case 0:case 11:case 14:case 15:Pa(2,n,e),cn||Pa(4,n,e),Ns(t,e,n);break;case 1:cn||(hs(n,e),i=n.stateNode,typeof i.componentWillUnmount==="function"&&ib(n,e,i)),Ns(t,e,n);break;case 21:Ns(t,e,n);break;case 22:cn=(i=cn)||n.memoizedState!==null,Ns(t,e,n),cn=i;break;default:Ns(t,e,n)}}function ub(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vo(t)}catch(n){Ce(e,e.return,n)}}}function hb(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vo(t)}catch(n){Ce(e,e.return,n)}}function NA(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new X_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new X_),e;default:throw Error(tt(435,t.tag))}}function Zu(t,e){var n=NA(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var s=zA.bind(null,t,i);i.then(s,s)}})}function ti(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(za(o.type)){Xe=o.stateNode,ni=!1;break t}break;case 5:Xe=o.stateNode,ni=!1;break t;case 3:case 4:Xe=o.stateNode.containerInfo,ni=!0;break t}o=o.return}if(Xe===null)throw Error(tt(160));cb(a,r,s),Xe=null,ni=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)fb(e,t),e=e.sibling}var Yi=null;function fb(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:ti(e,t),ei(t),i&4&&(Pa(3,t,t.return),Uc(3,t),Pa(5,t,t.return));break;case 1:ti(e,t),ei(t),i&512&&(cn||n===null||hs(n,n.return)),i&64&&Os&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=Yi;if(ti(e,t),ei(t),i&512&&(cn||n===null||hs(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){t:{i=t.type,n=t.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":if(a=s.getElementsByTagName("title")[0],!a||a[Cc]||a[Dn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"));On(a,i,n),a[Dn]=t,Tn(a),i=a;break t;case"link":var r=hx("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),On(a,i,n),s.head.appendChild(a);break;case"meta":if(r=hx("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),On(a,i,n),s.head.appendChild(a);break;default:throw Error(tt(468,i))}a[Dn]=t,Tn(a),i=a}t.stateNode=i}else fx(s,t.type,t.stateNode);else t.stateNode=ux(s,i,t.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?fx(s,t.type,t.stateNode):ux(s,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Mp(t,t.memoizedProps,n.memoizedProps)}break;case 27:ti(e,t),ei(t),i&512&&(cn||n===null||hs(n,n.return)),n!==null&&i&4&&Mp(t,t.memoizedProps,n.memoizedProps);break;case 5:if(ti(e,t),ei(t),i&512&&(cn||n===null||hs(n,n.return)),t.flags&32){s=t.stateNode;try{Io(s,"")}catch(v){Ce(t,t.return,v)}}i&4&&t.stateNode!=null&&(s=t.memoizedProps,Mp(t,s,n!==null?n.memoizedProps:s)),i&1024&&(Tp=!0);break;case 6:if(ti(e,t),ei(t),i&4){if(t.stateNode===null)throw Error(tt(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(v){Ce(t,t.return,v)}}break;case 3:if(hh=null,s=Yi,Yi=Bh(e.containerInfo),ti(e,t),Yi=s,ei(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Vo(e.containerInfo)}catch(v){Ce(t,t.return,v)}Tp&&(Tp=!1,db(t));break;case 4:i=Yi,Yi=Bh(t.stateNode.containerInfo),ti(e,t),ei(t),Yi=i;break;case 12:ti(e,t),ei(t);break;case 31:ti(e,t),ei(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Zu(t,i)));break;case 13:ti(e,t),ei(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(ef=pi()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Zu(t,i)));break;case 22:s=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Os,f=cn;if(Os=c||s,cn=f||l,ti(e,t),cn=f,Os=c,ei(t),i&8192)t:for(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,s&&(n===null||l||Os||cn||fr(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,u=d!==void 0&&d!==null&&d.hasOwnProperty("display")?d.display:null;o.style.display=u==null||typeof u==="boolean"?"":(""+u).trim()}}catch(v){Ce(l,l.return,v)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(v){Ce(l,l.return,v)}}}else if(e.tag===18){if(n===null){l=e;try{var p=l.stateNode;s?ax(p,!0):ax(l.stateNode,!1)}catch(v){Ce(l,l.return,v)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Zu(t,n))));break;case 19:ti(e,t),ei(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Zu(t,i)));break;case 30:break;case 21:break;default:ti(e,t),ei(t)}}function ei(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(ab(i)){n=i;break}i=i.return}if(n==null)throw Error(tt(160));switch(n.tag){case 27:var s=n.stateNode,a=Ep(t);Nh(t,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Io(r,""),n.flags&=-33);var o=Ep(t);Nh(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Ep(t);fm(t,c,l);break;default:throw Error(tt(161))}}catch(f){Ce(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function db(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;db(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ds(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ob(t,e.alternate,e),e=e.sibling}function fr(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Pa(4,e,e.return),fr(e);break;case 1:hs(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&ib(e,e.return,n),fr(e);break;case 27:uc(e.stateNode);case 26:case 5:hs(e,e.return),fr(e);break;case 22:e.memoizedState===null&&fr(e);break;case 30:fr(e);break;default:fr(e)}t=t.sibling}}function Ls(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var i=e.alternate,s=t,a=e,r=a.flags;switch(a.tag){case 0:case 11:case 15:Ls(s,a,n),Uc(4,a);break;case 1:if(Ls(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount==="function")try{s.componentDidMount()}catch(c){Ce(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)dS(l[s],o)}catch(c){Ce(i,i.return,c)}}n&&r&64&&nb(a),rc(a,a.return);break;case 27:rb(a);case 26:case 5:Ls(s,a,n),n&&i===null&&r&4&&sb(a),rc(a,a.return);break;case 12:Ls(s,a,n);break;case 31:Ls(s,a,n),n&&r&4&&ub(s,a);break;case 13:Ls(s,a,n),n&&r&4&&hb(s,a);break;case 22:a.memoizedState===null&&Ls(s,a,n),rc(a,a.return);break;case 30:break;default:Ls(s,a,n)}e=e.sibling}}function fg(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Dc(n))}function dg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Dc(t))}function qi(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)pb(t,e,n,i),e=e.sibling}function pb(t,e,n,i){var s=e.flags;switch(e.tag){case 0:case 11:case 15:qi(t,e,n,i),s&2048&&Uc(9,e);break;case 1:qi(t,e,n,i);break;case 3:qi(t,e,n,i),s&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Dc(t)));break;case 12:if(s&2048){qi(t,e,n,i),t=e.stateNode;try{var a=e.memoizedProps,r=a.id,o=a.onPostCommit;typeof o==="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Ce(e,e.return,l)}}else qi(t,e,n,i);break;case 31:qi(t,e,n,i);break;case 13:qi(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,r=e.alternate,e.memoizedState!==null?a._visibility&2?qi(t,e,n,i):oc(t,e):a._visibility&2?qi(t,e,n,i):(a._visibility|=2,uo(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),s&2048&&fg(r,e);break;case 24:qi(t,e,n,i),s&2048&&dg(e.alternate,e);break;default:qi(t,e,n,i)}}function uo(t,e,n,i,s){s=s&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var a=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:uo(a,r,o,l,s),Uc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?uo(a,r,o,l,s):oc(a,r):(f._visibility|=2,uo(a,r,o,l,s)),s&&c&2048&&fg(r.alternate,r);break;case 24:uo(a,r,o,l,s),s&&c&2048&&dg(r.alternate,r);break;default:uo(a,r,o,l,s)}e=e.sibling}}function oc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,s=i.flags;switch(i.tag){case 22:oc(n,i),s&2048&&fg(i.alternate,i);break;case 24:oc(n,i),s&2048&&dg(i.alternate,i);break;default:oc(n,i)}e=e.sibling}}var Ql=8192;function co(t,e,n){if(t.subtreeFlags&Ql)for(t=t.child;t!==null;)mb(t,e,n),t=t.sibling}function mb(t,e,n){switch(t.tag){case 26:co(t,e,n),t.flags&Ql&&t.memoizedState!==null&&pR(n,Yi,t.memoizedState,t.memoizedProps);break;case 5:co(t,e,n);break;case 3:case 4:var i=Yi;Yi=Bh(t.stateNode.containerInfo),co(t,e,n),Yi=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=Ql,Ql=16777216,co(t,e,n),Ql=i):co(t,e,n));break;default:co(t,e,n)}}function gb(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Gl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];En=i,vb(i,t)}gb(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)yb(t),t=t.sibling}function yb(t){switch(t.tag){case 0:case 11:case 15:Gl(t),t.flags&2048&&Pa(9,t,t.return);break;case 3:Gl(t);break;case 12:Gl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ch(t)):Gl(t);break;default:Gl(t)}}function ch(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];En=i,vb(i,t)}gb(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Pa(8,e,e.return),ch(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,ch(e));break;default:ch(e)}t=t.sibling}}function vb(t,e){for(;En!==null;){var n=En;switch(n.tag){case 0:case 11:case 15:Pa(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Dc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,En=i;else t:for(n=t;En!==null;){i=En;var s=i.sibling,a=i.return;if(lb(i),i===n){En=null;break t}if(s!==null){s.return=a,En=s;break t}En=a}}}var DA={getCacheForType:function(t){var e=Un(un),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Un(un).controller.signal}},LA=typeof WeakMap==="function"?WeakMap:Map,Se=0,Oe=null,se=null,oe=0,Re=0,ui=null,Ea=!1,Yo=!1,pg=!1,Xs=0,Ke=0,Fa=0,_r=0,mg=0,di=0,zo=0,lc=null,ii=null,dm=!1,ef=0,_b=0,Dh=1/0,Lh=null,Ca=null,vn=0,Na=null,Ho=null,Hs=0,pm=0,mm=null,xb=null,cc=0,gm=null;function Oi(){return(Se&2)!==0&&oe!==0?oe&-oe:Ht.T!==null?yg():Lx()}function Sb(){if(di===0)if((oe&536870912)===0||he){var t=Hu;Hu<<=1,(Hu&3932160)===0&&(Hu=262144),di=t}else di=536870912;return t=vi.current,t!==null&&(t.flags|=32),di}function si(t,e,n){if(t===Oe&&(Re===2||Re===9)||t.cancelPendingCommit!==null)Go(t,0),Ta(t,oe,di,!1);if(Wh(t,n),(Se&2)===0||t!==Oe)t===Oe&&((Se&2)===0&&(_r|=n),Ke===4&&Ta(t,oe,di,!1)),qs(t)}function bb(t,e,n){if((Se&6)!==0)throw Error(tt(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Ac(t,e),s=i?IA(t,e):wp(t,e,!0),a=i;do{if(s===0){Yo&&!i&&Ta(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!UA(n)){s=wp(t,e,!1),a=!1;continue}if(s===2){if(a=e,t.errorRecoveryDisabledLanes&a)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;s=lc;var l=o.current.memoizedState.isDehydrated;if(l&&(Go(o,r).flags|=256),r=wp(o,r,!1),r!==2){if(pg&&!l){o.errorRecoveryDisabledLanes|=a,_r|=a,s=4;break t}a=ii,ii=s,a!==null&&(ii===null?ii=a:ii.push.apply(ii,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Go(t,0),Ta(t,e,0,!0);break}t:{switch(i=t,a=s,a){case 0:case 1:throw Error(tt(345));case 4:if((e&4194048)!==e)break;case 6:Ta(i,e,di,!Ea);break t;case 2:ii=null;break;case 3:case 5:break;default:throw Error(tt(329))}if((e&62914560)===e&&(s=ef+300-pi(),10<s)){if(Ta(i,e,di,!Ea),Vh(i,0,!0)!==0)break t;Hs=e,i.timeoutHandle=Vb(q_.bind(null,i,n,ii,Lh,dm,e,di,_r,zo,Ea,a,"Throttled",-0,0),s);break t}q_(i,n,ii,Lh,dm,e,di,_r,zo,Ea,a,null,-0,0)}}break}while(1);qs(t)}function q_(t,e,n,i,s,a,r,o,l,c,f,d,u,p){if(t.timeoutHandle=-1,d=e.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ps},mb(e,a,d);var v=(a&62914560)===a?ef-pi():(a&4194048)===a?_b-pi():0;if(v=mR(d,v),v!==null){Hs=a,t.cancelPendingCommit=v(Z_.bind(null,t,e,a,n,i,s,r,o,l,f,d,null,u,p)),Ta(t,a,r,!c);return}}Z_(t,e,a,n,i,s,r,o,l)}function UA(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!yi(a(),s))return!1}catch(r){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ta(t,e,n,i){e&=~mg,e&=~_r,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var s=e;0<s;){var a=31-gi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Rx(t,n,e)}function nf(){return(Se&6)===0?(Oc(0,!1),!1):!0}function gg(){if(se!==null){if(Re===0)var t=se.return;else t=se,Fs=Cr=null,eg(t),No=null,yc=0,t=se;for(;t!==null;)eb(t.alternate,t),t=t.return;se=null}}function Go(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,KA(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Hs=0,gg(),Oe=t,se=n=Bs(t.current,null),oe=e,Re=0,ui=null,Ea=!1,Yo=Ac(t,e),pg=!1,zo=di=mg=_r=Fa=Ke=0,ii=lc=null,dm=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var s=31-gi(i),a=1<<s;e|=t[s],i&=~a}return Xs=e,Zh(),n}function Mb(t,e){Zt=null,Ht.H=_c,e===qo||e===Jh?(e=E_(),Re=3):e===Zm?(e=E_(),Re=4):Re=e===ug?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,ui=e,se===null&&(Ke=1,Rh(t,Di(e,t.current)))}function Eb(){var t=vi.current;return t===null?!0:(oe&4194048)===oe?Ui===null?!0:!1:(oe&62914560)===oe||(oe&536870912)!==0?t===Ui:!1}function Tb(){var t=Ht.H;return Ht.H=_c,t===null?_c:t}function wb(){var t=Ht.A;return Ht.A=DA,t}function Uh(){Ke=4,Ea||(oe&4194048)!==oe&&vi.current!==null||(Yo=!0),(Fa&134217727)===0&&(_r&134217727)===0||Oe===null||Ta(Oe,oe,di,!1)}function wp(t,e,n){var i=Se;Se|=2;var s=Tb(),a=wb();if(Oe!==t||oe!==e)Lh=null,Go(t,e);e=!1;var r=Ke;t:do try{if(Re!==0&&se!==null){var o=se,l=ui;switch(Re){case 8:gg(),r=6;break t;case 3:case 2:case 9:case 6:vi.current===null&&(e=!0);var c=Re;if(Re=0,ui=null,To(t,o,l,c),n&&Yo){r=0;break t}break;default:c=Re,Re=0,ui=null,To(t,o,l,c)}}OA(),r=Ke;break}catch(f){Mb(t,f)}while(1);return e&&t.shellSuspendCounter++,Fs=Cr=null,Se=i,Ht.H=s,Ht.A=a,se===null&&(Oe=null,oe=0,Zh()),r}function OA(){for(;se!==null;)Ab(se)}function IA(t,e){var n=Se;Se|=2;var i=Tb(),s=wb();Oe!==t||oe!==e?(Lh=null,Dh=pi()+500,Go(t,e)):Yo=Ac(t,e);t:do try{if(Re!==0&&se!==null){e=se;var a=ui;e:switch(Re){case 1:Re=0,ui=null,To(t,e,a,1);break;case 2:case 9:if(M_(a)){Re=0,ui=null,Y_(e);break}e=function(){Re!==2&&Re!==9||Oe!==t||(Re=7),qs(t)},a.then(e,e);break t;case 3:Re=7;break t;case 4:Re=5;break t;case 7:M_(a)?(Re=0,ui=null,Y_(e)):(Re=0,ui=null,To(t,e,a,7));break;case 5:var r=null;switch(se.tag){case 26:r=se.memoizedState;case 5:case 27:var o=se;if(r?Zb(r):o.stateNode.complete){Re=0,ui=null;var l=o.sibling;if(l!==null)se=l;else{var c=o.return;c!==null?(se=c,sf(c)):se=null}break e}}Re=0,ui=null,To(t,e,a,5);break;case 6:Re=0,ui=null,To(t,e,a,6);break;case 8:gg(),Ke=6;break t;default:throw Error(tt(462))}}PA();break}catch(f){Mb(t,f)}while(1);if(Fs=Cr=null,Ht.H=i,Ht.A=s,Se=n,se!==null)return 0;return Oe=null,oe=0,Zh(),Ke}function PA(){for(;se!==null&&!nw();)Ab(se)}function Ab(t){var e=tb(t.alternate,t,Xs);t.memoizedProps=t.pendingProps,e===null?sf(t):se=e}function Y_(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=H_(n,e,e.pendingProps,e.type,void 0,oe);break;case 11:e=H_(n,e,e.pendingProps,e.type.render,e.ref,oe);break;case 5:eg(e);default:eb(n,e),e=se=sS(e,Xs),e=tb(n,e,Xs)}t.memoizedProps=t.pendingProps,e===null?sf(t):se=e}function To(t,e,n,i){Fs=Cr=null,eg(e),No=null,yc=0;var s=e.return;try{if(EA(t,s,e,n,oe)){Ke=1,Rh(t,Di(n,t.current)),se=null;return}}catch(a){if(s!==null)throw se=s,a;Ke=1,Rh(t,Di(n,t.current)),se=null;return}if(e.flags&32768){if(he||i===1)t=!0;else if(Yo||(oe&536870912)!==0)t=!1;else if(Ea=t=!0,i===2||i===9||i===3||i===6)i=vi.current,i!==null&&i.tag===13&&(i.flags|=16384);Rb(e,t)}else sf(e)}function sf(t){var e=t;do{if((e.flags&32768)!==0){Rb(e,Ea);return}t=e.return;var n=AA(e.alternate,e,Xs);if(n!==null){se=n;return}if(e=e.sibling,e!==null){se=e;return}se=e=t}while(e!==null);Ke===0&&(Ke=5)}function Rb(t,e){do{var n=RA(t.alternate,t);if(n!==null){n.flags&=32767,se=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){se=t;return}se=t=n}while(t!==null);Ke=6,se=null}function Z_(t,e,n,i,s,a,r,o,l){t.cancelPendingCommit=null;do af();while(vn!==0);if((Se&6)!==0)throw Error(tt(327));if(e!==null){if(e===t.current)throw Error(tt(177));if(a=e.lanes|e.childLanes,a|=Gm,fw(t,n,a,r,o,l),t===Oe&&(se=Oe=null,oe=0),Ho=e,Na=t,Hs=n,pm=a,mm=s,xb=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,HA(yh,function(){return Ub(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=Ht.T,Ht.T=null,s=be.p,be.p=2,r=Se,Se|=4;try{CA(t,e,n)}finally{Se=r,be.p=s,Ht.T=i}}vn=1,Cb(),Nb(),Db()}}function Cb(){if(vn===1){vn=0;var t=Na,e=Ho,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Ht.T,Ht.T=null;var i=be.p;be.p=2;var s=Se;Se|=4;try{fb(e,t);var a=bm,r=Jx(t.containerInfo),{focusedElem:o,selectionRange:l}=a;if(r!==o&&o&&o.ownerDocument&&Qx(o.ownerDocument.documentElement,o)){if(l!==null&&Hm(o)){var{start:c,end:f}=l;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var d=o.ownerDocument||document,u=d&&d.defaultView||window;if(u.getSelection){var p=u.getSelection(),v=o.textContent.length,S=Math.min(l.start,v),g=l.end===void 0?S:Math.min(l.end,v);!p.extend&&S>g&&(r=g,g=S,S=r);var h=g_(o,S),m=g_(o,g);if(h&&m&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var _=d.createRange();_.setStart(h.node,h.offset),p.removeAllRanges(),S>g?(p.addRange(_),p.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),p.addRange(_))}}}}d=[];for(p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Gh=!!Sm,bm=Sm=null}finally{Se=s,be.p=i,Ht.T=n}}t.current=e,vn=2}}function Nb(){if(vn===2){vn=0;var t=Na,e=Ho,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Ht.T,Ht.T=null;var i=be.p;be.p=2;var s=Se;Se|=4;try{ob(t,e.alternate,e)}finally{Se=s,be.p=i,Ht.T=n}}vn=3}}function Db(){if(vn===4||vn===3){vn=0,iw();var t=Na,e=Ho,n=Hs,i=xb;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?vn=5:(vn=0,Ho=Na=null,Lb(t,t.pendingLanes));var s=t.pendingLanes;if(s===0&&(Ca=null),Um(n),e=e.stateNode,mi&&typeof mi.onCommitFiberRoot==="function")try{mi.onCommitFiberRoot(wc,e,void 0,(e.current.flags&128)===128)}catch(l){}if(i!==null){e=Ht.T,s=be.p,be.p=2,Ht.T=null;try{for(var a=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Ht.T=e,be.p=s}}(Hs&3)!==0&&af(),qs(t),s=t.pendingLanes,(n&261930)!==0&&(s&42)!==0?t===gm?cc++:(cc=0,gm=t):cc=0,Oc(0,!1)}}function Lb(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Dc(e)))}function af(){return Cb(),Nb(),Db(),Ub()}function Ub(){if(vn!==5)return!1;var t=Na,e=pm;pm=0;var n=Um(Hs),i=Ht.T,s=be.p;try{be.p=32>n?32:n,Ht.T=null,n=mm,mm=null;var a=Na,r=Hs;if(vn=0,Ho=Na=null,Hs=0,(Se&6)!==0)throw Error(tt(331));var o=Se;if(Se|=4,yb(a.current),pb(a,a.current,r,n),Se=o,Oc(0,!1),mi&&typeof mi.onPostCommitFiberRoot==="function")try{mi.onPostCommitFiberRoot(wc,a)}catch(l){}return!0}finally{be.p=s,Ht.T=i,Lb(t,e)}}function Q_(t,e,n){e=Di(n,e),e=cm(t.stateNode,e,2),t=vr(t,e,2),t!==null&&(Wh(t,2),qs(t))}function Ce(t,e,n){if(t.tag===3)Q_(t,t,n);else for(;e!==null;){if(e.tag===3){Q_(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof i.componentDidCatch==="function"&&(Ca===null||!Ca.has(i))){t=Di(n,t),n=ZS(2),i=vr(e,n,2),i!==null&&(QS(n,i,e,t),Wh(i,2),qs(i));break}}e=e.return}}function Ap(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new LA;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(pg=!0,s.add(n),t=FA.bind(null,t,e,n),e.then(t,t))}function FA(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Oe===t&&(oe&n)===n&&(Ke===4||Ke===3&&(oe&62914560)===oe&&300>pi()-ef?(Se&2)===0&&Go(t,0):mg|=n,zo===oe&&(zo=0)),qs(t)}function Ob(t,e){e===0&&(e=Ax()),t=Rr(t,e),t!==null&&(Wh(t,e),qs(t))}function BA(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Ob(t,n)}function zA(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:i,memoizedState:s}=t;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(tt(314))}i!==null&&i.delete(e),Ob(t,n)}function HA(t,e){return Lm(t,e)}var Oh=null,ho=null,ym=!1,Ih=!1,Rp=!1,wa=0;function qs(t){t!==ho&&t.next===null&&(ho===null?Oh=ho=t:ho=ho.next=t),Ih=!0,ym||(ym=!0,kA())}function Oc(t,e){if(!Rp&&Ih){Rp=!0;do{var n=!1;for(var i=Oh;i!==null;){if(!e)if(t!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-gi(42|t)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,J_(i,a))}else a=oe,a=Vh(i,i===Oe?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Ac(i,a)||(n=!0,J_(i,a));i=i.next}}while(n);Rp=!1}}function GA(){Ib()}function Ib(){Ih=ym=!1;var t=0;wa!==0&&JA()&&(t=wa);for(var e=pi(),n=null,i=Oh;i!==null;){var s=i.next,a=Pb(i,e);if(a===0)i.next=null,n===null?Oh=s:n.next=s,s===null&&(ho=n);else if(n=i,t!==0||(a&3)!==0)Ih=!0;i=s}vn!==0&&vn!==5||Oc(t,!1),wa!==0&&(wa=0)}function Pb(t,e){for(var{suspendedLanes:n,pingedLanes:i,expirationTimes:s}=t,a=t.pendingLanes&-62914561;0<a;){var r=31-gi(a),o=1<<r,l=s[r];if(l===-1){if((o&n)===0||(o&i)!==0)s[r]=hw(o,e)}else l<=e&&(t.expiredLanes|=o);a&=~o}if(e=Oe,n=oe,n=Vh(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(Re===2||Re===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&sp(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Ac(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&sp(i),Um(n)){case 2:case 8:n=Tx;break;case 32:n=yh;break;case 268435456:n=wx;break;default:n=yh}return i=Fb.bind(null,t),n=Lm(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&sp(i),t.callbackPriority=2,t.callbackNode=null,2}function Fb(t,e){if(vn!==0&&vn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(af()&&t.callbackNode!==n)return null;var i=oe;if(i=Vh(t,t===Oe?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0)return null;return bb(t,i,e),Pb(t,pi()),t.callbackNode!=null&&t.callbackNode===n?Fb.bind(null,t):null}function J_(t,e){if(af())return null;bb(t,e,!0)}function kA(){jA(function(){(Se&6)!==0?Lm(Ex,GA):Ib()})}function yg(){if(wa===0){var t=Po;t===0&&(t=zu,zu<<=1,(zu&261888)===0&&(zu=256)),wa=t}return wa}function K_(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:$u(""+t)}function j_(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function VA(t,e,n,i,s){if(e==="submit"&&n&&n.stateNode===s){var a=K_((s[ai]||null).action),r=i.submitter;r&&(e=(e=r[ai]||null)?K_(e.formAction):r.getAttribute("formAction"),e!==null&&(a=e,r=null));var o=new Xh("action","action",null,i,s);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(wa!==0){var l=r?j_(s,r):new FormData(s);om(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a==="function"&&(o.preventDefault(),l=r?j_(s,r):new FormData(s),om(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Jl=0;Jl<Qp.length;Jl++)Kl=Qp[Jl],vm=Kl.toLowerCase(),_m=Kl[0].toUpperCase()+Kl.slice(1),Zi(vm,"on"+_m);var Kl,vm,_m,Jl;Zi(jx,"onAnimationEnd");Zi($x,"onAnimationIteration");Zi(tS,"onAnimationStart");Zi("dblclick","onDoubleClick");Zi("focusin","onFocus");Zi("focusout","onBlur");Zi(sA,"onTransitionRun");Zi(aA,"onTransitionStart");Zi(rA,"onTransitionCancel");Zi(eS,"onTransitionEnd");Oo("onMouseEnter",["mouseout","mouseover"]);Oo("onMouseLeave",["mouseout","mouseover"]);Oo("onPointerEnter",["pointerout","pointerover"]);Oo("onPointerLeave",["pointerout","pointerover"]);Tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xc));function Bb(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;t:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){_h(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){_h(f)}s.currentTarget=null,a=l}}}}function ie(t,e){var n=e[Gp];n===void 0&&(n=e[Gp]=new Set);var i=t+"__bubble";n.has(i)||(Hb(e,t,2,!1),n.add(i))}function Cp(t,e,n){var i=0;e&&(i|=4),Hb(n,t,i,e)}var Qu="_reactListening"+Math.random().toString(36).slice(2);function zb(t){if(!t[Qu]){t[Qu]=!0,Ux.forEach(function(n){n!=="selectionchange"&&(WA.has(n)||Cp(n,!1,t),Cp(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Qu]||(e[Qu]=!0,Cp("selectionchange",!1,e))}}function Hb(t,e,n,i){switch(Kb(e)){case 2:var s=xR;break;case 8:s=SR;break;default:s=Sg}n=s.bind(null,e,n,t),s=void 0,!qp||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Np(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=go(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Gx(function(){var c=a,f=Pm(n),d=[];t:{var u=nS.get(t);if(u!==void 0){var p=Xh,v=t;switch(t){case"keypress":if(eh(n)===0)break t;case"keydown":case"keyup":p=Pw;break;case"focusin":v="focus",p=cp;break;case"focusout":v="blur",p=cp;break;case"beforeblur":case"afterblur":p=cp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=o_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Ew;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=zw;break;case jx:case $x:case tS:p=Aw;break;case eS:p=Gw;break;case"scroll":case"scrollend":p=bw;break;case"wheel":p=Vw;break;case"copy":case"cut":case"paste":p=Cw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=c_;break;case"toggle":case"beforetoggle":p=Xw}var S=(e&4)!==0,g=!S&&(t==="scroll"||t==="scrollend"),h=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,_;m!==null;){var x=m;if(_=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||_===null||h===null||(x=fc(m,h),x!=null&&S.push(Sc(m,x,_))),g)break;m=m.return}0<S.length&&(u=new p(u,v,null,n,f),d.push({event:u,listeners:S}))}}if((e&7)===0){t:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==Xp&&(v=n.relatedTarget||n.fromElement)&&(go(v)||v[Rc]))break t;if(p||u){if(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,p){if(v=n.relatedTarget||n.toElement,p=c,v=v?go(v):null,v!==null&&(g=Tc(v),S=v.tag,v!==g||S!==5&&S!==27&&S!==6))v=null}else p=null,v=c;if(p!==v){if(S=o_,x="onMouseLeave",h="onMouseEnter",m="mouse",t==="pointerout"||t==="pointerover")S=c_,x="onPointerLeave",h="onPointerEnter",m="pointer";if(g=p==null?u:Xl(p),_=v==null?u:Xl(v),u=new S(x,m+"leave",p,n,f),u.target=g,u.relatedTarget=_,x=null,go(f)===c&&(S=new S(h,m+"enter",v,n,f),S.target=_,S.relatedTarget=g,x=S),g=x,p&&v)e:{S=XA,h=p,m=v,_=0;for(x=h;x;x=S(x))_++;x=0;for(var T=m;T;T=S(T))x++;for(;0<_-x;)h=S(h),_--;for(;0<x-_;)m=S(m),x--;for(;_--;){if(h===m||m!==null&&h===m.alternate){S=h;break e}h=S(h),m=S(m)}S=null}else S=null;p!==null&&$_(d,u,p,S,!1),v!==null&&g!==null&&$_(d,g,v,S,!0)}}}t:{if(u=c?Xl(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=d_;else if(f_(u))if(Yx)A=eA;else{A=$w;var y=jw}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Im(c.elementType)&&(A=d_):A=tA;if(A&&(A=A(t,c))){qx(d,A,n,f);break t}y&&y(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&Wp(u,"number",u.value)}switch(y=c?Xl(c):window,t){case"focusin":if(f_(y)||y.contentEditable==="true")_o=y,Yp=c,tc=null;break;case"focusout":tc=Yp=_o=null;break;case"mousedown":Zp=!0;break;case"contextmenu":case"mouseup":case"dragend":Zp=!1,y_(d,n,f);break;case"selectionchange":if(iA)break;case"keydown":case"keyup":y_(d,n,f)}var M;if(zm)t:{switch(t){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else vo?Wx(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");if(R&&(Vx&&n.locale!=="ko"&&(vo||R!=="onCompositionStart"?R==="onCompositionEnd"&&vo&&(M=kx()):(Ma=f,Fm=("value"in Ma)?Ma.value:Ma.textContent,vo=!0)),y=Ph(c,R),0<y.length&&(R=new l_(R,t,null,n,f),d.push({event:R,listeners:y}),M?R.data=M:(M=Xx(n),M!==null&&(R.data=M)))),M=Yw?Zw(t,n):Qw(t,n))R=Ph(c,"onBeforeInput"),0<R.length&&(y=new l_("onBeforeInput","beforeinput",null,n,f),d.push({event:y,listeners:R}),y.data=M);VA(d,t,c,n,f)}Bb(d,e)})}function Sc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Ph(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=fc(t,n),s!=null&&i.unshift(Sc(t,s,a)),s=fc(t,e),s!=null&&i.push(Sc(t,s,a))),t.tag===3)return i;t=t.return}return[]}function XA(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function $_(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=fc(n,a),c!=null&&r.unshift(Sc(n,c,l))):s||(c=fc(n,a),c!=null&&r.push(Sc(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var qA=/\r\n?/g,YA=/\u0000|\uFFFD/g;function tx(t){return(typeof t==="string"?t:""+t).replace(qA,`
`).replace(YA,"")}function Gb(t,e){return e=tx(e),tx(t)===e?!0:!1}function Le(t,e,n,i,s,a){switch(n){case"children":typeof i==="string"?e==="body"||e==="textarea"&&i===""||Io(t,i):(typeof i==="number"||typeof i==="bigint")&&e!=="body"&&Io(t,""+i);break;case"className":ku(t,"class",i);break;case"tabIndex":ku(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ku(t,n,i);break;case"style":Hx(t,i,a);break;case"data":if(e!=="object"){ku(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i==="function"||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=$u(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a==="function"&&(n==="formAction"?(e!=="input"&&Le(t,e,"name",s.name,s,null),Le(t,e,"formEncType",s.formEncType,s,null),Le(t,e,"formMethod",s.formMethod,s,null),Le(t,e,"formTarget",s.formTarget,s,null)):(Le(t,e,"encType",s.encType,s,null),Le(t,e,"method",s.method,s,null),Le(t,e,"target",s.target,s,null)));if(i==null||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=$u(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Ps);break;case"onScroll":i!=null&&ie("scroll",t);break;case"onScrollEnd":i!=null&&ie("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(tt(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"muted":t.muted=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i==="function"||typeof i==="boolean"||typeof i==="symbol"){t.removeAttribute("xlink:href");break}n=$u(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i==="function"||typeof i==="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":ie("beforetoggle",t),ie("toggle",t),ju(t,"popover",i);break;case"xlinkActuate":Rs(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Rs(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Rs(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Rs(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Rs(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Rs(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Rs(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Rs(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Rs(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ju(t,"is",i);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=xw.get(n)||n,ju(t,n,i)}}function xm(t,e,n,i,s,a){switch(n){case"style":Hx(t,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(tt(60));t.innerHTML=n}}break;case"children":typeof i==="string"?Io(t,i):(typeof i==="number"||typeof i==="bigint")&&Io(t,""+i);break;case"onScroll":i!=null&&ie("scroll",t);break;case"onScrollEnd":i!=null&&ie("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Ps);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ox.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),e=n.slice(2,s?n.length-7:void 0),a=t[ai]||null,a=a!=null?a[n]:null,typeof a==="function"&&t.removeEventListener(e,a,s),typeof i==="function")){typeof a!=="function"&&a!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,s);break t}n in t?t[n]=i:i===!0?t.setAttribute(n,""):ju(t,n,i)}}}function On(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",t),ie("load",t);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,e));default:Le(t,e,a,r,n,null)}}s&&Le(t,e,"srcSet",n.srcSet,n,null),i&&Le(t,e,"src",n.src,n,null);return;case"input":ie("invalid",t);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(tt(137,e));break;default:Le(t,e,i,f,n,null)}}Fx(t,a,o,l,c,r,s,!1);return;case"select":ie("invalid",t),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Le(t,e,s,o,n,null)}e=a,n=r,t.multiple=!!i,e!=null?Ao(t,!!i,e,!1):n!=null&&Ao(t,!!i,n,!0);return;case"textarea":ie("invalid",t),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(tt(91));break;default:Le(t,e,r,o,n,null)}zx(t,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!=="function"&&typeof i!=="symbol";break;default:Le(t,e,l,i,n,null)}return;case"dialog":ie("beforetoggle",t),ie("toggle",t),ie("cancel",t),ie("close",t);break;case"iframe":case"object":ie("load",t);break;case"video":case"audio":for(i=0;i<xc.length;i++)ie(xc[i],t);break;case"image":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"embed":case"source":case"link":ie("error",t),ie("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,e));default:Le(t,e,c,i,n,null)}return;default:if(Im(e)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&xm(t,e,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Le(t,e,o,i,n,null))}function ZA(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Le(t,e,p,null,i,d)}}for(var u in i){var p=i[u];if(d=n[u],i.hasOwnProperty(u)&&(p!=null||d!=null))switch(u){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(tt(137,e));break;default:p!==d&&Le(t,e,u,p,i,d)}}Vp(t,r,o,l,c,f,a,s);return;case"select":p=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Le(t,e,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Le(t,e,s,a,i,l)}e=o,n=r,i=p,u!=null?Ao(t,!!n,u,!1):!!i!==!!n&&(e!=null?Ao(t,!!n,e,!0):Ao(t,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Le(t,e,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(tt(91));break;default:s!==a&&Le(t,e,r,s,i,a)}Bx(t,u,p);return;case"option":for(var v in n)if(u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v))switch(v){case"selected":t.selected=!1;break;default:Le(t,e,v,null,i,u)}for(l in i)if(u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null))switch(l){case"selected":t.selected=u&&typeof u!=="function"&&typeof u!=="symbol";break;default:Le(t,e,l,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&Le(t,e,S,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(tt(137,e));break;default:Le(t,e,c,u,i,p)}return;default:if(Im(e)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&xm(t,e,g,void 0,i,u);for(f in i)u=i[f],p=n[f],!i.hasOwnProperty(f)||u===p||u===void 0&&p===void 0||xm(t,e,f,u,i,p);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&Le(t,e,h,null,i,u);for(d in i)u=i[d],p=n[d],!i.hasOwnProperty(d)||u===p||u==null&&p==null||Le(t,e,d,u,i,p)}function ex(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function QA(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],{transferSize:a,initiatorType:r,duration:o}=s;if(a&&o&&ex(r)){r=0,o=s.responseEnd;for(i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,d=l.initiatorType;f&&ex(d)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(a+r)/(s.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var Sm=null,bm=null;function Fh(t){return t.nodeType===9?t:t.ownerDocument}function nx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kb(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Mm(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dp=null;function JA(){var t=window.event;if(t&&t.type==="popstate"){if(t===Dp)return!1;return Dp=t,!0}return Dp=null,!1}var Vb=typeof setTimeout==="function"?setTimeout:void 0,KA=typeof clearTimeout==="function"?clearTimeout:void 0,ix=typeof Promise==="function"?Promise:void 0,jA=typeof queueMicrotask==="function"?queueMicrotask:typeof ix<"u"?function(t){return ix.resolve(null).then(t).catch($A)}:Vb;function $A(t){setTimeout(function(){throw t})}function za(t){return t==="head"}function sx(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(s),Vo(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")uc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,uc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Cc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&uc(t.ownerDocument.body);n=s}while(n);Vo(e)}function ax(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function Em(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Em(n),Om(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function tR(t,e,n,i){for(;t.nodeType===1;){var s=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!i)if(e==="input"&&t.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;else if(!t[Cc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(a!==s.rel||t.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||t.getAttribute("title")!==(s.title==null?null:s.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(s.src==null?null:s.src)||t.getAttribute("type")!==(s.type==null?null:s.type)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=Ii(t.nextSibling),t===null)break}return null}function eR(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=Ii(t.nextSibling),t===null)return null}return t}function Wb(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=Ii(t.nextSibling),t===null)return null}return t}function Tm(t){return t.data==="$?"||t.data==="$~"}function wm(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function nR(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Ii(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Am=null;function rx(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Ii(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function ox(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Xb(t,e,n){switch(e=Fh(n),t){case"html":if(t=e.documentElement,!t)throw Error(tt(452));return t;case"head":if(t=e.head,!t)throw Error(tt(453));return t;case"body":if(t=e.body,!t)throw Error(tt(454));return t;default:throw Error(tt(451))}}function uc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Om(t)}var Pi=new Map,lx=new Set;function Bh(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ys=be.d;be.d={f:iR,r:sR,D:aR,C:rR,L:oR,m:lR,X:uR,S:cR,M:hR};function iR(){var t=Ys.f(),e=nf();return t||e}function sR(t){var e=Wo(t);e!==null&&e.tag===5&&e.type==="form"?HS(e):Ys.r(t)}var Zo=typeof document>"u"?null:document;function qb(t,e,n){var i=Zo;if(i&&typeof e==="string"&&e){var s=Ni(e);s='link[rel="'+t+'"][href="'+s+'"]',typeof n==="string"&&(s+='[crossorigin="'+n+'"]'),lx.has(s)||(lx.add(s),t={rel:t,crossOrigin:n,href:e},i.querySelector(s)===null&&(e=i.createElement("link"),On(e,"link",t),Tn(e),i.head.appendChild(e)))}}function aR(t){Ys.D(t),qb("dns-prefetch",t,null)}function rR(t,e){Ys.C(t,e),qb("preconnect",t,e)}function oR(t,e,n){Ys.L(t,e,n);var i=Zo;if(i&&t&&e){var s='link[rel="preload"][as="'+Ni(e)+'"]';e==="image"?n&&n.imageSrcSet?(s+='[imagesrcset="'+Ni(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(s+='[imagesizes="'+Ni(n.imageSizes)+'"]')):s+='[href="'+Ni(t)+'"]':s+='[href="'+Ni(t)+'"]';var a=s;switch(e){case"style":a=ko(t);break;case"script":a=Qo(t)}Pi.has(a)||(t=Ge({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Pi.set(a,t),i.querySelector(s)!==null||e==="style"&&i.querySelector(Ic(a))||e==="script"&&i.querySelector(Pc(a))||(e=i.createElement("link"),On(e,"link",t),Tn(e),i.head.appendChild(e)))}}function lR(t,e){Ys.m(t,e);var n=Zo;if(n&&t){var i=e&&typeof e.as==="string"?e.as:"script",s='link[rel="modulepreload"][as="'+Ni(i)+'"][href="'+Ni(t)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Qo(t)}if(!Pi.has(a)&&(t=Ge({rel:"modulepreload",href:t},e),Pi.set(a,t),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Pc(a)))return}i=n.createElement("link"),On(i,"link",t),Tn(i),n.head.appendChild(i)}}}function cR(t,e,n){Ys.S(t,e,n);var i=Zo;if(i&&t){var s=wo(i).hoistableStyles,a=ko(t);e=e||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Ic(a)))o.loading=5;else{t=Ge({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Pi.get(a))&&vg(t,n);var l=r=i.createElement("link");Tn(l),On(l,"link",t),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,uh(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function uR(t,e){Ys.X(t,e);var n=Zo;if(n&&t){var i=wo(n).hoistableScripts,s=Qo(t),a=i.get(s);a||(a=n.querySelector(Pc(s)),a||(t=Ge({src:t,async:!0},e),(e=Pi.get(s))&&_g(t,e),a=n.createElement("script"),Tn(a),On(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function hR(t,e){Ys.M(t,e);var n=Zo;if(n&&t){var i=wo(n).hoistableScripts,s=Qo(t),a=i.get(s);a||(a=n.querySelector(Pc(s)),a||(t=Ge({src:t,async:!0,type:"module"},e),(e=Pi.get(s))&&_g(t,e),a=n.createElement("script"),Tn(a),On(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function cx(t,e,n,i){var s=(s=Aa.current)?Bh(s):null;if(!s)throw Error(tt(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=ko(n.href),n=wo(s).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=ko(n.href);var a=wo(s).hoistableStyles,r=a.get(t);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,r),(a=s.querySelector(Ic(t)))&&!a._p&&(r.instance=a,r.state.loading=5),Pi.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Pi.set(t,n),a||fR(s,t,n,r.state))),e&&i===null)throw Error(tt(528,""));return r}if(e&&i!==null)throw Error(tt(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=Qo(n),n=wo(s).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(tt(444,t))}}function ko(t){return'href="'+Ni(t)+'"'}function Ic(t){return'link[rel="stylesheet"]['+t+"]"}function Yb(t){return Ge({},t,{"data-precedence":t.precedence,precedence:null})}function fR(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),On(e,"link",n),Tn(e),t.head.appendChild(e))}function Qo(t){return'[src="'+Ni(t)+'"]'}function Pc(t){return"script[async]"+t}function ux(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Ni(n.href)+'"]');if(i)return e.instance=i,Tn(i),i;var s=Ge({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Tn(i),On(i,"style",s),uh(i,n.precedence,t),e.instance=i;case"stylesheet":s=ko(n.href);var a=t.querySelector(Ic(s));if(a)return e.state.loading|=4,e.instance=a,Tn(a),a;i=Yb(n),(s=Pi.get(s))&&vg(i,s),a=(t.ownerDocument||t).createElement("link"),Tn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),On(a,"link",i),e.state.loading|=4,uh(a,n.precedence,t),e.instance=a;case"script":if(a=Qo(n.src),s=t.querySelector(Pc(a)))return e.instance=s,Tn(s),s;if(i=n,s=Pi.get(a))i=Ge({},n),_g(i,s);return t=t.ownerDocument||t,s=t.createElement("script"),Tn(s),On(s,"link",i),t.head.appendChild(s),e.instance=s;case"void":return null;default:throw Error(tt(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,uh(i,n.precedence,t));return e.instance}function uh(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function vg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function _g(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var hh=null;function hx(t,e,n){if(hh===null){var i=new Map,s=hh=new Map;s.set(n,i)}else s=hh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(t))return i;i.set(t,null),n=n.getElementsByTagName(t);for(s=0;s<n.length;s++){var a=n[s];if(!(a[Cc]||a[Dn]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function fx(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function dR(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function Zb(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function pR(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!=="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=ko(i.href),a=e.querySelector(Ic(s));if(a){e=a._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=zh.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,Tn(a);return}a=e.ownerDocument||e,i=Yb(i),(s=Pi.get(s))&&vg(i,s),a=a.createElement("link"),Tn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),On(a,"link",i),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=zh.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Lp=0;function mR(t,e){return t.stylesheets&&t.count===0&&fh(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&fh(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},60000+e);0<t.imgBytes&&Lp===0&&(Lp=62500*QA());var s=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&fh(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>Lp?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function zh(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)fh(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Hh=null;function fh(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hh=new Map,e.forEach(gR,t),Hh=null,zh.call(t))}function gR(t,e){if(!(e.state.loading&4)){var n=Hh.get(t);if(n)var i=n.get(null);else{n=new Map,Hh.set(t,n);for(var s=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),i=r}i&&n.set(null,i)}s=e.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=zh.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(s,t.firstChild)),e.state.loading|=4}}var bc={$$typeof:Is,Provider:null,Consumer:null,_currentValue:dr,_currentValue2:dr,_threadCount:0};function yR(t,e,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ap(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ap(0),this.hiddenUpdates=ap(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function vR(t,e,n,i,s,a,r,o,l,c,f,d){return t=new yR(t,e,n,r,l,c,f,d,o),e=1,a===!0&&(e|=24),a=fi(3,null,null,e),t.current=a,a.stateNode=t,e=qm(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:e},Qm(a),t}function _R(t){if(!t)return bo;return t=bo,t}function Qb(t,e,n,i,s,a){s=_R(s),i.context===null?i.context=s:i.pendingContext=s,i=yr(e),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=vr(t,i,e),n!==null&&(si(n,t,e),nc(n,t,e))}function dx(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function xg(t,e){dx(t,e),(t=t.alternate)&&dx(t,e)}function Jb(t){if(t.tag===13||t.tag===31){var e=Rr(t,67108864);e!==null&&si(e,t,67108864),xg(t,67108864)}}function px(t){if(t.tag===13||t.tag===31){var e=Oi();e=Dx(e);var n=Rr(t,e);n!==null&&si(n,t,e),xg(t,e)}}var Gh=!0;function xR(t,e,n,i){var s=Ht.T;Ht.T=null;var a=be.p;try{be.p=2,Sg(t,e,n,i)}finally{be.p=a,Ht.T=s}}function SR(t,e,n,i){var s=Ht.T;Ht.T=null;var a=be.p;try{be.p=8,Sg(t,e,n,i)}finally{be.p=a,Ht.T=s}}function Sg(t,e,n,i){if(Gh){var s=Rm(i);if(s===null)Np(t,e,i,kh,n),mx(t,i);else if(MR(s,t,e,n,i))i.stopPropagation();else if(mx(t,i),e&4&&-1<bR.indexOf(t)){for(;s!==null;){var a=Wo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=cr(a.pendingLanes);if(r!==0){var o=a;o.pendingLanes|=2;for(o.entangledLanes|=2;r;){var l=1<<31-gi(r);o.entanglements[1]|=l,r&=~l}qs(a),(Se&6)===0&&(Dh=pi()+500,Oc(0,!1))}}break;case 31:case 13:o=Rr(a,2),o!==null&&si(o,a,2),nf(),xg(a,2)}if(a=Rm(i),a===null&&Np(t,e,i,kh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Np(t,e,i,null,n)}}function Rm(t){return t=Pm(t),bg(t)}var kh=null;function bg(t){if(kh=null,t=go(t),t!==null){var e=Tc(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=_x(e),t!==null)return t;t=null}else if(n===31){if(t=xx(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return kh=t,null}function Kb(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sw()){case Ex:return 2;case Tx:return 8;case yh:case aw:return 32;case wx:return 268435456;default:return 32}default:return 32}}var Cm=!1,Da=null,La=null,Ua=null,Mc=new Map,Ec=new Map,Sa=[],bR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function mx(t,e){switch(t){case"focusin":case"focusout":Da=null;break;case"dragenter":case"dragleave":La=null;break;case"mouseover":case"mouseout":Ua=null;break;case"pointerover":case"pointerout":Mc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ec.delete(e.pointerId)}}function kl(t,e,n,i,s,a){if(t===null||t.nativeEvent!==a)return t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=Wo(e),e!==null&&Jb(e)),t;return t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t}function MR(t,e,n,i,s){switch(e){case"focusin":return Da=kl(Da,t,e,n,i,s),!0;case"dragenter":return La=kl(La,t,e,n,i,s),!0;case"mouseover":return Ua=kl(Ua,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return Mc.set(a,kl(Mc.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Ec.set(a,kl(Ec.get(a)||null,t,e,n,i,s)),!0}return!1}function jb(t){var e=go(t.target);if(e!==null){var n=Tc(e);if(n!==null){if(e=n.tag,e===13){if(e=_x(n),e!==null){t.blockedOn=e,t_(t.priority,function(){px(n)});return}}else if(e===31){if(e=xx(n),e!==null){t.blockedOn=e,t_(t.priority,function(){px(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function dh(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Rm(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Xp=i,n.target.dispatchEvent(i),Xp=null}else return e=Wo(n),e!==null&&Jb(e),t.blockedOn=n,!1;e.shift()}return!0}function gx(t,e,n){dh(t)&&n.delete(e)}function ER(){Cm=!1,Da!==null&&dh(Da)&&(Da=null),La!==null&&dh(La)&&(La=null),Ua!==null&&dh(Ua)&&(Ua=null),Mc.forEach(gx),Ec.forEach(gx)}function Ju(t,e){t.blockedOn===e&&(t.blockedOn=null,Cm||(Cm=!0,rr(ar,ER)))}var Ku=null;function yx(t){Ku!==t&&(Ku=t,rr(ar,function(){Ku===t&&(Ku=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],s=t[e+2];if(typeof i!=="function")if(bg(i||n)===null)continue;else break;var a=Wo(n);a!==null&&(t.splice(e,3),e-=3,om(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Vo(t){function e(l){return Ju(l,t)}Da!==null&&Ju(Da,t),La!==null&&Ju(La,t),Ua!==null&&Ju(Ua,t),Mc.forEach(e),Ec.forEach(e);for(var n=0;n<Sa.length;n++){var i=Sa[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<Sa.length&&(n=Sa[0],n.blockedOn===null);)jb(n),n.blockedOn===null&&Sa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[ai]||null;if(typeof a==="function")r||yx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[ai]||null)o=r.formAction;else if(bg(s)!==null)continue}else o=r.action;typeof o==="function"?n[i+1]=o:(n.splice(i,3),i-=3),yx(n)}}}function TR(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var i=!1,s=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function Mg(t){this._internalRoot=t}Eg.prototype.render=Mg.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(tt(409));var n=e.current,i=Oi();Qb(n,i,t,e,null,null)};Eg.prototype.unmount=Mg.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Qb(t.current,2,null,t,null,null),nf(),e[Rc]=null}};function Eg(t){this._internalRoot=t}Eg.prototype.unstable_scheduleHydration=function(t){if(t){var e=Lx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Sa.length&&e!==0&&e<Sa[n].priority;n++);Sa.splice(n,0,t),n===0&&jb(t)}};var vx=Nd;if(vx!=="19.2.5")throw Error(tt(527,vx,"19.2.5"));be.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(tt(188));throw t=Object.keys(t).join(","),Error(tt(268,t))}return t=KT(e),t=t!==null?Sx(t):null,t=t===null?null:t.stateNode,t};var wR={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:Ht,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(fo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!fo.isDisabled&&fo.supportsFiber)try{wc=fo.inject(wR),mi=fo}catch(t){}}var fo;var Tg=function(t,e){if(!JT(t))throw Error(tt(299));var n=!1,i="",s=SA,a=bA,r=MA;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=vR(t,1,!1,null,null,n,i,null,s,a,r,TR),t[Rc]=e.current,zb(t),new Mg(e)};$b();var DM="187";var LM=0,Jg=1,UM=2;var qc=1,OM=2,fl=3,dl=0,Vn=1,ys=2,Ir=0,Yc=1,Kg=2,jg=3,$g=4,IM=5;var pl=100,PM=101,FM=102,BM=103,zM=104,HM=200,GM=201,kM=202,VM=203,WM=204,XM=205,qM=206,YM=207,ZM=208,QM=209,JM=210,KM=211,jM=212,$M=213,t1=214,e1=0,n1=1,i1=2,t0=3,s1=4,a1=5,r1=6,o1=7,l1=0,c1=1,u1=2,vs=0,e0=1,n0=2,i0=3,Zc=4,s0=5,a0=6,r0=7;var Qc=301,ml=302,If=303,Pf=304,h1=1000,Ff=1001,f1=1002,Xa=1003,d1=1004;var Jc=1005;var zi=1006,Bf=1007;var qa=1008;var ji=1009,p1=1010,m1=1011,Kc=1012,o0=1013,Ya=1014,ta=1015,_s=1016,l0=1017,c0=1018,Pr=1020,g1=35902,y1=35899,v1=1021,_1=1022,ea=1023,gl=1026,Za=1027,x1=1028,u0=1029,Fr=1030,h0=1031;var f0=1033,zf=33776,Hf=33777,Gf=33778,kf=33779,d0=35840,p0=35841,m0=35842,g0=35843,y0=36196,v0=37492,_0=37496,x0=37488,S0=37489,Vf=37490,b0=37491,M0=37808,E0=37809,T0=37810,w0=37811,A0=37812,R0=37813,C0=37814,N0=37815,D0=37816,L0=37817,U0=37818,O0=37819,I0=37820,P0=37821,F0=36492,B0=36494,z0=36495,H0=36283,G0=36284,Wf=36285,k0=36286;var V0=0,S1=1,Br="",b1="srgb",W0="srgb-linear",X0="linear",Ie="srgb";var M1=512,E1=513,T1=514,q0=515,w1=516,A1=517,Y0=518,Z0=519;var Q0="300 es",J0=2000;function CR(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function NR(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Xc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function R1(){let t=Xc("canvas");return t.style.display="block",t}var tM={},hl=null;function K0(...t){let e="THREE."+t.shift();if(hl)hl("log",e,...t);else console.log(e,...t)}function C1(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function zt(...t){t=C1(t);let e="THREE."+t.shift();if(hl)hl("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Gt(...t){t=C1(t);let e="THREE."+t.shift();if(hl)hl("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Wc(...t){let e=t.join(" ");if(e in tM)return;tM[e]=!0,zt(...t)}function N1(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var D1={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class na{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wg=Math.PI/180,Df=180/Math.PI;function jc(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[t&255]+Gn[t>>8&255]+Gn[t>>16&255]+Gn[t>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[n&63|128]+Gn[n>>8&255]+"-"+Gn[n>>16&255]+Gn[n>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function fe(t,e,n){return Math.max(e,Math.min(n,t))}function DR(t,e){return(t%e+e)%e}function Ag(t,e,n){return(1-n)*t+n*e}function L1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function j0(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function LR(t,e){if(e.constructor===Float32Array)return t;let n=j0(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function UR(t,e){if(e.constructor===Float32Array)return t;let n=j0(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class ce{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ia{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],c=n[i+2],f=n[i+3],d=s[a+0],u=s[a+1],p=s[a+2],v=s[a+3];if(f!==v||o!==d||l!==u||c!==p){let S=o*d+l*u+c*p+f*v;if(S<0)d=-d,u=-u,p=-p,v=-v,S=-S;let g=1-r;if(S<0.9995){let h=Math.acos(S),m=Math.sin(h);g=Math.sin(g*h)/m,r=Math.sin(r*h)/m,o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+v*r}else{o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+v*r;let h=1/Math.sqrt(o*o+l*l+c*c+f*f);o*=h,l*=h,c*=h,f*=h}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],c=n[i+3],f=s[a],d=s[a+1],u=s[a+2],p=s[a+3];return t[e]=r*p+c*f+o*u-l*d,t[e+1]=o*p+c*d+l*f-r*u,t[e+2]=l*p+c*u+r*d-o*f,t[e+3]=c*p-r*f-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),c=r(i/2),f=r(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"YXZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"ZXY":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"ZYX":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"YZX":this._x=d*c*f+l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f-d*u*p;break;case"XZY":this._x=d*c*f-l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f+d*u*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10],d=n+r+f;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(a-i)*u}else if(n>r&&n>f){let u=2*Math.sqrt(1+n-r-f);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(s+l)/u}else if(r>f){let u=2*Math.sqrt(1+r-n-f);this._w=(s-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+f-n-r);this._w=(a-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:c}=e;return this._x=n*c+a*r+i*l-s*o,this._y=i*c+a*o+s*r-n*l,this._z=s*c+a*l+n*o-i*r,this._w=a*c-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eM.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eM.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),c=2*(r*e-s*i),f=2*(s*n-a*e);return this.x=e+o*l+a*f-r*c,this.y=n+o*c+r*l-s*f,this.z=i+o*f+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rg.copy(this).projectOnVector(t),this.sub(Rg)}reflect(t){return this.sub(Rg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Rg=new H,eM=new ia;class Wt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],c=n[4],f=n[7],d=n[2],u=n[5],p=n[8],v=i[0],S=i[3],g=i[6],h=i[1],m=i[4],_=i[7],x=i[2],T=i[5],A=i[8];return s[0]=a*v+r*h+o*x,s[3]=a*S+r*m+o*T,s[6]=a*g+r*_+o*A,s[1]=l*v+c*h+f*x,s[4]=l*S+c*m+f*T,s[7]=l*g+c*_+f*A,s[2]=d*v+u*h+p*x,s[5]=d*S+u*m+p*T,s[8]=d*g+u*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8];return e*a*c-e*r*l-n*s*c+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=c*a-r*l,d=r*o-c*s,u=l*s-a*o,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(i*l-c*n)*v,t[2]=(r*n-i*a)*v,t[3]=d*v,t[4]=(c*e-i*o)*v,t[5]=(i*s-r*e)*v,t[6]=u*v,t[7]=(n*o-l*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return Wc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cg.makeScale(t,e)),this}rotate(t){return Wc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cg.makeRotation(-t)),this}translate(t,e){return Wc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cg.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Cg=new Wt,nM=new Wt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),iM=new Wt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function OR(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=ul(s.r),s.g=ul(s.g),s.b=ul(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:nM,fromXYZ:iM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:nM,fromXYZ:iM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var le=OR();function $s(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ul(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Jo;class $0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Jo===void 0)Jo=Xc("canvas");Jo.width=t.width,Jo.height=t.height;let i=Jo.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Jo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=$s(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor($s(e[n]/255)*255);else e[n]=$s(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var IR=0;class $c{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:IR++}),this.uuid=jc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(Ng(i[a].image));else s.push(Ng(i[a]))}else s=Ng(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Ng(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return $0.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return zt("Texture: Unable to serialize Texture."),{}}var PR=0,Dg=new H;class In extends na{constructor(t=In.DEFAULT_IMAGE,e=In.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=In.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:PR++}),this.uuid=jc(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dg).x}get height(){return this.source.getSize(Dg).y}get depth(){return this.source.getSize(Dg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=300;In.DEFAULT_ANISOTROPY=1;class Ye{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],c=o[4],f=o[8],d=o[1],u=o[5],p=o[9],v=o[2],S=o[6],g=o[10];if(Math.abs(c-d)<0.01&&Math.abs(f-v)<0.01&&Math.abs(p-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(f+v)<0.1&&Math.abs(p+S)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,_=(u+1)/2,x=(g+1)/2,T=(c+d)/4,A=(f+v)/4,y=(p+S)/4;if(m>_&&m>x)if(m<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(m),i=T/n,s=A/n;else if(_>x)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=T/i,s=y/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=A/s,i=y/s;return this.set(n,i,s,e),this}let h=Math.sqrt((S-p)*(S-p)+(f-v)*(f-v)+(d-c)*(d-c));if(Math.abs(h)<0.001)h=1;return this.x=(S-p)/h,this.y=(f-v)/h,this.z=(d-c)/h,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ty extends na{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new In({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new $c(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends ty{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Xf extends In{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ey extends In{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class De{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,c,f,d,u,p,v,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,v,S)}set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,v,S){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=r,g[13]=o,g[2]=l,g[6]=c,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=v,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ko.setFromMatrixColumn(t,0).length(),s=1/Ko.setFromMatrixColumn(t,1).length(),a=1/Ko.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=a*c,u=a*f,p=r*c,v=r*f;e[0]=o*c,e[4]=-o*f,e[8]=l,e[1]=u+p*l,e[5]=d-v*l,e[9]=-r*o,e[2]=v-d*l,e[6]=p+u*l,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,u=o*f,p=l*c,v=l*f;e[0]=d+v*r,e[4]=p*r-u,e[8]=a*l,e[1]=a*f,e[5]=a*c,e[9]=-r,e[2]=u*r-p,e[6]=v+d*r,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,u=o*f,p=l*c,v=l*f;e[0]=d-v*r,e[4]=-a*f,e[8]=p+u*r,e[1]=u+p*r,e[5]=a*c,e[9]=v-d*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,u=a*f,p=r*c,v=r*f;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+v,e[1]=o*f,e[5]=v*l+d,e[9]=u*l-p,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,u=a*l,p=r*o,v=r*l;e[0]=o*c,e[4]=v-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*c,e[9]=-r*c,e[2]=-l*c,e[6]=u*f+p,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*o,u=a*l,p=r*o,v=r*l;e[0]=o*c,e[4]=-f,e[8]=l*c,e[1]=d*f+v,e[5]=a*c,e[9]=u*f-p,e[2]=p*f-u,e[6]=r*c,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(FR,t,BR)}lookAt(t,e,n){let i=this.elements;if(_i.subVectors(t,e),_i.lengthSq()===0)_i.z=1;if(_i.normalize(),Ha.crossVectors(n,_i),Ha.lengthSq()===0){if(Math.abs(n.z)===1)_i.x+=0.0001;else _i.z+=0.0001;_i.normalize(),Ha.crossVectors(n,_i)}return Ha.normalize(),rf.crossVectors(_i,Ha),i[0]=Ha.x,i[4]=rf.x,i[8]=_i.x,i[1]=Ha.y,i[5]=rf.y,i[9]=_i.y,i[2]=Ha.z,i[6]=rf.z,i[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],c=n[1],f=n[5],d=n[9],u=n[13],p=n[2],v=n[6],S=n[10],g=n[14],h=n[3],m=n[7],_=n[11],x=n[15],T=i[0],A=i[4],y=i[8],M=i[12],R=i[1],U=i[5],C=i[9],z=i[13],X=i[2],D=i[6],Q=i[10],J=i[14],B=i[3],ft=i[7],Y=i[11],K=i[15];return s[0]=a*T+r*R+o*X+l*B,s[4]=a*A+r*U+o*D+l*ft,s[8]=a*y+r*C+o*Q+l*Y,s[12]=a*M+r*z+o*J+l*K,s[1]=c*T+f*R+d*X+u*B,s[5]=c*A+f*U+d*D+u*ft,s[9]=c*y+f*C+d*Q+u*Y,s[13]=c*M+f*z+d*J+u*K,s[2]=p*T+v*R+S*X+g*B,s[6]=p*A+v*U+S*D+g*ft,s[10]=p*y+v*C+S*Q+g*Y,s[14]=p*M+v*z+S*J+g*K,s[3]=h*T+m*R+_*X+x*B,s[7]=h*A+m*U+_*D+x*ft,s[11]=h*y+m*C+_*Q+x*Y,s[15]=h*M+m*z+_*J+x*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],c=t[2],f=t[6],d=t[10],u=t[14],p=t[3],v=t[7],S=t[11],g=t[15],h=o*u-l*d,m=r*u-l*f,_=r*d-o*f,x=a*u-l*c,T=a*d-o*c,A=a*f-r*c;return e*(v*h-S*m+g*_)-n*(p*h-S*x+g*T)+i*(p*m-v*x+g*A)-s*(p*_-v*T+S*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],c=t[10];return e*(a*c-r*l)-n*(s*c-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=t[9],d=t[10],u=t[11],p=t[12],v=t[13],S=t[14],g=t[15],h=e*r-n*a,m=e*o-i*a,_=e*l-s*a,x=n*o-i*r,T=n*l-s*r,A=i*l-s*o,y=c*v-f*p,M=c*S-d*p,R=c*g-u*p,U=f*S-d*v,C=f*g-u*v,z=d*g-u*S,X=h*z-m*C+_*U+x*R-T*M+A*y;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/X;return t[0]=(r*z-o*C+l*U)*D,t[1]=(i*C-n*z-s*U)*D,t[2]=(v*A-S*T+g*x)*D,t[3]=(d*T-f*A-u*x)*D,t[4]=(o*R-a*z-l*M)*D,t[5]=(e*z-i*R+s*M)*D,t[6]=(S*_-p*A-g*m)*D,t[7]=(c*A-d*_+u*m)*D,t[8]=(a*C-r*R+l*y)*D,t[9]=(n*R-e*C-s*y)*D,t[10]=(p*T-v*_+g*h)*D,t[11]=(f*_-c*T-u*h)*D,t[12]=(r*M-a*U-o*y)*D,t[13]=(e*U-n*M+i*y)*D,t[14]=(v*m-p*x-S*h)*D,t[15]=(c*x-f*m+d*h)*D,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,c=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,c*r+n,c*o-i*a,0,l*o-i*r,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,c=a+a,f=r+r,d=s*l,u=s*c,p=s*f,v=a*c,S=a*f,g=r*f,h=o*l,m=o*c,_=o*f,{x,y:T,z:A}=n;return i[0]=(1-(v+g))*x,i[1]=(u+_)*x,i[2]=(p-m)*x,i[3]=0,i[4]=(u-_)*T,i[5]=(1-(d+g))*T,i[6]=(S+h)*T,i[7]=0,i[8]=(p+m)*A,i[9]=(S-h)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Ko.set(i[0],i[1],i[2]).length(),r=Ko.set(i[4],i[5],i[6]).length(),o=Ko.set(i[8],i[9],i[10]).length();if(s<0)a=-a;Qi.copy(this);let l=1/a,c=1/r,f=1/o;return Qi.elements[0]*=l,Qi.elements[1]*=l,Qi.elements[2]*=l,Qi.elements[4]*=c,Qi.elements[5]*=c,Qi.elements[6]*=c,Qi.elements[8]*=f,Qi.elements[9]*=f,Qi.elements[10]*=f,e.setFromRotationMatrix(Qi),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,v;if(o)p=s/(a-s),v=a*s/(a-s);else if(r===2000)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(r===2001)p=-a/(a-s),v=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,v;if(o)p=1/(a-s),v=a/(a-s);else if(r===2000)p=-2/(a-s),v=-(a+s)/(a-s);else if(r===2001)p=-1/(a-s),v=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Ko=new H,Qi=new De,FR=new H(0,0,0),BR=new H(1,1,1),Ha=new H,rf=new H,_i=new H,sM=new De,aM=new ia;class gs{constructor(t=0,e=0,n=0,i=gs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],c=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(fe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-fe(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(r,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-f,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(fe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s);else this._x=0,this._y=Math.atan2(r,u);break;case"XZY":if(this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return sM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sM,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return aM.setFromEuler(this),this.setFromQuaternion(aM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gs.DEFAULT_ORDER="XYZ";class qf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var zR=0,rM=new H,jo=new ia,Zs=new De,of=new H,Fc=new H,HR=new H,GR=new ia,oM=new H(1,0,0),lM=new H(0,1,0),cM=new H(0,0,1),uM={type:"added"},kR={type:"removed"},$o={type:"childadded",child:null},Lg={type:"childremoved",child:null};class nn extends na{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:zR++}),this.uuid=jc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();let t=new H,e=new gs,n=new ia,i=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Wt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.multiply(jo),this}rotateOnWorldAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.premultiply(jo),this}rotateX(t){return this.rotateOnAxis(oM,t)}rotateY(t){return this.rotateOnAxis(lM,t)}rotateZ(t){return this.rotateOnAxis(cM,t)}translateOnAxis(t,e){return rM.copy(t).applyQuaternion(this.quaternion),this.position.add(rM.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oM,t)}translateY(t){return this.translateOnAxis(lM,t)}translateZ(t){return this.translateOnAxis(cM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zs.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)of.copy(t);else of.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Fc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Zs.lookAt(Fc,of,this.up);else Zs.lookAt(of,Fc,this.up);if(this.quaternion.setFromRotationMatrix(Zs),i)Zs.extractRotation(i.matrixWorld),jo.setFromRotationMatrix(Zs),this.quaternion.premultiply(jo.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Gt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uM),$o.child=t,this.dispatchEvent($o),$o.child=null;else Gt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(kR),Lg.child=t,this.dispatchEvent(Lg),Lg.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Zs.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Zs.multiply(t.parent.matrixWorld);return t.applyMatrix4(Zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uM),$o.child=t,this.dispatchEvent($o),$o.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,t,HR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,GR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let f=o[l];s(t.shapes,f)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),c=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(f.length>0)n.shapes=f;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function a(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}nn.DEFAULT_UP=new H(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class je extends nn{constructor(){super();this.isGroup=!0,this.type="Group"}}var VR={type:"move"};class tu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let S=e.getJointPose(v,n),g=this._getHandJoint(l,v);if(S!==null)g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius;g.visible=S!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=c.position.distanceTo(f.position),u=0.02,p=0.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(VR)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var U1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},lf={h:0,s:0,l:0};function Ug(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=DR(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ug(a,s,t+0.3333333333333333),this.g=Ug(a,s,t),this.b=Ug(a,s,t-0.3333333333333333)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=U1[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else zt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=ul(t.r),this.g=ul(t.g),this.b=ul(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return le.workingToColorSpace(kn.copy(this),t),Math.round(fe(kn.r*255,0,255))*65536+Math.round(fe(kn.g*255,0,255))*256+Math.round(fe(kn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(kn.copy(this),e);let{r:n,g:i,b:s}=kn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,c=(r+a)/2;if(r===a)o=0,l=0;else{let f=a-r;switch(l=c<=0.5?f/(a+r):f/(2-a-r),a){case n:o=(i-s)/f+(i<s?6:0);break;case i:o=(s-n)/f+2;break;case s:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t="srgb"){le.workingToColorSpace(kn.copy(this),t);let{r:e,g:n,b:i}=kn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ga),this.setHSL(Ga.h+t,Ga.s+e,Ga.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ga),t.getHSL(lf);let n=Ag(Ga.h,lf.h,e),i=Ag(Ga.s,lf.s,e),s=Ag(Ga.l,lf.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var kn=new Qt;Qt.NAMES=U1;class eu{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new eu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yl extends nn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var Ji=new H,Qs=new H,Og=new H,Js=new H,tl=new H,el=new H,hM=new H,Ig=new H,Pg=new H,Fg=new H,Bg=new Ye,zg=new Ye,Hg=new Ye;class Bi{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ji.subVectors(t,e),i.cross(Ji);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ji.subVectors(i,e),Qs.subVectors(n,e),Og.subVectors(t,e);let a=Ji.dot(Ji),r=Ji.dot(Qs),o=Ji.dot(Og),l=Qs.dot(Qs),c=Qs.dot(Og),f=a*l-r*r;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*o-r*c)*d,p=(a*c-r*o)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Js)===null)return!1;return Js.x>=0&&Js.y>=0&&Js.x+Js.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,Js)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Js.x),o.addScaledVector(a,Js.y),o.addScaledVector(r,Js.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return Bg.setScalar(0),zg.setScalar(0),Hg.setScalar(0),Bg.fromBufferAttribute(t,e),zg.fromBufferAttribute(t,n),Hg.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Bg,s.x),a.addScaledVector(zg,s.y),a.addScaledVector(Hg,s.z),a}static isFrontFacing(t,e,n,i){return Ji.subVectors(n,e),Qs.subVectors(t,e),Ji.cross(Qs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Qs.subVectors(this.a,this.b),Ji.cross(Qs).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Bi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;tl.subVectors(i,n),el.subVectors(s,n),Ig.subVectors(t,n);let o=tl.dot(Ig),l=el.dot(Ig);if(o<=0&&l<=0)return e.copy(n);Pg.subVectors(t,i);let c=tl.dot(Pg),f=el.dot(Pg);if(c>=0&&f<=c)return e.copy(i);let d=o*f-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(tl,a);Fg.subVectors(t,s);let u=tl.dot(Fg),p=el.dot(Fg);if(p>=0&&u<=p)return e.copy(s);let v=u*l-o*p;if(v<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(n).addScaledVector(el,r);let S=c*p-u*f;if(S<=0&&f-c>=0&&u-p>=0)return hM.subVectors(s,i),r=(f-c)/(f-c+(u-p)),e.copy(i).addScaledVector(hM,r);let g=1/(S+v+d);return a=v*g,r=d*g,e.copy(n).addScaledVector(tl,a).addScaledVector(el,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class sa{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ki.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,Ki);else Ki.fromBufferAttribute(s,a);Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();cf.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();cf.copy(n.boundingBox)}cf.applyMatrix4(t.matrixWorld),this.union(cf)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bc),uf.subVectors(this.max,Bc),nl.subVectors(t.a,Bc),il.subVectors(t.b,Bc),sl.subVectors(t.c,Bc),ka.subVectors(il,nl),Va.subVectors(sl,il),Nr.subVectors(nl,sl);let e=[0,-ka.z,ka.y,0,-Va.z,Va.y,0,-Nr.z,Nr.y,ka.z,0,-ka.x,Va.z,0,-Va.x,Nr.z,0,-Nr.x,-ka.y,ka.x,0,-Va.y,Va.x,0,-Nr.y,Nr.x,0];if(!Gg(e,nl,il,sl,uf))return!1;if(e=[1,0,0,0,1,0,0,0,1],!Gg(e,nl,il,sl,uf))return!1;return hf.crossVectors(ka,Va),e=[hf.x,hf.y,hf.z],Gg(e,nl,il,sl,uf)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Ki).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ks),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Ks=[new H,new H,new H,new H,new H,new H,new H,new H],Ki=new H,cf=new sa,nl=new H,il=new H,sl=new H,ka=new H,Va=new H,Nr=new H,Bc=new H,uf=new H,hf=new H,Dr=new H;function Gg(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){Dr.fromArray(t,a);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=e.dot(Dr),c=n.dot(Dr),f=i.dot(Dr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var fn=new H,ff=new ce,WR=0;class oi extends na{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WR++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?j0(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ff.fromBufferAttribute(this,e),ff.applyMatrix3(t),this.setXY(e,ff.x,ff.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):LR(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):UR(t,this.array)}}class Yf extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zf extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $e extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var XR=new sa,zc=new H,kg=new H;class aa{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else XR.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zc.subVectors(t,this.center);let e=zc.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(zc,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else kg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zc.copy(t.center).add(kg)),this.expandByPoint(zc.copy(t.center).sub(kg));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var qR=0,Fi=new De,Vg=new nn,al=new H,xi=new sa,Hc=new sa,An=new H;class Pn extends na{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qR++}),this.uuid=jc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((CR(t))?Zf:Yf)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,n){return Fi.makeTranslation(t,e,n),this.applyMatrix4(Fi),this}scale(t,e,n){return Fi.makeScale(t,e,n),this.applyMatrix4(Fi),this}lookAt(t){return Vg.lookAt(t),Vg.updateMatrix(),this.applyMatrix4(Vg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(al).negate(),this.translate(al.x,al.y,al.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new sa;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(xi.setFromBufferAttribute(s),this.morphTargetsRelative)An.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(An);else this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new aa;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(Hc.setFromBufferAttribute(r),this.morphTargetsRelative)An.addVectors(xi.min,Hc.min),xi.expandByPoint(An),An.addVectors(xi.max,Hc.max),xi.expandByPoint(An);else xi.expandByPoint(Hc.min),xi.expandByPoint(Hc.max)}xi.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)An.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(An));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,c=r.count;l<c;l++){if(An.fromBufferAttribute(r,l),o)al.fromBufferAttribute(t,l),An.add(al);i=Math.max(i,n.distanceToSquared(An))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)r[M]=new H,o[M]=new H;let c=new H,f=new H,d=new H,u=new ce,p=new ce,v=new ce,S=new H,g=new H;function h(M,R,U){l[M]=l[R]=l[U]=1,c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,U),u.fromBufferAttribute(s,M),p.fromBufferAttribute(s,R),v.fromBufferAttribute(s,U),f.sub(c),d.sub(c),p.sub(u),v.sub(u);let C=1/(p.x*v.y-v.x*p.y);if(!isFinite(C))return;S.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(C),r[M].add(S),r[R].add(S),r[U].add(S),o[M].add(g),o[R].add(g),o[U].add(g)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let M=0,R=m.length;M<R;++M){let U=m[M],{start:C,count:z}=U;for(let X=C,D=C+z;X<D;X+=3)h(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let _=new H,x=new H,T=new H,A=new H;function y(M){T.fromBufferAttribute(i,M),A.copy(T);let R=r[M];_.copy(R),_.sub(T.multiplyScalar(T.dot(R))).normalize(),x.crossVectors(A,R);let C=x.dot(o[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,C)}for(let M=0,R=n.count;M<R;++M)if(l[M])y(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,a=new H,r=new H,o=new H,l=new H,c=new H,f=new H;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),v=t.getX(d+1),S=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,S),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),r.fromBufferAttribute(n,p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,S),r.add(c),o.add(c),l.add(c),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:c,normalized:f}=r,d=new l.constructor(o.length*c),u=0,p=0;for(let v=0,S=o.length;v<S;v++){if(r.isInterleavedBufferAttribute)u=o[v]*r.data.stride+r.offset;else u=o[v]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new oi(d,c,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Pn,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let c=0,f=l.length;c<f;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],f=s[l];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Wg=new H,YR=new H,ZR=new Wt;class ms{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Wg.subVectors(n,e).cross(YR.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Wg),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ZR.getNormalMatrix(t),i=this.coplanarPoint(Wg).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var QR=0;class xs extends na{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:QR++}),this.uuid=jc(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Qt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new ms().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ce().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var js=new H,Xg=new H,df=new H,pf=new H;class nu{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,js)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=js.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return js.copy(this.origin).addScaledVector(this.direction,e),js.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Xg.copy(t).add(e).multiplyScalar(0.5),df.copy(e).sub(t).normalize(),pf.copy(this.origin).sub(Xg);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(df),r=pf.dot(this.direction),o=-pf.dot(df),l=pf.lengthSq(),c=Math.abs(1-a*a),f,d,u,p;if(c>0)if(f=a*o-r,d=a*r-o,p=s*c,f>=0)if(d>=-p)if(d<=p){let v=1/c;f*=v,d*=v,u=f*(f+a*d+2*r)+d*(a*f+d+2*o)+l}else d=s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else d=-s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else if(d<=-p)f=Math.max(0,-(-a*s+r)),d=f>0?-s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else if(d<=p)f=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else f=Math.max(0,-(a*s+r)),d=f>0?s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else d=a>0?-s:s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,f);if(i)i.copy(Xg).addScaledVector(df,d);return u}intersectSphere(t,e){if(t.radius<0)return null;js.subVectors(t.center,this.origin);let n=js.dot(this.direction),i=js.dot(js)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(f>=0)r=(t.min.z-d.z)*f,o=(t.max.z-d.z)*f;else r=(t.max.z-d.z)*f,o=(t.min.z-d.z)*f;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,js)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:c}=r,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,v=e.y-a.y,S=e.z-a.z,g=n.x-a.x,h=n.y-a.y,m=n.z-a.z,_=Math.abs(o),x=Math.abs(l),T=Math.abs(c),A,y,M,R,U,C,z,X,D,Q,J,B;if(_>=x&&_>=T)if(M=o,C=f,D=p,B=g,o>=0)A=l,y=c,R=d,U=u,z=v,X=S,Q=h,J=m;else A=c,y=l,R=u,U=d,z=S,X=v,Q=m,J=h;else if(x>=T)if(M=l,C=d,D=v,B=h,l>=0)A=c,y=o,R=u,U=f,z=S,X=p,Q=m,J=g;else A=o,y=c,R=f,U=u,z=p,X=S,Q=g,J=m;else if(M=c,C=u,D=S,B=m,c>=0)A=o,y=l,R=f,U=d,z=p,X=v,Q=g,J=h;else A=l,y=o,R=d,U=f,z=v,X=p,Q=h,J=g;if(M===0)return null;let ft=A/M,Y=y/M,K=1/M,ct=R-ft*C,ut=U-Y*C,V=z-ft*D,nt=X-Y*D,yt=Q-ft*B,Ft=J-Y*B,Nt=yt*nt-Ft*V,xt=ct*Ft-ut*yt,ye=V*ut-nt*ct;if(i){if(Nt<0||xt<0||ye<0)return null}else if((Nt<0||xt<0||ye<0)&&(Nt>0||xt>0||ye>0))return null;let Jt=Nt+xt+ye;if(Jt===0)return null;let qt=K*(Nt*C+xt*D+ye*B);if(Jt>0?qt<0:qt>0)return null;return this.at(qt/Jt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $i extends xs{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var fM=new De,Lr=new nu,mf=new aa,dM=new H,gf=new H,yf=new H,vf=new H,qg=new H,_f=new H,pM=new H,xf=new H;class Xt extends nn{constructor(t=new Pn,e=new $i){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let r=this.morphTargetInfluences;if(s&&r){_f.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=r[o],f=s[o];if(c===0)continue;if(qg.fromBufferAttribute(f,t),a)_f.addScaledVector(qg,c);else _f.addScaledVector(qg.sub(e),c)}e.add(_f)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(mf.copy(n.boundingSphere),mf.applyMatrix4(s),Lr.copy(t.ray).recast(t.near),mf.containsPoint(Lr.origin)===!1){if(Lr.intersectSphere(mf,dM)===null)return;if(Lr.origin.distanceToSquared(dM)>(t.far-t.near)**2)return}if(fM.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(fM),n.boundingBox!==null){if(Lr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Lr)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,{groups:d,drawRange:u}=s;if(r!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let S=d[p],g=a[S.materialIndex],h=Math.max(S.start,u.start),m=Math.min(r.count,Math.min(S.start+S.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=r.getX(_),A=r.getX(_+1),y=r.getX(_+2);if(i=Sf(this,g,t,n,l,c,f,T,A,y),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),v=Math.min(r.count,u.start+u.count);for(let S=p,g=v;S<g;S+=3){let h=r.getX(S),m=r.getX(S+1),_=r.getX(S+2);if(i=Sf(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let S=d[p],g=a[S.materialIndex],h=Math.max(S.start,u.start),m=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=_,A=_+1,y=_+2;if(i=Sf(this,g,t,n,l,c,f,T,A,y),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let S=p,g=v;S<g;S+=3){let h=S,m=S+1,_=S+2;if(i=Sf(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}}}function JR(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;xf.copy(o),xf.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(xf);if(c<n.near||c>n.far)return null;return{distance:c,point:xf.clone(),object:t}}function Sf(t,e,n,i,s,a,r,o,l,c){t.getVertexPosition(o,gf),t.getVertexPosition(l,yf),t.getVertexPosition(c,vf);let f=JR(t,e,n,i,gf,yf,vf,pM);if(f){let d=new H;if(Bi.getBarycoord(pM,gf,yf,vf,d),s)f.uv=Bi.getInterpolatedAttribute(s,o,l,c,d,new ce);if(a)f.uv1=Bi.getInterpolatedAttribute(a,o,l,c,d,new ce);if(r){if(f.normal=Bi.getInterpolatedAttribute(r,o,l,c,d,new H),f.normal.dot(i.direction)>0)f.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new H,materialIndex:0};Bi.getNormal(gf,yf,vf,u.normal),f.face=u,f.barycoord=d}return f}class Qf extends In{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,c=1003,f,d){super(null,a,r,o,l,c,i,s,f,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lf extends oi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var rl=new De,mM=new De,bf=[],gM=new sa,KR=new De,Gc=new Xt,kc=new aa;class Jf extends Xt{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Lf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,KR)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new sa;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rl),gM.copy(t.boundingBox).applyMatrix4(rl),this.boundingBox.union(gM)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new aa;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rl),kc.copy(t.boundingSphere).applyMatrix4(rl),this.boundingSphere.union(kc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Gc.geometry=this.geometry,Gc.material=this.material,Gc.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(kc.copy(this.boundingSphere),kc.applyMatrix4(n),t.ray.intersectsSphere(kc)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,rl),mM.multiplyMatrices(n,rl),Gc.matrixWorld=mM,Gc.raycast(t,bf);for(let a=0,r=bf.length;a<r;a++){let o=bf[a];o.instanceId=s,o.object=this,e.push(o)}bf.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Lf(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Qf(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Ur=new aa,jR=new ce(0.5,0.5),Mf=new H;class Or{constructor(t=new ms,e=new ms,n=new ms,i=new ms,s=new ms,a=new ms){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],u=s[7],p=s[8],v=s[9],S=s[10],g=s[11],h=s[12],m=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-a,u-c,g-p,x-h).normalize(),i[1].setComponents(l+a,u+c,g+p,x+h).normalize(),i[2].setComponents(l+r,u+f,g+v,x+m).normalize(),i[3].setComponents(l-r,u-f,g-v,x-m).normalize(),n)i[4].setComponents(o,d,S,_).normalize(),i[5].setComponents(l-o,u-d,g-S,x-_).normalize();else if(i[4].setComponents(l-o,u-d,g-S,x-_).normalize(),e===2000)i[5].setComponents(l+o,u+d,g+S,x+_).normalize();else if(e===2001)i[5].setComponents(o,d,S,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=jR.distanceTo(t.center);return Ur.radius=0.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Mf.x=i.normal.x>0?t.max.x:t.min.x,Mf.y=i.normal.y>0?t.max.y:t.min.y,Mf.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var yM=new De;class Kf{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(yM.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Or;n[i].setFromProjectionMatrix(yM,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Or;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Kf().copy(this)}}class iu extends xs{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Uf=new H,Of=new H,vM=new De,Vc=new nu,Ef=new aa,Yg=new H,_M=new H;class ny extends nn{constructor(t=new Pn,e=new iu){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Uf.fromBufferAttribute(e,i-1),Of.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Uf.distanceTo(Of);t.setAttribute("lineDistance",new $e(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ef.copy(n.boundingSphere),Ef.applyMatrix4(i),Ef.radius+=s,t.ray.intersectsSphere(Ef)===!1)return;vM.copy(i).invert(),Vc.copy(t.ray).applyMatrix4(vM);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=u,S=p-1;v<S;v+=l){let g=c.getX(v),h=c.getX(v+1),m=Tf(this,t,Vc,o,g,h,v);if(m)e.push(m)}if(this.isLineLoop){let v=c.getX(p-1),S=c.getX(u),g=Tf(this,t,Vc,o,v,S,p-1);if(g)e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=u,S=p-1;v<S;v+=l){let g=Tf(this,t,Vc,o,v,v+1,v);if(g)e.push(g)}if(this.isLineLoop){let v=Tf(this,t,Vc,o,p-1,u,p-1);if(v)e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Tf(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(Uf.fromBufferAttribute(o,s),Of.fromBufferAttribute(o,a),n.distanceSqToSegment(Uf,Of,Yg,_M)>i)return;Yg.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(Yg);if(c<e.near||c>e.far)return;return{distance:c,point:_M.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var xM=new H,SM=new H;class jf extends ny{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)xM.fromBufferAttribute(e,i),SM.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xM.distanceTo(SM);t.setAttribute("lineDistance",new $e(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vl extends xs{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var bM=new De,Qg=new nu,wf=new aa,Af=new H;class su extends nn{constructor(t=new Pn,e=new vl){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(wf.copy(n.boundingSphere),wf.applyMatrix4(i),wf.radius+=s,t.ray.intersectsSphere(wf)===!1)return;bM.copy(i).invert(),Qg.copy(t.ray).applyMatrix4(bM);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,v=u;p<v;p++){let S=l.getX(p);Af.fromBufferAttribute(f,S),MM(Af,S,o,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,v=u;p<v;p++)Af.fromBufferAttribute(f,p),MM(Af,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function MM(t,e,n,i,s,a,r){let o=Qg.distanceSqToPoint(t);if(o<n){let l=new H;Qg.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class $f extends In{constructor(t=[],e=301,n,i,s,a,r,o,l,c){super(t,e,n,i,s,a,r,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class td extends In{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qa extends In{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,c=1026,f=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,s,a,r,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $c(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ed extends Qa{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,r,o,l);this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class nd extends In{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sn extends Pn{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],c=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(f,2));function p(v,S,g,h,m,_,x,T,A,y,M){let R=_/A,U=x/y,C=_/2,z=x/2,X=T/2,D=A+1,Q=y+1,J=0,B=0,ft=new H;for(let Y=0;Y<Q;Y++){let K=Y*U-z;for(let ct=0;ct<D;ct++){let ut=ct*R-C;ft[v]=ut*h,ft[S]=K*m,ft[g]=X,l.push(ft.x,ft.y,ft.z),ft[v]=0,ft[S]=0,ft[g]=T>0?1:-1,c.push(ft.x,ft.y,ft.z),f.push(ct/A),f.push(1-Y/y),J+=1}}for(let Y=0;Y<y;Y++)for(let K=0;K<A;K++){let ct=d+K+D*Y,ut=d+K+D*(Y+1),V=d+(K+1)+D*(Y+1),nt=d+(K+1)+D*Y;o.push(ct,ut,nt),o.push(ut,V,nt),B+=6}r.addGroup(u,B,M),u+=B,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class zr extends Pn{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],d=[],u=[],p=0,v=[],S=n/2,g=0;if(h(),a===!1){if(t>0)m(!0);if(e>0)m(!1)}this.setIndex(c),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(u,2));function h(){let _=new H,x=new H,T=0,A=(e-t)/n;for(let y=0;y<=s;y++){let M=[],R=y/s,U=R*(e-t)+t;for(let C=0;C<=i;C++){let z=C/i,X=z*o+r,D=Math.sin(X),Q=Math.cos(X);x.x=U*D,x.y=-R*n+S,x.z=U*Q,f.push(x.x,x.y,x.z),_.set(D,A,Q).normalize(),d.push(_.x,_.y,_.z),u.push(z,1-R),M.push(p++)}v.push(M)}for(let y=0;y<i;y++)for(let M=0;M<s;M++){let R=v[M][y],U=v[M+1][y],C=v[M+1][y+1],z=v[M][y+1];if(t>0||M!==0)c.push(R,U,z),T+=3;if(e>0||M!==s-1)c.push(U,C,z),T+=3}l.addGroup(g,T,0),g+=T}function m(_){let x=p,T=new ce,A=new H,y=0,M=_===!0?t:e,R=_===!0?1:-1;for(let C=1;C<=i;C++)f.push(0,S*R,0),d.push(0,R,0),u.push(0.5,0.5),p++;let U=p;for(let C=0;C<=i;C++){let X=C/i*o+r,D=Math.cos(X),Q=Math.sin(X);A.x=M*Q,A.y=S*R,A.z=M*D,f.push(A.x,A.y,A.z),d.push(0,R,0),T.x=D*0.5+0.5,T.y=Q*0.5*R+0.5,u.push(T.x,T.y),p++}for(let C=0;C<i;C++){let z=x+C,X=U+C;if(_===!0)c.push(X,X+1,z);else c.push(X+1,X,z);y+=3}l.addGroup(g,y,_===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hr extends zr{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,s,a,r);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Hr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class au extends Pn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,c=o+1,f=t/r,d=e/o,u=[],p=[],v=[],S=[];for(let g=0;g<c;g++){let h=g*d-a;for(let m=0;m<l;m++){let _=m*f-s;p.push(_,-h,0),v.push(0,0,1),S.push(m/r),S.push(1-g/o)}}for(let g=0;g<o;g++)for(let h=0;h<r;h++){let m=h+l*g,_=h+l*(g+1),x=h+1+l*(g+1),T=h+1+l*g;u.push(m,_,T),u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gr extends Pn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,c=[],f=new H,d=new H,u=[],p=[],v=[],S=[];for(let g=0;g<=n;g++){let h=[],m=g/n,_=a+m*r,x=t*Math.cos(_),T=Math.sqrt(t*t-x*x),A=0;if(g===0&&a===0)A=0.5/e;else if(g===n&&o===Math.PI)A=-0.5/e;for(let y=0;y<=e;y++){let M=y/e,R=i+M*s;f.x=-T*Math.cos(R),f.y=x,f.z=T*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),S.push(M+A,1-m),h.push(l++)}c.push(h)}for(let g=0;g<n;g++)for(let h=0;h<e;h++){let m=c[g][h+1],_=c[g][h],x=c[g+1][h],T=c[g+1][h+1];if(g!==0||a>0)u.push(m,_,T);if(g!==n-1||o<Math.PI)u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ss extends Pn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,a=0,r=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],f=[],d=new H,u=new H,p=new H;for(let v=0;v<=n;v++){let S=a+v/n*r;for(let g=0;g<=i;g++){let h=g/i*s;u.x=(t+e*Math.cos(S))*Math.cos(h),u.y=(t+e*Math.cos(S))*Math.sin(h),u.z=e*Math.sin(S),l.push(u.x,u.y,u.z),d.x=t*Math.cos(h),d.y=t*Math.sin(h),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),f.push(g/i),f.push(v/n)}}for(let v=1;v<=n;v++)for(let S=1;S<=i;S++){let g=(i+1)*v+S-1,h=(i+1)*(v-1)+S-1,m=(i+1)*(v-1)+S,_=(i+1)*v+S;o.push(g,h,_),o.push(h,m,_)}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function kr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(EM(s))if(s.isRenderTargetTexture)zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(EM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Wn(t){let e={};for(let n=0;n<t.length;n++){let i=kr(t[n]);for(let s in i)e[s]=i[s]}return e}function EM(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function $R(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function iy(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return le.workingColorSpace}var O1={clone:kr,merge:Wn},tC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ra extends xs{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tC,this.fragmentShader=eC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=$R(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new De().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class sy extends ra{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bs extends xs{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class id extends xs{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ay extends xs{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ry extends xs{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ol(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Rf(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Vr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class oy extends Vr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),v=p*p,S=v*p,g=-d*S+2*d*v-d*p,h=(1+d)*S+(-1.5-2*d)*v+(-0.5+d)*p+1,m=(-1-u)*S+(1.5+u)*v+0.5*p,_=u*S-u*v;for(let x=0;x!==r;++x)s[x]=g*a[c+x]+h*a[l+x]+m*a[o+x]+_*a[f+x];return s}}class ly extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=(n-e)/(i-e),f=1-c;for(let d=0;d!==r;++d)s[d]=a[l+d]*f+a[o+d]*c;return s}}class cy extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class uy extends Vr{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(n-e)/(i-e),v=1-p;for(let S=0;S!==r;++S)s[S]=a[l+S]*v+a[o+S]*p;return s}let d=r*2,u=t-1;for(let p=0;p!==r;++p){let v=a[l+p],S=a[o+p],g=u*d+p*2,h=f[g],m=f[g+1],_=t*d+p*2,x=c[_],T=c[_+1],A=iC(n,e,h,x,i);s[p]=I1(A,v,m,T,S)}return s}}function I1(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function nC(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function iC(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=I1(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=nC(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class Gi{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ol(e,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ol(t.times,Array),values:ol(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Rf(t.settings))n.settings={inTangents:ol(t.settings.inTangents,Array),outTangents:ol(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ly(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uy(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Rf(this.settings))TM(this.settings.inTangents,t),TM(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Rf(this.settings))wM(this.settings.inTangents,t),wM(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Gt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Gt("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){Gt("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){Gt("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(NR(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],c=t[r+1];if(l!==c&&(r!==1||l!==t[0]))if(!i){let f=r*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[d+p]||v!==e[u+p]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let f=r*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Rf(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function TM(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function wM(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=2301;class Wr extends Gi{constructor(t,e,n){super(t,e,n)}}Wr.prototype.ValueTypeName="bool";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=2300;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;class hy extends Gi{constructor(t,e,n,i){super(t,e,n,i)}}hy.prototype.ValueTypeName="color";class fy extends Gi{constructor(t,e,n,i){super(t,e,n,i)}}fy.prototype.ValueTypeName="number";class dy extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let c=l+r;l!==c;l+=4)ia.slerpFlat(s,0,a,l-r,a,l,o);return s}}class sd extends Gi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new dy(this.times,this.values,this.getValueSize(),t)}}sd.prototype.ValueTypeName="quaternion";sd.prototype.InterpolantFactoryMethodSmooth=void 0;class Xr extends Gi{constructor(t,e,n){super(t,e,n)}}Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=2300;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class py extends Gi{constructor(t,e,n,i){super(t,e,n,i)}}py.prototype.ValueTypeName="vector";class my{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(c,a,r)}s=!0},this.itemEnd=function(c){if(a++,i.onProgress!==void 0)i.onProgress(c,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);if(f!==-1)l.splice(f,2);return this},this.getHandler=function(c){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var P1=new my;class gy{constructor(t){if(this.manager=t!==void 0?t:P1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}gy.DEFAULT_MATERIAL_NAME="__DEFAULT";class ru extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var Zg=new De,AM=new H,RM=new H;class ad{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;AM.setFromMatrixPosition(t.matrixWorld),e.position.copy(AM),RM.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(RM),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Zg.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zg,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Zg)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Cf=new H,Nf=new ia,ps=new H;class rd extends nn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Cf,Nf,ps),ps.x===1&&ps.y===1&&ps.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Cf,Nf,ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){if(super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Cf,Nf,ps),ps.x===1&&ps.y===1&&ps.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Cf,Nf,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Wa=new H,CM=new ce,NM=new ce;class jn extends rd{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Df*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wg*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Df*2*Math.atan(Math.tan(wg*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wa.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wa.x,Wa.y).multiplyScalar(-t/Wa.z),Wa.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wa.x,Wa.y).multiplyScalar(-t/Wa.z)}getViewSize(t,e){return this.getViewBounds(t,CM,NM),e.subVectors(NM,CM)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wg*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class F1 extends ad{constructor(){super(new jn(90,1,0.5,500));this.isPointLightShadow=!0}}class _l extends ru{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new F1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class od extends rd{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class B1 extends ad{constructor(){super(new od(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ou extends ru{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new B1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class ld extends ru{constructor(t,e){super(t,e);this.isAmbientLight=!0,this.type="AmbientLight"}}var ll=-90,cl=1;class lu extends nn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jn(ll,cl,t,e);i.layers=this.layers,this.add(i);let s=new jn(ll,cl,t,e);s.layers=this.layers,this.add(s);let a=new jn(ll,cl,t,e);a.layers=this.layers,this.add(a);let r=new jn(ll,cl,t,e);r.layers=this.layers,this.add(r);let o=new jn(ll,cl,t,e);o.layers=this.layers,this.add(o);let l=new jn(ll,cl,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,c]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(t.isWebGLRenderer===!0)S=t.state.buffers.depth.getReversed();else S=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),S&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class yy extends jn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var vy="\\[\\]\\.:\\/",sC=new RegExp("["+vy+"]","g"),_y="[^"+vy+"]",aC="[^"+vy.replace("\\.","")+"]",rC=/((?:WC+[\/:])*)/.source.replace("WC",_y),oC=/(WCOD+)?/.source.replace("WCOD",aC),lC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_y),cC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_y),uC=new RegExp("^"+rC+oC+lC+cC+"$"),hC=["material","materials","bones","map"];class z1{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ne(t,e,n);else return new Ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sC,"")}static parseTrackName(t){let e=uC.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(hC.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=z1;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bI=new Float32Array(1);class H1{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function xy(t,e,n,i){let s=fC(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fC(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function lE(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function dC(t){let e=new WeakMap;function n(o,l){let{array:c,usage:f}=o,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=t.HALF_FLOAT;else p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:f,updateRanges:d}=l;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,f);else{d.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<d.length;p++){let v=d[u],S=d[p];if(S.start<=v.start+v.count+1)v.count=Math.max(v.count,S.start+S.count-v.start);else++u,d[u]=S}d.length=u+1;for(let p=0,v=d.length;p<v;p++){let S=d[p];t.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function a(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function r(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let f=e.get(o);if(!f||f.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var pC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mC=`#ifdef USE_ALPHAHASH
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
#endif`,gC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_C=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xC=`#ifdef USE_AOMAP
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
#endif`,SC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bC=`#ifdef USE_BATCHING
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
#endif`,MC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AC=`#ifdef USE_IRIDESCENCE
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
#endif`,RC=`#ifdef USE_BUMPMAP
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
#endif`,CC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,LC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,OC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,IC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,PC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,FC=`#define PI 3.141592653589793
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
} // validated`,BC=`vec3 transformedNormal = objectNormal;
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
#endif`,zC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VC="gl_FragColor = linearToOutputTexel( gl_FragColor );",WC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XC=`#ifdef USE_ENVMAP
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
#endif`,qC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,YC=`#ifdef USE_ENVMAP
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
#endif`,ZC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QC=`#ifdef USE_ENVMAP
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
#endif`,JC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$C=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t2=`#ifdef USE_GRADIENTMAP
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
}`,e2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a2=`#ifdef USE_ENVMAP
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
#endif`,r2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u2=`PhysicalMaterial material;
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
#endif`,h2=`uniform sampler2D dfgLUT;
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
}`,f2=`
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
#endif`,d2=`#if defined( RE_IndirectDiffuse )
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
#endif`,p2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M2=`#if defined( USE_POINTS_UV )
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
#endif`,E2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A2=`#if defined( USE_MORPHCOLORS )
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
#endif`,R2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C2=`#ifdef USE_MORPHTARGETS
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
#endif`,N2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P2=`#ifdef USE_NORMALMAP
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
#endif`,F2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j2=`float getShadowMask() {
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
}`,$2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t3=`#ifdef USE_SKINNING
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
#endif`,e3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n3=`#ifdef USE_SKINNING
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
#endif`,i3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o3=`#ifdef USE_TRANSMISSION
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
#endif`,l3=`#ifdef USE_TRANSMISSION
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
#endif`,c3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var f3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p3=`uniform sampler2D t2D;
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g3=`uniform float backgroundBlurriness;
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
}`,v3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_3=`#include <common>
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
}`,x3=`#if DEPTH_PACKING == 3200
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
}`,S3=`#define DISTANCE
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
}`,b3=`#define DISTANCE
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
}`,M3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T3=`uniform float scale;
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
}`,w3=`uniform vec3 diffuse;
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
}`,A3=`#include <common>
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
}`,R3=`uniform vec3 diffuse;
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
}`,C3=`#define LAMBERT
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
}`,N3=`#define LAMBERT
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
}`,D3=`#define MATCAP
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
}`,L3=`#define MATCAP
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
}`,U3=`#define NORMAL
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
}`,O3=`#define NORMAL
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
}`,I3=`#define PHONG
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
}`,P3=`#define PHONG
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
}`,F3=`#define STANDARD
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
}`,B3=`#define STANDARD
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
}`,z3=`#define TOON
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
}`,H3=`#define TOON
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
}`,G3=`uniform float size;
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
}`,k3=`uniform vec3 diffuse;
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
}`,V3=`#include <common>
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
}`,W3=`uniform vec3 color;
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
}`,X3=`uniform float rotation;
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
}`,q3=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:pC,alphahash_pars_fragment:mC,alphamap_fragment:gC,alphamap_pars_fragment:yC,alphatest_fragment:vC,alphatest_pars_fragment:_C,aomap_fragment:xC,aomap_pars_fragment:SC,batching_pars_vertex:bC,batching_vertex:MC,begin_vertex:EC,beginnormal_vertex:TC,bsdfs:wC,iridescence_fragment:AC,bumpmap_pars_fragment:RC,clipping_planes_fragment:CC,clipping_planes_pars_fragment:NC,clipping_planes_pars_vertex:DC,clipping_planes_vertex:LC,color_fragment:UC,color_pars_fragment:OC,color_pars_vertex:IC,color_vertex:PC,common:FC,defaultnormal_vertex:BC,displacementmap_pars_vertex:zC,displacementmap_vertex:HC,emissivemap_fragment:GC,emissivemap_pars_fragment:kC,colorspace_fragment:VC,colorspace_pars_fragment:WC,envmap_fragment:XC,envmap_common_pars_fragment:qC,envmap_pars_fragment:YC,envmap_pars_vertex:ZC,envmap_physical_pars_fragment:a2,envmap_vertex:QC,fog_vertex:JC,fog_pars_vertex:KC,fog_fragment:jC,fog_pars_fragment:$C,gradientmap_pars_fragment:t2,lightmap_pars_fragment:e2,lights_lambert_fragment:n2,lights_lambert_pars_fragment:i2,lights_pars_begin:s2,lights_toon_fragment:r2,lights_toon_pars_fragment:o2,lights_phong_fragment:l2,lights_phong_pars_fragment:c2,lights_physical_fragment:u2,lights_physical_pars_fragment:h2,lights_fragment_begin:f2,lights_fragment_maps:d2,lights_fragment_end:p2,lightprobes_pars_fragment:m2,logdepthbuf_fragment:g2,logdepthbuf_pars_fragment:y2,logdepthbuf_pars_vertex:v2,logdepthbuf_vertex:_2,map_fragment:x2,map_pars_fragment:S2,map_particle_fragment:b2,map_particle_pars_fragment:M2,metalnessmap_fragment:E2,metalnessmap_pars_fragment:T2,morphinstance_vertex:w2,morphcolor_vertex:A2,morphnormal_vertex:R2,morphtarget_pars_vertex:C2,morphtarget_vertex:N2,normal_fragment_begin:D2,normal_fragment_maps:L2,normal_pars_fragment:U2,normal_pars_vertex:O2,normal_vertex:I2,normalmap_pars_fragment:P2,clearcoat_normal_fragment_begin:F2,clearcoat_normal_fragment_maps:B2,clearcoat_pars_fragment:z2,iridescence_pars_fragment:H2,opaque_fragment:G2,packing:k2,premultiplied_alpha_fragment:V2,project_vertex:W2,dithering_fragment:X2,dithering_pars_fragment:q2,roughnessmap_fragment:Y2,roughnessmap_pars_fragment:Z2,shadowmap_pars_fragment:Q2,shadowmap_pars_vertex:J2,shadowmap_vertex:K2,shadowmask_pars_fragment:j2,skinbase_vertex:$2,skinning_pars_vertex:t3,skinning_vertex:e3,skinnormal_vertex:n3,specularmap_fragment:i3,specularmap_pars_fragment:s3,tonemapping_fragment:a3,tonemapping_pars_fragment:r3,transmission_fragment:o3,transmission_pars_fragment:l3,uv_pars_fragment:c3,uv_pars_vertex:u3,uv_vertex:h3,worldpos_vertex:f3,background_vert:d3,background_frag:p3,backgroundCube_vert:m3,backgroundCube_frag:g3,cube_vert:y3,cube_frag:v3,depth_vert:_3,depth_frag:x3,distance_vert:S3,distance_frag:b3,equirect_vert:M3,equirect_frag:E3,linedashed_vert:T3,linedashed_frag:w3,meshbasic_vert:A3,meshbasic_frag:R3,meshlambert_vert:C3,meshlambert_frag:N3,meshmatcap_vert:D3,meshmatcap_frag:L3,meshnormal_vert:U3,meshnormal_frag:O3,meshphong_vert:I3,meshphong_frag:P3,meshphysical_vert:F3,meshphysical_frag:B3,meshtoon_vert:z3,meshtoon_frag:H3,points_vert:G3,points_frag:k3,shadow_vert:V3,shadow_frag:W3,sprite_vert:X3,sprite_frag:q3},Et={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ce(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Es={basic:{uniforms:Wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Wn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Wn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Wn([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Wn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Wn([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Wn([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Wn([Et.common,Et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Wn([Et.lights,Et.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Es.physical={uniforms:Wn([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var cd={r:0,b:0,g:0},Y3=new De,cE=new Wt;cE.set(-1,0,0,0,1,0,0,0,1);function Z3(t,e,n,i,s,a){let r=new Qt(0),o=s===!0?0:1,l,c,f=null,d=0,u=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let x=m.backgroundBlurriness>0;_=e.get(_,x)}return _}function v(m){let _=!1,x=p(m);if(x===null)g(r,o);else if(x&&x.isColor)g(x,1),_=!0;let T=t.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||_)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(m,_){let x=p(_);if(x&&x.isCubeTexture){if(c===void 0)c=new Xt(new sn(1,1,1),new ra({name:"BackgroundCubeMaterial",uniforms:kr(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y3.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(cE);if(c.material.toneMapped=le.getTransfer(x.colorSpace)!==Ie,f!==x||d!==x.version||u!==t.toneMapping)c.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new Xt(new au(2,2),new ra({name:"BackgroundMaterial",uniforms:kr(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:dl,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=le.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),f!==x||d!==x.version||u!==t.toneMapping)l.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)}}function g(m,_){m.getRGB(cd,iy(t)),n.buffers.color.setClear(cd.r,cd.g,cd.b,_,a)}function h(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:S,dispose:h}}function Q3(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(C,z,X,D,Q){let J=!1,B=d(C,D,X,z);if(a!==B)a=B,c(a.object);if(J=p(C,D,X,Q),J)v(C,D,X,Q);if(Q!==null)e.update(Q,t.ELEMENT_ARRAY_BUFFER);if(J||r){if(r=!1,x(C,z,X,D),Q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function f(C){return t.deleteVertexArray(C)}function d(C,z,X,D){let Q=D.wireframe===!0,J=i[z.id];if(J===void 0)J={},i[z.id]=J;let B=C.isInstancedMesh===!0?C.id:0,ft=J[B];if(ft===void 0)ft={},J[B]=ft;let Y=ft[X.id];if(Y===void 0)Y={},ft[X.id]=Y;let K=Y[Q];if(K===void 0)K=u(l()),Y[Q]=K;return K}function u(C){let z=[],X=[],D=[];for(let Q=0;Q<n;Q++)z[Q]=0,X[Q]=0,D[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,z,X,D){let Q=a.attributes,J=z.attributes,B=0,ft=X.getAttributes();for(let Y in ft)if(ft[Y].location>=0){let ct=Q[Y],ut=J[Y];if(ut===void 0){if(Y==="instanceMatrix"&&C.instanceMatrix)ut=C.instanceMatrix;if(Y==="instanceColor"&&C.instanceColor)ut=C.instanceColor}if(ct===void 0)return!0;if(ct.attribute!==ut)return!0;if(ut&&ct.data!==ut.data)return!0;B++}if(a.attributesNum!==B)return!0;if(a.index!==D)return!0;return!1}function v(C,z,X,D){let Q={},J=z.attributes,B=0,ft=X.getAttributes();for(let Y in ft)if(ft[Y].location>=0){let ct=J[Y];if(ct===void 0){if(Y==="instanceMatrix"&&C.instanceMatrix)ct=C.instanceMatrix;if(Y==="instanceColor"&&C.instanceColor)ct=C.instanceColor}let ut={};if(ut.attribute=ct,ct&&ct.data)ut.data=ct.data;Q[Y]=ut,B++}a.attributes=Q,a.attributesNum=B,a.index=D}function S(){let C=a.newAttributes;for(let z=0,X=C.length;z<X;z++)C[z]=0}function g(C){h(C,0)}function h(C,z){let X=a.newAttributes,D=a.enabledAttributes,Q=a.attributeDivisors;if(X[C]=1,D[C]===0)t.enableVertexAttribArray(C),D[C]=1;if(Q[C]!==z)t.vertexAttribDivisor(C,z),Q[C]=z}function m(){let C=a.newAttributes,z=a.enabledAttributes;for(let X=0,D=z.length;X<D;X++)if(z[X]!==C[X])t.disableVertexAttribArray(X),z[X]=0}function _(C,z,X,D,Q,J,B){if(B===!0)t.vertexAttribIPointer(C,z,X,Q,J);else t.vertexAttribPointer(C,z,X,D,Q,J)}function x(C,z,X,D){S();let Q=D.attributes,J=X.getAttributes(),B=z.defaultAttributeValues;for(let ft in J){let Y=J[ft];if(Y.location>=0){let K=Q[ft];if(K===void 0){if(ft==="instanceMatrix"&&C.instanceMatrix)K=C.instanceMatrix;if(ft==="instanceColor"&&C.instanceColor)K=C.instanceColor}if(K!==void 0){let ct=K.normalized,ut=K.itemSize,V=e.get(K);if(V===void 0)continue;let{buffer:nt,type:yt,bytesPerElement:Ft}=V,Nt=yt===t.INT||yt===t.UNSIGNED_INT||K.gpuType===o0;if(K.isInterleavedBufferAttribute){let xt=K.data,ye=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Jt=K.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let qt=0;qt<Y.locationSize;qt++)h(Y.location+qt,xt.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=xt.meshPerAttribute*xt.count}else for(let qt=0;qt<Y.locationSize;qt++)g(Y.location+qt);t.bindBuffer(t.ARRAY_BUFFER,nt);for(let qt=0;qt<Y.locationSize;qt++)_(Y.location+qt,ut/Y.locationSize,yt,ct,ye*Ft,(Jt+ut/Y.locationSize*qt)*Ft,Nt)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<Y.locationSize;xt++)h(Y.location+xt,K.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=K.meshPerAttribute*K.count}else for(let xt=0;xt<Y.locationSize;xt++)g(Y.location+xt);t.bindBuffer(t.ARRAY_BUFFER,nt);for(let xt=0;xt<Y.locationSize;xt++)_(Y.location+xt,ut/Y.locationSize,yt,ct,ut*Ft,ut/Y.locationSize*xt*Ft,Nt)}}else if(B!==void 0){let ct=B[ft];if(ct!==void 0)switch(ct.length){case 2:t.vertexAttrib2fv(Y.location,ct);break;case 3:t.vertexAttrib3fv(Y.location,ct);break;case 4:t.vertexAttrib4fv(Y.location,ct);break;default:t.vertexAttrib1fv(Y.location,ct)}}}}m()}function T(){R();for(let C in i){let z=i[C];for(let X in z){let D=z[X];for(let Q in D){let J=D[Q];for(let B in J)f(J[B].object),delete J[B];delete D[Q]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;let z=i[C.id];for(let X in z){let D=z[X];for(let Q in D){let J=D[Q];for(let B in J)f(J[B].object),delete J[B];delete D[Q]}}delete i[C.id]}function y(C){for(let z in i){let X=i[z];for(let D in X){let Q=X[D];if(Q[C.id]===void 0)continue;let J=Q[C.id];for(let B in J)f(J[B].object),delete J[B];delete Q[C.id]}}}function M(C){for(let z in i){let X=i[z],D=C.isInstancedMesh===!0?C.id:0,Q=X[D];if(Q===void 0)continue;for(let J in Q){let B=Q[J];for(let ft in B)f(B[ft].object),delete B[ft];delete Q[J]}if(delete X[D],Object.keys(X).length===0)delete i[z]}}function R(){if(U(),r=!0,a===s)return;a=s,c(a.object)}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:U,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function J3(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){if(f===0)return;t.drawArraysInstanced(i,l,c,f),n.update(c,i,f)}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function K3(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){if(y!==ea&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(y){let M=y===_s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(y!==ji&&y!==ta&&!M&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}if(y==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);if(f!==c)zt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,maxSamples:T,samples:A}}function j3(t){let e=this,n=null,i=0,s=!1,a=!1,r=new ms,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:v,clipIntersection:S,clipShadows:g}=d,h=t.get(d);if(!s||v===null||v.length===0||a&&!g)if(a)f(null);else c();else{let m=a?0:i,_=m*4,x=h.clippingState||null;l.value=x,x=f(v,u,_,p);for(let T=0;T!==_;++T)x[T]=n[T];h.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function f(d,u,p,v){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,v!==!0||g===null){let h=p+S*4,m=u.matrixWorldInverse;if(o.getNormalMatrix(m),g===null||g.length<h)g=new Float32Array(h);for(let _=0,x=p;_!==S;++_,x+=4)r.copy(d[_]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}class hd extends Hi{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $f(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sn(5,5,5),s=new ra({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:Ir});s.uniforms.tEquirect.value=e;let a=new Xt(i,s),r=e.minFilter;if(e.minFilter===qa)e.minFilter=zi;return new lu(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}var G1=256,$3=3,tN=20,uE=256,hE=16,eN=3,nN=new H,iN=new Qt;class xl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lu(1,10,null),this._boxMesh=new Xt(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=nN}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:f,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,v=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null)t.background=o.getClearColor(iN);let S=new lu(n,i,c);if(S.position.copy(r),S.update(o,t),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=v,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=W1(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=V1(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(G1,L1(t))}_fromTexture(t,e){if(t.mapping===Qc||t.mapping===ml)this._setSize(t.image.length===0?G1:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=k1(t,!1,!1),n=Math.log2(t)-$3;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=k1(e,!0,t)}return this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;if(t.mapping===Qc||t.mapping===ml){if(this._cubemapMaterial===null)this._cubemapMaterial=W1();e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=V1();e=this._equirectMaterial}e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=sN(),this._integrationMaterial=aN();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/hE);for(let a=0;a<=n;a++){let r=xl.lodToRoughness(a,n);if(a>n-eN)s.roughness.value=r,this._renderCube(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(uE*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=rN();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function k1(t,e,n){return new hd(t,{minFilter:qa,generateMipmaps:e,type:_s,colorSpace:W0,depthBuffer:n})}function fu(t,e,n){return new ra({name:t,uniforms:e,vertexShader:jt.cube_vert,fragmentShader:n,side:Vn,blending:Ir,depthTest:!1,depthWrite:!1})}function sN(){return fu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uE}u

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
	`)}function aN(){return fu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hE}},`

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
	`)}function rN(){return fu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tN}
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
	`)}function V1(){return fu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W1(){return fu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oN(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return r(u);return a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===If||p===Pf)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new hd(v.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===If||p===Pf,S=p===Qc||p===ml;if(v||S){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h){if(i===null)i=new xl(t);return g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let m=u.image;if(v&&m&&m.height>0||S&&m&&l(m)){if(i===null)i=new xl(t);return g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture}else return null}}}return u}function o(u,p){if(p===If)u.mapping=Qc;else if(p===Pf)u.mapping=ml;return u}function l(u){let p=0,v=6;for(let S=0;S<v;S++)if(u[S]!==void 0)p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=e.get(p);if(v!==void 0)e.delete(p),v.dispose()}function f(u){let p=u.target;p.removeEventListener("dispose",f);let v=n.get(p);if(v!==void 0)n.delete(p),v.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function lN(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Wc("WebGLRenderer: "+i+" extension not supported.");return s}}}function cN(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((v)=>delete s[v]);function o(v){l(v.target)}function l(v){if(v.index!==null)e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let S=a.get(v);if(S)e.remove(S),a.delete(v);if(i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0)delete v._maxInstanceCount;n.memory.geometries--}function c(v,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++,S}function f(v){let S=v.attributes;for(let g in S)e.update(S[g],t.ARRAY_BUFFER)}function d(v){let S=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,x=new(g.count>=65535?Zf:Yf)(Math.ceil(m/3)*6,1),T=x.array;if(S!==null){let y=S.array;h=S.version;for(let M=0,R=0;M<m;M+=3){let U=y[M+0],C=y[M+1],z=y[M+2];T[R++]=U,T[R++]=C,T[R++]=C,T[R++]=z,T[R++]=z,T[R++]=U}}else{h=g.version;for(let y=0,M=0;y<m;y+=3){let R=y+0,U=y+1,C=y+2;T[M++]=R,T[M++]=U,T[M++]=U,T[M++]=C,T[M++]=C,T[M++]=R}}x.version=h;let A=a.get(v);if(A)e.remove(A);a.set(v,x)}function u(v){let S=a.get(v);if(S){let g=v.index;if(g!==null){if(S.version<g.version)d(v)}}else d(v);return a.get(v)}function p(){for(let v in s){let S=s[v].deref();if(S!==void 0)l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function uN(t,e,n){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){t.drawElements(i,u,a,d*r),n.update(u,i,1)}function c(d,u,p){if(p===0)return;t.drawElementsInstanced(i,u,a,d*r,p),n.update(u,i,p)}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,p);let S=0;for(let g=0;g<p;g++)S+=u[g];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function hN(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:Gt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function fN(t,e,n){let i=new WeakMap,s=new Ye;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;if(p===!0)_=1;if(v===!0)_=2;if(S===!0)_=3;let x=o.attributes.position.count*_,T=1;if(x>e.maxTextureSize)T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize;let A=new Float32Array(x*T*4*d),y=new Xf(A,x,T,d);y.type=ta,y.needsUpdate=!0;let M=_*4;for(let U=0;U<d;U++){let C=g[U],z=h[U],X=m[U],D=x*T*4*U;for(let Q=0;Q<C.count;Q++){let J=Q*M;if(p===!0)s.fromBufferAttribute(C,Q),A[D+J+0]=s.x,A[D+J+1]=s.y,A[D+J+2]=s.z,A[D+J+3]=0;if(v===!0)s.fromBufferAttribute(z,Q),A[D+J+4]=s.x,A[D+J+5]=s.y,A[D+J+6]=s.z,A[D+J+7]=0;if(S===!0)s.fromBufferAttribute(X,Q),A[D+J+8]=s.x,A[D+J+9]=s.y,A[D+J+10]=s.z,A[D+J+11]=X.itemSize===4?s.w:1}}u={count:d,texture:y,size:new ce(x,T)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:a}}function dN(t,e,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==f)e.update(u),a.set(u,f);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(a.get(c)!==f){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);a.set(c,f)}}if(c.isSkinnedMesh){let p=c.skeleton;if(a.get(p)!==f)p.update(),a.set(p,f)}return u}function o(){a=new WeakMap}function l(c){let f=c.target;if(f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null)n.remove(f.instanceColor)}return{update:r,dispose:o}}var pN={[e0]:"LINEAR_TONE_MAPPING",[n0]:"REINHARD_TONE_MAPPING",[i0]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[a0]:"AGX_TONE_MAPPING",[r0]:"NEUTRAL_TONE_MAPPING",[s0]:"CUSTOM_TONE_MAPPING"};function mN(t,e,n,i,s,a){let r=new Hi(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Pn;f.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new $e([0,2,0,0,2,0],2));let d=new sy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(f,d),p=new od(-1,1,1,-1,0,1),v=null,S=null,g=!1,h,m=null,_=[],x=!1;this.setSize=function(T,A){if(r.setSize(T,A),o!==null)o.setSize(T,A);if(l!==null)l.setSize(T,A);for(let y=0;y<_.length;y++){let M=_[y];if(M.setSize)M.setSize(T,A)}},this.setEffects=function(T){_=T,x=_.length>0&&_[0].isRenderPass===!0;let{width:A,height:y}=r;if(_.length>0&&o===null)o=new Hi(A,y,{type:_s,depthBuffer:!1,stencilBuffer:!1}),l=new Hi(A,y,{type:_s,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&_.some((R)=>R.needsDepthTexture===!0);if(M!==(r.depthTexture!==null)){if(M===!0&&c===null){if(c=new Qa(A,y),a===!0)c.format=Za,c.type=Pr}r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M}for(let R=0;R<_.length;R++){let U=_[R];if(U.setSize)U.setSize(A,y);if(M&&U.needsDepthTexture===!0&&U.setDepthTexture)U.setDepthTexture(c)}},this.begin=function(T,A){if(g)return!1;if(T.toneMapping===vs&&_.length===0)return!1;if(m=A,A!==null){let{width:y,height:M}=A;if(r.width!==y||r.height!==M)this.setSize(y,M)}if(x===!1)T.setRenderTarget(r);return h=T.toneMapping,T.toneMapping=vs,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=h,g=!0;let y=r,M=o;for(let R=0;R<_.length;R++){let U=_[R];if(U.enabled===!1)continue;if(U.render(T,M,y,A),U.needsSwap!==!1)y=M,M=M===o?l:o}if(v!==T.outputColorSpace||S!==T.toneMapping){if(v=T.outputColorSpace,S=T.toneMapping,d.defines={},le.getTransfer(v)===Ie)d.defines.SRGB_TRANSFER="";let R=pN[S];if(R)d.defines[R]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(m),T.render(u,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();f.dispose(),d.dispose()}}var fE=new In,dE=new Qa(1,1),pE=new ed(1),mE=new Xf,gE=new ey,yE=new $f,X1=[],q1=[],Y1=new Float32Array(16),Z1=new Float32Array(9),Q1=new Float32Array(4);function Sl(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=X1[s];if(a===void 0)a=new Float32Array(s),X1[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function _n(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function xn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function fd(t,e){let n=q1[e];if(n===void 0)n=new Int32Array(e),q1[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gN(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function yN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(_n(n,e))return;t.uniform2fv(this.addr,e),xn(n,e)}}function vN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(_n(n,e))return;t.uniform3fv(this.addr,e),xn(n,e)}}function _N(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(_n(n,e))return;t.uniform4fv(this.addr,e),xn(n,e)}}function xN(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(_n(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),xn(n,e)}else{if(_n(n,i))return;Q1.set(i),t.uniformMatrix2fv(this.addr,!1,Q1),xn(n,i)}}function SN(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(_n(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),xn(n,e)}else{if(_n(n,i))return;Z1.set(i),t.uniformMatrix3fv(this.addr,!1,Z1),xn(n,i)}}function bN(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(_n(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),xn(n,e)}else{if(_n(n,i))return;Y1.set(i),t.uniformMatrix4fv(this.addr,!1,Y1),xn(n,i)}}function MN(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function EN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(_n(n,e))return;t.uniform2iv(this.addr,e),xn(n,e)}}function TN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(_n(n,e))return;t.uniform3iv(this.addr,e),xn(n,e)}}function wN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(_n(n,e))return;t.uniform4iv(this.addr,e),xn(n,e)}}function AN(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function RN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(_n(n,e))return;t.uniform2uiv(this.addr,e),xn(n,e)}}function CN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(_n(n,e))return;t.uniform3uiv(this.addr,e),xn(n,e)}}function NN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(_n(n,e))return;t.uniform4uiv(this.addr,e),xn(n,e)}}function dd(t){if(t.version===0)t.compareFunction=Z0,t.needsUpdate=!0;return t}function DN(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=dd(dE);else a=fE;n.setTexture2D(e||a,s)}function LN(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||gE,s)}function UN(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=dd(pE);else a=yE;n.setTextureCube(e||a,s)}function ON(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||mE,s)}function IN(t){switch(t){case 5126:return gN;case 35664:return yN;case 35665:return vN;case 35666:return _N;case 35674:return xN;case 35675:return SN;case 35676:return bN;case 5124:case 35670:return MN;case 35667:case 35671:return EN;case 35668:case 35672:return TN;case 35669:case 35673:return wN;case 5125:return AN;case 36294:return RN;case 36295:return CN;case 36296:return NN;case 35678:case 36198:case 36298:case 36306:case 35682:return DN;case 35679:case 36299:case 36307:return LN;case 35680:case 36300:case 36308:case 36293:return UN;case 36289:case 36303:case 36311:case 36292:return ON}}function PN(t,e){t.uniform1fv(this.addr,e)}function FN(t,e){let n=Sl(e,this.size,2);t.uniform2fv(this.addr,n)}function BN(t,e){let n=Sl(e,this.size,3);t.uniform3fv(this.addr,n)}function zN(t,e){let n=Sl(e,this.size,4);t.uniform4fv(this.addr,n)}function HN(t,e){let n=Sl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function GN(t,e){let n=Sl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function kN(t,e){let n=Sl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function VN(t,e){t.uniform1iv(this.addr,e)}function WN(t,e){t.uniform2iv(this.addr,e)}function XN(t,e){t.uniform3iv(this.addr,e)}function qN(t,e){t.uniform4iv(this.addr,e)}function YN(t,e){t.uniform1uiv(this.addr,e)}function ZN(t,e){t.uniform2uiv(this.addr,e)}function QN(t,e){t.uniform3uiv(this.addr,e)}function JN(t,e){t.uniform4uiv(this.addr,e)}function KN(t,e,n){let i=this.cache,s=e.length,a=fd(n,s);if(!_n(i,a))t.uniform1iv(this.addr,a),xn(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=dd(dE);else r=fE;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function jN(t,e,n){let i=this.cache,s=e.length,a=fd(n,s);if(!_n(i,a))t.uniform1iv(this.addr,a),xn(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||gE,a[r])}function $N(t,e,n){let i=this.cache,s=e.length,a=fd(n,s);if(!_n(i,a))t.uniform1iv(this.addr,a),xn(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=dd(pE);else r=yE;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function tD(t,e,n){let i=this.cache,s=e.length,a=fd(n,s);if(!_n(i,a))t.uniform1iv(this.addr,a),xn(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||mE,a[r])}function eD(t){switch(t){case 5126:return PN;case 35664:return FN;case 35665:return BN;case 35666:return zN;case 35674:return HN;case 35675:return GN;case 35676:return kN;case 5124:case 35670:return VN;case 35667:case 35671:return WN;case 35668:case 35672:return XN;case 35669:case 35673:return qN;case 5125:return YN;case 36294:return ZN;case 36295:return QN;case 36296:return JN;case 35678:case 36198:case 36298:case 36306:case 35682:return KN;case 35679:case 36299:case 36307:return jN;case 35680:case 36300:case 36308:case 36293:return $N;case 36289:case 36303:case 36311:case 36292:return tD}}class vE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=IN(e.type)}}class _E{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eD(e.type)}}class xE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var Sy=/(\w+)(\])?(\[|\.)?/g;function J1(t,e){t.seq.push(e),t.map[e.id]=e}function nD(t,e,n){let i=t.name,s=i.length;Sy.lastIndex=0;while(!0){let a=Sy.exec(i),r=Sy.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l)o=o|0;if(c===void 0||c==="["&&r+2===s){J1(n,c===void 0?new vE(o,t,e):new _E(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new xE(o),J1(n,d);n=d}}}class hu{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);nD(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function K1(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var iD=37297,sD=0;function aD(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var j1=new Wt;function rD(t){le._getMatrix(j1,le.workingColorSpace,t);let e=`mat3( ${j1.elements.map((n)=>n.toFixed(4))} )`;switch(le.getTransfer(t)){case X0:return[e,"LinearTransferOETF"];case Ie:return[e,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function $1(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+aD(t.getShaderSource(e),o)}else return a}function oD(t,e){let n=rD(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lD={[e0]:"Linear",[n0]:"Reinhard",[i0]:"Cineon",[Zc]:"ACESFilmic",[a0]:"AgX",[r0]:"Neutral",[s0]:"Custom"};function cD(t,e){let n=lD[e];if(n===void 0)return zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ud=new H;function uD(){le.getLuminanceCoefficients(ud);let t=ud.x.toFixed(4),e=ud.y.toFixed(4),n=ud.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function hD(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uu).join(`
`)}function fD(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function dD(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function uu(t){return t!==""}function tE(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eE(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pD=/^[ \t]*#include +<([\w\d./]+)>/gm;function My(t){return t.replace(pD,mD)}function mD(t,e){let n=jt[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return My(n)}var gD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nE(t){return t.replace(gD,yD)}function yD(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function iE(t){let e=`precision ${t.precision} float;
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
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var vD={[qc]:"SHADOWMAP_TYPE_PCF",[fl]:"SHADOWMAP_TYPE_VSM"};function _D(t){return vD[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xD={[ml]:"ENVMAP_MODE_REFRACTION"};function SD(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return xD[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bD={[l1]:"ENVMAP_BLENDING_MULTIPLY",[c1]:"ENVMAP_BLENDING_MIX",[u1]:"ENVMAP_BLENDING_ADD"};function MD(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return bD[t.combine]||"ENVMAP_BLENDING_NONE"}function ED(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=_D(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=SD(n),d=MD(n),u=hD(n),p=fD(a),v=s.createProgram(),S,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(uu).join(`
`),S.length>0)S+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(uu).join(`
`),g.length>0)g+=`
`}else S=[iE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(uu).join(`
`),g=[iE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vs?"#define TONE_MAPPING":"",n.toneMapping!==vs?jt.tonemapping_pars_fragment:"",n.toneMapping!==vs?cD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,oD("linearToOutputTexel",n.outputColorSpace),uD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(uu).join(`
`);if(r=My(r),r=tE(r,n),r=eE(r,n),o=My(o),o=tE(o,n),o=eE(o,n),r=nE(r),o=nE(o),n.isRawShaderMaterial!==!0)h=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===Q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let m=h+S+r,_=h+g+o,x=K1(s,s.VERTEX_SHADER,m),T=K1(s,s.FRAGMENT_SHADER,_);if(s.attachShader(v,x),s.attachShader(v,T),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function A(U){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(x)||"",X=s.getShaderInfoLog(T)||"",D=C.trim(),Q=z.trim(),J=X.trim(),B=!0,ft=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,v,x,T);else{let Y=$1(s,x,"vertex"),K=$1(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+D+`
`+Y+`
`+K)}else if(D!=="")zt("WebGLProgram: Program Info Log:",D);else if(Q===""||J==="")ft=!1;if(ft)U.diagnostics={runnable:B,programLog:D,vertexShader:{log:Q,prefix:S},fragmentShader:{log:J,prefix:g}}}s.deleteShader(x),s.deleteShader(T),y=new hu(s,v),M=dD(s,v)}let y;this.getUniforms=function(){if(y===void 0)A(this);return y};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(v,iD);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sD++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=T,this}var TD=0;class SE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new bE(t),e.set(t,n);return n}}class bE{constructor(t){this.id=TD++,this.code=t,this.usedTimes=0}}function wD(t){return t===Fr||t===Vf||t===Wf}function AD(t,e,n,i,s,a){let r=new qf,o=new SE,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){if(l.add(y),y===0)return"uv";return`uv${y}`}function v(y,M,R,U,C,z){let X=U.fog,D=C.geometry,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||Q,J),ft=u[y.type],Y=i.precision;if(y.precision!==null){if(Y=i.getMaxPrecision(y.precision),Y!==y.precision)zt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead.")}let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=K!==void 0?K.length:0,ut=0;if(D.morphAttributes.position!==void 0)ut=1;if(D.morphAttributes.normal!==void 0)ut=2;if(D.morphAttributes.color!==void 0)ut=3;let V,nt,yt,Ft;if(ft){let bt=Es[ft];V=bt.vertexShader,nt=bt.fragmentShader}else{V=y.vertexShader,nt=y.fragmentShader;let bt=o.getVertexShaderStage(y),ge=o.getFragmentShaderStage(y);o.update(y,bt,ge),yt=bt.id,Ft=ge.id}let Nt=t.getRenderTarget(),xt=t.state.buffers.depth.getReversed(),ye=C.isInstancedMesh===!0,Jt=C.isBatchedMesh===!0,qt=!!y.map,ve=!!y.matcap,ee=!!B,ke=ee&&B.isPMREMTexture===!0,Fe=!!y.aoMap,Rn=!!y.lightMap,Bn=!!y.bumpMap&&y.wireframe===!1,Te=!!y.normalMap,pn=!!y.displacementMap,Sn=!!y.emissiveMap,bn=!!y.metalnessMap,$n=!!y.roughnessMap,O=y.anisotropy>0,Zn=y.clearcoat>0,me=y.diffuseRoughness>0,Ze=y.dispersion>0,_t=y.retroreflectivity>0,we=y.iridescence>0,Bt=y.sheen>0,kt=y.transmission>0,Mn=O&&!!y.anisotropyMap,w=Zn&&!!y.clearcoatMap,b=Zn&&!!y.clearcoatNormalMap,P=Zn&&!!y.clearcoatRoughnessMap,it=me&&!!y.diffuseRoughnessMap,j=we&&!!y.iridescenceMap,ht=we&&!!y.iridescenceThicknessMap,pt=Bt&&!!y.sheenColorMap,W=Bt&&!!y.sheenRoughnessMap,k=!!y.specularMap,rt=!!y.specularColorMap,N=!!y.specularIntensityMap,Z=kt&&!!y.transmissionMap,q=kt&&!!y.thicknessMap,ot=!!y.gradientMap,lt=!!y.alphaMap,dt=y.alphaTest>0,Ot=!!y.alphaHash,Lt=!!y.extensions,St=vs;if(y.toneMapped){if(Nt===null||Nt.isXRRenderTarget===!0)St=t.toneMapping}let Pt=ke?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Yt={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:nt,defines:y.defines,customVertexShaderID:yt,customFragmentShaderID:Ft,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:Jt,batchingColor:Jt&&C._colorsTexture!==null,instancing:ye,instancingColor:ye&&C.instanceColor!==null,instancingMorph:ye&&C.morphTexture!==null,outputColorSpace:Nt===null?t.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qt,matcap:ve,envMap:ee,envMapMode:ee&&B.mapping,envMapPMREM:ke,envMapMaxLod:ke?Pt.length-1:null,envMapSize:ke?Pt[0].width:null,aoMap:Fe,lightMap:Rn,bumpMap:Bn,normalMap:Te,displacementMap:pn,emissiveMap:Sn,normalMapObjectSpace:Te&&y.normalMapType===S1,normalMapTangentSpace:Te&&y.normalMapType===V0,packedNormalMap:Te&&y.normalMapType===V0&&wD(y.normalMap.format),metalnessMap:bn,roughnessMap:$n,anisotropy:O,anisotropyMap:Mn,clearcoat:Zn,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:P,diffuseRoughness:me,diffuseRoughnessMap:it,dispersion:Ze,retroreflection:_t,iridescence:we,iridescenceMap:j,iridescenceThicknessMap:ht,sheen:Bt,sheenColorMap:pt,sheenRoughnessMap:W,specularMap:k,specularColorMap:rt,specularIntensityMap:N,transmission:kt,transmissionMap:Z,thicknessMap:q,gradientMap:ot,opaque:y.transparent===!1&&y.blending===Yc&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:dt,alphaHash:Ot,combine:y.combine,mapUv:qt&&p(y.map.channel),aoMapUv:Fe&&p(y.aoMap.channel),lightMapUv:Rn&&p(y.lightMap.channel),bumpMapUv:Bn&&p(y.bumpMap.channel),normalMapUv:Te&&p(y.normalMap.channel),displacementMapUv:pn&&p(y.displacementMap.channel),emissiveMapUv:Sn&&p(y.emissiveMap.channel),metalnessMapUv:bn&&p(y.metalnessMap.channel),roughnessMapUv:$n&&p(y.roughnessMap.channel),anisotropyMapUv:Mn&&p(y.anisotropyMap.channel),clearcoatMapUv:w&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(y.sheenRoughnessMap.channel),specularMapUv:k&&p(y.specularMap.channel),specularColorMapUv:rt&&p(y.specularColorMap.channel),specularIntensityMapUv:N&&p(y.specularIntensityMap.channel),transmissionMapUv:Z&&p(y.transmissionMap.channel),thicknessMapUv:q&&p(y.thicknessMap.channel),alphaMapUv:lt&&p(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Te||O),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(qt||lt),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter((bt)=>bt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:St,decodeVideoTexture:qt&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Sn&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ys,flipSided:y.side===Vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Lt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&y.extensions.multiDraw===!0||Jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function S(y){let M=[];if(y.shaderID)M.push(y.shaderID);else M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID);if(y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);if(y.isRawShaderMaterial===!1)g(M,y),h(M,y),M.push(t.outputColorSpace);return M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function h(y,M){if(r.disableAll(),M.instancing)r.enable(0);if(M.instancingColor)r.enable(1);if(M.instancingMorph)r.enable(2);if(M.matcap)r.enable(3);if(M.envMap)r.enable(4);if(M.normalMapObjectSpace)r.enable(5);if(M.normalMapTangentSpace)r.enable(6);if(M.clearcoat)r.enable(7);if(M.iridescence)r.enable(8);if(M.alphaTest)r.enable(9);if(M.vertexColors)r.enable(10);if(M.vertexAlphas)r.enable(11);if(M.vertexUv1s)r.enable(12);if(M.vertexUv2s)r.enable(13);if(M.vertexUv3s)r.enable(14);if(M.vertexTangents)r.enable(15);if(M.anisotropy)r.enable(16);if(M.alphaHash)r.enable(17);if(M.batching)r.enable(18);if(M.dispersion)r.enable(19);if(M.retroreflection)r.enable(24);if(M.diffuseRoughness)r.enable(25);if(M.batchingColor)r.enable(20);if(M.gradientMap)r.enable(21);if(M.packedNormalMap)r.enable(22);if(M.vertexNormals)r.enable(23);if(y.push(r.mask),r.disableAll(),M.fog)r.enable(0);if(M.useFog)r.enable(1);if(M.flatShading)r.enable(2);if(M.logarithmicDepthBuffer)r.enable(3);if(M.reversedDepthBuffer)r.enable(4);if(M.skinning)r.enable(5);if(M.morphTargets)r.enable(6);if(M.morphNormals)r.enable(7);if(M.morphColors)r.enable(8);if(M.premultipliedAlpha)r.enable(9);if(M.shadowMapEnabled)r.enable(10);if(M.doubleSided)r.enable(11);if(M.flipSided)r.enable(12);if(M.useDepthPacking)r.enable(13);if(M.dithering)r.enable(14);if(M.transmission)r.enable(15);if(M.sheen)r.enable(16);if(M.opaque)r.enable(17);if(M.pointsUvs)r.enable(18);if(M.decodeVideoTexture)r.enable(19);if(M.decodeVideoTextureEmissive)r.enable(20);if(M.alphaToCoverage)r.enable(21);if(M.numLightProbeGrids>0)r.enable(22);if(M.hasPositionAttribute)r.enable(23);y.push(r.mask)}function m(y){let M=u[y.type],R;if(M){let U=Es[M];R=O1.clone(U.uniforms)}else R=y.uniforms;return R}function _(y,M){let R=f.get(M);if(R!==void 0)++R.usedTimes;else R=new ED(t,M,y,s),c.push(R),f.set(M,R);return R}function x(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:m,acquireProgram:_,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:A}}function RD(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function CD(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function sE(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function aE(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function o(u,p,v,S,g,h){let m=t[e];if(m===void 0)m={id:u.id,object:u,geometry:p,material:v,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:h},t[e]=m;else m.id=u.id,m.object=u,m.geometry=p,m.material=v,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=g,m.group=h;return e++,m}function l(u,p,v,S,g,h,m){if(m.reversedDepth===!0)g=-g;let _=o(u,p,v,S,g,h);if(v.transmission>0)i.push(_);else if(v.transparent===!0)s.push(_);else n.push(_)}function c(u,p,v,S,g,h){let m=o(u,p,v,S,g,h);if(v.transmission>0)i.unshift(m);else if(v.transparent===!0)s.unshift(m);else n.unshift(m)}function f(u,p){if(n.length>1)n.sort(u||CD);if(i.length>1)i.sort(p||sE);if(s.length>1)s.sort(p||sE)}function d(){for(let u=e,p=t.length;u<p;u++){let v=t[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:f}}function ND(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new aE,t.set(i,[r]);else if(s>=a.length)r=new aE,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function DD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Qt};break;case"SpotLight":n={position:new H,direction:new H,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":n={color:new Qt,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function LD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var UD=0;function OD(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ID(t){let e=new DD,n=LD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,a=new De,r=new De;function o(c){let f=0,d=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,v=0,S=0,g=0,h=0,m=0,_=0,x=0,T=0,A=0,y=0,M=0,R=0,U=0;c.sort(OD);for(let z=0,X=c.length;z<X;z++){let D=c[z],{color:Q,intensity:J,distance:B}=D,ft=null;if(D.shadow&&D.shadow.map)if(D.shadow.map.texture.format===Fr)ft=D.shadow.map.texture;else ft=D.shadow.map.depthTexture||D.shadow.map.texture;if(D.isAmbientLight)f+=Q.r*J,d+=Q.g*J,u+=Q.b*J;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],J);U++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,ct=n.get(D);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[v]=ct,i.sunShadowMap[v]=ft;let ut=K.getViewportCount();for(let V=0;V<ut;V++)i.sunShadowMatrix[S+V]=K.getMatrix(V),i.sunShadowCascade[S+V]=K._cascadeData[V];S+=ut,v++}i.sun[p]=Y,p++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,ct=n.get(D);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,i.directionalShadow[g]=ct,i.directionalShadowMap[g]=ft,i.directionalShadowMatrix[g]=D.shadow.matrix,T++}i.directional[g]=Y,g++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(Q).multiplyScalar(J),Y.distance=B,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[m]=Y;let K=D.shadow;if(D.map){if(i.spotLightMap[M]=D.map,M++,K.updateMatrices(D),D.castShadow)R++}if(i.spotLightMatrix[m]=K.matrix,D.castShadow){let ct=n.get(D);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,i.spotShadow[m]=ct,i.spotShadowMap[m]=ft,y++}m++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(Q).multiplyScalar(J),Y.halfWidth.set(D.width*0.5,0,0),Y.halfHeight.set(0,D.height*0.5,0),i.rectArea[_]=Y,_++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let K=D.shadow,ct=n.get(D);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,ct.shadowCameraNear=K.camera.near,ct.shadowCameraFar=K.camera.far,i.pointShadow[h]=ct,i.pointShadowMap[h]=ft,i.pointShadowMatrix[h]=D.shadow.matrix,A++}i.point[h]=Y,h++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(J),Y.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[x]=Y,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2;else i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2;i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;if(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==h||C.spotLength!==m||C.rectAreaLength!==_||C.hemiLength!==x||C.numSunShadows!==v||C.numDirectionalShadows!==T||C.numPointShadows!==A||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==U)i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=h,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=U,C.sunLength=p,C.directionalLength=g,C.pointLength=h,C.spotLength=m,C.rectAreaLength=_,C.hemiLength=x,C.numSunShadows=v,C.numDirectionalShadows=T,C.numPointShadows=A,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=U,i.version=UD++}function l(c,f){let d=0,u=0,p=0,v=0,S=0,g=0,h=f.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),d++}else if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(x.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),v++}else if(x.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function rE(t){let e=new ID(t),n=[],i=[],s=[];function a(d){f.camera=d,n.length=0,i.length=0,s.length=0}function r(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function PD(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new rE(t),e.set(s,[o]);else if(a>=r.length)o=new rE(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var FD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BD=`uniform sampler2D shadow_pass;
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
}`,zD=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],HD=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],oE=new De,cu=new H,by=new H;function GD(t,e,n){let i=new Or,s=new ce,a=new ce,r=new Ye,o=new ay,l=new ry,c={},f=n.maxTextureSize,d={[dl]:Vn,[Vn]:dl,[ys]:ys},u=new ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:FD,fragmentShader:BD}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Pn;v.setAttribute("position",new oi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Xt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let h=this.type;this.render=function(A,y,M){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===OM)zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qc;let R=t.getRenderTarget(),U=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),z=t.state;if(z.setBlending(Ir),z.buffers.depth.getReversed()===!0)z.buffers.color.setClear(0,0,0,0);else z.buffers.color.setClear(1,1,1,1);z.buffers.depth.setTest(!0),z.setScissorTest(!1);let X=h!==this.type;if(X)y.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((Q)=>Q.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,Q=A.length;D<Q;D++){let J=A[D],B=J.shadow;if(B===void 0){zt("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ft=B.getFrameExtents();if(s.multiply(ft),a.copy(B.mapSize),s.x>f||s.y>f){if(s.x>f)a.x=Math.floor(f/ft.x),s.x=a.x*ft.x,B.mapSize.x=a.x;if(s.y>f)a.y=Math.floor(f/ft.y),s.y=a.y*ft.y,B.mapSize.y=a.y}let Y=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||X===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===fl){if(J.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Hi(s.x,s.y,{format:Fr,type:_s,minFilter:zi,magFilter:zi,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new Qa(s.x,s.y,ta),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=gl,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xa,B.map.depthTexture.magFilter=Xa}else{if(J.isPointLight)B.map=new hd(s.x),B.map.depthTexture=new ed(s.x,Ya);else B.map=new Hi(s.x,s.y),B.map.depthTexture=new Qa(s.x,s.y,Ya);if(B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=gl,this.type===qc)B.map.depthTexture.compareFunction=Y?Y0:q0,B.map.depthTexture.minFilter=zi,B.map.depthTexture.magFilter=zi;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xa,B.map.depthTexture.magFilter=Xa}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(J.isPointLight!==!0)B.updateMatrices(J,M);let ct=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ut=0;ut<K;ut++){let V=B.getCamera(ut);if(J.isPointLight){let{camera:nt,matrix:yt}=B,Ft=J.distance||nt.far;if(Ft!==nt.far)nt.far=Ft,nt.updateProjectionMatrix();cu.setFromMatrixPosition(J.matrixWorld),nt.position.copy(cu),by.copy(nt.position),by.add(zD[ut]),nt.up.copy(HD[ut]),nt.lookAt(by),nt.updateMatrixWorld(),yt.makeTranslation(-cu.x,-cu.y,-cu.z),oE.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(oE,nt.coordinateSystem,nt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,ut),t.clear();else{if(ut===0)t.setRenderTarget(B.map),t.clear();let nt=B.getViewport(ut);r.set(a.x*nt.x,a.y*nt.y,a.x*nt.z,a.y*nt.w),z.viewport(r)}i=B.getFrustum(ut),x(y,M,V,J,ct,this.type)}if(B.isPointLightShadow!==!0&&this.type===fl)m(B,M);B.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(R,U,C)};function m(A,y){let M=e.update(S);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Hi(s.x,s.y,{format:Fr,type:_s});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(y,null,M,u,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(y,null,M,p,S,null)}function _(A,y,M,R){let U=null,C=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)U=C;else if(U=M.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=U.uuid,X=y.uuid,D=c[z];if(D===void 0)D={},c[z]=D;let Q=D[X];if(Q===void 0)Q=U.clone(),D[X]=Q,y.addEventListener("dispose",T);U=Q}if(U.visible=y.visible,U.wireframe=y.wireframe,R===fl)U.side=y.shadowSide!==null?y.shadowSide:y.side;else U.side=y.shadowSide!==null?y.shadowSide:d[y.side];if(U.alphaMap=y.alphaMap,U.alphaTest=y.alphaToCoverage===!0?0.5:y.alphaTest,U.map=y.map,U.clipShadows=y.clipShadows,U.clippingPlanes=y.clippingPlanes,U.clipIntersection=y.clipIntersection,U.displacementMap=y.displacementMap,U.displacementScale=y.displacementScale,U.displacementBias=y.displacementBias,U.wireframeLinewidth=y.wireframeLinewidth,U.linewidth=y.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let z=t.properties.get(U);z.light=M}return U}function x(A,y,M,R,U,C){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&C===fl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let D=e.update(A),Q=A.material;if(Array.isArray(Q)){let J=D.groups;for(let B=0,ft=J.length;B<ft;B++){let Y=J[B],K=Q[Y.materialIndex];if(K&&K.visible){let ct=_(A,K,R,C);A.onBeforeShadow(t,A,y,M,D,ct,Y),t.renderBufferDirect(M,null,D,ct,A,Y),A.onAfterShadow(t,A,y,M,D,ct,Y)}}}else if(Q.visible){let J=_(A,Q,R,C);A.onBeforeShadow(t,A,y,M,D,J,null),t.renderBufferDirect(M,null,D,J,A,null),A.onAfterShadow(t,A,y,M,D,J,null)}}}let X=A.children;for(let D=0,Q=X.length;D<Q;D++)x(X[D],y,M,R,U,C)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],U=A.target.uuid;if(U in R)R[U].dispose(),delete R[U]}}}function kD(t,e){function n(){let N=!1,Z=new Ye,q=null,ot=new Ye(0,0,0,0);return{setMask:function(lt){if(q!==lt&&!N)t.colorMask(lt,lt,lt,lt),q=lt},setLocked:function(lt){N=lt},setClear:function(lt,dt,Ot,Lt,St){if(St===!0)lt*=Lt,dt*=Lt,Ot*=Lt;if(Z.set(lt,dt,Ot,Lt),ot.equals(Z)===!1)t.clearColor(lt,dt,Ot,Lt),ot.copy(Z)},reset:function(){N=!1,q=null,ot.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,q=null,ot=null,lt=null;return{setReversed:function(dt){if(Z!==dt){let Ot=e.get("EXT_clip_control");if(dt)Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT);else Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);Z=dt;let Lt=lt;lt=null,this.setClear(Lt)}},getReversed:function(){return Z},setTest:function(dt){if(dt)xt(t.DEPTH_TEST);else ye(t.DEPTH_TEST)},setMask:function(dt){if(q!==dt&&!N)t.depthMask(dt),q=dt},setFunc:function(dt){if(Z)dt=D1[dt];if(ot!==dt){switch(dt){case e1:t.depthFunc(t.NEVER);break;case n1:t.depthFunc(t.ALWAYS);break;case i1:t.depthFunc(t.LESS);break;case t0:t.depthFunc(t.LEQUAL);break;case s1:t.depthFunc(t.EQUAL);break;case a1:t.depthFunc(t.GEQUAL);break;case r1:t.depthFunc(t.GREATER);break;case o1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ot=dt}},setLocked:function(dt){N=dt},setClear:function(dt){if(lt!==dt){if(lt=dt,Z)dt=1-dt;t.clearDepth(dt)}},reset:function(){N=!1,q=null,ot=null,lt=null,Z=!1}}}function s(){let N=!1,Z=null,q=null,ot=null,lt=null,dt=null,Ot=null,Lt=null,St=null;return{setTest:function(Pt){if(!N)if(Pt)xt(t.STENCIL_TEST);else ye(t.STENCIL_TEST)},setMask:function(Pt){if(Z!==Pt&&!N)t.stencilMask(Pt),Z=Pt},setFunc:function(Pt,Yt,bt){if(q!==Pt||ot!==Yt||lt!==bt)t.stencilFunc(Pt,Yt,bt),q=Pt,ot=Yt,lt=bt},setOp:function(Pt,Yt,bt){if(dt!==Pt||Ot!==Yt||Lt!==bt)t.stencilOp(Pt,Yt,bt),dt=Pt,Ot=Yt,Lt=bt},setLocked:function(Pt){N=Pt},setClear:function(Pt){if(St!==Pt)t.clearStencil(Pt),St=Pt},reset:function(){N=!1,Z=null,q=null,ot=null,lt=null,dt=null,Ot=null,Lt=null,St=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,v=[],S=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,y=null,M=new Qt(0,0,0),R=0,U=!1,C=null,z=null,X=null,D=null,Q=null,J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ft=0,Y=t.getParameter(t.VERSION);if(Y.indexOf("WebGL")!==-1)ft=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=ft>=1;else if(Y.indexOf("OpenGL ES")!==-1)ft=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=ft>=2;let K=null,ct={},ut=t.getParameter(t.SCISSOR_BOX),V=t.getParameter(t.VIEWPORT),nt=new Ye().fromArray(ut),yt=new Ye().fromArray(V);function Ft(N,Z,q,ot){let lt=new Uint8Array(4),dt=t.createTexture();t.bindTexture(N,dt),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ot=0;Ot<q;Ot++)if(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texImage3D(Z,0,t.RGBA,1,1,ot,0,t.RGBA,t.UNSIGNED_BYTE,lt);else t.texImage2D(Z+Ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,lt);return dt}let Nt={};Nt[t.TEXTURE_2D]=Ft(t.TEXTURE_2D,t.TEXTURE_2D,1),Nt[t.TEXTURE_CUBE_MAP]=Ft(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[t.TEXTURE_2D_ARRAY]=Ft(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Nt[t.TEXTURE_3D]=Ft(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),xt(t.DEPTH_TEST),r.setFunc(t0),Bn(!1),Te(Jg),xt(t.CULL_FACE),Fe(Ir);function xt(N){if(f[N]!==!0)t.enable(N),f[N]=!0}function ye(N){if(f[N]!==!1)t.disable(N),f[N]=!1}function Jt(N,Z){if(u[N]!==Z){if(t.bindFramebuffer(N,Z),u[N]=Z,N===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=Z;if(N===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=Z;return!0}return!1}function qt(N,Z){let q=v,ot=!1;if(N){if(q=p.get(Z),q===void 0)q=[],p.set(Z,q);let lt=N.textures;if(q.length!==lt.length||q[0]!==t.COLOR_ATTACHMENT0){for(let dt=0,Ot=lt.length;dt<Ot;dt++)q[dt]=t.COLOR_ATTACHMENT0+dt;q.length=lt.length,ot=!0}}else if(q[0]!==t.BACK)q[0]=t.BACK,ot=!0;if(ot)t.drawBuffers(q)}function ve(N){if(S!==N)return t.useProgram(N),S=N,!0;return!1}let ee={[pl]:t.FUNC_ADD,[PM]:t.FUNC_SUBTRACT,[FM]:t.FUNC_REVERSE_SUBTRACT};ee[BM]=t.MIN,ee[zM]=t.MAX;let ke={[HM]:t.ZERO,[GM]:t.ONE,[kM]:t.SRC_COLOR,[WM]:t.SRC_ALPHA,[JM]:t.SRC_ALPHA_SATURATE,[ZM]:t.DST_COLOR,[qM]:t.DST_ALPHA,[VM]:t.ONE_MINUS_SRC_COLOR,[XM]:t.ONE_MINUS_SRC_ALPHA,[QM]:t.ONE_MINUS_DST_COLOR,[YM]:t.ONE_MINUS_DST_ALPHA,[KM]:t.CONSTANT_COLOR,[jM]:t.ONE_MINUS_CONSTANT_COLOR,[$M]:t.CONSTANT_ALPHA,[t1]:t.ONE_MINUS_CONSTANT_ALPHA};function Fe(N,Z,q,ot,lt,dt,Ot,Lt,St,Pt){if(N===Ir){if(g===!0)ye(t.BLEND),g=!1;return}if(g===!1)xt(t.BLEND),g=!0;if(N!==IM){if(N!==h||Pt!==U){if(m!==pl||T!==pl)t.blendEquation(t.FUNC_ADD),m=pl,T=pl;if(Pt)switch(N){case Yc:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Kg:t.blendFunc(t.ONE,t.ONE);break;case jg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case $g:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Gt("WebGLState: Invalid blending: ",N);break}else switch(N){case Yc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Kg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case jg:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $g:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",N);break}_=null,x=null,A=null,y=null,M.set(0,0,0),R=0,h=N,U=Pt}return}if(lt=lt||Z,dt=dt||q,Ot=Ot||ot,Z!==m||lt!==T)t.blendEquationSeparate(ee[Z],ee[lt]),m=Z,T=lt;if(q!==_||ot!==x||dt!==A||Ot!==y)t.blendFuncSeparate(ke[q],ke[ot],ke[dt],ke[Ot]),_=q,x=ot,A=dt,y=Ot;if(Lt.equals(M)===!1||St!==R)t.blendColor(Lt.r,Lt.g,Lt.b,St),M.copy(Lt),R=St;h=N,U=!1}function Rn(N,Z){N.side===ys?ye(t.CULL_FACE):xt(t.CULL_FACE);let q=N.side===Vn;if(Z)q=!q;Bn(q),N.blending===Yc&&N.transparent===!1?Fe(Ir):Fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let ot=N.stencilWrite;if(o.setTest(ot),ot)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Sn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function Bn(N){if(C!==N){if(N)t.frontFace(t.CW);else t.frontFace(t.CCW);C=N}}function Te(N){if(N!==LM){if(xt(t.CULL_FACE),N!==z)if(N===Jg)t.cullFace(t.BACK);else if(N===UM)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ye(t.CULL_FACE);z=N}function pn(N){if(N!==X){if(B)t.lineWidth(N);X=N}}function Sn(N,Z,q){if(N){if(xt(t.POLYGON_OFFSET_FILL),D!==Z||Q!==q){if(D=Z,Q=q,r.getReversed())Z=-Z,q=-q;t.polygonOffset(Z,q)}}else ye(t.POLYGON_OFFSET_FILL)}function bn(N){if(N)xt(t.SCISSOR_TEST);else ye(t.SCISSOR_TEST)}function $n(N){if(N===void 0)N=t.TEXTURE0+J-1;if(K!==N)t.activeTexture(N),K=N}function O(N,Z,q){if(q===void 0)if(K===null)q=t.TEXTURE0+J-1;else q=K;let ot=ct[q];if(ot===void 0)ot={type:void 0,texture:void 0},ct[q]=ot;if(ot.type!==N||ot.texture!==Z){if(K!==q)t.activeTexture(q),K=q;t.bindTexture(N,Z||Nt[N]),ot.type=N,ot.texture=Z}}function Zn(){let N=ct[K];if(N!==void 0&&N.type!==void 0)t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function me(){try{t.compressedTexImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ze(){try{t.compressedTexImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function _t(){try{t.texSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function we(){try{t.texSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Bt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function kt(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Mn(){try{t.texStorage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function w(){try{t.texStorage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function b(){try{t.texImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function P(){try{t.texImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function it(N){if(d[N]!==void 0)return d[N];else return t.getParameter(N)}function j(N,Z){if(d[N]!==Z)t.pixelStorei(N,Z),d[N]=Z}function ht(N){if(nt.equals(N)===!1)t.scissor(N.x,N.y,N.z,N.w),nt.copy(N)}function pt(N){if(yt.equals(N)===!1)t.viewport(N.x,N.y,N.z,N.w),yt.copy(N)}function W(N,Z){let q=c.get(Z);if(q===void 0)q=new WeakMap,c.set(Z,q);let ot=q.get(N);if(ot===void 0)ot=t.getUniformBlockIndex(Z,N.name),t.uniformBlockBinding(Z,ot,ot),q.set(N,ot)}function k(N,Z,q){let lt=c.get(Z).get(N);if(l[lt]!==q)t.bindBufferBase(t.UNIFORM_BUFFER,lt,q),l[lt]=q}function rt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},K=null,ct={},u={},l={},p=new WeakMap,v=[],S=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,y=null,M=new Qt(0,0,0),R=0,U=!1,C=null,z=null,X=null,D=null,Q=null,nt.set(0,0,t.canvas.width,t.canvas.height),yt.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:xt,disable:ye,bindFramebuffer:Jt,drawBuffers:qt,useProgram:ve,setBlending:Fe,setMaterial:Rn,setFlipSided:Bn,setCullFace:Te,setLineWidth:pn,setPolygonOffset:Sn,setScissorTest:bn,activeTexture:$n,bindTexture:O,unbindTexture:Zn,compressedTexImage2D:me,compressedTexImage3D:Ze,texImage2D:b,texImage3D:P,pixelStorei:j,getParameter:it,updateUBOMapping:W,uniformBlockBinding:k,texStorage2D:Mn,texStorage3D:w,texSubImage2D:_t,texSubImage3D:we,compressedTexSubImage2D:Bt,compressedTexSubImage3D:kt,scissor:ht,viewport:pt,reset:rt}}function VD(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,f=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,S=new FinalizationRegistry((w)=>v.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function h(w,b){return g?new OffscreenCanvas(w,b):Xc("canvas")}function m(w,b,P){let it=1,j=Mn(w);if(j.width>P||j.height>P)it=P/Math.max(j.width,j.height);if(it<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ht=Math.floor(it*j.width),pt=Math.floor(it*j.height);if(u===void 0)u=h(ht,pt);let W=b?h(ht,pt):u;return W.width=ht,W.height=pt,W.getContext("2d").drawImage(w,0,0,ht,pt),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ht+"x"+pt+")."),W}else{if("data"in w)zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+").");return w}return w}function _(w){return w.generateMipmaps}function x(w){t.generateMipmap(w)}function T(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(w,b,P,it,j,ht=!1){if(w!==null){if(t[w]!==void 0)return t[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pt;if(it){if(pt=e.get("EXT_texture_norm16"),!pt)zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W=b;if(b===t.RED){if(P===t.FLOAT)W=t.R32F;if(P===t.HALF_FLOAT)W=t.R16F;if(P===t.UNSIGNED_BYTE)W=t.R8;if(P===t.UNSIGNED_SHORT&&pt)W=pt.R16_EXT;if(P===t.SHORT&&pt)W=pt.R16_SNORM_EXT}if(b===t.RED_INTEGER){if(P===t.UNSIGNED_BYTE)W=t.R8UI;if(P===t.UNSIGNED_SHORT)W=t.R16UI;if(P===t.UNSIGNED_INT)W=t.R32UI;if(P===t.BYTE)W=t.R8I;if(P===t.SHORT)W=t.R16I;if(P===t.INT)W=t.R32I}if(b===t.RG){if(P===t.FLOAT)W=t.RG32F;if(P===t.HALF_FLOAT)W=t.RG16F;if(P===t.UNSIGNED_BYTE)W=t.RG8;if(P===t.UNSIGNED_SHORT&&pt)W=pt.RG16_EXT;if(P===t.SHORT&&pt)W=pt.RG16_SNORM_EXT}if(b===t.RG_INTEGER){if(P===t.UNSIGNED_BYTE)W=t.RG8UI;if(P===t.UNSIGNED_SHORT)W=t.RG16UI;if(P===t.UNSIGNED_INT)W=t.RG32UI;if(P===t.BYTE)W=t.RG8I;if(P===t.SHORT)W=t.RG16I;if(P===t.INT)W=t.RG32I}if(b===t.RGB_INTEGER){if(P===t.UNSIGNED_BYTE)W=t.RGB8UI;if(P===t.UNSIGNED_SHORT)W=t.RGB16UI;if(P===t.UNSIGNED_INT)W=t.RGB32UI;if(P===t.BYTE)W=t.RGB8I;if(P===t.SHORT)W=t.RGB16I;if(P===t.INT)W=t.RGB32I}if(b===t.RGBA_INTEGER){if(P===t.UNSIGNED_BYTE)W=t.RGBA8UI;if(P===t.UNSIGNED_SHORT)W=t.RGBA16UI;if(P===t.UNSIGNED_INT)W=t.RGBA32UI;if(P===t.BYTE)W=t.RGBA8I;if(P===t.SHORT)W=t.RGBA16I;if(P===t.INT)W=t.RGBA32I}if(b===t.RGB){if(P===t.UNSIGNED_SHORT&&pt)W=pt.RGB16_EXT;if(P===t.SHORT&&pt)W=pt.RGB16_SNORM_EXT;if(P===t.UNSIGNED_INT_5_9_9_9_REV)W=t.RGB9_E5;if(P===t.UNSIGNED_INT_10F_11F_11F_REV)W=t.R11F_G11F_B10F}if(b===t.RGBA){let k=ht?X0:le.getTransfer(j);if(P===t.FLOAT)W=t.RGBA32F;if(P===t.HALF_FLOAT)W=t.RGBA16F;if(P===t.UNSIGNED_BYTE)W=k===Ie?t.SRGB8_ALPHA8:t.RGBA8;if(P===t.UNSIGNED_SHORT&&pt)W=pt.RGBA16_EXT;if(P===t.SHORT&&pt)W=pt.RGBA16_SNORM_EXT;if(P===t.UNSIGNED_SHORT_4_4_4_4)W=t.RGBA4;if(P===t.UNSIGNED_SHORT_5_5_5_1)W=t.RGB5_A1}if(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)e.get("EXT_color_buffer_float");return W}function y(w,b){let P;if(w){if(b===null||b===Ya||b===Pr)P=t.DEPTH24_STENCIL8;else if(b===ta)P=t.DEPTH32F_STENCIL8;else if(b===Kc)P=t.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Ya||b===Pr)P=t.DEPTH_COMPONENT24;else if(b===ta)P=t.DEPTH_COMPONENT32F;else if(b===Kc)P=t.DEPTH_COMPONENT16;return P}function M(w,b){if(_(w)===!0||w.isFramebufferTexture&&w.minFilter!==Xa&&w.minFilter!==zi)return Math.log2(Math.max(b.width,b.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return b.mipmaps.length;else return 1}function R(w){let b=new WeakRef(w);i.get(w).__ref=b,v.add(b),S.register(w,b,b)}function U(w){let b=i.get(w).__ref;if(b===void 0)return;v.delete(b),S.unregister(b)}function C(w){X(w.target)}function z(w){D(w.target)}function X(w){if(w.removeEventListener("dispose",C),U(w),J(w),w.isVideoTexture)f.delete(w);if(w.isHTMLTexture)d.delete(w)}function D(w){w.removeEventListener("dispose",z),U(w),ft(w)}function Q(){for(let w of v){let b=w.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)D(b);else X(b)}v.clear(),d.clear()}function J(w){let b=i.get(w);if(b.__webglInit===void 0)return;let P=w.source,it=p.get(P);if(it){let j=it[b.__cacheKey];if(j.usedTimes--,j.usedTimes===0)B(w);if(Object.keys(it).length===0)p.delete(P)}i.remove(w)}function B(w){let b=i.get(w);t.deleteTexture(b.__webglTexture);let P=w.source,it=p.get(P);delete it[b.__cacheKey],r.memory.textures--}function ft(w){let b=i.get(w);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let P=w.depthTexture;if(P&&P.renderTarget===w)X(P);if(w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ht=0;ht<b.__webglFramebuffer[j].length;ht++)t.deleteFramebuffer(b.__webglFramebuffer[j][ht]);else t.deleteFramebuffer(b.__webglFramebuffer[j]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)t.deleteFramebuffer(b.__webglFramebuffer[j]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let j=0;j<b.__webglColorRenderbuffer.length;j++)if(b.__webglColorRenderbuffer[j])t.deleteRenderbuffer(b.__webglColorRenderbuffer[j])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=w.textures;for(let j=0,ht=it.length;j<ht;j++){let pt=i.get(it[j]);if(pt.__webglTexture)t.deleteTexture(pt.__webglTexture),r.memory.textures--;i.remove(it[j])}i.remove(w)}let Y=0;function K(){Y=0}function ct(){return Y}function ut(w){Y=w}function V(){let w=Y;if(w>=s.maxTextures)zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return Y+=1,w}function nt(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function yt(w,b){let P=i.get(w);if(w.isVideoTexture)Bt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&P.__version!==w.version){let it=w.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Rn(P,w,b);return}}else if(w.isExternalTexture)P.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,P.__webglTexture,t.TEXTURE0+b)}function Ft(w,b){let P=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){Rn(P,w,b);return}else if(w.isExternalTexture)P.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,P.__webglTexture,t.TEXTURE0+b)}function Nt(w,b){let P=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){Rn(P,w,b);return}n.bindTexture(t.TEXTURE_3D,P.__webglTexture,t.TEXTURE0+b)}function xt(w,b){let P=i.get(w);if(w.version>0&&P.__version!==w.version){Bn(P,w,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+b)}let ye={[h1]:t.REPEAT,[Ff]:t.CLAMP_TO_EDGE,[f1]:t.MIRRORED_REPEAT},Jt={[Xa]:t.NEAREST,[d1]:t.NEAREST_MIPMAP_NEAREST,[Jc]:t.NEAREST_MIPMAP_LINEAR,[zi]:t.LINEAR,[Bf]:t.LINEAR_MIPMAP_NEAREST,[qa]:t.LINEAR_MIPMAP_LINEAR},qt={[M1]:t.NEVER,[Z0]:t.ALWAYS,[E1]:t.LESS,[q0]:t.LEQUAL,[T1]:t.EQUAL,[Y0]:t.GEQUAL,[w1]:t.GREATER,[A1]:t.NOTEQUAL};function ve(w,b){if(b.type===ta&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zi||b.magFilter===Bf||b.magFilter===Jc||b.magFilter===qa||b.minFilter===zi||b.minFilter===Bf||b.minFilter===Jc||b.minFilter===qa))zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(w,t.TEXTURE_WRAP_S,ye[b.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,ye[b.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,ye[b.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,Jt[b.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,Jt[b.minFilter]),b.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,qt[b.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xa)return;if(b.minFilter!==Jc&&b.minFilter!==qa)return;if(b.type===ta&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ee(w,b){let P=!1;if(w.__webglInit===void 0)w.__webglInit=!0,b.addEventListener("dispose",C),R(b);let it=b.source,j=p.get(it);if(j===void 0)j={},p.set(it,j);let ht=nt(b);if(ht!==w.__cacheKey){if(j[ht]===void 0)j[ht]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,P=!0;j[ht].usedTimes++;let pt=j[w.__cacheKey];if(pt!==void 0){if(j[w.__cacheKey].usedTimes--,pt.usedTimes===0)B(b)}w.__cacheKey=ht,w.__webglTexture=j[ht].texture}return P}function ke(w,b,P){return Math.floor(Math.floor(w/P)/b)}function Fe(w,b,P,it){let ht=w.updateRanges;if(ht.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,P,it,b.data);else{ht.sort((N,Z)=>N.start-Z.start);let pt=0;for(let N=1;N<ht.length;N++){let Z=ht[pt],q=ht[N],ot=Z.start+Z.count,lt=ke(q.start,b.width,4),dt=ke(Z.start,b.width,4);if(q.start<=ot+1&&lt===dt&&ke(q.start+q.count-1,b.width,4)===lt)Z.count=Math.max(Z.count,q.start+q.count-Z.start);else++pt,ht[pt]=q}ht.length=pt+1;let W=n.getParameter(t.UNPACK_ROW_LENGTH),k=n.getParameter(t.UNPACK_SKIP_PIXELS),rt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let N=0,Z=ht.length;N<Z;N++){let q=ht[N],ot=Math.floor(q.start/4),lt=Math.ceil(q.count/4),dt=ot%b.width,Ot=Math.floor(ot/b.width),Lt=lt,St=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ot),n.texSubImage2D(t.TEXTURE_2D,0,dt,Ot,Lt,1,P,it,b.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,W),n.pixelStorei(t.UNPACK_SKIP_PIXELS,k),n.pixelStorei(t.UNPACK_SKIP_ROWS,rt)}}function Rn(w,b,P){let it=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)it=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)it=t.TEXTURE_3D;let j=ee(w,b),ht=b.source;n.bindTexture(it,w.__webglTexture,t.TEXTURE0+P);let pt=i.get(ht);if(ht.version!==pt.__version||j===!0){if(n.activeTexture(t.TEXTURE0+P),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let St=le.getPrimaries(le.workingColorSpace),Pt=b.colorSpace===Br?null:le.getPrimaries(b.colorSpace),Yt=b.colorSpace===Br||St===Pt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let k=m(b.image,!1,s.maxTextureSize);k=kt(b,k);let rt=a.convert(b.format,b.colorSpace),N=a.convert(b.type),Z=A(b.internalFormat,rt,N,b.normalized,b.colorSpace,b.isVideoTexture);ve(it,b);let q,ot=b.mipmaps,lt=b.isVideoTexture!==!0,dt=pt.__version===void 0||j===!0,Ot=ht.dataReady,Lt=M(b,k);if(b.isDepthTexture){if(Z=y(b.format===Za,b.type),dt)if(lt)n.texStorage2D(t.TEXTURE_2D,1,Z,k.width,k.height);else n.texImage2D(t.TEXTURE_2D,0,Z,k.width,k.height,0,rt,N,null)}else if(b.isDataTexture)if(ot.length>0){if(lt&&dt)n.texStorage2D(t.TEXTURE_2D,Lt,Z,ot[0].width,ot[0].height);for(let St=0,Pt=ot.length;St<Pt;St++)if(q=ot[St],lt){if(Ot)n.texSubImage2D(t.TEXTURE_2D,St,0,0,q.width,q.height,rt,N,q.data)}else n.texImage2D(t.TEXTURE_2D,St,Z,q.width,q.height,0,rt,N,q.data);b.generateMipmaps=!1}else if(lt){if(dt)n.texStorage2D(t.TEXTURE_2D,Lt,Z,k.width,k.height);if(Ot)Fe(b,k,rt,N)}else n.texImage2D(t.TEXTURE_2D,0,Z,k.width,k.height,0,rt,N,k.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(lt&&dt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,Z,ot[0].width,ot[0].height,k.depth);for(let St=0,Pt=ot.length;St<Pt;St++)if(q=ot[St],b.format!==ea)if(rt!==null)if(lt){if(Ot)if(b.layerUpdates.size>0){let Yt=xy(q.width,q.height,b.format,b.type);for(let bt of b.layerUpdates){let ge=q.data.subarray(bt*Yt/q.data.BYTES_PER_ELEMENT,(bt+1)*Yt/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,bt,q.width,q.height,1,rt,ge)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,0,q.width,q.height,k.depth,rt,q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,St,Z,q.width,q.height,k.depth,0,q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(Ot)n.texSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,0,q.width,q.height,k.depth,rt,N,q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,St,Z,q.width,q.height,k.depth,0,rt,N,q.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(lt&&dt)n.texStorage2D(t.TEXTURE_2D,Lt,Z,ot[0].width,ot[0].height);for(let St=0,Pt=ot.length;St<Pt;St++)if(q=ot[St],b.format!==ea)if(rt!==null)if(lt){if(Ot)n.compressedTexSubImage2D(t.TEXTURE_2D,St,0,0,q.width,q.height,rt,q.data)}else n.compressedTexImage2D(t.TEXTURE_2D,St,Z,q.width,q.height,0,q.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(Ot)n.texSubImage2D(t.TEXTURE_2D,St,0,0,q.width,q.height,rt,N,q.data)}else n.texImage2D(t.TEXTURE_2D,St,Z,q.width,q.height,0,rt,N,q.data)}else if(b.isDataArrayTexture)if(lt){if(dt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,Z,k.width,k.height,k.depth);if(Ot)if(b.layerUpdates.size>0){let St=xy(k.width,k.height,b.format,b.type);for(let Pt of b.layerUpdates){let Yt=k.data.subarray(Pt*St/k.data.BYTES_PER_ELEMENT,(Pt+1)*St/k.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Pt,k.width,k.height,1,rt,N,Yt)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,rt,N,k.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Z,k.width,k.height,k.depth,0,rt,N,k.data);else if(b.isData3DTexture)if(lt){if(dt)n.texStorage3D(t.TEXTURE_3D,Lt,Z,k.width,k.height,k.depth);if(Ot)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,rt,N,k.data)}else n.texImage3D(t.TEXTURE_3D,0,Z,k.width,k.height,k.depth,0,rt,N,k.data);else if(b.isFramebufferTexture){if(dt)if(lt)n.texStorage2D(t.TEXTURE_2D,Lt,Z,k.width,k.height);else{let St=k.width,Pt=k.height;for(let Yt=0;Yt<Lt;Yt++)n.texImage2D(t.TEXTURE_2D,Yt,Z,St,Pt,0,rt,N,null),St>>=1,Pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){let St=t.canvas;if(!St.hasAttribute("layoutsubtree"))St.setAttribute("layoutsubtree","true");if(k.parentNode!==St){St.appendChild(k),d.add(b),St.onpaint=(Pt)=>{let Yt=Pt.changedElements;for(let bt of d)if(Yt.includes(bt.image))bt.needsUpdate=!0},St.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,k);else{let{RGBA:Yt,RGBA:bt,UNSIGNED_BYTE:ge}=t;t.texElementImage2D(t.TEXTURE_2D,0,Yt,bt,ge,k)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ot.length>0){if(lt&&dt){let St=Mn(ot[0]);n.texStorage2D(t.TEXTURE_2D,Lt,Z,St.width,St.height)}for(let St=0,Pt=ot.length;St<Pt;St++)if(q=ot[St],lt){if(Ot)n.texSubImage2D(t.TEXTURE_2D,St,0,0,rt,N,q)}else n.texImage2D(t.TEXTURE_2D,St,Z,rt,N,q);b.generateMipmaps=!1}else if(lt){if(dt){let St=Mn(k);n.texStorage2D(t.TEXTURE_2D,Lt,Z,St.width,St.height)}if(Ot)n.texSubImage2D(t.TEXTURE_2D,0,0,0,rt,N,k)}else n.texImage2D(t.TEXTURE_2D,0,Z,rt,N,k);if(_(b)&&b.mipmapsAutoUpdate===!0)x(it);if(pt.__version=ht.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function Bn(w,b,P){if(b.image.length!==6)return;let it=ee(w,b),j=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+P);let ht=i.get(j);if(j.version!==ht.__version||it===!0){n.activeTexture(t.TEXTURE0+P);let pt=le.getPrimaries(le.workingColorSpace),W=b.colorSpace===Br?null:le.getPrimaries(b.colorSpace),k=b.colorSpace===Br||pt===W?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let rt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,Z=[];for(let bt=0;bt<6;bt++){if(!rt&&!N)Z[bt]=m(b.image[bt],!0,s.maxCubemapSize);else Z[bt]=N?b.image[bt].image:b.image[bt];Z[bt]=kt(b,Z[bt])}let q=Z[0],ot=a.convert(b.format,b.colorSpace),lt=a.convert(b.type),dt=A(b.internalFormat,ot,lt,b.normalized,b.colorSpace),Ot=b.isVideoTexture!==!0,Lt=ht.__version===void 0||it===!0,St=j.dataReady,Pt=M(b,q);ve(t.TEXTURE_CUBE_MAP,b);let Yt;if(b.isDepthTexture){if(dt=y(b.format===Za,b.type),Lt)if(Ot)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let bt=0;bt<6;bt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,q.width,q.height,0,ot,lt,null)}else if(rt){if(Ot&&Lt)n.texStorage2D(t.TEXTURE_CUBE_MAP,Pt,dt,q.width,q.height);for(let bt=0;bt<6;bt++){Yt=Z[bt].mipmaps;for(let ge=0;ge<Yt.length;ge++){let vt=Yt[ge];if(b.format!==ea)if(ot!==null)if(Ot){if(St)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge,0,0,vt.width,vt.height,ot,vt.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge,dt,vt.width,vt.height,0,vt.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ot){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge,0,0,vt.width,vt.height,ot,lt,vt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge,dt,vt.width,vt.height,0,ot,lt,vt.data)}}}else{if(Yt=b.mipmaps,Ot&&Lt){if(Yt.length>0)Pt++;let bt=Mn(Z[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Pt,dt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(N){if(Ot){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Z[bt].width,Z[bt].height,ot,lt,Z[bt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,Z[bt].width,Z[bt].height,0,ot,lt,Z[bt].data);for(let ge=0;ge<Yt.length;ge++){let an=Yt[ge].image[bt].image;if(Ot){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge+1,0,0,an.width,an.height,ot,lt,an.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge+1,dt,an.width,an.height,0,ot,lt,an.data)}}else{if(Ot){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ot,lt,Z[bt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,ot,lt,Z[bt]);for(let ge=0;ge<Yt.length;ge++){let vt=Yt[ge];if(Ot){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge+1,0,0,ot,lt,vt.image[bt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ge+1,dt,ot,lt,vt.image[bt])}}}if(_(b)&&b.mipmapsAutoUpdate===!0)x(t.TEXTURE_CUBE_MAP);if(ht.__version=j.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function Te(w,b,P,it,j,ht){let pt=a.convert(P.format,P.colorSpace),W=a.convert(P.type),k=A(P.internalFormat,pt,W,P.normalized,P.colorSpace),rt=i.get(b),N=i.get(P);if(N.__renderTarget=b,!rt.__hasExternalTextures){let Z=Math.max(1,b.width>>ht),q=Math.max(1,b.height>>ht);if(j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY)n.texImage3D(j,ht,k,Z,q,b.depth,0,pt,W,null);else n.texImage2D(j,ht,k,Z,q,0,pt,W,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,w),we(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,it,j,N.__webglTexture,0,_t(b));else if(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,it,j,N.__webglTexture,ht);n.bindFramebuffer(t.FRAMEBUFFER,null)}function pn(w,b,P){if(t.bindRenderbuffer(t.RENDERBUFFER,w),b.depthBuffer){let it=b.depthTexture,j=it&&it.isDepthTexture?it.type:null,ht=y(b.stencilBuffer,j),pt=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(we(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(b),ht,b.width,b.height);else if(P)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(b),ht,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ht,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,pt,t.RENDERBUFFER,w)}else{let it=b.textures;for(let j=0;j<it.length;j++){let ht=it[j],pt=a.convert(ht.format,ht.colorSpace),W=a.convert(ht.type),k=A(ht.internalFormat,pt,W,ht.normalized,ht.colorSpace);if(we(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(b),k,b.width,b.height);else if(P)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(b),k,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,k,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Sn(w,b,P){let it=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(b.depthTexture);j.__renderTarget=b;let ht=it?b.depthTexture.image[0]:b.depthTexture.image;if(!j.__webglTexture||ht.width!==b.width||ht.height!==b.height)ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0;if(it)xt(b.depthTexture,0);else yt(b.depthTexture,0);let pt=j.__webglTexture,W=_t(b),k=it?t.TEXTURE_CUBE_MAP_POSITIVE_X+P:t.TEXTURE_2D,rt=b.depthTexture.format===Za?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===gl)if(we(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,rt,k,pt,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,rt,k,pt,0);else if(b.depthTexture.format===Za)if(we(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,rt,k,pt,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,rt,k,pt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(w){let b=i.get(w),P=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let it=w.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(it){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=it}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(P)for(let it=0;it<6;it++)Sn(b.__webglFramebuffer[it],w,it);else if(w.texture.mipmaps.length>0)Sn(b.__webglFramebuffer[0],w,0);else Sn(b.__webglFramebuffer,w,0);else if(P){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=t.createRenderbuffer(),pn(b.__webglDepthbuffer[it],w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[it];t.bindRenderbuffer(t.RENDERBUFFER,ht),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,ht)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),pn(b.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ht),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,ht)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function $n(w,b,P){let it=i.get(w);if(b!==void 0)Te(it.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(P!==void 0)bn(w)}function O(w){let b=w.texture,P=i.get(w),it=i.get(b);w.addEventListener("dispose",z),R(w);let j=w.textures,ht=w.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(!pt){if(it.__webglTexture===void 0)it.__webglTexture=t.createTexture();it.__version=b.version,r.memory.textures++}if(ht){P.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps.length>0){P.__webglFramebuffer[W]=[];for(let k=0;k<b.mipmaps.length;k++)P.__webglFramebuffer[W][k]=t.createFramebuffer()}else P.__webglFramebuffer[W]=t.createFramebuffer()}else{if(b.mipmaps.length>0){P.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)P.__webglFramebuffer[W]=t.createFramebuffer()}else P.__webglFramebuffer=t.createFramebuffer();if(pt)for(let W=0,k=j.length;W<k;W++){let rt=i.get(j[W]);if(rt.__webglTexture===void 0)rt.__webglTexture=t.createTexture(),r.memory.textures++}if(w.samples>0&&we(w)===!1){P.__webglMultisampledFramebuffer=t.createFramebuffer(),P.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let W=0;W<j.length;W++){let k=j[W];P.__webglColorRenderbuffer[W]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,P.__webglColorRenderbuffer[W]);let rt=a.convert(k.format,k.colorSpace),N=a.convert(k.type),Z=A(k.internalFormat,rt,N,k.normalized,k.colorSpace,w.isXRRenderTarget===!0),q=_t(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,Z,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.RENDERBUFFER,P.__webglColorRenderbuffer[W])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)P.__webglDepthRenderbuffer=t.createRenderbuffer(),pn(P.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ht){n.bindTexture(t.TEXTURE_CUBE_MAP,it.__webglTexture),ve(t.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)Te(P.__webglFramebuffer[W][k],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,k);else Te(P.__webglFramebuffer[W],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);if(_(b))x(t.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(pt){for(let W=0,k=j.length;W<k;W++){let rt=j[W],N=i.get(rt),Z=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)Z=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,N.__webglTexture),ve(Z,rt),Te(P.__webglFramebuffer,w,rt,t.COLOR_ATTACHMENT0+W,Z,0),_(rt))x(Z)}n.unbindTexture()}else{let W=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)W=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(W,it.__webglTexture),ve(W,b),b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)Te(P.__webglFramebuffer[k],w,b,t.COLOR_ATTACHMENT0,W,k);else Te(P.__webglFramebuffer,w,b,t.COLOR_ATTACHMENT0,W,0);if(_(b))x(W);else if(b.mipmaps.length>0)t.texParameteri(W,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)bn(w)}function Zn(w){let b=w.textures;for(let P=0,it=b.length;P<it;P++){let j=b[P];if(_(j)&&j.mipmapsAutoUpdate===!0){let ht=T(w),pt=i.get(j).__webglTexture;n.bindTexture(ht,pt),x(ht),n.unbindTexture()}}}let me=[];function Ze(w){if(w.samples>0){if(we(w)===!1){let{textures:b,width:P,height:it}=w,j=t.COLOR_BUFFER_BIT,ht=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pt=i.get(w),W=b.length>1;if(W)for(let rt=0;rt<b.length;rt++)n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+rt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+rt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let rt=0;rt<b.length;rt++){if(w.resolveDepthBuffer){if(w.depthBuffer)j|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)j|=t.STENCIL_BUFFER_BIT}if(W){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pt.__webglColorRenderbuffer[rt]);let N=i.get(b[rt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}if(t.blitFramebuffer(0,0,P,it,0,0,P,it,j,t.NEAREST),l===!0){if(me.length=0,me.push(t.COLOR_ATTACHMENT0+rt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)me.push(ht);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,me)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),W)for(let rt=0;rt<b.length;rt++){n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+rt,t.RENDERBUFFER,pt.__webglColorRenderbuffer[rt]);let N=i.get(b[rt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+rt,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function _t(w){return Math.min(s.maxSamples,w.samples)}function we(w){let b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(w){let b=r.render.frame;if(f.get(w)!==b)f.set(w,b),w.update()}function kt(w,b){let{colorSpace:P,format:it,type:j}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return b;if(P!==W0&&P!==Br)if(le.getTransfer(P)===Ie){if(it!==ea||j!==ji)zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Gt("WebGLTextures: Unsupported texture color space:",P);return b}function Mn(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=V,this.resetTextureUnits=K,this.getTextureUnits=ct,this.setTextureUnits=ut,this.setTexture2D=yt,this.setTexture2DArray=Ft,this.setTexture3D=Nt,this.setTextureCube=xt,this.rebindTextures=$n,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Zn,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=we,this.dispose=Q}function WD(t,e){function n(i,s=Br){let a,r=le.getTransfer(s);if(i===ji)return t.UNSIGNED_BYTE;if(i===l0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===c0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===g1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===y1)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===p1)return t.BYTE;if(i===m1)return t.SHORT;if(i===Kc)return t.UNSIGNED_SHORT;if(i===o0)return t.INT;if(i===Ya)return t.UNSIGNED_INT;if(i===ta)return t.FLOAT;if(i===_s)return t.HALF_FLOAT;if(i===v1)return t.ALPHA;if(i===_1)return t.RGB;if(i===ea)return t.RGBA;if(i===gl)return t.DEPTH_COMPONENT;if(i===Za)return t.DEPTH_STENCIL;if(i===x1)return t.RED;if(i===u0)return t.RED_INTEGER;if(i===Fr)return t.RG;if(i===h0)return t.RG_INTEGER;if(i===f0)return t.RGBA_INTEGER;if(i===zf||i===Hf||i===Gf||i===kf)if(r===Ie)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===zf)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hf)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gf)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kf)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===zf)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hf)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gf)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kf)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===d0||i===p0||i===m0||i===g0)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===d0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===p0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===m0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===g0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===y0||i===v0||i===_0||i===x0||i===S0||i===Vf||i===b0)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===y0||i===v0)return r===Ie?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===_0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===x0)return a.COMPRESSED_R11_EAC;if(i===S0)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Vf)return a.COMPRESSED_RG11_EAC;if(i===b0)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===M0||i===E0||i===T0||i===w0||i===A0||i===R0||i===C0||i===N0||i===D0||i===L0||i===U0||i===O0||i===I0||i===P0)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===M0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===E0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===T0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===w0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===A0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===R0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===C0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===N0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===D0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===L0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===U0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===O0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===I0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===P0)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===F0||i===B0||i===z0)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===F0)return r===Ie?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===B0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===z0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===H0||i===G0||i===Wf||i===k0)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===H0)return a.COMPRESSED_RED_RGTC1_EXT;if(i===G0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===k0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Pr)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var XD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qD=`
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

}`;class ME{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new nd(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new ra({vertexShader:XD,fragmentShader:qD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new au(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EE extends na{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,c=null,f=null,d=null,u=null,p=null,v=typeof XRWebGLBinding<"u",S=new ME,g={},h=e.getContextAttributes(),m=null,_=null,x=[],T=[],A=new ce,y=null,M=null,R=new jn;R.viewport=new Ye;let U=new jn;U.viewport=new Ye;let C=[R,U],z=new yy,X=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let nt=x[V];if(nt===void 0)nt=new tu,x[V]=nt;return nt.getTargetRaySpace()},this.getControllerGrip=function(V){let nt=x[V];if(nt===void 0)nt=new tu,x[V]=nt;return nt.getGripSpace()},this.getHand=function(V){let nt=x[V];if(nt===void 0)nt=new tu,x[V]=nt;return nt.getHandSpace()};function Q(V){let nt=T.indexOf(V.inputSource);if(nt===-1)return;let yt=x[nt];if(yt!==void 0)yt.update(V.inputSource,V.frame,l||a),yt.dispatchEvent({type:V.type,data:V.inputSource})}function J(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",B);for(let V=0;V<x.length;V++){let nt=T[V];if(nt===null)continue;T[V]=null,x[V].disconnect(nt)}X=null,D=null,S.reset();for(let V in g)delete g[V];if(t.setRenderTarget(m),u=null,d=null,f=null,i=null,_=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),M!==null){let V=M.camera;V.fov=M.fov,V.zoom=M.zoom,V.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){if(s=V,n.isPresenting===!0)zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){if(r=V,n.isPresenting===!0)zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(f===null&&v)f=new XRWebGLBinding(i,e);return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",J),i.addEventListener("inputsourceschange",B),h.xrCompatible!==!0)await e.makeXRCompatible();if(y=t.getPixelRatio(),t.getSize(A),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let yt={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Hi(u.framebufferWidth,u.framebufferHeight,{format:ea,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt=null,Ft=null,Nt=null;if(h.depth)Nt=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=h.stencil?Za:gl,Ft=h.stencil?Pr:Ya;let xt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(xt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Hi(d.textureWidth,d.textureHeight,{format:ea,type:ji,depthTexture:new Qa(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function B(V){for(let nt=0;nt<V.removed.length;nt++){let yt=V.removed[nt],Ft=T.indexOf(yt);if(Ft>=0)T[Ft]=null,x[Ft].disconnect(yt)}for(let nt=0;nt<V.added.length;nt++){let yt=V.added[nt],Ft=T.indexOf(yt);if(Ft===-1){for(let xt=0;xt<x.length;xt++)if(xt>=T.length){T.push(yt),Ft=xt;break}else if(T[xt]===null){T[xt]=yt,Ft=xt;break}if(Ft===-1)break}let Nt=x[Ft];if(Nt)Nt.connect(yt)}}function ft(V,nt){if(nt===null)V.matrixWorld.copy(V.matrix);else V.matrixWorld.multiplyMatrices(nt.matrixWorld,V.matrix);V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let{near:nt,far:yt}=V;if(S.texture!==null){if(S.depthNear>0)nt=S.depthNear;if(S.depthFar>0)yt=S.depthFar}if(z.near=U.near=R.near=nt,z.far=U.far=R.far=yt,X!==z.near||D!==z.far)i.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,D=z.far;z.layers.mask=V.layers.mask|6,R.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let Ft=V.parent,Nt=z.cameras;ft(z,Ft);for(let xt=0;xt<Nt.length;xt++)ft(Nt[xt],Ft);if(z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&V.isPerspectiveCamera)M={camera:V,fov:V.fov,zoom:V.zoom};Y(V,z,Ft)};function Y(V,nt,yt){if(yt===null)V.matrix.copy(nt.matrixWorld);else V.matrix.copy(yt.matrixWorld),V.matrix.invert(),V.matrix.multiply(nt.matrixWorld);if(V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(nt.projectionMatrix),V.projectionMatrixInverse.copy(nt.projectionMatrixInverse),V.isPerspectiveCamera)V.fov=Df*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(V){if(o=V,d!==null)d.fixedFoveation=V;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=V},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(z)},this.getCameraTexture=function(V){return g[V]};let K=null;function ct(V,nt){if(c=nt.getViewerPose(l||a),p=nt,c!==null){let yt=c.views;if(u!==null)t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_);let Ft=!1;if(yt.length!==z.cameras.length)z.cameras.length=0,Ft=!0;for(let Jt=0;Jt<yt.length;Jt++){let qt=yt[Jt],ve=null;if(u!==null)ve=u.getViewport(qt);else{let ke=f.getViewSubImage(d,qt);if(ve=ke.viewport,Jt===0)t.setRenderTargetTextures(_,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(_)}let ee=C[Jt];if(ee===void 0)ee=new jn,ee.layers.enable(Jt),ee.viewport=new Ye,C[Jt]=ee;if(ee.matrix.fromArray(qt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(qt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ve.x,ve.y,ve.width,ve.height),Jt===0)z.matrix.copy(ee.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(Ft===!0)z.cameras.push(ee)}let Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Jt=f.getDepthInformation(yt[0]);if(Jt&&Jt.isValid&&Jt.texture)S.init(Jt,i.renderState)}if(Nt&&Nt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Jt=0;Jt<yt.length;Jt++){let qt=yt[Jt].camera;if(qt){let ve=g[qt];if(!ve)ve=new nd,g[qt]=ve;let ee=f.getCameraImage(qt);ve.sourceTexture=ee}}}}for(let yt=0;yt<x.length;yt++){let Ft=T[yt],Nt=x[yt];if(Ft!==null&&Nt!==void 0)Nt.update(Ft,nt,l||a)}if(K)K(V,nt);if(nt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:nt});p=null}let ut=new lE;ut.setAnimationLoop(ct),this.setAnimationLoop=function(V){K=V},this.dispose=function(){}}}var YD=new De,TE=new Wt;TE.set(-1,0,0,0,1,0,0,0,1);function ZD(t,e){function n(g,h){if(g.matrixAutoUpdate===!0)g.updateMatrix();h.value.copy(g.matrix)}function i(g,h){if(h.color.getRGB(g.fogColor.value,iy(t)),h.isFog)g.fogNear.value=h.near,g.fogFar.value=h.far;else if(h.isFogExp2)g.fogDensity.value=h.density}function s(g,h,m,_,x){if(h.isNodeMaterial)h.uniformsNeedUpdate=!1;else if(h.isMeshBasicMaterial)a(g,h);else if(h.isMeshLambertMaterial){if(a(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshToonMaterial)a(g,h),d(g,h);else if(h.isMeshPhongMaterial){if(a(g,h),f(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshStandardMaterial){if(a(g,h),u(g,h),h.isMeshPhysicalMaterial)p(g,h,x)}else if(h.isMeshMatcapMaterial)a(g,h),v(g,h);else if(h.isMeshDepthMaterial)a(g,h);else if(h.isMeshDistanceMaterial)a(g,h),S(g,h);else if(h.isMeshNormalMaterial)a(g,h);else if(h.isLineBasicMaterial){if(r(g,h),h.isLineDashedMaterial)o(g,h)}else if(h.isPointsMaterial)l(g,h,m,_);else if(h.isSpriteMaterial)c(g,h);else if(h.isShadowMaterial)g.color.value.copy(h.color),g.opacity.value=h.opacity;else if(h.isShaderMaterial)h.uniformsNeedUpdate=!1}function a(g,h){if(g.opacity.value=h.opacity,h.color)g.diffuse.value.copy(h.color);if(h.emissive)g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity);if(h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.bumpMap){if(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Vn)g.bumpScale.value*=-1}if(h.normalMap){if(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Vn)g.normalScale.value.negate()}if(h.displacementMap)g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias;if(h.emissiveMap)g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform);if(h.specularMap)g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest;let m=e.get(h),{envMap:_,envMapRotation:x}=m;if(_){if(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(YD.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(TE);g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio}if(h.lightMap)g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform);if(h.aoMap)g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform)}function r(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map)g.map.value=h.map,n(h.map,g.mapTransform)}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,_){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=_*0.5,h.map)g.map.value=h.map,n(h.map,g.uvTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function c(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,0.0001)}function d(g,h){if(h.gradientMap)g.gradientMap.value=h.gradientMap}function u(g,h){if(g.metalness.value=h.metalness,h.metalnessMap)g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=h.roughness,h.roughnessMap)g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform);if(h.envMap)g.envMapIntensity.value=h.envMapIntensity}function p(g,h,m){if(g.ior.value=h.ior,h.diffuseRoughness>0){if(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap)g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(h.sheen>0){if(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap)g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform);if(h.sheenRoughnessMap)g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(h.clearcoat>0){if(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap)g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform);if(h.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(h.clearcoatNormalMap){if(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vn)g.clearcoatNormalScale.value.negate()}}if(h.dispersion>0)g.dispersion.value=h.dispersion;if(h.retroreflectivity>0)g.retroreflectivity.value=h.retroreflectivity;if(h.iridescence>0){if(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap)g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform);if(h.iridescenceThicknessMap)g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(h.transmission>0){if(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap)g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=h.thickness,h.thicknessMap)g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)}if(h.anisotropy>0){if(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap)g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap)g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform);if(h.specularIntensityMap)g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform)}function v(g,h){if(h.matcap)g.matcap.value=h.matcap}function S(g,h){let m=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function QD(t,e,n,i){let s={},a={};function r(m,_){let x=_.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,_){let x=s[m.id];if(x===void 0)v(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g);let T=_.program;i.updateUBOMapping(m,T);let A=e.render.frame;if(a[m.id]!==A)c(m),a[m.id]=A}function l(m){let _=t.createBuffer(),{__size:x,usage:T}=m;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,x,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],{uniforms:x,__cache:T}=m;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,y=x.length;A<y;A++){let M=x[A];if(Array.isArray(M))for(let R=0,U=M.length;R<U;R++)f(M[R],A,R,T);else f(M,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,_,x,T){if(u(m,_,x,T)===!0){let{__offset:A,value:y}=m;if(Array.isArray(y)){let M=0;for(let R=0;R<y.length;R++){let U=y[R],C=S(U,!0);d(U,m.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function d(m,_,x){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(m.isMatrix3)_[x]=m.elements[0],_[x+1]=m.elements[1],_[x+2]=m.elements[2],_[x+3]=0,_[x+4]=m.elements[3],_[x+5]=m.elements[4],_[x+6]=m.elements[5],_[x+7]=0,_[x+8]=m.elements[6],_[x+9]=m.elements[7],_[x+10]=m.elements[8],_[x+11]=0;else if(ArrayBuffer.isView(m))_.set(m.subarray(0,_.length-x),x);else m.toArray(_,x)}function u(m,_,x,T){let A=m.value,y=_+"_"+x;if(Array.isArray(A)){if(T[y]===void 0)T[y]=[];let M=T[y],R=!1;for(let U=0;U<A.length;U++)if(p(A[U],M,U)===!0)R=!0;return R}return p(A,T,y)}function p(m,_,x){if(_[x]===void 0){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(ArrayBuffer.isView(m))_[x]=m.slice();else _[x]=m.clone();return!0}else{let T=_[x];if(typeof m==="number"||typeof m==="boolean"){if(T!==m)return _[x]=m,!0}else if(ArrayBuffer.isView(m))return!0;else if(T.equals(m)===!1)return T.copy(m),!0}return!1}function v(m){let _=m.uniforms,x=0,T=16;for(let y=0,M=_.length;y<M;y++){let R=Array.isArray(_[y])?_[y]:[_[y]];for(let U=0,C=R.length;U<C;U++){let z=R[U],X=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(_[y])||Array.isArray(z.value),Q=x;for(let B=0,ft=X.length;B<ft;B++){let Y=X[B],K=S(Y,D),ct=x%T,ut=ct%K.boundary,V=ct+ut;if(x+=ut,V!==0&&T-V<K.storage)x+=T-V;if(B===0)Q=x;x+=K.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((x-Q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Q}}let A=x%T;if(A>0)x+=T-A;return m.__size=x,m.__cache={},this}function S(m,_){let x={boundary:0,storage:0};if(typeof m==="number"||typeof m==="boolean")x.boundary=4,x.storage=4;else if(m.isVector2)x.boundary=8,x.storage=8;else if(m.isVector3||m.isColor)x.boundary=16,x.storage=12;else if(m.isVector4)x.boundary=16,x.storage=16;else if(m.isMatrix3)x.boundary=16,x.storage=48;else if(m.isMatrix4)x.boundary=16,x.storage=64;else if(m.isTexture)zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(m))x.boundary=16,x.storage=m.byteLength;else zt("WebGLRenderer: Unsupported uniform value type.",m);if(_===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function g(m){let _=m.target;_.removeEventListener("dispose",g),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function h(){for(let m in s)t.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var JD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function KD(){if(Ms===null)Ms=new Qf(JD,16,16,Fr,_s),Ms.name="DFG_LUT",Ms.minFilter=zi,Ms.magFilter=zi,Ms.wrapS=Ff,Ms.wrapT=Ff,Ms.generateMipmaps=!1,Ms.needsUpdate=!0;return Ms}class Ey{constructor(t={}){let{canvas:e=R1(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ji}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=u,S=new Set([f0,h0,u0]),g=new Set([ji,Ya,Kc,Pr,l0,c0]),h=new Uint32Array(4),m=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},x=null,T=null,A=[],y=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,C=null,z=null,X=null,D=null;this._outputColorSpace=b1;let Q=0,J=0,B=null,ft=-1,Y=null,K=new Ye,ct=new Ye,ut=null,V=new Qt(0),nt=0,{width:yt,height:Ft}=e,Nt=1,xt=null,ye=null,Jt=new Ye(0,0,yt,Ft),qt=new Ye(0,0,yt,Ft),ve=!1,ee=new Or,ke=new Kf,Fe=!1,Rn=!1,Bn=new De,Te=new H,pn=new Ye,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function $n(){return B===null?Nt:1}let O=n;function Zn(E,L){return e.getContext(E,L)}let me,Ze,_t,we,Bt,kt,Mn,w,b,P,it,j,ht,pt,W,k,rt,N,Z,q,ot,lt,dt;try{let E={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${DM}`);if(e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),O===null){if(O=Zn("webgl2",E),O===null)if(Zn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(E){throw e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),Gt("WebGLRenderer: "+E.message),E}function Ot(){if(me=new lN(O),me.init(),ot=new WD(O,me),Ze=new K3(O,me,t,ot),_t=new kD(O,me),Ze.reversedDepthBuffer&&d)_t.buffers.depth.setReversed(!0);z=O.createFramebuffer(),X=O.createFramebuffer(),D=O.createFramebuffer(),we=new hN(O),Bt=new RD,kt=new VD(O,me,_t,Bt,Ze,ot,we),Mn=new oN(R),w=new dC(O),lt=new Q3(O,w),b=new cN(O,w,we,lt),P=new dN(O,b,w,lt,we),N=new fN(O,Ze,kt),W=new j3(Bt),it=new AD(R,Mn,me,Ze,lt,W),j=new ZD(R,Bt),ht=new ND,pt=new PD(me),rt=new Z3(R,Mn,_t,P,p,o),k=new GD(R,P,Ze),dt=new QD(O,we,Ze,_t),Z=new J3(O,me,we),q=new uN(O,me,we),we.programs=it.programs,R.capabilities=Ze,R.extensions=me,R.properties=Bt,R.renderLists=ht,R.shadowMap=k,R.state=_t,R.info=we}if(v!==ji)M=new mN(v,e.width,e.height,r,i,s);let Lt=new EE(R,O);this.xr=Lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=me.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=me.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(E){if(E===void 0)return;Nt=E,this.setSize(yt,Ft,!1)},this.getSize=function(E){return E.set(yt,Ft)},this.setSize=function(E,L,G=!0){if(Lt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(yt=E,Ft=L,e.width=Math.floor(E*Nt),e.height=Math.floor(L*Nt),G===!0)e.style.width=E+"px",e.style.height=L+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(yt*Nt,Ft*Nt).floor()},this.setDrawingBufferSize=function(E,L,G){yt=E,Ft=L,Nt=G,e.width=Math.floor(E*G),e.height=Math.floor(L*G),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(v===ji){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Jt)},this.setViewport=function(E,L,G,I){if(E.isVector4)Jt.set(E.x,E.y,E.z,E.w);else Jt.set(E,L,G,I);_t.viewport(K.copy(Jt).multiplyScalar($n()).round())},this.getScissor=function(E){return E.copy(qt)},this.setScissor=function(E,L,G,I){if(E.isVector4)qt.set(E.x,E.y,E.z,E.w);else qt.set(E,L,G,I);_t.scissor(ct.copy(qt).multiplyScalar($n()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){_t.setScissorTest(ve=E)},this.setOpaqueSort=function(E){xt=E},this.setTransparentSort=function(E){ye=E},this.getClearColor=function(E){return E.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,G=!0){let I=0;if(E){let F=!1;if(B!==null){let mt=B.texture.format;F=S.has(mt)}if(F){let mt=B.texture.type,wt=g.has(mt),gt=rt.getClearColor(),Mt=rt.getClearAlpha(),{r:Ct,g:Vt,b:$t}=gt;if(wt)h[0]=Ct,h[1]=Vt,h[2]=$t,h[3]=Mt,O.clearBufferuiv(O.COLOR,0,h);else m[0]=Ct,m[1]=Vt,m[2]=$t,m[3]=Mt,O.clearBufferiv(O.COLOR,0,m)}else I|=O.COLOR_BUFFER_BIT}if(L)I|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(G)I|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(I!==0)O.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),rt.dispose(),ht.dispose(),pt.dispose(),kt.dispose(),Bt.dispose(),Mn.dispose(),P.dispose(),b.dispose(),lt.dispose(),dt.dispose(),it.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",rn),Lt.removeEventListener("sessionend",Ka),Si.stop()};function St(E){E.preventDefault(),K0("WebGLRenderer: Context Lost."),U=!0}function Pt(){K0("WebGLRenderer: Context Restored."),U=!1;let E=we.autoReset,L=k.enabled,G=k.autoUpdate,I=k.needsUpdate,F=k.type;Ot(),we.autoReset=E,k.enabled=L,k.autoUpdate=G,k.needsUpdate=I,k.type=F}function Yt(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bt(E){let L=E.target;L.removeEventListener("dispose",bt),ge(L)}function ge(E){vt(E),Bt.remove(E)}function vt(E){let L=Bt.get(E).programs;if(L!==void 0){if(L.forEach(function(G){it.releaseProgram(G)}),E.isShaderMaterial)it.releaseShaderCache(E)}}this.renderBufferDirect=function(E,L,G,I,F,mt){if(L===null)L=Sn;let wt=F.isMesh&&F.matrixWorld.determinantAffine()<0,gt=Qr(E,L,G,I,F);_t.setMaterial(I,wt);let Mt=G.index,Ct=1;if(I.wireframe===!0){if(Mt=b.getWireframeAttribute(G),Mt===void 0)return;Ct=2}let Vt=G.drawRange,$t=G.attributes.position,At=Vt.start*Ct,Kt=(Vt.start+Vt.count)*Ct;if(mt!==null)At=Math.max(At,mt.start*Ct),Kt=Math.min(Kt,(mt.start+mt.count)*Ct);if(Mt!==null)At=Math.max(At,0),Kt=Math.min(Kt,Mt.count);else if($t!==void 0&&$t!==null)At=Math.max(At,0),Kt=Math.min(Kt,$t.count);let Ve=Kt-At;if(Ve<0||Ve===1/0)return;lt.setup(F,I,gt,G,Mt);let Me,Ee=Z;if(Mt!==null)Me=w.get(Mt),Ee=q,Ee.setIndex(Me);if(F.isMesh)if(I.wireframe===!0)_t.setLineWidth(I.wireframeLinewidth*$n()),Ee.setMode(O.LINES);else Ee.setMode(O.TRIANGLES);else if(F.isLine){let mn=I.linewidth;if(mn===void 0)mn=1;if(_t.setLineWidth(mn*$n()),F.isLineSegments)Ee.setMode(O.LINES);else if(F.isLineLoop)Ee.setMode(O.LINE_LOOP);else Ee.setMode(O.LINE_STRIP)}else if(F.isPoints)Ee.setMode(O.POINTS);else if(F.isSprite)Ee.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(!me.get("WEBGL_multi_draw")){let{_multiDrawStarts:mn,_multiDrawCounts:Rt,_multiDrawCount:on}=F,de=Mt?w.get(Mt).bytesPerElement:1,ns=Bt.get(I).currentProgram.getUniforms();for(let gn=0;gn<on;gn++)ns.setValue(O,"_gl_DrawID",gn),Ee.render(mn[gn]/de,Rt[gn])}else Ee.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)Ee.renderInstances(At,Ve,F.count);else if(G.isInstancedBufferGeometry){let mn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Rt=Math.min(G.instanceCount,mn);Ee.renderInstances(At,Ve,Rt)}else Ee.render(At,Ve)};function an(E,L,G,I){if(C!==null&&E.isNodeMaterial)C.setObject(I,E);if(Fe===!0)W.setState(E,G,!1);if(E.transparent===!0&&E.side===ys&&E.forceSinglePass===!1)E.side=Vn,E.needsUpdate=!0,ts(E,L,I),E.side=dl,E.needsUpdate=!0,ts(E,L,I),E.side=ys;else ts(E,L,I)}this.compile=function(E,L,G=null){if(G===null)G=E;if(C!==null)C.renderStart(E,L,G);if(T=pt.get(G),T.init(L),y.push(T),G.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}}),E!==G)E.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(Rn=this.localClippingEnabled,Fe=W.init(this.clippingPlanes,Rn),Fe===!0)W.setGlobalState(this.clippingPlanes,L);if(C!==null)k.render(T.state.shadowsArray,G,L);let I=new Set;if(E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let mt=F.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let gt=mt[wt];an(gt,G,L,F),I.add(gt)}else an(mt,G,L,F),I.add(mt)}),T=y.pop(),C!==null)C.renderEnd();return I},this.compileAsync=function(E,L,G=null){let I=this.compile(E,L,G);return new Promise((F)=>{function mt(){if(I.forEach(function(wt){let Mt=Bt.get(wt).currentProgram;if(Mt===void 0||Mt.isReady())I.delete(wt)}),I.size===0){F(E);return}setTimeout(mt,10)}if(me.get("KHR_parallel_shader_compile")!==null)mt();else setTimeout(mt,10)})};let zn=null;function Ja(E){if(zn)zn(E)}function rn(){Si.stop()}function Ka(){Si.start()}let Si=new lE;if(Si.setAnimationLoop(Ja),typeof self<"u")Si.setContext(self);this.setAnimationLoop=function(E){zn=E,Lt.setAnimationLoop(E),E===null?Si.stop():Si.start()},Lt.addEventListener("sessionstart",rn),Lt.addEventListener("sessionend",Ka),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(C!==null)C.renderStart(E,L);let G=Lt.enabled===!0&&Lt.isPresenting===!0,I=M!==null&&(B===null||G)&&M.begin(R,B);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Lt.enabled===!0&&Lt.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Lt.cameraAutoUpdate===!0)Lt.updateCamera(L);L=Lt.getCamera()}if(E.isScene===!0)E.onBeforeRender(R,E,L,B);if(T=pt.get(E,y.length),T.init(L),T.state.textureUnits=kt.getTextureUnits(),y.push(T),Bn.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)ke.setFromArrayCamera(L);else ee.setFromProjectionMatrix(Bn,J0,L.reversedDepth);if(Rn=this.localClippingEnabled,Fe=W.init(this.clippingPlanes,Rn),x=ht.get(E,A.length),x.init(),A.push(x),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();if(wt!==null)bi(wt,L,-1/0,R.sortObjects)}if(bi(E,L,0,R.sortObjects),x.finish(),C!==null)C.updateLights(T.state.lightsArray);if(R.sortObjects===!0)x.sort(xt,ye);if(bn=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,bn)rt.addToRenderList(x,E);if(this.info.autoReset===!0)this.info.reset();if(Fe===!0)W.beginShadows();let F=T.state.shadowsArray;if(k.render(F,E,L),Fe===!0)W.endShadows();if((I&&M.hasRenderPass())===!1){let wt=x.opaque,gt=x.transmissive;if(T.setupLights(),L.isArrayCamera){let Mt=L.cameras;if(gt.length>0)for(let Ct=0,Vt=Mt.length;Ct<Vt;Ct++){let $t=Mt[Ct];Zr(wt,gt,E,$t)}if(bn)rt.render(E);for(let Ct=0,Vt=Mt.length;Ct<Vt;Ct++){let $t=Mt[Ct];oa(x,E,$t,$t.viewport)}}else{if(gt.length>0)Zr(wt,gt,E,L);if(bn)rt.render(E);oa(x,E,L)}}if(B!==null&&J===0)kt.updateMultisampleRenderTarget(B),kt.updateRenderTargetMipmap(B);if(I)M.end(R);if(E.isScene===!0)E.onAfterRender(R,E,L);if(lt.resetDefaultState(),ft=-1,Y=null,y.pop(),y.length>0){if(T=y[y.length-1],kt.setTextureUnits(T.state.textureUnits),Fe===!0)W.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)x=A[A.length-1];else x=null;if(C!==null)C.renderEnd()};function bi(E,L,G,I){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(L)}else if(E.isLight){if(T.pushLight(E),E.castShadow)T.pushShadow(E)}else if(E.isSprite){let wt=L.isArrayCamera?ke:ee;if(!E.frustumCulled||E.intersectsFrustum(wt)){if(I)pn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Bn);let gt=P.update(E),Mt=E.material;if(Mt.visible)x.push(E,gt,Mt,G,pn.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let wt=L.isArrayCamera?ke:ee;if(!E.frustumCulled||E.intersectsFrustum(wt)){let gt=P.update(E),Mt=E.material;if(I){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();pn.copy(E.boundingSphere.center)}else{if(gt.boundingSphere===null)gt.computeBoundingSphere();pn.copy(gt.boundingSphere.center)}pn.applyMatrix4(E.matrixWorld).applyMatrix4(Bn)}if(Array.isArray(Mt)){let Ct=gt.groups;for(let Vt=0,$t=Ct.length;Vt<$t;Vt++){let At=Ct[Vt],Kt=Mt[At.materialIndex];if(Kt&&Kt.visible)x.push(E,gt,Kt,G,pn.z,At,L)}}else if(Mt.visible)x.push(E,gt,Mt,G,pn.z,null,L)}}}let mt=E.children;for(let wt=0,gt=mt.length;wt<gt;wt++)bi(mt[wt],L,G,I)}function oa(E,L,G,I){let{opaque:F,transmissive:mt,transparent:wt}=E;if(T.setupLightsView(G),Fe===!0)W.setGlobalState(R.clippingPlanes,G);if(I)_t.viewport(K.copy(I));if(F.length>0)la(F,L,G);if(mt.length>0)la(mt,L,G);if(wt.length>0)la(wt,L,G);_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Zr(E,L,G,I){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[I.id]===void 0){let At=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[I.id]=new Hi(1,1,{generateMipmaps:!0,type:At?_s:ji,minFilter:qa,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=T.state.transmissionRenderTarget[I.id],wt=I.viewport||K;mt.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();if(R.setRenderTarget(mt),R.getClearColor(V),nt=R.getClearAlpha(),nt<1)R.setClearColor(16777215,0.5);if(R.clear(),bn)rt.render(G);let Vt=R.toneMapping;R.toneMapping=vs;let $t=I.viewport;if(I.viewport!==void 0)I.viewport=void 0;if(T.setupLightsView(I),Fe===!0)W.setGlobalState(R.clippingPlanes,I);if(la(E,G,I),kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt),me.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Kt=0,Ve=L.length;Kt<Ve;Kt++){let Me=L[Kt],{object:Ee,geometry:mn,material:Rt,group:on}=Me;if(Rt.side===ys&&Ee.layers.test(I.layers)){let de=Rt.side;Rt.side=Vn,Rt.needsUpdate=!0,ca(Ee,G,I,mn,Rt,on),Rt.side=de,Rt.needsUpdate=!0,At=!0}}if(At===!0)kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt)}if(R.setRenderTarget(gt,Mt,Ct),R.setClearColor(V,nt),$t!==void 0)I.viewport=$t;R.toneMapping=Vt}function la(E,L,G){let I=L.isScene===!0?L.overrideMaterial:null;for(let F=0,mt=E.length;F<mt;F++){let wt=E[F],{object:gt,geometry:Mt,group:Ct}=wt,Vt=wt.material;if(Vt.allowOverride===!0&&I!==null)Vt=I;if(gt.layers.test(G.layers))ca(gt,L,G,Mt,Vt,Ct)}}function ca(E,L,G,I,F,mt){if(C!==null&&F.isNodeMaterial)C.setObject(E,F);if(E.onBeforeRender(R,L,G,I,F,mt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(R,L,G,I,E,mt),F.transparent===!0&&F.side===ys&&F.forceSinglePass===!1)F.side=Vn,F.needsUpdate=!0,R.renderBufferDirect(G,L,I,F,E,mt),F.side=dl,F.needsUpdate=!0,R.renderBufferDirect(G,L,I,F,E,mt),F.side=ys;else R.renderBufferDirect(G,L,I,F,E,mt);E.onAfterRender(R,L,G,I,F,mt)}function ua(E){let L=0;for(let G of E)if(G.texture!==null)L++;return L}function ts(E,L,G){if(L.isScene!==!0)L=Sn;let I=Bt.get(E),F=T.state.lights,mt=T.state.shadowsArray,wt=F.state.version,gt=it.getParameters(E,F.state,mt,L,G,T.state.lightProbeGridArray),Mt=it.getProgramCacheKey(gt),Ct=I.programs;I.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,I.fog=L.fog;let Vt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(I.envMap=Mn.get(E.envMap||I.environment,Vt),I.envMapRotation=I.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ct===void 0)E.addEventListener("dispose",bt),Ct=new Map,I.programs=Ct,I.programVariants=new Map;let $t=Ct.get(Mt);if($t!==void 0){if(I.currentProgram===$t&&I.lightsStateVersion===wt)return es(E,gt),$t}else{if(gt.uniforms=it.getUniforms(E),C!==null&&E.isNodeMaterial)C.build(E,G,gt);E.onBeforeCompile(gt,R),$t=it.acquireProgram(gt,Mt),Ct.set(Mt,$t),I.uniforms=gt.uniforms}let At=I.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)At.clippingPlanes=W.uniform;if(es(E,gt),I.needsLights=ja(E),I.lightsStateVersion=wt,I.needsLights)At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.sunLights.value=F.state.sun,At.sunLightShadows.value=F.state.sunShadow,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.sunShadowMatrix.value=F.state.sunShadowMatrix,At.sunShadowCascade.value=F.state.sunShadowCascade,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix;return I.numLightProbeGrids=ua(T.state.lightProbeGridArray),I.currentProgram=$t,I.uniformsList=null,$t}function ha(E,L,G,I,F){let mt=Bt.get(E),wt=mt.currentProgram.id+","+I+","+F,gt=mt.programVariants.get(wt);if(gt===void 0)gt=ts(E,L,G),mt.programVariants.set(wt,gt);else mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=I,mt.toneMapping=F;return gt}function Vi(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=hu.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function es(E,L){let G=Bt.get(E);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Qr(E,L,G,I,F){if(L.isScene!==!0)L=Sn;kt.resetTextureUnits();let mt=L.fog,wt=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?L.environment:null,gt=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:le.workingColorSpace,Mt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Ct=Mn.get(I.envMap||wt,Mt),Vt=I.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$t=!!G.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),At=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,Ve=!!G.morphAttributes.color,Me=vs;if(I.toneMapped){if(B===null||B.isXRRenderTarget===!0)Me=R.toneMapping}let Ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,mn=Ee!==void 0?Ee.length:0,Rt=Bt.get(I),on=T.state.lights;if(Fe===!0){if(Rn===!0||E!==Y){let Tt=E===Y&&I.id===ft;W.setState(I,E,Tt)}}let de=!1,ns=!1;if(I.version===Rt.__version){if(Rt.needsLights&&Rt.lightsStateVersion!==on.state.version)de=!0;else if(F.isBatchedMesh&&Rt.batching===!1)de=!0;else if(!F.isBatchedMesh&&Rt.batching===!0)de=!0;else if(F.isBatchedMesh&&Rt.batchingColor===!0&&F._colorsTexture===null)de=!0;else if(F.isBatchedMesh&&Rt.batchingColor===!1&&F._colorsTexture!==null)de=!0;else if(F.isInstancedMesh&&Rt.instancing===!1)de=!0;else if(!F.isInstancedMesh&&Rt.instancing===!0)de=!0;else if(F.isSkinnedMesh&&Rt.skinning===!1)de=!0;else if(!F.isSkinnedMesh&&Rt.skinning===!0)de=!0;else if(F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null)de=!0;else if(F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null)de=!0;else if(F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null)de=!0;else if(F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null)de=!0;else if(Rt.envMap!==Ct)de=!0;else if(I.fog===!0&&Rt.fog!==mt)de=!0;else if(Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==W.numPlanes||Rt.numIntersection!==W.numIntersection))de=!0;else if(Rt.vertexAlphas!==Vt)de=!0;else if(Rt.vertexTangents!==$t)de=!0;else if(Rt.morphTargets!==At)de=!0;else if(Rt.morphNormals!==Kt)de=!0;else if(Rt.morphColors!==Ve)de=!0;else if(Rt.morphTargetsCount!==mn)de=!0;else if(Rt.numLightProbeGrids!==ua(T.state.lightProbeGridArray))de=!0;else if(Rt.outputColorSpace!==gt||Rt.toneMapping!==Me)ns=!0}else de=!0,Rt.__version=I.version;let gn=Rt.currentProgram;if(de===!0||ns===!0){if(gn=ns===!0?ha(I,L,F,gt,Me):ts(I,L,F),C&&I.isNodeMaterial)C.onUpdateProgram(I,gn,Rt)}let $a=!1,Mi=!1,is=!1,re=gn.getUniforms(),st=Rt.uniforms;if(_t.useProgram(gn.program))$a=!0,Mi=!0,is=!0;if(I.id!==ft)ft=I.id,Mi=!0;if($a||Y!==E){if(_t.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();re.setValue(O,"projectionMatrix",E.projectionMatrix),re.setValue(O,"viewMatrix",E.matrixWorldInverse);let It=re.map.cameraPosition;if(It!==void 0)It.setValue(O,Te.setFromMatrixPosition(E.matrixWorld));if(Ze.logarithmicDepthBuffer)re.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)re.setValue(O,"isOrthographic",E.isOrthographicCamera===!0);if(Y!==E)Y=E,Mi=!0,is=!0}if(Rt.needsLights){if(on.state.sunShadowMap.length>0)re.setValue(O,"sunShadowMap",on.state.sunShadowMap,kt);if(on.state.directionalShadowMap.length>0)re.setValue(O,"directionalShadowMap",on.state.directionalShadowMap,kt);if(on.state.spotShadowMap.length>0)re.setValue(O,"spotShadowMap",on.state.spotShadowMap,kt);if(on.state.pointShadowMap.length>0)re.setValue(O,"pointShadowMap",on.state.pointShadowMap,kt)}if(F.isSkinnedMesh){re.setOptional(O,F,"bindMatrix"),re.setOptional(O,F,"bindMatrixInverse");let Tt=F.skeleton;if(Tt){if(Tt.boneTexture===null)Tt.computeBoneTexture();re.setValue(O,"boneTexture",Tt.boneTexture,kt)}}if(F.isBatchedMesh){if(re.setOptional(O,F,"batchingTexture"),re.setValue(O,"batchingTexture",F._matricesTexture,kt),re.setOptional(O,F,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",F._indirectTexture,kt),re.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null)re.setValue(O,"batchingColorTexture",F._colorsTexture,kt)}let et=G.morphAttributes;if(et.position!==void 0||et.normal!==void 0||et.color!==void 0)N.update(F,G,gn);if(Mi||Rt.receiveShadow!==F.receiveShadow)Rt.receiveShadow=F.receiveShadow,re.setValue(O,"receiveShadow",F.receiveShadow);if((I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&L.environment!==null)st.envMapIntensity.value=L.environmentIntensity;if(st.dfgLUT!==void 0)st.dfgLUT.value=KD();if(Mi){if(re.setValue(O,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights)Jr(st,is);if(mt&&I.fog===!0)j.refreshFogUniforms(st,mt);if(j.refreshMaterialUniforms(st,I,Nt,Ft,T.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Tt=_,It=0;for(let Ut of T.state.lightProbeGridArray){if(Ut.texture===null)continue;Tt.textures[It]=Ut.texture,Tt.min[It]=Ut.boundingBox.min,Tt.max[It]=Ut.boundingBox.max,Tt.resolution[It]=Ut.resolution,It++}for(let Ut in Tt)Tt[Ut].length=It;st.probesSH.value=Tt.textures,st.probesMin.value=Tt.min,st.probesMax.value=Tt.max,st.probesResolution.value=Tt.resolution}hu.upload(O,Vi(Rt),st,kt)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0)hu.upload(O,Vi(Rt),st,kt),I.uniformsNeedUpdate=!1;if(I.isSpriteMaterial)re.setValue(O,"center",F.center);if(re.setValue(O,"modelViewMatrix",F.modelViewMatrix),re.setValue(O,"normalMatrix",F.normalMatrix),re.setValue(O,"modelMatrix",F.matrixWorld),I.uniformsGroups!==void 0){let Tt=I.uniformsGroups;for(let It=0,Ut=Tt.length;It<Ut;It++){let ue=Tt[It];dt.update(ue,gn),dt.bind(ue,gn)}}return gn}function Jr(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function ja(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,L,G){let I=Bt.get(E);if(I.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1)I.__useRenderToTexture=!1;Bt.get(E.texture).__webglTexture=L,Bt.get(E.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:G,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let G=Bt.get(E);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,G=0){B=E,Q=L,J=G;let I=null,F=!1,mt=!1;if(E){let gt=Bt.get(E);if(gt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),K.copy(E.viewport),ct.copy(E.scissor),ut=E.scissorTest,_t.viewport(K),_t.scissor(ct),_t.setScissorTest(ut),ft=-1;return}else if(gt.__webglFramebuffer===void 0)kt.setupRenderTarget(E);else if(gt.__hasExternalTextures)kt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Vt=E.depthTexture;if(gt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(E)}}let Mt=E.texture;if(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)mt=!0;let Ct=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Ct[L]))I=Ct[L][G];else I=Ct[L];F=!0}else if(E.samples>0&&kt.useMultisampledRTT(E)===!1)I=Bt.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Ct))I=Ct[G];else I=Ct;K.copy(E.viewport),ct.copy(E.scissor),ut=E.scissorTest}else K.copy(Jt).multiplyScalar(Nt).floor(),ct.copy(qt).multiplyScalar(Nt).floor(),ut=ve;if(G!==0)I=z;if(_t.bindFramebuffer(O.FRAMEBUFFER,I))_t.drawBuffers(E,I);if(_t.viewport(K),_t.scissor(ct),_t.setScissorTest(ut),F){let gt=Bt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,gt.__webglTexture,G)}else if(mt){let gt=L;for(let Mt=0;Mt<E.textures.length;Mt++){let Ct=Bt.get(E.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Ct.__webglTexture,G,gt)}}else if(E!==null&&G!==0){let gt=Bt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,G)}ft=-1};function fa(E){let L=Bt.get(E);if(L.__readFormat!==E.format||L.__readType!==E.type)L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=Ze.textureFormatReadable(E.format),L.__typeReadable=Ze.textureTypeReadable(E.type);return L}if(this.readRenderTargetPixels=function(E,L,G,I,F,mt,wt,gt=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0){if(Mt=Mt[wt],Array.isArray(Mt))Mt=Mt[0]}if(Mt){_t.bindFramebuffer(O.FRAMEBUFFER,Mt);try{let Ct=E.textures[gt],{format:Vt,type:$t}=Ct;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+gt);let At=fa(Ct);if(At.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=E.width-I&&(G>=0&&G<=E.height-F))O.readPixels(L,G,I,F,ot.convert(Vt),ot.convert($t),mt)}finally{let Ct=B!==null?Bt.get(B).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,L,G,I,F,mt,wt,gt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0){if(Mt=Mt[wt],Array.isArray(Mt))Mt=Mt[0]}if(Mt)if(L>=0&&L<=E.width-I&&(G>=0&&G<=E.height-F)){_t.bindFramebuffer(O.FRAMEBUFFER,Mt);let Ct=E.textures[gt],{format:Vt,type:$t}=Ct;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+gt);let At=fa(Ct);if(At.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(L,G,I,F,ot.convert(Vt),ot.convert($t),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ve=B!==null?Bt.get(B).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,Ve);let Me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await N1(O,Me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Kt),O.deleteSync(Me),mt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,G=0){let I=Math.pow(2,-G),F=Math.floor(E.image.width*I),mt=Math.floor(E.image.height*I),wt=L!==null?L.x:0,gt=L!==null?L.y:0;kt.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,wt,gt,F,mt),_t.unbindTexture()},this.copyTextureToTexture=function(E,L,G=null,I=null,F=0,mt=0){let wt,gt,Mt,Ct,Vt,$t,At,Kt,Ve,Me=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(G!==null)wt=G.max.x-G.min.x,gt=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,Ct=G.min.x,Vt=G.min.y,$t=G.isBox3?G.min.z:0;else{let re=Math.pow(2,-F);if(wt=Math.floor(Me.width*re),gt=Math.floor(Me.height*re),E.isDataArrayTexture)Mt=Me.depth;else if(E.isData3DTexture)Mt=Math.floor(Me.depth*re);else Mt=1;Ct=0,Vt=0,$t=0}if(I!==null)At=I.x,Kt=I.y,Ve=I.z;else At=0,Kt=0,Ve=0;let Ee=ot.convert(L.format),mn=ot.convert(L.type),Rt;if(L.isData3DTexture)kt.setTexture3D(L,0),Rt=O.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)kt.setTexture2DArray(L,0),Rt=O.TEXTURE_2D_ARRAY;else kt.setTexture2D(L,0),Rt=O.TEXTURE_2D;_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,L.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,L.unpackAlignment);let on=_t.getParameter(O.UNPACK_ROW_LENGTH),de=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),ns=_t.getParameter(O.UNPACK_SKIP_PIXELS),gn=_t.getParameter(O.UNPACK_SKIP_ROWS),$a=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,$t);let Mi=E.isDataArrayTexture||E.isData3DTexture,is=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let re=Bt.get(E),st=Bt.get(L),et=Bt.get(re.__renderTarget),Tt=Bt.get(st.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,et.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let It=0;It<Mt;It++){if(Mi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,F,$t+It),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(L).__webglTexture,mt,Ve+It);O.blitFramebuffer(Ct,Vt,Ct+wt,Vt+gt,At,Kt,At+wt,Kt+gt,O.DEPTH_BUFFER_BIT,O.NEAREST)}_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||Bt.has(E)){let re=Bt.get(E),st=Bt.get(L);_t.bindFramebuffer(O.READ_FRAMEBUFFER,X),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,D);for(let et=0;et<Mt;et++){if(Mi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,F,$t+et);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,F);if(is)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,st.__webglTexture,mt,Ve+et);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,st.__webglTexture,mt);if(F!==0)O.blitFramebuffer(Ct,Vt,Ct+wt,Vt+gt,At,Kt,At+wt,Kt+gt,O.COLOR_BUFFER_BIT,O.NEAREST);else if(is)O.copyTexSubImage3D(Rt,mt,At,Kt,Ve+et,Ct,Vt,wt,gt);else O.copyTexSubImage2D(Rt,mt,At,Kt,Ct,Vt,wt,gt)}_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(is)if(E.isDataTexture||E.isData3DTexture)O.texSubImage3D(Rt,mt,At,Kt,Ve,wt,gt,Mt,Ee,mn,Me.data);else if(L.isCompressedArrayTexture)O.compressedTexSubImage3D(Rt,mt,At,Kt,Ve,wt,gt,Mt,Ee,Me.data);else O.texSubImage3D(Rt,mt,At,Kt,Ve,wt,gt,Mt,Ee,mn,Me);else if(E.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,mt,At,Kt,wt,gt,Ee,mn,Me.data);else if(E.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,mt,At,Kt,Me.width,Me.height,Ee,Me.data);else O.texSubImage2D(O.TEXTURE_2D,mt,At,Kt,wt,gt,Ee,mn,Me);if(_t.pixelStorei(O.UNPACK_ROW_LENGTH,on),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,ns),_t.pixelStorei(O.UNPACK_SKIP_ROWS,gn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,$a),mt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)O.generateMipmap(Rt);_t.unbindTexture()},this.initRenderTarget=function(E){if(Bt.get(E).__webglFramebuffer===void 0)kt.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)kt.setTextureCube(E,0);else if(E.isData3DTexture)kt.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)kt.setTexture2DArray(E,0);else kt.setTexture2D(E,0);_t.unbindTexture()},this.resetState=function(){Q=0,J=0,B=null,_t.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return J0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class Ty extends yl{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new sn;t.deleteAttribute("uv");let e=new bs({side:Vn}),n=new bs,i=new _l(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Xt(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Jf(t,n,6),r=new nn;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-0.754,-0.758),r.rotation.set(0,0.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,0.857,7.803),r.rotation.set(0,0.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,0.018,6.124),r.rotation.set(0,0.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-0.756,-2.621),r.rotation.set(0,-0.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-0.369,-5.547),r.rotation.set(0,0.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);let o=new Xt(t,bl(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let l=new Xt(t,bl(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Xt(t,bl(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let f=new Xt(t,bl(43));f.position.set(-0.462,8.89,14.52),f.scale.set(4.38,5.441,0.088),this.add(f);let d=new Xt(t,bl(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new Xt(t,bl(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function bl(t){return new id({color:0,emissive:16777215,emissiveIntensity:t})}var wy=Iv();function ae(t,e=0.65,n=0.05,i=0,s=0){return new bs({color:t,roughness:e,metalness:n,emissive:i,emissiveIntensity:s})}function dn(t,e,n,i,s=0,a=0,r=0){let o=new Xt(new sn(t,e,n),i);return o.position.set(s,a,r),o}function Xn(t,e,n,i,s=0,a=0,r=0,o=14){let l=new Xt(new zr(t,e,n,o),i);return l.position.set(s,a,r),l}function Fn(t,e,n=0,i=0,s=0,a=20,r=16){let o=new Xt(new Gr(t,a,r),e);return o.position.set(n,i,s),o}function qr(t,e,n,i=0,s=0,a=0,r=16){let o=new Xt(new Hr(t,e,r),n);return o.position.set(i,s,a),o}function jD(){let t=new je,e=ae(10117668,0.75,0),n=ae(7291669,0.8,0),i=ae(16722541,0.55,0);t.add(dn(3.4,0.35,3.1,e,0,0,0)),t.add(dn(3,0.28,2.7,i,0,0.3,0)),t.add(dn(3.4,3.6,0.35,e,0,1.95,-1.45)),t.add(dn(2.7,0.5,0.2,n,0,2.9,-1.28)),t.add(dn(2.7,0.5,0.2,n,0,1.9,-1.28));for(let s of[-1.45,1.45])for(let a of[-1.3,1.3])t.add(Xn(0.14,0.11,2.4,n,s,-1.35,a,10));return t.position.y=0.4,t}function $D(){let t=new je,e=ae(16054267,0.95,0),n=ae(13358822,0.95,0),i=ae(9418457,0.6,0),s=ae(1053468,0.4,0),a=Fn(1.85,e,0,0,0);a.scale.set(1,1.2,0.92),t.add(a);let r=Fn(1.25,n,0,-0.35,0.95);r.scale.set(1,1.15,0.55),t.add(r),t.add(Fn(1.12,e,0,2.55,0));let o=Fn(0.55,i,0,2.3,0.85);o.scale.set(1.15,0.75,0.8),t.add(o),t.add(Fn(0.13,s,-0.38,2.78,0.98)),t.add(Fn(0.13,s,0.38,2.78,0.98)),t.add(dn(0.34,0.1,0.1,s,0,2.18,1.32));for(let l of[-1,1]){let c=qr(0.22,0.85,ae(14272931,0.7,0),l*0.82,3.55,0);c.rotation.z=-l*0.5,t.add(c);let f=Xn(0.42,0.34,2.7,e,l*2.05,0.35,0.1);f.rotation.z=l*0.5,t.add(f),t.add(Fn(0.48,i,l*2.75,-0.75,0.15));let d=Xn(0.5,0.42,1.5,e,l*0.85,-2.35,0);t.add(d),t.add(dn(0.95,0.42,1.5,i,l*0.85,-3.05,0.3))}return t}function tL(){let t=new je,e=ae(1317422,0.35,0.55),n=ae(1976906,0.3,0.6),i=ae(16756768,0.3,0.9),s=ae(731955,0.4,0.2,58879,1.4);t.add(dn(4.6,0.55,4.6,e,0,0,0)),t.add(dn(3.7,0.22,3.7,n,0,0.38,0)),t.add(dn(2.2,0.1,0.7,s,0,0.52,0.6)),t.add(dn(1.4,0.1,0.45,s,0,0.52,-0.55)),t.add(Fn(0.16,i,-1.85,0.52,-1.85,10,8));for(let a=0;a<6;a++){let r=-2+a*0.8;t.add(dn(0.34,0.3,0.9,i,r,-0.05,2.65)),t.add(dn(0.34,0.3,0.9,i,r,-0.05,-2.65)),t.add(dn(0.9,0.3,0.34,i,2.65,-0.05,r)),t.add(dn(0.9,0.3,0.34,i,-2.65,-0.05,r))}return t.rotation.x=0.5,t}function eL(){let t=new je,e=ae(16765471,0.5,0),n=ae(16103424,0.55,0),i=new Xt(new Ss(2.3,0.62,14,28,Math.PI*0.95),e);i.rotation.z=Math.PI*0.78,t.add(i);let s=new Xt(new Ss(2.3,0.4,12,24,Math.PI*0.9),n);s.rotation.z=Math.PI*0.8,s.position.z=0.35,s.scale.setScalar(0.92),t.add(s);let a=qr(0.3,0.8,ae(5978650,0.8,0),2.55,1.15,0);a.rotation.z=-0.9,t.add(a);let r=Xn(0.16,0.22,0.8,ae(8034862,0.8,0),-2.3,1.35,0,8);return r.rotation.z=0.7,t.add(r),t}function nL(){let t=new je,e=ae(15922681,0.35,0.25),n=ae(15086377,0.45,0.1),i=ae(731955,0.15,0.4,58879,1.2),s=Xn(0.95,0.95,3.6,e,0,0,0,22);t.add(s),t.add(qr(0.95,1.7,n,0,2.65,0,22));let a=Fn(0.42,i,0,1.05,0.82,16,12);a.scale.set(1,1,0.45),t.add(a),t.add(Xn(0.97,0.97,0.5,n,0,-1.55,0,22));for(let o=0;o<3;o++){let l=o/3*Math.PI*2,c=dn(0.18,1.5,1,n,Math.sin(l)*1.15,-1.7,Math.cos(l)*1.15);c.rotation.y=l,t.add(c)}let r=qr(0.55,1.5,ae(16742912,0.5,0,16734720,1.6),0,-2.9,0);return r.rotation.x=Math.PI,t.add(r),t.rotation.z=0.7,t.rotation.x=0.25,t}function iL(){let t=new je,e=ae(2071893,0.8,0),n=ae(1540678,0.8,0);t.add(Xn(0.85,0.95,4.6,e,0,0.4,0,16)),t.add(Fn(0.85,e,0,2.7,0,16,12));for(let i of[-1,1]){let s=Xn(0.36,0.36,1.9,n,i*1.65,1.15,0,12);t.add(s);let a=Xn(0.36,0.36,1,n,i*1.2,0.35,0,12);a.rotation.z=Math.PI/2,t.add(a),t.add(Fn(0.36,n,i*1.65,2.1,0,12,10))}return t.add(Fn(0.3,ae(16740261,0.6,0),0,3.35,0,12,10)),t.add(dn(1.7,0.5,1.7,ae(11818285,0.85,0),0,-2.05,0)),t}function sL(){let t=new je,e=ae(3817810,0.5,0.4),n=ae(404019,0.2,0.2,58879,1.1);t.add(dn(4.4,3.3,2.4,e,0,0,0)),t.add(dn(3.1,2.3,0.15,n,-0.35,0.1,1.25));for(let i of[0.75,0.05]){let s=Xn(0.2,0.2,0.25,ae(14147305,0.4,0.5),1.65,i,1.2,14);s.rotation.x=Math.PI/2,t.add(s)}for(let i of[-1,1]){let s=Xn(0.045,0.045,3,ae(12174548,0.3,0.9),i*0.8,2.9,0,8);s.rotation.z=-i*0.55,t.add(s),t.add(Xn(0.09,0.09,1,e,i*1.5,-2.05,0,8))}return t}function aL(){let t=new je,e=ae(43205,0.3,0.1),n=ae(3809552,0.35,0),i=new Xt(new zr(1.45,1.15,2.9,24,1,!0),e);t.add(i),t.add(Xn(1.15,1.15,0.2,e,0,-1.4,0,24));let s=Xn(1.38,1.38,0.08,n,0,1.32,0,24);t.add(s);let a=new Xt(new Ss(0.95,0.22,12,24,Math.PI),e);a.position.set(1.55,0,0),a.rotation.z=-Math.PI/2,t.add(a);let r=new Xt(new Ss(0.4,0.07,8,20,Math.PI*1.3),ae(16777215,0.5,0,16777215,0.5));return r.position.set(-0.3,2.1,0),r.rotation.z=0.6,t.add(r),t}function rL(){let t=new je,e=ae(16764703,0.55,0),n=ae(16742912,0.55,0),i=ae(1053468,0.4,0),s=Fn(1.6,e,0,0,0);s.scale.set(1.15,0.9,1.3),t.add(s),t.add(Fn(0.95,e,0,1.45,0.95));let a=qr(0.42,0.85,n,0,1.3,1.95);a.rotation.x=Math.PI/2,a.scale.set(1.35,1,0.55),t.add(a),t.add(Fn(0.11,i,-0.36,1.72,1.68,10,8)),t.add(Fn(0.11,i,0.36,1.72,1.68,10,8));let r=qr(0.55,1.1,e,0,0.55,-1.85);r.rotation.x=-Math.PI/2.6,t.add(r);let o=Fn(0.8,ae(16103424,0.6,0),-1.55,0.15,-0.1);o.scale.set(0.35,0.7,1.1),t.add(o);let l=o.clone();return l.position.x=1.55,t.add(l),t}function oL(){let t=new je,e=ae(16734751,0.6,0),n=ae(16119802,0.5,0);return t.add(dn(2.6,0.3,2.6,e,0,-1.85,0)),t.add(qr(1.15,3.9,e,0,0.25,0,22)),t.add(Xn(0.62,0.78,0.7,n,0,0.35,0,22)),t.add(Xn(0.88,1,0.55,n,0,-0.95,0,22)),t}var pd=[{label:"Giant Chair",radius:2.5,build:jD},{label:"Yeti",radius:2.7,build:$D},{label:"Mega Semiconductor",radius:2.9,build:tL},{label:"Giant Banana",radius:2.6,build:eL},{label:"Rocket",radius:2.4,build:nL},{label:"Saguaro Cactus",radius:2.4,build:iL},{label:"Retro TV",radius:2.8,build:sL},{label:"Coffee Mug",radius:2.3,build:aL},{label:"Rubber Duck",radius:2.5,build:rL},{label:"Traffic Cone",radius:2.2,build:oL}];var qn={x:12.5,yMin:0.4,yMax:12.2},ki=6.3,lL=500,du=-215,Yn=(t,e,n)=>Math.min(n,Math.max(e,t)),Yr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),AE=()=>Math.random()+Math.random()-1,RE="minefield-flyer:best-score";function gd(){try{let t=window.localStorage.getItem(RE),e=t==null?0:Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Ay(t){let e=Math.max(gd(),Math.floor(t));try{if(e>0)window.localStorage.setItem(RE,String(e))}catch{}return e}class Ry{value;vel=0;constructor(t){this.value=t}snap(t){this.value=t,this.vel=0}update(t,e,n){let i=2/Math.max(e,0.0001),s=i*n,a=1/(1+s+0.48*s*s+0.235*s*s*s),r=this.value-t,o=(this.vel+i*r)*n;return this.vel=(this.vel-i*o)*a,this.value=t+(r+o)*a,this.value}}function md({label:t,glyph:e,onPress:n,onRelease:i}){let s=Ts(!1),a=()=>{if(s.current)return;s.current=!0,n()},r=()=>{if(!s.current)return;s.current=!1,i()};return Dt("button",{type:"button","aria-label":t,className:"flex h-14 items-center justify-center border border-[#00e5ff]/40 bg-[#0e1226]/70 text-lg text-[#00e5ff] [touch-action:none] active:bg-[#00e5ff]/30",onPointerDown:(o)=>{o.preventDefault();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}a()},onPointerUp:r,onPointerCancel:r,onLostPointerCapture:r,onTouchStart:a,onTouchEnd:r,onTouchCancel:r,onContextMenu:(o)=>o.preventDefault(),children:e})}function cL(){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");if(e){let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(0.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new td(t)}function CE(){let[t,e]=Cn("ready"),[n,i]=Cn({score:0,section:1,speed:0,distance:0}),[s,a]=Cn(""),[r,o]=Cn(null),[l,c]=Cn(0),[f,d]=Cn(!1),[u,p]=Cn(!1),[v,S]=Cn(""),[g,h]=Cn(null),m=Ts(null),_=Ts("ready");_.current=t;let x=Ts(!1);x.current=u;let[T,A]=Cn(()=>gd()),y=Od({queryKey:["scores"],queryFn:()=>wy.getScores({}),retry:!1}),M=Math.max(y.data?.best??0,T),R=y.data?.top??[],U=y.data?.best??0;ci(()=>{if(U>T)A(Ay(U))},[U,T]);let C=Id({mutationFn:async(ut)=>await wy.submitScore(ut),onSuccess:(ut,V)=>{let nt=Math.max(T,gd());A(Ay(Math.max(V.score,ut.best))),h({score:V.score,distance:V.distance,section:V.section,isBest:ut.isBest&&V.score>nt})},onError:(ut,V)=>{let nt=Math.max(gd(),T,y.data?.best??0);A(Ay(V.score)),h({score:V.score,distance:V.distance,section:V.section,isBest:V.score>nt})}}),z=Ts(C.mutate);z.current=C.mutate;let X=Ts({keys:new Set,btn:{left:!1,right:!1,up:!1,down:!1},nudgeX:0,nudgeY:0,dragVX:0,dragVY:0}),D=Ts(null),Q=()=>D.current?.start(),J=()=>D.current?.togglePause(),B=(ut,V)=>{X.current.btn[ut]=V},ft=(ut,V)=>{X.current.nudgeX+=ut,X.current.nudgeY+=V},Y=(ut)=>{if(B(ut,!0),ut==="left")ft(-2.2,0),X.current.dragVX-=9;if(ut==="right")ft(2.2,0),X.current.dragVX+=9;if(ut==="up")ft(0,2.2),X.current.dragVY+=9;if(ut==="down")ft(0,-2.2),X.current.dragVY-=9};ci(()=>{let ut=m.current;if(!ut)return;let V=ut,nt;try{nt=new Ey({antialias:!0,powerPreference:"high-performance"})}catch(st){S("WebGL could not start on this device.");return}nt.setPixelRatio(Math.min(window.devicePixelRatio,2)),nt.toneMapping=Zc,nt.toneMappingExposure=1.12,nt.shadowMap.enabled=!1,V.appendChild(nt.domElement),nt.domElement.style.display="block",nt.domElement.style.width="100%",nt.domElement.style.height="100%",nt.domElement.style.touchAction="none";let yt=new yl;yt.background=new Qt(329231),yt.fog=new eu(329231,0.0105);let Ft=new xl(nt);yt.environment=Ft.fromScene(new Ty,0.04).texture;let Nt=new jn(72,1,0.1,700),xt=new je;xt.add(Nt),yt.add(xt),xt.position.set(0,5,0),yt.add(new ld(8952251,0.85));let ye=new ou(16777215,1.7);ye.position.set(6,12,8),yt.add(ye);let Jt=new ou(58879,0.7);Jt.position.set(-8,4,-10),yt.add(Jt);let qt=new _l(12577279,60,60,1.6);qt.position.set(0,0,-4),xt.add(qt);let ve=new je,ee=new bs({color:2305095,roughness:0.35,metalness:0.8}),ke=new $i({color:58879}),Fe=new Xt(new Hr(0.34,1.7,4),ee);Fe.rotation.x=-Math.PI/2,Fe.rotation.y=Math.PI/4,Fe.position.set(0,-1.12,-2.7),ve.add(Fe);let Rn=new Xt(new sn(0.1,0.04,1.1),ke);Rn.position.set(0,-0.86,-2.7),ve.add(Rn);for(let st of[-1,1]){let et=new Xt(new sn(1.5,0.07,0.95),ee);et.position.set(st*1.35,-1.02,-2.15),et.rotation.z=-st*0.13,ve.add(et);let Tt=new Xt(new sn(0.3,0.09,0.2),new $i({color:st<0?16722541:58879}));Tt.position.set(st*2.05,-0.92,-2.15),ve.add(Tt)}let Bn=new Xt(new sn(0.95,0.05,0.05),ke);Bn.position.set(0,-0.8,-2.45),ve.add(Bn),Nt.add(ve),yt.add(Nt);let Te=new je;Te.position.set(0,ki,0),yt.add(Te);function pn(st,et){let Tt=[];for(let Ut=-18;Ut<=18;Ut+=2)Tt.push(Ut,0,12,Ut,0,-420);for(let Ut=12;Ut>=-420;Ut-=2)Tt.push(-18,0,Ut,18,0,Ut);let It=new Pn;return It.setAttribute("position",new oi(new Float32Array(Tt),3)),new jf(It,new iu({color:st,transparent:!0,opacity:et}))}let Sn=pn(1788531,0.55);Sn.position.y=-2.6-ki,Te.add(Sn);let bn=pn(5709629,0.4);bn.position.y=15.4-ki,Te.add(bn);let $n=new $i({color:949657});for(let st of[-1,1]){let et=new Xt(new sn(0.28,0.28,420),$n);et.position.set(st*14.6,-2.4-ki,-200),Te.add(et);let Tt=new Xt(new sn(0.22,0.22,420),$n);Tt.position.set(st*14.6,15.2-ki,-200),Te.add(Tt)}let O=cL(),Zn=700,me=new Float32Array(Zn*3);for(let st=0;st<Zn;st++)me[st*3]=(Math.random()-0.5)*220,me[st*3+1]=Math.random()*90-15,me[st*3+2]=-Math.random()*420+15;let Ze=new Pn;Ze.setAttribute("position",new oi(me,3));let _t=new su(Ze,new vl({size:0.85,map:O,transparent:!0,opacity:0.9,depthWrite:!1,color:14677247}));yt.add(_t);let we=[],Bt=new $i({color:58879}),kt=new $i({color:16756768});function Mn(st,et){let Tt=new je,It=et?kt:Bt,Ut=et?0.55:0.3,ue=new Xt(new sn(29.6,Ut,Ut),It);ue.position.y=8.55;let qe=new Xt(new sn(29.6,Ut,Ut),It);qe.position.y=-8.55;let We=new Xt(new sn(Ut,17.4,Ut),It);We.position.x=-14.8;let Be=new Xt(new sn(Ut,17.4,Ut),It);return Be.position.x=14.8,Tt.add(ue,qe,We,Be),Tt.position.set(0,6.4-ki,st),Te.add(Tt),{group:Tt,passed:!1}}for(let st=0;st<7;st++)we.push(Mn(-40-st*55,st===3));let w=[],b=new Gr(1,10,8);function P(st,et,Tt){let It=Math.abs(Tt)/Math.max(an,1),Ut=Vi*Math.sin(ha+es*It),ue=st,qe=et-ki,We=Math.cos(-Ut),Be=Math.sin(-Ut);return{ax:ue*We-qe*Be,ay:ue*Be+qe*We}}function it(st,et){let Tt=et?.hunter??!1,It=Math.floor(Math.random()*pd.length),Ut=pd[It]??pd[0];if(!Ut)return;let ue=Ut.build(),qe=[];ue.traverse((xe)=>{if(xe instanceof Xt)(Array.isArray(xe.material)?xe.material:[xe.material]).forEach((li)=>{if(li instanceof bs)li.transparent=!0,li.opacity=0,qe.push(li)})});let We=Tt?1:0.85+Math.random()*0.45,Be,yn,_e=0,at=0;if(Tt){let xe=Math.random()*Math.PI*2;_e=Yn(vt.x+Math.cos(xe)*7,-qn.x,qn.x),at=Yn(vt.y+Math.sin(xe)*7,qn.yMin,qn.yMax),Be=_e,yn=at-ki}else if(et?.targetX!==void 0&&et?.targetY!==void 0){let xe=P(Yn(et.targetX,-10.5,10.5),Yn(et.targetY,1.2,11),st);Be=xe.ax,yn=xe.ay}else{Be=(Math.random()*2-1)*10.5,yn=1.2+Math.random()*9.8-ki;let xe=w[w.length-1];if(xe&&Math.abs(xe.ax-Be)<4.5&&Math.abs(xe.ay-yn)<4.5)Be=Be>0?Be-7:Be+7}ue.position.set(Be,ki+yn,st),ue.rotation.y=Math.random()*Math.PI*2,ue.scale.setScalar(0.15),yt.add(ue);let ne=new Xt(b,new $i({color:Tt?16722474:58879,wireframe:!0,transparent:!0,opacity:0.85}));ne.scale.setScalar(Ut.radius*1.25),ne.position.copy(ue.position),yt.add(ne);let te=new Xt(new Ss(Ut.radius*1.45,Tt?0.11:0.06,8,40),new $i({color:Tt?16722474:16722541,transparent:!0,opacity:0.8}));if(te.position.copy(ue.position),yt.add(te),w.push({group:ue,wire:ne,ring:te,mats:qe,t:0,radius:Ut.radius*We,label:Tt?"HUNTER":Ut.label,passed:!1,spin:(Math.random()-0.5)*0.5,baseScale:We,wobbleSeed:Math.random()*100,ax:Be,ay:yn,hunter:Tt,hx:_e,hy:at,hvx:0,hvy:0}),o({label:Tt?"HUNTER — MOVE!":Ut.label.toUpperCase(),key:Date.now()+Math.random(),hunter:Tt}),Tt)St();else Lt()}function j(st){let et=Math.max(3.2,7.5-rn*0.55),Tt=vt.x+AE()*et,It=vt.y+AE()*et;if(it(st,{targetX:Tt,targetY:It}),rn>=2&&Math.random()<0.3+rn*0.02){let Ut=Math.random()*Math.PI*2,ue=6.5+Math.random()*2.5;it(st-6,{targetX:Tt+Math.cos(Ut)*ue,targetY:It+Math.sin(Ut)*ue})}}function ht(st){yt.remove(st.group),yt.remove(st.wire),yt.remove(st.ring),st.group.traverse((et)=>{if(et instanceof Xt)et.geometry.dispose(),(Array.isArray(et.material)?et.material:[et.material]).forEach((It)=>It.dispose())}),st.wire.material.dispose(),st.ring.material.dispose(),st.ring.geometry.dispose()}let pt=[];function W(st,et){let It=new Float32Array(390),Ut=new Float32Array(390);for(let We=0;We<130;We++){It[We*3]=st.x,It[We*3+1]=st.y,It[We*3+2]=st.z;let Be=Math.random()*Math.PI*2,yn=Math.acos(2*Math.random()-1),_e=6+Math.random()*16;Ut[We*3]=Math.sin(yn)*Math.cos(Be)*_e,Ut[We*3+1]=Math.sin(yn)*Math.sin(Be)*_e,Ut[We*3+2]=Math.cos(yn)*_e}let ue=new Pn;ue.setAttribute("position",new oi(It,3));let qe=new su(ue,new vl({size:0.55,map:O,transparent:!0,opacity:1,depthWrite:!1,color:et}));yt.add(qe),pt.push({points:qe,vel:Ut,life:1})}let k=null,rt=null,N=null,Z=null;function q(){try{if(!k){let st=window.AudioContext||window.webkitAudioContext;if(!st)return;k=new st,rt=k.createGain(),rt.gain.value=x.current?0:0.9,rt.connect(k.destination)}if(k.state==="suspended")k.resume()}catch{}}function ot(){if(!k||!rt||N)return;try{N=k.createOscillator(),N.type="sawtooth",N.frequency.value=52;let st=k.createBiquadFilter();st.type="lowpass",st.frequency.value=240,Z=k.createGain(),Z.gain.value=0.035,N.connect(st),st.connect(Z),Z.connect(rt),N.start()}catch{}}function lt(){try{N?.stop()}catch{}N=null,Z=null}function dt(st,et,Tt,It,Ut){if(!k||!rt)return;try{let ue=k.createOscillator(),qe=k.createGain();ue.type=It,ue.frequency.setValueAtTime(st,k.currentTime),ue.frequency.exponentialRampToValueAtTime(Math.max(et,1),k.currentTime+Tt),qe.gain.setValueAtTime(Ut,k.currentTime),qe.gain.exponentialRampToValueAtTime(0.001,k.currentTime+Tt),ue.connect(qe),qe.connect(rt),ue.start(),ue.stop(k.currentTime+Tt)}catch{}}function Ot(st,et,Tt){if(!k||!rt)return;try{let It=Math.floor(k.sampleRate*st),Ut=k.createBuffer(1,It,k.sampleRate),ue=Ut.getChannelData(0);for(let yn=0;yn<It;yn++)ue[yn]=(Math.random()*2-1)*(1-yn/It);let qe=k.createBufferSource();qe.buffer=Ut;let We=k.createBiquadFilter();We.type="bandpass",We.frequency.value=Tt;let Be=k.createGain();Be.gain.value=et,qe.connect(We),We.connect(Be),Be.connect(rt),qe.start()}catch{}}function Lt(){dt(1400,220,0.22,"sine",0.06)}function St(){dt(880,880,0.14,"square",0.07),setTimeout(()=>dt(880,880,0.14,"square",0.07),170)}function Pt(){Ot(0.25,0.16,900)}function Yt(){dt(660,660,0.12,"square",0.05),setTimeout(()=>dt(990,990,0.18,"square",0.05),110)}function bt(){Ot(0.7,0.5,220),dt(160,38,0.7,"sawtooth",0.3)}let ge=window.matchMedia("(prefers-reduced-motion: reduce)").matches,vt={x:0,y:5.5,vx:0,vy:0},an=0,zn=0,Ja=0,rn=1,Ka=0,Si=0,bi=0,oa=0,Zr=0,la=!1,ca=null,ua=0,ts=0,ha=0,Vi=0,es=0.34,Qr=0,Jr=5.5,ja=0,fa=0,E=new Ry(0),L=new Ry(5.5),G=0,I=0,F=72;function mt(st,et=1600){if(a(st),ca)clearTimeout(ca);ca=setTimeout(()=>a(""),et)}function wt(){for(let st of[...w])ht(st);w.length=0,vt.x=0,vt.y=5.5,vt.vx=0,vt.vy=0,an=30,zn=0,Ja=0,rn=1,Ka=0,Si=0,bi=0,la=!1,ua=0,ts=0,ha=0,Vi=0,es=0.34,Qr=0,Jr=5.5,ja=0,fa=6,E.snap(0),L.snap(5.5),G=0,I=0,F=72,X.current.keys.clear(),X.current.btn={left:!1,right:!1,up:!1,down:!1},X.current.nudgeX=0,X.current.nudgeY=0,X.current.dragVX=0,X.current.dragVY=0;for(let st=0;st<5;st++)it(-70-st*42);i({score:0,section:1,speed:Math.round(an*3.6),distance:0}),h(null)}function gt(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(q(),rt&&k)rt.gain.value=x.current?0:0.9;wt(),_.current="playing",e("playing"),ot(),mt("SECTION 1 — MATERIALIZING",1400)}function Mt(){if(_.current==="playing")_.current="paused",e("paused"),lt();else if(_.current==="paused")q(),_.current="playing",e("playing"),ot()}D.current={start:gt,togglePause:Mt};function Ct(st){W(st.group.position.clone(),16734762),W(Vt(),58879),bt(),lt(),bi=ge?0.15:0.7,d(!0),setTimeout(()=>d(!1),180),_.current="over",e("over");let et=Math.floor(zn)+Ja;if(i({score:et,section:rn,speed:0,distance:Math.floor(zn)}),!la&&et>0)la=!0,z.current({score:et,distance:Math.floor(zn),section:rn});else if(et<=0)h({score:0,distance:0,section:1,isBest:!1})}function Vt(){return new H(vt.x,vt.y,0)}let $t=(st)=>{let et=st.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(et))st.preventDefault();if(X.current.keys.add(et),et===" "&&_.current!=="playing")gt();else if(et===" "&&_.current==="playing");if(et==="p")Mt();if(et==="enter"&&_.current!=="playing")gt()},At=(st)=>{X.current.keys.delete(st.key.toLowerCase())};window.addEventListener("keydown",$t),window.addEventListener("keyup",At);let Kt=!1,Ve=0,Me=0,Ee=V,mn=(st)=>{q(),Kt=!0,Ve=st.clientX,Me=st.clientY},Rt=(st)=>{if(!Kt)return;let et=st.clientX-Ve,Tt=st.clientY-Me;Ve=st.clientX,Me=st.clientY,X.current.dragVX+=et*0.55,X.current.dragVY+=-Tt*0.55},on=()=>{Kt=!1},de=()=>{Kt=!1,X.current.keys.clear(),X.current.btn={left:!1,right:!1,up:!1,down:!1}};Ee.addEventListener("pointerdown",mn),window.addEventListener("pointermove",Rt),window.addEventListener("pointerup",on),window.addEventListener("pointercancel",on),window.addEventListener("blur",de);let ns=(st)=>{S(st.message||"Something glitched in the render loop.")};window.addEventListener("error",ns);function gn(){let st=V.clientWidth||window.innerWidth,et=V.clientHeight||window.innerHeight;nt.setSize(st,et),Nt.aspect=st/et,Nt.updateProjectionMatrix()}gn();let $a=new ResizeObserver(gn);if($a.observe(V),document.fonts)document.fonts.load("700 20px Orbitron").catch(()=>{return});it(-80),it(-130),it(-180);let Mi=0,is=performance.now();function re(st){try{let et=Math.min((st-is)/1000,0.05);is=st,oa+=et;let Tt=_.current,It=Tt==="playing",Ut=It?an:Tt==="ready"?11:Tt==="over"?an*0.12:0;if(It){let _e=Math.min(0.22+zn*0.0001+(rn-1)*0.045,0.5)*(ge?0.4:1);Vi=Yr(Vi,_e,0.25,et),es=Math.min(0.34+(rn-1)*0.035,0.58),ha+=es*et}else if(Tt==="ready")Vi=Yr(Vi,ge?0:0.06,0.5,et),es=0.3,ha+=es*et;ua=Vi*Math.sin(ha),ts=Vi*Math.cos(ha)*es,Te.rotation.z=ua;let ue=Math.cos(ua),qe=Math.sin(ua);if(It){an=Math.min(30+zn*0.012+(rn-1)*2.2,88),zn+=Ut*et*1.7,Si+=Ut*et,Ka+=Ut*et,fa=Math.max(0,fa-et);let _e=Math.floor(zn/lL)+1;if(_e!==rn)rn=_e,mt(`SECTION ${rn} CLEARED — NEXT WAVE MATERIALIZING`),Yt(),Ja+=100,j(du),it(du-30);let at=Math.max(20,42-rn*1.8-zn*0.0012);if(Ka>at){Ka=0;let Ml=Math.min(0.38+rn*0.06,0.76);if(Math.random()<Ml)j(du);else it(du);if(rn>=3&&Math.random()<0.45)it(du-37)}let ne=X.current,te=105;if(ne.keys.has("a")||ne.keys.has("arrowleft")||ne.btn.left)vt.vx-=te*et;if(ne.keys.has("d")||ne.keys.has("arrowright")||ne.btn.right)vt.vx+=te*et;if(ne.keys.has("w")||ne.keys.has("arrowup")||ne.btn.up)vt.vy+=te*et;if(ne.keys.has("s")||ne.keys.has("arrowdown")||ne.btn.down)vt.vy-=te*et;vt.vx+=Yn(ne.dragVX,-26,26),vt.vy+=Yn(ne.dragVY,-26,26),ne.dragVX=0,ne.dragVY=0,vt.x+=ne.nudgeX,vt.y+=ne.nudgeY,ne.nudgeX=0,ne.nudgeY=0,vt.vx*=Math.exp(-4.8*et),vt.vy*=Math.exp(-4.8*et);let xe=vt.x,ss=vt.y-ki,li=Math.hypot(xe,ss);if(li>0.01){let Ml=Yn((Math.abs(xe)-6.5)/6,0,1),Kr=Yn((Math.abs(ss)-2.8)/3.1,0,1),Cy=Math.max(Ml,Kr),Ny=ts*li*Cy*Cy;vt.x+=-ss/li*Ny*et,vt.y+=xe/li*Ny*et}if(vt.x+=vt.vx*et,vt.y+=vt.vy*et,vt.x<-qn.x)vt.x=-qn.x,vt.vx=Math.abs(vt.vx)*0.35;if(vt.x>qn.x)vt.x=qn.x,vt.vx=-Math.abs(vt.vx)*0.35;if(vt.y<qn.yMin)vt.y=qn.yMin,vt.vy=Math.abs(vt.vy)*0.35;if(vt.y>qn.yMax)vt.y=qn.yMax,vt.vy=-Math.abs(vt.vy)*0.35;if(Math.hypot(vt.x-Qr,vt.y-Jr)>2.4)Qr=vt.x,Jr=vt.y,ja=0;else if(ja+=et,ja>2&&fa<=0&&zn>120)ja=0,fa=5,Qr=vt.x,Jr=vt.y,it(-150,{hunter:!0}),mt("⚠ HUNTER INBOUND — KEEP MOVING",1400);if(N&&Z&&k)N.frequency.value=48+an*0.55,Z.gain.value=0.03+an/88*0.03;if(Zr+=et,Zr>0.12)Zr=0,i({score:Math.floor(zn)+Ja,section:rn,speed:Math.round(an*3.6),distance:Math.floor(zn)})}let We=ge||!It?0:Math.sin(oa*2.1)*0.05;if(xt.position.x=E.update(vt.x,0.09,et),xt.position.y=L.update(vt.y+We,0.09,et),G=Yr(G,It?Yn(-vt.vx*0.011-ts*0.3,-0.42,0.42):0,7,et),I=Yr(I,It?Yn(vt.vy*0.005,-0.16,0.16):0,7,et),xt.rotation.z=G,xt.rotation.x=I,bi>0)bi=Math.max(0,bi-et*1.4),xt.position.x+=(Math.random()-0.5)*bi*0.7,xt.position.y+=(Math.random()-0.5)*bi*0.7,xt.rotation.z+=(Math.random()-0.5)*bi*0.12;let Be=72+(It?Yn((an-30)/58,0,1)*9:0);if(F=Yr(F,Be,2.6,et),Math.abs(Nt.fov-F)>0.01)Nt.fov=F,Nt.updateProjectionMatrix();Sn.position.z=Si%2,bn.position.z=Si%2;let yn=Ze.getAttribute("position");for(let _e=0;_e<Zn;_e++){let at=yn.getZ(_e)+Ut*et*0.55;if(at>15)at-=435;yn.setZ(_e,at)}yn.needsUpdate=!0;for(let _e of we)if(_e.group.position.z+=Ut*et,_e.group.position.z>18)_e.group.position.z-=385,_e.passed=!1;for(let _e=w.length-1;_e>=0;_e--){let at=w[_e];if(!at)continue;if(at.group.position.z+=Ut*et,at.group.rotation.y+=at.spin*et,at.hunter){if(It&&at.group.position.z<0){let te=Yn(-at.group.position.z/70,0.15,1),xe=Math.min(5.5+rn*0.35,9),ss=vt.x+vt.vx*0.35,li=vt.y+vt.vy*0.35;at.hvx=Yr(at.hvx,Yn((ss-at.hx)*1.6,-xe,xe),2.2*te,et),at.hvy=Yr(at.hvy,Yn((li-at.hy)*1.6,-xe,xe),2.2*te,et),at.hx=Yn(at.hx+at.hvx*et,-qn.x,qn.x),at.hy=Yn(at.hy+at.hvy*et,qn.yMin,qn.yMax)}at.group.position.x=at.hx,at.group.position.y=at.hy}else{let te=Math.sin(oa*1.4+at.wobbleSeed)*0.35;at.group.position.x=at.ax*ue-(at.ay+te*0.2)*qe,at.group.position.y=ki+at.ax*qe+(at.ay+te*0.2)*ue}if(at.t<1){at.t=Math.min(1,at.t+et/1.15);let te=at.t,xe=1+2.2*Math.pow(te-1,3)+1.2*Math.pow(te-1,2),ss=at.baseScale*(0.2+0.8*Math.max(xe,0.05));at.group.scale.setScalar(ss),at.mats.forEach((Kr)=>{Kr.opacity=te}),at.wire.position.copy(at.group.position),at.wire.rotation.x+=et*2.2,at.wire.rotation.y+=et*1.7;let li=at.wire.material;li.opacity=0.85*(1-te),at.wire.scale.setScalar(at.radius*(1.6-0.35*te)),at.ring.position.copy(at.group.position),at.ring.lookAt(xt.position);let Ml=at.ring.material;if(Ml.opacity=0.8*(1-te),at.ring.scale.setScalar(0.5+te*0.9),at.t>=1){if(at.mats.forEach((Kr)=>{Kr.opacity=1,Kr.transparent=!1}),at.wire.visible=!1,!at.hunter)at.ring.visible=!1}}else if(at.wire.position.copy(at.group.position),at.ring.position.copy(at.group.position),at.hunter)at.ring.lookAt(xt.position),at.ring.material.opacity=0.65+Math.sin(oa*9)*0.35,at.ring.scale.setScalar(1+Math.sin(oa*9)*0.08);let ne=at.group.position.z;if(It&&!at.passed&&ne>3){at.passed=!0;let te=at.group.position.x-vt.x,xe=at.group.position.y-vt.y;if(Math.sqrt(te*te+xe*xe)<at.radius+2.4)Ja+=50,c(Date.now()),Pt(),mt("NEAR MISS +50",700)}if(It&&ne>-2.6&&ne<2.6&&at.t>0.55){let te=at.group.position.x-vt.x,xe=at.group.position.y-vt.y;if(Math.sqrt(te*te+xe*xe)<at.radius*0.86+0.65)Ct(at)}if(ne>16)ht(at),w.splice(_e,1)}for(let _e=pt.length-1;_e>=0;_e--){let at=pt[_e];if(!at)continue;at.life-=et*1.1;let ne=at.points.geometry.getAttribute("position");for(let te=0;te<ne.count;te++)ne.setXYZ(te,ne.getX(te)+(at.vel[te*3]??0)*et,ne.getY(te)+(at.vel[te*3+1]??0)*et,ne.getZ(te)+(at.vel[te*3+2]??0)*et+Ut*et);if(ne.needsUpdate=!0,at.points.material.opacity=Math.max(at.life,0),at.life<=0)yt.remove(at.points),at.points.geometry.dispose(),at.points.material.dispose(),pt.splice(_e,1)}nt.render(yt,Nt)}catch(et){S(et instanceof Error?et.message:"Render loop error.")}finally{Mi=requestAnimationFrame(re)}}return Mi=requestAnimationFrame(re),()=>{if(cancelAnimationFrame(Mi),$a.disconnect(),window.removeEventListener("keydown",$t),window.removeEventListener("keyup",At),window.removeEventListener("error",ns),Ee.removeEventListener("pointerdown",mn),window.removeEventListener("pointermove",Rt),window.removeEventListener("pointerup",on),window.removeEventListener("pointercancel",on),window.removeEventListener("blur",de),lt(),ca)clearTimeout(ca);for(let st of[...w])ht(st);if(nt.dispose(),nt.domElement.parentElement===V)V.removeChild(nt.domElement)}},[]),ci(()=>{},[u]);let K=Math.max(M,g?.isBest?g.score:0),ct=l>0&&Date.now()-l<900;return pe("div",{className:"game-no-select fixed inset-0 overflow-hidden bg-[#05060f] text-[#eef6ff]",style:{height:"100dvh"},children:[Dt("div",{ref:m,className:"absolute inset-0 cursor-crosshair","aria-label":"Flight view — drag to steer",role:"img"}),Dt("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse at center, transparent 52%, rgba(2,4,16,0.55) 100%)"}}),f&&Dt("div",{className:"pointer-events-none absolute inset-0 bg-[#ff2a2a]/35"}),ct&&Dt("div",{className:"pointer-events-none absolute inset-0 border-4 border-[#ffb020]/50"}),(t==="playing"||t==="paused")&&pe("div",{className:"pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2","aria-hidden":!0,children:[Dt("div",{className:"h-8 w-8 rounded-full border-2 border-[#00e5ff]/70"}),Dt("div",{className:"absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00e5ff]"})]}),pe("div",{className:"pointer-events-none absolute inset-x-0 top-0 pt-safe",children:[pe("div",{className:"flex items-start justify-between gap-2 px-3 pt-2 sm:px-5",children:[pe("div",{className:"min-w-[92px] bg-[#0e1226]/80 px-3 py-1.5 backdrop-blur-sm border border-[#1e2a4a]",children:[Dt("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SCORE"}),Dt("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:n.score.toLocaleString()}),pe("div",{className:"mt-0.5 text-[10px] text-[#8b9bb4] tabular-nums",children:["BEST ",K.toLocaleString()]})]}),pe("div",{className:"flex flex-col items-center",children:[pe("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-center backdrop-blur-sm border border-[#1e2a4a]",children:[Dt("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SECTION"}),Dt("div",{className:"font-display text-xl font-bold leading-none text-[#00e5ff] tabular-nums",children:n.section})]}),r&&t==="playing"&&pe("div",{className:`mt-1.5 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white ${r.hunter?"bg-[#c40f0f]/90":"bg-[#ff2a6d]/85"}`,children:["⚠ MATERIALIZING: ",r.label]},r.key)]}),pe("div",{className:"flex min-w-[92px] flex-col items-end gap-1.5",children:[pe("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-right backdrop-blur-sm border border-[#1e2a4a]",children:[Dt("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"VELOCITY"}),pe("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:[t==="playing"?n.speed:0,Dt("span",{className:"ml-1 text-[10px] text-[#8b9bb4]",children:"KM/H"})]})]}),pe("div",{className:"flex gap-1.5",children:[Dt("button",{type:"button","aria-label":u?"Unmute sound":"Mute sound",onClick:()=>p((ut)=>!ut),className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:u?"\uD83D\uDD07":"\uD83D\uDD0A"}),(t==="playing"||t==="paused")&&Dt("button",{type:"button","aria-label":t==="paused"?"Resume game":"Pause game",onClick:J,className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:t==="paused"?"▶":"❚❚"})]})]})]}),s&&Dt("div",{className:"mt-2 text-center",children:Dt("span",{className:"font-display inline-block bg-[#05060f]/70 px-4 py-1.5 text-sm font-bold tracking-[0.22em] text-[#ffb020]",children:s})})]}),t==="playing"&&Dt("div",{className:"absolute bottom-0 left-0 z-30 pb-safe",children:pe("div",{className:"grid grid-cols-3 gap-1.5 p-3",style:{width:184},children:[Dt("div",{}),Dt(md,{label:"Move up",glyph:"▲",onPress:()=>Y("up"),onRelease:()=>B("up",!1)}),Dt("div",{}),Dt(md,{label:"Move left",glyph:"◀",onPress:()=>Y("left"),onRelease:()=>B("left",!1)}),Dt(md,{label:"Move down",glyph:"▼",onPress:()=>Y("down"),onRelease:()=>B("down",!1)}),Dt(md,{label:"Move right",glyph:"▶",onPress:()=>Y("right"),onRelease:()=>B("right",!1)})]})}),t==="playing"&&Dt("div",{className:"pointer-events-none absolute bottom-0 right-0 hidden pb-safe sm:block",children:Dt("p",{className:"p-4 text-[11px] tracking-wider text-[#8b9bb4]",children:"DRAG · WASD · ARROWS TO STEER"})}),t==="ready"&&Dt("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:pe("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#00e5ff]/35 bg-[#05060f]/88 px-5 py-4 backdrop-blur-md",children:[pe("h1",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-white",children:["MINEFIELD ",Dt("span",{className:"text-[#00e5ff]",children:"FLYER"})]}),Dt("p",{className:"mt-2 text-center text-[13px] leading-snug text-[#b8c7de]",children:"First-person flight through an endless field of materializing junk — giant chairs, yetis, mega semiconductors. Dodge everything. The corridor slowly tilts, spawns hunt your lane, and sitting still summons a hunter. Clear a section, the next one spawns. One hit ends the run."}),Dt("button",{type:"button","aria-label":"Start flight",onClick:Q,className:"font-display mt-3.5 w-full bg-[#00e5ff] py-3 text-base font-bold tracking-[0.2em] text-[#04121a] active:bg-[#7df3ff]",children:"▶ START FLIGHT"}),Dt("p",{className:"mt-2.5 text-center text-[11px] text-[#8b9bb4]",children:"Drag, WASD / arrow keys, or the on-screen pad to steer · Near misses +50 · Section clear +100"}),M>0&&pe("p",{className:"font-display mt-1.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",M.toLocaleString()]}),R.length>0&&pe("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Dt("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Dt("ul",{className:"mt-1 space-y-0.5",children:R.slice(0,3).map((ut,V)=>pe("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[pe("span",{children:["#",V+1," · Section ",ut.section]}),Dt("span",{className:"font-display font-bold",children:ut.score.toLocaleString()})]},ut.id))})]})]})}),t==="paused"&&Dt("div",{className:"absolute inset-0 flex items-center justify-center bg-[#05060f]/60",children:pe("div",{className:"w-[min(88vw,320px)] border border-[#1e2a4a] bg-[#05060f]/92 px-5 py-5 text-center backdrop-blur-md",children:[Dt("p",{className:"font-display text-xl font-bold tracking-[0.2em]",children:"PAUSED"}),Dt("button",{type:"button","aria-label":"Resume flight",onClick:J,className:"font-display mt-4 w-full bg-[#00e5ff] py-3 font-bold tracking-[0.18em] text-[#04121a]",children:"▶ RESUME"}),Dt("button",{type:"button","aria-label":"Restart run",onClick:Q,className:"font-display mt-2 w-full border border-[#1e2a4a] py-3 font-bold tracking-[0.18em] text-[#cfe6ff]",children:"RESTART RUN"})]})}),t==="over"&&Dt("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:pe("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#ff2a6d]/45 bg-[#05060f]/90 px-5 py-4 backdrop-blur-md",children:[Dt("h2",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-[#ff2a6d]",children:"WRECKED"}),g?.isBest&&Dt("p",{className:"font-display mt-1 text-center text-sm font-bold tracking-[0.2em] text-[#ffb020]",children:"★ NEW HIGH SCORE ★"}),pe("div",{className:"mt-3 grid grid-cols-3 gap-2 text-center",children:[pe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Dt("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SCORE"}),Dt("div",{className:"font-display text-lg font-bold tabular-nums",children:(g?.score??n.score).toLocaleString()})]}),pe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Dt("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"DISTANCE"}),pe("div",{className:"font-display text-lg font-bold tabular-nums",children:[(g?.distance??n.distance).toLocaleString(),"m"]})]}),pe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Dt("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SECTION"}),Dt("div",{className:"font-display text-lg font-bold tabular-nums",children:g?.section??n.section})]})]}),K>0&&pe("p",{className:"font-display mt-2.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",K.toLocaleString()]}),Dt("button",{type:"button","aria-label":"Fly again",onClick:Q,className:"font-display mt-3.5 w-full bg-[#ff2a6d] py-3 text-base font-bold tracking-[0.2em] text-white active:bg-[#ff5c8f]",children:"↻ FLY AGAIN"}),R.length>0&&pe("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Dt("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Dt("ul",{className:"mt-1 space-y-0.5",children:R.slice(0,5).map((ut,V)=>pe("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[pe("span",{children:["#",V+1," · Section ",ut.section," · ",ut.distance.toLocaleString(),"m"]}),Dt("span",{className:"font-display font-bold",children:ut.score.toLocaleString()})]},ut.id))})]})]})}),v&&pe("div",{className:"absolute inset-x-3 top-20 border border-[#ff2a6d] bg-[#2a0a18]/95 px-4 py-3 text-sm text-white",role:"alert",children:[v,Dt("button",{type:"button","aria-label":"Dismiss error",onClick:()=>S(""),className:"ml-3 underline",children:"Dismiss"})]})]})}var NE=document.querySelector("[data-generated-space-root]");if(!NE)throw Error("missing generated space root element");Tg(NE).render(Dt(Cd,{children:Dt(Ld,{client:Jn,children:Dt("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:Dt(CE,{})})})}));
