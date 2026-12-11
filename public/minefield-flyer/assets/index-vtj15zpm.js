var XT=Object.defineProperty;var qT=(t,e,n)=>{for(var i in e)XT(t,i,{get:e[i],set:n[i],enumerable:!0,configurable:!0})};var yr={};qT(yr,{unstable_now:()=>rs,unstable_IdlePriority:()=>uh,unstable_ImmediatePriority:()=>hh,unstable_LowPriority:()=>fh,unstable_NormalPriority:()=>_r,unstable_Profiling:()=>Q_,unstable_UserBlockingPriority:()=>dh,unstable_cancelCallback:()=>ph,unstable_forceFrameRate:()=>K_,unstable_getCurrentPriorityLevel:()=>mh,unstable_next:()=>J_,unstable_requestPaint:()=>gh,unstable_runWithPriority:()=>j_,unstable_scheduleCallback:()=>xr,unstable_shouldYield:()=>vh,unstable_wrapCallback:()=>$_},{unstable_now:(kP)=>rs=kP,unstable_IdlePriority:(kP)=>uh=kP,unstable_ImmediatePriority:(kP)=>hh=kP,unstable_LowPriority:(kP)=>fh=kP,unstable_NormalPriority:(kP)=>_r=kP,unstable_Profiling:(kP)=>Q_=kP,unstable_UserBlockingPriority:(kP)=>dh=kP,unstable_cancelCallback:(kP)=>ph=kP,unstable_forceFrameRate:(kP)=>K_=kP,unstable_getCurrentPriorityLevel:(kP)=>mh=kP,unstable_next:(kP)=>J_=kP,unstable_requestPaint:(kP)=>gh=kP,unstable_runWithPriority:(kP)=>j_=kP,unstable_scheduleCallback:(kP)=>xr=kP,unstable_shouldYield:(kP)=>vh=kP,unstable_wrapCallback:(kP)=>$_=kP});var Bi=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var YT=class extends Bi{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},uo=new YT;var ZT={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},QT=class{#t=ZT;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},_s=new QT;function Py(t){setTimeout(t,0)}var ap=typeof window>"u"||"Deno"in globalThis;function en(){}function zy(t,e){return typeof t==="function"?t(e):t}function Xl(t){return typeof t==="number"&&t>=0&&t!==1/0}function Zu(t,e){return Math.max(t+(e||0)-Date.now(),0)}function as(t,e){return typeof t==="function"?t(e):t}function ti(t,e){return typeof t==="function"?t(e):t}function Qu(t,e){let{type:n="all",exact:i,fetchStatus:s,predicate:a,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==ql(r,e.options))return!1}else if(!pr(e.queryKey,r))return!1}if(n!=="all"){let l=e.isActive();if(n==="active"&&!l)return!1;if(n==="inactive"&&l)return!1}if(typeof o==="boolean"&&e.isStale()!==o)return!1;if(s&&s!==e.state.fetchStatus)return!1;if(a&&!a(e))return!1;return!0}function Ku(t,e){let{exact:n,status:i,predicate:s,mutationKey:a}=t;if(a){if(!e.options.mutationKey)return!1;if(n){if(xs(e.options.mutationKey)!==xs(a))return!1}else if(!pr(e.options.mutationKey,a))return!1}if(i&&e.state.status!==i)return!1;if(s&&!s(e))return!1;return!0}function ql(t,e){return(e?.queryKeyHashFn||xs)(t)}function xs(t){return JSON.stringify(t,(e,n)=>sp(n)?Object.keys(n).sort().reduce((i,s)=>(i[s]=n[s],i),{}):n)}function pr(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>pr(t[n],e[n]));return!1}var KT=Object.prototype.hasOwnProperty;function rp(t,e,n=0){if(t===e)return t;if(n>500)return e;let i=Fy(t)&&Fy(e);if(!i&&!(sp(t)&&sp(e)))return e;let a=(i?t:Object.keys(t)).length,r=i?e:Object.keys(e),o=r.length,l=i?Array(o):{},c=0;for(let f=0;f<o;f++){let d=i?f:r[f],u=t[d],p=e[d];if(u===p){if(l[d]=u,i?f<a:KT.call(t,d))c++;continue}if(u===null||p===null||typeof u!=="object"||typeof p!=="object"){l[d]=p;continue}let y=rp(u,p,n+1);if(l[d]=y,y===u)c++}return a===o&&c===a?t:l}function ho(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let n in t)if(t[n]!==e[n])return!1;return!0}function Fy(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function sp(t){if(!By(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!By(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function By(t){return Object.prototype.toString.call(t)==="[object Object]"}function Hy(t){return new Promise((e)=>{_s.setTimeout(e,t)})}function Yl(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return rp(t,e);return e}function Gy(t,e,n=0){let i=[...t,e];return n&&i.length>n?i.slice(1):i}function ky(t,e,n=0){let i=[e,...t];return n&&i.length>n?i.slice(0,-1):i}var fo=Symbol();function Ju(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===fo)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function po(t,e){if(typeof t==="function")return t(...e);return!!t}function Vy(t,e,n){let i=!1,s;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(s??=e(),i)return s;if(i=!0,s.aborted)n();else s.addEventListener("abort",n,{once:!0});return s}}),t}var Ss=(()=>{let t=()=>ap;return{isServer(){return t()},setIsServer(e){t=e}}})();function Zl(){let t,e,n=new Promise((s,a)=>{t=s,e=a});n.status="pending",n.catch(()=>{});function i(s){Object.assign(n,s),delete n.resolve,delete n.reject}return n.resolve=(s)=>{i({status:"fulfilled",value:s}),t(s)},n.reject=(s)=>{i({status:"rejected",reason:s}),e(s)},n}var Wy=Py;function JT(){let t=[],e=0,n=(o)=>{o()},i=(o)=>{o()},s=Wy,a=(o)=>{if(e)t.push(o);else s(()=>{n(o)})},r=()=>{let o=t;if(t=[],o.length)s(()=>{i(()=>{o.forEach((l)=>{n(l)})})})};return{batch:(o)=>{let l;e++;try{l=o()}finally{if(e--,!e)r()}return l},batchCalls:(o)=>(...l)=>{a(()=>{o(...l)})},schedule:a,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{i=o},setScheduler:(o)=>{s=o}}}var Re=JT();var jT=class extends Bi{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},mo=new jT;function $T(t){return Math.min(1000*2**t,30000)}function op(t){return(t??"online")==="online"?mo.isOnline():!0}var ju=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function $u(t){let e=!1,n=0,i,s=Zl(),a=()=>s.status!=="pending",r=(b)=>{if(!a()){let g=new ju(b);u(g),t.onCancel?.(g)}},o=()=>{e=!0},l=()=>{e=!1},c=()=>uo.isFocused()&&(t.networkMode==="always"||mo.isOnline())&&t.canRun(),f=()=>op(t.networkMode)&&t.canRun(),d=(b)=>{if(!a())i?.(),s.resolve(b)},u=(b)=>{if(!a())i?.(),s.reject(b)},p=()=>new Promise((b)=>{i=(g)=>{if(a()||c())b(g)},t.onPause?.()}).then(()=>{if(i=void 0,!a())t.onContinue?.()}),y=()=>{if(a())return;let b,g=n===0?t.initialPromise:void 0;try{b=g??t.fn()}catch(h){b=Promise.reject(h)}Promise.resolve(b).then(d).catch((h)=>{if(a())return;let m=t.retry??(Ss.isServer()?0:3),_=t.retryDelay??$T,x=typeof _==="function"?_(n,h):_,T=m===!0||typeof m==="number"&&n<m||typeof m==="function"&&m(n,h);if(e||!T){u(h);return}n++,t.onFail?.(n,h),Hy(x).then(()=>c()?void 0:p()).then(()=>{if(e)u(h);else y()})})};return{promise:s,status:()=>s.status,cancel:r,continue:()=>(i?.(),s),cancelRetry:o,continueRetry:l,canStart:f,start:()=>{if(f())y();else p().then(y);return s}}}var th=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Xl(this.gcTime))this.#t=_s.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(Ss.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)_s.clearTimeout(this.#t),this.#t=void 0}};function qy(t){return{onFetch:(e,n)=>{let i=e.options,s=e.fetchOptions?.meta?.fetchMore?.direction,a=e.state.data?.pages||[],r=e.state.data?.pageParams||[],o={pages:[],pageParams:[]},l=0,c=async()=>{let f=!1,d=(y)=>{Vy(y,()=>e.signal,()=>f=!0)},u=Ju(e.options,e.fetchOptions),p=async(y,b,g)=>{if(f)return Promise.reject(e.signal.reason);if(b==null&&y.pages.length)return Promise.resolve(y);let m=(()=>{let A={client:e.client,queryKey:e.queryKey,pageParam:b,direction:g?"backward":"forward",meta:e.options.meta};return d(A),A})(),_=await u(m),{maxPages:x}=e.options,T=g?ky:Gy;return{pages:T(y.pages,_,x),pageParams:T(y.pageParams,b,x)}};if(s&&a.length){let y=s==="backward",b=y?tw:Xy,g={pages:a,pageParams:r},h=b(i,g);o=await p(g,h,y)}else{let y=t??a.length;do{let b=l===0?r[0]??i.initialPageParam:Xy(i,o);if(l>0&&b==null)break;o=await p(o,b),l++}while(l<y)}return o};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function Xy(t,{pages:e,pageParams:n}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,n[i],n):void 0}function tw(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var Qy=class extends th{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t){super();this.#r=!1,this.#o=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#a=t.client,this.#i=this.#a.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=Zy(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#s?.promise}setOptions(t){if(this.options={...this.#o,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Zy(this.options);if(e.data!==void 0)this.setState(Yy(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#i.remove(this)}setData(t,e){let n=Yl(this.state.data,t,this.options);return this.#l({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#l({type:"setState",state:t})}cancel(t){let e=this.#s?.promise;return this.#s?.cancel(t),e?e.then(en).catch(en):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>ti(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===fo||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>as(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!Zu(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#s?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#s?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#i.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#s)if(this.#r||this.#u())this.#s.cancel({revert:!0});else this.#s.cancelRetry();this.scheduleGc()}this.#i.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#u(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#l({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#s?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#s)return this.#s.continueRetry(),this.#s.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let l=this.observers.find((c)=>c.options.queryFn);if(l)this.setOptions(l.options)}let n=new AbortController,i=(l)=>{Object.defineProperty(l,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},s=()=>{let l=Ju(this.options,e),f=(()=>{let d={client:this.#a,queryKey:this.queryKey,meta:this.meta};return i(d),d})();if(this.#r=!1,this.options.persister)return this.options.persister(l,f,this);return l(f)},r=(()=>{let l={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#a,state:this.state,fetchFn:s};return i(l),l})();if((this.#t==="infinite"?qy(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#l({type:"fetch",meta:r.fetchOptions?.meta});this.#s=$u({initialPromise:e?.initialPromise,fn:r.fetchFn,onCancel:(l)=>{if(l instanceof ju&&l.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(l,c)=>{this.#l({type:"failed",failureCount:l,error:c})},onPause:()=>{this.#l({type:"pause"})},onContinue:()=>{this.#l({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let l=await this.#s.start();if(l===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(l),this.#i.config.onSuccess?.(l,this),this.#i.config.onSettled?.(l,this.state.error,this),l}catch(l){if(l instanceof ju){if(l.silent)return this.#s.promise;else if(l.revert){if(this.state.data===void 0)throw l;return this.state.data}}throw this.#l({type:"error",error:l}),this.#i.config.onError?.(l,this),this.#i.config.onSettled?.(this.state.data,l,this),l}finally{this.scheduleGc()}}#l(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...lp(n.data,this.options),fetchMeta:t.meta??null};case"success":let i={...n,...Yy(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?i:void 0,i;case"error":let s=t.error;return{...n,error:s,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),Re.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#i.notify({query:this,type:"updated",action:t})})}};function lp(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:op(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Yy(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Zy(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,i=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?i??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var up=class extends Bi{constructor(t,e){super();this.options=e,this.#t=t,this.#r=null,this.#o=Zl(),this.bindMethods(),this.setOptions(e)}#t;#e=void 0;#n=void 0;#i=void 0;#a;#s;#o;#r;#u;#l;#p;#h;#f;#c;#m=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#e.addObserver(this),Ky(this.#e,this.options))this.#d();else this.updateResult();this.#_()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return cp(this.#e,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return cp(this.#e,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#x(),this.#S(),this.#e.removeObserver(this)}setOptions(t){let e=this.options,n=this.#e;if(this.options=this.#t.defaultQueryOptions(t),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof ti(this.options.enabled,this.#e)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#b(),this.#e.setOptions(this.options),e._defaulted&&!ho(this.options,e))this.#t.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#e,observer:this});let i=this.hasListeners();if(i&&Jy(this.#e,n,this.options,e))this.#d();if(this.updateResult(),i&&(this.#e!==n||ti(this.options.enabled,this.#e)!==ti(e.enabled,this.#e)||as(this.options.staleTime,this.#e)!==as(e.staleTime,this.#e)))this.#g();let s=this.#v();if(i&&(this.#e!==n||ti(this.options.enabled,this.#e)!==ti(e.enabled,this.#e)||s!==this.#c))this.#y(s)}getOptimisticResult(t){let e=this.#t.getQueryCache().build(this.#t,t),n=this.createResult(e,t);if(nw(this,n))this.#i=n,this.#s=this.options,this.#a=this.#e.state;return n}getCurrentResult(){return this.#i}trackResult(t,e){return new Proxy(t,{get:(n,i)=>{if(this.trackProp(i),e?.(i),i==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(n,i)}})}trackProp(t){this.#m.add(t)}getCurrentQuery(){return this.#e}refetch({...t}={}){return this.fetch({...t})}fetchOptimistic(t){let e=this.#t.defaultQueryOptions(t),n=this.#t.getQueryCache().build(this.#t,e);return n.fetch().then(()=>this.createResult(n,e))}fetch(t){return this.#d({...t,cancelRefetch:t.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#i))}#d(t){this.#b();let e=this.#e.fetch(this.options,t);if(!t?.throwOnError)e=e.catch(en);return e}#g(){this.#x();let t=as(this.options.staleTime,this.#e);if(Ss.isServer()||this.#i.isStale||!Xl(t))return;let n=Zu(this.#i.dataUpdatedAt,t)+1;this.#h=_s.setTimeout(()=>{if(!this.#i.isStale)this.updateResult()},n)}#v(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#e):this.options.refetchInterval)??!1}#y(t){if(this.#S(),this.#c=t,Ss.isServer()||ti(this.options.enabled,this.#e)===!1||!Xl(this.#c)||this.#c===0)return;this.#f=_s.setInterval(()=>{if(this.options.refetchIntervalInBackground||uo.isFocused())this.#d()},this.#c)}#_(){this.#g(),this.#y(this.#v())}#x(){if(this.#h!==void 0)_s.clearTimeout(this.#h),this.#h=void 0}#S(){if(this.#f!==void 0)_s.clearInterval(this.#f),this.#f=void 0}createResult(t,e){let n=this.#e,i=this.options,s=this.#i,a=this.#a,r=this.#s,l=t!==n?t.state:this.#n,{state:c}=t,f={...c},d=!1,u;if(e._optimisticResults){let M=this.hasListeners(),C=!M&&Ky(t,e),O=M&&Jy(t,n,e,i);if(C||O)f={...f,...lp(c.data,t.options)};if(e._optimisticResults==="isRestoring")f.fetchStatus="idle"}let{error:p,errorUpdatedAt:y,status:b}=f;u=f.data;let g=!1;if(e.placeholderData!==void 0&&u===void 0&&b==="pending"){let M;if(s?.isPlaceholderData&&e.placeholderData===r?.placeholderData)M=s.data,g=!0;else M=typeof e.placeholderData==="function"?e.placeholderData(this.#p?.state.data,this.#p):e.placeholderData;if(M!==void 0)b="success",u=Yl(s?.data,M,e),d=!0}if(e.select&&u!==void 0&&!g)if(s&&u===a?.data&&e.select===this.#u)u=this.#l;else try{this.#u=e.select,u=e.select(u),u=Yl(s?.data,u,e),this.#l=u,this.#r=null}catch(M){this.#r=M}if(this.#r)p=this.#r,u=this.#l,y=Date.now(),b="error";let h=f.fetchStatus==="fetching",m=b==="pending",_=b==="error",x=m&&h,T=u!==void 0,v={status:b,fetchStatus:f.fetchStatus,isPending:m,isSuccess:b==="success",isError:_,isInitialLoading:x,isLoading:x,data:u,dataUpdatedAt:f.dataUpdatedAt,error:p,errorUpdatedAt:y,failureCount:f.fetchFailureCount,failureReason:f.fetchFailureReason,errorUpdateCount:f.errorUpdateCount,isFetched:t.isFetched(),isFetchedAfterMount:f.dataUpdateCount>l.dataUpdateCount||f.errorUpdateCount>l.errorUpdateCount,isFetching:h,isRefetching:h&&!m,isLoadingError:_&&!T,isPaused:f.fetchStatus==="paused",isPlaceholderData:d,isRefetchError:_&&T,isStale:hp(t,e),refetch:this.refetch,promise:this.#o,isEnabled:ti(e.enabled,t)!==!1};if(this.options.experimental_prefetchInRender){let M=v.data!==void 0,C=v.status==="error"&&!M,O=(j)=>{if(C)j.reject(v.error);else if(M)j.resolve(v.data)},R=()=>{let j=this.#o=v.promise=Zl();O(j)},H=this.#o;switch(H.status){case"pending":if(t.queryHash===n.queryHash)O(H);break;case"fulfilled":if(C||v.data!==H.value)R();break;case"rejected":if(!C||v.error!==H.reason)R();break}}return v}updateResult(){let t=this.#i,e=this.createResult(this.#e,this.options);if(this.#a=this.#e.state,this.#s=this.options,this.#a.data!==void 0)this.#p=this.#e;if(ho(e,t))return;this.#i=e;let n=()=>{if(!t)return!0;let{notifyOnChangeProps:i}=this.options,s=typeof i==="function"?i():i;if(s==="all"||!s&&!this.#m.size)return!0;let a=new Set(s??this.#m);if(this.options.throwOnError)a.add("error");return Object.keys(this.#i).some((r)=>{let o=r;return this.#i[o]!==t[o]&&a.has(o)})};this.#M({listeners:n()})}#b(){let t=this.#t.getQueryCache().build(this.#t,this.options);if(t===this.#e)return;let e=this.#e;if(this.#e=t,this.#n=t.state,this.hasListeners())e?.removeObserver(this),t.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#_()}#M(t){Re.batch(()=>{if(t.listeners)this.listeners.forEach((e)=>{e(this.#i)});this.#t.getQueryCache().notify({query:this.#e,type:"observerResultsUpdated"})})}};function ew(t,e){return ti(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&ti(e.retryOnMount,t)===!1)}function Ky(t,e){return ew(t,e)||t.state.data!==void 0&&cp(t,e,e.refetchOnMount)}function cp(t,e,n){if(ti(e.enabled,t)!==!1&&as(e.staleTime,t)!=="static"){let i=typeof n==="function"?n(t):n;return i==="always"||i!==!1&&hp(t,e)}return!1}function Jy(t,e,n,i){return(t!==e||ti(i.enabled,t)===!1)&&(!n.suspense||t.state.status!=="error")&&hp(t,n)}function hp(t,e){return ti(e.enabled,t)!==!1&&t.isStaleByTime(as(e.staleTime,t))}function nw(t,e){if(!ho(t.getCurrentResult(),e))return!0;return!1}var jy=class extends th{#t;#e;#n;#i;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||fp(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#i?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#a({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#i=$u({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(a,r)=>{this.#a({type:"failed",failureCount:a,error:r})},onPause:()=>{this.#a({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let i=this.state.status==="pending",s=!this.#i.canStart();try{if(i)e();else{if(this.#a({type:"pending",variables:t,isPaused:s}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let r=await this.options.onMutate?.(t,n);if(r!==this.state.context)this.#a({type:"pending",context:r,variables:t,isPaused:s})}let a=await this.#i.start();return await this.#n.config.onSuccess?.(a,t,this.state.context,this,n),await this.options.onSuccess?.(a,t,this.state.context,n),await this.#n.config.onSettled?.(a,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(a,null,t,this.state.context,n),this.#a({type:"success",data:a}),a}catch(a){try{await this.#n.config.onError?.(a,t,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(a,t,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,a,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,a,t,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#a({type:"error",error:a}),a}finally{this.#n.runNext(this)}}#a(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),Re.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function fp(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Ql=class extends Bi{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let i=new jy({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(i),i}add(t){this.#t.add(t);let e=eh(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=eh(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let i=n.indexOf(t);if(i!==-1)n.splice(i,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=eh(t);if(typeof e==="string"){let i=this.#e.get(e)?.find((s)=>s.state.status==="pending");return!i||i===t}else return!0}runNext(t){let e=eh(t);if(typeof e==="string")return this.#e.get(e)?.find((i)=>i!==t&&i.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){Re.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Ku(e,n))}findAll(t={}){return this.getAll().filter((e)=>Ku(t,e))}notify(t){Re.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return Re.batch(()=>Promise.all(t.map((e)=>e.continue().catch(en))))}};function eh(t){return t.options.scope?.id}var dp=class extends Bi{#t;#e=void 0;#n;#i;constructor(t,e){super();this.#t=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;if(this.options=this.#t.defaultMutationOptions(t),!ho(this.options,e))this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#n,observer:this});if(e?.mutationKey&&this.options.mutationKey&&xs(e.mutationKey)!==xs(this.options.mutationKey))this.reset();else if(this.#n?.state.status==="pending")this.#n.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#n?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#s(t)}getCurrentResult(){return this.#e}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#a(),this.#s()}mutate(t,e){return this.#i=e,this.#n?.removeObserver(this),this.#n=this.#t.getMutationCache().build(this.#t,this.options),this.#n.addObserver(this),this.#n.execute(t)}#a(){let t=this.#n?.state??fp();this.#e={...t,isPending:t.status==="pending",isSuccess:t.status==="success",isError:t.status==="error",isIdle:t.status==="idle",mutate:this.mutate,reset:this.reset}}#s(t){Re.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,n=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};if(t?.type==="success"){try{this.#i.onSuccess?.(t.data,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(t.data,null,e,n,i)}catch(s){Promise.reject(s)}}else if(t?.type==="error"){try{this.#i.onError?.(t.error,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(void 0,t.error,e,n,i)}catch(s){Promise.reject(s)}}}this.listeners.forEach((e)=>{e(this.#e)})})}};var $y=class extends Bi{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let i=e.queryKey,s=e.queryHash??ql(i,e),a=this.get(s);if(!a)a=new Qy({client:t,queryKey:i,queryHash:s,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(i)}),this.add(a);return a}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){Re.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Qu(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>Qu(t,n)):e}notify(t){Re.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){Re.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){Re.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var pp=class{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t={}){this.#t=t.queryCache||new $y,this.#e=t.mutationCache||new Ql,this.#n=t.defaultOptions||{},this.#i=new Map,this.#a=new Map,this.#s=0}mount(){if(this.#s++,this.#s!==1)return;this.#o=uo.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#r=mo.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#s--,this.#s!==0)return;this.#o?.(),this.#o=void 0,this.#r?.(),this.#r=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),i=n.state.data;if(i===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(as(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(i)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let i=n.data;return[e,i]})}setQueryData(t,e,n){let i=this.defaultQueryOptions({queryKey:t}),a=this.#t.get(i.queryHash)?.state.data,r=zy(e,a);if(r===void 0)return;return this.#t.build(this,i).setData(r,{...n,manual:!0})}setQueriesData(t,e,n){return Re.batch(()=>this.#t.findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;Re.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return Re.batch(()=>(n.findAll(t).forEach((i)=>{i.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},i=Re.batch(()=>this.#t.findAll(t).map((s)=>s.cancel(n)));return Promise.all(i).then(en).catch(en)}invalidateQueries(t,e={}){return Re.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},i=Re.batch(()=>this.#t.findAll(t).filter((s)=>!s.isDisabled()&&!s.isStatic()).map((s)=>{let a=s.fetch(void 0,n);if(!n.throwOnError)a=a.catch(en);return s.state.fetchStatus==="paused"?Promise.resolve():a}));return Promise.all(i).then(en)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(as(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(en).catch(en)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(en).catch(en)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(mo.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#i.set(xs(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((i)=>{if(pr(t,i.queryKey))Object.assign(n,i.defaultOptions)}),n}setMutationDefaults(t,e){this.#a.set(xs(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#a.values()],n={};return e.forEach((i)=>{if(pr(t,i.mutationKey))Object.assign(n,i.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=ql(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===fo)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var iw=Symbol.for("react.strict_mode");var sw=Symbol.for("react.consumer"),aw=Symbol.for("react.context");var t_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},rw=Object.assign,e_={};function Kl(t,e,n){this.props=t,this.context=e,this.refs=e_,this.updater=n||t_}Kl.prototype.isReactComponent={};Kl.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Kl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function n_(){}n_.prototype=Kl.prototype;function i_(t,e,n){this.props=t,this.context=e,this.refs=e_,this.updater=n||t_}var mp=i_.prototype=new n_;mp.constructor=i_;rw(mp,Kl.prototype);mp.isPureReactComponent=!0;var mr={H:null,A:null,T:null,S:null};var gp=iw;var nh=mr;var gr=function(t){return t={$$typeof:aw,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:sw,_context:t},t};var go=function(t,e){return mr.H.useCallback(t,e)},vr=function(t){return mr.H.useContext(t)};var Si=function(t,e){return mr.H.useEffect(t,e)};var Fs=function(t){return mr.H.useRef(t)},qn=function(t){return mr.H.useState(t)},vo=function(t,e,n){return mr.H.useSyncExternalStore(t,e,n)};var vp="19.2.5";var ow=Symbol.for("react.transitional.element");function s_(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var s in e)s!=="key"&&(n[s]=e[s])}else n=e;return e=n.ref,{$$typeof:ow,type:t,key:i,ref:e!==void 0?e:null,props:n}}var Pt=s_,Me=s_;var yp=gr(void 0),Jl=(t)=>{let e=vr(yp);if(t)return t;if(!e)throw Error("No QueryClient set, use QueryClientProvider to set one");return e},_p=({client:t,children:e})=>(Si(()=>(t.mount(),()=>{t.unmount()}),[t]),Pt(yp.Provider,{value:t,children:e}));function lw(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var cw=gr(lw()),a_=()=>vr(cw);var r_=(t,e,n)=>{let i=n?.state.error&&typeof t.throwOnError==="function"?po(t.throwOnError,[n.state.error,n]):t.throwOnError;if(t.suspense||t.experimental_prefetchInRender||i){if(!e.isReset())t.retryOnMount=!1}},o_=(t)=>{Si(()=>{t.clearReset()},[t])},l_=({result:t,errorResetBoundary:e,throwOnError:n,query:i,suspense:s})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(s&&t.data===void 0||po(n,[t.error,i]));var c_=gr(!1),u_=()=>vr(c_),AI=c_.Provider;var h_=(t)=>{if(t.suspense){let n=(s)=>s==="static"?s:Math.max(s??1000,1000),i=t.staleTime;if(t.staleTime=typeof i==="function"?(...s)=>n(i(...s)):n(i),typeof t.gcTime==="number")t.gcTime=Math.max(t.gcTime,1000)}},f_=(t,e)=>t.isLoading&&t.isFetching&&!e,d_=(t,e)=>t?.suspense&&e.isPending,xp=(t,e,n)=>e.fetchOptimistic(t).catch(()=>{n.clearReset()});function p_(t,e,n){let i=u_(),s=a_(),a=Jl(n),r=a.defaultQueryOptions(t);a.getDefaultOptions().queries?._experimental_beforeQuery?.(r);let o=a.getQueryCache().get(r.queryHash);r._optimisticResults=i?"isRestoring":"optimistic",h_(r),r_(r,s,o),o_(s);let l=!a.getQueryCache().get(r.queryHash),[c]=qn(()=>new e(a,r)),f=c.getOptimisticResult(r),d=!i&&t.subscribed!==!1;if(vo(go((u)=>{let p=d?c.subscribe(Re.batchCalls(u)):en;return c.updateResult(),p},[c,d]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),Si(()=>{c.setOptions(r)},[r,c]),d_(r,f))throw xp(r,c,s);if(l_({result:f,errorResetBoundary:s,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw f.error;if(a.getDefaultOptions().queries?._experimental_afterQuery?.(r,f),r.experimental_prefetchInRender&&!Ss.isServer()&&f_(f,i))(l?xp(r,c,s):o?.promise)?.catch(en).finally(()=>{c.updateResult()});return!r.notifyOnChangeProps?c.trackResult(f):f}function Sp(t,e){return p_(t,up,e)}function bp(t,e){let n=Jl(e),[i]=qn(()=>new dp(n,t));Si(()=>{i.setOptions(t)},[i,t]);let s=vo(go((r)=>i.subscribe(Re.batchCalls(r)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),a=go((r,o)=>{i.mutate(r,o).catch(en)},[i]);if(s.error&&po(i.options.throwOnError,[s.error]))throw s.error;return{...s,mutate:a,mutateAsync:s.mutate}}var m_,uw;function hw(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function g_(t){if(typeof document>"u"||document.body===null)return;let e=hw(t),n;try{n=uw?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let i=document.getElementById("hatch-space-failure-notice");if(i===null)i=document.createElement("div"),i.id="hatch-space-failure-notice",i.setAttribute("role","alert"),Object.assign(i.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(i);i.textContent=n??e,i.hidden=!1,clearTimeout(m_),m_=setTimeout(()=>{if(i!==null)i.hidden=!0},6000)}var y_=["light","dark"],fw=["blue","green","red","purple","pink","orange","monochrome"];function Mp(t,e){return typeof e==="string"&&t.includes(e)}function dw(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!Mp(y_,e.colorScheme)||!Mp(fw,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function Ep(t){let e=t.dataset.hatchColorScheme,n=Mp(y_,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function pw(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,Ep(e)}var v_=!1;function __(){if(v_||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(v_=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>Ep(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=dw(e.data);if(n==null)return;pw(n,t)});Ep(t)}function x_(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((i)=>i!==null&&typeof i==="object").map((i)=>({path:Array.isArray(i.path)?i.path.map(String):[],message:mw(i)}))}function S_(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function mw(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var b_=15000,gw=300000,vw=new Set([401,403,404]);function M_(t){let e=null,n=!1,i=null,s=null,a=!1,r=!1,o=null,l=null,c=new Set,f=(m)=>{for(let _ of[...c])_(m)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",u=()=>{if(l!=null)clearTimeout(l),l=null;if(n||c.size===0||!d())return;l=setTimeout(()=>{l=null,h().finally(u)},i??b_)},p=(m)=>{i=null,a=!0;let _=m.present.map(({since_ms:C,...O})=>({...O,sinceMs:C})),x={you:m.you,host:m.host,present:_},T=e,A=T!=null&&JSON.stringify(T)===JSON.stringify(x);if(!A)e=x;s=m.cursor;let v=[];if(T!=null){let C=new Map(T.present.map((R)=>[R.id,R])),O=new Map(_.map((R)=>[R.id,R]));for(let R of _)if(!C.has(R.id))v.push({type:"join",person:R});for(let R of T.present)if(!O.has(R.id))v.push({type:"leave",person:R})}let M=m.resync===!0||r;r=!1;for(let C of m.changes){if(C.call_id!=null&&t.isKnownCall(C.call_id))continue;M=!0,v.push({type:"change",by:C.by,atMs:C.at_ms})}if(M)t.refresh();if(v.length===0&&!A)f();for(let C of v)f(C)},y=()=>(n=!0,e=null,f(),null),b=()=>{if(i=Math.min((i??b_)*2,gw),s=null,r=a,e!=null)e=null,f();return null},g=async()=>{let m=new URL(globalThis.location?.href??"https://hatch.invalid/");m.hash="",m.search="";let _=new URL(s==null?"./_viewer":`./_viewer/${encodeURIComponent(s)}`,m),x;try{x=await globalThis.fetch(_.toString(),{headers:{accept:"application/json"}})}catch{return e}let T=await x.json().catch(()=>null);if(x.ok&&T?.ok!==!0)return y();if(!x.ok){let A=T?.error?.code;if(typeof A!=="string")return e;if(vw.has(x.status))return a?b():y();if(A==="peer_operation_unavailable")return b();return e}return p(T?.result),e},h=()=>{if(n)return Promise.resolve(null);return o??=g().catch(()=>e).finally(()=>{o=null}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(c.size>0&&d())h().finally(u);else u()});return{get:h,current:()=>e,subscribe(m){if(c.add(m),c.size===1)h().finally(u);return()=>{c.delete(m),u()}}}}class Bs extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,i=!1,s,a=[],r=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=i,this.code=s,this.issues=a,this.detail=r,this.name="SpaceActionError"}}var yw=new Set([400,401,403,404,409,413,415,422]),_w=3,xw=1000,E_=30000,Rp=!0;function Sw(t,e){if(e instanceof Bs&&yw.has(e.status))return!1;return e instanceof Bs&&e.retrySafe&&t<_w}function bw(t,e){let n=Math.min(E_,xw*2**t);return(e instanceof Bs&&e.retryAfterMs!=null?Math.min(E_,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var ei=new pp({mutationCache:new Ql({onSuccess:(t,e,n,i)=>{if(i.meta?.skipAutoInvalidate===!0)return;if(i.options.onSuccess===void 0&&i.options.onSettled===void 0)z_("all"),$l();else $l({refetchType:"none"})},onError:(t,e,n,i)=>{if(Rp&&i.options.onError===void 0&&i.options.onSettled===void 0)g_(t)}}),defaultOptions:{queries:{retry:Sw,retryDelay:bw,staleTime:30000,refetchOnWindowFocus:!1}}});ei.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)ei.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});ei.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)ei.getQueryCache().remove(t.query)});var T_="__hatchAuditSettle";function Mw(t=ei){if(typeof window>"u")return;let e=window;if(typeof e[T_]==="function")return;e[T_]=()=>t.isFetching()+t.isMutating()}Mw();__();var Ew="hatch:space:query-invalidated",Tw="hatch:space-action-auth-refresh-required",ww="hatch:space-action-auth-refresh-result",Aw="hatch:space-unavailable",P_="space_unavailable",Rw=["notary_missing","notary_expired","notary_invalid","credential_stale"],Cw=1e4,F_=1000,B_=30000,Nw=30000;function Dw(t){return typeof t==="object"&&t!=null&&t.type===Ew}function Lw(t){return Rw.includes(t)}function Uw(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return Lw(e.code)}function w_(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===P_}function A_(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:Tw,reason:t,requestId:e},"*"),!0}function Ow(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:Aw,reason:P_,actionCallId:t},"*"),!0}function Iw(t,e){return typeof t==="object"&&t!=null&&t.type===ww&&t.requestId===e}function Pw(){return`refresh-${k_()}`}function Fw(t){let e=Pw(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return A_(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((i,s)=>{let a=n.setTimeout(()=>{r(),s(Error("space action auth refresh timed out"))},Cw),r=()=>{n.clearTimeout(a),n.removeEventListener("message",o)},o=(l)=>{if(l.source!==n.parent)return;if(!Iw(l.data,e))return;if(r(),l.data.ok===!0){i(l.data);return}let c=typeof l.data.error==="string"&&l.data.error.length>0?l.data.error:"space action auth refresh failed";s(Error(c))};if(n.addEventListener("message",o),!A_(t,e))r(),s(Error("space action auth refresh is unavailable"))})}function Bw(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",i=null;try{i=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(i==null||i.length===0)return null;try{let s=new URL(t,n);return s.searchParams.set("viewer_assertion",i),s.toString()}catch{return null}}function zw(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var yo=new Map,sh=new Map,Tp=!1,jl=[];function tc(){return Date.now()}function Cp(t){let e=t-Nw;while(!0){let n=jl[0];if(n==null||n.tsMs>=e)break;jl.shift()}}function Hw(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function R_(t,e){if(e.length>t.length)return!1;return e.every((n,i)=>Hw(n,t[i]))}function Gw(t,e){return R_(t,e)||R_(e,t)}function kw(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function z_(t){let e=tc();Cp(e),jl.push({target:t,tsMs:e})}function C_(t,e){let n=tc();return Cp(n),jl.some((i)=>i.tsMs>=e&&(i.target==="all"||Gw(t,i.target)))}function N_(t){let e=tc();return Cp(e),jl.some((n)=>n.tsMs>=t)}function Vw(t){let e=tc();if(yo.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(yo.get(t)===e)yo.delete(t)},B_)}function Ww(t){let e=tc();for(let[n,i]of sh)if(e-i>B_*2)sh.delete(n);sh.set(t,e)}function D_(t){if(Tp)return;Tp=!0,ei.cancelQueries(),Ow(t)}function ih(){if(!Tp)return;throw new Bs("Space is no longer available",404)}function Xw(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function qw(t,e,n){let i=n==null?void 0:yo.get(n);if(i==null){L_(t,e);return}if(C_(e,i))return;window.setTimeout(()=>{if(C_(e,i))return;L_(t,e)},F_)}function Yw(t,e){let n=e==null?void 0:yo.get(e);if(n==null){wp(t);return}if(N_(n))return;window.setTimeout(()=>{if(N_(n))return;wp(t)},F_)}var $l=ei.invalidateQueries.bind(ei);ei.invalidateQueries=(...t)=>{let e=kw(t);if(e!=null)z_(e);return $l(...t)};function L_(t,e){if(t===ei)return $l({queryKey:e});return t.invalidateQueries({queryKey:e})}function wp(t){if(t===ei)return $l();return t.invalidateQueries()}var U_=!1;function Zw(t=ei){if(U_||typeof window>"u")return;U_=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!Dw(e.data))return;let n=Xw(e.data);if(n!=null)Ww(n);let i=zw(e.data);if(i==null)return;if(i.length===0){Yw(t,n);return}for(let s of i)qw(t,s,n)})}Zw();var Qw="./actions";function Kw(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function H_(t={}){let e=t.endpoint??Kw(Qw),n=t.fetch??globalThis.fetch,i=(a,r,o,l)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":l},body:JSON.stringify({action:a,args:r??{},actionCallId:l})}),s=async(a,r)=>{let o=await a.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${r} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(a,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let o=async(l)=>{ih();let c=k_();Vw(c);let f=await i(r,l,e,c);if(!f.ok){let d=await I_(f);if(f.status===404&&w_(d))D_(c),ih();if(Uw(d)){let u=await Fw(d.error.code);if(!("retrySafe"in d)||d.retrySafe!==!0)throw new Bs("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=Bw(e,u.iframeSrc);if(p==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);ih();let y=await i(r,l,p,c);if(!y.ok){let b=await I_(y);if(y.status===404&&w_(b))D_(c),ih();throw O_(r,"failed after auth refresh",y,b)}return s(y,r)}throw O_(r,"failed",f,d)}return s(f,r)};return(l)=>o(l).catch((c)=>{if(!Rp||c instanceof Bs)throw c;throw new Bs(Ap,0,void 0,!1,void 0,[],String(c))})}})}function O_(t,e,n,i){let s=x_(i),a=nA(t,e,n.status,i);return new Bs(!Rp?tA(i,a):s.length>0?S_(s):eA(n.status,i),n.status,aA(n),Jw(i),Dp(i),s,a)}function Jw(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var jw="Something went wrong. Please try again.",$w="The app is busy right now. Please try again in a moment.",Ap="The app could not confirm the result. Reload to check your changes before trying again.",Np=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function tA(t,e){let n=G_(t),i=Dp(t);return i!==void 0&&Np.has(i)&&n!==void 0&&n.length>0?n:e}function eA(t,e){let n=G_(e),i=Dp(e);if(i!==void 0&&Np.has(i)&&n!==void 0&&n.length>0)return n;if(i==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(i==="action_outcome_unknown")return Ap;if(n!==void 0&&/^response validation failed\b/.test(n))return Ap;if(t<502&&n!==void 0&&sA(n))return n;return t===429||t>=502?$w:jw}function nA(t,e,n,i){let s=typeof i==="string"?i:JSON.stringify(i??null);return`action ${t} ${e}: ${n} ${s}`}function G_(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var iA=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function sA(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!iA.test(t)}function Dp(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&Np.has(n)?n:void 0}function aA(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let i=Date.parse(e);if(Number.isFinite(i))return Math.max(0,i-Date.now());return}async function I_(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function k_(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var HP=M_({isKnownCall:(t)=>yo.has(t)||sh.has(t),refresh:()=>{wp(ei)}});function s1(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s1)}catch(t){console.error(t)}}function Up(t,e){var n=t.length;t.push(e);t:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<ah(s,e))t[i]=e,t[n]=s,n=i;else break t}}function bs(t){return t.length===0?null:t[0]}function ch(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>ah(o,n))l<s&&0>ah(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>ah(c,n))t[i]=c,t[l]=n,i=l;else break t}}return e}function ah(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var rs=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Op=performance,rs=function(){return Op.now()};else rh=Date,Ip=rh.now(),rs=function(){return rh.now()-Ip};var Op,rh,Ip,zs=[],ba=[],rA=1,zi=null,Yn=3,Pp=!1,ec=!1,nc=!1,Bp=!1,W_=typeof setTimeout==="function"?setTimeout:null,X_=typeof clearTimeout==="function"?clearTimeout:null,V_=typeof setImmediate<"u"?setImmediate:null;function oh(t){for(var e=bs(ba);e!==null;){if(e.callback===null)ch(ba);else if(e.startTime<=t)ch(ba),e.sortIndex=e.expirationTime,Up(zs,e);else break;e=bs(ba)}}function zp(t){if(nc=!1,oh(t),!ec)if(bs(zs)!==null)ec=!0,xo||(xo=!0,_o());else{var e=bs(ba);e!==null&&Hp(zp,e.startTime-t)}}var xo=!1,ic=-1,q_=5,Y_=-1;function Z_(){return Bp?!0:yr.unstable_now()-Y_<q_?!1:!0}function Lp(){if(Bp=!1,xo){var t=yr.unstable_now();Y_=t;var e=!0;try{t:{ec=!1,nc&&(nc=!1,X_(ic),ic=-1),Pp=!0;var n=Yn;try{e:{oh(t);for(zi=bs(zs);zi!==null&&!(zi.expirationTime>t&&Z_());){var i=zi.callback;if(typeof i==="function"){zi.callback=null,Yn=zi.priorityLevel;var s=i(zi.expirationTime<=t);if(t=yr.unstable_now(),typeof s==="function"){zi.callback=s,oh(t),e=!0;break e}zi===bs(zs)&&ch(zs),oh(t)}else ch(zs);zi=bs(zs)}if(zi!==null)e=!0;else{var a=bs(ba);a!==null&&Hp(zp,a.startTime-t),e=!1}}break t}finally{zi=null,Yn=n,Pp=!1}e=void 0}}finally{e?_o():xo=!1}}}var _o;if(typeof V_==="function")_o=function(){V_(Lp)};else if(typeof MessageChannel<"u")lh=new MessageChannel,Fp=lh.port2,lh.port1.onmessage=Lp,_o=function(){Fp.postMessage(null)};else _o=function(){W_(Lp,0)};var lh,Fp;function Hp(t,e){ic=W_(function(){t(yr.unstable_now())},e)}var uh=5,hh=1,fh=4,_r=3,Q_=null,dh=2,ph=function(t){t.callback=null},K_=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q_=0<t?Math.floor(1000/t):5},mh=function(){return Yn},J_=function(t){switch(Yn){case 1:case 2:case 3:var e=3;break;default:e=Yn}var n=Yn;Yn=e;try{return t()}finally{Yn=n}},gh=function(){Bp=!0},j_=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Yn;Yn=t;try{return e()}finally{Yn=n}},xr=function(t,e,n){var i=yr.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5000}return s=n+s,t={id:rA++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,Up(ba,t),bs(zs)===null&&t===bs(ba)&&(nc?(X_(ic),ic=-1):nc=!0,Hp(zp,n-i))):(t.sortIndex=s,Up(zs,t),ec||Pp||(ec=!0,xo||(xo=!0,_o()))),t},vh=Z_,$_=function(t){var e=Yn;return function(){var n=Yn;Yn=e;try{return t.apply(this,arguments)}finally{Yn=n}}};function tx(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tx)}catch(t){console.error(t)}}function oA(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ma(){}var lA={d:{f:Ma,r:function(){throw Error(oA(522))},D:Ma,C:Ma,L:Ma,m:Ma,X:Ma,S:Ma,M:Ma},p:0,findDOMNode:null};var Gp=lA;tx();function st(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function uA(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function qc(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function ES(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function TS(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ex(t){if(qc(t)!==t)throw Error(st(188))}function hA(t){var e=t.alternate;if(!e){if(e=qc(t),e===null)throw Error(st(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return ex(s),t;if(a===i)return ex(s),e;a=a.sibling}throw Error(st(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(st(189))}}if(n.alternate!==i)throw Error(st(190))}if(n.tag!==3)throw Error(st(188));return n.stateNode.current===n?t:e}function wS(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=wS(t),e!==null)return e;t=t.sibling}return null}var Xe=Object.assign,fA=Symbol.for("react.element"),yh=Symbol.for("react.transitional.element"),uc=Symbol.for("react.portal"),wo=Symbol.for("react.fragment"),AS=Symbol.for("react.strict_mode"),xm=Symbol.for("react.profiler"),RS=Symbol.for("react.consumer"),Ys=Symbol.for("react.context"),v0=Symbol.for("react.forward_ref"),Sm=Symbol.for("react.suspense"),bm=Symbol.for("react.suspense_list"),y0=Symbol.for("react.memo"),Ea=Symbol.for("react.lazy"),Mm=Symbol.for("react.activity"),dA=Symbol.for("react.memo_cache_sentinel"),nx=Symbol.iterator;function sc(t){if(t===null||typeof t!=="object")return null;return t=nx&&t[nx]||t["@@iterator"],typeof t==="function"?t:null}var pA=Symbol.for("react.client.reference");function Em(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===pA?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case wo:return"Fragment";case xm:return"Profiler";case AS:return"StrictMode";case Sm:return"Suspense";case bm:return"SuspenseList";case Mm:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case uc:return"Portal";case Ys:return t.displayName||"Context";case RS:return(t._context.displayName||"Context")+".Consumer";case v0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case y0:return e=t.displayName||null,e!==null?e:Em(t.type)||"Memo";case Ea:e=t._payload,t=t._init;try{return Em(t(e))}catch(n){}}return null}var hc=Array.isArray,Xt=nh,Te=Gp,Ar={pending:!1,data:null,method:null,action:null},Tm=[],Ao=-1;function As(t){return{current:t}}function Un(t){0>Ao||(t.current=Tm[Ao],Tm[Ao]=null,Ao--)}function Ge(t,e){Ao++,Tm[Ao]=t.current,t.current=e}var ws=As(null),Lc=As(null),Ia=As(null),Zh=As(null);function Qh(t,e){switch(Ge(Ia,e),Ge(Lc,t),Ge(ws,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?oS(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=oS(e),t=YM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Un(ws),Ge(ws,t)}function Xo(){Un(ws),Un(Lc),Un(Ia)}function wm(t){t.memoizedState!==null&&Ge(Zh,t);var e=ws.current,n=YM(e,t.type);e!==n&&(Ge(Lc,t),Ge(ws,n))}function Kh(t){Lc.current===t&&(Un(ws),Un(Lc)),Zh.current===t&&(Un(Zh),Vc._currentValue=Ar)}var kp,ix;function br(t){if(kp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);kp=e&&e[1]||"",ix=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kp+t+ix}var Vp=!1;function Wp(t,e){if(!t||Vp)return"";Vp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var u=p}Reflect.construct(t,[],d)}else{try{d.call()}catch(p){u=p}t.call(d.prototype)}}else{try{throw Error()}catch(p){u=p}(d=t())&&typeof d.catch==="function"&&d.catch(function(){})}}catch(p){if(p&&u&&typeof p.stack==="string")return[p.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=i&&0<=s);break}}}finally{Vp=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?br(n):""}function mA(t,e){switch(t.tag){case 26:case 27:case 5:return br(t.type);case 16:return br("Lazy");case 13:return t.child!==e&&e!==null?br("Suspense Fallback"):br("Suspense");case 19:return br("SuspenseList");case 0:case 15:return Wp(t.type,!1);case 11:return Wp(t.type.render,!1);case 1:return Wp(t.type,!0);case 31:return br("Activity");default:return""}}function sx(t){try{var e="",n=null;do e+=mA(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Am=Object.prototype.hasOwnProperty,_0=xr,Xp=ph,gA=vh,vA=gh,wi=rs,yA=mh,CS=hh,NS=dh,Jh=_r,_A=fh,DS=uh,xA=void 0,SA=void 0,Yc=null,Ai=null;function Na(t){if(typeof xA==="function"&&SA(t),Ai&&typeof Ai.setStrictMode==="function")try{Ai.setStrictMode(Yc,t)}catch(e){}}var Ri=Math.clz32?Math.clz32:EA,{log:bA,LN2:MA}=Math;function EA(t){return t>>>=0,t===0?32:31-(bA(t)/MA|0)|0}var _h=256,xh=262144,Sh=4194304;function Mr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ef(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var s=0,a=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=Mr(i):(r&=o,r!==0?s=Mr(r):n||(n=o&~t,n!==0&&(s=Mr(n))))):(o=i&~a,o!==0?s=Mr(o):r!==0?s=Mr(r):n||(n=i&~t,n!==0&&(s=Mr(n)))),s===0?0:e!==0&&e!==s&&(e&a)===0&&(a=s&-s,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:s}function Zc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function TA(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function LS(){var t=Sh;return Sh<<=1,(Sh&62914560)===0&&(Sh=4194304),t}function qp(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Tf(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function wA(t,e,n,i,s,a){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:o,expirationTimes:l,hiddenUpdates:c}=t;for(n=r&~n;0<n;){var f=31-Ri(n),d=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var p=u[f];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&US(t,i,0),a!==0&&s===0&&t.tag!==0&&(t.suspendedLanes|=a&~(r&~e))}function US(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Ri(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function OS(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ri(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}function IS(t,e){var n=e&-e;return n=(n&42)!==0?1:PS(n),(n&(t.suspendedLanes|e))!==0?0:n}function PS(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function x0(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function FS(){var t=Te.p;if(t!==0)return t;return t=window.event,t===void 0?32:n1(t.type)}function ax(t,e){var n=Te.p;try{return Te.p=t,e()}finally{Te.p=n}}var qa=Math.random().toString(36).slice(2),zn="__reactFiber$"+qa,mi="__reactProps$"+qa,Qc="__reactContainer$"+qa,Rm="__reactEvents$"+qa,AA="__reactListeners$"+qa,RA="__reactHandles$"+qa,rx="__reactResources$"+qa,Kc="__reactMarker$"+qa;function S0(t){delete t[zn],delete t[mi],delete t[Rm],delete t[AA],delete t[RA]}function Ro(t){var e=t[zn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Qc]||n[zn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=fS(t);t!==null;){if(n=t[zn])return n;t=fS(t)}return e}t=n,n=t.parentNode}return null}function nl(t){if(t=t[zn]||t[Qc]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function fc(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(st(33))}function Bo(t){var e=t[rx];return e||(e=t[rx]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ln(t){t[Kc]=!0}var BS=new Set,zS={};function zr(t,e){qo(t,e),qo(t+"Capture",e)}function qo(t,e){zS[t]=e;for(t=0;t<e.length;t++)BS.add(e[t])}var CA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ox={},lx={};function NA(t){if(Am.call(lx,t))return!0;if(Am.call(ox,t))return!1;if(CA.test(t))return lx[t]=!0;return ox[t]=!0,!1}function Lh(t,e,n){if(NA(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function bh(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Hs(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Gi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function HS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function DA(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get==="function"&&typeof i.set==="function"){var{get:s,set:a}=i;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Cm(t){if(!t._valueTracker){var e=HS(t)?"checked":"value";t._valueTracker=DA(t,e,""+t[e])}}function GS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=HS(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function jh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var LA=/[\n"\\]/g;function Wi(t){return t.replace(LA,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Nm(t,e,n,i,s,a,r,o){if(t.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.type=r:t.removeAttribute("type"),e!=null)if(r==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Gi(e)}else t.value!==""+Gi(e)&&(t.value=""+Gi(e));else r!=="submit"&&r!=="reset"||t.removeAttribute("value");e!=null?Dm(t,r,Gi(e)):n!=null?Dm(t,r,Gi(n)):i!=null&&t.removeAttribute("value"),s==null&&a!=null&&(t.defaultChecked=!!a),s!=null&&(t.checked=s&&typeof s!=="function"&&typeof s!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.name=""+Gi(o):t.removeAttribute("name")}function kS(t,e,n,i,s,a,r,o){if(a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&typeof a!=="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!==void 0&&e!==null)){Cm(t);return}n=n!=null?""+Gi(n):"",e=e!=null?""+Gi(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:s,i=typeof i!=="function"&&typeof i!=="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(t.name=r),Cm(t)}function Dm(t,e,n){e==="number"&&jh(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function zo(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{n=""+Gi(n),e=null;for(s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function VS(t,e,n){if(e!=null&&(e=""+Gi(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Gi(n):""}function WS(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(st(92));if(hc(i)){if(1<i.length)throw Error(st(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Gi(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),Cm(t)}function Yo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var UA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cx(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!=="number"||n===0||UA.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function XS(t,e,n){if(e!=null&&typeof e!=="object")throw Error(st(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var s in e)i=e[s],e.hasOwnProperty(s)&&n[s]!==i&&cx(t,s,i)}else for(var a in e)e.hasOwnProperty(a)&&cx(t,a,e[a])}function b0(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var OA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),IA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Uh(t){return IA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zs(){}var Lm=null;function M0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Co=null,Ho=null;function ux(t){var e=nl(t);if(e&&(t=e.stateNode)){var n=t[mi]||null;t:switch(t=e.stateNode,e.type){case"input":if(Nm(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Wi(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=i[mi]||null;if(!s)throw Error(st(90));Nm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&GS(i)}break t;case"textarea":VS(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&zo(t,!!n.multiple,e,!1)}}}var Yp=!1;function qS(t,e,n){if(Yp)return t(e,n);Yp=!0;try{var i=t(e);return i}finally{if(Yp=!1,Co!==null||Ho!==null){if(Ff(),Co&&(e=Co,t=Ho,Ho=Co=null,ux(e),t))for(e=0;e<t.length;e++)ux(t[e])}}}function Uc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[mi]||null;if(i===null)return null;n=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(st(231,e,typeof n));return n}var $s=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Um=!1;if($s)try{Er={},Object.defineProperty(Er,"passive",{get:function(){Um=!0}}),window.addEventListener("test",Er,Er),window.removeEventListener("test",Er,Er)}catch(t){Um=!1}var Er,Da=null,E0=null,Oh=null;function YS(){if(Oh)return Oh;var t,e=E0,n=e.length,i,s="value"in Da?Da.value:Da.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return Oh=s.slice(t,1<i?1-i:void 0)}function Ih(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Mh(){return!0}function hx(){return!1}function gi(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Mh:hx,this.isPropagationStopped=hx,this}return Xe(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Mh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Mh)},persist:function(){},isPersistent:Mh}),e}var Hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wf=gi(Hr),Jc=Xe({},Hr,{view:0,detail:0}),PA=gi(Jc),Zp,Qp,ac,Af=Xe({},Jc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:T0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==ac&&(ac&&t.type==="mousemove"?(Zp=t.screenX-ac.screenX,Qp=t.screenY-ac.screenY):Qp=Zp=0,ac=t),Zp},movementY:function(t){return"movementY"in t?t.movementY:Qp}}),fx=gi(Af),FA=Xe({},Af,{dataTransfer:0}),BA=gi(FA),zA=Xe({},Jc,{relatedTarget:0}),Kp=gi(zA),HA=Xe({},Hr,{animationName:0,elapsedTime:0,pseudoElement:0}),GA=gi(HA),kA=Xe({},Hr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),VA=gi(kA),WA=Xe({},Hr,{data:0}),dx=gi(WA),XA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},YA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ZA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=YA[t])?!!e[t]:!1}function T0(){return ZA}var QA=Xe({},Jc,{key:function(t){if(t.key){var e=XA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ih(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?qA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:T0,charCode:function(t){return t.type==="keypress"?Ih(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ih(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),KA=gi(QA),JA=Xe({},Af,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),px=gi(JA),jA=Xe({},Jc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:T0}),$A=gi(jA),tR=Xe({},Hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),eR=gi(tR),nR=Xe({},Af,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),iR=gi(nR),sR=Xe({},Hr,{newState:0,oldState:0}),aR=gi(sR),rR=[9,13,27,32],w0=$s&&"CompositionEvent"in window,_c=null;$s&&"documentMode"in document&&(_c=document.documentMode);var oR=$s&&"TextEvent"in window&&!_c,ZS=$s&&(!w0||_c&&8<_c&&11>=_c),mx=String.fromCharCode(32),gx=!1;function QS(t,e){switch(t){case"keyup":return rR.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function KS(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var No=!1;function lR(t,e){switch(t){case"compositionend":return KS(e);case"keypress":if(e.which!==32)return null;return gx=!0,mx;case"textInput":return t=e.data,t===mx&&gx?null:t;default:return null}}function cR(t,e){if(No)return t==="compositionend"||!w0&&QS(t,e)?(t=YS(),Oh=E0=Da=null,No=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ZS&&e.locale!=="ko"?null:e.data;default:return null}}var uR={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vx(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!uR[t.type]:e==="textarea"?!0:!1}function JS(t,e,n,i){Co?Ho?Ho.push(i):Ho=[i]:Co=i,e=vf(e,"onChange"),0<e.length&&(n=new wf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var xc=null,Oc=null;function hR(t){VM(t,0)}function Rf(t){var e=fc(t);if(GS(e))return t}function yx(t,e){if(t==="change")return e}var jS=!1;if($s){if($s){if(pc="oninput"in document,!pc)Ph=document.createElement("div"),Ph.setAttribute("oninput","return;"),pc=typeof Ph.oninput==="function";dc=pc}else dc=!1;jS=dc&&(!document.documentMode||9<document.documentMode)}var dc,pc,Ph;function _x(){xc&&(xc.detachEvent("onpropertychange",$S),Oc=xc=null)}function $S(t){if(t.propertyName==="value"&&Rf(Oc)){var e=[];JS(e,Oc,t,M0(t)),qS(hR,e)}}function fR(t,e,n){t==="focusin"?(_x(),xc=e,Oc=n,xc.attachEvent("onpropertychange",$S)):t==="focusout"&&_x()}function dR(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Rf(Oc)}function pR(t,e){if(t==="click")return Rf(e)}function mR(t,e){if(t==="input"||t==="change")return Rf(e)}function gR(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ci=typeof Object.is==="function"?Object.is:gR;function Ic(t,e){if(Ci(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Am.call(e,s)||!Ci(t[s],e[s]))return!1}return!0}function xx(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sx(t,e){var n=xx(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=xx(n)}}function tb(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?tb(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function eb(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=jh(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(i){n=!1}if(n)t=e.contentWindow;else break;e=jh(t.document)}return e}function A0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var vR=$s&&"documentMode"in document&&11>=document.documentMode,Do=null,Om=null,Sc=null,Im=!1;function bx(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Im||Do==null||Do!==jh(i)||(i=Do,("selectionStart"in i)&&A0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Sc&&Ic(Sc,i)||(Sc=i,i=vf(Om,"onSelect"),0<i.length&&(e=new wf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Do)))}function Sr(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Lo={animationend:Sr("Animation","AnimationEnd"),animationiteration:Sr("Animation","AnimationIteration"),animationstart:Sr("Animation","AnimationStart"),transitionrun:Sr("Transition","TransitionRun"),transitionstart:Sr("Transition","TransitionStart"),transitioncancel:Sr("Transition","TransitionCancel"),transitionend:Sr("Transition","TransitionEnd")},Jp={},nb={};$s&&(nb=document.createElement("div").style,("AnimationEvent"in window)||(delete Lo.animationend.animation,delete Lo.animationiteration.animation,delete Lo.animationstart.animation),("TransitionEvent"in window)||delete Lo.transitionend.transition);function Gr(t){if(Jp[t])return Jp[t];if(!Lo[t])return t;var e=Lo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in nb)return Jp[t]=e[n];return t}var ib=Gr("animationend"),sb=Gr("animationiteration"),ab=Gr("animationstart"),yR=Gr("transitionrun"),_R=Gr("transitionstart"),xR=Gr("transitioncancel"),rb=Gr("transitionend"),ob=new Map,Pm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pm.push("scrollEnd");function cs(t,e){ob.set(t,e),zr(e,[t])}var $h=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},Hi=[],Uo=0,R0=0;function Cf(){for(var t=Uo,e=R0=Uo=0;e<t;){var n=Hi[e];Hi[e++]=null;var i=Hi[e];Hi[e++]=null;var s=Hi[e];Hi[e++]=null;var a=Hi[e];if(Hi[e++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&lb(n,s,a)}}function Nf(t,e,n,i){Hi[Uo++]=t,Hi[Uo++]=e,Hi[Uo++]=n,Hi[Uo++]=i,R0|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function C0(t,e,n,i){return Nf(t,e,n,i),tf(t)}function kr(t,e){return Nf(t,null,null,e),tf(t)}function lb(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=t.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(s=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,s&&e!==null&&(s=31-Ri(n),t=a.hiddenUpdates,i=t[s],i===null?t[s]=[e]:i.push(e),e.lane=n|536870912),a):null}function tf(t){if(50<Nc)throw Nc=0,i0=null,Error(st(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Oo={};function SR(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ei(t,e,n,i){return new SR(t,e,n,i)}function N0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ks(t,e){var n=t.alternate;return n===null?(n=Ei(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function cb(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Fh(t,e,n,i,s,a){var r=0;if(i=t,typeof t==="function")N0(t)&&(r=1);else if(typeof t==="string")r=AC(t,n,ws.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Mm:return t=Ei(31,n,e,s),t.elementType=Mm,t.lanes=a,t;case wo:return Rr(n.children,s,a,e);case AS:r=8,s|=24;break;case xm:return t=Ei(12,n,e,s|2),t.elementType=xm,t.lanes=a,t;case Sm:return t=Ei(13,n,e,s),t.elementType=Sm,t.lanes=a,t;case bm:return t=Ei(19,n,e,s),t.elementType=bm,t.lanes=a,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case Ys:r=10;break t;case RS:r=9;break t;case v0:r=11;break t;case y0:r=14;break t;case Ea:r=16,i=null;break t}r=29,n=Error(st(130,t===null?"null":typeof t,"")),i=null}return e=Ei(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function Rr(t,e,n,i){return t=Ei(7,t,i,e),t.lanes=n,t}function jp(t,e,n){return t=Ei(6,t,null,e),t.lanes=n,t}function ub(t){var e=Ei(18,null,null,0);return e.stateNode=t,e}function $p(t,e,n){return e=Ei(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Mx=new WeakMap;function Xi(t,e){if(typeof t==="object"&&t!==null){var n=Mx.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:sx(e)},Mx.set(t,e),e}return{value:t,source:e,stack:sx(e)}}var Io=[],Po=0,ef=null,Pc=0,ki=[],Vi=0,ka=null,Ms=1,Es="";function Xs(t,e){Io[Po++]=Pc,Io[Po++]=ef,ef=t,Pc=e}function hb(t,e,n){ki[Vi++]=Ms,ki[Vi++]=Es,ki[Vi++]=ka,ka=t;var i=Ms;t=Es;var s=32-Ri(i)-1;i&=~(1<<s),n+=1;var a=32-Ri(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Ms=1<<32-Ri(e)+s|n<<s|i,Es=a+t}else Ms=1<<a|n<<s|i,Es=t}function D0(t){t.return!==null&&(Xs(t,1),hb(t,1,0))}function L0(t){for(;t===ef;)ef=Io[--Po],Io[Po]=null,Pc=Io[--Po],Io[Po]=null;for(;t===ka;)ka=ki[--Vi],ki[Vi]=null,Es=ki[--Vi],ki[Vi]=null,Ms=ki[--Vi],ki[Vi]=null}function fb(t,e){ki[Vi++]=Ms,ki[Vi++]=Es,ki[Vi++]=ka,Ms=e.id,Es=e.overflow,ka=t}var Hn=null,We=null,pe=!1,Pa=null,qi=!1,Fm=Error(st(519));function Va(t){var e=Error(st(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fc(Xi(e,t)),Fm}function Ex(t){var{stateNode:e,type:n,memoizedProps:i}=t;switch(e[zn]=t,e[mi]=i,n){case"dialog":ae("cancel",e),ae("close",e);break;case"iframe":case"object":case"embed":ae("load",e);break;case"video":case"audio":for(n=0;n<Gc.length;n++)ae(Gc[n],e);break;case"source":ae("error",e);break;case"img":case"image":case"link":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"input":ae("invalid",e),kS(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ae("invalid",e);break;case"textarea":ae("invalid",e),WS(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||qM(e.textContent,n)?(i.popover!=null&&(ae("beforetoggle",e),ae("toggle",e)),i.onScroll!=null&&ae("scroll",e),i.onScrollEnd!=null&&ae("scrollend",e),i.onClick!=null&&(e.onclick=Zs),e=!0):e=!1,e||Va(t,!0)}function Tx(t){for(Hn=t.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:qi=!1;return;case 27:case 3:qi=!0;return;default:Hn=Hn.return}}function So(t){if(t!==Hn)return!1;if(!pe)return Tx(t),pe=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||u0(t.type,t.memoizedProps);n=!n}if(n&&We&&Va(t),Tx(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(st(317));We=hS(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(st(317));We=hS(t)}else e===27?(e=We,Ya(t.type)?(t=p0,p0=null,We=t):We=e):We=Hn?Qi(t.stateNode.nextSibling):null;return!0}function Or(){We=Hn=null,pe=!1}function tm(){var t=Pa;return t!==null&&(di===null?di=t:di.push.apply(di,t),Pa=null),t}function Fc(t){Pa===null?Pa=[t]:Pa.push(t)}var Bm=As(null),Vr=null,Qs=null;function wa(t,e,n){Ge(Bm,e._currentValue),e._currentValue=n}function Js(t){t._currentValue=Bm.current,Un(Bm)}function zm(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Hm(t,e,n,i){var s=t.child;s!==null&&(s.return=t);for(;s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<e.length;l++)if(o.context===e[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),zm(a.return,n,t),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(st(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),zm(r,n,t),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function il(t,e,n,i){t=null;for(var s=e,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(st(387));if(r=r.memoizedProps,r!==null){var o=s.type;Ci(s.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(s===Zh.current){if(r=s.alternate,r===null)throw Error(st(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(t!==null?t.push(Vc):t=[Vc])}s=s.return}t!==null&&Hm(e,t,n,i),e.flags|=262144}function nf(t){for(t=t.firstContext;t!==null;){if(!Ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ir(t){Vr=t,Qs=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Gn(t){return db(Vr,t)}function Eh(t,e){return Vr===null&&Ir(t),db(t,e)}function db(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Qs===null){if(t===null)throw Error(st(308));Qs=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Qs=Qs.next=e;return n}var bR=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},MR=xr,ER=_r,yn={$$typeof:Ys,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function U0(){return{controller:new bR,data:new Map,refCount:0}}function jc(t){t.refCount--,t.refCount===0&&MR(ER,function(){t.controller.abort()})}var bc=null,Gm=0,Zo=0,Go=null;function TR(t,e){if(bc===null){var n=bc=[];Gm=0,Zo=sg(),Go={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Gm++,e.then(wx,wx),e}function wx(){if(--Gm===0&&bc!==null){Go!==null&&(Go.status="fulfilled");var t=bc;bc=null,Zo=0,Go=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function wR(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var s=0;s<n.length;s++)(0,n[s])(e)},function(s){i.status="rejected",i.reason=s;for(s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Ax=Xt.S;Xt.S=function(t,e){EM=wi(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&TR(t,e),Ax!==null&&Ax(t,e)};var Cr=As(null);function O0(){var t=Cr.current;return t!==null?t:Fe.pooledCache}function Bh(t,e){e===null?Ge(Cr,Cr.current):Ge(Cr,e.pool)}function pb(){var t=O0();return t===null?null:{parent:yn._currentValue,pool:t}}var sl=Error(st(460)),I0=Error(st(474)),Df=Error(st(542)),sf={then:function(){}};function Rx(t){return t=t.status,t==="fulfilled"||t==="rejected"}function mb(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Zs,Zs),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Nx(t),t;default:if(typeof e.status==="string")e.then(Zs,Zs);else{if(t=Fe,t!==null&&100<t.shellSuspendCounter)throw Error(st(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=i}},function(i){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Nx(t),t}throw Nr=e,sl}}function Tr(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw Nr=n,sl;throw n}}var Nr=null;function Cx(){if(Nr===null)throw Error(st(459));var t=Nr;return Nr=null,t}function Nx(t){if(t===sl||t===Df)throw Error(st(483))}var ko=null,Bc=0;function Th(t){var e=Bc;return Bc+=1,ko===null&&(ko=[]),mb(ko,t,e)}function rc(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function wh(t,e){if(e.$$typeof===fA)throw Error(st(525));throw t=Object.prototype.toString.call(e),Error(st(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function gb(t){function e(h,m){if(t){var _=h.deletions;_===null?(h.deletions=[m],h.flags|=16):_.push(m)}}function n(h,m){if(!t)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function s(h,m){return h=Ks(h,m),h.index=0,h.sibling=null,h}function a(h,m,_){if(h.index=_,!t)return h.flags|=1048576,m;if(_=h.alternate,_!==null)return _=_.index,_<m?(h.flags|=67108866,m):_;return h.flags|=67108866,m}function r(h){return t&&h.alternate===null&&(h.flags|=67108866),h}function o(h,m,_,x){if(m===null||m.tag!==6)return m=jp(_,h.mode,x),m.return=h,m;return m=s(m,_),m.return=h,m}function l(h,m,_,x){var T=_.type;if(T===wo)return f(h,m,_.props.children,x,_.key);if(m!==null&&(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===Ea&&Tr(T)===m.type))return m=s(m,_.props),rc(m,_),m.return=h,m;return m=Fh(_.type,_.key,_.props,null,h.mode,x),rc(m,_),m.return=h,m}function c(h,m,_,x){if(m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation)return m=$p(_,h.mode,x),m.return=h,m;return m=s(m,_.children||[]),m.return=h,m}function f(h,m,_,x,T){if(m===null||m.tag!==7)return m=Rr(_,h.mode,x,T),m.return=h,m;return m=s(m,_),m.return=h,m}function d(h,m,_){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=jp(""+m,h.mode,_),m.return=h,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case yh:return _=Fh(m.type,m.key,m.props,null,h.mode,_),rc(_,m),_.return=h,_;case uc:return m=$p(m,h.mode,_),m.return=h,m;case Ea:return m=Tr(m),d(h,m,_)}if(hc(m)||sc(m))return m=Rr(m,h.mode,_,null),m.return=h,m;if(typeof m.then==="function")return d(h,Th(m),_);if(m.$$typeof===Ys)return d(h,Eh(h,m),_);wh(h,m)}return null}function u(h,m,_,x){var T=m!==null?m.key:null;if(typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint")return T!==null?null:o(h,m,""+_,x);if(typeof _==="object"&&_!==null){switch(_.$$typeof){case yh:return _.key===T?l(h,m,_,x):null;case uc:return _.key===T?c(h,m,_,x):null;case Ea:return _=Tr(_),u(h,m,_,x)}if(hc(_)||sc(_))return T!==null?null:f(h,m,_,x,null);if(typeof _.then==="function")return u(h,m,Th(_),x);if(_.$$typeof===Ys)return u(h,m,Eh(h,_),x);wh(h,_)}return null}function p(h,m,_,x,T){if(typeof x==="string"&&x!==""||typeof x==="number"||typeof x==="bigint")return h=h.get(_)||null,o(m,h,""+x,T);if(typeof x==="object"&&x!==null){switch(x.$$typeof){case yh:return h=h.get(x.key===null?_:x.key)||null,l(m,h,x,T);case uc:return h=h.get(x.key===null?_:x.key)||null,c(m,h,x,T);case Ea:return x=Tr(x),p(h,m,_,x,T)}if(hc(x)||sc(x))return h=h.get(_)||null,f(m,h,x,T,null);if(typeof x.then==="function")return p(h,m,_,Th(x),T);if(x.$$typeof===Ys)return p(h,m,_,Eh(m,x),T);wh(m,x)}return null}function y(h,m,_,x){for(var T=null,A=null,v=m,M=m=0,C=null;v!==null&&M<_.length;M++){v.index>M?(C=v,v=null):C=v.sibling;var O=u(h,v,_[M],x);if(O===null){v===null&&(v=C);break}t&&v&&O.alternate===null&&e(h,v),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O,v=C}if(M===_.length)return n(h,v),pe&&Xs(h,M),T;if(v===null){for(;M<_.length;M++)v=d(h,_[M],x),v!==null&&(m=a(v,m,M),A===null?T=v:A.sibling=v,A=v);return pe&&Xs(h,M),T}for(v=i(v);M<_.length;M++)C=p(v,h,M,_[M],x),C!==null&&(t&&C.alternate!==null&&v.delete(C.key===null?M:C.key),m=a(C,m,M),A===null?T=C:A.sibling=C,A=C);return t&&v.forEach(function(R){return e(h,R)}),pe&&Xs(h,M),T}function b(h,m,_,x){if(_==null)throw Error(st(151));for(var T=null,A=null,v=m,M=m=0,C=null,O=_.next();v!==null&&!O.done;M++,O=_.next()){v.index>M?(C=v,v=null):C=v.sibling;var R=u(h,v,O.value,x);if(R===null){v===null&&(v=C);break}t&&v&&R.alternate===null&&e(h,v),m=a(R,m,M),A===null?T=R:A.sibling=R,A=R,v=C}if(O.done)return n(h,v),pe&&Xs(h,M),T;if(v===null){for(;!O.done;M++,O=_.next())O=d(h,O.value,x),O!==null&&(m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return pe&&Xs(h,M),T}for(v=i(v);!O.done;M++,O=_.next())O=p(v,h,M,O.value,x),O!==null&&(t&&O.alternate!==null&&v.delete(O.key===null?M:O.key),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return t&&v.forEach(function(H){return e(h,H)}),pe&&Xs(h,M),T}function g(h,m,_,x){if(typeof _==="object"&&_!==null&&_.type===wo&&_.key===null&&(_=_.props.children),typeof _==="object"&&_!==null){switch(_.$$typeof){case yh:t:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===wo){if(m.tag===7){n(h,m.sibling),x=s(m,_.props.children),x.return=h,h=x;break t}}else if(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===Ea&&Tr(T)===m.type){n(h,m.sibling),x=s(m,_.props),rc(x,_),x.return=h,h=x;break t}n(h,m);break}else e(h,m);m=m.sibling}_.type===wo?(x=Rr(_.props.children,h.mode,x,_.key),x.return=h,h=x):(x=Fh(_.type,_.key,_.props,null,h.mode,x),rc(x,_),x.return=h,h=x)}return r(h);case uc:t:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(h,m.sibling),x=s(m,_.children||[]),x.return=h,h=x;break t}else{n(h,m);break}else e(h,m);m=m.sibling}x=$p(_,h.mode,x),x.return=h,h=x}return r(h);case Ea:return _=Tr(_),g(h,m,_,x)}if(hc(_))return y(h,m,_,x);if(sc(_)){if(T=sc(_),typeof T!=="function")throw Error(st(150));return _=T.call(_),b(h,m,_,x)}if(typeof _.then==="function")return g(h,m,Th(_),x);if(_.$$typeof===Ys)return g(h,m,Eh(h,_),x);wh(h,_)}return typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint"?(_=""+_,m!==null&&m.tag===6?(n(h,m.sibling),x=s(m,_),x.return=h,h=x):(n(h,m),x=jp(_,h.mode,x),x.return=h,h=x),r(h)):n(h,m)}return function(h,m,_,x){try{Bc=0;var T=g(h,m,_,x);return ko=null,T}catch(v){if(v===sl||v===Df)throw v;var A=Ei(29,v,null,h.mode);return A.lanes=x,A.return=h,A}finally{}}}var Pr=gb(!0),vb=gb(!1),Ta=!1;function P0(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function km(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Dr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Lr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Ee&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,e=tf(t),lb(t,null,n),e}return Nf(t,i,e,n),tf(t)}function Mc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,OS(t,n)}}function em(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Vm=!1;function Ec(){if(Vm){var t=Go;if(t!==null)throw t}}function Tc(t,e,n,i){Vm=!1;var s=t.updateQueue;Ta=!1;var{firstBaseUpdate:a,lastBaseUpdate:r}=s,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?(le&u)===u:(i&u)===u){u!==0&&u===Zo&&(Vm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var y=t,b=o;u=e;var g=n;switch(b.tag){case 1:if(y=b.payload,typeof y==="function"){d=y.call(g,d,u);break t}d=y;break t;case 3:y.flags=y.flags&-65537|128;case 0:if(y=b.payload,u=typeof y==="function"?y.call(g,d,u):y,u===null||u===void 0)break t;d=Xe({},d,u);break t;case 2:Ta=!0}}u=o.callback,u!==null&&(t.flags|=64,p&&(t.flags|=8192),p=s.callbacks,p===null?s.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=d):f=f.next=p,r|=u;if(o=o.next,o===null)if(o=s.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}while(1);f===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Xa|=r,t.lanes=r,t.memoizedState=d}}function yb(t,e){if(typeof t!=="function")throw Error(st(191,t));t.call(e)}function _b(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)yb(n[t],e)}var Qo=As(null),af=As(0);function Dx(t,e){t=ia,Ge(af,t),Ge(Qo,e),ia=t|e.baseLanes}function Wm(){Ge(af,ia),Ge(Qo,Qo.current)}function F0(){ia=af.current,Un(Qo),Un(af)}var Ni=As(null),Yi=null;function Aa(t){var e=t.alternate;Ge(cn,cn.current&1),Ge(Ni,t),Yi===null&&(e===null||Qo.current!==null?Yi=t:e.memoizedState!==null&&(Yi=t))}function Xm(t){Ge(cn,cn.current),Ge(Ni,t),Yi===null&&(Yi=t)}function xb(t){t.tag===22?(Ge(cn,cn.current),Ge(Ni,t),Yi===null&&(Yi=t)):Ra(t)}function Ra(){Ge(cn,cn.current),Ge(Ni,Ni.current)}function Mi(t){Un(Ni),Yi===t&&(Yi=null),Un(cn)}var cn=As(0);function rf(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||f0(n)||d0(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ta=0,$t=null,Ie=null,gn=null,of=!1,Vo=!1,Fr=!1,lf=0,zc=0,Wo=null,AR=0;function nn(){throw Error(st(321))}function B0(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ci(t[n],e[n]))return!1;return!0}function z0(t,e,n,i,s,a){return ta=a,$t=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xt.H=t===null||t.memoizedState===null?Jb:K0,Fr=!1,a=n(i,s),Fr=!1,Vo&&(a=bb(e,n,i,s)),Sb(t),a}function Sb(t){Xt.H=Hc;var e=Ie!==null&&Ie.next!==null;if(ta=0,gn=Ie=$t=null,of=!1,zc=0,Wo=null,e)throw Error(st(300));t===null||_n||(t=t.dependencies,t!==null&&nf(t)&&(_n=!0))}function bb(t,e,n,i){$t=t;var s=0;do{if(Vo&&(Wo=null),zc=0,Vo=!1,25<=s)throw Error(st(301));if(s+=1,gn=Ie=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Xt.H=jb,a=e(n,i)}while(Vo);return a}function RR(){var t=Xt.H,e=t.useState()[0];return e=typeof e.then==="function"?$c(e):e,t=t.useState()[0],(Ie!==null?Ie.memoizedState:null)!==t&&($t.flags|=1024),e}function H0(){var t=lf!==0;return lf=0,t}function G0(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function k0(t){if(of){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}of=!1}ta=0,gn=Ie=$t=null,Vo=!1,zc=lf=0,Wo=null}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?$t.memoizedState=gn=t:gn=gn.next=t,gn}function un(){if(Ie===null){var t=$t.alternate;t=t!==null?t.memoizedState:null}else t=Ie.next;var e=gn===null?$t.memoizedState:gn.next;if(e!==null)gn=e,Ie=t;else{if(t===null){if($t.alternate===null)throw Error(st(467));throw Error(st(310))}Ie=t,t={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},gn===null?$t.memoizedState=gn=t:gn=gn.next=t}return gn}function Lf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $c(t){var e=zc;return zc+=1,Wo===null&&(Wo=[]),t=mb(Wo,t,e),e=$t,(gn===null?e.memoizedState:gn.next)===null&&(e=e.alternate,Xt.H=e===null||e.memoizedState===null?Jb:K0),t}function Uf(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return $c(t);if(t.$$typeof===Ys)return Gn(t)}throw Error(st(438,String(t)))}function V0(t){var e=null,n=$t.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=$t.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Lf(),$t.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=dA;return e.index++,n}function ea(t,e){return typeof e==="function"?e(t):e}function zh(t){var e=un();return W0(e,Ie,t)}function W0(t,e,n){var i=t.queue;if(i===null)throw Error(st(311));i.lastRenderedReducer=n;var s=t.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}e.baseQueue=s=a,i.pending=null}if(a=t.baseState,s===null)t.memoizedState=a;else{e=s.next;var o=r=null,l=null,c=e,f=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(le&d)===d:(ta&d)===d){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Zo&&(f=!0);else if((ta&u)===u){c=c.next,u===Zo&&(f=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,$t.lanes|=u,Xa|=u;d=c.action,Fr&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else u={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,$t.lanes|=d,Xa|=d;c=c.next}while(c!==null&&c!==e);if(l===null?r=a:l.next=o,!Ci(a,t.memoizedState)&&(_n=!0,f&&(n=Go,n!==null)))throw n;t.memoizedState=a,t.baseState=r,t.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function nm(t){var e=un(),n=e.queue;if(n===null)throw Error(st(311));n.lastRenderedReducer=t;var{dispatch:i,pending:s}=n,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);Ci(a,e.memoizedState)||(_n=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function Mb(t,e,n){var i=$t,s=un(),a=pe;if(a){if(n===void 0)throw Error(st(407));n=n()}else n=e();var r=!Ci((Ie||s).memoizedState,n);if(r&&(s.memoizedState=n,_n=!0),s=s.queue,X0(wb.bind(null,i,s,t),[t]),s.getSnapshot!==e||r||gn!==null&&gn.memoizedState.tag&1){if(i.flags|=2048,Ko(9,{destroy:void 0},Tb.bind(null,i,s,n,e),null),Fe===null)throw Error(st(349));a||(ta&127)!==0||Eb(i,e,n)}return n}function Eb(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=$t.updateQueue,e===null?(e=Lf(),$t.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Tb(t,e,n,i){e.value=n,e.getSnapshot=i,Ab(e)&&Rb(t)}function wb(t,e,n){return n(function(){Ab(e)&&Rb(t)})}function Ab(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ci(t,n)}catch(i){return!0}}function Rb(t){var e=kr(t,2);e!==null&&pi(e,t,2)}function qm(t){var e=ni();if(typeof t==="function"){var n=t;if(t=n(),Fr){Na(!0);try{n()}finally{Na(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:t},e}function Cb(t,e,n,i){return t.baseState=n,W0(t,Ie,typeof i==="function"?i:ea)}function CR(t,e,n,i,s){if(If(t))throw Error(st(485));if(t=e.action,t!==null){var a={payload:s,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Xt.T!==null?n(!0):a.isTransition=!1,i(a),n=e.pending,n===null?(a.next=e.pending=a,Nb(e,a)):(a.next=n.next,e.pending=n.next=a)}}function Nb(t,e){var{action:n,payload:i}=e,s=t.state;if(e.isTransition){var a=Xt.T,r={};Xt.T=r;try{var o=n(s,i),l=Xt.S;l!==null&&l(r,o),Lx(t,e,o)}catch(c){Ym(t,e,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Xt.T=a}}else try{a=n(s,i),Lx(t,e,a)}catch(c){Ym(t,e,c)}}function Lx(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(i){Ux(t,e,i)},function(i){return Ym(t,e,i)}):Ux(t,e,n)}function Ux(t,e,n){e.status="fulfilled",e.value=n,Db(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Nb(t,n)))}function Ym(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,Db(e),e=e.next;while(e!==i)}t.action=null}function Db(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Lb(t,e){return e}function Ox(t,e){if(pe){var n=Fe.formState;if(n!==null){t:{var i=$t;if(pe){if(We){e:{var s=We;for(var a=qi;s.nodeType!==8;){if(!a){s=null;break e}if(s=Qi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){We=Qi(s.nextSibling),i=s.data==="F!";break t}}Va(i)}i=!1}i&&(e=n[0])}}return n=ni(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lb,lastRenderedState:e},n.queue=i,n=Zb.bind(null,$t,i),i.dispatch=n,i=qm(!1),a=Q0.bind(null,$t,!1,i.queue),i=ni(),s={state:e,dispatch:null,action:t,pending:null},i.queue=s,n=CR.bind(null,$t,s,a,n),s.dispatch=n,i.memoizedState=t,[e,n,!1]}function Ix(t){var e=un();return Ub(e,Ie,t)}function Ub(t,e,n){if(e=W0(t,e,Lb)[0],t=zh(ea)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var i=$c(e)}catch(r){if(r===sl)throw Df;throw r}else i=e;e=un();var s=e.queue,a=s.dispatch;return n!==e.memoizedState&&($t.flags|=2048,Ko(9,{destroy:void 0},NR.bind(null,s,n),null)),[i,a,t]}function NR(t,e){t.action=e}function Px(t){var e=un(),n=Ie;if(n!==null)return Ub(e,n,t);un(),e=e.memoizedState,n=un();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function Ko(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=$t.updateQueue,e===null&&(e=Lf(),$t.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function Ob(){return un().memoizedState}function Hh(t,e,n,i){var s=ni();$t.flags|=t,s.memoizedState=Ko(1|e,{destroy:void 0},n,i===void 0?null:i)}function Of(t,e,n,i){var s=un();i=i===void 0?null:i;var a=s.memoizedState.inst;Ie!==null&&i!==null&&B0(i,Ie.memoizedState.deps)?s.memoizedState=Ko(e,a,n,i):($t.flags|=t,s.memoizedState=Ko(1|e,a,n,i))}function Fx(t,e){Hh(8390656,8,t,e)}function X0(t,e){Of(2048,8,t,e)}function DR(t){$t.flags|=4;var e=$t.updateQueue;if(e===null)e=Lf(),$t.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Ib(t){var e=un().memoizedState;return DR({ref:e,nextImpl:t}),function(){if((Ee&2)!==0)throw Error(st(440));return e.impl.apply(void 0,arguments)}}function Pb(t,e){return Of(4,2,t,e)}function Fb(t,e){return Of(4,4,t,e)}function Bb(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function zb(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Of(4,4,Bb.bind(null,e,t),n)}function q0(){}function Hb(t,e){var n=un();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&B0(e,i[1]))return i[0];return n.memoizedState=[t,e],t}function Gb(t,e){var n=un();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&B0(e,i[1]))return i[0];if(i=t(),Fr){Na(!0);try{t()}finally{Na(!1)}}return n.memoizedState=[i,e],i}function Y0(t,e,n){if(n===void 0||(ta&1073741824)!==0&&(le&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=wM(),$t.lanes|=t,Xa|=t,n}function kb(t,e,n,i){if(Ci(n,e))return n;if(Qo.current!==null)return t=Y0(t,n,i),Ci(t,e)||(_n=!0),t;if((ta&42)===0||(ta&1073741824)!==0&&(le&261930)===0)return _n=!0,t.memoizedState=n;return t=wM(),$t.lanes|=t,Xa|=t,e}function Vb(t,e,n,i,s){var a=Te.p;Te.p=a!==0&&8>a?a:8;var r=Xt.T,o={};Xt.T=o,Q0(t,!1,e,n);try{var l=s(),c=Xt.S;if(c!==null&&c(o,l),l!==null&&typeof l==="object"&&typeof l.then==="function"){var f=wR(l,i);wc(t,e,f,Zi(t))}else wc(t,e,i,Zi(t))}catch(d){wc(t,e,{then:function(){},status:"rejected",reason:d},Zi())}finally{Te.p=a,r!==null&&o.types!==null&&(r.types=o.types),Xt.T=r}}function LR(){}function Zm(t,e,n,i){if(t.tag!==5)throw Error(st(476));var s=Wb(t).queue;Vb(t,s,e,Ar,n===null?LR:function(){return Xb(t),n(i)})}function Wb(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Ar,baseState:Ar,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:Ar},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Xb(t){var e=Wb(t);e.next===null&&(e=t.alternate.memoizedState),wc(t,e.next.queue,{},Zi())}function Z0(){return Gn(Vc)}function qb(){return un().memoizedState}function Yb(){return un().memoizedState}function UR(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Zi();t=Dr(n);var i=Lr(e,t,n);i!==null&&(pi(i,e,n),Mc(i,e,n)),e={cache:U0()},t.payload=e;return}e=e.return}}function OR(t,e,n){var i=Zi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},If(t)?Qb(e,n):(n=C0(t,e,n,i),n!==null&&(pi(n,t,i),Kb(n,e,i)))}function Zb(t,e,n){var i=Zi();wc(t,e,n,i)}function wc(t,e,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(If(t))Qb(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Ci(o,r))return Nf(t,e,s,0),Fe===null&&Cf(),!1}catch(l){}finally{}if(n=C0(t,e,s,i),n!==null)return pi(n,t,i),Kb(n,e,i),!0}return!1}function Q0(t,e,n,i){if(i={lane:2,revertLane:sg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},If(t)){if(e)throw Error(st(479))}else e=C0(t,n,i,2),e!==null&&pi(e,t,2)}function If(t){var e=t.alternate;return t===$t||e!==null&&e===$t}function Qb(t,e){Vo=of=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Kb(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,OS(t,n)}}var Hc={readContext:Gn,use:Uf,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn};Hc.useEffectEvent=nn;var Jb={readContext:Gn,use:Uf,useCallback:function(t,e){return ni().memoizedState=[t,e===void 0?null:e],t},useContext:Gn,useEffect:Fx,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Hh(4194308,4,Bb.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Hh(4194308,4,t,e)},useInsertionEffect:function(t,e){Hh(4,2,t,e)},useMemo:function(t,e){var n=ni();e=e===void 0?null:e;var i=t();if(Fr){Na(!0);try{t()}finally{Na(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=ni();if(n!==void 0){var s=n(e);if(Fr){Na(!0);try{n(e)}finally{Na(!1)}}}else s=e;return i.memoizedState=i.baseState=s,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},i.queue=t,t=t.dispatch=OR.bind(null,$t,t),[i.memoizedState,t]},useRef:function(t){var e=ni();return t={current:t},e.memoizedState=t},useState:function(t){t=qm(t);var e=t.queue,n=Zb.bind(null,$t,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:q0,useDeferredValue:function(t,e){var n=ni();return Y0(n,t,e)},useTransition:function(){var t=qm(!1);return t=Vb.bind(null,$t,t.queue,!0,!1),ni().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=$t,s=ni();if(pe){if(n===void 0)throw Error(st(407));n=n()}else{if(n=e(),Fe===null)throw Error(st(349));(le&127)!==0||Eb(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,Fx(wb.bind(null,i,a,t),[t]),i.flags|=2048,Ko(9,{destroy:void 0},Tb.bind(null,i,a,n,e),null),n},useId:function(){var t=ni(),e=Fe.identifierPrefix;if(pe){var n=Es,i=Ms;n=(i&~(1<<32-Ri(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=lf++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=AR++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Z0,useFormState:Ox,useActionState:Ox,useOptimistic:function(t){var e=ni();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=Q0.bind(null,$t,!0,n),n.dispatch=e,[t,e]},useMemoCache:V0,useCacheRefresh:function(){return ni().memoizedState=UR.bind(null,$t)},useEffectEvent:function(t){var e=ni(),n={impl:t};return e.memoizedState=n,function(){if((Ee&2)!==0)throw Error(st(440));return n.impl.apply(void 0,arguments)}}},K0={readContext:Gn,use:Uf,useCallback:Hb,useContext:Gn,useEffect:X0,useImperativeHandle:zb,useInsertionEffect:Pb,useLayoutEffect:Fb,useMemo:Gb,useReducer:zh,useRef:Ob,useState:function(){return zh(ea)},useDebugValue:q0,useDeferredValue:function(t,e){var n=un();return kb(n,Ie.memoizedState,t,e)},useTransition:function(){var t=zh(ea)[0],e=un().memoizedState;return[typeof t==="boolean"?t:$c(t),e]},useSyncExternalStore:Mb,useId:qb,useHostTransitionStatus:Z0,useFormState:Ix,useActionState:Ix,useOptimistic:function(t,e){var n=un();return Cb(n,Ie,t,e)},useMemoCache:V0,useCacheRefresh:Yb};K0.useEffectEvent=Ib;var jb={readContext:Gn,use:Uf,useCallback:Hb,useContext:Gn,useEffect:X0,useImperativeHandle:zb,useInsertionEffect:Pb,useLayoutEffect:Fb,useMemo:Gb,useReducer:nm,useRef:Ob,useState:function(){return nm(ea)},useDebugValue:q0,useDeferredValue:function(t,e){var n=un();return Ie===null?Y0(n,t,e):kb(n,Ie.memoizedState,t,e)},useTransition:function(){var t=nm(ea)[0],e=un().memoizedState;return[typeof t==="boolean"?t:$c(t),e]},useSyncExternalStore:Mb,useId:qb,useHostTransitionStatus:Z0,useFormState:Px,useActionState:Px,useOptimistic:function(t,e){var n=un();if(Ie!==null)return Cb(n,Ie,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:V0,useCacheRefresh:Yb};jb.useEffectEvent=Ib;function im(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n===null||n===void 0?e:Xe({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Qm={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Zi(),s=Dr(i);s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=Lr(t,s,i),e!==null&&(pi(e,t,i),Mc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Zi(),s=Dr(i);s.tag=1,s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=Lr(t,s,i),e!==null&&(pi(e,t,i),Mc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Zi(),i=Dr(n);i.tag=2,e!==void 0&&e!==null&&(i.callback=e),e=Lr(t,i,n),e!==null&&(pi(e,t,n),Mc(e,t,n))}};function Bx(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!Ic(n,i)||!Ic(s,a):!0}function zx(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Qm.enqueueReplaceState(e,e.state,null)}function Br(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Xe({},n));for(var s in t)n[s]===void 0&&(n[s]=t[s])}return n}function IR(t){$h(t)}function PR(t){console.error(t)}function FR(t){$h(t)}function cf(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function Hx(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Km(t,e,n){return n=Dr(n),n.tag=3,n.payload={element:null},n.callback=function(){cf(t,e)},n}function $b(t){return t=Dr(t),t.tag=3,t}function tM(t,e,n,i){var s=n.type.getDerivedStateFromError;if(typeof s==="function"){var a=i.value;t.payload=function(){return s(a)},t.callback=function(){Hx(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(t.callback=function(){Hx(e,n,i),typeof s!=="function"&&(Fa===null?Fa=new Set([this]):Fa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function BR(t,e,n,i,s){if(n.flags|=32768,i!==null&&typeof i==="object"&&typeof i.then==="function"){if(e=n.alternate,e!==null&&il(e,n,s,!0),n=Ni.current,n!==null){switch(n.tag){case 31:case 13:return Yi===null?pf():n.alternate===null&&sn===0&&(sn=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===sf?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),pm(t,i,s)),!1;case 22:return n.flags|=65536,i===sf?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),pm(t,i,s)),!1}throw Error(st(435,n.tag))}return pm(t,i,s),pf(),!1}if(pe)return e=Ni.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,i!==Fm&&(t=Error(st(422),{cause:i}),Fc(Xi(t,n)))):(i!==Fm&&(e=Error(st(423),{cause:i}),Fc(Xi(e,n))),t=t.current.alternate,t.flags|=65536,s&=-s,t.lanes|=s,i=Xi(i,n),s=Km(t.stateNode,i,s),em(t,s),sn!==4&&(sn=2)),!1;var a=Error(st(520),{cause:i});if(a=Xi(a,n),Cc===null?Cc=[a]:Cc.push(a),sn!==4&&(sn=2),e===null)return!0;i=Xi(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=s&-s,n.lanes|=t,t=Km(n.stateNode,i,t),em(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||a!==null&&typeof a.componentDidCatch==="function"&&(Fa===null||!Fa.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=$b(s),tM(s,t,n,i),em(n,s),!1}n=n.return}while(n!==null);return!1}var J0=Error(st(461)),_n=!1;function Bn(t,e,n,i){e.child=t===null?vb(e,null,n,i):Pr(e,t.child,n,i)}function Gx(t,e,n,i,s){n=n.render;var a=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;if(Ir(e),i=z0(t,e,n,r,a,s),o=H0(),t!==null&&!_n)return G0(t,e,s),na(t,e,s);return pe&&o&&D0(e),e.flags|=1,Bn(t,e,i,s),e.child}function kx(t,e,n,i,s){if(t===null){var a=n.type;if(typeof a==="function"&&!N0(a)&&a.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=a,eM(t,e,a,i,s);return t=Fh(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t}if(a=t.child,!j0(t,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Ic,n(r,i)&&t.ref===e.ref)return na(t,e,s)}return e.flags|=1,t=Ks(a,i),t.ref=e.ref,t.return=e,e.child=t}function eM(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(Ic(a,i)&&t.ref===e.ref)if(_n=!1,e.pendingProps=i=a,j0(t,s))(t.flags&131072)!==0&&(_n=!0);else return e.lanes=t.lanes,na(t,e,s)}return Jm(t,e,n,i,s)}function nM(t,e,n,i){var s=i.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){i=e.child=t.child;for(s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,e.child=null;return Vx(t,e,a,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Bh(e,a!==null?a.cachePool:null),a!==null?Dx(e,a):Wm(),xb(e);else return i=e.lanes=536870912,Vx(t,e,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Bh(e,a.cachePool),Dx(e,a),Ra(e),e.memoizedState=null):(t!==null&&Bh(e,null),Wm(),Ra(e));return Bn(t,e,s,n),e.child}function mc(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Vx(t,e,n,i,s){var a=O0();return a=a===null?null:{parent:yn._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&Bh(e,null),Wm(),xb(e),t!==null&&il(t,e,i,!0),e.childLanes=s,null}function Gh(t,e){return e=uf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Wx(t,e,n){return Pr(e,t.child,null,n),t=Gh(e,e.pendingProps),t.flags|=2,Mi(e),e.memoizedState=null,t}function zR(t,e,n){var i=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(pe){if(i.mode==="hidden")return t=Gh(e,i),e.lanes=536870912,mc(null,t);if(Xm(e),(t=We)?(t=QM(t,qi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ms,overflow:Es}:null,retryLane:536870912,hydrationErrors:null},n=ub(t),n.return=e,e.child=n,Hn=e,We=null)):t=null,t===null)throw Va(e);return e.lanes=536870912,null}return Gh(e,i)}var a=t.memoizedState;if(a!==null){var r=a.dehydrated;if(Xm(e),s)if(e.flags&256)e.flags&=-257,e=Wx(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(st(558));else if(_n||il(t,e,n,!1),s=(n&t.childLanes)!==0,_n||s){if(i=Fe,i!==null&&(r=IS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,kr(t,r),pi(i,t,r),J0;pf(),e=Wx(t,e,n)}else t=a.treeContext,We=Qi(r.nextSibling),Hn=e,pe=!0,Pa=null,qi=!1,t!==null&&fb(e,t),e=Gh(e,i),e.flags|=4096;return e}return t=Ks(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function kh(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(st(284));if(t===null||t.ref!==n)e.flags|=4194816}}function Jm(t,e,n,i,s){if(Ir(e),n=z0(t,e,n,i,void 0,s),i=H0(),t!==null&&!_n)return G0(t,e,s),na(t,e,s);return pe&&i&&D0(e),e.flags|=1,Bn(t,e,n,s),e.child}function Xx(t,e,n,i,s,a){if(Ir(e),e.updateQueue=null,n=bb(e,i,n,s),Sb(t),i=H0(),t!==null&&!_n)return G0(t,e,a),na(t,e,a);return pe&&i&&D0(e),e.flags|=1,Bn(t,e,n,a),e.child}function qx(t,e,n,i,s){if(Ir(e),e.stateNode===null){var a=Oo,r=n.contextType;typeof r==="object"&&r!==null&&(a=Gn(r)),a=new n(i,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Qm,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=i,a.state=e.memoizedState,a.refs={},P0(e),r=n.contextType,a.context=typeof r==="object"&&r!==null?Gn(r):Oo,a.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(im(e,n,r,i),a.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof a.getSnapshotBeforeUpdate==="function"||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(r=a.state,typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Qm.enqueueReplaceState(a,a.state,null),Tc(e,i,a,s),Ec(),a.state=e.memoizedState),typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!0}else if(t===null){a=e.stateNode;var o=e.memoizedProps,l=Br(n,o);a.props=l;var c=a.context,f=n.contextType;r=Oo,typeof f==="object"&&f!==null&&(r=Gn(f));var d=n.getDerivedStateFromProps;f=typeof d==="function"||typeof a.getSnapshotBeforeUpdate==="function",o=e.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(o||c!==r)&&zx(e,a,i,r),Ta=!1;var u=e.memoizedState;a.state=u,Tc(e,i,a,s),Ec(),c=e.memoizedState,o||u!==c||Ta?(typeof d==="function"&&(im(e,n,d,i),c=e.memoizedState),(l=Ta||Bx(e,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==="function"&&(e.flags|=4194308)):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,km(t,e),r=e.memoizedProps,f=Br(n,r),a.props=f,d=e.pendingProps,u=a.context,c=n.contextType,l=Oo,typeof c==="object"&&c!==null&&(l=Gn(c)),o=n.getDerivedStateFromProps,(c=typeof o==="function"||typeof a.getSnapshotBeforeUpdate==="function")||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(r!==d||u!==l)&&zx(e,a,i,l),Ta=!1,u=e.memoizedState,a.state=u,Tc(e,i,a,s),Ec();var p=e.memoizedState;r!==d||u!==p||Ta||t!==null&&t.dependencies!==null&&nf(t.dependencies)?(typeof o==="function"&&(im(e,n,o,i),p=e.memoizedState),(f=Ta||Bx(e,n,f,i,u,p,l)||t!==null&&t.dependencies!==null&&nf(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!=="function"&&typeof a.componentWillUpdate!=="function"||(typeof a.componentWillUpdate==="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate==="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate==="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),a.props=i,a.state=p,a.context=l,i=f):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return a=i,kh(t,e),i=(e.flags&128)!==0,a||i?(a=e.stateNode,n=i&&typeof n.getDerivedStateFromError!=="function"?null:a.render(),e.flags|=1,t!==null&&i?(e.child=Pr(e,t.child,null,s),e.child=Pr(e,null,n,s)):Bn(t,e,n,s),e.memoizedState=a.state,t=e.child):t=na(t,e,s),t}function Yx(t,e,n,i){return Or(),e.flags|=256,Bn(t,e,n,i),e.child}var sm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function am(t){return{baseLanes:t,cachePool:pb()}}function rm(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Ti),t}function iM(t,e,n){var i=e.pendingProps,s=!1,a=(e.flags&128)!==0,r;if((r=a)||(r=t!==null&&t.memoizedState===null?!1:(cn.current&2)!==0),r&&(s=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(pe){if(s?Aa(e):Ra(e),(t=We)?(t=QM(t,qi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ms,overflow:Es}:null,retryLane:536870912,hydrationErrors:null},n=ub(t),n.return=e,e.child=n,Hn=e,We=null)):t=null,t===null)throw Va(e);return d0(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;if(i=i.fallback,s)return Ra(e),s=e.mode,o=uf({mode:"hidden",children:o},s),i=Rr(i,s,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=am(n),i.childLanes=rm(t,r,n),e.memoizedState=sm,mc(null,i);return Aa(e),jm(e,o)}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)e.flags&256?(Aa(e),e.flags&=-257,e=om(t,e,n)):e.memoizedState!==null?(Ra(e),e.child=t.child,e.flags|=128,e=null):(Ra(e),o=i.fallback,s=e.mode,i=uf({mode:"visible",children:i.children},s),o=Rr(o,s,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,Pr(e,t.child,null,n),i=e.child,i.memoizedState=am(n),i.childLanes=rm(t,r,n),e.memoizedState=sm,e=mc(null,i));else if(Aa(e),d0(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(st(419)),i.stack="",i.digest=r,Fc({value:i,source:null,stack:null}),e=om(t,e,n)}else if(_n||il(t,e,n,!1),r=(n&t.childLanes)!==0,_n||r){if(r=Fe,r!==null&&(i=IS(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,kr(t,i),pi(r,t,i),J0;f0(o)||pf(),e=om(t,e,n)}else f0(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,We=Qi(o.nextSibling),Hn=e,pe=!0,Pa=null,qi=!1,t!==null&&fb(e,t),e=jm(e,i.children),e.flags|=4096);return e}if(s)return Ra(e),o=i.fallback,s=e.mode,l=t.child,c=l.sibling,i=Ks(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Ks(c,o):(o=Rr(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,mc(null,i),i=e.child,o=t.child.memoizedState,o===null?o=am(n):(s=o.cachePool,s!==null?(l=yn._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=pb(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=rm(t,r,n),e.memoizedState=sm,mc(t.child,i);return Aa(e),n=t.child,t=n.sibling,n=Ks(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function jm(t,e){return e=uf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function uf(t,e){return t=Ei(22,t,null,e),t.lanes=0,t}function om(t,e,n){return Pr(e,t.child,null,n),t=jm(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Zx(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),zm(t.return,e,n)}function lm(t,e,n,i,s,a){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function sM(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=cn.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Ge(cn,r),Bn(t,e,i,n),i=pe?Pc:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Zx(t,n,e);else if(t.tag===19)Zx(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(s){case"forwards":n=e.child;for(s=null;n!==null;)t=n.alternate,t!==null&&rf(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),lm(e,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":n=null,s=e.child;for(e.child=null;s!==null;){if(t=s.alternate,t!==null&&rf(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}lm(e,!0,n,null,a,i);break;case"together":lm(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function na(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Xa|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(il(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(st(153));if(e.child!==null){t=e.child,n=Ks(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ks(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function j0(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&nf(t)?!0:!1}function HR(t,e,n){switch(e.tag){case 3:Qh(e,e.stateNode.containerInfo),wa(e,yn,t.memoizedState.cache),Or();break;case 27:case 5:wm(e);break;case 4:Qh(e,e.stateNode.containerInfo);break;case 10:wa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Xm(e),null;break;case 13:var i=e.memoizedState;if(i!==null){if(i.dehydrated!==null)return Aa(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return iM(t,e,n);return Aa(e),t=na(t,e,n),t!==null?t.sibling:null}Aa(e);break;case 19:var s=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(il(t,e,n,!1),i=(n&e.childLanes)!==0),s){if(i)return sM(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ge(cn,cn.current),i)break;else return null;case 22:return e.lanes=0,nM(t,e,n,e.pendingProps);case 24:wa(e,yn,t.memoizedState.cache)}return na(t,e,n)}function aM(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)_n=!0;else{if(!j0(t,n)&&(e.flags&128)===0)return _n=!1,HR(t,e,n);_n=(t.flags&131072)!==0?!0:!1}else _n=!1,pe&&(e.flags&1048576)!==0&&hb(e,Pc,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=Tr(e.elementType),e.type=t,typeof t==="function")N0(t)?(i=Br(t,i),e.tag=1,e=qx(null,e,t,i,n)):(e.tag=0,e=Jm(null,e,t,i,n));else{if(t!==void 0&&t!==null){var s=t.$$typeof;if(s===v0){e.tag=11,e=Gx(null,e,t,i,n);break t}else if(s===y0){e.tag=14,e=kx(null,e,t,i,n);break t}}throw e=Em(t)||t,Error(st(306,e,""))}}return e;case 0:return Jm(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,s=Br(i,e.pendingProps),qx(t,e,i,s,n);case 3:t:{if(Qh(e,e.stateNode.containerInfo),t===null)throw Error(st(387));i=e.pendingProps;var a=e.memoizedState;s=a.element,km(t,e),Tc(e,i,null,n);var r=e.memoizedState;if(i=r.cache,wa(e,yn,i),i!==a.cache&&Hm(e,[yn],n,!0),Ec(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=Yx(t,e,i,n);break t}else if(i!==s){s=Xi(Error(st(424)),e),Fc(s),e=Yx(t,e,i,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}We=Qi(t.firstChild),Hn=e,pe=!0,Pa=null,qi=!0,n=vb(e,null,i,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Or(),i===s){e=na(t,e,n);break t}Bn(t,e,i,n)}e=e.child}return e;case 26:return kh(t,e),t===null?(n=pS(e.type,null,e.pendingProps,null))?e.memoizedState=n:pe||(n=e.type,t=e.pendingProps,i=yf(Ia.current).createElement(n),i[zn]=e,i[mi]=t,kn(i,n,t),Ln(i),e.stateNode=i):e.memoizedState=pS(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return wm(e),t===null&&pe&&(i=e.stateNode=KM(e.type,e.pendingProps,Ia.current),Hn=e,qi=!0,s=We,Ya(e.type)?(p0=s,We=Qi(i.firstChild)):We=s),Bn(t,e,e.pendingProps.children,n),kh(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&pe){if(s=i=We)i=pC(i,e.type,e.pendingProps,qi),i!==null?(e.stateNode=i,Hn=e,We=Qi(i.firstChild),qi=!1,s=!0):s=!1;s||Va(e)}return wm(e),s=e.type,a=e.pendingProps,r=t!==null?t.memoizedProps:null,i=a.children,u0(s,a)?i=null:r!==null&&u0(s,r)&&(e.flags|=32),e.memoizedState!==null&&(s=z0(t,e,RR,null,null,n),Vc._currentValue=s),kh(t,e),Bn(t,e,i,n),e.child;case 6:if(t===null&&pe){if(t=n=We)n=mC(n,e.pendingProps,qi),n!==null?(e.stateNode=n,Hn=e,We=null,t=!0):t=!1;t||Va(e)}return null;case 13:return iM(t,e,n);case 4:return Qh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Pr(e,null,i,n):Bn(t,e,i,n),e.child;case 11:return Gx(t,e,e.type,e.pendingProps,n);case 7:return Bn(t,e,e.pendingProps,n),e.child;case 8:return Bn(t,e,e.pendingProps.children,n),e.child;case 12:return Bn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,wa(e,e.type,i.value),Bn(t,e,i.children,n),e.child;case 9:return s=e.type._context,i=e.pendingProps.children,Ir(e),s=Gn(s),i=i(s),e.flags|=1,Bn(t,e,i,n),e.child;case 14:return kx(t,e,e.type,e.pendingProps,n);case 15:return eM(t,e,e.type,e.pendingProps,n);case 19:return sM(t,e,n);case 31:return zR(t,e,n);case 22:return nM(t,e,n,e.pendingProps);case 24:return Ir(e),i=Gn(yn),t===null?(s=O0(),s===null&&(s=Fe,a=U0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),e.memoizedState={parent:i,cache:s},P0(e),wa(e,yn,s)):((t.lanes&n)!==0&&(km(t,e),Tc(e,null,null,n),Ec()),s=t.memoizedState,a=e.memoizedState,s.parent!==i?(s={parent:i,cache:i},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),wa(e,yn,i)):(i=a.cache,wa(e,yn,i),i!==s.cache&&Hm(e,[yn],n,!0))),Bn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(st(156,e.tag))}function Gs(t){t.flags|=4}function cm(t,e,n,i,s){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(s&335544128)===s)if(t.stateNode.complete)t.flags|=8192;else if(CM())t.flags|=8192;else throw Nr=sf,I0}else t.flags&=-16777217}function Qx(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$M(e))if(CM())t.flags|=8192;else throw Nr=sf,I0}function Ah(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?LS():536870912,t.lanes|=e,Jo|=e)}function oc(t,e){if(!pe)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Ve(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function GR(t,e,n){var i=e.pendingProps;switch(L0(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(e),null;case 1:return Ve(e),null;case 3:if(n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Js(yn),Xo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)So(e)?Gs(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,tm());return Ve(e),null;case 26:var{type:s,memoizedState:a}=e;return t===null?(Gs(e),a!==null?(Ve(e),Qx(e,a)):(Ve(e),cm(e,s,null,i,n))):a?a!==t.memoizedState?(Gs(e),Ve(e),Qx(e,a)):(Ve(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Gs(e),Ve(e),cm(e,s,t,i,n)),null;case 27:if(Kh(e),n=Ia.current,s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Gs(e);else{if(!i){if(e.stateNode===null)throw Error(st(166));return Ve(e),null}t=ws.current,So(e)?Ex(e,t):(t=KM(s,i,n),e.stateNode=t,Gs(e))}return Ve(e),null;case 5:if(Kh(e),s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Gs(e);else{if(!i){if(e.stateNode===null)throw Error(st(166));return Ve(e),null}if(a=ws.current,So(e))Ex(e,a);else{var r=yf(Ia.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script></script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is==="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is==="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[zn]=e,a[mi]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=a;t:switch(kn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Gs(e)}}return Ve(e),cm(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Gs(e);else{if(typeof i!=="string"&&e.stateNode===null)throw Error(st(166));if(t=Ia.current,So(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,s=Hn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}t[zn]=e,t=t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||qM(t.nodeValue,n)?!0:!1,t||Va(e,!0)}else t=yf(t).createTextNode(i),t[zn]=e,e.stateNode=t}return Ve(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=So(e),n!==null){if(t===null){if(!i)throw Error(st(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(st(557));t[zn]=e}else Or(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ve(e),t=!1}else n=tm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return Mi(e),e;return Mi(e),null}if((e.flags&128)!==0)throw Error(st(558))}return Ve(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(s=So(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(st(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(st(317));s[zn]=e}else Or(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ve(e),s=!1}else s=tm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),s=!0;if(!s){if(e.flags&256)return Mi(e),e;return Mi(e),null}}if(Mi(e),(e.flags&128)!==0)return e.lanes=n,e;return n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Ah(e,e.updateQueue),Ve(e),null;case 4:return Xo(),t===null&&WM(e.stateNode.containerInfo),Ve(e),null;case 10:return Js(e.type),Ve(e),null;case 19:if(Un(cn),i=e.memoizedState,i===null)return Ve(e),null;if(s=(e.flags&128)!==0,a=i.rendering,a===null)if(s)oc(i,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=rf(t),a!==null){e.flags|=128,oc(i,!1),t=a.updateQueue,e.updateQueue=t,Ah(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)cb(n,t),n=n.sibling;return Ge(cn,cn.current&1|2),pe&&Xs(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&wi()>ff&&(e.flags|=128,s=!0,oc(i,!1),e.lanes=4194304)}else{if(!s)if(t=rf(a),t!==null){if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,Ah(e,t),oc(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!pe)return Ve(e),null}else 2*wi()-i.renderingStartTime>ff&&n!==536870912&&(e.flags|=128,s=!0,oc(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(t=i.last,t!==null?t.sibling=a:e.child=a,i.last=a)}if(i.tail!==null)return t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=wi(),t.sibling=null,n=cn.current,Ge(cn,s?n&1|2:n&1),pe&&Xs(e,i.treeForkCount),t;return Ve(e),null;case 22:case 23:return Mi(e),F0(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(Ve(e),e.subtreeFlags&6&&(e.flags|=8192)):Ve(e),n=e.updateQueue,n!==null&&Ah(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Un(Cr),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Js(yn),Ve(e),null;case 25:return null;case 30:return null}throw Error(st(156,e.tag))}function kR(t,e){switch(L0(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Js(yn),Xo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Kh(e),null;case 31:if(e.memoizedState!==null){if(Mi(e),e.alternate===null)throw Error(st(340));Or()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Mi(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(st(340));Or()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Un(cn),null;case 4:return Xo(),null;case 10:return Js(e.type),null;case 22:case 23:return Mi(e),F0(),t!==null&&Un(Cr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Js(yn),null;case 25:return null;default:return null}}function rM(t,e){switch(L0(e),e.tag){case 3:Js(yn),Xo();break;case 26:case 27:case 5:Kh(e);break;case 4:Xo();break;case 31:e.memoizedState!==null&&Mi(e);break;case 13:Mi(e);break;case 19:Un(cn);break;case 10:Js(e.type);break;case 22:case 23:Mi(e),F0(),t!==null&&Un(Cr);break;case 24:Js(yn)}}function tu(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ne(e,e.return,o)}}function Wa(t,e,n){try{var i=e.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=e;var l=n,c=o;try{c()}catch(f){Ne(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Ne(e,e.return,f)}}function oM(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{_b(e,n)}catch(i){Ne(t,t.return,i)}}}function lM(t,e,n){n.props=Br(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Ne(t,e,i)}}function Ac(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n==="function"?t.refCleanup=n(i):n.current=i}}catch(s){Ne(t,e,s)}}function Ts(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i==="function")try{i()}catch(s){Ne(t,e,s)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(s){Ne(t,e,s)}else n.current=null}function cM(t){var{type:e,memoizedProps:n,stateNode:i}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ne(t,t.return,s)}}function um(t,e,n){try{var i=t.stateNode;lC(i,t.type,n,e),i[mi]=e}catch(s){Ne(t,t.return,s)}}function uM(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ya(t.type)||t.tag===4}function hm(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||uM(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ya(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $m(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=Zs));else if(i!==4&&(i===27&&Ya(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for($m(t,e,n),t=t.sibling;t!==null;)$m(t,e,n),t=t.sibling}function hf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&Ya(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(hf(t,e,n),t=t.sibling;t!==null;)hf(t,e,n),t=t.sibling}function hM(t){var{stateNode:e,memoizedProps:n}=t;try{for(var i=t.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);kn(e,i,n),e[zn]=t,e[mi]=n}catch(a){Ne(t,t.return,a)}}var qs=!1,vn=!1,fm=!1,Kx=typeof WeakSet==="function"?WeakSet:Set,Dn=null;function VR(t,e){if(t=t.containerInfo,l0=bf,t=eb(t),A0(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch(b){n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,d=t,u=null;e:for(;;){for(var p;;){if(d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)===null)break;u=d,d=p}for(;;){if(d===t)break e;if(u===n&&++c===s&&(o=r),u===a&&++f===i&&(l=r),(p=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;c0={focusedElem:t,selectionRange:n},bf=!1;for(Dn=e;Dn!==null;)if(e=Dn,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Dn=t;else for(;Dn!==null;){switch(e=Dn,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)s=t[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,n=e,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var y=Br(n.type,s);t=i.getSnapshotBeforeUpdate(y,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(b){Ne(n,n.return,b)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)h0(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":h0(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(st(163))}if(t=e.sibling,t!==null){t.return=e.return,Dn=t;break}Dn=e.return}}function fM(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Vs(t,n),i&4&&tu(5,n);break;case 1:if(Vs(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Ne(n,n.return,r)}else{var s=Br(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(s,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Ne(n,n.return,r)}}i&64&&oM(n),i&512&&Ac(n,n.return);break;case 3:if(Vs(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{_b(t,e)}catch(r){Ne(n,n.return,r)}}break;case 27:e===null&&i&4&&hM(n);case 26:case 5:Vs(t,n),e===null&&i&4&&cM(n),i&512&&Ac(n,n.return);break;case 12:Vs(t,n);break;case 31:Vs(t,n),i&4&&mM(t,n);break;case 13:Vs(t,n),i&4&&gM(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=jR.bind(null,n),gC(t,n))));break;case 22:if(i=n.memoizedState!==null||qs,!i){e=e!==null&&e.memoizedState!==null||vn,s=qs;var a=vn;qs=i,(vn=e)&&!a?Ws(t,n,(n.subtreeFlags&8772)!==0):Vs(t,n),qs=s,vn=a}break;case 30:break;default:Vs(t,n)}}function dM(t){var e=t.alternate;e!==null&&(t.alternate=null,dM(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&S0(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,fi=!1;function ks(t,e,n){for(n=n.child;n!==null;)pM(t,e,n),n=n.sibling}function pM(t,e,n){if(Ai&&typeof Ai.onCommitFiberUnmount==="function")try{Ai.onCommitFiberUnmount(Yc,n)}catch(a){}switch(n.tag){case 26:vn||Ts(n,e),ks(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:vn||Ts(n,e);var i=Qe,s=fi;Ya(n.type)&&(Qe=n.stateNode,fi=!1),ks(t,e,n),Dc(n.stateNode),Qe=i,fi=s;break;case 5:vn||Ts(n,e);case 6:if(i=Qe,s=fi,Qe=null,ks(t,e,n),Qe=i,fi=s,Qe!==null)if(fi)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(n.stateNode)}catch(a){Ne(n,e,a)}else try{Qe.removeChild(n.stateNode)}catch(a){Ne(n,e,a)}break;case 18:Qe!==null&&(fi?(t=Qe,cS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),el(t)):cS(Qe,n.stateNode));break;case 4:i=Qe,s=fi,Qe=n.stateNode.containerInfo,fi=!0,ks(t,e,n),Qe=i,fi=s;break;case 0:case 11:case 14:case 15:Wa(2,n,e),vn||Wa(4,n,e),ks(t,e,n);break;case 1:vn||(Ts(n,e),i=n.stateNode,typeof i.componentWillUnmount==="function"&&lM(n,e,i)),ks(t,e,n);break;case 21:ks(t,e,n);break;case 22:vn=(i=vn)||n.memoizedState!==null,ks(t,e,n),vn=i;break;default:ks(t,e,n)}}function mM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{el(t)}catch(n){Ne(e,e.return,n)}}}function gM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{el(t)}catch(n){Ne(e,e.return,n)}}function WR(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Kx),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Kx),e;default:throw Error(st(435,t.tag))}}function Rh(t,e){var n=WR(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var s=$R.bind(null,t,i);i.then(s,s)}})}function ui(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Ya(o.type)){Qe=o.stateNode,fi=!1;break t}break;case 5:Qe=o.stateNode,fi=!1;break t;case 3:case 4:Qe=o.stateNode.containerInfo,fi=!0;break t}o=o.return}if(Qe===null)throw Error(st(160));pM(a,r,s),Qe=null,fi=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)vM(e,t),e=e.sibling}var ls=null;function vM(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:ui(e,t),hi(t),i&4&&(Wa(3,t,t.return),tu(3,t),Wa(5,t,t.return));break;case 1:ui(e,t),hi(t),i&512&&(vn||n===null||Ts(n,n.return)),i&64&&qs&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=ls;if(ui(e,t),hi(t),i&512&&(vn||n===null||Ts(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){t:{i=t.type,n=t.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":if(a=s.getElementsByTagName("title")[0],!a||a[Kc]||a[zn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"));kn(a,i,n),a[zn]=t,Ln(a),i=a;break t;case"link":var r=gS("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),kn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=gS("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),kn(a,i,n),s.head.appendChild(a);break;default:throw Error(st(468,i))}a[zn]=t,Ln(a),i=a}t.stateNode=i}else vS(s,t.type,t.stateNode);else t.stateNode=mS(s,i,t.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?vS(s,t.type,t.stateNode):mS(s,i,t.memoizedProps)):i===null&&t.stateNode!==null&&um(t,t.memoizedProps,n.memoizedProps)}break;case 27:ui(e,t),hi(t),i&512&&(vn||n===null||Ts(n,n.return)),n!==null&&i&4&&um(t,t.memoizedProps,n.memoizedProps);break;case 5:if(ui(e,t),hi(t),i&512&&(vn||n===null||Ts(n,n.return)),t.flags&32){s=t.stateNode;try{Yo(s,"")}catch(y){Ne(t,t.return,y)}}i&4&&t.stateNode!=null&&(s=t.memoizedProps,um(t,s,n!==null?n.memoizedProps:s)),i&1024&&(fm=!0);break;case 6:if(ui(e,t),hi(t),i&4){if(t.stateNode===null)throw Error(st(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(y){Ne(t,t.return,y)}}break;case 3:if(Xh=null,s=ls,ls=_f(e.containerInfo),ui(e,t),ls=s,hi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{el(e.containerInfo)}catch(y){Ne(t,t.return,y)}fm&&(fm=!1,yM(t));break;case 4:i=ls,ls=_f(t.stateNode.containerInfo),ui(e,t),hi(t),ls=i;break;case 12:ui(e,t),hi(t);break;case 31:ui(e,t),hi(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Rh(t,i)));break;case 13:ui(e,t),hi(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(Pf=wi()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Rh(t,i)));break;case 22:s=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=qs,f=vn;if(qs=c||s,vn=f||l,ui(e,t),vn=f,qs=c,hi(t),i&8192)t:for(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,s&&(n===null||l||qs||vn||wr(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,u=d!==void 0&&d!==null&&d.hasOwnProperty("display")?d.display:null;o.style.display=u==null||typeof u==="boolean"?"":(""+u).trim()}}catch(y){Ne(l,l.return,y)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(y){Ne(l,l.return,y)}}}else if(e.tag===18){if(n===null){l=e;try{var p=l.stateNode;s?uS(p,!0):uS(l.stateNode,!1)}catch(y){Ne(l,l.return,y)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Rh(t,n))));break;case 19:ui(e,t),hi(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Rh(t,i)));break;case 30:break;case 21:break;default:ui(e,t),hi(t)}}function hi(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(uM(i)){n=i;break}i=i.return}if(n==null)throw Error(st(160));switch(n.tag){case 27:var s=n.stateNode,a=hm(t);hf(t,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Yo(r,""),n.flags&=-33);var o=hm(t);hf(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=hm(t);$m(t,c,l);break;default:throw Error(st(161))}}catch(f){Ne(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function yM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;yM(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Vs(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)fM(t,e.alternate,e),e=e.sibling}function wr(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Wa(4,e,e.return),wr(e);break;case 1:Ts(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&lM(e,e.return,n),wr(e);break;case 27:Dc(e.stateNode);case 26:case 5:Ts(e,e.return),wr(e);break;case 22:e.memoizedState===null&&wr(e);break;case 30:wr(e);break;default:wr(e)}t=t.sibling}}function Ws(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var i=e.alternate,s=t,a=e,r=a.flags;switch(a.tag){case 0:case 11:case 15:Ws(s,a,n),tu(4,a);break;case 1:if(Ws(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount==="function")try{s.componentDidMount()}catch(c){Ne(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)yb(l[s],o)}catch(c){Ne(i,i.return,c)}}n&&r&64&&oM(a),Ac(a,a.return);break;case 27:hM(a);case 26:case 5:Ws(s,a,n),n&&i===null&&r&4&&cM(a),Ac(a,a.return);break;case 12:Ws(s,a,n);break;case 31:Ws(s,a,n),n&&r&4&&mM(s,a);break;case 13:Ws(s,a,n),n&&r&4&&gM(s,a);break;case 22:a.memoizedState===null&&Ws(s,a,n),Ac(a,a.return);break;case 30:break;default:Ws(s,a,n)}e=e.sibling}}function $0(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&jc(n))}function tg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&jc(t))}function os(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_M(t,e,n,i),e=e.sibling}function _M(t,e,n,i){var s=e.flags;switch(e.tag){case 0:case 11:case 15:os(t,e,n,i),s&2048&&tu(9,e);break;case 1:os(t,e,n,i);break;case 3:os(t,e,n,i),s&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&jc(t)));break;case 12:if(s&2048){os(t,e,n,i),t=e.stateNode;try{var a=e.memoizedProps,r=a.id,o=a.onPostCommit;typeof o==="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Ne(e,e.return,l)}}else os(t,e,n,i);break;case 31:os(t,e,n,i);break;case 13:os(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,r=e.alternate,e.memoizedState!==null?a._visibility&2?os(t,e,n,i):Rc(t,e):a._visibility&2?os(t,e,n,i):(a._visibility|=2,Mo(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),s&2048&&$0(r,e);break;case 24:os(t,e,n,i),s&2048&&tg(e.alternate,e);break;default:os(t,e,n,i)}}function Mo(t,e,n,i,s){s=s&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var a=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Mo(a,r,o,l,s),tu(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Mo(a,r,o,l,s):Rc(a,r):(f._visibility|=2,Mo(a,r,o,l,s)),s&&c&2048&&$0(r.alternate,r);break;case 24:Mo(a,r,o,l,s),s&&c&2048&&tg(r.alternate,r);break;default:Mo(a,r,o,l,s)}e=e.sibling}}function Rc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,s=i.flags;switch(i.tag){case 22:Rc(n,i),s&2048&&$0(i.alternate,i);break;case 24:Rc(n,i),s&2048&&tg(i.alternate,i);break;default:Rc(n,i)}e=e.sibling}}var gc=8192;function bo(t,e,n){if(t.subtreeFlags&gc)for(t=t.child;t!==null;)xM(t,e,n),t=t.sibling}function xM(t,e,n){switch(t.tag){case 26:bo(t,e,n),t.flags&gc&&t.memoizedState!==null&&RC(n,ls,t.memoizedState,t.memoizedProps);break;case 5:bo(t,e,n);break;case 3:case 4:var i=ls;ls=_f(t.stateNode.containerInfo),bo(t,e,n),ls=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=gc,gc=16777216,bo(t,e,n),gc=i):bo(t,e,n));break;default:bo(t,e,n)}}function SM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function lc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Dn=i,MM(i,t)}SM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)bM(t),t=t.sibling}function bM(t){switch(t.tag){case 0:case 11:case 15:lc(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:lc(t);break;case 12:lc(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Vh(t)):lc(t);break;default:lc(t)}}function Vh(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Dn=i,MM(i,t)}SM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Wa(8,e,e.return),Vh(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Vh(e));break;default:Vh(e)}t=t.sibling}}function MM(t,e){for(;Dn!==null;){var n=Dn;switch(n.tag){case 0:case 11:case 15:Wa(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:jc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Dn=i;else t:for(n=t;Dn!==null;){i=Dn;var s=i.sibling,a=i.return;if(dM(i),i===n){Dn=null;break t}if(s!==null){s.return=a,Dn=s;break t}Dn=a}}}var XR={getCacheForType:function(t){var e=Gn(yn),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Gn(yn).controller.signal}},qR=typeof WeakMap==="function"?WeakMap:Map,Ee=0,Fe=null,re=null,le=0,Ce=0,bi=null,La=!1,al=!1,eg=!1,ia=0,sn=0,Xa=0,Ur=0,ng=0,Ti=0,Jo=0,Cc=null,di=null,t0=!1,Pf=0,EM=0,ff=1/0,df=null,Fa=null,Tn=0,Ba=null,jo=null,js=0,e0=0,n0=null,TM=null,Nc=0,i0=null;function Zi(){return(Ee&2)!==0&&le!==0?le&-le:Xt.T!==null?sg():FS()}function wM(){if(Ti===0)if((le&536870912)===0||pe){var t=xh;xh<<=1,(xh&3932160)===0&&(xh=262144),Ti=t}else Ti=536870912;return t=Ni.current,t!==null&&(t.flags|=32),Ti}function pi(t,e,n){if(t===Fe&&(Ce===2||Ce===9)||t.cancelPendingCommit!==null)$o(t,0),Ua(t,le,Ti,!1);if(Tf(t,n),(Ee&2)===0||t!==Fe)t===Fe&&((Ee&2)===0&&(Ur|=n),sn===4&&Ua(t,le,Ti,!1)),sa(t)}function AM(t,e,n){if((Ee&6)!==0)throw Error(st(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Zc(t,e),s=i?QR(t,e):dm(t,e,!0),a=i;do{if(s===0){al&&!i&&Ua(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!YR(n)){s=dm(t,e,!1),a=!1;continue}if(s===2){if(a=e,t.errorRecoveryDisabledLanes&a)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;s=Cc;var l=o.current.memoizedState.isDehydrated;if(l&&($o(o,r).flags|=256),r=dm(o,r,!1),r!==2){if(eg&&!l){o.errorRecoveryDisabledLanes|=a,Ur|=a,s=4;break t}a=di,di=s,a!==null&&(di===null?di=a:di.push.apply(di,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){$o(t,0),Ua(t,e,0,!0);break}t:{switch(i=t,a=s,a){case 0:case 1:throw Error(st(345));case 4:if((e&4194048)!==e)break;case 6:Ua(i,e,Ti,!La);break t;case 2:di=null;break;case 3:case 5:break;default:throw Error(st(329))}if((e&62914560)===e&&(s=Pf+300-wi(),10<s)){if(Ua(i,e,Ti,!La),Ef(i,0,!0)!==0)break t;js=e,i.timeoutHandle=ZM(Jx.bind(null,i,n,di,df,t0,e,Ti,Ur,Jo,La,a,"Throttled",-0,0),s);break t}Jx(i,n,di,df,t0,e,Ti,Ur,Jo,La,a,null,-0,0)}}break}while(1);sa(t)}function Jx(t,e,n,i,s,a,r,o,l,c,f,d,u,p){if(t.timeoutHandle=-1,d=e.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zs},xM(e,a,d);var y=(a&62914560)===a?Pf-wi():(a&4194048)===a?EM-wi():0;if(y=CC(d,y),y!==null){js=a,t.cancelPendingCommit=y($x.bind(null,t,e,a,n,i,s,r,o,l,f,d,null,u,p)),Ua(t,a,r,!c);return}}$x(t,e,a,n,i,s,r,o,l)}function YR(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Ci(a(),s))return!1}catch(r){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ua(t,e,n,i){e&=~ng,e&=~Ur,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var s=e;0<s;){var a=31-Ri(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&US(t,n,e)}function Ff(){return(Ee&6)===0?(eu(0,!1),!1):!0}function ig(){if(re!==null){if(Ce===0)var t=re.return;else t=re,Qs=Vr=null,k0(t),ko=null,Bc=0,t=re;for(;t!==null;)rM(t.alternate,t),t=t.return;re=null}}function $o(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,hC(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),js=0,ig(),Fe=t,re=n=Ks(t.current,null),le=e,Ce=0,bi=null,La=!1,al=Zc(t,e),eg=!1,Jo=Ti=ng=Ur=Xa=sn=0,di=Cc=null,t0=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var s=31-Ri(i),a=1<<s;e|=t[s],i&=~a}return ia=e,Cf(),n}function RM(t,e){$t=null,Xt.H=Hc,e===sl||e===Df?(e=Cx(),Ce=3):e===I0?(e=Cx(),Ce=4):Ce=e===J0?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,bi=e,re===null&&(sn=1,cf(t,Xi(e,t.current)))}function CM(){var t=Ni.current;return t===null?!0:(le&4194048)===le?Yi===null?!0:!1:(le&62914560)===le||(le&536870912)!==0?t===Yi:!1}function NM(){var t=Xt.H;return Xt.H=Hc,t===null?Hc:t}function DM(){var t=Xt.A;return Xt.A=XR,t}function pf(){sn=4,La||(le&4194048)!==le&&Ni.current!==null||(al=!0),(Xa&134217727)===0&&(Ur&134217727)===0||Fe===null||Ua(Fe,le,Ti,!1)}function dm(t,e,n){var i=Ee;Ee|=2;var s=NM(),a=DM();if(Fe!==t||le!==e)df=null,$o(t,e);e=!1;var r=sn;t:do try{if(Ce!==0&&re!==null){var o=re,l=bi;switch(Ce){case 8:ig(),r=6;break t;case 3:case 2:case 9:case 6:Ni.current===null&&(e=!0);var c=Ce;if(Ce=0,bi=null,Fo(t,o,l,c),n&&al){r=0;break t}break;default:c=Ce,Ce=0,bi=null,Fo(t,o,l,c)}}ZR(),r=sn;break}catch(f){RM(t,f)}while(1);return e&&t.shellSuspendCounter++,Qs=Vr=null,Ee=i,Xt.H=s,Xt.A=a,re===null&&(Fe=null,le=0,Cf()),r}function ZR(){for(;re!==null;)LM(re)}function QR(t,e){var n=Ee;Ee|=2;var i=NM(),s=DM();Fe!==t||le!==e?(df=null,ff=wi()+500,$o(t,e)):al=Zc(t,e);t:do try{if(Ce!==0&&re!==null){e=re;var a=bi;e:switch(Ce){case 1:Ce=0,bi=null,Fo(t,e,a,1);break;case 2:case 9:if(Rx(a)){Ce=0,bi=null,jx(e);break}e=function(){Ce!==2&&Ce!==9||Fe!==t||(Ce=7),sa(t)},a.then(e,e);break t;case 3:Ce=7;break t;case 4:Ce=5;break t;case 7:Rx(a)?(Ce=0,bi=null,jx(e)):(Ce=0,bi=null,Fo(t,e,a,7));break;case 5:var r=null;switch(re.tag){case 26:r=re.memoizedState;case 5:case 27:var o=re;if(r?$M(r):o.stateNode.complete){Ce=0,bi=null;var l=o.sibling;if(l!==null)re=l;else{var c=o.return;c!==null?(re=c,Bf(c)):re=null}break e}}Ce=0,bi=null,Fo(t,e,a,5);break;case 6:Ce=0,bi=null,Fo(t,e,a,6);break;case 8:ig(),sn=6;break t;default:throw Error(st(462))}}KR();break}catch(f){RM(t,f)}while(1);if(Qs=Vr=null,Xt.H=i,Xt.A=s,Ee=n,re!==null)return 0;return Fe=null,le=0,Cf(),sn}function KR(){for(;re!==null&&!gA();)LM(re)}function LM(t){var e=aM(t.alternate,t,ia);t.memoizedProps=t.pendingProps,e===null?Bf(t):re=e}function jx(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Xx(n,e,e.pendingProps,e.type,void 0,le);break;case 11:e=Xx(n,e,e.pendingProps,e.type.render,e.ref,le);break;case 5:k0(e);default:rM(n,e),e=re=cb(e,ia),e=aM(n,e,ia)}t.memoizedProps=t.pendingProps,e===null?Bf(t):re=e}function Fo(t,e,n,i){Qs=Vr=null,k0(e),ko=null,Bc=0;var s=e.return;try{if(BR(t,s,e,n,le)){sn=1,cf(t,Xi(n,t.current)),re=null;return}}catch(a){if(s!==null)throw re=s,a;sn=1,cf(t,Xi(n,t.current)),re=null;return}if(e.flags&32768){if(pe||i===1)t=!0;else if(al||(le&536870912)!==0)t=!1;else if(La=t=!0,i===2||i===9||i===3||i===6)i=Ni.current,i!==null&&i.tag===13&&(i.flags|=16384);UM(e,t)}else Bf(e)}function Bf(t){var e=t;do{if((e.flags&32768)!==0){UM(e,La);return}t=e.return;var n=GR(e.alternate,e,ia);if(n!==null){re=n;return}if(e=e.sibling,e!==null){re=e;return}re=e=t}while(e!==null);sn===0&&(sn=5)}function UM(t,e){do{var n=kR(t.alternate,t);if(n!==null){n.flags&=32767,re=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){re=t;return}re=t=n}while(t!==null);sn=6,re=null}function $x(t,e,n,i,s,a,r,o,l){t.cancelPendingCommit=null;do zf();while(Tn!==0);if((Ee&6)!==0)throw Error(st(327));if(e!==null){if(e===t.current)throw Error(st(177));if(a=e.lanes|e.childLanes,a|=R0,wA(t,n,a,r,o,l),t===Fe&&(re=Fe=null,le=0),jo=e,Ba=t,js=n,e0=a,n0=s,TM=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,tC(Jh,function(){return BM(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=Xt.T,Xt.T=null,s=Te.p,Te.p=2,r=Ee,Ee|=4;try{VR(t,e,n)}finally{Ee=r,Te.p=s,Xt.T=i}}Tn=1,OM(),IM(),PM()}}function OM(){if(Tn===1){Tn=0;var t=Ba,e=jo,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Xt.T,Xt.T=null;var i=Te.p;Te.p=2;var s=Ee;Ee|=4;try{vM(e,t);var a=c0,r=eb(t.containerInfo),{focusedElem:o,selectionRange:l}=a;if(r!==o&&o&&o.ownerDocument&&tb(o.ownerDocument.documentElement,o)){if(l!==null&&A0(o)){var{start:c,end:f}=l;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var d=o.ownerDocument||document,u=d&&d.defaultView||window;if(u.getSelection){var p=u.getSelection(),y=o.textContent.length,b=Math.min(l.start,y),g=l.end===void 0?b:Math.min(l.end,y);!p.extend&&b>g&&(r=g,g=b,b=r);var h=Sx(o,b),m=Sx(o,g);if(h&&m&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var _=d.createRange();_.setStart(h.node,h.offset),p.removeAllRanges(),b>g?(p.addRange(_),p.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),p.addRange(_))}}}}d=[];for(p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}bf=!!l0,c0=l0=null}finally{Ee=s,Te.p=i,Xt.T=n}}t.current=e,Tn=2}}function IM(){if(Tn===2){Tn=0;var t=Ba,e=jo,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Xt.T,Xt.T=null;var i=Te.p;Te.p=2;var s=Ee;Ee|=4;try{fM(t,e.alternate,e)}finally{Ee=s,Te.p=i,Xt.T=n}}Tn=3}}function PM(){if(Tn===4||Tn===3){Tn=0,vA();var t=Ba,e=jo,n=js,i=TM;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Tn=5:(Tn=0,jo=Ba=null,FM(t,t.pendingLanes));var s=t.pendingLanes;if(s===0&&(Fa=null),x0(n),e=e.stateNode,Ai&&typeof Ai.onCommitFiberRoot==="function")try{Ai.onCommitFiberRoot(Yc,e,void 0,(e.current.flags&128)===128)}catch(l){}if(i!==null){e=Xt.T,s=Te.p,Te.p=2,Xt.T=null;try{for(var a=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Xt.T=e,Te.p=s}}(js&3)!==0&&zf(),sa(t),s=t.pendingLanes,(n&261930)!==0&&(s&42)!==0?t===i0?Nc++:(Nc=0,i0=t):Nc=0,eu(0,!1)}}function FM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,jc(e)))}function zf(){return OM(),IM(),PM(),BM()}function BM(){if(Tn!==5)return!1;var t=Ba,e=e0;e0=0;var n=x0(js),i=Xt.T,s=Te.p;try{Te.p=32>n?32:n,Xt.T=null,n=n0,n0=null;var a=Ba,r=js;if(Tn=0,jo=Ba=null,js=0,(Ee&6)!==0)throw Error(st(331));var o=Ee;if(Ee|=4,bM(a.current),_M(a,a.current,r,n),Ee=o,eu(0,!1),Ai&&typeof Ai.onPostCommitFiberRoot==="function")try{Ai.onPostCommitFiberRoot(Yc,a)}catch(l){}return!0}finally{Te.p=s,Xt.T=i,FM(t,e)}}function tS(t,e,n){e=Xi(n,e),e=Km(t.stateNode,e,2),t=Lr(t,e,2),t!==null&&(Tf(t,2),sa(t))}function Ne(t,e,n){if(t.tag===3)tS(t,t,n);else for(;e!==null;){if(e.tag===3){tS(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof i.componentDidCatch==="function"&&(Fa===null||!Fa.has(i))){t=Xi(n,t),n=$b(2),i=Lr(e,n,2),i!==null&&(tM(n,i,e,t),Tf(i,2),sa(i));break}}e=e.return}}function pm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new qR;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(eg=!0,s.add(n),t=JR.bind(null,t,e,n),e.then(t,t))}function JR(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Fe===t&&(le&n)===n&&(sn===4||sn===3&&(le&62914560)===le&&300>wi()-Pf?(Ee&2)===0&&$o(t,0):ng|=n,Jo===le&&(Jo=0)),sa(t)}function zM(t,e){e===0&&(e=LS()),t=kr(t,e),t!==null&&(Tf(t,e),sa(t))}function jR(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),zM(t,n)}function $R(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:i,memoizedState:s}=t;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(st(314))}i!==null&&i.delete(e),zM(t,n)}function tC(t,e){return _0(t,e)}var mf=null,Eo=null,s0=!1,gf=!1,mm=!1,Oa=0;function sa(t){t!==Eo&&t.next===null&&(Eo===null?mf=Eo=t:Eo=Eo.next=t),gf=!0,s0||(s0=!0,nC())}function eu(t,e){if(!mm&&gf){mm=!0;do{var n=!1;for(var i=mf;i!==null;){if(!e)if(t!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Ri(42|t)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,eS(i,a))}else a=le,a=Ef(i,i===Fe?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Zc(i,a)||(n=!0,eS(i,a));i=i.next}}while(n);mm=!1}}function eC(){HM()}function HM(){gf=s0=!1;var t=0;Oa!==0&&uC()&&(t=Oa);for(var e=wi(),n=null,i=mf;i!==null;){var s=i.next,a=GM(i,e);if(a===0)i.next=null,n===null?mf=s:n.next=s,s===null&&(Eo=n);else if(n=i,t!==0||(a&3)!==0)gf=!0;i=s}Tn!==0&&Tn!==5||eu(t,!1),Oa!==0&&(Oa=0)}function GM(t,e){for(var{suspendedLanes:n,pingedLanes:i,expirationTimes:s}=t,a=t.pendingLanes&-62914561;0<a;){var r=31-Ri(a),o=1<<r,l=s[r];if(l===-1){if((o&n)===0||(o&i)!==0)s[r]=TA(o,e)}else l<=e&&(t.expiredLanes|=o);a&=~o}if(e=Fe,n=le,n=Ef(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(Ce===2||Ce===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Xp(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Zc(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Xp(i),x0(n)){case 2:case 8:n=NS;break;case 32:n=Jh;break;case 268435456:n=DS;break;default:n=Jh}return i=kM.bind(null,t),n=_0(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Xp(i),t.callbackPriority=2,t.callbackNode=null,2}function kM(t,e){if(Tn!==0&&Tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(zf()&&t.callbackNode!==n)return null;var i=le;if(i=Ef(t,t===Fe?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0)return null;return AM(t,i,e),GM(t,wi()),t.callbackNode!=null&&t.callbackNode===n?kM.bind(null,t):null}function eS(t,e){if(zf())return null;AM(t,e,!0)}function nC(){fC(function(){(Ee&6)!==0?_0(CS,eC):HM()})}function sg(){if(Oa===0){var t=Zo;t===0&&(t=_h,_h<<=1,(_h&261888)===0&&(_h=256)),Oa=t}return Oa}function nS(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:Uh(""+t)}function iS(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function iC(t,e,n,i,s){if(e==="submit"&&n&&n.stateNode===s){var a=nS((s[mi]||null).action),r=i.submitter;r&&(e=(e=r[mi]||null)?nS(e.formAction):r.getAttribute("formAction"),e!==null&&(a=e,r=null));var o=new wf("action","action",null,i,s);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Oa!==0){var l=r?iS(s,r):new FormData(s);Zm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a==="function"&&(o.preventDefault(),l=r?iS(s,r):new FormData(s),Zm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(vc=0;vc<Pm.length;vc++)yc=Pm[vc],a0=yc.toLowerCase(),r0=yc[0].toUpperCase()+yc.slice(1),cs(a0,"on"+r0);var yc,a0,r0,vc;cs(ib,"onAnimationEnd");cs(sb,"onAnimationIteration");cs(ab,"onAnimationStart");cs("dblclick","onDoubleClick");cs("focusin","onFocus");cs("focusout","onBlur");cs(yR,"onTransitionRun");cs(_R,"onTransitionStart");cs(xR,"onTransitionCancel");cs(rb,"onTransitionEnd");qo("onMouseEnter",["mouseout","mouseover"]);qo("onMouseLeave",["mouseout","mouseover"]);qo("onPointerEnter",["pointerout","pointerover"]);qo("onPointerLeave",["pointerout","pointerover"]);zr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zr("onBeforeInput",["compositionend","keypress","textInput","paste"]);zr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gc));function VM(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;t:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){$h(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){$h(f)}s.currentTarget=null,a=l}}}}function ae(t,e){var n=e[Rm];n===void 0&&(n=e[Rm]=new Set);var i=t+"__bubble";n.has(i)||(XM(e,t,2,!1),n.add(i))}function gm(t,e,n){var i=0;e&&(i|=4),XM(n,t,i,e)}var Ch="_reactListening"+Math.random().toString(36).slice(2);function WM(t){if(!t[Ch]){t[Ch]=!0,BS.forEach(function(n){n!=="selectionchange"&&(sC.has(n)||gm(n,!1,t),gm(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ch]||(e[Ch]=!0,gm("selectionchange",!1,e))}}function XM(t,e,n,i){switch(n1(e)){case 2:var s=OC;break;case 8:s=IC;break;default:s=lg}n=s.bind(null,e,n,t),s=void 0,!Um||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function vm(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Ro(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}qS(function(){var c=a,f=M0(n),d=[];t:{var u=ob.get(t);if(u!==void 0){var p=wf,y=t;switch(t){case"keypress":if(Ih(n)===0)break t;case"keydown":case"keyup":p=KA;break;case"focusin":y="focus",p=Kp;break;case"focusout":y="blur",p=Kp;break;case"beforeblur":case"afterblur":p=Kp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=fx;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=BA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=$A;break;case ib:case sb:case ab:p=GA;break;case rb:p=eR;break;case"scroll":case"scrollend":p=PA;break;case"wheel":p=iR;break;case"copy":case"cut":case"paste":p=VA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=px;break;case"toggle":case"beforetoggle":p=aR}var b=(e&4)!==0,g=!b&&(t==="scroll"||t==="scrollend"),h=b?u!==null?u+"Capture":null:u;b=[];for(var m=c,_;m!==null;){var x=m;if(_=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||_===null||h===null||(x=Uc(m,h),x!=null&&b.push(kc(m,x,_))),g)break;m=m.return}0<b.length&&(u=new p(u,y,null,n,f),d.push({event:u,listeners:b}))}}if((e&7)===0){t:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==Lm&&(y=n.relatedTarget||n.fromElement)&&(Ro(y)||y[Qc]))break t;if(p||u){if(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,p){if(y=n.relatedTarget||n.toElement,p=c,y=y?Ro(y):null,y!==null&&(g=qc(y),b=y.tag,y!==g||b!==5&&b!==27&&b!==6))y=null}else p=null,y=c;if(p!==y){if(b=fx,x="onMouseLeave",h="onMouseEnter",m="mouse",t==="pointerout"||t==="pointerover")b=px,x="onPointerLeave",h="onPointerEnter",m="pointer";if(g=p==null?u:fc(p),_=y==null?u:fc(y),u=new b(x,m+"leave",p,n,f),u.target=g,u.relatedTarget=_,x=null,Ro(f)===c&&(b=new b(h,m+"enter",y,n,f),b.target=_,b.relatedTarget=g,x=b),g=x,p&&y)e:{b=aC,h=p,m=y,_=0;for(x=h;x;x=b(x))_++;x=0;for(var T=m;T;T=b(T))x++;for(;0<_-x;)h=b(h),_--;for(;0<x-_;)m=b(m),x--;for(;_--;){if(h===m||m!==null&&h===m.alternate){b=h;break e}h=b(h),m=b(m)}b=null}else b=null;p!==null&&sS(d,u,p,b,!1),y!==null&&g!==null&&sS(d,g,y,b,!0)}}}t:{if(u=c?fc(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=yx;else if(vx(u))if(jS)A=mR;else{A=dR;var v=fR}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&b0(c.elementType)&&(A=yx):A=pR;if(A&&(A=A(t,c))){JS(d,A,n,f);break t}v&&v(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&Dm(u,"number",u.value)}switch(v=c?fc(c):window,t){case"focusin":if(vx(v)||v.contentEditable==="true")Do=v,Om=c,Sc=null;break;case"focusout":Sc=Om=Do=null;break;case"mousedown":Im=!0;break;case"contextmenu":case"mouseup":case"dragend":Im=!1,bx(d,n,f);break;case"selectionchange":if(vR)break;case"keydown":case"keyup":bx(d,n,f)}var M;if(w0)t:{switch(t){case"compositionstart":var C="onCompositionStart";break t;case"compositionend":C="onCompositionEnd";break t;case"compositionupdate":C="onCompositionUpdate";break t}C=void 0}else No?QS(t,n)&&(C="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(C="onCompositionStart");if(C&&(ZS&&n.locale!=="ko"&&(No||C!=="onCompositionStart"?C==="onCompositionEnd"&&No&&(M=YS()):(Da=f,E0=("value"in Da)?Da.value:Da.textContent,No=!0)),v=vf(c,C),0<v.length&&(C=new dx(C,t,null,n,f),d.push({event:C,listeners:v}),M?C.data=M:(M=KS(n),M!==null&&(C.data=M)))),M=oR?lR(t,n):cR(t,n))C=vf(c,"onBeforeInput"),0<C.length&&(v=new dx("onBeforeInput","beforeinput",null,n,f),d.push({event:v,listeners:C}),v.data=M);iC(d,t,c,n,f)}VM(d,e)})}function kc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function vf(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Uc(t,n),s!=null&&i.unshift(kc(t,s,a)),s=Uc(t,e),s!=null&&i.push(kc(t,s,a))),t.tag===3)return i;t=t.return}return[]}function aC(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function sS(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Uc(n,a),c!=null&&r.unshift(kc(n,c,l))):s||(c=Uc(n,a),c!=null&&r.push(kc(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var rC=/\r\n?/g,oC=/\u0000|\uFFFD/g;function aS(t){return(typeof t==="string"?t:""+t).replace(rC,`
`).replace(oC,"")}function qM(t,e){return e=aS(e),aS(t)===e?!0:!1}function Oe(t,e,n,i,s,a){switch(n){case"children":typeof i==="string"?e==="body"||e==="textarea"&&i===""||Yo(t,i):(typeof i==="number"||typeof i==="bigint")&&e!=="body"&&Yo(t,""+i);break;case"className":bh(t,"class",i);break;case"tabIndex":bh(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":bh(t,n,i);break;case"style":XS(t,i,a);break;case"data":if(e!=="object"){bh(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i==="function"||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=Uh(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a==="function"&&(n==="formAction"?(e!=="input"&&Oe(t,e,"name",s.name,s,null),Oe(t,e,"formEncType",s.formEncType,s,null),Oe(t,e,"formMethod",s.formMethod,s,null),Oe(t,e,"formTarget",s.formTarget,s,null)):(Oe(t,e,"encType",s.encType,s,null),Oe(t,e,"method",s.method,s,null),Oe(t,e,"target",s.target,s,null)));if(i==null||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=Uh(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Zs);break;case"onScroll":i!=null&&ae("scroll",t);break;case"onScrollEnd":i!=null&&ae("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(st(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(st(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"muted":t.muted=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i==="function"||typeof i==="boolean"||typeof i==="symbol"){t.removeAttribute("xlink:href");break}n=Uh(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i==="function"||typeof i==="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":ae("beforetoggle",t),ae("toggle",t),Lh(t,"popover",i);break;case"xlinkActuate":Hs(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Hs(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Hs(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Hs(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Hs(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Hs(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Hs(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Hs(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Hs(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Lh(t,"is",i);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=OA.get(n)||n,Lh(t,n,i)}}function o0(t,e,n,i,s,a){switch(n){case"style":XS(t,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(st(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(st(60));t.innerHTML=n}}break;case"children":typeof i==="string"?Yo(t,i):(typeof i==="number"||typeof i==="bigint")&&Yo(t,""+i);break;case"onScroll":i!=null&&ae("scroll",t);break;case"onScrollEnd":i!=null&&ae("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Zs);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!zS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),e=n.slice(2,s?n.length-7:void 0),a=t[mi]||null,a=a!=null?a[n]:null,typeof a==="function"&&t.removeEventListener(e,a,s),typeof i==="function")){typeof a!=="function"&&a!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,s);break t}n in t?t[n]=i:i===!0?t.setAttribute(n,""):Lh(t,n,i)}}}function kn(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",t),ae("load",t);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(st(137,e));default:Oe(t,e,a,r,n,null)}}s&&Oe(t,e,"srcSet",n.srcSet,n,null),i&&Oe(t,e,"src",n.src,n,null);return;case"input":ae("invalid",t);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(st(137,e));break;default:Oe(t,e,i,f,n,null)}}kS(t,a,o,l,c,r,s,!1);return;case"select":ae("invalid",t),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Oe(t,e,s,o,n,null)}e=a,n=r,t.multiple=!!i,e!=null?zo(t,!!i,e,!1):n!=null&&zo(t,!!i,n,!0);return;case"textarea":ae("invalid",t),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(st(91));break;default:Oe(t,e,r,o,n,null)}WS(t,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!=="function"&&typeof i!=="symbol";break;default:Oe(t,e,l,i,n,null)}return;case"dialog":ae("beforetoggle",t),ae("toggle",t),ae("cancel",t),ae("close",t);break;case"iframe":case"object":ae("load",t);break;case"video":case"audio":for(i=0;i<Gc.length;i++)ae(Gc[i],t);break;case"image":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"embed":case"source":case"link":ae("error",t),ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(st(137,e));default:Oe(t,e,c,i,n,null)}return;default:if(b0(e)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&o0(t,e,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Oe(t,e,o,i,n,null))}function lC(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Oe(t,e,p,null,i,d)}}for(var u in i){var p=i[u];if(d=n[u],i.hasOwnProperty(u)&&(p!=null||d!=null))switch(u){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(st(137,e));break;default:p!==d&&Oe(t,e,u,p,i,d)}}Nm(t,r,o,l,c,f,a,s);return;case"select":p=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Oe(t,e,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Oe(t,e,s,a,i,l)}e=o,n=r,i=p,u!=null?zo(t,!!n,u,!1):!!i!==!!n&&(e!=null?zo(t,!!n,e,!0):zo(t,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Oe(t,e,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(st(91));break;default:s!==a&&Oe(t,e,r,s,i,a)}VS(t,u,p);return;case"option":for(var y in n)if(u=n[y],n.hasOwnProperty(y)&&u!=null&&!i.hasOwnProperty(y))switch(y){case"selected":t.selected=!1;break;default:Oe(t,e,y,null,i,u)}for(l in i)if(u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null))switch(l){case"selected":t.selected=u&&typeof u!=="function"&&typeof u!=="symbol";break;default:Oe(t,e,l,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)u=n[b],n.hasOwnProperty(b)&&u!=null&&!i.hasOwnProperty(b)&&Oe(t,e,b,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(st(137,e));break;default:Oe(t,e,c,u,i,p)}return;default:if(b0(e)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&o0(t,e,g,void 0,i,u);for(f in i)u=i[f],p=n[f],!i.hasOwnProperty(f)||u===p||u===void 0&&p===void 0||o0(t,e,f,u,i,p);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&Oe(t,e,h,null,i,u);for(d in i)u=i[d],p=n[d],!i.hasOwnProperty(d)||u===p||u==null&&p==null||Oe(t,e,d,u,i,p)}function rS(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function cC(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],{transferSize:a,initiatorType:r,duration:o}=s;if(a&&o&&rS(r)){r=0,o=s.responseEnd;for(i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,d=l.initiatorType;f&&rS(d)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(a+r)/(s.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var l0=null,c0=null;function yf(t){return t.nodeType===9?t:t.ownerDocument}function oS(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function YM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function u0(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ym=null;function uC(){var t=window.event;if(t&&t.type==="popstate"){if(t===ym)return!1;return ym=t,!0}return ym=null,!1}var ZM=typeof setTimeout==="function"?setTimeout:void 0,hC=typeof clearTimeout==="function"?clearTimeout:void 0,lS=typeof Promise==="function"?Promise:void 0,fC=typeof queueMicrotask==="function"?queueMicrotask:typeof lS<"u"?function(t){return lS.resolve(null).then(t).catch(dC)}:ZM;function dC(t){setTimeout(function(){throw t})}function Ya(t){return t==="head"}function cS(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(s),el(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Dc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Dc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Kc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Dc(t.ownerDocument.body);n=s}while(n);el(e)}function uS(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function h0(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":h0(n),S0(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function pC(t,e,n,i){for(;t.nodeType===1;){var s=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!i)if(e==="input"&&t.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;else if(!t[Kc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(a!==s.rel||t.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||t.getAttribute("title")!==(s.title==null?null:s.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(s.src==null?null:s.src)||t.getAttribute("type")!==(s.type==null?null:s.type)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=Qi(t.nextSibling),t===null)break}return null}function mC(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=Qi(t.nextSibling),t===null)return null}return t}function QM(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=Qi(t.nextSibling),t===null)return null}return t}function f0(t){return t.data==="$?"||t.data==="$~"}function d0(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function gC(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Qi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var p0=null;function hS(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Qi(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function fS(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function KM(t,e,n){switch(e=yf(n),t){case"html":if(t=e.documentElement,!t)throw Error(st(452));return t;case"head":if(t=e.head,!t)throw Error(st(453));return t;case"body":if(t=e.body,!t)throw Error(st(454));return t;default:throw Error(st(451))}}function Dc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);S0(t)}var Ki=new Map,dS=new Set;function _f(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var aa=Te.d;Te.d={f:vC,r:yC,D:_C,C:xC,L:SC,m:bC,X:EC,S:MC,M:TC};function vC(){var t=aa.f(),e=Ff();return t||e}function yC(t){var e=nl(t);e!==null&&e.tag===5&&e.type==="form"?Xb(e):aa.r(t)}var rl=typeof document>"u"?null:document;function JM(t,e,n){var i=rl;if(i&&typeof e==="string"&&e){var s=Wi(e);s='link[rel="'+t+'"][href="'+s+'"]',typeof n==="string"&&(s+='[crossorigin="'+n+'"]'),dS.has(s)||(dS.add(s),t={rel:t,crossOrigin:n,href:e},i.querySelector(s)===null&&(e=i.createElement("link"),kn(e,"link",t),Ln(e),i.head.appendChild(e)))}}function _C(t){aa.D(t),JM("dns-prefetch",t,null)}function xC(t,e){aa.C(t,e),JM("preconnect",t,e)}function SC(t,e,n){aa.L(t,e,n);var i=rl;if(i&&t&&e){var s='link[rel="preload"][as="'+Wi(e)+'"]';e==="image"?n&&n.imageSrcSet?(s+='[imagesrcset="'+Wi(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(s+='[imagesizes="'+Wi(n.imageSizes)+'"]')):s+='[href="'+Wi(t)+'"]':s+='[href="'+Wi(t)+'"]';var a=s;switch(e){case"style":a=tl(t);break;case"script":a=ol(t)}Ki.has(a)||(t=Xe({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Ki.set(a,t),i.querySelector(s)!==null||e==="style"&&i.querySelector(nu(a))||e==="script"&&i.querySelector(iu(a))||(e=i.createElement("link"),kn(e,"link",t),Ln(e),i.head.appendChild(e)))}}function bC(t,e){aa.m(t,e);var n=rl;if(n&&t){var i=e&&typeof e.as==="string"?e.as:"script",s='link[rel="modulepreload"][as="'+Wi(i)+'"][href="'+Wi(t)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=ol(t)}if(!Ki.has(a)&&(t=Xe({rel:"modulepreload",href:t},e),Ki.set(a,t),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(iu(a)))return}i=n.createElement("link"),kn(i,"link",t),Ln(i),n.head.appendChild(i)}}}function MC(t,e,n){aa.S(t,e,n);var i=rl;if(i&&t){var s=Bo(i).hoistableStyles,a=tl(t);e=e||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(nu(a)))o.loading=5;else{t=Xe({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Ki.get(a))&&ag(t,n);var l=r=i.createElement("link");Ln(l),kn(l,"link",t),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Wh(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function EC(t,e){aa.X(t,e);var n=rl;if(n&&t){var i=Bo(n).hoistableScripts,s=ol(t),a=i.get(s);a||(a=n.querySelector(iu(s)),a||(t=Xe({src:t,async:!0},e),(e=Ki.get(s))&&rg(t,e),a=n.createElement("script"),Ln(a),kn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function TC(t,e){aa.M(t,e);var n=rl;if(n&&t){var i=Bo(n).hoistableScripts,s=ol(t),a=i.get(s);a||(a=n.querySelector(iu(s)),a||(t=Xe({src:t,async:!0,type:"module"},e),(e=Ki.get(s))&&rg(t,e),a=n.createElement("script"),Ln(a),kn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function pS(t,e,n,i){var s=(s=Ia.current)?_f(s):null;if(!s)throw Error(st(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=tl(n.href),n=Bo(s).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=tl(n.href);var a=Bo(s).hoistableStyles,r=a.get(t);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,r),(a=s.querySelector(nu(t)))&&!a._p&&(r.instance=a,r.state.loading=5),Ki.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ki.set(t,n),a||wC(s,t,n,r.state))),e&&i===null)throw Error(st(528,""));return r}if(e&&i!==null)throw Error(st(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=ol(n),n=Bo(s).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(st(444,t))}}function tl(t){return'href="'+Wi(t)+'"'}function nu(t){return'link[rel="stylesheet"]['+t+"]"}function jM(t){return Xe({},t,{"data-precedence":t.precedence,precedence:null})}function wC(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),kn(e,"link",n),Ln(e),t.head.appendChild(e))}function ol(t){return'[src="'+Wi(t)+'"]'}function iu(t){return"script[async]"+t}function mS(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Wi(n.href)+'"]');if(i)return e.instance=i,Ln(i),i;var s=Xe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Ln(i),kn(i,"style",s),Wh(i,n.precedence,t),e.instance=i;case"stylesheet":s=tl(n.href);var a=t.querySelector(nu(s));if(a)return e.state.loading|=4,e.instance=a,Ln(a),a;i=jM(n),(s=Ki.get(s))&&ag(i,s),a=(t.ownerDocument||t).createElement("link"),Ln(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),kn(a,"link",i),e.state.loading|=4,Wh(a,n.precedence,t),e.instance=a;case"script":if(a=ol(n.src),s=t.querySelector(iu(a)))return e.instance=s,Ln(s),s;if(i=n,s=Ki.get(a))i=Xe({},n),rg(i,s);return t=t.ownerDocument||t,s=t.createElement("script"),Ln(s),kn(s,"link",i),t.head.appendChild(s),e.instance=s;case"void":return null;default:throw Error(st(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,Wh(i,n.precedence,t));return e.instance}function Wh(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function ag(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function rg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Xh=null;function gS(t,e,n){if(Xh===null){var i=new Map,s=Xh=new Map;s.set(n,i)}else s=Xh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(t))return i;i.set(t,null),n=n.getElementsByTagName(t);for(s=0;s<n.length;s++){var a=n[s];if(!(a[Kc]||a[zn]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function vS(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function AC(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function $M(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function RC(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!=="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=tl(i.href),a=e.querySelector(nu(s));if(a){e=a._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=xf.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,Ln(a);return}a=e.ownerDocument||e,i=jM(i),(s=Ki.get(s))&&ag(i,s),a=a.createElement("link"),Ln(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),kn(a,"link",i),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=xf.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var _m=0;function CC(t,e){return t.stylesheets&&t.count===0&&qh(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&qh(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},60000+e);0<t.imgBytes&&_m===0&&(_m=62500*cC());var s=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&qh(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>_m?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function xf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)qh(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Sf=null;function qh(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Sf=new Map,e.forEach(NC,t),Sf=null,xf.call(t))}function NC(t,e){if(!(e.state.loading&4)){var n=Sf.get(t);if(n)var i=n.get(null);else{n=new Map,Sf.set(t,n);for(var s=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),i=r}i&&n.set(null,i)}s=e.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=xf.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(s,t.firstChild)),e.state.loading|=4}}var Vc={$$typeof:Ys,Provider:null,Consumer:null,_currentValue:Ar,_currentValue2:Ar,_threadCount:0};function DC(t,e,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qp(0),this.hiddenUpdates=qp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function LC(t,e,n,i,s,a,r,o,l,c,f,d){return t=new DC(t,e,n,r,l,c,f,d,o),e=1,a===!0&&(e|=24),a=Ei(3,null,null,e),t.current=a,a.stateNode=t,e=U0(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:e},P0(a),t}function UC(t){if(!t)return Oo;return t=Oo,t}function t1(t,e,n,i,s,a){s=UC(s),i.context===null?i.context=s:i.pendingContext=s,i=Dr(e),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Lr(t,i,e),n!==null&&(pi(n,t,e),Mc(n,t,e))}function yS(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function og(t,e){yS(t,e),(t=t.alternate)&&yS(t,e)}function e1(t){if(t.tag===13||t.tag===31){var e=kr(t,67108864);e!==null&&pi(e,t,67108864),og(t,67108864)}}function _S(t){if(t.tag===13||t.tag===31){var e=Zi();e=PS(e);var n=kr(t,e);n!==null&&pi(n,t,e),og(t,e)}}var bf=!0;function OC(t,e,n,i){var s=Xt.T;Xt.T=null;var a=Te.p;try{Te.p=2,lg(t,e,n,i)}finally{Te.p=a,Xt.T=s}}function IC(t,e,n,i){var s=Xt.T;Xt.T=null;var a=Te.p;try{Te.p=8,lg(t,e,n,i)}finally{Te.p=a,Xt.T=s}}function lg(t,e,n,i){if(bf){var s=m0(i);if(s===null)vm(t,e,i,Mf,n),xS(t,i);else if(FC(s,t,e,n,i))i.stopPropagation();else if(xS(t,i),e&4&&-1<PC.indexOf(t)){for(;s!==null;){var a=nl(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=Mr(a.pendingLanes);if(r!==0){var o=a;o.pendingLanes|=2;for(o.entangledLanes|=2;r;){var l=1<<31-Ri(r);o.entanglements[1]|=l,r&=~l}sa(a),(Ee&6)===0&&(ff=wi()+500,eu(0,!1))}}break;case 31:case 13:o=kr(a,2),o!==null&&pi(o,a,2),Ff(),og(a,2)}if(a=m0(i),a===null&&vm(t,e,i,Mf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else vm(t,e,i,null,n)}}function m0(t){return t=M0(t),cg(t)}var Mf=null;function cg(t){if(Mf=null,t=Ro(t),t!==null){var e=qc(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=ES(e),t!==null)return t;t=null}else if(n===31){if(t=TS(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Mf=t,null}function n1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yA()){case CS:return 2;case NS:return 8;case Jh:case _A:return 32;case DS:return 268435456;default:return 32}default:return 32}}var g0=!1,za=null,Ha=null,Ga=null,Wc=new Map,Xc=new Map,Ca=[],PC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function xS(t,e){switch(t){case"focusin":case"focusout":za=null;break;case"dragenter":case"dragleave":Ha=null;break;case"mouseover":case"mouseout":Ga=null;break;case"pointerover":case"pointerout":Wc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xc.delete(e.pointerId)}}function cc(t,e,n,i,s,a){if(t===null||t.nativeEvent!==a)return t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=nl(e),e!==null&&e1(e)),t;return t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t}function FC(t,e,n,i,s){switch(e){case"focusin":return za=cc(za,t,e,n,i,s),!0;case"dragenter":return Ha=cc(Ha,t,e,n,i,s),!0;case"mouseover":return Ga=cc(Ga,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return Wc.set(a,cc(Wc.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Xc.set(a,cc(Xc.get(a)||null,t,e,n,i,s)),!0}return!1}function i1(t){var e=Ro(t.target);if(e!==null){var n=qc(e);if(n!==null){if(e=n.tag,e===13){if(e=ES(n),e!==null){t.blockedOn=e,ax(t.priority,function(){_S(n)});return}}else if(e===31){if(e=TS(n),e!==null){t.blockedOn=e,ax(t.priority,function(){_S(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yh(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=m0(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Lm=i,n.target.dispatchEvent(i),Lm=null}else return e=nl(n),e!==null&&e1(e),t.blockedOn=n,!1;e.shift()}return!0}function SS(t,e,n){Yh(t)&&n.delete(e)}function BC(){g0=!1,za!==null&&Yh(za)&&(za=null),Ha!==null&&Yh(Ha)&&(Ha=null),Ga!==null&&Yh(Ga)&&(Ga=null),Wc.forEach(SS),Xc.forEach(SS)}function Nh(t,e){t.blockedOn===e&&(t.blockedOn=null,g0||(g0=!0,xr(_r,BC)))}var Dh=null;function bS(t){Dh!==t&&(Dh=t,xr(_r,function(){Dh===t&&(Dh=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],s=t[e+2];if(typeof i!=="function")if(cg(i||n)===null)continue;else break;var a=nl(n);a!==null&&(t.splice(e,3),e-=3,Zm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function el(t){function e(l){return Nh(l,t)}za!==null&&Nh(za,t),Ha!==null&&Nh(Ha,t),Ga!==null&&Nh(Ga,t),Wc.forEach(e),Xc.forEach(e);for(var n=0;n<Ca.length;n++){var i=Ca[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<Ca.length&&(n=Ca[0],n.blockedOn===null);)i1(n),n.blockedOn===null&&Ca.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[mi]||null;if(typeof a==="function")r||bS(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[mi]||null)o=r.formAction;else if(cg(s)!==null)continue}else o=r.action;typeof o==="function"?n[i+1]=o:(n.splice(i,3),i-=3),bS(n)}}}function zC(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var i=!1,s=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function ug(t){this._internalRoot=t}hg.prototype.render=ug.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(st(409));var n=e.current,i=Zi();t1(n,i,t,e,null,null)};hg.prototype.unmount=ug.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;t1(t.current,2,null,t,null,null),Ff(),e[Qc]=null}};function hg(t){this._internalRoot=t}hg.prototype.unstable_scheduleHydration=function(t){if(t){var e=FS();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ca.length&&e!==0&&e<Ca[n].priority;n++);Ca.splice(n,0,t),n===0&&i1(t)}};var MS=vp;if(MS!=="19.2.5")throw Error(st(527,MS,"19.2.5"));Te.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(st(188));throw t=Object.keys(t).join(","),Error(st(268,t))}return t=hA(e),t=t!==null?wS(t):null,t=t===null?null:t.stateNode,t};var HC={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:Xt,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(To=__REACT_DEVTOOLS_GLOBAL_HOOK__,!To.isDisabled&&To.supportsFiber)try{Yc=To.inject(HC),Ai=To}catch(t){}}var To;var fg=function(t,e){if(!uA(t))throw Error(st(299));var n=!1,i="",s=IR,a=PR,r=FR;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=LC(t,1,!1,null,null,n,i,null,s,a,r,zC),t[Qc]=e.current,WM(t),new ug(e)};s1();var H1="187";var G1=0,Pg=1,k1=2;var xu=1,V1=2,Cl=3,Nl=0,Kn=1,ji=2,Qr=0,Su=1,$a=2,Fg=3,Bg=4,W1=5;var Dl=100,X1=101,q1=102,Y1=103,Z1=104,Q1=200,K1=201,J1=202,j1=203,$1=204,tE=205,eE=206,nE=207,iE=208,sE=209,aE=210,rE=211,oE=212,lE=213,cE=214,uE=0,hE=1,fE=2,zg=3,dE=4,pE=5,mE=6,gE=7,vE=0,yE=1,_E=2,Ds=0,Hg=1,Gg=2,kg=3,bu=4,Vg=5,Wg=6,Xg=7;var Mu=301,Ll=302,vd=303,yd=304,xE=1000,_d=1001,SE=1002,tr=1003,bE=1004;var Eu=1005;var $i=1006,xd=1007;var er=1008;var ds=1009,ME=1010,EE=1011,Tu=1012,qg=1013,nr=1014,fa=1015,Ls=1016,Yg=1017,Zg=1018,Kr=1020,TE=35902,wE=35899,AE=1021,RE=1022,da=1023,Ul=1026,ir=1027,CE=1028,Qg=1029,Jr=1030,Kg=1031;var Jg=1033,Sd=33776,bd=33777,Md=33778,Ed=33779,jg=35840,$g=35841,tv=35842,ev=35843,nv=36196,iv=37492,sv=37496,av=37488,rv=37489,Td=37490,ov=37491,lv=37808,cv=37809,uv=37810,hv=37811,fv=37812,dv=37813,pv=37814,mv=37815,gv=37816,vv=37817,yv=37818,_v=37819,xv=37820,Sv=37821,bv=36492,Mv=36494,Ev=36495,Tv=36283,wv=36284,wd=36285,Av=36286;var Rv=0,NE=1,jr="",DE="srgb",Cv="srgb-linear",Nv="linear",Be="srgb";var LE=512,UE=513,OE=514,Dv=515,IE=516,PE=517,Lv=518,Uv=519;var Ov="300 es",Iv=2000;function VC(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function WC(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function vu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function FE(){let t=vu("canvas");return t.style.display="block",t}var a1={},Al=null;function yu(...t){let e="THREE."+t.shift();if(Al)Al("log",e,...t);else console.log(e,...t)}function BE(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Gt(...t){t=BE(t);let e="THREE."+t.shift();if(Al)Al("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function qt(...t){t=BE(t);let e="THREE."+t.shift();if(Al)Al("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function pu(...t){let e=t.join(" ");if(e in a1)return;a1[e]=!0,Gt(...t)}function zE(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var HE={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class pa{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],r1=1234567,mu=Math.PI/180,Rl=180/Math.PI;function sr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[t&255]+Zn[t>>8&255]+Zn[t>>16&255]+Zn[t>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[n&63|128]+Zn[n>>8&255]+"-"+Zn[n>>16&255]+Zn[n>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function ue(t,e,n){return Math.max(e,Math.min(n,t))}function Pv(t,e){return(t%e+e)%e}function XC(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function qC(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function gu(t,e,n){return(1-n)*t+n*e}function YC(t,e,n,i){return gu(t,e,1-Math.exp(-n*i))}function ZC(t,e=1){return e-Math.abs(Pv(t,e*2)-e)}function QC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function KC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function JC(t,e){return t+Math.floor(Math.random()*(e-t+1))}function jC(t,e){return t+Math.random()*(e-t)}function $C(t){return t*(0.5-Math.random())}function t2(t){if(t!==void 0)r1=t;let e=r1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e2(t){return t*mu}function n2(t){return t*Rl}function i2(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function s2(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Fv(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function a2(t,e,n,i,s){let{cos:a,sin:r}=Math,o=a(n/2),l=r(n/2),c=a((e+i)/2),f=r((e+i)/2),d=a((e-i)/2),u=r((e-i)/2),p=a((i-e)/2),y=r((i-e)/2);switch(s){case"XYX":t.set(o*f,l*d,l*u,o*c);break;case"YZY":t.set(l*u,o*f,l*d,o*c);break;case"ZXZ":t.set(l*d,l*u,o*f,o*c);break;case"XZX":t.set(o*f,l*y,l*p,o*c);break;case"YXY":t.set(l*p,o*f,l*y,o*c);break;case"ZYZ":t.set(l*y,l*p,o*f,o*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ad(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bv(t,e){if(e.constructor===Float32Array)return t;let n=Ad(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function zv(t,e){if(e.constructor===Float32Array)return t;let n=Ad(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Hv={DEG2RAD:mu,RAD2DEG:Rl,generateUUID:sr,clamp:ue,euclideanModulo:Pv,mapLinear:XC,inverseLerp:qC,lerp:gu,damp:YC,pingpong:ZC,smoothstep:QC,smootherstep:KC,randInt:JC,randFloat:jC,randFloatSpread:$C,seededRandom:t2,degToRad:e2,radToDeg:n2,isPowerOfTwo:i2,ceilPowerOfTwo:s2,floorPowerOfTwo:Fv,setQuaternionFromProperEuler:a2,normalize:zv,denormalize:Bv};class Kt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ma{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],c=n[i+2],f=n[i+3],d=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(f!==y||o!==d||l!==u||c!==p){let b=o*d+l*u+c*p+f*y;if(b<0)d=-d,u=-u,p=-p,y=-y,b=-b;let g=1-r;if(b<0.9995){let h=Math.acos(b),m=Math.sin(h);g=Math.sin(g*h)/m,r=Math.sin(r*h)/m,o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+y*r}else{o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+y*r;let h=1/Math.sqrt(o*o+l*l+c*c+f*f);o*=h,l*=h,c*=h,f*=h}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],c=n[i+3],f=s[a],d=s[a+1],u=s[a+2],p=s[a+3];return t[e]=r*p+c*f+o*u-l*d,t[e+1]=o*p+c*d+l*f-r*u,t[e+2]=l*p+c*u+r*d-o*f,t[e+3]=c*p-r*f-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),c=r(i/2),f=r(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"YXZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"ZXY":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"ZYX":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"YZX":this._x=d*c*f+l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f-d*u*p;break;case"XZY":this._x=d*c*f-l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f+d*u*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10],d=n+r+f;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(a-i)*u}else if(n>r&&n>f){let u=2*Math.sqrt(1+n-r-f);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(s+l)/u}else if(r>f){let u=2*Math.sqrt(1+r-n-f);this._w=(s-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+f-n-r);this._w=(a-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:c}=e;return this._x=n*c+a*r+i*l-s*o,this._y=i*c+a*o+s*r-n*l,this._z=s*c+a*l+n*o-i*r,this._w=a*c-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(o1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(o1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),c=2*(r*e-s*i),f=2*(s*n-a*e);return this.x=e+o*l+a*f-r*c,this.y=n+o*c+r*l-s*f,this.z=i+o*f+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dg.copy(this).projectOnVector(t),this.sub(dg)}reflect(t){return this.sub(dg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var dg=new P,o1=new ma;class Qt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],c=n[4],f=n[7],d=n[2],u=n[5],p=n[8],y=i[0],b=i[3],g=i[6],h=i[1],m=i[4],_=i[7],x=i[2],T=i[5],A=i[8];return s[0]=a*y+r*h+o*x,s[3]=a*b+r*m+o*T,s[6]=a*g+r*_+o*A,s[1]=l*y+c*h+f*x,s[4]=l*b+c*m+f*T,s[7]=l*g+c*_+f*A,s[2]=d*y+u*h+p*x,s[5]=d*b+u*m+p*T,s[8]=d*g+u*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8];return e*a*c-e*r*l-n*s*c+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=c*a-r*l,d=r*o-c*s,u=l*s-a*o,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(i*l-c*n)*y,t[2]=(r*n-i*a)*y,t[3]=d*y,t[4]=(c*e-i*o)*y,t[5]=(i*s-r*e)*y,t[6]=u*y,t[7]=(n*o-l*e)*y,t[8]=(a*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return pu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pg.makeScale(t,e)),this}rotate(t){return pu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pg.makeRotation(-t)),this}translate(t,e){return pu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pg.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var pg=new Qt,l1=new Qt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),c1=new Qt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function r2(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=wl(s.r),s.g=wl(s.g),s.b=wl(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:l1,fromXYZ:c1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:l1,fromXYZ:c1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ce=r2();function ha(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function wl(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var ll;class Gv{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(ll===void 0)ll=vu("canvas");ll.width=t.width,ll.height=t.height;let i=ll.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=ll}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vu("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ha(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ha(e[n]/255)*255);else e[n]=ha(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var o2=0;class wu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(mg(i[a].image));else s.push(mg(i[a]))}else s=mg(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function mg(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Gv.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Gt("Texture: Unable to serialize Texture."),{}}var l2=0,gg=new P;class Vn extends pa{constructor(t=Vn.DEFAULT_IMAGE,e=Vn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=Vn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=sr(),this.name="",this.source=new wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gg).x}get height(){return this.source.getSize(gg).y}get depth(){return this.source.getSize(gg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=300;Vn.DEFAULT_ANISOTROPY=1;class je{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],c=o[4],f=o[8],d=o[1],u=o[5],p=o[9],y=o[2],b=o[6],g=o[10];if(Math.abs(c-d)<0.01&&Math.abs(f-y)<0.01&&Math.abs(p-b)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(f+y)<0.1&&Math.abs(p+b)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,_=(u+1)/2,x=(g+1)/2,T=(c+d)/4,A=(f+y)/4,v=(p+b)/4;if(m>_&&m>x)if(m<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(m),i=T/n,s=A/n;else if(_>x)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=T/i,s=v/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=A/s,i=v/s;return this.set(n,i,s,e),this}let h=Math.sqrt((b-p)*(b-p)+(f-y)*(f-y)+(d-c)*(d-c));if(Math.abs(h)<0.001)h=1;return this.x=(b-p)/h,this.y=(f-y)/h,this.z=(d-c)/h,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kv extends pa{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Vn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new wu(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends kv{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Rd extends Vn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vv extends Vn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class we{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,b)}set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,b){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=r,g[13]=o,g[2]=l,g[6]=c,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=y,g[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/cl.setFromMatrixColumn(t,0).length(),s=1/cl.setFromMatrixColumn(t,1).length(),a=1/cl.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=a*c,u=a*f,p=r*c,y=r*f;e[0]=o*c,e[4]=-o*f,e[8]=l,e[1]=u+p*l,e[5]=d-y*l,e[9]=-r*o,e[2]=y-d*l,e[6]=p+u*l,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,u=o*f,p=l*c,y=l*f;e[0]=d+y*r,e[4]=p*r-u,e[8]=a*l,e[1]=a*f,e[5]=a*c,e[9]=-r,e[2]=u*r-p,e[6]=y+d*r,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,u=o*f,p=l*c,y=l*f;e[0]=d-y*r,e[4]=-a*f,e[8]=p+u*r,e[1]=u+p*r,e[5]=a*c,e[9]=y-d*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,u=a*f,p=r*c,y=r*f;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+y,e[1]=o*f,e[5]=y*l+d,e[9]=u*l-p,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=y-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*c,e[9]=-r*c,e[2]=-l*c,e[6]=u*f+p,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=-f,e[8]=l*c,e[1]=d*f+y,e[5]=a*c,e[9]=u*f-p,e[2]=p*f-u,e[6]=r*c,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c2,t,u2)}lookAt(t,e,n){let i=this.elements;if(Di.subVectors(t,e),Di.lengthSq()===0)Di.z=1;if(Di.normalize(),Za.crossVectors(n,Di),Za.lengthSq()===0){if(Math.abs(n.z)===1)Di.x+=0.0001;else Di.z+=0.0001;Di.normalize(),Za.crossVectors(n,Di)}return Za.normalize(),Hf.crossVectors(Di,Za),i[0]=Za.x,i[4]=Hf.x,i[8]=Di.x,i[1]=Za.y,i[5]=Hf.y,i[9]=Di.y,i[2]=Za.z,i[6]=Hf.z,i[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],c=n[1],f=n[5],d=n[9],u=n[13],p=n[2],y=n[6],b=n[10],g=n[14],h=n[3],m=n[7],_=n[11],x=n[15],T=i[0],A=i[4],v=i[8],M=i[12],C=i[1],O=i[5],R=i[9],H=i[13],j=i[2],N=i[6],Q=i[10],et=i[14],z=i[3],ht=i[7],Z=i[11],X=i[15];return s[0]=a*T+r*C+o*j+l*z,s[4]=a*A+r*O+o*N+l*ht,s[8]=a*v+r*R+o*Q+l*Z,s[12]=a*M+r*H+o*et+l*X,s[1]=c*T+f*C+d*j+u*z,s[5]=c*A+f*O+d*N+u*ht,s[9]=c*v+f*R+d*Q+u*Z,s[13]=c*M+f*H+d*et+u*X,s[2]=p*T+y*C+b*j+g*z,s[6]=p*A+y*O+b*N+g*ht,s[10]=p*v+y*R+b*Q+g*Z,s[14]=p*M+y*H+b*et+g*X,s[3]=h*T+m*C+_*j+x*z,s[7]=h*A+m*O+_*N+x*ht,s[11]=h*v+m*R+_*Q+x*Z,s[15]=h*M+m*H+_*et+x*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],c=t[2],f=t[6],d=t[10],u=t[14],p=t[3],y=t[7],b=t[11],g=t[15],h=o*u-l*d,m=r*u-l*f,_=r*d-o*f,x=a*u-l*c,T=a*d-o*c,A=a*f-r*c;return e*(y*h-b*m+g*_)-n*(p*h-b*x+g*T)+i*(p*m-y*x+g*A)-s*(p*_-y*T+b*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],c=t[10];return e*(a*c-r*l)-n*(s*c-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=t[9],d=t[10],u=t[11],p=t[12],y=t[13],b=t[14],g=t[15],h=e*r-n*a,m=e*o-i*a,_=e*l-s*a,x=n*o-i*r,T=n*l-s*r,A=i*l-s*o,v=c*y-f*p,M=c*b-d*p,C=c*g-u*p,O=f*b-d*y,R=f*g-u*y,H=d*g-u*b,j=h*H-m*R+_*O+x*C-T*M+A*v;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/j;return t[0]=(r*H-o*R+l*O)*N,t[1]=(i*R-n*H-s*O)*N,t[2]=(y*A-b*T+g*x)*N,t[3]=(d*T-f*A-u*x)*N,t[4]=(o*C-a*H-l*M)*N,t[5]=(e*H-i*C+s*M)*N,t[6]=(b*_-p*A-g*m)*N,t[7]=(c*A-d*_+u*m)*N,t[8]=(a*R-r*C+l*v)*N,t[9]=(n*C-e*R-s*v)*N,t[10]=(p*T-y*_+g*h)*N,t[11]=(f*_-c*T-u*h)*N,t[12]=(r*M-a*O-o*v)*N,t[13]=(e*O-n*M+i*v)*N,t[14]=(y*m-p*x-b*h)*N,t[15]=(c*x-f*m+d*h)*N,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,c=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,c*r+n,c*o-i*a,0,l*o-i*r,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,c=a+a,f=r+r,d=s*l,u=s*c,p=s*f,y=a*c,b=a*f,g=r*f,h=o*l,m=o*c,_=o*f,{x,y:T,z:A}=n;return i[0]=(1-(y+g))*x,i[1]=(u+_)*x,i[2]=(p-m)*x,i[3]=0,i[4]=(u-_)*T,i[5]=(1-(d+g))*T,i[6]=(b+h)*T,i[7]=0,i[8]=(p+m)*A,i[9]=(b-h)*A,i[10]=(1-(d+y))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=cl.set(i[0],i[1],i[2]).length(),r=cl.set(i[4],i[5],i[6]).length(),o=cl.set(i[8],i[9],i[10]).length();if(s<0)a=-a;us.copy(this);let l=1/a,c=1/r,f=1/o;return us.elements[0]*=l,us.elements[1]*=l,us.elements[2]*=l,us.elements[4]*=c,us.elements[5]*=c,us.elements[6]*=c,us.elements[8]*=f,us.elements[9]*=f,us.elements[10]*=f,e.setFromRotationMatrix(us),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,y;if(o)p=s/(a-s),y=a*s/(a-s);else if(r===2000)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(r===2001)p=-a/(a-s),y=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,y;if(o)p=1/(a-s),y=a/(a-s);else if(r===2000)p=-2/(a-s),y=-(a+s)/(a-s);else if(r===2001)p=-1/(a-s),y=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var cl=new P,us=new we,c2=new P(0,0,0),u2=new P(1,1,1),Za=new P,Hf=new P,Di=new P,u1=new we,h1=new ma;class Ns{constructor(t=0,e=0,n=0,i=Ns.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],c=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ue(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ue(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(r,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-f,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(ue(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s);else this._x=0,this._y=Math.atan2(r,u);break;case"XZY":if(this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return u1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(u1,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return h1.setFromEuler(this),this.setFromQuaternion(h1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ns.DEFAULT_ORDER="XYZ";class Cd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var h2=0,f1=new P,ul=new ma,ra=new we,Gf=new P,su=new P,f2=new P,d2=new ma,d1=new P(1,0,0),p1=new P(0,1,0),m1=new P(0,0,1),g1={type:"added"},p2={type:"removed"},hl={type:"childadded",child:null},vg={type:"childremoved",child:null};class rn extends pa{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();let t=new P,e=new Ns,n=new ma,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new Qt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ul.setFromAxisAngle(t,e),this.quaternion.multiply(ul),this}rotateOnWorldAxis(t,e){return ul.setFromAxisAngle(t,e),this.quaternion.premultiply(ul),this}rotateX(t){return this.rotateOnAxis(d1,t)}rotateY(t){return this.rotateOnAxis(p1,t)}rotateZ(t){return this.rotateOnAxis(m1,t)}translateOnAxis(t,e){return f1.copy(t).applyQuaternion(this.quaternion),this.position.add(f1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(d1,t)}translateY(t){return this.translateOnAxis(p1,t)}translateZ(t){return this.translateOnAxis(m1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ra.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Gf.copy(t);else Gf.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),su.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ra.lookAt(su,Gf,this.up);else ra.lookAt(Gf,su,this.up);if(this.quaternion.setFromRotationMatrix(ra),i)ra.extractRotation(i.matrixWorld),ul.setFromRotationMatrix(ra),this.quaternion.premultiply(ul.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(g1),hl.child=t,this.dispatchEvent(hl),hl.child=null;else qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(p2),vg.child=t,this.dispatchEvent(vg),vg.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ra.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ra.multiply(t.parent.matrixWorld);return t.applyMatrix4(ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(g1),hl.child=t,this.dispatchEvent(hl),hl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,t,f2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,d2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let f=o[l];s(t.shapes,f)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),c=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(f.length>0)n.shapes=f;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function a(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}rn.DEFAULT_UP=new P(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class an extends rn{constructor(){super();this.isGroup=!0,this.type="Group"}}var m2={type:"move"};class Au{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let b=e.getJointPose(y,n),g=this._getHandJoint(l,y);if(b!==null)g.matrix.fromArray(b.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=b.radius;g.visible=b!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=c.position.distanceTo(f.position),u=0.02,p=0.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(m2)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var GE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qa={h:0,s:0,l:0},kf={h:0,s:0,l:0};function yg(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Pv(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=yg(a,s,t+0.3333333333333333),this.g=yg(a,s,t),this.b=yg(a,s,t-0.3333333333333333)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Gt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=GE[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Gt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ha(t.r),this.g=ha(t.g),this.b=ha(t.b),this}copyLinearToSRGB(t){return this.r=wl(t.r),this.g=wl(t.g),this.b=wl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ce.workingToColorSpace(Qn.copy(this),t),Math.round(ue(Qn.r*255,0,255))*65536+Math.round(ue(Qn.g*255,0,255))*256+Math.round(ue(Qn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Qn.copy(this),e);let{r:n,g:i,b:s}=Qn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,c=(r+a)/2;if(r===a)o=0,l=0;else{let f=a-r;switch(l=c<=0.5?f/(a+r):f/(2-a-r),a){case n:o=(i-s)/f+(i<s?6:0);break;case i:o=(s-n)/f+2;break;case s:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t="srgb"){ce.workingToColorSpace(Qn.copy(this),t);let{r:e,g:n,b:i}=Qn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qa),this.setHSL(Qa.h+t,Qa.s+e,Qa.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qa),t.getHSL(kf);let n=gu(Qa.h,kf.h,e),i=gu(Qa.s,kf.s,e),s=gu(Qa.l,kf.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Qn=new Jt;Jt.NAMES=GE;class Ru{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new Ru(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ol extends rn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ns,this.environmentIntensity=1,this.environmentRotation=new Ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var hs=new P,oa=new P,_g=new P,la=new P,fl=new P,dl=new P,v1=new P,xg=new P,Sg=new P,bg=new P,Mg=new je,Eg=new je,Tg=new je;class Ui{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hs.subVectors(t,e),i.cross(hs);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){hs.subVectors(i,e),oa.subVectors(n,e),_g.subVectors(t,e);let a=hs.dot(hs),r=hs.dot(oa),o=hs.dot(_g),l=oa.dot(oa),c=oa.dot(_g),f=a*l-r*r;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*o-r*c)*d,p=(a*c-r*o)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,la)===null)return!1;return la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,la)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,la.x),o.addScaledVector(a,la.y),o.addScaledVector(r,la.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return Mg.setScalar(0),Eg.setScalar(0),Tg.setScalar(0),Mg.fromBufferAttribute(t,e),Eg.fromBufferAttribute(t,n),Tg.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Mg,s.x),a.addScaledVector(Eg,s.y),a.addScaledVector(Tg,s.z),a}static isFrontFacing(t,e,n,i){return hs.subVectors(n,e),oa.subVectors(t,e),hs.cross(oa).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hs.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),hs.cross(oa).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ui.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;fl.subVectors(i,n),dl.subVectors(s,n),xg.subVectors(t,n);let o=fl.dot(xg),l=dl.dot(xg);if(o<=0&&l<=0)return e.copy(n);Sg.subVectors(t,i);let c=fl.dot(Sg),f=dl.dot(Sg);if(c>=0&&f<=c)return e.copy(i);let d=o*f-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(fl,a);bg.subVectors(t,s);let u=fl.dot(bg),p=dl.dot(bg);if(p>=0&&u<=p)return e.copy(s);let y=u*l-o*p;if(y<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(n).addScaledVector(dl,r);let b=c*p-u*f;if(b<=0&&f-c>=0&&u-p>=0)return v1.subVectors(s,i),r=(f-c)/(f-c+(u-p)),e.copy(i).addScaledVector(v1,r);let g=1/(b+y+d);return a=y*g,r=d*g,e.copy(n).addScaledVector(fl,a).addScaledVector(dl,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ga{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fs.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,fs);else fs.fromBufferAttribute(s,a);fs.applyMatrix4(t.matrixWorld),this.expandByPoint(fs)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Vf.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Vf.copy(n.boundingBox)}Vf.applyMatrix4(t.matrixWorld),this.union(Vf)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fs),fs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(au),Wf.subVectors(this.max,au),pl.subVectors(t.a,au),ml.subVectors(t.b,au),gl.subVectors(t.c,au),Ka.subVectors(ml,pl),Ja.subVectors(gl,ml),Wr.subVectors(pl,gl);let e=[0,-Ka.z,Ka.y,0,-Ja.z,Ja.y,0,-Wr.z,Wr.y,Ka.z,0,-Ka.x,Ja.z,0,-Ja.x,Wr.z,0,-Wr.x,-Ka.y,Ka.x,0,-Ja.y,Ja.x,0,-Wr.y,Wr.x,0];if(!wg(e,pl,ml,gl,Wf))return!1;if(e=[1,0,0,0,1,0,0,0,1],!wg(e,pl,ml,gl,Wf))return!1;return Xf.crossVectors(Ka,Ja),e=[Xf.x,Xf.y,Xf.z],wg(e,pl,ml,gl,Wf)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fs).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(fs).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ca),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var ca=[new P,new P,new P,new P,new P,new P,new P,new P],fs=new P,Vf=new ga,pl=new P,ml=new P,gl=new P,Ka=new P,Ja=new P,Wr=new P,au=new P,Wf=new P,Xf=new P,Xr=new P;function wg(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){Xr.fromArray(t,a);let o=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),l=e.dot(Xr),c=n.dot(Xr),f=i.dot(Xr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var xn=new P,qf=new Kt,g2=0;class Sn extends pa{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Ad(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qf.fromBufferAttribute(this,e),qf.applyMatrix3(t),this.setXY(e,qf.x,qf.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bv(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zv(t,this.array)}}class Nd extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dd extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qe extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var v2=new ga,ru=new P,Ag=new P;class va{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else v2.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ru.subVectors(t,this.center);let e=ru.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(ru,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ag.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ru.copy(t.center).add(Ag)),this.expandByPoint(ru.copy(t.center).sub(Ag));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var y2=0,Ji=new we,Rg=new rn,vl=new P,Li=new ga,ou=new ga,On=new P;class hn extends pa{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((VC(t))?Dd:Nd)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,e,n){return Ji.makeTranslation(t,e,n),this.applyMatrix4(Ji),this}scale(t,e,n){return Ji.makeScale(t,e,n),this.applyMatrix4(Ji),this}lookAt(t){return Rg.lookAt(t),Rg.updateMatrix(),this.applyMatrix4(Rg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vl).negate(),this.translate(vl.x,vl.y,vl.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ga;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Li.setFromBufferAttribute(s),this.morphTargetsRelative)On.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(On);else this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new va;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(ou.setFromBufferAttribute(r),this.morphTargetsRelative)On.addVectors(Li.min,ou.min),Li.expandByPoint(On),On.addVectors(Li.max,ou.max),Li.expandByPoint(On);else Li.expandByPoint(ou.min),Li.expandByPoint(ou.max)}Li.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)On.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(On));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,c=r.count;l<c;l++){if(On.fromBufferAttribute(r,l),o)vl.fromBufferAttribute(t,l),On.add(vl);i=Math.max(i,n.distanceToSquared(On))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)r[M]=new P,o[M]=new P;let c=new P,f=new P,d=new P,u=new Kt,p=new Kt,y=new Kt,b=new P,g=new P;function h(M,C,O){l[M]=l[C]=l[O]=1,c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,O),u.fromBufferAttribute(s,M),p.fromBufferAttribute(s,C),y.fromBufferAttribute(s,O),f.sub(c),d.sub(c),p.sub(u),y.sub(u);let R=1/(p.x*y.y-y.x*p.y);if(!isFinite(R))return;b.copy(f).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(R),r[M].add(b),r[C].add(b),r[O].add(b),o[M].add(g),o[C].add(g),o[O].add(g)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let M=0,C=m.length;M<C;++M){let O=m[M],{start:R,count:H}=O;for(let j=R,N=R+H;j<N;j+=3)h(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let _=new P,x=new P,T=new P,A=new P;function v(M){T.fromBufferAttribute(i,M),A.copy(T);let C=r[M];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),x.crossVectors(A,C);let R=x.dot(o[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,R)}for(let M=0,C=n.count;M<C;++M)if(l[M])v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,a=new P,r=new P,o=new P,l=new P,c=new P,f=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),y=t.getX(d+1),b=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,b),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),r.fromBufferAttribute(n,p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),r.add(c),o.add(c),l.add(c),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:c,normalized:f}=r,d=new l.constructor(o.length*c),u=0,p=0;for(let y=0,b=o.length;y<b;y++){if(r.isInterleavedBufferAttribute)u=o[y]*r.data.stride+r.offset;else u=o[y]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new Sn(d,c,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new hn,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let c=0,f=l.length;c<f;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],f=s[l];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=sr()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=y1(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=y1(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function y1(t){if(t.buffer._uuid===void 0)t.buffer._uuid=sr();if(t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer._uuid;return t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var ii=new P;class _u{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ad(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];if(this.normalized)e=this._denormalize(e);return e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)e=this._denormalize(e);return e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)e=this._denormalize(e);return e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)e=this._denormalize(e);return e}setXY(t,e,n){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){yu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new _u(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){yu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bv(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zv(t,this.data.array)}}var Cg=new P,_2=new P,x2=new Qt;class Cs{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cg.subVectors(n,e).cross(_2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Cg),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||x2.getNormalMatrix(t),i=this.coplanarPoint(Cg).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var S2=0;class ps extends pa{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Jt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Cs().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Kt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}class Cu extends ps{constructor(t){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var yl,lu=new P,_l=new P,xl=new P,Sl=new Kt,cu=new Kt,kE=new we,Yf=new P,uu=new P,Zf=new P,_1=new Kt,Ng=new Kt,x1=new Kt;class Ld extends rn{constructor(t=new Cu){super();if(this.isSprite=!0,this.type="Sprite",yl===void 0){yl=new hn;let e=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new Wv(e,5);yl.setIndex([0,1,2,0,2,3]),yl.setAttribute("position",new _u(n,3,0,!1)),yl.setAttribute("uv",new _u(n,2,3,!1))}this.geometry=yl,this.material=t,this.center=new Kt(0.5,0.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){if(t.camera===null)qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(_l.setFromMatrixScale(this.matrixWorld),kE.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xl.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)_l.multiplyScalar(-xl.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let a=this.center;Qf(Yf.set(-0.5,-0.5,0),xl,a,_l,i,s),Qf(uu.set(0.5,-0.5,0),xl,a,_l,i,s),Qf(Zf.set(0.5,0.5,0),xl,a,_l,i,s),_1.set(0,0),Ng.set(1,0),x1.set(1,1);let r=t.ray.intersectTriangle(Yf,uu,Zf,!1,lu);if(r===null){if(Qf(uu.set(-0.5,0.5,0),xl,a,_l,i,s),Ng.set(0,1),r=t.ray.intersectTriangle(Yf,Zf,uu,!1,lu),r===null)return}let o=t.ray.origin.distanceTo(lu);if(o<t.near||o>t.far)return;e.push({distance:o,point:lu.clone(),uv:Ui.getInterpolation(lu,Yf,uu,Zf,_1,Ng,x1,new Kt),face:null,object:this})}copy(t,e){if(super.copy(t,e),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Qf(t,e,n,i,s,a){if(Sl.subVectors(t,n).addScalar(0.5).multiply(i),s!==void 0)cu.x=a*Sl.x-s*Sl.y,cu.y=s*Sl.x+a*Sl.y;else cu.copy(Sl);t.copy(e),t.x+=cu.x,t.y+=cu.y,t.applyMatrix4(kE)}var ua=new P,Dg=new P,Kf=new P,Jf=new P;class Nu{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ua)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ua.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return ua.copy(this.origin).addScaledVector(this.direction,e),ua.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Dg.copy(t).add(e).multiplyScalar(0.5),Kf.copy(e).sub(t).normalize(),Jf.copy(this.origin).sub(Dg);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(Kf),r=Jf.dot(this.direction),o=-Jf.dot(Kf),l=Jf.lengthSq(),c=Math.abs(1-a*a),f,d,u,p;if(c>0)if(f=a*o-r,d=a*r-o,p=s*c,f>=0)if(d>=-p)if(d<=p){let y=1/c;f*=y,d*=y,u=f*(f+a*d+2*r)+d*(a*f+d+2*o)+l}else d=s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else d=-s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else if(d<=-p)f=Math.max(0,-(-a*s+r)),d=f>0?-s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else if(d<=p)f=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else f=Math.max(0,-(a*s+r)),d=f>0?s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else d=a>0?-s:s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,f);if(i)i.copy(Dg).addScaledVector(Kf,d);return u}intersectSphere(t,e){if(t.radius<0)return null;ua.subVectors(t.center,this.origin);let n=ua.dot(this.direction),i=ua.dot(ua)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(f>=0)r=(t.min.z-d.z)*f,o=(t.max.z-d.z)*f;else r=(t.max.z-d.z)*f,o=(t.min.z-d.z)*f;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ua)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:c}=r,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,b=e.z-a.z,g=n.x-a.x,h=n.y-a.y,m=n.z-a.z,_=Math.abs(o),x=Math.abs(l),T=Math.abs(c),A,v,M,C,O,R,H,j,N,Q,et,z;if(_>=x&&_>=T)if(M=o,R=f,N=p,z=g,o>=0)A=l,v=c,C=d,O=u,H=y,j=b,Q=h,et=m;else A=c,v=l,C=u,O=d,H=b,j=y,Q=m,et=h;else if(x>=T)if(M=l,R=d,N=y,z=h,l>=0)A=c,v=o,C=u,O=f,H=b,j=p,Q=m,et=g;else A=o,v=c,C=f,O=u,H=p,j=b,Q=g,et=m;else if(M=c,R=u,N=b,z=m,c>=0)A=o,v=l,C=f,O=d,H=p,j=y,Q=g,et=h;else A=l,v=o,C=d,O=f,H=y,j=p,Q=h,et=g;if(M===0)return null;let ht=A/M,Z=v/M,X=1/M,nt=C-ht*R,gt=O-Z*R,q=H-ht*N,lt=j-Z*N,Dt=Q-ht*z,Bt=et-Z*z,Ot=Dt*lt-Bt*q,St=nt*Bt-gt*Dt,ve=q*gt-lt*nt;if(i){if(Ot<0||St<0||ve<0)return null}else if((Ot<0||St<0||ve<0)&&(Ot>0||St>0||ve>0))return null;let te=Ot+St+ve;if(te===0)return null;let Zt=X*(Ot*R+St*N+ve*z);if(te>0?Zt<0:Zt>0)return null;return this.at(Zt/te,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class es extends ps{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var S1=new we,qr=new Nu,jf=new va,b1=new P,$f=new P,td=new P,ed=new P,Lg=new P,nd=new P,M1=new P,id=new P;class kt extends rn{constructor(t=new hn,e=new es){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let r=this.morphTargetInfluences;if(s&&r){nd.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=r[o],f=s[o];if(c===0)continue;if(Lg.fromBufferAttribute(f,t),a)nd.addScaledVector(Lg,c);else nd.addScaledVector(Lg.sub(e),c)}e.add(nd)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(jf.copy(n.boundingSphere),jf.applyMatrix4(s),qr.copy(t.ray).recast(t.near),jf.containsPoint(qr.origin)===!1){if(qr.intersectSphere(jf,b1)===null)return;if(qr.origin.distanceToSquared(b1)>(t.far-t.near)**2)return}if(S1.copy(s).invert(),qr.copy(t.ray).applyMatrix4(S1),n.boundingBox!==null){if(qr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,qr)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,{groups:d,drawRange:u}=s;if(r!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let b=d[p],g=a[b.materialIndex],h=Math.max(b.start,u.start),m=Math.min(r.count,Math.min(b.start+b.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=r.getX(_),A=r.getX(_+1),v=r.getX(_+2);if(i=sd(this,g,t,n,l,c,f,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(r.count,u.start+u.count);for(let b=p,g=y;b<g;b+=3){let h=r.getX(b),m=r.getX(b+1),_=r.getX(b+2);if(i=sd(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let b=d[p],g=a[b.materialIndex],h=Math.max(b.start,u.start),m=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=_,A=_+1,v=_+2;if(i=sd(this,g,t,n,l,c,f,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let b=p,g=y;b<g;b+=3){let h=b,m=b+1,_=b+2;if(i=sd(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function b2(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;id.copy(o),id.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(id);if(c<n.near||c>n.far)return null;return{distance:c,point:id.clone(),object:t}}function sd(t,e,n,i,s,a,r,o,l,c){t.getVertexPosition(o,$f),t.getVertexPosition(l,td),t.getVertexPosition(c,ed);let f=b2(t,e,n,i,$f,td,ed,M1);if(f){let d=new P;if(Ui.getBarycoord(M1,$f,td,ed,d),s)f.uv=Ui.getInterpolatedAttribute(s,o,l,c,d,new Kt);if(a)f.uv1=Ui.getInterpolatedAttribute(a,o,l,c,d,new Kt);if(r){if(f.normal=Ui.getInterpolatedAttribute(r,o,l,c,d,new P),f.normal.dot(i.direction)>0)f.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new P,materialIndex:0};Ui.getNormal($f,td,ed,u.normal),f.face=u,f.barycoord=d}return f}class Ud extends Vn{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,c=1003,f,d){super(null,a,r,o,l,c,i,s,f,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pd extends Sn{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var bl=new we,E1=new we,ad=[],T1=new ga,M2=new we,hu=new kt,fu=new va;class Od extends kt{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new pd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M2)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new ga;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bl),T1.copy(t.boundingBox).applyMatrix4(bl),this.boundingBox.union(T1)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new va;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bl),fu.copy(t.boundingSphere).applyMatrix4(bl),this.boundingSphere.union(fu)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(hu.geometry=this.geometry,hu.material=this.material,hu.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(fu.copy(this.boundingSphere),fu.applyMatrix4(n),t.ray.intersectsSphere(fu)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,bl),E1.multiplyMatrices(n,bl),hu.matrixWorld=E1,hu.raycast(t,ad);for(let a=0,r=ad.length;a<r;a++){let o=ad[a];o.instanceId=s,o.object=this,e.push(o)}ad.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new pd(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ud(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Yr=new va,E2=new Kt(0.5,0.5),rd=new P;class Zr{constructor(t=new Cs,e=new Cs,n=new Cs,i=new Cs,s=new Cs,a=new Cs){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],u=s[7],p=s[8],y=s[9],b=s[10],g=s[11],h=s[12],m=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-a,u-c,g-p,x-h).normalize(),i[1].setComponents(l+a,u+c,g+p,x+h).normalize(),i[2].setComponents(l+r,u+f,g+y,x+m).normalize(),i[3].setComponents(l-r,u-f,g-y,x-m).normalize(),n)i[4].setComponents(o,d,b,_).normalize(),i[5].setComponents(l-o,u-d,g-b,x-_).normalize();else if(i[4].setComponents(l-o,u-d,g-b,x-_).normalize(),e===2000)i[5].setComponents(l+o,u+d,g+b,x+_).normalize();else if(e===2001)i[5].setComponents(o,d,b,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=E2.distanceTo(t.center);return Yr.radius=0.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(rd.x=i.normal.x>0?t.max.x:t.min.x,rd.y=i.normal.y>0?t.max.y:t.min.y,rd.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(rd)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var w1=new we;class Id{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(w1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Zr;n[i].setFromProjectionMatrix(w1,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Zr;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Id().copy(this)}}class Du extends ps{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var md=new P,gd=new P,A1=new we,du=new Nu,od=new va,Ug=new P,R1=new P;class Xv extends rn{constructor(t=new hn,e=new Du){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)md.fromBufferAttribute(e,i-1),gd.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=md.distanceTo(gd);t.setAttribute("lineDistance",new qe(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(od.copy(n.boundingSphere),od.applyMatrix4(i),od.radius+=s,t.ray.intersectsSphere(od)===!1)return;A1.copy(i).invert(),du.copy(t.ray).applyMatrix4(A1);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let y=u,b=p-1;y<b;y+=l){let g=c.getX(y),h=c.getX(y+1),m=ld(this,t,du,o,g,h,y);if(m)e.push(m)}if(this.isLineLoop){let y=c.getX(p-1),b=c.getX(u),g=ld(this,t,du,o,y,b,p-1);if(g)e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=u,b=p-1;y<b;y+=l){let g=ld(this,t,du,o,y,y+1,y);if(g)e.push(g)}if(this.isLineLoop){let y=ld(this,t,du,o,p-1,u,p-1);if(y)e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function ld(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(md.fromBufferAttribute(o,s),gd.fromBufferAttribute(o,a),n.distanceSqToSegment(md,gd,Ug,R1)>i)return;Ug.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(Ug);if(c<e.near||c>e.far)return;return{distance:c,point:R1.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var C1=new P,N1=new P;class Pd extends Xv{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)C1.fromBufferAttribute(e,i),N1.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+C1.distanceTo(N1);t.setAttribute("lineDistance",new qe(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ar extends ps{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var D1=new we,Ig=new Nu,cd=new va,ud=new P;class $r extends rn{constructor(t=new hn,e=new ar){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(cd.copy(n.boundingSphere),cd.applyMatrix4(i),cd.radius+=s,t.ray.intersectsSphere(cd)===!1)return;D1.copy(i).invert(),Ig.copy(t.ray).applyMatrix4(D1);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,y=u;p<y;p++){let b=l.getX(p);ud.fromBufferAttribute(f,b),L1(ud,b,o,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,y=u;p<y;p++)ud.fromBufferAttribute(f,p),L1(ud,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function L1(t,e,n,i,s,a,r){let o=Ig.distanceSqToPoint(t);if(o<n){let l=new P;Ig.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Fd extends Vn{constructor(t=[],e=301,n,i,s,a,r,o,l,c){super(t,e,n,i,s,a,r,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bd extends Vn{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class rr extends Vn{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,c=1026,f=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,s,a,r,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class zd extends rr{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,r,o,l);this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Hd extends Vn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class on extends hn{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],c=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(f,2));function p(y,b,g,h,m,_,x,T,A,v,M){let C=_/A,O=x/v,R=_/2,H=x/2,j=T/2,N=A+1,Q=v+1,et=0,z=0,ht=new P;for(let Z=0;Z<Q;Z++){let X=Z*O-H;for(let nt=0;nt<N;nt++){let gt=nt*C-R;ht[y]=gt*h,ht[b]=X*m,ht[g]=j,l.push(ht.x,ht.y,ht.z),ht[y]=0,ht[b]=0,ht[g]=T>0?1:-1,c.push(ht.x,ht.y,ht.z),f.push(nt/A),f.push(1-Z/v),et+=1}}for(let Z=0;Z<v;Z++)for(let X=0;X<A;X++){let nt=d+X+N*Z,gt=d+X+N*(Z+1),q=d+(X+1)+N*(Z+1),lt=d+(X+1)+N*Z;o.push(nt,gt,lt),o.push(gt,q,lt),z+=6}r.addGroup(u,z,M),u+=z,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Lu extends hn{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],r=[],o=[],l=new P,c=new Kt;a.push(0,0,0),r.push(0,0,1),o.push(0.5,0.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),r.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,o.push(c.x,c.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class to extends hn{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],d=[],u=[],p=0,y=[],b=n/2,g=0;if(h(),a===!1){if(t>0)m(!0);if(e>0)m(!1)}this.setIndex(c),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(u,2));function h(){let _=new P,x=new P,T=0,A=(e-t)/n;for(let v=0;v<=s;v++){let M=[],C=v/s,O=C*(e-t)+t;for(let R=0;R<=i;R++){let H=R/i,j=H*o+r,N=Math.sin(j),Q=Math.cos(j);x.x=O*N,x.y=-C*n+b,x.z=O*Q,f.push(x.x,x.y,x.z),_.set(N,A,Q).normalize(),d.push(_.x,_.y,_.z),u.push(H,1-C),M.push(p++)}y.push(M)}for(let v=0;v<i;v++)for(let M=0;M<s;M++){let C=y[M][v],O=y[M+1][v],R=y[M+1][v+1],H=y[M][v+1];if(t>0||M!==0)c.push(C,O,H),T+=3;if(e>0||M!==s-1)c.push(O,R,H),T+=3}l.addGroup(g,T,0),g+=T}function m(_){let x=p,T=new Kt,A=new P,v=0,M=_===!0?t:e,C=_===!0?1:-1;for(let R=1;R<=i;R++)f.push(0,b*C,0),d.push(0,C,0),u.push(0.5,0.5),p++;let O=p;for(let R=0;R<=i;R++){let j=R/i*o+r,N=Math.cos(j),Q=Math.sin(j);A.x=M*Q,A.y=b*C,A.z=M*N,f.push(A.x,A.y,A.z),d.push(0,C,0),T.x=N*0.5+0.5,T.y=Q*0.5*C+0.5,u.push(T.x,T.y),p++}for(let R=0;R<i;R++){let H=x+R,j=O+R;if(_===!0)c.push(j,j+1,H);else c.push(j+1,j,H);v+=3}l.addGroup(g,v,_===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class or extends to{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,s,a,r);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new or(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class eo extends hn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,c=o+1,f=t/r,d=e/o,u=[],p=[],y=[],b=[];for(let g=0;g<c;g++){let h=g*d-a;for(let m=0;m<l;m++){let _=m*f-s;p.push(_,-h,0),y.push(0,0,1),b.push(m/r),b.push(1-g/o)}}for(let g=0;g<o;g++)for(let h=0;h<r;h++){let m=h+l*g,_=h+l*(g+1),x=h+1+l*(g+1),T=h+1+l*g;u.push(m,_,T),u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eo(t.width,t.height,t.widthSegments,t.heightSegments)}}class lr extends hn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,c=[],f=new P,d=new P,u=[],p=[],y=[],b=[];for(let g=0;g<=n;g++){let h=[],m=g/n,_=a+m*r,x=t*Math.cos(_),T=Math.sqrt(t*t-x*x),A=0;if(g===0&&a===0)A=0.5/e;else if(g===n&&o===Math.PI)A=-0.5/e;for(let v=0;v<=e;v++){let M=v/e,C=i+M*s;f.x=-T*Math.cos(C),f.y=x,f.z=T*Math.sin(C),p.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),b.push(M+A,1-m),h.push(l++)}c.push(h)}for(let g=0;g<n;g++)for(let h=0;h<e;h++){let m=c[g][h+1],_=c[g][h],x=c[g+1][h],T=c[g+1][h+1];if(g!==0||a>0)u.push(m,_,T);if(g!==n-1||o<Math.PI)u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Us extends hn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,a=0,r=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],f=[],d=new P,u=new P,p=new P;for(let y=0;y<=n;y++){let b=a+y/n*r;for(let g=0;g<=i;g++){let h=g/i*s;u.x=(t+e*Math.cos(b))*Math.cos(h),u.y=(t+e*Math.cos(b))*Math.sin(h),u.z=e*Math.sin(b),l.push(u.x,u.y,u.z),d.x=t*Math.cos(h),d.y=t*Math.sin(h),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),f.push(g/i),f.push(y/n)}}for(let y=1;y<=n;y++)for(let b=1;b<=i;b++){let g=(i+1)*y+b-1,h=(i+1)*(y-1)+b-1,m=(i+1)*(y-1)+b,_=(i+1)*y+b;o.push(g,h,_),o.push(h,m,_)}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function no(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(U1(s))if(s.isRenderTargetTexture)Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(U1(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Jn(t){let e={};for(let n=0;n<t.length;n++){let i=no(t[n]);for(let s in i)e[s]=i[s]}return e}function U1(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function T2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function qv(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ce.workingColorSpace}var VE={clone:no,merge:Jn},w2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends ps{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w2,this.fragmentShader=A2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=T2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Yv extends ms{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ns extends ps{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gd extends ps{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zv extends ps{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qv extends ps{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ml(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function hd(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class io{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Kv extends io{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),y=p*p,b=y*p,g=-d*b+2*d*y-d*p,h=(1+d)*b+(-1.5-2*d)*y+(-0.5+d)*p+1,m=(-1-u)*b+(1.5+u)*y+0.5*p,_=u*b-u*y;for(let x=0;x!==r;++x)s[x]=g*a[c+x]+h*a[l+x]+m*a[o+x]+_*a[f+x];return s}}class Jv extends io{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=(n-e)/(i-e),f=1-c;for(let d=0;d!==r;++d)s[d]=a[l+d]*f+a[o+d]*c;return s}}class jv extends io{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class $v extends io{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(n-e)/(i-e),y=1-p;for(let b=0;b!==r;++b)s[b]=a[l+b]*y+a[o+b]*p;return s}let d=r*2,u=t-1;for(let p=0;p!==r;++p){let y=a[l+p],b=a[o+p],g=u*d+p*2,h=f[g],m=f[g+1],_=t*d+p*2,x=c[_],T=c[_+1],A=C2(n,e,h,x,i);s[p]=WE(A,y,m,T,b)}return s}}function WE(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function R2(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function C2(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=WE(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=R2(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class is{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ml(e,this.TimeBufferType),this.values=Ml(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ml(t.times,Array),values:Ml(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(hd(t.settings))n.settings={inTangents:Ml(t.settings.inTangents,Array),outTangents:Ml(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $v(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(hd(this.settings))O1(this.settings.inTangents,t),O1(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(hd(this.settings))I1(this.settings.inTangents,t),I1(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)qt("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){qt("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){qt("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(WC(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],c=t[r+1];if(l!==c&&(r!==1||l!==t[0]))if(!i){let f=r*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[d+p]||y!==e[u+p]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let f=r*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,hd(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function O1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function I1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}is.prototype.ValueTypeName="";is.prototype.TimeBufferType=Float32Array;is.prototype.ValueBufferType=Float32Array;is.prototype.DefaultInterpolation=2301;class so extends is{constructor(t,e,n){super(t,e,n)}}so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=2300;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;class ty extends is{constructor(t,e,n,i){super(t,e,n,i)}}ty.prototype.ValueTypeName="color";class ey extends is{constructor(t,e,n,i){super(t,e,n,i)}}ey.prototype.ValueTypeName="number";class ny extends io{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let c=l+r;l!==c;l+=4)ma.slerpFlat(s,0,a,l-r,a,l,o);return s}}class kd extends is{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ny(this.times,this.values,this.getValueSize(),t)}}kd.prototype.ValueTypeName="quaternion";kd.prototype.InterpolantFactoryMethodSmooth=void 0;class ao extends is{constructor(t,e,n){super(t,e,n)}}ao.prototype.ValueTypeName="string";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=2300;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;class iy extends is{constructor(t,e,n,i){super(t,e,n,i)}}iy.prototype.ValueTypeName="vector";class sy{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(c,a,r)}s=!0},this.itemEnd=function(c){if(a++,i.onProgress!==void 0)i.onProgress(c,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);if(f!==-1)l.splice(f,2);return this},this.getHandler=function(c){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var XE=new sy;class ay{constructor(t){if(this.manager=t!==void 0?t:XE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ay.DEFAULT_MATERIAL_NAME="__DEFAULT";class Uu extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var Og=new we,P1=new P,F1=new P;class Vd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;P1.setFromMatrixPosition(t.matrixWorld),e.position.copy(P1),F1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(F1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Og.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Og,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Og)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var fd=new P,dd=new ma,Rs=new P;class Wd extends rn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(fd,dd,Rs),Rs.x===1&&Rs.y===1&&Rs.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(fd,dd,Rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){if(super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(fd,dd,Rs),Rs.x===1&&Rs.y===1&&Rs.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(fd,dd,Rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var ja=new P,B1=new Kt,z1=new Kt;class si extends Wd{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mu*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(mu*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ja.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(ja.x,ja.y).multiplyScalar(-t/ja.z),ja.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ja.x,ja.y).multiplyScalar(-t/ja.z)}getViewSize(t,e){return this.getViewBounds(t,B1,z1),e.subVectors(z1,B1)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mu*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class qE extends Vd{constructor(){super(new si(90,1,0.5,500));this.isPointLightShadow=!0}}class Il extends Uu{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Xd extends Wd{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class YE extends Vd{constructor(){super(new Xd(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ou extends Uu{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new YE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class qd extends Uu{constructor(t,e){super(t,e);this.isAmbientLight=!0,this.type="AmbientLight"}}var El=-90,Tl=1;class Iu extends rn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new si(El,Tl,t,e);i.layers=this.layers,this.add(i);let s=new si(El,Tl,t,e);s.layers=this.layers,this.add(s);let a=new si(El,Tl,t,e);a.layers=this.layers,this.add(a);let r=new si(El,Tl,t,e);r.layers=this.layers,this.add(r);let o=new si(El,Tl,t,e);o.layers=this.layers,this.add(o);let l=new si(El,Tl,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,c]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ry extends si{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var oy="\\[\\]\\.:\\/",N2=new RegExp("["+oy+"]","g"),ly="[^"+oy+"]",D2="[^"+oy.replace("\\.","")+"]",L2=/((?:WC+[\/:])*)/.source.replace("WC",ly),U2=/(WCOD+)?/.source.replace("WCOD",D2),O2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ly),I2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ly),P2=new RegExp("^"+L2+U2+O2+I2+"$"),F2=["material","materials","bones","map"];class ZE{constructor(t,e,n){let i=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class De{constructor(t,e,n){this.path=e,this.parsedPath=n||De.parseTrackName(e),this.node=De.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new De(t,e,n);else return new De.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N2,"")}static parseTrackName(t){let e=P2.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(F2.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=De.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}De.Composite=ZE;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZP=new Float32Array(1);class QE{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function cy(t,e,n,i){let s=B2(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function B2(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Gt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function vT(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function z2(t){let e=new WeakMap;function n(o,l){let{array:c,usage:f}=o,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=t.HALF_FLOAT;else p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:f,updateRanges:d}=l;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,f);else{d.sort((p,y)=>p.start-y.start);let u=0;for(let p=1;p<d.length;p++){let y=d[u],b=d[p];if(b.start<=y.start+y.count+1)y.count=Math.max(y.count,b.start+b.count-y.start);else++u,d[u]=b}d.length=u+1;for(let p=0,y=d.length;p<y;p++){let b=d[p];t.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function a(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function r(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let f=e.get(o);if(!f||f.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var H2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G2=`#ifdef USE_ALPHAHASH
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
#endif`,k2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q2=`#ifdef USE_AOMAP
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
#endif`,Y2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z2=`#ifdef USE_BATCHING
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
#endif`,Q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$2=`#ifdef USE_IRIDESCENCE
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
#endif`,t3=`#ifdef USE_BUMPMAP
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
#endif`,e3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c3=`#define PI 3.141592653589793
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
} // validated`,u3=`vec3 transformedNormal = objectNormal;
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
#endif`,h3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m3="gl_FragColor = linearToOutputTexel( gl_FragColor );",g3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v3=`#ifdef USE_ENVMAP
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
#endif`,y3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_3=`#ifdef USE_ENVMAP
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
#endif`,x3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S3=`#ifdef USE_ENVMAP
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
#endif`,b3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w3=`#ifdef USE_GRADIENTMAP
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
}`,A3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,D3=`#ifdef USE_ENVMAP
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
#endif`,L3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P3=`PhysicalMaterial material;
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
#endif`,F3=`uniform sampler2D dfgLUT;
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
}`,B3=`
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
#endif`,z3=`#if defined( RE_IndirectDiffuse )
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
#endif`,H3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q3=`#if defined( USE_POINTS_UV )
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
#endif`,K3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$3=`#if defined( USE_MORPHCOLORS )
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
#endif`,tN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eN=`#ifdef USE_MORPHTARGETS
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
#endif`,nN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,aN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lN=`#ifdef USE_NORMALMAP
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
#endif`,cN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_N=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EN=`float getShadowMask() {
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
}`,TN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wN=`#ifdef USE_SKINNING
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
#endif`,AN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RN=`#ifdef USE_SKINNING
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
#endif`,CN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UN=`#ifdef USE_TRANSMISSION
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
#endif`,ON=`#ifdef USE_TRANSMISSION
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
#endif`,IN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var BN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HN=`uniform sampler2D t2D;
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
}`,GN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kN=`uniform float backgroundBlurriness;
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
}`,VN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XN=`#include <common>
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
}`,qN=`#if DEPTH_PACKING == 3200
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
}`,YN=`#define DISTANCE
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
}`,ZN=`#define DISTANCE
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
}`,QN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JN=`uniform float scale;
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
}`,jN=`uniform vec3 diffuse;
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
}`,$N=`#include <common>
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
}`,tD=`uniform vec3 diffuse;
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
}`,eD=`#define LAMBERT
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
}`,nD=`#define LAMBERT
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
}`,iD=`#define MATCAP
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
}`,sD=`#define MATCAP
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
}`,aD=`#define NORMAL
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
}`,rD=`#define NORMAL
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
}`,oD=`#define PHONG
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
}`,lD=`#define PHONG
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
}`,cD=`#define STANDARD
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
}`,uD=`#define STANDARD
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
}`,hD=`#define TOON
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
}`,fD=`#define TOON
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
}`,dD=`uniform float size;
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
}`,pD=`uniform vec3 diffuse;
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
}`,mD=`#include <common>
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
}`,gD=`uniform vec3 color;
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
}`,vD=`uniform float rotation;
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
}`,yD=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:H2,alphahash_pars_fragment:G2,alphamap_fragment:k2,alphamap_pars_fragment:V2,alphatest_fragment:W2,alphatest_pars_fragment:X2,aomap_fragment:q2,aomap_pars_fragment:Y2,batching_pars_vertex:Z2,batching_vertex:Q2,begin_vertex:K2,beginnormal_vertex:J2,bsdfs:j2,iridescence_fragment:$2,bumpmap_pars_fragment:t3,clipping_planes_fragment:e3,clipping_planes_pars_fragment:n3,clipping_planes_pars_vertex:i3,clipping_planes_vertex:s3,color_fragment:a3,color_pars_fragment:r3,color_pars_vertex:o3,color_vertex:l3,common:c3,defaultnormal_vertex:u3,displacementmap_pars_vertex:h3,displacementmap_vertex:f3,emissivemap_fragment:d3,emissivemap_pars_fragment:p3,colorspace_fragment:m3,colorspace_pars_fragment:g3,envmap_fragment:v3,envmap_common_pars_fragment:y3,envmap_pars_fragment:_3,envmap_pars_vertex:x3,envmap_physical_pars_fragment:D3,envmap_vertex:S3,fog_vertex:b3,fog_pars_vertex:M3,fog_fragment:E3,fog_pars_fragment:T3,gradientmap_pars_fragment:w3,lightmap_pars_fragment:A3,lights_lambert_fragment:R3,lights_lambert_pars_fragment:C3,lights_pars_begin:N3,lights_toon_fragment:L3,lights_toon_pars_fragment:U3,lights_phong_fragment:O3,lights_phong_pars_fragment:I3,lights_physical_fragment:P3,lights_physical_pars_fragment:F3,lights_fragment_begin:B3,lights_fragment_maps:z3,lights_fragment_end:H3,lightprobes_pars_fragment:G3,logdepthbuf_fragment:k3,logdepthbuf_pars_fragment:V3,logdepthbuf_pars_vertex:W3,logdepthbuf_vertex:X3,map_fragment:q3,map_pars_fragment:Y3,map_particle_fragment:Z3,map_particle_pars_fragment:Q3,metalnessmap_fragment:K3,metalnessmap_pars_fragment:J3,morphinstance_vertex:j3,morphcolor_vertex:$3,morphnormal_vertex:tN,morphtarget_pars_vertex:eN,morphtarget_vertex:nN,normal_fragment_begin:iN,normal_fragment_maps:sN,normal_pars_fragment:aN,normal_pars_vertex:rN,normal_vertex:oN,normalmap_pars_fragment:lN,clearcoat_normal_fragment_begin:cN,clearcoat_normal_fragment_maps:uN,clearcoat_pars_fragment:hN,iridescence_pars_fragment:fN,opaque_fragment:dN,packing:pN,premultiplied_alpha_fragment:mN,project_vertex:gN,dithering_fragment:vN,dithering_pars_fragment:yN,roughnessmap_fragment:_N,roughnessmap_pars_fragment:xN,shadowmap_pars_fragment:SN,shadowmap_pars_vertex:bN,shadowmap_vertex:MN,shadowmask_pars_fragment:EN,skinbase_vertex:TN,skinning_pars_vertex:wN,skinning_vertex:AN,skinnormal_vertex:RN,specularmap_fragment:CN,specularmap_pars_fragment:NN,tonemapping_fragment:DN,tonemapping_pars_fragment:LN,transmission_fragment:UN,transmission_pars_fragment:ON,uv_pars_fragment:IN,uv_pars_vertex:PN,uv_vertex:FN,worldpos_vertex:BN,background_vert:zN,background_frag:HN,backgroundCube_vert:GN,backgroundCube_frag:kN,cube_vert:VN,cube_frag:WN,depth_vert:XN,depth_frag:qN,distance_vert:YN,distance_frag:ZN,equirect_vert:QN,equirect_frag:KN,linedashed_vert:JN,linedashed_frag:jN,meshbasic_vert:$N,meshbasic_frag:tD,meshlambert_vert:eD,meshlambert_frag:nD,meshmatcap_vert:iD,meshmatcap_frag:sD,meshnormal_vert:aD,meshnormal_frag:rD,meshphong_vert:oD,meshphong_frag:lD,meshphysical_vert:cD,meshphysical_frag:uD,meshtoon_vert:hD,meshtoon_frag:fD,points_vert:dD,points_frag:pD,shadow_vert:mD,shadow_frag:gD,sprite_vert:vD,sprite_frag:yD},wt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Kt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Is={basic:{uniforms:Jn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Jn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Jn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Jn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Jn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Jn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Jn([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Jn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Jn([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Jn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Jn([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Jn([wt.common,wt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Jn([wt.lights,wt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Is.physical={uniforms:Jn([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Yd={r:0,b:0,g:0},_D=new we,yT=new Qt;yT.set(-1,0,0,0,1,0,0,0,1);function xD(t,e,n,i,s,a){let r=new Jt(0),o=s===!0?0:1,l,c,f=null,d=0,u=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let x=m.backgroundBlurriness>0;_=e.get(_,x)}return _}function y(m){let _=!1,x=p(m);if(x===null)g(r,o);else if(x&&x.isColor)g(x,1),_=!0;let T=t.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||_)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function b(m,_){let x=p(_);if(x&&x.isCubeTexture){if(c===void 0)c=new kt(new on(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:no(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_D.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(yT);if(c.material.toneMapped=ce.getTransfer(x.colorSpace)!==Be,f!==x||d!==x.version||u!==t.toneMapping)c.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new kt(new eo(2,2),new ms({name:"BackgroundMaterial",uniforms:no(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Nl,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),f!==x||d!==x.version||u!==t.toneMapping)l.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)}}function g(m,_){m.getRGB(Yd,qv(t)),n.buffers.color.setClear(Yd.r,Yd.g,Yd.b,_,a)}function h(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:y,addToRenderList:b,dispose:h}}function SD(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(R,H,j,N,Q){let et=!1,z=d(R,N,j,H);if(a!==z)a=z,c(a.object);if(et=p(R,N,j,Q),et)y(R,N,j,Q);if(Q!==null)e.update(Q,t.ELEMENT_ARRAY_BUFFER);if(et||r){if(r=!1,x(R,H,j,N),Q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer)}}function l(){return t.createVertexArray()}function c(R){return t.bindVertexArray(R)}function f(R){return t.deleteVertexArray(R)}function d(R,H,j,N){let Q=N.wireframe===!0,et=i[H.id];if(et===void 0)et={},i[H.id]=et;let z=R.isInstancedMesh===!0?R.id:0,ht=et[z];if(ht===void 0)ht={},et[z]=ht;let Z=ht[j.id];if(Z===void 0)Z={},ht[j.id]=Z;let X=Z[Q];if(X===void 0)X=u(l()),Z[Q]=X;return X}function u(R){let H=[],j=[],N=[];for(let Q=0;Q<n;Q++)H[Q]=0,j[Q]=0,N[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:N,object:R,attributes:{},index:null}}function p(R,H,j,N){let Q=a.attributes,et=H.attributes,z=0,ht=j.getAttributes();for(let Z in ht)if(ht[Z].location>=0){let nt=Q[Z],gt=et[Z];if(gt===void 0){if(Z==="instanceMatrix"&&R.instanceMatrix)gt=R.instanceMatrix;if(Z==="instanceColor"&&R.instanceColor)gt=R.instanceColor}if(nt===void 0)return!0;if(nt.attribute!==gt)return!0;if(gt&&nt.data!==gt.data)return!0;z++}if(a.attributesNum!==z)return!0;if(a.index!==N)return!0;return!1}function y(R,H,j,N){let Q={},et=H.attributes,z=0,ht=j.getAttributes();for(let Z in ht)if(ht[Z].location>=0){let nt=et[Z];if(nt===void 0){if(Z==="instanceMatrix"&&R.instanceMatrix)nt=R.instanceMatrix;if(Z==="instanceColor"&&R.instanceColor)nt=R.instanceColor}let gt={};if(gt.attribute=nt,nt&&nt.data)gt.data=nt.data;Q[Z]=gt,z++}a.attributes=Q,a.attributesNum=z,a.index=N}function b(){let R=a.newAttributes;for(let H=0,j=R.length;H<j;H++)R[H]=0}function g(R){h(R,0)}function h(R,H){let j=a.newAttributes,N=a.enabledAttributes,Q=a.attributeDivisors;if(j[R]=1,N[R]===0)t.enableVertexAttribArray(R),N[R]=1;if(Q[R]!==H)t.vertexAttribDivisor(R,H),Q[R]=H}function m(){let R=a.newAttributes,H=a.enabledAttributes;for(let j=0,N=H.length;j<N;j++)if(H[j]!==R[j])t.disableVertexAttribArray(j),H[j]=0}function _(R,H,j,N,Q,et,z){if(z===!0)t.vertexAttribIPointer(R,H,j,Q,et);else t.vertexAttribPointer(R,H,j,N,Q,et)}function x(R,H,j,N){b();let Q=N.attributes,et=j.getAttributes(),z=H.defaultAttributeValues;for(let ht in et){let Z=et[ht];if(Z.location>=0){let X=Q[ht];if(X===void 0){if(ht==="instanceMatrix"&&R.instanceMatrix)X=R.instanceMatrix;if(ht==="instanceColor"&&R.instanceColor)X=R.instanceColor}if(X!==void 0){let nt=X.normalized,gt=X.itemSize,q=e.get(X);if(q===void 0)continue;let{buffer:lt,type:Dt,bytesPerElement:Bt}=q,Ot=Dt===t.INT||Dt===t.UNSIGNED_INT||X.gpuType===qg;if(X.isInterleavedBufferAttribute){let St=X.data,ve=St.isInterleavedBuffer===!0?St.stride:St.itemSize,te=X.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Zt=0;Zt<Z.locationSize;Zt++)h(Z.location+Zt,St.meshPerAttribute);if(R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=St.meshPerAttribute*St.count}else for(let Zt=0;Zt<Z.locationSize;Zt++)g(Z.location+Zt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Zt=0;Zt<Z.locationSize;Zt++)_(Z.location+Zt,gt/Z.locationSize,Dt,nt,ve*Bt,(te+gt/Z.locationSize*Zt)*Bt,Ot)}else{if(X.isInstancedBufferAttribute){for(let St=0;St<Z.locationSize;St++)h(Z.location+St,X.meshPerAttribute);if(R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=X.meshPerAttribute*X.count}else for(let St=0;St<Z.locationSize;St++)g(Z.location+St);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let St=0;St<Z.locationSize;St++)_(Z.location+St,gt/Z.locationSize,Dt,nt,gt*Bt,gt/Z.locationSize*St*Bt,Ot)}}else if(z!==void 0){let nt=z[ht];if(nt!==void 0)switch(nt.length){case 2:t.vertexAttrib2fv(Z.location,nt);break;case 3:t.vertexAttrib3fv(Z.location,nt);break;case 4:t.vertexAttrib4fv(Z.location,nt);break;default:t.vertexAttrib1fv(Z.location,nt)}}}}m()}function T(){C();for(let R in i){let H=i[R];for(let j in H){let N=H[j];for(let Q in N){let et=N[Q];for(let z in et)f(et[z].object),delete et[z];delete N[Q]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;let H=i[R.id];for(let j in H){let N=H[j];for(let Q in N){let et=N[Q];for(let z in et)f(et[z].object),delete et[z];delete N[Q]}}delete i[R.id]}function v(R){for(let H in i){let j=i[H];for(let N in j){let Q=j[N];if(Q[R.id]===void 0)continue;let et=Q[R.id];for(let z in et)f(et[z].object),delete et[z];delete Q[R.id]}}}function M(R){for(let H in i){let j=i[H],N=R.isInstancedMesh===!0?R.id:0,Q=j[N];if(Q===void 0)continue;for(let et in Q){let z=Q[et];for(let ht in z)f(z[ht].object),delete z[ht];delete Q[et]}if(delete j[N],Object.keys(j).length===0)delete i[H]}}function C(){if(O(),r=!0,a===s)return;a=s,c(a.object)}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:O,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:m}}function bD(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){if(f===0)return;t.drawArraysInstanced(i,l,c,f),n.update(c,i,f)}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function MD(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){if(v!==da&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(v){let M=v===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(v!==ds&&v!==fa&&!M&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}if(v==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);if(f!==c)Gt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,maxSamples:T,samples:A}}function ED(t){let e=this,n=null,i=0,s=!1,a=!1,r=new Cs,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:y,clipIntersection:b,clipShadows:g}=d,h=t.get(d);if(!s||y===null||y.length===0||a&&!g)if(a)f(null);else c();else{let m=a?0:i,_=m*4,x=h.clippingState||null;l.value=x,x=f(y,u,_,p);for(let T=0;T!==_;++T)x[T]=n[T];h.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=m}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function f(d,u,p,y){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,y!==!0||g===null){let h=p+b*4,m=u.matrixWorldInverse;if(o.getNormalMatrix(m),g===null||g.length<h)g=new Float32Array(h);for(let _=0,x=p;_!==b;++_,x+=4)r.copy(d[_]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}class Qd extends ts{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new on(5,5,5),s=new ms({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:Qr});s.uniforms.tEquirect.value=e;let a=new kt(i,s),r=e.minFilter;if(e.minFilter===er)e.minFilter=$i;return new Iu(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}var KE=256,TD=3,wD=20,_T=256,xT=16,AD=3,RD=new P,CD=new Jt;class Pl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Iu(1,10,null),this._boxMesh=new kt(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=RD}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:f,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,y=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null)t.background=o.getClearColor(CD);let b=new Iu(n,i,c);if(b.position.copy(r),b.update(o,t),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=y,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=$E(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=jE(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(KE,Fv(t))}_fromTexture(t,e){if(t.mapping===Mu||t.mapping===Ll)this._setSize(t.image.length===0?KE:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=JE(t,!1,!1),n=Math.log2(t)-TD;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=JE(e,!0,t)}return this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;if(t.mapping===Mu||t.mapping===Ll){if(this._cubemapMaterial===null)this._cubemapMaterial=$E();e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=jE();e=this._equirectMaterial}e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=ND(),this._integrationMaterial=DD();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/xT);for(let a=0;a<=n;a++){let r=Pl.lodToRoughness(a,n);if(a>n-AD)s.roughness.value=r,this._renderCube(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(_T*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=LD();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function JE(t,e,n){return new Qd(t,{minFilter:er,generateMipmaps:e,type:Ls,colorSpace:Cv,depthBuffer:n})}function zu(t,e,n){return new ms({name:t,uniforms:e,vertexShader:se.cube_vert,fragmentShader:n,side:Kn,blending:Qr,depthTest:!1,depthWrite:!1})}function ND(){return zu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_T}u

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
	`)}function DD(){return zu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xT}},`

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
	`)}function LD(){return zu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wD}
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
	`)}function jE(){return zu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $E(){return zu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function UD(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return r(u);return a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===vd||p===yd)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let b=new Qd(y.height);return b.fromEquirectangularTexture(t,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,y=p===vd||p===yd,b=p===Mu||p===Ll;if(y||b){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h){if(i===null)i=new Pl(t);return g=y?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let m=u.image;if(y&&m&&m.height>0||b&&m&&l(m)){if(i===null)i=new Pl(t);return g=y?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture}else return null}}}return u}function o(u,p){if(p===vd)u.mapping=Mu;else if(p===yd)u.mapping=Ll;return u}function l(u){let p=0,y=6;for(let b=0;b<y;b++)if(u[b]!==void 0)p++;return p===y}function c(u){let p=u.target;p.removeEventListener("dispose",c);let y=e.get(p);if(y!==void 0)e.delete(p),y.dispose()}function f(u){let p=u.target;p.removeEventListener("dispose",f);let y=n.get(p);if(y!==void 0)n.delete(p),y.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function OD(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)pu("WebGLRenderer: "+i+" extension not supported.");return s}}}function ID(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((y)=>delete s[y]);function o(y){l(y.target)}function l(y){if(y.index!==null)e.remove(y.index);for(let g in y.attributes)e.remove(y.attributes[g]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let b=a.get(y);if(b)e.remove(b),a.delete(y);if(i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0)delete y._maxInstanceCount;n.memory.geometries--}function c(y,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),r.register(b,b.id,b),n.memory.geometries++,b}function f(y){let b=y.attributes;for(let g in b)e.update(b[g],t.ARRAY_BUFFER)}function d(y){let b=y.index,g=y.attributes.position,h=0;if(g===void 0)return;let m=b!==null?b.array.length:g.array.length/3-1,x=new(g.count>=65535?Dd:Nd)(Math.ceil(m/3)*6,1),T=x.array;if(b!==null){let v=b.array;h=b.version;for(let M=0,C=0;M<m;M+=3){let O=v[M+0],R=v[M+1],H=v[M+2];T[C++]=O,T[C++]=R,T[C++]=R,T[C++]=H,T[C++]=H,T[C++]=O}}else{h=g.version;for(let v=0,M=0;v<m;v+=3){let C=v+0,O=v+1,R=v+2;T[M++]=C,T[M++]=O,T[M++]=O,T[M++]=R,T[M++]=R,T[M++]=C}}x.version=h;let A=a.get(y);if(A)e.remove(A);a.set(y,x)}function u(y){let b=a.get(y);if(b){let g=y.index;if(g!==null){if(b.version<g.version)d(y)}}else d(y);return a.get(y)}function p(){for(let y in s){let b=s[y].deref();if(b!==void 0)l(b)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function PD(t,e,n){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){t.drawElements(i,u,a,d*r),n.update(u,i,1)}function c(d,u,p){if(p===0)return;t.drawElementsInstanced(i,u,a,d*r,p),n.update(u,i,p)}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,p);let b=0;for(let g=0;g<p;g++)b+=u[g];n.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function FD(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:qt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function BD(t,e,n){let i=new WeakMap,s=new je;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};if(u!==void 0)u.texture.dispose();let p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;if(p===!0)_=1;if(y===!0)_=2;if(b===!0)_=3;let x=o.attributes.position.count*_,T=1;if(x>e.maxTextureSize)T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize;let A=new Float32Array(x*T*4*d),v=new Rd(A,x,T,d);v.type=fa,v.needsUpdate=!0;let M=_*4;for(let O=0;O<d;O++){let R=g[O],H=h[O],j=m[O],N=x*T*4*O;for(let Q=0;Q<R.count;Q++){let et=Q*M;if(p===!0)s.fromBufferAttribute(R,Q),A[N+et+0]=s.x,A[N+et+1]=s.y,A[N+et+2]=s.z,A[N+et+3]=0;if(y===!0)s.fromBufferAttribute(H,Q),A[N+et+4]=s.x,A[N+et+5]=s.y,A[N+et+6]=s.z,A[N+et+7]=0;if(b===!0)s.fromBufferAttribute(j,Q),A[N+et+8]=s.x,A[N+et+9]=s.y,A[N+et+10]=s.z,A[N+et+11]=j.itemSize===4?s.w:1}}u={count:d,texture:v,size:new Kt(x,T)},i.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:a}}function zD(t,e,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==f)e.update(u),a.set(u,f);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(a.get(c)!==f){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);a.set(c,f)}}if(c.isSkinnedMesh){let p=c.skeleton;if(a.get(p)!==f)p.update(),a.set(p,f)}return u}function o(){a=new WeakMap}function l(c){let f=c.target;if(f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null)n.remove(f.instanceColor)}return{update:r,dispose:o}}var HD={[Hg]:"LINEAR_TONE_MAPPING",[Gg]:"REINHARD_TONE_MAPPING",[kg]:"CINEON_TONE_MAPPING",[bu]:"ACES_FILMIC_TONE_MAPPING",[Wg]:"AGX_TONE_MAPPING",[Xg]:"NEUTRAL_TONE_MAPPING",[Vg]:"CUSTOM_TONE_MAPPING"};function GD(t,e,n,i,s,a){let r=new ts(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new hn;f.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qe([0,2,0,0,2,0],2));let d=new Yv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(f,d),p=new Xd(-1,1,1,-1,0,1),y=null,b=null,g=!1,h,m=null,_=[],x=!1;this.setSize=function(T,A){if(r.setSize(T,A),o!==null)o.setSize(T,A);if(l!==null)l.setSize(T,A);for(let v=0;v<_.length;v++){let M=_[v];if(M.setSize)M.setSize(T,A)}},this.setEffects=function(T){_=T,x=_.length>0&&_[0].isRenderPass===!0;let{width:A,height:v}=r;if(_.length>0&&o===null)o=new ts(A,v,{type:Ls,depthBuffer:!1,stencilBuffer:!1}),l=new ts(A,v,{type:Ls,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&_.some((C)=>C.needsDepthTexture===!0);if(M!==(r.depthTexture!==null)){if(M===!0&&c===null){if(c=new rr(A,v),a===!0)c.format=ir,c.type=Kr}r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M}for(let C=0;C<_.length;C++){let O=_[C];if(O.setSize)O.setSize(A,v);if(M&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(c)}},this.begin=function(T,A){if(g)return!1;if(T.toneMapping===Ds&&_.length===0)return!1;if(m=A,A!==null){let{width:v,height:M}=A;if(r.width!==v||r.height!==M)this.setSize(v,M)}if(x===!1)T.setRenderTarget(r);return h=T.toneMapping,T.toneMapping=Ds,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=h,g=!0;let v=r,M=o;for(let C=0;C<_.length;C++){let O=_[C];if(O.enabled===!1)continue;if(O.render(T,M,v,A),O.needsSwap!==!1)v=M,M=M===o?l:o}if(y!==T.outputColorSpace||b!==T.toneMapping){if(y=T.outputColorSpace,b=T.toneMapping,d.defines={},ce.getTransfer(y)===Be)d.defines.SRGB_TRANSFER="";let C=HD[b];if(C)d.defines[C]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(u,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();f.dispose(),d.dispose()}}var ST=new Vn,bT=new rr(1,1),MT=new zd(1),ET=new Rd,TT=new Vv,wT=new Fd,tT=[],eT=[],nT=new Float32Array(16),iT=new Float32Array(9),sT=new Float32Array(4);function Fl(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=tT[s];if(a===void 0)a=new Float32Array(s),tT[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function wn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function An(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Kd(t,e){let n=eT[e];if(n===void 0)n=new Int32Array(e),eT[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function kD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function VD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(wn(n,e))return;t.uniform2fv(this.addr,e),An(n,e)}}function WD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(wn(n,e))return;t.uniform3fv(this.addr,e),An(n,e)}}function XD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(wn(n,e))return;t.uniform4fv(this.addr,e),An(n,e)}}function qD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(wn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),An(n,e)}else{if(wn(n,i))return;sT.set(i),t.uniformMatrix2fv(this.addr,!1,sT),An(n,i)}}function YD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(wn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),An(n,e)}else{if(wn(n,i))return;iT.set(i),t.uniformMatrix3fv(this.addr,!1,iT),An(n,i)}}function ZD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(wn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),An(n,e)}else{if(wn(n,i))return;nT.set(i),t.uniformMatrix4fv(this.addr,!1,nT),An(n,i)}}function QD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function KD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(wn(n,e))return;t.uniform2iv(this.addr,e),An(n,e)}}function JD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(wn(n,e))return;t.uniform3iv(this.addr,e),An(n,e)}}function jD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(wn(n,e))return;t.uniform4iv(this.addr,e),An(n,e)}}function $D(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function tL(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(wn(n,e))return;t.uniform2uiv(this.addr,e),An(n,e)}}function eL(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(wn(n,e))return;t.uniform3uiv(this.addr,e),An(n,e)}}function nL(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(wn(n,e))return;t.uniform4uiv(this.addr,e),An(n,e)}}function Jd(t){if(t.version===0)t.compareFunction=Uv,t.needsUpdate=!0;return t}function iL(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=Jd(bT);else a=ST;n.setTexture2D(e||a,s)}function sL(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||TT,s)}function aL(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=Jd(MT);else a=wT;n.setTextureCube(e||a,s)}function rL(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||ET,s)}function oL(t){switch(t){case 5126:return kD;case 35664:return VD;case 35665:return WD;case 35666:return XD;case 35674:return qD;case 35675:return YD;case 35676:return ZD;case 5124:case 35670:return QD;case 35667:case 35671:return KD;case 35668:case 35672:return JD;case 35669:case 35673:return jD;case 5125:return $D;case 36294:return tL;case 36295:return eL;case 36296:return nL;case 35678:case 36198:case 36298:case 36306:case 35682:return iL;case 35679:case 36299:case 36307:return sL;case 35680:case 36300:case 36308:case 36293:return aL;case 36289:case 36303:case 36311:case 36292:return rL}}function lL(t,e){t.uniform1fv(this.addr,e)}function cL(t,e){let n=Fl(e,this.size,2);t.uniform2fv(this.addr,n)}function uL(t,e){let n=Fl(e,this.size,3);t.uniform3fv(this.addr,n)}function hL(t,e){let n=Fl(e,this.size,4);t.uniform4fv(this.addr,n)}function fL(t,e){let n=Fl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function dL(t,e){let n=Fl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function pL(t,e){let n=Fl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function mL(t,e){t.uniform1iv(this.addr,e)}function gL(t,e){t.uniform2iv(this.addr,e)}function vL(t,e){t.uniform3iv(this.addr,e)}function yL(t,e){t.uniform4iv(this.addr,e)}function _L(t,e){t.uniform1uiv(this.addr,e)}function xL(t,e){t.uniform2uiv(this.addr,e)}function SL(t,e){t.uniform3uiv(this.addr,e)}function bL(t,e){t.uniform4uiv(this.addr,e)}function ML(t,e,n){let i=this.cache,s=e.length,a=Kd(n,s);if(!wn(i,a))t.uniform1iv(this.addr,a),An(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Jd(bT);else r=ST;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function EL(t,e,n){let i=this.cache,s=e.length,a=Kd(n,s);if(!wn(i,a))t.uniform1iv(this.addr,a),An(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||TT,a[r])}function TL(t,e,n){let i=this.cache,s=e.length,a=Kd(n,s);if(!wn(i,a))t.uniform1iv(this.addr,a),An(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Jd(MT);else r=wT;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function wL(t,e,n){let i=this.cache,s=e.length,a=Kd(n,s);if(!wn(i,a))t.uniform1iv(this.addr,a),An(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||ET,a[r])}function AL(t){switch(t){case 5126:return lL;case 35664:return cL;case 35665:return uL;case 35666:return hL;case 35674:return fL;case 35675:return dL;case 35676:return pL;case 5124:case 35670:return mL;case 35667:case 35671:return gL;case 35668:case 35672:return vL;case 35669:case 35673:return yL;case 5125:return _L;case 36294:return xL;case 36295:return SL;case 36296:return bL;case 35678:case 36198:case 36298:case 36306:case 35682:return ML;case 35679:case 36299:case 36307:return EL;case 35680:case 36300:case 36308:case 36293:return TL;case 36289:case 36303:case 36311:case 36292:return wL}}class AT{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=oL(e.type)}}class RT{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=AL(e.type)}}class CT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var uy=/(\w+)(\])?(\[|\.)?/g;function aT(t,e){t.seq.push(e),t.map[e.id]=e}function RL(t,e,n){let i=t.name,s=i.length;uy.lastIndex=0;while(!0){let a=uy.exec(i),r=uy.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l)o=o|0;if(c===void 0||c==="["&&r+2===s){aT(n,c===void 0?new AT(o,t,e):new RT(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new CT(o),aT(n,d);n=d}}}class Bu{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);RL(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function rT(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var CL=37297,NL=0;function DL(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var oT=new Qt;function LL(t){ce._getMatrix(oT,ce.workingColorSpace,t);let e=`mat3( ${oT.elements.map((n)=>n.toFixed(4))} )`;switch(ce.getTransfer(t)){case Nv:return[e,"LinearTransferOETF"];case Be:return[e,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function lT(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+DL(t.getShaderSource(e),o)}else return a}function UL(t,e){let n=LL(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OL={[Hg]:"Linear",[Gg]:"Reinhard",[kg]:"Cineon",[bu]:"ACESFilmic",[Wg]:"AgX",[Xg]:"Neutral",[Vg]:"Custom"};function IL(t,e){let n=OL[e];if(n===void 0)return Gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Zd=new P;function PL(){ce.getLuminanceCoefficients(Zd);let t=Zd.x.toFixed(4),e=Zd.y.toFixed(4),n=Zd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function FL(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fu).join(`
`)}function BL(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function zL(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function Fu(t){return t!==""}function cT(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uT(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var HL=/^[ \t]*#include +<([\w\d./]+)>/gm;function fy(t){return t.replace(HL,GL)}function GL(t,e){let n=se[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fy(n)}var kL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hT(t){return t.replace(kL,VL)}function VL(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function fT(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var WL={[xu]:"SHADOWMAP_TYPE_PCF",[Cl]:"SHADOWMAP_TYPE_VSM"};function XL(t){return WL[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qL={[Ll]:"ENVMAP_MODE_REFRACTION"};function YL(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return qL[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ZL={[vE]:"ENVMAP_BLENDING_MULTIPLY",[yE]:"ENVMAP_BLENDING_MIX",[_E]:"ENVMAP_BLENDING_ADD"};function QL(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return ZL[t.combine]||"ENVMAP_BLENDING_NONE"}function KL(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=XL(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=YL(n),d=QL(n),u=FL(n),p=BL(a),y=s.createProgram(),b,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Fu).join(`
`),b.length>0)b+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Fu).join(`
`),g.length>0)g+=`
`}else b=[fT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fu).join(`
`),g=[fT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ds?"#define TONE_MAPPING":"",n.toneMapping!==Ds?se.tonemapping_pars_fragment:"",n.toneMapping!==Ds?IL("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,UL("linearToOutputTexel",n.outputColorSpace),PL(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Fu).join(`
`);if(r=fy(r),r=cT(r,n),r=uT(r,n),o=fy(o),o=cT(o,n),o=uT(o,n),r=hT(r),o=hT(o),n.isRawShaderMaterial!==!0)h=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",n.glslVersion===Ov?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ov?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let m=h+b+r,_=h+g+o,x=rT(s,s.VERTEX_SHADER,m),T=rT(s,s.FRAGMENT_SHADER,_);if(s.attachShader(y,x),s.attachShader(y,T),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function A(O){if(t.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",H=s.getShaderInfoLog(x)||"",j=s.getShaderInfoLog(T)||"",N=R.trim(),Q=H.trim(),et=j.trim(),z=!0,ht=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,y,x,T);else{let Z=lT(s,x,"vertex"),X=lT(s,T,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+N+`
`+Z+`
`+X)}else if(N!=="")Gt("WebGLProgram: Program Info Log:",N);else if(Q===""||et==="")ht=!1;if(ht)O.diagnostics={runnable:z,programLog:N,vertexShader:{log:Q,prefix:b},fragmentShader:{log:et,prefix:g}}}s.deleteShader(x),s.deleteShader(T),v=new Bu(s,y),M=zL(s,y)}let v;this.getUniforms=function(){if(v===void 0)A(this);return v};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(y,CL);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=NL++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=T,this}var JL=0;class NT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new DT(t),e.set(t,n);return n}}class DT{constructor(t){this.id=JL++,this.code=t,this.usedTimes=0}}function jL(t){return t===Jr||t===Td||t===wd}function $L(t,e,n,i,s,a){let r=new Cd,o=new NT,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){if(l.add(v),v===0)return"uv";return`uv${v}`}function y(v,M,C,O,R,H){let j=O.fog,N=R.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,et=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||Q,et),ht=u[v.type],Z=i.precision;if(v.precision!==null){if(Z=i.getMaxPrecision(v.precision),Z!==v.precision)Gt("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead.")}let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=X!==void 0?X.length:0,gt=0;if(N.morphAttributes.position!==void 0)gt=1;if(N.morphAttributes.normal!==void 0)gt=2;if(N.morphAttributes.color!==void 0)gt=3;let q,lt,Dt,Bt;if(ht){let yt=Is[ht];q=yt.vertexShader,lt=yt.fragmentShader}else{q=v.vertexShader,lt=v.fragmentShader;let yt=o.getVertexShaderStage(v),me=o.getFragmentShaderStage(v);o.update(v,yt,me),Dt=yt.id,Bt=me.id}let Ot=t.getRenderTarget(),St=t.state.buffers.depth.getReversed(),ve=R.isInstancedMesh===!0,te=R.isBatchedMesh===!0,Zt=!!v.map,Le=!!v.matcap,Ft=!!z,Ye=Ft&&z.isPMREMTexture===!0,Ke=!!v.aoMap,Rn=!!v.lightMap,Cn=!!v.bumpMap&&v.wireframe===!1,Ze=!!v.normalMap,Mn=!!v.displacementMap,In=!!v.emissiveMap,Nn=!!v.metalnessMap,Pn=!!v.roughnessMap,U=v.anisotropy>0,ri=v.clearcoat>0,xe=v.diffuseRoughness>0,ln=v.dispersion>0,vt=v.retroreflectivity>0,Se=v.iridescence>0,Ht=v.sheen>0,Yt=v.transmission>0,dn=U&&!!v.anisotropyMap,w=ri&&!!v.clearcoatMap,S=ri&&!!v.clearcoatNormalMap,I=ri&&!!v.clearcoatRoughnessMap,at=xe&&!!v.diffuseRoughnessMap,it=Se&&!!v.iridescenceMap,rt=Se&&!!v.iridescenceThicknessMap,ft=Ht&&!!v.sheenColorMap,W=Ht&&!!v.sheenRoughnessMap,tt=!!v.specularMap,ut=!!v.specularColorMap,D=!!v.specularIntensityMap,K=Yt&&!!v.transmissionMap,Y=Yt&&!!v.thicknessMap,ot=!!v.gradientMap,ct=!!v.alphaMap,mt=v.alphaTest>0,Ut=!!v.alphaHash,Rt=!!v.extensions,_t=Ds;if(v.toneMapped){if(Ot===null||Ot.isXRRenderTarget===!0)_t=t.toneMapping}let It=Ye?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Wt={shaderID:ht,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:lt,defines:v.defines,customVertexShaderID:Dt,customFragmentShaderID:Bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:te,batchingColor:te&&R._colorsTexture!==null,instancing:ve,instancingColor:ve&&R.instanceColor!==null,instancingMorph:ve&&R.morphTexture!==null,outputColorSpace:Ot===null?t.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Zt,matcap:Le,envMap:Ft,envMapMode:Ft&&z.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?It.length-1:null,envMapSize:Ye?It[0].width:null,aoMap:Ke,lightMap:Rn,bumpMap:Cn,normalMap:Ze,displacementMap:Mn,emissiveMap:In,normalMapObjectSpace:Ze&&v.normalMapType===NE,normalMapTangentSpace:Ze&&v.normalMapType===Rv,packedNormalMap:Ze&&v.normalMapType===Rv&&jL(v.normalMap.format),metalnessMap:Nn,roughnessMap:Pn,anisotropy:U,anisotropyMap:dn,clearcoat:ri,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:I,diffuseRoughness:xe,diffuseRoughnessMap:at,dispersion:ln,retroreflection:vt,iridescence:Se,iridescenceMap:it,iridescenceThicknessMap:rt,sheen:Ht,sheenColorMap:ft,sheenRoughnessMap:W,specularMap:tt,specularColorMap:ut,specularIntensityMap:D,transmission:Yt,transmissionMap:K,thicknessMap:Y,gradientMap:ot,opaque:v.transparent===!1&&v.blending===Su&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:Ut,combine:v.combine,mapUv:Zt&&p(v.map.channel),aoMapUv:Ke&&p(v.aoMap.channel),lightMapUv:Rn&&p(v.lightMap.channel),bumpMapUv:Cn&&p(v.bumpMap.channel),normalMapUv:Ze&&p(v.normalMap.channel),displacementMapUv:Mn&&p(v.displacementMap.channel),emissiveMapUv:In&&p(v.emissiveMap.channel),metalnessMapUv:Nn&&p(v.metalnessMap.channel),roughnessMapUv:Pn&&p(v.roughnessMap.channel),anisotropyMapUv:dn&&p(v.anisotropyMap.channel),clearcoatMapUv:w&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(v.sheenRoughnessMap.channel),specularMapUv:tt&&p(v.specularMap.channel),specularColorMapUv:ut&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:K&&p(v.transmissionMap.channel),thicknessMapUv:Y&&p(v.thicknessMap.channel),alphaMapUv:ct&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ze||U),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Zt||ct),fog:!!j,useFog:v.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Ze===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:gt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:H.filter((yt)=>yt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:Zt&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===Be,decodeVideoTextureEmissive:In&&v.emissiveMap.isVideoTexture===!0&&ce.getTransfer(v.emissiveMap.colorSpace)===Be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ji,flipSided:v.side===Kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Rt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&v.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function b(v){let M=[];if(v.shaderID)M.push(v.shaderID);else M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID);if(v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);if(v.isRawShaderMaterial===!1)g(M,v),h(M,v),M.push(t.outputColorSpace);return M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function h(v,M){if(r.disableAll(),M.instancing)r.enable(0);if(M.instancingColor)r.enable(1);if(M.instancingMorph)r.enable(2);if(M.matcap)r.enable(3);if(M.envMap)r.enable(4);if(M.normalMapObjectSpace)r.enable(5);if(M.normalMapTangentSpace)r.enable(6);if(M.clearcoat)r.enable(7);if(M.iridescence)r.enable(8);if(M.alphaTest)r.enable(9);if(M.vertexColors)r.enable(10);if(M.vertexAlphas)r.enable(11);if(M.vertexUv1s)r.enable(12);if(M.vertexUv2s)r.enable(13);if(M.vertexUv3s)r.enable(14);if(M.vertexTangents)r.enable(15);if(M.anisotropy)r.enable(16);if(M.alphaHash)r.enable(17);if(M.batching)r.enable(18);if(M.dispersion)r.enable(19);if(M.retroreflection)r.enable(24);if(M.diffuseRoughness)r.enable(25);if(M.batchingColor)r.enable(20);if(M.gradientMap)r.enable(21);if(M.packedNormalMap)r.enable(22);if(M.vertexNormals)r.enable(23);if(v.push(r.mask),r.disableAll(),M.fog)r.enable(0);if(M.useFog)r.enable(1);if(M.flatShading)r.enable(2);if(M.logarithmicDepthBuffer)r.enable(3);if(M.reversedDepthBuffer)r.enable(4);if(M.skinning)r.enable(5);if(M.morphTargets)r.enable(6);if(M.morphNormals)r.enable(7);if(M.morphColors)r.enable(8);if(M.premultipliedAlpha)r.enable(9);if(M.shadowMapEnabled)r.enable(10);if(M.doubleSided)r.enable(11);if(M.flipSided)r.enable(12);if(M.useDepthPacking)r.enable(13);if(M.dithering)r.enable(14);if(M.transmission)r.enable(15);if(M.sheen)r.enable(16);if(M.opaque)r.enable(17);if(M.pointsUvs)r.enable(18);if(M.decodeVideoTexture)r.enable(19);if(M.decodeVideoTextureEmissive)r.enable(20);if(M.alphaToCoverage)r.enable(21);if(M.numLightProbeGrids>0)r.enable(22);if(M.hasPositionAttribute)r.enable(23);v.push(r.mask)}function m(v){let M=u[v.type],C;if(M){let O=Is[M];C=VE.clone(O.uniforms)}else C=v.uniforms;return C}function _(v,M){let C=f.get(M);if(C!==void 0)++C.usedTimes;else C=new KL(t,M,v,s),c.push(C),f.set(M,C);return C}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:m,acquireProgram:_,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:A}}function tU(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function eU(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function dT(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function pT(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function o(u,p,y,b,g,h){let m=t[e];if(m===void 0)m={id:u.id,object:u,geometry:p,material:y,materialVariant:r(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:h},t[e]=m;else m.id=u.id,m.object=u,m.geometry=p,m.material=y,m.materialVariant=r(u),m.groupOrder=b,m.renderOrder=u.renderOrder,m.z=g,m.group=h;return e++,m}function l(u,p,y,b,g,h,m){if(m.reversedDepth===!0)g=-g;let _=o(u,p,y,b,g,h);if(y.transmission>0)i.push(_);else if(y.transparent===!0)s.push(_);else n.push(_)}function c(u,p,y,b,g,h){let m=o(u,p,y,b,g,h);if(y.transmission>0)i.unshift(m);else if(y.transparent===!0)s.unshift(m);else n.unshift(m)}function f(u,p){if(n.length>1)n.sort(u||eU);if(i.length>1)i.sort(p||dT);if(s.length>1)s.sort(p||dT)}function d(){for(let u=e,p=t.length;u<p;u++){let y=t[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:f}}function nU(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new pT,t.set(i,[r]);else if(s>=a.length)r=new pT,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function iU(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new Jt};break;case"SpotLight":n={position:new P,direction:new P,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":n={color:new Jt,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function sU(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var aU=0;function rU(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function oU(t){let e=new iU,n=sU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,a=new we,r=new we;function o(c){let f=0,d=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,y=0,b=0,g=0,h=0,m=0,_=0,x=0,T=0,A=0,v=0,M=0,C=0,O=0;c.sort(rU);for(let H=0,j=c.length;H<j;H++){let N=c[H],{color:Q,intensity:et,distance:z}=N,ht=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===Jr)ht=N.shadow.map.texture;else ht=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)f+=Q.r*et,d+=Q.g*et,u+=Q.b*et;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(N.sh.coefficients[Z],et);O++}else if(N.isSunLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,nt=n.get(N);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[y]=nt,i.sunShadowMap[y]=ht;let gt=X.getViewportCount();for(let q=0;q<gt;q++)i.sunShadowMatrix[b+q]=X.getMatrix(q),i.sunShadowCascade[b+q]=X._cascadeData[q];b+=gt,y++}i.sun[p]=Z,p++}else if(N.isDirectionalLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,nt=n.get(N);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=ht,i.directionalShadowMatrix[g]=N.shadow.matrix,T++}i.directional[g]=Z,g++}else if(N.isSpotLight){let Z=e.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(Q).multiplyScalar(et),Z.distance=z,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,i.spot[m]=Z;let X=N.shadow;if(N.map){if(i.spotLightMap[M]=N.map,M++,X.updateMatrices(N),N.castShadow)C++}if(i.spotLightMatrix[m]=X.matrix,N.castShadow){let nt=n.get(N);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.spotShadow[m]=nt,i.spotShadowMap[m]=ht,v++}m++}else if(N.isRectAreaLight){let Z=e.get(N);Z.color.copy(Q).multiplyScalar(et),Z.halfWidth.set(N.width*0.5,0,0),Z.halfHeight.set(0,N.height*0.5,0),i.rectArea[_]=Z,_++}else if(N.isPointLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let X=N.shadow,nt=n.get(N);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,nt.shadowCameraNear=X.camera.near,nt.shadowCameraFar=X.camera.far,i.pointShadow[h]=nt,i.pointShadowMap[h]=ht,i.pointShadowMatrix[h]=N.shadow.matrix,A++}i.point[h]=Z,h++}else if(N.isHemisphereLight){let Z=e.get(N);Z.skyColor.copy(N.color).multiplyScalar(et),Z.groundColor.copy(N.groundColor).multiplyScalar(et),i.hemi[x]=Z,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2;else i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2;i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;if(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==h||R.spotLength!==m||R.rectAreaLength!==_||R.hemiLength!==x||R.numSunShadows!==y||R.numDirectionalShadows!==T||R.numPointShadows!==A||R.numSpotShadows!==v||R.numSpotMaps!==M||R.numLightProbes!==O)i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=h,i.hemi.length=x,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=O,R.sunLength=p,R.directionalLength=g,R.pointLength=h,R.spotLength=m,R.rectAreaLength=_,R.hemiLength=x,R.numSunShadows=y,R.numDirectionalShadows=T,R.numPointShadows=A,R.numSpotShadows=v,R.numSpotMaps=M,R.numLightProbes=O,i.version=aU++}function l(c,f){let d=0,u=0,p=0,y=0,b=0,g=0,h=f.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),d++}else if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(x.isSpotLight){let T=i.spot[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),y++}else if(x.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),b++}else if(x.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function mT(t){let e=new oU(t),n=[],i=[],s=[];function a(d){f.camera=d,n.length=0,i.length=0,s.length=0}function r(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function lU(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new mT(t),e.set(s,[o]);else if(a>=r.length)o=new mT(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var cU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uU=`uniform sampler2D shadow_pass;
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
}`,hU=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],fU=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],gT=new we,Pu=new P,hy=new P;function dU(t,e,n){let i=new Zr,s=new Kt,a=new Kt,r=new je,o=new Zv,l=new Qv,c={},f=n.maxTextureSize,d={[Nl]:Kn,[Kn]:Nl,[ji]:ji},u=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:cU,fragmentShader:uU}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let y=new hn;y.setAttribute("position",new Sn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new kt(y,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let h=this.type;this.render=function(A,v,M){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===V1)Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xu;let C=t.getRenderTarget(),O=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),H=t.state;if(H.setBlending(Qr),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=h!==this.type;if(j)v.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((Q)=>Q.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,Q=A.length;N<Q;N++){let et=A[N],z=et.shadow;if(z===void 0){Gt("WebGLShadowMap:",et,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ht=z.getFrameExtents();if(s.multiply(ht),a.copy(z.mapSize),s.x>f||s.y>f){if(s.x>f)a.x=Math.floor(f/ht.x),s.x=a.x*ht.x,z.mapSize.x=a.x;if(s.y>f)a.y=Math.floor(f/ht.y),s.y=a.y*ht.y,z.mapSize.y=a.y}let Z=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||j===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===Cl){if(et.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ts(s.x,s.y,{format:Jr,type:Ls,minFilter:$i,magFilter:$i,generateMipmaps:!1}),z.map.texture.name=et.name+".shadowMap",z.map.depthTexture=new rr(s.x,s.y,fa),z.map.depthTexture.name=et.name+".shadowMapDepth",z.map.depthTexture.format=Ul,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tr,z.map.depthTexture.magFilter=tr}else{if(et.isPointLight)z.map=new Qd(s.x),z.map.depthTexture=new zd(s.x,nr);else z.map=new ts(s.x,s.y),z.map.depthTexture=new rr(s.x,s.y,nr);if(z.map.depthTexture.name=et.name+".shadowMap",z.map.depthTexture.format=Ul,this.type===xu)z.map.depthTexture.compareFunction=Z?Lv:Dv,z.map.depthTexture.minFilter=$i,z.map.depthTexture.magFilter=$i;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tr,z.map.depthTexture.magFilter=tr}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let X=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(et.isPointLight!==!0)z.updateMatrices(et,M);let nt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let gt=0;gt<X;gt++){let q=z.getCamera(gt);if(et.isPointLight){let{camera:lt,matrix:Dt}=z,Bt=et.distance||lt.far;if(Bt!==lt.far)lt.far=Bt,lt.updateProjectionMatrix();Pu.setFromMatrixPosition(et.matrixWorld),lt.position.copy(Pu),hy.copy(lt.position),hy.add(hU[gt]),lt.up.copy(fU[gt]),lt.lookAt(hy),lt.updateMatrixWorld(),Dt.makeTranslation(-Pu.x,-Pu.y,-Pu.z),gT.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(gT,lt.coordinateSystem,lt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,gt),t.clear();else{if(gt===0)t.setRenderTarget(z.map),t.clear();let lt=z.getViewport(gt);r.set(a.x*lt.x,a.y*lt.y,a.x*lt.z,a.y*lt.w),H.viewport(r)}i=z.getFrustum(gt),x(v,M,q,et,nt,this.type)}if(z.isPointLightShadow!==!0&&this.type===Cl)m(z,M);z.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(C,O,R)};function m(A,v){let M=e.update(b);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new ts(s.x,s.y,{format:Jr,type:Ls});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,M,u,b,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,M,p,b,null)}function _(A,v,M,C){let O=null,R=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)O=R;else if(O=M.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let H=O.uuid,j=v.uuid,N=c[H];if(N===void 0)N={},c[H]=N;let Q=N[j];if(Q===void 0)Q=O.clone(),N[j]=Q,v.addEventListener("dispose",T);O=Q}if(O.visible=v.visible,O.wireframe=v.wireframe,C===Cl)O.side=v.shadowSide!==null?v.shadowSide:v.side;else O.side=v.shadowSide!==null?v.shadowSide:d[v.side];if(O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?0.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,M.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let H=t.properties.get(O);H.light=M}return O}function x(A,v,M,C,O,R){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&R===Cl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let N=e.update(A),Q=A.material;if(Array.isArray(Q)){let et=N.groups;for(let z=0,ht=et.length;z<ht;z++){let Z=et[z],X=Q[Z.materialIndex];if(X&&X.visible){let nt=_(A,X,C,R);A.onBeforeShadow(t,A,v,M,N,nt,Z),t.renderBufferDirect(M,null,N,nt,A,Z),A.onAfterShadow(t,A,v,M,N,nt,Z)}}}else if(Q.visible){let et=_(A,Q,C,R);A.onBeforeShadow(t,A,v,M,N,et,null),t.renderBufferDirect(M,null,N,et,A,null),A.onAfterShadow(t,A,v,M,N,et,null)}}}let j=A.children;for(let N=0,Q=j.length;N<Q;N++)x(j[N],v,M,C,O,R)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let C=c[M],O=A.target.uuid;if(O in C)C[O].dispose(),delete C[O]}}}function pU(t,e){function n(){let D=!1,K=new je,Y=null,ot=new je(0,0,0,0);return{setMask:function(ct){if(Y!==ct&&!D)t.colorMask(ct,ct,ct,ct),Y=ct},setLocked:function(ct){D=ct},setClear:function(ct,mt,Ut,Rt,_t){if(_t===!0)ct*=Rt,mt*=Rt,Ut*=Rt;if(K.set(ct,mt,Ut,Rt),ot.equals(K)===!1)t.clearColor(ct,mt,Ut,Rt),ot.copy(K)},reset:function(){D=!1,Y=null,ot.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,Y=null,ot=null,ct=null;return{setReversed:function(mt){if(K!==mt){let Ut=e.get("EXT_clip_control");if(mt)Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT);else Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);K=mt;let Rt=ct;ct=null,this.setClear(Rt)}},getReversed:function(){return K},setTest:function(mt){if(mt)St(t.DEPTH_TEST);else ve(t.DEPTH_TEST)},setMask:function(mt){if(Y!==mt&&!D)t.depthMask(mt),Y=mt},setFunc:function(mt){if(K)mt=HE[mt];if(ot!==mt){switch(mt){case uE:t.depthFunc(t.NEVER);break;case hE:t.depthFunc(t.ALWAYS);break;case fE:t.depthFunc(t.LESS);break;case zg:t.depthFunc(t.LEQUAL);break;case dE:t.depthFunc(t.EQUAL);break;case pE:t.depthFunc(t.GEQUAL);break;case mE:t.depthFunc(t.GREATER);break;case gE:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ot=mt}},setLocked:function(mt){D=mt},setClear:function(mt){if(ct!==mt){if(ct=mt,K)mt=1-mt;t.clearDepth(mt)}},reset:function(){D=!1,Y=null,ot=null,ct=null,K=!1}}}function s(){let D=!1,K=null,Y=null,ot=null,ct=null,mt=null,Ut=null,Rt=null,_t=null;return{setTest:function(It){if(!D)if(It)St(t.STENCIL_TEST);else ve(t.STENCIL_TEST)},setMask:function(It){if(K!==It&&!D)t.stencilMask(It),K=It},setFunc:function(It,Wt,yt){if(Y!==It||ot!==Wt||ct!==yt)t.stencilFunc(It,Wt,yt),Y=It,ot=Wt,ct=yt},setOp:function(It,Wt,yt){if(mt!==It||Ut!==Wt||Rt!==yt)t.stencilOp(It,Wt,yt),mt=It,Ut=Wt,Rt=yt},setLocked:function(It){D=It},setClear:function(It){if(_t!==It)t.clearStencil(It),_t=It},reset:function(){D=!1,K=null,Y=null,ot=null,ct=null,mt=null,Ut=null,Rt=null,_t=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,y=[],b=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new Jt(0,0,0),C=0,O=!1,R=null,H=null,j=null,N=null,Q=null,et=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ht=0,Z=t.getParameter(t.VERSION);if(Z.indexOf("WebGL")!==-1)ht=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=ht>=1;else if(Z.indexOf("OpenGL ES")!==-1)ht=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=ht>=2;let X=null,nt={},gt=t.getParameter(t.SCISSOR_BOX),q=t.getParameter(t.VIEWPORT),lt=new je().fromArray(gt),Dt=new je().fromArray(q);function Bt(D,K,Y,ot){let ct=new Uint8Array(4),mt=t.createTexture();t.bindTexture(D,mt),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ut=0;Ut<Y;Ut++)if(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)t.texImage3D(K,0,t.RGBA,1,1,ot,0,t.RGBA,t.UNSIGNED_BYTE,ct);else t.texImage2D(K+Ut,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ct);return mt}let Ot={};Ot[t.TEXTURE_2D]=Bt(t.TEXTURE_2D,t.TEXTURE_2D,1),Ot[t.TEXTURE_CUBE_MAP]=Bt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[t.TEXTURE_2D_ARRAY]=Bt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ot[t.TEXTURE_3D]=Bt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),St(t.DEPTH_TEST),r.setFunc(zg),Cn(!1),Ze(Pg),St(t.CULL_FACE),Ke(Qr);function St(D){if(f[D]!==!0)t.enable(D),f[D]=!0}function ve(D){if(f[D]!==!1)t.disable(D),f[D]=!1}function te(D,K){if(u[D]!==K){if(t.bindFramebuffer(D,K),u[D]=K,D===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=K;if(D===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=K;return!0}return!1}function Zt(D,K){let Y=y,ot=!1;if(D){if(Y=p.get(K),Y===void 0)Y=[],p.set(K,Y);let ct=D.textures;if(Y.length!==ct.length||Y[0]!==t.COLOR_ATTACHMENT0){for(let mt=0,Ut=ct.length;mt<Ut;mt++)Y[mt]=t.COLOR_ATTACHMENT0+mt;Y.length=ct.length,ot=!0}}else if(Y[0]!==t.BACK)Y[0]=t.BACK,ot=!0;if(ot)t.drawBuffers(Y)}function Le(D){if(b!==D)return t.useProgram(D),b=D,!0;return!1}let Ft={[Dl]:t.FUNC_ADD,[X1]:t.FUNC_SUBTRACT,[q1]:t.FUNC_REVERSE_SUBTRACT};Ft[Y1]=t.MIN,Ft[Z1]=t.MAX;let Ye={[Q1]:t.ZERO,[K1]:t.ONE,[J1]:t.SRC_COLOR,[$1]:t.SRC_ALPHA,[aE]:t.SRC_ALPHA_SATURATE,[iE]:t.DST_COLOR,[eE]:t.DST_ALPHA,[j1]:t.ONE_MINUS_SRC_COLOR,[tE]:t.ONE_MINUS_SRC_ALPHA,[sE]:t.ONE_MINUS_DST_COLOR,[nE]:t.ONE_MINUS_DST_ALPHA,[rE]:t.CONSTANT_COLOR,[oE]:t.ONE_MINUS_CONSTANT_COLOR,[lE]:t.CONSTANT_ALPHA,[cE]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(D,K,Y,ot,ct,mt,Ut,Rt,_t,It){if(D===Qr){if(g===!0)ve(t.BLEND),g=!1;return}if(g===!1)St(t.BLEND),g=!0;if(D!==W1){if(D!==h||It!==O){if(m!==Dl||T!==Dl)t.blendEquation(t.FUNC_ADD),m=Dl,T=Dl;if(It)switch(D){case Su:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case $a:t.blendFunc(t.ONE,t.ONE);break;case Fg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:qt("WebGLState: Invalid blending: ",D);break}else switch(D){case Su:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case $a:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Fg:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bg:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",D);break}_=null,x=null,A=null,v=null,M.set(0,0,0),C=0,h=D,O=It}return}if(ct=ct||K,mt=mt||Y,Ut=Ut||ot,K!==m||ct!==T)t.blendEquationSeparate(Ft[K],Ft[ct]),m=K,T=ct;if(Y!==_||ot!==x||mt!==A||Ut!==v)t.blendFuncSeparate(Ye[Y],Ye[ot],Ye[mt],Ye[Ut]),_=Y,x=ot,A=mt,v=Ut;if(Rt.equals(M)===!1||_t!==C)t.blendColor(Rt.r,Rt.g,Rt.b,_t),M.copy(Rt),C=_t;h=D,O=!1}function Rn(D,K){D.side===ji?ve(t.CULL_FACE):St(t.CULL_FACE);let Y=D.side===Kn;if(K)Y=!Y;Cn(Y),D.blending===Su&&D.transparent===!1?Ke(Qr):Ke(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let ot=D.stencilWrite;if(o.setTest(ot),ot)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);In(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(t.SAMPLE_ALPHA_TO_COVERAGE):ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function Cn(D){if(R!==D){if(D)t.frontFace(t.CW);else t.frontFace(t.CCW);R=D}}function Ze(D){if(D!==G1){if(St(t.CULL_FACE),D!==H)if(D===Pg)t.cullFace(t.BACK);else if(D===k1)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ve(t.CULL_FACE);H=D}function Mn(D){if(D!==j){if(z)t.lineWidth(D);j=D}}function In(D,K,Y){if(D){if(St(t.POLYGON_OFFSET_FILL),N!==K||Q!==Y){if(N=K,Q=Y,r.getReversed())K=-K,Y=-Y;t.polygonOffset(K,Y)}}else ve(t.POLYGON_OFFSET_FILL)}function Nn(D){if(D)St(t.SCISSOR_TEST);else ve(t.SCISSOR_TEST)}function Pn(D){if(D===void 0)D=t.TEXTURE0+et-1;if(X!==D)t.activeTexture(D),X=D}function U(D,K,Y){if(Y===void 0)if(X===null)Y=t.TEXTURE0+et-1;else Y=X;let ot=nt[Y];if(ot===void 0)ot={type:void 0,texture:void 0},nt[Y]=ot;if(ot.type!==D||ot.texture!==K){if(X!==Y)t.activeTexture(Y),X=Y;t.bindTexture(D,K||Ot[D]),ot.type=D,ot.texture=K}}function ri(){let D=nt[X];if(D!==void 0&&D.type!==void 0)t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function xe(){try{t.compressedTexImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function ln(){try{t.compressedTexImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function vt(){try{t.texSubImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function Se(){try{t.texSubImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function Ht(){try{t.compressedTexSubImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function Yt(){try{t.compressedTexSubImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function dn(){try{t.texStorage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function w(){try{t.texStorage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function S(){try{t.texImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function I(){try{t.texImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function at(D){if(d[D]!==void 0)return d[D];else return t.getParameter(D)}function it(D,K){if(d[D]!==K)t.pixelStorei(D,K),d[D]=K}function rt(D){if(lt.equals(D)===!1)t.scissor(D.x,D.y,D.z,D.w),lt.copy(D)}function ft(D){if(Dt.equals(D)===!1)t.viewport(D.x,D.y,D.z,D.w),Dt.copy(D)}function W(D,K){let Y=c.get(K);if(Y===void 0)Y=new WeakMap,c.set(K,Y);let ot=Y.get(D);if(ot===void 0)ot=t.getUniformBlockIndex(K,D.name),t.uniformBlockBinding(K,ot,ot),Y.set(D,ot)}function tt(D,K,Y){let ct=c.get(K).get(D);if(l[ct]!==Y)t.bindBufferBase(t.UNIFORM_BUFFER,ct,Y),l[ct]=Y}function ut(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},X=null,nt={},u={},l={},p=new WeakMap,y=[],b=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new Jt(0,0,0),C=0,O=!1,R=null,H=null,j=null,N=null,Q=null,lt.set(0,0,t.canvas.width,t.canvas.height),Dt.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:St,disable:ve,bindFramebuffer:te,drawBuffers:Zt,useProgram:Le,setBlending:Ke,setMaterial:Rn,setFlipSided:Cn,setCullFace:Ze,setLineWidth:Mn,setPolygonOffset:In,setScissorTest:Nn,activeTexture:Pn,bindTexture:U,unbindTexture:ri,compressedTexImage2D:xe,compressedTexImage3D:ln,texImage2D:S,texImage3D:I,pixelStorei:it,getParameter:at,updateUBOMapping:W,uniformBlockBinding:tt,texStorage2D:dn,texStorage3D:w,texSubImage2D:vt,texSubImage3D:Se,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Yt,scissor:rt,viewport:ft,reset:ut}}function mU(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,f=new WeakMap,d=new Set,u,p=new WeakMap,y=new Set,b=new FinalizationRegistry((w)=>y.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function h(w,S){return g?new OffscreenCanvas(w,S):vu("canvas")}function m(w,S,I){let at=1,it=dn(w);if(it.width>I||it.height>I)at=I/Math.max(it.width,it.height);if(at<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let rt=Math.floor(at*it.width),ft=Math.floor(at*it.height);if(u===void 0)u=h(rt,ft);let W=S?h(rt,ft):u;return W.width=rt,W.height=ft,W.getContext("2d").drawImage(w,0,0,rt,ft),Gt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+rt+"x"+ft+")."),W}else{if("data"in w)Gt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+").");return w}return w}function _(w){return w.generateMipmaps}function x(w){t.generateMipmap(w)}function T(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(w,S,I,at,it,rt=!1){if(w!==null){if(t[w]!==void 0)return t[w];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ft;if(at){if(ft=e.get("EXT_texture_norm16"),!ft)Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W=S;if(S===t.RED){if(I===t.FLOAT)W=t.R32F;if(I===t.HALF_FLOAT)W=t.R16F;if(I===t.UNSIGNED_BYTE)W=t.R8;if(I===t.UNSIGNED_SHORT&&ft)W=ft.R16_EXT;if(I===t.SHORT&&ft)W=ft.R16_SNORM_EXT}if(S===t.RED_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.R8UI;if(I===t.UNSIGNED_SHORT)W=t.R16UI;if(I===t.UNSIGNED_INT)W=t.R32UI;if(I===t.BYTE)W=t.R8I;if(I===t.SHORT)W=t.R16I;if(I===t.INT)W=t.R32I}if(S===t.RG){if(I===t.FLOAT)W=t.RG32F;if(I===t.HALF_FLOAT)W=t.RG16F;if(I===t.UNSIGNED_BYTE)W=t.RG8;if(I===t.UNSIGNED_SHORT&&ft)W=ft.RG16_EXT;if(I===t.SHORT&&ft)W=ft.RG16_SNORM_EXT}if(S===t.RG_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.RG8UI;if(I===t.UNSIGNED_SHORT)W=t.RG16UI;if(I===t.UNSIGNED_INT)W=t.RG32UI;if(I===t.BYTE)W=t.RG8I;if(I===t.SHORT)W=t.RG16I;if(I===t.INT)W=t.RG32I}if(S===t.RGB_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.RGB8UI;if(I===t.UNSIGNED_SHORT)W=t.RGB16UI;if(I===t.UNSIGNED_INT)W=t.RGB32UI;if(I===t.BYTE)W=t.RGB8I;if(I===t.SHORT)W=t.RGB16I;if(I===t.INT)W=t.RGB32I}if(S===t.RGBA_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.RGBA8UI;if(I===t.UNSIGNED_SHORT)W=t.RGBA16UI;if(I===t.UNSIGNED_INT)W=t.RGBA32UI;if(I===t.BYTE)W=t.RGBA8I;if(I===t.SHORT)W=t.RGBA16I;if(I===t.INT)W=t.RGBA32I}if(S===t.RGB){if(I===t.UNSIGNED_SHORT&&ft)W=ft.RGB16_EXT;if(I===t.SHORT&&ft)W=ft.RGB16_SNORM_EXT;if(I===t.UNSIGNED_INT_5_9_9_9_REV)W=t.RGB9_E5;if(I===t.UNSIGNED_INT_10F_11F_11F_REV)W=t.R11F_G11F_B10F}if(S===t.RGBA){let tt=rt?Nv:ce.getTransfer(it);if(I===t.FLOAT)W=t.RGBA32F;if(I===t.HALF_FLOAT)W=t.RGBA16F;if(I===t.UNSIGNED_BYTE)W=tt===Be?t.SRGB8_ALPHA8:t.RGBA8;if(I===t.UNSIGNED_SHORT&&ft)W=ft.RGBA16_EXT;if(I===t.SHORT&&ft)W=ft.RGBA16_SNORM_EXT;if(I===t.UNSIGNED_SHORT_4_4_4_4)W=t.RGBA4;if(I===t.UNSIGNED_SHORT_5_5_5_1)W=t.RGB5_A1}if(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)e.get("EXT_color_buffer_float");return W}function v(w,S){let I;if(w){if(S===null||S===nr||S===Kr)I=t.DEPTH24_STENCIL8;else if(S===fa)I=t.DEPTH32F_STENCIL8;else if(S===Tu)I=t.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===nr||S===Kr)I=t.DEPTH_COMPONENT24;else if(S===fa)I=t.DEPTH_COMPONENT32F;else if(S===Tu)I=t.DEPTH_COMPONENT16;return I}function M(w,S){if(_(w)===!0||w.isFramebufferTexture&&w.minFilter!==tr&&w.minFilter!==$i)return Math.log2(Math.max(S.width,S.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return S.mipmaps.length;else return 1}function C(w){let S=new WeakRef(w);i.get(w).__ref=S,y.add(S),b.register(w,S,S)}function O(w){let S=i.get(w).__ref;if(S===void 0)return;y.delete(S),b.unregister(S)}function R(w){j(w.target)}function H(w){N(w.target)}function j(w){if(w.removeEventListener("dispose",R),O(w),et(w),w.isVideoTexture)f.delete(w);if(w.isHTMLTexture)d.delete(w)}function N(w){w.removeEventListener("dispose",H),O(w),ht(w)}function Q(){for(let w of y){let S=w.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)N(S);else j(S)}y.clear(),d.clear()}function et(w){let S=i.get(w);if(S.__webglInit===void 0)return;let I=w.source,at=p.get(I);if(at){let it=at[S.__cacheKey];if(it.usedTimes--,it.usedTimes===0)z(w);if(Object.keys(at).length===0)p.delete(I)}i.remove(w)}function z(w){let S=i.get(w);t.deleteTexture(S.__webglTexture);let I=w.source,at=p.get(I);delete at[S.__cacheKey],r.memory.textures--}function ht(w){let S=i.get(w);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let I=w.depthTexture;if(I&&I.renderTarget===w)j(I);if(w.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let rt=0;rt<S.__webglFramebuffer[it].length;rt++)t.deleteFramebuffer(S.__webglFramebuffer[it][rt]);else t.deleteFramebuffer(S.__webglFramebuffer[it]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)t.deleteFramebuffer(S.__webglFramebuffer[it]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let it=0;it<S.__webglColorRenderbuffer.length;it++)if(S.__webglColorRenderbuffer[it])t.deleteRenderbuffer(S.__webglColorRenderbuffer[it])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=w.textures;for(let it=0,rt=at.length;it<rt;it++){let ft=i.get(at[it]);if(ft.__webglTexture)t.deleteTexture(ft.__webglTexture),r.memory.textures--;i.remove(at[it])}i.remove(w)}let Z=0;function X(){Z=0}function nt(){return Z}function gt(w){Z=w}function q(){let w=Z;if(w>=s.maxTextures)Gt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,w}function lt(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function Dt(w,S){let I=i.get(w);if(w.isVideoTexture)Ht(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&I.__version!==w.version){let at=w.image;if(at===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Rn(I,w,S);return}}else if(w.isExternalTexture)I.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,I.__webglTexture,t.TEXTURE0+S)}function Bt(w,S){let I=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){Rn(I,w,S);return}else if(w.isExternalTexture)I.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,I.__webglTexture,t.TEXTURE0+S)}function Ot(w,S){let I=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){Rn(I,w,S);return}n.bindTexture(t.TEXTURE_3D,I.__webglTexture,t.TEXTURE0+S)}function St(w,S){let I=i.get(w);if(w.version>0&&I.__version!==w.version){Cn(I,w,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+S)}let ve={[xE]:t.REPEAT,[_d]:t.CLAMP_TO_EDGE,[SE]:t.MIRRORED_REPEAT},te={[tr]:t.NEAREST,[bE]:t.NEAREST_MIPMAP_NEAREST,[Eu]:t.NEAREST_MIPMAP_LINEAR,[$i]:t.LINEAR,[xd]:t.LINEAR_MIPMAP_NEAREST,[er]:t.LINEAR_MIPMAP_LINEAR},Zt={[LE]:t.NEVER,[Uv]:t.ALWAYS,[UE]:t.LESS,[Dv]:t.LEQUAL,[OE]:t.EQUAL,[Lv]:t.GEQUAL,[IE]:t.GREATER,[PE]:t.NOTEQUAL};function Le(w,S){if(S.type===fa&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===$i||S.magFilter===xd||S.magFilter===Eu||S.magFilter===er||S.minFilter===$i||S.minFilter===xd||S.minFilter===Eu||S.minFilter===er))Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(w,t.TEXTURE_WRAP_S,ve[S.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,ve[S.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,ve[S.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,te[S.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===tr)return;if(S.minFilter!==Eu&&S.minFilter!==er)return;if(S.type===fa&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ft(w,S){let I=!1;if(w.__webglInit===void 0)w.__webglInit=!0,S.addEventListener("dispose",R),C(S);let at=S.source,it=p.get(at);if(it===void 0)it={},p.set(at,it);let rt=lt(S);if(rt!==w.__cacheKey){if(it[rt]===void 0)it[rt]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,I=!0;it[rt].usedTimes++;let ft=it[w.__cacheKey];if(ft!==void 0){if(it[w.__cacheKey].usedTimes--,ft.usedTimes===0)z(S)}w.__cacheKey=rt,w.__webglTexture=it[rt].texture}return I}function Ye(w,S,I){return Math.floor(Math.floor(w/I)/S)}function Ke(w,S,I,at){let rt=w.updateRanges;if(rt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,I,at,S.data);else{rt.sort((D,K)=>D.start-K.start);let ft=0;for(let D=1;D<rt.length;D++){let K=rt[ft],Y=rt[D],ot=K.start+K.count,ct=Ye(Y.start,S.width,4),mt=Ye(K.start,S.width,4);if(Y.start<=ot+1&&ct===mt&&Ye(Y.start+Y.count-1,S.width,4)===ct)K.count=Math.max(K.count,Y.start+Y.count-K.start);else++ft,rt[ft]=Y}rt.length=ft+1;let W=n.getParameter(t.UNPACK_ROW_LENGTH),tt=n.getParameter(t.UNPACK_SKIP_PIXELS),ut=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let D=0,K=rt.length;D<K;D++){let Y=rt[D],ot=Math.floor(Y.start/4),ct=Math.ceil(Y.count/4),mt=ot%S.width,Ut=Math.floor(ot/S.width),Rt=ct,_t=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ut),n.texSubImage2D(t.TEXTURE_2D,0,mt,Ut,Rt,1,I,at,S.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,W),n.pixelStorei(t.UNPACK_SKIP_PIXELS,tt),n.pixelStorei(t.UNPACK_SKIP_ROWS,ut)}}function Rn(w,S,I){let at=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)at=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)at=t.TEXTURE_3D;let it=Ft(w,S),rt=S.source;n.bindTexture(at,w.__webglTexture,t.TEXTURE0+I);let ft=i.get(rt);if(rt.version!==ft.__version||it===!0){if(n.activeTexture(t.TEXTURE0+I),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let _t=ce.getPrimaries(ce.workingColorSpace),It=S.colorSpace===jr?null:ce.getPrimaries(S.colorSpace),Wt=S.colorSpace===jr||_t===It?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=m(S.image,!1,s.maxTextureSize);tt=Yt(S,tt);let ut=a.convert(S.format,S.colorSpace),D=a.convert(S.type),K=A(S.internalFormat,ut,D,S.normalized,S.colorSpace,S.isVideoTexture);Le(at,S);let Y,ot=S.mipmaps,ct=S.isVideoTexture!==!0,mt=ft.__version===void 0||it===!0,Ut=rt.dataReady,Rt=M(S,tt);if(S.isDepthTexture){if(K=v(S.format===ir,S.type),mt)if(ct)n.texStorage2D(t.TEXTURE_2D,1,K,tt.width,tt.height);else n.texImage2D(t.TEXTURE_2D,0,K,tt.width,tt.height,0,ut,D,null)}else if(S.isDataTexture)if(ot.length>0){if(ct&&mt)n.texStorage2D(t.TEXTURE_2D,Rt,K,ot[0].width,ot[0].height);for(let _t=0,It=ot.length;_t<It;_t++)if(Y=ot[_t],ct){if(Ut)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,Y.width,Y.height,ut,D,Y.data)}else n.texImage2D(t.TEXTURE_2D,_t,K,Y.width,Y.height,0,ut,D,Y.data);S.generateMipmaps=!1}else if(ct){if(mt)n.texStorage2D(t.TEXTURE_2D,Rt,K,tt.width,tt.height);if(Ut)Ke(S,tt,ut,D)}else n.texImage2D(t.TEXTURE_2D,0,K,tt.width,tt.height,0,ut,D,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(ct&&mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Rt,K,ot[0].width,ot[0].height,tt.depth);for(let _t=0,It=ot.length;_t<It;_t++)if(Y=ot[_t],S.format!==da)if(ut!==null)if(ct){if(Ut)if(S.layerUpdates.size>0){let Wt=cy(Y.width,Y.height,S.format,S.type);for(let yt of S.layerUpdates){let me=Y.data.subarray(yt*Wt/Y.data.BYTES_PER_ELEMENT,(yt+1)*Wt/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,yt,Y.width,Y.height,1,ut,me)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,Y.width,Y.height,tt.depth,ut,Y.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_t,K,Y.width,Y.height,tt.depth,0,Y.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ct){if(Ut)n.texSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,Y.width,Y.height,tt.depth,ut,D,Y.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,_t,K,Y.width,Y.height,tt.depth,0,ut,D,Y.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(ct&&mt)n.texStorage2D(t.TEXTURE_2D,Rt,K,ot[0].width,ot[0].height);for(let _t=0,It=ot.length;_t<It;_t++)if(Y=ot[_t],S.format!==da)if(ut!==null)if(ct){if(Ut)n.compressedTexSubImage2D(t.TEXTURE_2D,_t,0,0,Y.width,Y.height,ut,Y.data)}else n.compressedTexImage2D(t.TEXTURE_2D,_t,K,Y.width,Y.height,0,Y.data);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ct){if(Ut)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,Y.width,Y.height,ut,D,Y.data)}else n.texImage2D(t.TEXTURE_2D,_t,K,Y.width,Y.height,0,ut,D,Y.data)}else if(S.isDataArrayTexture)if(ct){if(mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Rt,K,tt.width,tt.height,tt.depth);if(Ut)if(S.layerUpdates.size>0){let _t=cy(tt.width,tt.height,S.format,S.type);for(let It of S.layerUpdates){let Wt=tt.data.subarray(It*_t/tt.data.BYTES_PER_ELEMENT,(It+1)*_t/tt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,It,tt.width,tt.height,1,ut,D,Wt)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,D,tt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,K,tt.width,tt.height,tt.depth,0,ut,D,tt.data);else if(S.isData3DTexture)if(ct){if(mt)n.texStorage3D(t.TEXTURE_3D,Rt,K,tt.width,tt.height,tt.depth);if(Ut)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,D,tt.data)}else n.texImage3D(t.TEXTURE_3D,0,K,tt.width,tt.height,tt.depth,0,ut,D,tt.data);else if(S.isFramebufferTexture){if(mt)if(ct)n.texStorage2D(t.TEXTURE_2D,Rt,K,tt.width,tt.height);else{let _t=tt.width,It=tt.height;for(let Wt=0;Wt<Rt;Wt++)n.texImage2D(t.TEXTURE_2D,Wt,K,_t,It,0,ut,D,null),_t>>=1,It>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in t){let _t=t.canvas;if(!_t.hasAttribute("layoutsubtree"))_t.setAttribute("layoutsubtree","true");if(tt.parentNode!==_t){_t.appendChild(tt),d.add(S),_t.onpaint=(It)=>{let Wt=It.changedElements;for(let yt of d)if(Wt.includes(yt.image))yt.needsUpdate=!0},_t.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,tt);else{let{RGBA:Wt,RGBA:yt,UNSIGNED_BYTE:me}=t;t.texElementImage2D(t.TEXTURE_2D,0,Wt,yt,me,tt)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ct&&mt){let _t=dn(ot[0]);n.texStorage2D(t.TEXTURE_2D,Rt,K,_t.width,_t.height)}for(let _t=0,It=ot.length;_t<It;_t++)if(Y=ot[_t],ct){if(Ut)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,ut,D,Y)}else n.texImage2D(t.TEXTURE_2D,_t,K,ut,D,Y);S.generateMipmaps=!1}else if(ct){if(mt){let _t=dn(tt);n.texStorage2D(t.TEXTURE_2D,Rt,K,_t.width,_t.height)}if(Ut)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ut,D,tt)}else n.texImage2D(t.TEXTURE_2D,0,K,ut,D,tt);if(_(S)&&S.mipmapsAutoUpdate===!0)x(at);if(ft.__version=rt.version,S.onUpdate)S.onUpdate(S)}w.__version=S.version}function Cn(w,S,I){if(S.image.length!==6)return;let at=Ft(w,S),it=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+I);let rt=i.get(it);if(it.version!==rt.__version||at===!0){n.activeTexture(t.TEXTURE0+I);let ft=ce.getPrimaries(ce.workingColorSpace),W=S.colorSpace===jr?null:ce.getPrimaries(S.colorSpace),tt=S.colorSpace===jr||ft===W?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ut=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,K=[];for(let yt=0;yt<6;yt++){if(!ut&&!D)K[yt]=m(S.image[yt],!0,s.maxCubemapSize);else K[yt]=D?S.image[yt].image:S.image[yt];K[yt]=Yt(S,K[yt])}let Y=K[0],ot=a.convert(S.format,S.colorSpace),ct=a.convert(S.type),mt=A(S.internalFormat,ot,ct,S.normalized,S.colorSpace),Ut=S.isVideoTexture!==!0,Rt=rt.__version===void 0||at===!0,_t=it.dataReady,It=M(S,Y);Le(t.TEXTURE_CUBE_MAP,S);let Wt;if(S.isDepthTexture){if(mt=v(S.format===ir,S.type),Rt)if(Ut)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let yt=0;yt<6;yt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,Y.width,Y.height,0,ot,ct,null)}else if(ut){if(Ut&&Rt)n.texStorage2D(t.TEXTURE_CUBE_MAP,It,mt,Y.width,Y.height);for(let yt=0;yt<6;yt++){Wt=K[yt].mipmaps;for(let me=0;me<Wt.length;me++){let pn=Wt[me];if(S.format!==da)if(ot!==null)if(Ut){if(_t)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,0,0,pn.width,pn.height,ot,pn.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,mt,pn.width,pn.height,0,pn.data);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ut){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,0,0,pn.width,pn.height,ot,ct,pn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,mt,pn.width,pn.height,0,ot,ct,pn.data)}}}else{if(Wt=S.mipmaps,Ut&&Rt){if(Wt.length>0)It++;let yt=dn(K[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,It,mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(D){if(Ut){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,K[yt].width,K[yt].height,ot,ct,K[yt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,K[yt].width,K[yt].height,0,ot,ct,K[yt].data);for(let me=0;me<Wt.length;me++){let vi=Wt[me].image[yt].image;if(Ut){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,0,0,vi.width,vi.height,ot,ct,vi.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,mt,vi.width,vi.height,0,ot,ct,vi.data)}}else{if(Ut){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ot,ct,K[yt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,ot,ct,K[yt]);for(let me=0;me<Wt.length;me++){let pn=Wt[me];if(Ut){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,0,0,ot,ct,pn.image[yt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,mt,ot,ct,pn.image[yt])}}}if(_(S)&&S.mipmapsAutoUpdate===!0)x(t.TEXTURE_CUBE_MAP);if(rt.__version=it.version,S.onUpdate)S.onUpdate(S)}w.__version=S.version}function Ze(w,S,I,at,it,rt){let ft=a.convert(I.format,I.colorSpace),W=a.convert(I.type),tt=A(I.internalFormat,ft,W,I.normalized,I.colorSpace),ut=i.get(S),D=i.get(I);if(D.__renderTarget=S,!ut.__hasExternalTextures){let K=Math.max(1,S.width>>rt),Y=Math.max(1,S.height>>rt);if(it===t.TEXTURE_3D||it===t.TEXTURE_2D_ARRAY)n.texImage3D(it,rt,tt,K,Y,S.depth,0,ft,W,null);else n.texImage2D(it,rt,tt,K,Y,0,ft,W,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,w),Se(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,at,it,D.__webglTexture,0,vt(S));else if(it===t.TEXTURE_2D||it>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,at,it,D.__webglTexture,rt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Mn(w,S,I){if(t.bindRenderbuffer(t.RENDERBUFFER,w),S.depthBuffer){let at=S.depthTexture,it=at&&at.isDepthTexture?at.type:null,rt=v(S.stencilBuffer,it),ft=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Se(S))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(S),rt,S.width,S.height);else if(I)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(S),rt,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,rt,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,ft,t.RENDERBUFFER,w)}else{let at=S.textures;for(let it=0;it<at.length;it++){let rt=at[it],ft=a.convert(rt.format,rt.colorSpace),W=a.convert(rt.type),tt=A(rt.internalFormat,ft,W,rt.normalized,rt.colorSpace);if(Se(S))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(S),tt,S.width,S.height);else if(I)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(S),tt,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,tt,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function In(w,S,I){let at=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(S.depthTexture);it.__renderTarget=S;let rt=at?S.depthTexture.image[0]:S.depthTexture.image;if(!it.__webglTexture||rt.width!==S.width||rt.height!==S.height)rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0;if(at)St(S.depthTexture,0);else Dt(S.depthTexture,0);let ft=it.__webglTexture,W=vt(S),tt=at?t.TEXTURE_CUBE_MAP_POSITIVE_X+I:t.TEXTURE_2D,ut=S.depthTexture.format===ir?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ul)if(Se(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ut,tt,ft,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,ut,tt,ft,0);else if(S.depthTexture.format===ir)if(Se(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ut,tt,ft,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,ut,tt,ft,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(w){let S=i.get(w),I=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let at=w.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(at){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=at}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(I)for(let at=0;at<6;at++)In(S.__webglFramebuffer[at],w,at);else if(w.texture.mipmaps.length>0)In(S.__webglFramebuffer[0],w,0);else In(S.__webglFramebuffer,w,0);else if(I){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=t.createRenderbuffer(),Mn(S.__webglDepthbuffer[at],w,!1);else{let it=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[at];t.bindRenderbuffer(t.RENDERBUFFER,rt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,rt)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Mn(S.__webglDepthbuffer,w,!1);else{let it=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,rt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,rt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pn(w,S,I){let at=i.get(w);if(S!==void 0)Ze(at.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(I!==void 0)Nn(w)}function U(w){let S=w.texture,I=i.get(w),at=i.get(S);w.addEventListener("dispose",H),C(w);let it=w.textures,rt=w.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(!ft){if(at.__webglTexture===void 0)at.__webglTexture=t.createTexture();at.__version=S.version,r.memory.textures++}if(rt){I.__webglFramebuffer=[];for(let W=0;W<6;W++)if(S.mipmaps.length>0){I.__webglFramebuffer[W]=[];for(let tt=0;tt<S.mipmaps.length;tt++)I.__webglFramebuffer[W][tt]=t.createFramebuffer()}else I.__webglFramebuffer[W]=t.createFramebuffer()}else{if(S.mipmaps.length>0){I.__webglFramebuffer=[];for(let W=0;W<S.mipmaps.length;W++)I.__webglFramebuffer[W]=t.createFramebuffer()}else I.__webglFramebuffer=t.createFramebuffer();if(ft)for(let W=0,tt=it.length;W<tt;W++){let ut=i.get(it[W]);if(ut.__webglTexture===void 0)ut.__webglTexture=t.createTexture(),r.memory.textures++}if(w.samples>0&&Se(w)===!1){I.__webglMultisampledFramebuffer=t.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let W=0;W<it.length;W++){let tt=it[W];I.__webglColorRenderbuffer[W]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,I.__webglColorRenderbuffer[W]);let ut=a.convert(tt.format,tt.colorSpace),D=a.convert(tt.type),K=A(tt.internalFormat,ut,D,tt.normalized,tt.colorSpace,w.isXRRenderTarget===!0),Y=vt(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Y,K,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.RENDERBUFFER,I.__webglColorRenderbuffer[W])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)I.__webglDepthRenderbuffer=t.createRenderbuffer(),Mn(I.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(rt){n.bindTexture(t.TEXTURE_CUBE_MAP,at.__webglTexture),Le(t.TEXTURE_CUBE_MAP,S);for(let W=0;W<6;W++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Ze(I.__webglFramebuffer[W][tt],w,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,tt);else Ze(I.__webglFramebuffer[W],w,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);if(_(S))x(t.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(ft){for(let W=0,tt=it.length;W<tt;W++){let ut=it[W],D=i.get(ut),K=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)K=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(K,D.__webglTexture),Le(K,ut),Ze(I.__webglFramebuffer,w,ut,t.COLOR_ATTACHMENT0+W,K,0),_(ut))x(K)}n.unbindTexture()}else{let W=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)W=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(W,at.__webglTexture),Le(W,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Ze(I.__webglFramebuffer[tt],w,S,t.COLOR_ATTACHMENT0,W,tt);else Ze(I.__webglFramebuffer,w,S,t.COLOR_ATTACHMENT0,W,0);if(_(S))x(W);else if(S.mipmaps.length>0)t.texParameteri(W,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)Nn(w)}function ri(w){let S=w.textures;for(let I=0,at=S.length;I<at;I++){let it=S[I];if(_(it)&&it.mipmapsAutoUpdate===!0){let rt=T(w),ft=i.get(it).__webglTexture;n.bindTexture(rt,ft),x(rt),n.unbindTexture()}}}let xe=[];function ln(w){if(w.samples>0){if(Se(w)===!1){let{textures:S,width:I,height:at}=w,it=t.COLOR_BUFFER_BIT,rt=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ft=i.get(w),W=S.length>1;if(W)for(let ut=0;ut<S.length;ut++)n.bindFramebuffer(t.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ft.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(w.resolveDepthBuffer){if(w.depthBuffer)it|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)it|=t.STENCIL_BUFFER_BIT}if(W){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let D=i.get(S[ut]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}if(t.blitFramebuffer(0,0,I,at,0,0,I,at,it,t.NEAREST),l===!0){if(xe.length=0,xe.push(t.COLOR_ATTACHMENT0+ut),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)xe.push(rt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,xe)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),W)for(let ut=0;ut<S.length;ut++){n.bindFramebuffer(t.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let D=i.get(S[ut]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ft.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let S=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function vt(w){return Math.min(s.maxSamples,w.samples)}function Se(w){let S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(w){let S=r.render.frame;if(f.get(w)!==S)f.set(w,S),w.update()}function Yt(w,S){let{colorSpace:I,format:at,type:it}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return S;if(I!==Cv&&I!==jr)if(ce.getTransfer(I)===Be){if(at!==da||it!==ds)Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else qt("WebGLTextures: Unsupported texture color space:",I);return S}function dn(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=q,this.resetTextureUnits=X,this.getTextureUnits=nt,this.setTextureUnits=gt,this.setTexture2D=Dt,this.setTexture2DArray=Bt,this.setTexture3D=Ot,this.setTextureCube=St,this.rebindTextures=Pn,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ri,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=Se,this.dispose=Q}function gU(t,e){function n(i,s=jr){let a,r=ce.getTransfer(s);if(i===ds)return t.UNSIGNED_BYTE;if(i===Yg)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Zg)return t.UNSIGNED_SHORT_5_5_5_1;if(i===TE)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===wE)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===ME)return t.BYTE;if(i===EE)return t.SHORT;if(i===Tu)return t.UNSIGNED_SHORT;if(i===qg)return t.INT;if(i===nr)return t.UNSIGNED_INT;if(i===fa)return t.FLOAT;if(i===Ls)return t.HALF_FLOAT;if(i===AE)return t.ALPHA;if(i===RE)return t.RGB;if(i===da)return t.RGBA;if(i===Ul)return t.DEPTH_COMPONENT;if(i===ir)return t.DEPTH_STENCIL;if(i===CE)return t.RED;if(i===Qg)return t.RED_INTEGER;if(i===Jr)return t.RG;if(i===Kg)return t.RG_INTEGER;if(i===Jg)return t.RGBA_INTEGER;if(i===Sd||i===bd||i===Md||i===Ed)if(r===Be)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Sd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Md)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ed)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Sd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bd)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Md)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ed)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jg||i===$g||i===tv||i===ev)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===jg)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$g)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tv)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ev)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nv||i===iv||i===sv||i===av||i===rv||i===Td||i===ov)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===nv||i===iv)return r===Be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===av)return a.COMPRESSED_R11_EAC;if(i===rv)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Td)return a.COMPRESSED_RG11_EAC;if(i===ov)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lv||i===cv||i===uv||i===hv||i===fv||i===dv||i===pv||i===mv||i===gv||i===vv||i===yv||i===_v||i===xv||i===Sv)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===lv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_v)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bv||i===Mv||i===Ev)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===bv)return r===Be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ev)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tv||i===wv||i===wd||i===Av)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Tv)return a.COMPRESSED_RED_RGTC1_EXT;if(i===wv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Av)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Kr)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var vU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yU=`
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

}`;class LT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hd(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new ms({vertexShader:vU,fragmentShader:yU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new eo(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class UT extends pa{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,c=null,f=null,d=null,u=null,p=null,y=typeof XRWebGLBinding<"u",b=new LT,g={},h=e.getContextAttributes(),m=null,_=null,x=[],T=[],A=new Kt,v=null,M=null,C=new si;C.viewport=new je;let O=new si;O.viewport=new je;let R=[C,O],H=new ry,j=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let lt=x[q];if(lt===void 0)lt=new Au,x[q]=lt;return lt.getTargetRaySpace()},this.getControllerGrip=function(q){let lt=x[q];if(lt===void 0)lt=new Au,x[q]=lt;return lt.getGripSpace()},this.getHand=function(q){let lt=x[q];if(lt===void 0)lt=new Au,x[q]=lt;return lt.getHandSpace()};function Q(q){let lt=T.indexOf(q.inputSource);if(lt===-1)return;let Dt=x[lt];if(Dt!==void 0)Dt.update(q.inputSource,q.frame,l||a),Dt.dispatchEvent({type:q.type,data:q.inputSource})}function et(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",et),i.removeEventListener("inputsourceschange",z);for(let q=0;q<x.length;q++){let lt=T[q];if(lt===null)continue;T[q]=null,x[q].disconnect(lt)}j=null,N=null,b.reset();for(let q in g)delete g[q];if(t.setRenderTarget(m),u=null,d=null,f=null,i=null,_=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),M!==null){let q=M.camera;q.fov=M.fov,q.zoom=M.zoom,q.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){if(s=q,n.isPresenting===!0)Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){if(r=q,n.isPresenting===!0)Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(f===null&&y)f=new XRWebGLBinding(i,e);return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",et),i.addEventListener("inputsourceschange",z),h.xrCompatible!==!0)await e.makeXRCompatible();if(v=t.getPixelRatio(),t.getSize(A),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Dt={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Dt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ts(u.framebufferWidth,u.framebufferHeight,{format:da,type:ds,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt=null,Bt=null,Ot=null;if(h.depth)Ot=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=h.stencil?ir:Ul,Bt=h.stencil?Kr:nr;let St={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(St),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ts(d.textureWidth,d.textureHeight,{format:da,type:ds,depthTexture:new rr(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function z(q){for(let lt=0;lt<q.removed.length;lt++){let Dt=q.removed[lt],Bt=T.indexOf(Dt);if(Bt>=0)T[Bt]=null,x[Bt].disconnect(Dt)}for(let lt=0;lt<q.added.length;lt++){let Dt=q.added[lt],Bt=T.indexOf(Dt);if(Bt===-1){for(let St=0;St<x.length;St++)if(St>=T.length){T.push(Dt),Bt=St;break}else if(T[St]===null){T[St]=Dt,Bt=St;break}if(Bt===-1)break}let Ot=x[Bt];if(Ot)Ot.connect(Dt)}}function ht(q,lt){if(lt===null)q.matrixWorld.copy(q.matrix);else q.matrixWorld.multiplyMatrices(lt.matrixWorld,q.matrix);q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let{near:lt,far:Dt}=q;if(b.texture!==null){if(b.depthNear>0)lt=b.depthNear;if(b.depthFar>0)Dt=b.depthFar}if(H.near=O.near=C.near=lt,H.far=O.far=C.far=Dt,j!==H.near||N!==H.far)i.updateRenderState({depthNear:H.near,depthFar:H.far}),j=H.near,N=H.far;H.layers.mask=q.layers.mask|6,C.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let Bt=q.parent,Ot=H.cameras;ht(H,Bt);for(let St=0;St<Ot.length;St++)ht(Ot[St],Bt);if(H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&q.isPerspectiveCamera)M={camera:q,fov:q.fov,zoom:q.zoom};Z(q,H,Bt)};function Z(q,lt,Dt){if(Dt===null)q.matrix.copy(lt.matrixWorld);else q.matrix.copy(Dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(lt.matrixWorld);if(q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(lt.projectionMatrix),q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),q.isPerspectiveCamera)q.fov=Rl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1}this.getCamera=function(){return H},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(q){if(o=q,d!==null)d.fixedFoveation=q;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=q},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(H)},this.getCameraTexture=function(q){return g[q]};let X=null;function nt(q,lt){if(c=lt.getViewerPose(l||a),p=lt,c!==null){let Dt=c.views;if(u!==null)t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_);let Bt=!1;if(Dt.length!==H.cameras.length)H.cameras.length=0,Bt=!0;for(let te=0;te<Dt.length;te++){let Zt=Dt[te],Le=null;if(u!==null)Le=u.getViewport(Zt);else{let Ye=f.getViewSubImage(d,Zt);if(Le=Ye.viewport,te===0)t.setRenderTargetTextures(_,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(_)}let Ft=R[te];if(Ft===void 0)Ft=new si,Ft.layers.enable(te),Ft.viewport=new je,R[te]=Ft;if(Ft.matrix.fromArray(Zt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Zt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Le.x,Le.y,Le.width,Le.height),te===0)H.matrix.copy(Ft.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);if(Bt===!0)H.cameras.push(Ft)}let Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let te=f.getDepthInformation(Dt[0]);if(te&&te.isValid&&te.texture)b.init(te,i.renderState)}if(Ot&&Ot.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let te=0;te<Dt.length;te++){let Zt=Dt[te].camera;if(Zt){let Le=g[Zt];if(!Le)Le=new Hd,g[Zt]=Le;let Ft=f.getCameraImage(Zt);Le.sourceTexture=Ft}}}}for(let Dt=0;Dt<x.length;Dt++){let Bt=T[Dt],Ot=x[Dt];if(Bt!==null&&Ot!==void 0)Ot.update(Bt,lt,l||a)}if(X)X(q,lt);if(lt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:lt});p=null}let gt=new vT;gt.setAnimationLoop(nt),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}}var _U=new we,OT=new Qt;OT.set(-1,0,0,0,1,0,0,0,1);function xU(t,e){function n(g,h){if(g.matrixAutoUpdate===!0)g.updateMatrix();h.value.copy(g.matrix)}function i(g,h){if(h.color.getRGB(g.fogColor.value,qv(t)),h.isFog)g.fogNear.value=h.near,g.fogFar.value=h.far;else if(h.isFogExp2)g.fogDensity.value=h.density}function s(g,h,m,_,x){if(h.isNodeMaterial)h.uniformsNeedUpdate=!1;else if(h.isMeshBasicMaterial)a(g,h);else if(h.isMeshLambertMaterial){if(a(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshToonMaterial)a(g,h),d(g,h);else if(h.isMeshPhongMaterial){if(a(g,h),f(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshStandardMaterial){if(a(g,h),u(g,h),h.isMeshPhysicalMaterial)p(g,h,x)}else if(h.isMeshMatcapMaterial)a(g,h),y(g,h);else if(h.isMeshDepthMaterial)a(g,h);else if(h.isMeshDistanceMaterial)a(g,h),b(g,h);else if(h.isMeshNormalMaterial)a(g,h);else if(h.isLineBasicMaterial){if(r(g,h),h.isLineDashedMaterial)o(g,h)}else if(h.isPointsMaterial)l(g,h,m,_);else if(h.isSpriteMaterial)c(g,h);else if(h.isShadowMaterial)g.color.value.copy(h.color),g.opacity.value=h.opacity;else if(h.isShaderMaterial)h.uniformsNeedUpdate=!1}function a(g,h){if(g.opacity.value=h.opacity,h.color)g.diffuse.value.copy(h.color);if(h.emissive)g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity);if(h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.bumpMap){if(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Kn)g.bumpScale.value*=-1}if(h.normalMap){if(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Kn)g.normalScale.value.negate()}if(h.displacementMap)g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias;if(h.emissiveMap)g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform);if(h.specularMap)g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest;let m=e.get(h),{envMap:_,envMapRotation:x}=m;if(_){if(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(_U.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(OT);g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio}if(h.lightMap)g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform);if(h.aoMap)g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform)}function r(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map)g.map.value=h.map,n(h.map,g.mapTransform)}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,_){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=_*0.5,h.map)g.map.value=h.map,n(h.map,g.uvTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function c(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,0.0001)}function d(g,h){if(h.gradientMap)g.gradientMap.value=h.gradientMap}function u(g,h){if(g.metalness.value=h.metalness,h.metalnessMap)g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=h.roughness,h.roughnessMap)g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform);if(h.envMap)g.envMapIntensity.value=h.envMapIntensity}function p(g,h,m){if(g.ior.value=h.ior,h.diffuseRoughness>0){if(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap)g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(h.sheen>0){if(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap)g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform);if(h.sheenRoughnessMap)g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(h.clearcoat>0){if(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap)g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform);if(h.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(h.clearcoatNormalMap){if(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kn)g.clearcoatNormalScale.value.negate()}}if(h.dispersion>0)g.dispersion.value=h.dispersion;if(h.retroreflectivity>0)g.retroreflectivity.value=h.retroreflectivity;if(h.iridescence>0){if(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap)g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform);if(h.iridescenceThicknessMap)g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(h.transmission>0){if(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap)g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=h.thickness,h.thicknessMap)g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)}if(h.anisotropy>0){if(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap)g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap)g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform);if(h.specularIntensityMap)g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform)}function y(g,h){if(h.matcap)g.matcap.value=h.matcap}function b(g,h){let m=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function SU(t,e,n,i){let s={},a={};function r(m,_){let x=_.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,_){let x=s[m.id];if(x===void 0)y(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g);let T=_.program;i.updateUBOMapping(m,T);let A=e.render.frame;if(a[m.id]!==A)c(m),a[m.id]=A}function l(m){let _=t.createBuffer(),{__size:x,usage:T}=m;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,x,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],{uniforms:x,__cache:T}=m;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,v=x.length;A<v;A++){let M=x[A];if(Array.isArray(M))for(let C=0,O=M.length;C<O;C++)f(M[C],A,C,T);else f(M,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,_,x,T){if(u(m,_,x,T)===!0){let{__offset:A,value:v}=m;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){let O=v[C],R=b(O,!0);d(O,m.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function d(m,_,x){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(m.isMatrix3)_[x]=m.elements[0],_[x+1]=m.elements[1],_[x+2]=m.elements[2],_[x+3]=0,_[x+4]=m.elements[3],_[x+5]=m.elements[4],_[x+6]=m.elements[5],_[x+7]=0,_[x+8]=m.elements[6],_[x+9]=m.elements[7],_[x+10]=m.elements[8],_[x+11]=0;else if(ArrayBuffer.isView(m))_.set(m.subarray(0,_.length-x),x);else m.toArray(_,x)}function u(m,_,x,T){let A=m.value,v=_+"_"+x;if(Array.isArray(A)){if(T[v]===void 0)T[v]=[];let M=T[v],C=!1;for(let O=0;O<A.length;O++)if(p(A[O],M,O)===!0)C=!0;return C}return p(A,T,v)}function p(m,_,x){if(_[x]===void 0){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(ArrayBuffer.isView(m))_[x]=m.slice();else _[x]=m.clone();return!0}else{let T=_[x];if(typeof m==="number"||typeof m==="boolean"){if(T!==m)return _[x]=m,!0}else if(ArrayBuffer.isView(m))return!0;else if(T.equals(m)===!1)return T.copy(m),!0}return!1}function y(m){let _=m.uniforms,x=0,T=16;for(let v=0,M=_.length;v<M;v++){let C=Array.isArray(_[v])?_[v]:[_[v]];for(let O=0,R=C.length;O<R;O++){let H=C[O],j=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(_[v])||Array.isArray(H.value),Q=x;for(let z=0,ht=j.length;z<ht;z++){let Z=j[z],X=b(Z,N),nt=x%T,gt=nt%X.boundary,q=nt+gt;if(x+=gt,q!==0&&T-q<X.storage)x+=T-q;if(z===0)Q=x;x+=X.storage}let et=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new et((x-Q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Q}}let A=x%T;if(A>0)x+=T-A;return m.__size=x,m.__cache={},this}function b(m,_){let x={boundary:0,storage:0};if(typeof m==="number"||typeof m==="boolean")x.boundary=4,x.storage=4;else if(m.isVector2)x.boundary=8,x.storage=8;else if(m.isVector3||m.isColor)x.boundary=16,x.storage=12;else if(m.isVector4)x.boundary=16,x.storage=16;else if(m.isMatrix3)x.boundary=16,x.storage=48;else if(m.isMatrix4)x.boundary=16,x.storage=64;else if(m.isTexture)Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(m))x.boundary=16,x.storage=m.byteLength;else Gt("WebGLRenderer: Unsupported uniform value type.",m);if(_===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function g(m){let _=m.target;_.removeEventListener("dispose",g),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function h(){for(let m in s)t.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var bU=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Os=null;function MU(){if(Os===null)Os=new Ud(bU,16,16,Jr,Ls),Os.name="DFG_LUT",Os.minFilter=$i,Os.magFilter=$i,Os.wrapS=_d,Os.wrapT=_d,Os.generateMipmaps=!1,Os.needsUpdate=!0;return Os}class dy{constructor(t={}){let{canvas:e=FE(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ds}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=u,b=new Set([Jg,Kg,Qg]),g=new Set([ds,nr,Tu,Kr,Yg,Zg]),h=new Uint32Array(4),m=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},x=null,T=null,A=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,R=null,H=null,j=null,N=null;this._outputColorSpace=DE;let Q=0,et=0,z=null,ht=-1,Z=null,X=new je,nt=new je,gt=null,q=new Jt(0),lt=0,{width:Dt,height:Bt}=e,Ot=1,St=null,ve=null,te=new je(0,0,Dt,Bt),Zt=new je(0,0,Dt,Bt),Le=!1,Ft=new Zr,Ye=new Id,Ke=!1,Rn=!1,Cn=new we,Ze=new P,Mn=new je,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Pn(){return z===null?Ot:1}let U=n;function ri(E,L){return e.getContext(E,L)}let xe,ln,vt,Se,Ht,Yt,dn,w,S,I,at,it,rt,ft,W,tt,ut,D,K,Y,ot,ct,mt;try{let E={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${H1}`);if(e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),U===null){if(U=ri("webgl2",E),U===null)if(ri("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(E){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),qt("WebGLRenderer: "+E.message),E}function Ut(){if(xe=new OD(U),xe.init(),ot=new gU(U,xe),ln=new MD(U,xe,t,ot),vt=new pU(U,xe),ln.reversedDepthBuffer&&d)vt.buffers.depth.setReversed(!0);H=U.createFramebuffer(),j=U.createFramebuffer(),N=U.createFramebuffer(),Se=new FD(U),Ht=new tU,Yt=new mU(U,xe,vt,Ht,ln,ot,Se),dn=new UD(C),w=new z2(U),ct=new SD(U,w),S=new ID(U,w,Se,ct),I=new zD(U,S,w,ct,Se),D=new BD(U,ln,Yt),W=new ED(Ht),at=new $L(C,dn,xe,ln,ct,W),it=new xU(C,Ht),rt=new nU,ft=new lU(xe),ut=new xD(C,dn,vt,I,p,o),tt=new dU(C,I,ln),mt=new SU(U,Se,ln,vt),K=new bD(U,xe,Se),Y=new PD(U,xe,Se),Se.programs=at.programs,C.capabilities=ln,C.extensions=xe,C.properties=Ht,C.renderLists=rt,C.shadowMap=tt,C.state=vt,C.info=Se}if(y!==ds)M=new GD(y,e.width,e.height,r,i,s);let Rt=new UT(C,U);this.xr=Rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(E){if(E===void 0)return;Ot=E,this.setSize(Dt,Bt,!1)},this.getSize=function(E){return E.set(Dt,Bt)},this.setSize=function(E,L,V=!0){if(Rt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Dt=E,Bt=L,e.width=Math.floor(E*Ot),e.height=Math.floor(L*Ot),V===!0)e.style.width=E+"px",e.style.height=L+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(Dt*Ot,Bt*Ot).floor()},this.setDrawingBufferSize=function(E,L,V){Dt=E,Bt=L,Ot=V,e.width=Math.floor(E*V),e.height=Math.floor(L*V),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(y===ds){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,L,V,F){if(E.isVector4)te.set(E.x,E.y,E.z,E.w);else te.set(E,L,V,F);vt.viewport(X.copy(te).multiplyScalar(Pn()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,L,V,F){if(E.isVector4)Zt.set(E.x,E.y,E.z,E.w);else Zt.set(E,L,V,F);vt.scissor(nt.copy(Zt).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){vt.setScissorTest(Le=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,V=!0){let F=0;if(E){let B=!1;if(z!==null){let dt=z.texture.format;B=b.has(dt)}if(B){let dt=z.texture.type,Nt=g.has(dt),pt=ut.getClearColor(),bt=ut.getClearAlpha(),{r:Ct,g:J,b:Vt}=pt;if(Nt)h[0]=Ct,h[1]=J,h[2]=Vt,h[3]=bt,U.clearBufferuiv(U.COLOR,0,h);else m[0]=Ct,m[1]=J,m[2]=Vt,m[3]=bt,U.clearBufferiv(U.COLOR,0,m)}else F|=U.COLOR_BUFFER_BIT}if(L)F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(F!==0)U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),ut.dispose(),rt.dispose(),ft.dispose(),Yt.dispose(),Ht.dispose(),dn.dispose(),I.dispose(),S.dispose(),ct.dispose(),mt.dispose(),at.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",zl),Rt.removeEventListener("sessionend",Hl),vs.stop()};function _t(E){E.preventDefault(),yu("WebGLRenderer: Context Lost."),O=!0}function It(){yu("WebGLRenderer: Context Restored."),O=!1;let E=Se.autoReset,L=tt.enabled,V=tt.autoUpdate,F=tt.needsUpdate,B=tt.type;Ut(),Se.autoReset=E,tt.enabled=L,tt.autoUpdate=V,tt.needsUpdate=F,tt.type=B}function Wt(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function yt(E){let L=E.target;L.removeEventListener("dispose",yt),me(L)}function me(E){pn(E),Ht.remove(E)}function pn(E){let L=Ht.get(E).programs;if(L!==void 0){if(L.forEach(function(V){at.releaseProgram(V)}),E.isShaderMaterial)at.releaseShaderCache(E)}}this.renderBufferDirect=function(E,L,V,F,B,dt){if(L===null)L=In;let Nt=B.isMesh&&B.matrixWorld.determinantAffine()<0,pt=ku(E,L,V,F,B);vt.setMaterial(F,Nt);let bt=V.index,Ct=1;if(F.wireframe===!0){if(bt=S.getWireframeAttribute(V),bt===void 0)return;Ct=2}let J=V.drawRange,Vt=V.attributes.position,Mt=J.start*Ct,jt=(J.start+J.count)*Ct;if(dt!==null)Mt=Math.max(Mt,dt.start*Ct),jt=Math.min(jt,(dt.start+dt.count)*Ct);if(bt!==null)Mt=Math.max(Mt,0),jt=Math.min(jt,bt.count);else if(Vt!==void 0&&Vt!==null)Mt=Math.max(Mt,0),jt=Math.min(jt,Vt.count);let he=jt-Mt;if(he<0||he===1/0)return;ct.setup(B,F,pt,V,bt);let be,ye=K;if(bt!==null)be=w.get(bt),ye=Y,ye.setIndex(be);if(B.isMesh)if(F.wireframe===!0)vt.setLineWidth(F.wireframeLinewidth*Pn()),ye.setMode(U.LINES);else ye.setMode(U.TRIANGLES);else if(B.isLine){let ke=F.linewidth;if(ke===void 0)ke=1;if(vt.setLineWidth(ke*Pn()),B.isLineSegments)ye.setMode(U.LINES);else if(B.isLineLoop)ye.setMode(U.LINE_LOOP);else ye.setMode(U.LINE_STRIP)}else if(B.isPoints)ye.setMode(U.POINTS);else if(B.isSprite)ye.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(!xe.get("WEBGL_multi_draw")){let{_multiDrawStarts:ke,_multiDrawCounts:Et,_multiDrawCount:En}=B,fe=bt?w.get(bt).bytesPerElement:1,xi=Ht.get(F).currentProgram.getUniforms();for(let $e=0;$e<En;$e++)xi.setValue(U,"_gl_DrawID",$e),ye.render(ke[$e]/fe,Et[$e])}else ye.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)ye.renderInstances(Mt,he,B.count);else if(V.isInstancedBufferGeometry){let ke=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Et=Math.min(V.instanceCount,ke);ye.renderInstances(Mt,he,Et)}else ye.render(Mt,he)};function vi(E,L,V,F){if(R!==null&&E.isNodeMaterial)R.setObject(F,E);if(Ke===!0)W.setState(E,V,!1);if(E.transparent===!0&&E.side===ji&&E.forceSinglePass===!1)E.side=Kn,E.needsUpdate=!0,xa(E,L,F),E.side=Nl,E.needsUpdate=!0,xa(E,L,F),E.side=ji;else xa(E,L,F)}this.compile=function(E,L,V=null){if(V===null)V=E;if(R!==null)R.renderStart(E,L,V);if(T=ft.get(V),T.init(L),v.push(T),V.traverseVisible(function(B){if(B.isLight&&B.layers.test(L.layers)){if(T.pushLight(B),B.castShadow)T.pushShadow(B)}}),E!==V)E.traverseVisible(function(B){if(B.isLight&&B.layers.test(L.layers)){if(T.pushLight(B),B.castShadow)T.pushShadow(B)}});if(T.setupLights(),R!==null)R.updateLights(T.state.lightsArray);if(Rn=this.localClippingEnabled,Ke=W.init(this.clippingPlanes,Rn),Ke===!0)W.setGlobalState(this.clippingPlanes,L);if(R!==null)tt.render(T.state.shadowsArray,V,L);let F=new Set;if(E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let Nt=0;Nt<dt.length;Nt++){let pt=dt[Nt];vi(pt,V,L,B),F.add(pt)}else vi(dt,V,L,B),F.add(dt)}),T=v.pop(),R!==null)R.renderEnd();return F},this.compileAsync=function(E,L,V=null){let F=this.compile(E,L,V);return new Promise((B)=>{function dt(){if(F.forEach(function(Nt){let bt=Ht.get(Nt).currentProgram;if(bt===void 0||bt.isReady())F.delete(Nt)}),F.size===0){B(E);return}setTimeout(dt,10)}if(xe.get("KHR_parallel_shader_compile")!==null)dt();else setTimeout(dt,10)})};let ur=null;function hr(E){if(ur)ur(E)}function zl(){vs.stop()}function Hl(){vs.start()}let vs=new vT;if(vs.setAnimationLoop(hr),typeof self<"u")vs.setContext(self);this.setAnimationLoop=function(E){ur=E,Rt.setAnimationLoop(E),E===null?vs.stop():vs.start()},Rt.addEventListener("sessionstart",zl),Rt.addEventListener("sessionend",Hl),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(R!==null)R.renderStart(E,L);let V=Rt.enabled===!0&&Rt.isPresenting===!0,F=M!==null&&(z===null||V)&&M.begin(C,z);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Rt.enabled===!0&&Rt.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Rt.cameraAutoUpdate===!0)Rt.updateCamera(L);L=Rt.getCamera()}if(E.isScene===!0)E.onBeforeRender(C,E,L,z);if(T=ft.get(E,v.length),T.init(L),T.state.textureUnits=Yt.getTextureUnits(),v.push(T),Cn.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)Ye.setFromArrayCamera(L);else Ft.setFromProjectionMatrix(Cn,Iv,L.reversedDepth);if(Rn=this.localClippingEnabled,Ke=W.init(this.clippingPlanes,Rn),x=rt.get(E,A.length),x.init(),A.push(x),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();if(Nt!==null)Gl(Nt,L,-1/0,C.sortObjects)}if(Gl(E,L,0,C.sortObjects),x.finish(),R!==null)R.updateLights(T.state.lightsArray);if(C.sortObjects===!0)x.sort(St,ve);if(Nn=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Nn)ut.addToRenderList(x,E);if(this.info.autoReset===!0)this.info.reset();if(Ke===!0)W.beginShadows();let B=T.state.shadowsArray;if(tt.render(B,E,L),Ke===!0)W.endShadows();if((F&&M.hasRenderPass())===!1){let Nt=x.opaque,pt=x.transmissive;if(T.setupLights(),L.isArrayCamera){let bt=L.cameras;if(pt.length>0)for(let Ct=0,J=bt.length;Ct<J;Ct++){let Vt=bt[Ct];Hu(Nt,pt,E,Vt)}if(Nn)ut.render(E);for(let Ct=0,J=bt.length;Ct<J;Ct++){let Vt=bt[Ct];Ii(x,E,Vt,Vt.viewport)}}else{if(pt.length>0)Hu(Nt,pt,E,L);if(Nn)ut.render(E);Ii(x,E,L)}}if(z!==null&&et===0)Yt.updateMultisampleRenderTarget(z),Yt.updateRenderTargetMipmap(z);if(F)M.end(C);if(E.isScene===!0)E.onAfterRender(C,E,L);if(ct.resetDefaultState(),ht=-1,Z=null,v.pop(),v.length>0){if(T=v[v.length-1],Yt.setTextureUnits(T.state.textureUnits),Ke===!0)W.setGlobalState(C.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)x=A[A.length-1];else x=null;if(R!==null)R.renderEnd()};function Gl(E,L,V,F){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(L)}else if(E.isLight){if(T.pushLight(E),E.castShadow)T.pushShadow(E)}else if(E.isSprite){let Nt=L.isArrayCamera?Ye:Ft;if(!E.frustumCulled||E.intersectsFrustum(Nt)){if(F)Mn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Cn);let pt=I.update(E),bt=E.material;if(bt.visible)x.push(E,pt,bt,V,Mn.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=L.isArrayCamera?Ye:Ft;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let pt=I.update(E),bt=E.material;if(F){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();Mn.copy(E.boundingSphere.center)}else{if(pt.boundingSphere===null)pt.computeBoundingSphere();Mn.copy(pt.boundingSphere.center)}Mn.applyMatrix4(E.matrixWorld).applyMatrix4(Cn)}if(Array.isArray(bt)){let Ct=pt.groups;for(let J=0,Vt=Ct.length;J<Vt;J++){let Mt=Ct[J],jt=bt[Mt.materialIndex];if(jt&&jt.visible)x.push(E,pt,jt,V,Mn.z,Mt,L)}}else if(bt.visible)x.push(E,pt,bt,V,Mn.z,null,L)}}}let dt=E.children;for(let Nt=0,pt=dt.length;Nt<pt;Nt++)Gl(dt[Nt],L,V,F)}function Ii(E,L,V,F){let{opaque:B,transmissive:dt,transparent:Nt}=E;if(T.setupLightsView(V),Ke===!0)W.setGlobalState(C.clippingPlanes,V);if(F)vt.viewport(X.copy(F));if(B.length>0)Pi(B,L,V);if(dt.length>0)Pi(dt,L,V);if(Nt.length>0)Pi(Nt,L,V);vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Hu(E,L,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let Mt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new ts(1,1,{generateMipmaps:!0,type:Mt?Ls:ds,minFilter:er,samples:Math.max(4,ln.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let dt=T.state.transmissionRenderTarget[F.id],Nt=F.viewport||X;dt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),bt=C.getActiveCubeFace(),Ct=C.getActiveMipmapLevel();if(C.setRenderTarget(dt),C.getClearColor(q),lt=C.getClearAlpha(),lt<1)C.setClearColor(16777215,0.5);if(C.clear(),Nn)ut.render(V);let J=C.toneMapping;C.toneMapping=Ds;let Vt=F.viewport;if(F.viewport!==void 0)F.viewport=void 0;if(T.setupLightsView(F),Ke===!0)W.setGlobalState(C.clippingPlanes,F);if(Pi(E,V,F),Yt.updateMultisampleRenderTarget(dt),Yt.updateRenderTargetMipmap(dt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let jt=0,he=L.length;jt<he;jt++){let be=L[jt],{object:ye,geometry:ke,material:Et,group:En}=be;if(Et.side===ji&&ye.layers.test(F.layers)){let fe=Et.side;Et.side=Kn,Et.needsUpdate=!0,ya(ye,V,F,ke,Et,En),Et.side=fe,Et.needsUpdate=!0,Mt=!0}}if(Mt===!0)Yt.updateMultisampleRenderTarget(dt),Yt.updateRenderTargetMipmap(dt)}if(C.setRenderTarget(pt,bt,Ct),C.setClearColor(q,lt),Vt!==void 0)F.viewport=Vt;C.toneMapping=J}function Pi(E,L,V){let F=L.isScene===!0?L.overrideMaterial:null;for(let B=0,dt=E.length;B<dt;B++){let Nt=E[B],{object:pt,geometry:bt,group:Ct}=Nt,J=Nt.material;if(J.allowOverride===!0&&F!==null)J=F;if(pt.layers.test(V.layers))ya(pt,L,V,bt,J,Ct)}}function ya(E,L,V,F,B,dt){if(R!==null&&B.isNodeMaterial)R.setObject(E,B);if(E.onBeforeRender(C,L,V,F,B,dt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(C,L,V,F,E,dt),B.transparent===!0&&B.side===ji&&B.forceSinglePass===!1)B.side=Kn,B.needsUpdate=!0,C.renderBufferDirect(V,L,F,B,E,dt),B.side=Nl,B.needsUpdate=!0,C.renderBufferDirect(V,L,F,B,E,dt),B.side=ji;else C.renderBufferDirect(V,L,F,B,E,dt);E.onAfterRender(C,L,V,F,B,dt)}function _a(E){let L=0;for(let V of E)if(V.texture!==null)L++;return L}function xa(E,L,V){if(L.isScene!==!0)L=In;let F=Ht.get(E),B=T.state.lights,dt=T.state.shadowsArray,Nt=B.state.version,pt=at.getParameters(E,B.state,dt,L,V,T.state.lightProbeGridArray),bt=at.getProgramCacheKey(pt),Ct=F.programs;F.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let J=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(F.envMap=dn.get(E.envMap||F.environment,J),F.envMapRotation=F.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ct===void 0)E.addEventListener("dispose",yt),Ct=new Map,F.programs=Ct,F.programVariants=new Map;let Vt=Ct.get(bt);if(Vt!==void 0){if(F.currentProgram===Vt&&F.lightsStateVersion===Nt)return fr(E,pt),Vt}else{if(pt.uniforms=at.getUniforms(E),R!==null&&E.isNodeMaterial)R.build(E,V,pt);E.onBeforeCompile(pt,C),Vt=at.acquireProgram(pt,bt),Ct.set(bt,Vt),F.uniforms=pt.uniforms}let Mt=F.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Mt.clippingPlanes=W.uniform;if(fr(E,pt),F.needsLights=yi(E),F.lightsStateVersion=Nt,F.needsLights)Mt.ambientLightColor.value=B.state.ambient,Mt.lightProbe.value=B.state.probe,Mt.sunLights.value=B.state.sun,Mt.sunLightShadows.value=B.state.sunShadow,Mt.directionalLights.value=B.state.directional,Mt.directionalLightShadows.value=B.state.directionalShadow,Mt.spotLights.value=B.state.spot,Mt.spotLightShadows.value=B.state.spotShadow,Mt.rectAreaLights.value=B.state.rectArea,Mt.ltc_1.value=B.state.rectAreaLTC1,Mt.ltc_2.value=B.state.rectAreaLTC2,Mt.pointLights.value=B.state.point,Mt.pointLightShadows.value=B.state.pointShadow,Mt.hemisphereLights.value=B.state.hemi,Mt.sunShadowMatrix.value=B.state.sunShadowMatrix,Mt.sunShadowCascade.value=B.state.sunShadowCascade,Mt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Mt.spotLightMatrix.value=B.state.spotLightMatrix,Mt.spotLightMap.value=B.state.spotLightMap,Mt.pointShadowMatrix.value=B.state.pointShadowMatrix;return F.numLightProbeGrids=_a(T.state.lightProbeGridArray),F.currentProgram=Vt,F.uniformsList=null,Vt}function Gu(E,L,V,F,B){let dt=Ht.get(E),Nt=dt.currentProgram.id+","+F+","+B,pt=dt.programVariants.get(Nt);if(pt===void 0)pt=xa(E,L,V),dt.programVariants.set(Nt,pt);else dt.currentProgram=pt,dt.uniformsList=null,dt.outputColorSpace=F,dt.toneMapping=B;return pt}function oo(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=Bu.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function fr(E,L){let V=Ht.get(E);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function ku(E,L,V,F,B){if(L.isScene!==!0)L=In;Yt.resetTextureUnits();let dt=L.fog,Nt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,pt=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ce.workingColorSpace,bt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ct=dn.get(F.envMap||Nt,bt),J=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Vt=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Mt=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,he=!!V.morphAttributes.color,be=Ds;if(F.toneMapped){if(z===null||z.isXRRenderTarget===!0)be=C.toneMapping}let ye=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ke=ye!==void 0?ye.length:0,Et=Ht.get(F),En=T.state.lights;if(Ke===!0){if(Rn===!0||E!==Z){let Ue=E===Z&&F.id===ht;W.setState(F,E,Ue)}}let fe=!1,xi=!1;if(F.version===Et.__version){if(Et.needsLights&&Et.lightsStateVersion!==En.state.version)fe=!0;else if(B.isBatchedMesh&&Et.batching===!1)fe=!0;else if(!B.isBatchedMesh&&Et.batching===!0)fe=!0;else if(B.isBatchedMesh&&Et.batchingColor===!0&&B._colorsTexture===null)fe=!0;else if(B.isBatchedMesh&&Et.batchingColor===!1&&B._colorsTexture!==null)fe=!0;else if(B.isInstancedMesh&&Et.instancing===!1)fe=!0;else if(!B.isInstancedMesh&&Et.instancing===!0)fe=!0;else if(B.isSkinnedMesh&&Et.skinning===!1)fe=!0;else if(!B.isSkinnedMesh&&Et.skinning===!0)fe=!0;else if(B.isInstancedMesh&&Et.instancingColor===!0&&B.instanceColor===null)fe=!0;else if(B.isInstancedMesh&&Et.instancingColor===!1&&B.instanceColor!==null)fe=!0;else if(B.isInstancedMesh&&Et.instancingMorph===!0&&B.morphTexture===null)fe=!0;else if(B.isInstancedMesh&&Et.instancingMorph===!1&&B.morphTexture!==null)fe=!0;else if(Et.envMap!==Ct)fe=!0;else if(F.fog===!0&&Et.fog!==dt)fe=!0;else if(Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==W.numPlanes||Et.numIntersection!==W.numIntersection))fe=!0;else if(Et.vertexAlphas!==J)fe=!0;else if(Et.vertexTangents!==Vt)fe=!0;else if(Et.morphTargets!==Mt)fe=!0;else if(Et.morphNormals!==jt)fe=!0;else if(Et.morphColors!==he)fe=!0;else if(Et.morphTargetsCount!==ke)fe=!0;else if(Et.numLightProbeGrids!==_a(T.state.lightProbeGridArray))fe=!0;else if(Et.outputColorSpace!==pt||Et.toneMapping!==be)xi=!0}else fe=!0,Et.__version=F.version;let $e=Et.currentProgram;if(fe===!0||xi===!0){if($e=xi===!0?Gu(F,L,B,pt,be):xa(F,L,B),R&&F.isNodeMaterial)R.onUpdateProgram(F,$e,Et)}let Ps=!1,$n=!1,Xn=!1,ee=$e.getUniforms(),mn=Et.uniforms;if(vt.useProgram($e.program))Ps=!0,$n=!0,Xn=!0;if(F.id!==ht)ht=F.id,$n=!0;if(Ps||Z!==E){if(vt.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();ee.setValue(U,"projectionMatrix",E.projectionMatrix),ee.setValue(U,"viewMatrix",E.matrixWorldInverse);let Je=ee.map.cameraPosition;if(Je!==void 0)Je.setValue(U,Ze.setFromMatrixPosition(E.matrixWorld));if(ln.logarithmicDepthBuffer)ee.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)ee.setValue(U,"isOrthographic",E.isOrthographicCamera===!0);if(Z!==E)Z=E,$n=!0,Xn=!0}if(Et.needsLights){if(En.state.sunShadowMap.length>0)ee.setValue(U,"sunShadowMap",En.state.sunShadowMap,Yt);if(En.state.directionalShadowMap.length>0)ee.setValue(U,"directionalShadowMap",En.state.directionalShadowMap,Yt);if(En.state.spotShadowMap.length>0)ee.setValue(U,"spotShadowMap",En.state.spotShadowMap,Yt);if(En.state.pointShadowMap.length>0)ee.setValue(U,"pointShadowMap",En.state.pointShadowMap,Yt)}if(B.isSkinnedMesh){ee.setOptional(U,B,"bindMatrix"),ee.setOptional(U,B,"bindMatrixInverse");let Ue=B.skeleton;if(Ue){if(Ue.boneTexture===null)Ue.computeBoneTexture();ee.setValue(U,"boneTexture",Ue.boneTexture,Yt)}}if(B.isBatchedMesh){if(ee.setOptional(U,B,"batchingTexture"),ee.setValue(U,"batchingTexture",B._matricesTexture,Yt),ee.setOptional(U,B,"batchingIdTexture"),ee.setValue(U,"batchingIdTexture",B._indirectTexture,Yt),ee.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null)ee.setValue(U,"batchingColorTexture",B._colorsTexture,Yt)}let oi=V.morphAttributes;if(oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)D.update(B,V,$e);if($n||Et.receiveShadow!==B.receiveShadow)Et.receiveShadow=B.receiveShadow,ee.setValue(U,"receiveShadow",B.receiveShadow);if((F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null)mn.envMapIntensity.value=L.environmentIntensity;if(mn.dfgLUT!==void 0)mn.dfgLUT.value=MU();if($n){if(ee.setValue(U,"toneMappingExposure",C.toneMappingExposure),Et.needsLights)Ae(mn,Xn);if(dt&&F.fog===!0)it.refreshFogUniforms(mn,dt);if(it.refreshMaterialUniforms(mn,F,Ot,Bt,T.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ue=_,Je=0;for(let li of T.state.lightProbeGridArray){if(li.texture===null)continue;Ue.textures[Je]=li.texture,Ue.min[Je]=li.boundingBox.min,Ue.max[Je]=li.boundingBox.max,Ue.resolution[Je]=li.resolution,Je++}for(let li in Ue)Ue[li].length=Je;mn.probesSH.value=Ue.textures,mn.probesMin.value=Ue.min,mn.probesMax.value=Ue.max,mn.probesResolution.value=Ue.resolution}Bu.upload(U,oo(Et),mn,Yt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0)Bu.upload(U,oo(Et),mn,Yt),F.uniformsNeedUpdate=!1;if(F.isSpriteMaterial)ee.setValue(U,"center",B.center);if(ee.setValue(U,"modelViewMatrix",B.modelViewMatrix),ee.setValue(U,"normalMatrix",B.normalMatrix),ee.setValue(U,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){let Ue=F.uniformsGroups;for(let Je=0,li=Ue.length;Je<li;Je++){let dr=Ue[Je];mt.update(dr,$e),mt.bind(dr,$e)}}return $e}function Ae(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function yi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,L,V){let F=Ht.get(E);if(F.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1)F.__useRenderToTexture=!1;Ht.get(E.texture).__webglTexture=L,Ht.get(E.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let V=Ht.get(E);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,V=0){z=E,Q=L,et=V;let F=null,B=!1,dt=!1;if(E){let pt=Ht.get(E);if(pt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),X.copy(E.viewport),nt.copy(E.scissor),gt=E.scissorTest,vt.viewport(X),vt.scissor(nt),vt.setScissorTest(gt),ht=-1;return}else if(pt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Yt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let J=E.depthTexture;if(pt.__boundDepthTexture!==J){if(J!==null&&Ht.has(J)&&(E.width!==J.image.width||E.height!==J.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let bt=E.texture;if(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)dt=!0;let Ct=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Ct[L]))F=Ct[L][V];else F=Ct[L];B=!0}else if(E.samples>0&&Yt.useMultisampledRTT(E)===!1)F=Ht.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Ct))F=Ct[V];else F=Ct;X.copy(E.viewport),nt.copy(E.scissor),gt=E.scissorTest}else X.copy(te).multiplyScalar(Ot).floor(),nt.copy(Zt).multiplyScalar(Ot).floor(),gt=Le;if(V!==0)F=H;if(vt.bindFramebuffer(U.FRAMEBUFFER,F))vt.drawBuffers(E,F);if(vt.viewport(X),vt.scissor(nt),vt.setScissorTest(gt),B){let pt=Ht.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,pt.__webglTexture,V)}else if(dt){let pt=L;for(let bt=0;bt<E.textures.length;bt++){let Ct=Ht.get(E.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Ct.__webglTexture,V,pt)}}else if(E!==null&&V!==0){let pt=Ht.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,V)}ht=-1};function _i(E){let L=Ht.get(E);if(L.__readFormat!==E.format||L.__readType!==E.type)L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=ln.textureFormatReadable(E.format),L.__typeReadable=ln.textureTypeReadable(E.type);return L}if(this.readRenderTargetPixels=function(E,L,V,F,B,dt,Nt,pt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0){if(bt=bt[Nt],Array.isArray(bt))bt=bt[0]}if(bt){vt.bindFramebuffer(U.FRAMEBUFFER,bt);try{let Ct=E.textures[pt],{format:J,type:Vt}=Ct;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+pt);let Mt=_i(Ct);if(Mt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=E.width-F&&(V>=0&&V<=E.height-B))U.readPixels(L,V,F,B,ot.convert(J),ot.convert(Vt),dt)}finally{let Ct=z!==null?Ht.get(z).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,L,V,F,B,dt,Nt,pt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0){if(bt=bt[Nt],Array.isArray(bt))bt=bt[0]}if(bt)if(L>=0&&L<=E.width-F&&(V>=0&&V<=E.height-B)){vt.bindFramebuffer(U.FRAMEBUFFER,bt);let Ct=E.textures[pt],{format:J,type:Vt}=Ct;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+pt);let Mt=_i(Ct);if(Mt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(L,V,F,B,ot.convert(J),ot.convert(Vt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let he=z!==null?Ht.get(z).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,he);let be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zE(U,be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(jt),U.deleteSync(be),dt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,V=0){let F=Math.pow(2,-V),B=Math.floor(E.image.width*F),dt=Math.floor(E.image.height*F),Nt=L!==null?L.x:0,pt=L!==null?L.y:0;Yt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Nt,pt,B,dt),vt.unbindTexture()},this.copyTextureToTexture=function(E,L,V=null,F=null,B=0,dt=0){let Nt,pt,bt,Ct,J,Vt,Mt,jt,he,be=E.isCompressedTexture?E.mipmaps[dt]:E.image;if(V!==null)Nt=V.max.x-V.min.x,pt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,J=V.min.y,Vt=V.isBox3?V.min.z:0;else{let ee=Math.pow(2,-B);if(Nt=Math.floor(be.width*ee),pt=Math.floor(be.height*ee),E.isDataArrayTexture)bt=be.depth;else if(E.isData3DTexture)bt=Math.floor(be.depth*ee);else bt=1;Ct=0,J=0,Vt=0}if(F!==null)Mt=F.x,jt=F.y,he=F.z;else Mt=0,jt=0,he=0;let ye=ot.convert(L.format),ke=ot.convert(L.type),Et;if(L.isData3DTexture)Yt.setTexture3D(L,0),Et=U.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)Yt.setTexture2DArray(L,0),Et=U.TEXTURE_2D_ARRAY;else Yt.setTexture2D(L,0),Et=U.TEXTURE_2D;vt.activeTexture(U.TEXTURE0),vt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),vt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),vt.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let En=vt.getParameter(U.UNPACK_ROW_LENGTH),fe=vt.getParameter(U.UNPACK_IMAGE_HEIGHT),xi=vt.getParameter(U.UNPACK_SKIP_PIXELS),$e=vt.getParameter(U.UNPACK_SKIP_ROWS),Ps=vt.getParameter(U.UNPACK_SKIP_IMAGES);vt.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),vt.pixelStorei(U.UNPACK_SKIP_ROWS,J),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,Vt);let $n=E.isDataArrayTexture||E.isData3DTexture,Xn=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let ee=Ht.get(E),mn=Ht.get(L),oi=Ht.get(ee.__renderTarget),Ue=Ht.get(mn.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,oi.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Je=0;Je<bt;Je++){if($n)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,B,Vt+Je),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(L).__webglTexture,dt,he+Je);U.blitFramebuffer(Ct,J,Ct+Nt,J+pt,Mt,jt,Mt+Nt,jt+pt,U.DEPTH_BUFFER_BIT,U.NEAREST)}vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Ht.has(E)){let ee=Ht.get(E),mn=Ht.get(L);vt.bindFramebuffer(U.READ_FRAMEBUFFER,j),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let oi=0;oi<bt;oi++){if($n)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ee.__webglTexture,B,Vt+oi);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ee.__webglTexture,B);if(Xn)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,dt,he+oi);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,dt);if(B!==0)U.blitFramebuffer(Ct,J,Ct+Nt,J+pt,Mt,jt,Mt+Nt,jt+pt,U.COLOR_BUFFER_BIT,U.NEAREST);else if(Xn)U.copyTexSubImage3D(Et,dt,Mt,jt,he+oi,Ct,J,Nt,pt);else U.copyTexSubImage2D(Et,dt,Mt,jt,Ct,J,Nt,pt)}vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Xn)if(E.isDataTexture||E.isData3DTexture)U.texSubImage3D(Et,dt,Mt,jt,he,Nt,pt,bt,ye,ke,be.data);else if(L.isCompressedArrayTexture)U.compressedTexSubImage3D(Et,dt,Mt,jt,he,Nt,pt,bt,ye,be.data);else U.texSubImage3D(Et,dt,Mt,jt,he,Nt,pt,bt,ye,ke,be);else if(E.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,dt,Mt,jt,Nt,pt,ye,ke,be.data);else if(E.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,dt,Mt,jt,be.width,be.height,ye,be.data);else U.texSubImage2D(U.TEXTURE_2D,dt,Mt,jt,Nt,pt,ye,ke,be);if(vt.pixelStorei(U.UNPACK_ROW_LENGTH,En),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,xi),vt.pixelStorei(U.UNPACK_SKIP_ROWS,$e),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ps),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)U.generateMipmap(Et);vt.unbindTexture()},this.initRenderTarget=function(E){if(Ht.get(E).__webglFramebuffer===void 0)Yt.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)Yt.setTextureCube(E,0);else if(E.isData3DTexture)Yt.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)Yt.setTexture2DArray(E,0);else Yt.setTexture2D(E,0);vt.unbindTexture()},this.resetState=function(){Q=0,et=0,z=null,vt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Iv}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class py extends Ol{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new on;t.deleteAttribute("uv");let e=new ns({side:Kn}),n=new ns,i=new Il(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new kt(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Od(t,n,6),r=new rn;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-0.754,-0.758),r.rotation.set(0,0.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,0.857,7.803),r.rotation.set(0,0.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,0.018,6.124),r.rotation.set(0,0.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-0.756,-2.621),r.rotation.set(0,-0.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-0.369,-5.547),r.rotation.set(0,0.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);let o=new kt(t,Bl(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let l=new kt(t,Bl(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new kt(t,Bl(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let f=new kt(t,Bl(43));f.position.set(-0.462,8.89,14.52),f.scale.set(4.38,5.441,0.088),this.add(f);let d=new kt(t,Bl(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new kt(t,Bl(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Bl(t){return new Gd({color:0,emissive:16777215,emissiveIntensity:t})}var my=H_();function oe(t,e=0.65,n=0.05,i=0,s=0){return new ns({color:t,roughness:e,metalness:n,emissive:i,emissiveIntensity:s})}function bn(t,e,n,i,s=0,a=0,r=0){let o=new kt(new on(t,e,n),i);return o.position.set(s,a,r),o}function jn(t,e,n,i,s=0,a=0,r=0,o=14){let l=new kt(new to(t,e,n,o),i);return l.position.set(s,a,r),l}function Wn(t,e,n=0,i=0,s=0,a=20,r=16){let o=new kt(new lr(t,a,r),e);return o.position.set(n,i,s),o}function ro(t,e,n,i=0,s=0,a=0,r=16){let o=new kt(new or(t,e,r),n);return o.position.set(i,s,a),o}function EU(){let t=new an,e=oe(10117668,0.75,0),n=oe(7291669,0.8,0),i=oe(16722541,0.55,0);t.add(bn(3.4,0.35,3.1,e,0,0,0)),t.add(bn(3,0.28,2.7,i,0,0.3,0)),t.add(bn(3.4,3.6,0.35,e,0,1.95,-1.45)),t.add(bn(2.7,0.5,0.2,n,0,2.9,-1.28)),t.add(bn(2.7,0.5,0.2,n,0,1.9,-1.28));for(let s of[-1.45,1.45])for(let a of[-1.3,1.3])t.add(jn(0.14,0.11,2.4,n,s,-1.35,a,10));return t.position.y=0.4,t}function TU(){let t=new an,e=oe(16054267,0.95,0),n=oe(13358822,0.95,0),i=oe(9418457,0.6,0),s=oe(1053468,0.4,0),a=Wn(1.85,e,0,0,0);a.scale.set(1,1.2,0.92),t.add(a);let r=Wn(1.25,n,0,-0.35,0.95);r.scale.set(1,1.15,0.55),t.add(r),t.add(Wn(1.12,e,0,2.55,0));let o=Wn(0.55,i,0,2.3,0.85);o.scale.set(1.15,0.75,0.8),t.add(o),t.add(Wn(0.13,s,-0.38,2.78,0.98)),t.add(Wn(0.13,s,0.38,2.78,0.98)),t.add(bn(0.34,0.1,0.1,s,0,2.18,1.32));for(let l of[-1,1]){let c=ro(0.22,0.85,oe(14272931,0.7,0),l*0.82,3.55,0);c.rotation.z=-l*0.5,t.add(c);let f=jn(0.42,0.34,2.7,e,l*2.05,0.35,0.1);f.rotation.z=l*0.5,t.add(f),t.add(Wn(0.48,i,l*2.75,-0.75,0.15));let d=jn(0.5,0.42,1.5,e,l*0.85,-2.35,0);t.add(d),t.add(bn(0.95,0.42,1.5,i,l*0.85,-3.05,0.3))}return t}function wU(){let t=new an,e=oe(1317422,0.35,0.55),n=oe(1976906,0.3,0.6),i=oe(16756768,0.3,0.9),s=oe(731955,0.4,0.2,58879,1.4);t.add(bn(4.6,0.55,4.6,e,0,0,0)),t.add(bn(3.7,0.22,3.7,n,0,0.38,0)),t.add(bn(2.2,0.1,0.7,s,0,0.52,0.6)),t.add(bn(1.4,0.1,0.45,s,0,0.52,-0.55)),t.add(Wn(0.16,i,-1.85,0.52,-1.85,10,8));for(let a=0;a<6;a++){let r=-2+a*0.8;t.add(bn(0.34,0.3,0.9,i,r,-0.05,2.65)),t.add(bn(0.34,0.3,0.9,i,r,-0.05,-2.65)),t.add(bn(0.9,0.3,0.34,i,2.65,-0.05,r)),t.add(bn(0.9,0.3,0.34,i,-2.65,-0.05,r))}return t.rotation.x=0.5,t}function AU(){let t=new an,e=oe(16765471,0.5,0),n=oe(16103424,0.55,0),i=new kt(new Us(2.3,0.62,14,28,Math.PI*0.95),e);i.rotation.z=Math.PI*0.78,t.add(i);let s=new kt(new Us(2.3,0.4,12,24,Math.PI*0.9),n);s.rotation.z=Math.PI*0.8,s.position.z=0.35,s.scale.setScalar(0.92),t.add(s);let a=ro(0.3,0.8,oe(5978650,0.8,0),2.55,1.15,0);a.rotation.z=-0.9,t.add(a);let r=jn(0.16,0.22,0.8,oe(8034862,0.8,0),-2.3,1.35,0,8);return r.rotation.z=0.7,t.add(r),t}function RU(){let t=new an,e=oe(15922681,0.35,0.25),n=oe(15086377,0.45,0.1),i=oe(731955,0.15,0.4,58879,1.2),s=jn(0.95,0.95,3.6,e,0,0,0,22);t.add(s),t.add(ro(0.95,1.7,n,0,2.65,0,22));let a=Wn(0.42,i,0,1.05,0.82,16,12);a.scale.set(1,1,0.45),t.add(a),t.add(jn(0.97,0.97,0.5,n,0,-1.55,0,22));for(let o=0;o<3;o++){let l=o/3*Math.PI*2,c=bn(0.18,1.5,1,n,Math.sin(l)*1.15,-1.7,Math.cos(l)*1.15);c.rotation.y=l,t.add(c)}let r=ro(0.55,1.5,oe(16742912,0.5,0,16734720,1.6),0,-2.9,0);return r.rotation.x=Math.PI,t.add(r),t.rotation.z=0.7,t.rotation.x=0.25,t}function CU(){let t=new an,e=oe(2071893,0.8,0),n=oe(1540678,0.8,0);t.add(jn(0.85,0.95,4.6,e,0,0.4,0,16)),t.add(Wn(0.85,e,0,2.7,0,16,12));for(let i of[-1,1]){let s=jn(0.36,0.36,1.9,n,i*1.65,1.15,0,12);t.add(s);let a=jn(0.36,0.36,1,n,i*1.2,0.35,0,12);a.rotation.z=Math.PI/2,t.add(a),t.add(Wn(0.36,n,i*1.65,2.1,0,12,10))}return t.add(Wn(0.3,oe(16740261,0.6,0),0,3.35,0,12,10)),t.add(bn(1.7,0.5,1.7,oe(11818285,0.85,0),0,-2.05,0)),t}function NU(){let t=new an,e=oe(3817810,0.5,0.4),n=oe(404019,0.2,0.2,58879,1.1);t.add(bn(4.4,3.3,2.4,e,0,0,0)),t.add(bn(3.1,2.3,0.15,n,-0.35,0.1,1.25));for(let i of[0.75,0.05]){let s=jn(0.2,0.2,0.25,oe(14147305,0.4,0.5),1.65,i,1.2,14);s.rotation.x=Math.PI/2,t.add(s)}for(let i of[-1,1]){let s=jn(0.045,0.045,3,oe(12174548,0.3,0.9),i*0.8,2.9,0,8);s.rotation.z=-i*0.55,t.add(s),t.add(jn(0.09,0.09,1,e,i*1.5,-2.05,0,8))}return t}function DU(){let t=new an,e=oe(43205,0.3,0.1),n=oe(3809552,0.35,0),i=new kt(new to(1.45,1.15,2.9,24,1,!0),e);t.add(i),t.add(jn(1.15,1.15,0.2,e,0,-1.4,0,24));let s=jn(1.38,1.38,0.08,n,0,1.32,0,24);t.add(s);let a=new kt(new Us(0.95,0.22,12,24,Math.PI),e);a.position.set(1.55,0,0),a.rotation.z=-Math.PI/2,t.add(a);let r=new kt(new Us(0.4,0.07,8,20,Math.PI*1.3),oe(16777215,0.5,0,16777215,0.5));return r.position.set(-0.3,2.1,0),r.rotation.z=0.6,t.add(r),t}function LU(){let t=new an,e=oe(16764703,0.55,0),n=oe(16742912,0.55,0),i=oe(1053468,0.4,0),s=Wn(1.6,e,0,0,0);s.scale.set(1.15,0.9,1.3),t.add(s),t.add(Wn(0.95,e,0,1.45,0.95));let a=ro(0.42,0.85,n,0,1.3,1.95);a.rotation.x=Math.PI/2,a.scale.set(1.35,1,0.55),t.add(a),t.add(Wn(0.11,i,-0.36,1.72,1.68,10,8)),t.add(Wn(0.11,i,0.36,1.72,1.68,10,8));let r=ro(0.55,1.1,e,0,0.55,-1.85);r.rotation.x=-Math.PI/2.6,t.add(r);let o=Wn(0.8,oe(16103424,0.6,0),-1.55,0.15,-0.1);o.scale.set(0.35,0.7,1.1),t.add(o);let l=o.clone();return l.position.x=1.55,t.add(l),t}function UU(){let t=new an,e=oe(16734751,0.6,0),n=oe(16119802,0.5,0);return t.add(bn(2.6,0.3,2.6,e,0,-1.85,0)),t.add(ro(1.15,3.9,e,0,0.25,0,22)),t.add(jn(0.62,0.78,0.7,n,0,0.35,0,22)),t.add(jn(0.88,1,0.55,n,0,-0.95,0,22)),t}var jd=[{label:"Giant Chair",radius:2.5,build:EU},{label:"Yeti",radius:2.7,build:TU},{label:"Mega Semiconductor",radius:2.9,build:wU},{label:"Giant Banana",radius:2.6,build:AU},{label:"Rocket",radius:2.4,build:RU},{label:"Saguaro Cactus",radius:2.4,build:CU},{label:"Retro TV",radius:2.8,build:NU},{label:"Coffee Mug",radius:2.3,build:DU},{label:"Rubber Duck",radius:2.5,build:LU},{label:"Traffic Cone",radius:2.2,build:UU}];var Oi={x:12.5,yMin:0.4,yMax:12.2},ai=6.3,OU=500,PT=-235,fn=(t,e,n)=>Math.min(n,Math.max(e,t)),gs=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),cr=()=>Math.random()+Math.random()-1,FT="minefield-flyer:best-score";function tp(){try{let t=window.localStorage.getItem(FT),e=t==null?0:Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function gy(t){let e=Math.max(tp(),Math.floor(t));try{if(e>0)window.localStorage.setItem(FT,String(e))}catch{}return e}class vy{value;vel=0;constructor(t){this.value=t}snap(t){this.value=t,this.vel=0}update(t,e,n){let i=2/Math.max(e,0.0001),s=i*n,a=1/(1+s+0.48*s*s+0.235*s*s*s),r=this.value-t,o=(this.vel+i*r)*n;return this.vel=(this.vel-i*o)*a,this.value=t+(r+o)*a,this.value}}function $d({label:t,glyph:e,onPress:n,onRelease:i}){let s=Fs(!1),a=()=>{if(s.current)return;s.current=!0,n()},r=()=>{if(!s.current)return;s.current=!1,i()};return Pt("button",{type:"button","aria-label":t,className:"flex h-14 items-center justify-center border border-[#00e5ff]/40 bg-[#0e1226]/70 text-lg text-[#00e5ff] [touch-action:none] active:bg-[#00e5ff]/30",onPointerDown:(o)=>{o.preventDefault();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}a()},onPointerUp:r,onPointerCancel:r,onLostPointerCapture:r,onTouchStart:a,onTouchEnd:r,onTouchCancel:r,onContextMenu:(o)=>o.preventDefault(),children:e})}function IU(){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");if(e){let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(0.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new Bd(t)}function BT(){let[t,e]=qn("ready"),[n,i]=qn({score:0,section:1,speed:0,distance:0}),[s,a]=qn(""),[r,o]=qn(0),[l,c]=qn(!1),[f,d]=qn(!1),[u,p]=qn(""),[y,b]=qn(null),g=Fs(null),h=Fs("ready");h.current=t;let m=Fs(!1);m.current=f;let[_,x]=qn(()=>tp()),T=Sp({queryKey:["scores"],queryFn:()=>my.getScores({}),retry:!1}),A=Math.max(T.data?.best??0,_),v=T.data?.top??[],M=T.data?.best??0;Si(()=>{if(M>_)x(gy(M))},[M,_]);let C=bp({mutationFn:async(X)=>await my.submitScore(X),onSuccess:(X,nt)=>{let gt=Math.max(_,tp());x(gy(Math.max(nt.score,X.best))),b({score:nt.score,distance:nt.distance,section:nt.section,isBest:X.isBest&&nt.score>gt})},onError:(X,nt)=>{let gt=Math.max(tp(),_,T.data?.best??0);x(gy(nt.score)),b({score:nt.score,distance:nt.distance,section:nt.section,isBest:nt.score>gt})}}),O=Fs(C.mutate);O.current=C.mutate;let R=Fs({keys:new Set,btn:{left:!1,right:!1,up:!1,down:!1},nudgeX:0,nudgeY:0,dragVX:0,dragVY:0,mouseTarget:null,mode:"keys"}),H=Fs(null),j=()=>H.current?.start(),N=()=>H.current?.togglePause(),Q=(X,nt)=>{R.current.btn[X]=nt},et=(X,nt)=>{R.current.nudgeX+=X,R.current.nudgeY+=nt},z=(X)=>{if(R.current.mode="keys",Q(X,!0),X==="left")et(-1.1,0),R.current.dragVX-=3;if(X==="right")et(1.1,0),R.current.dragVX+=3;if(X==="up")et(0,1.1),R.current.dragVY+=3;if(X==="down")et(0,-1.1),R.current.dragVY-=3};Si(()=>{let X=g.current;if(!X)return;let nt=X,gt;try{gt=new dy({antialias:!0,powerPreference:"high-performance"})}catch(G){p("WebGL could not start on this device.");return}gt.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),gt.toneMapping=bu,gt.toneMappingExposure=1.05,gt.shadowMap.enabled=!1,nt.appendChild(gt.domElement),gt.domElement.style.display="block",gt.domElement.style.width="100%",gt.domElement.style.height="100%",gt.domElement.style.touchAction="none";let q=new Ol,lt=new Jt(460058);q.background=lt;let Dt=new Ru(656928,0.0078);q.fog=Dt;let Bt=new Pl(gt);q.environment=Bt.fromScene(new py,0.04).texture;let Ot=new si(68,1,0.1,700),St=new an;St.add(Ot),q.add(St);let ve=1.4;St.position.set(0,5.5,ve),q.add(new qd(8952251,0.85));let te=new Ou(16777215,1.7);te.position.set(6,12,8),q.add(te);let Zt=new Ou(58879,0.7);Zt.position.set(-8,4,-10),q.add(Zt);let Le=new Il(12577279,22,55,1.6);Le.position.set(0,0.6,-4),St.add(Le);let Ft=new an,Ye=new ns({color:4876456,roughness:0.38,metalness:0.65,emissive:1715277,emissiveIntensity:0.85}),Ke=new ns({color:3032176,roughness:0.45,metalness:0.65,emissive:1056570,emissiveIntensity:0.8}),Rn=new es({color:58879}),Cn=new kt(new or(0.52,3.6,8),Ye);Cn.rotation.x=-Math.PI/2,Cn.scale.y=1,Cn.scale.x=1,Ft.add(Cn);let Ze=new kt(new lr(0.34,16,12),new ns({color:928317,roughness:0.15,metalness:0.4,emissive:22635,emissiveIntensity:0.7}));Ze.scale.set(0.85,0.62,1.7),Ze.position.set(0,0.3,0.35),Ft.add(Ze);let Mn=new kt(new on(0.09,0.05,1.9),Rn);Mn.position.set(0,0.34,-0.55),Ft.add(Mn);for(let G of[-1,1]){let k=new kt(new on(1.95,0.09,1.2),Ye);k.position.set(G*1.12,-0.06,0.72),k.rotation.y=-G*0.38,k.rotation.z=G*0.08,Ft.add(k);let Tt=new kt(new on(1.75,0.06,0.2),Rn);Tt.position.set(G*1.12,0.02,0.95),Tt.rotation.y=-G*0.38,Ft.add(Tt);let zt=new kt(new on(0.34,0.11,0.24),new es({color:G<0?16722541:58879}));zt.position.set(G*1.98,0.06,1.32),Ft.add(zt);let Lt=new kt(new on(0.07,0.55,0.6),Ke);Lt.position.set(G*0.32,0.32,1.35),Lt.rotation.z=-G*0.35,Ft.add(Lt)}let In=new kt(new Lu(0.44,8),Ke);In.position.set(0,0,1.81),Ft.add(In);let Nn=new kt(new lr(0.24,14,10),new es({color:10219263,transparent:!0,opacity:0.95}));Nn.position.set(0,0,1.86),Ft.add(Nn);let Pn=new kt(new or(0.27,1.7,12,1,!0),new es({color:47321,transparent:!0,opacity:0.34,blending:$a,depthWrite:!1,side:ji}));Pn.rotation.x=Math.PI/2,Pn.position.set(0,0,2.55),Ft.add(Pn),Ft.position.set(0,-2.15,-5.6),Ft.scale.setScalar(0.38),St.add(Ft);let U=new an;U.position.set(0,ai,0),q.add(U);let ri={uTime:{value:0}},xe=new kt(new eo(1600,900),new ms({uniforms:ri,depthWrite:!1,fog:!1,vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          varying vec2 vUv;
          uniform float uTime;
          void main() {
            vec2 p = vUv - 0.5;
            float t = uTime * 0.045;
            float wave = sin((p.x * 3.1 + t) + sin(p.y * 4.3 - t * 1.3) * 1.4)
                       + sin((p.y * 2.6 - t * 0.8) + sin(p.x * 3.7 + t) * 1.2);
            float m = clamp(0.5 + wave * 0.22, 0.0, 1.0);
            vec3 indigo  = vec3(0.030, 0.016, 0.085);
            vec3 magenta = vec3(0.135, 0.020, 0.150);
            vec3 teal    = vec3(0.010, 0.085, 0.115);
            vec3 col = mix(indigo, magenta, smoothstep(0.15, 0.75, m));
            col = mix(col, teal, smoothstep(0.55, 1.0, m) * 0.8);
            float glow = exp(-dot(p, p) * 5.5);
            col += vec3(0.05, 0.02, 0.09) * glow;
            col *= 1.0 - smoothstep(0.35, 0.85, length(p)) * 0.55;
            gl_FragColor = vec4(col, 1.0);
          }`}));xe.position.set(0,ai,-398),q.add(xe);function ln(G,k){let Tt=[];for(let Lt=-18;Lt<=18;Lt+=3)Tt.push(Lt,0,8,Lt,0,-384);for(let Lt=8;Lt>=-384;Lt-=3)Tt.push(-18,0,Lt,18,0,Lt);let zt=new hn;return zt.setAttribute("position",new Sn(new Float32Array(Tt),3)),new Pd(zt,new Du({color:G,transparent:!0,opacity:k}))}let vt=ln(1788531,0.34);vt.position.y=-2.6-ai,U.add(vt);let Se=ln(5709629,0.24);Se.position.y=15.4-ai,U.add(Se);let Ht=vt.material,Yt=Se.material,dn=new es({color:949657});for(let G of[-1,1]){let k=new kt(new on(0.28,0.28,400),dn);k.position.set(G*14.6,-2.4-ai,-192),U.add(k);let Tt=new kt(new on(0.22,0.22,400),dn);Tt.position.set(G*14.6,15.2-ai,-192),U.add(Tt)}let w=[];for(let G=0;G<8;G++){let k=new es({color:58879,transparent:!0,opacity:0.26,depthWrite:!1}),Tt=new kt(new Us(9.5,0.07,8,72),k);Tt.scale.set(1.38,0.82,1),Tt.position.set(0,0.1,-36-G*48),U.add(Tt),w.push({mesh:Tt,mat:k,phase:G*0.9})}let S=IU(),I=420,at=new Float32Array(I*3),it=new Float32Array(I*3),rt=new Jt;for(let G=0;G<I;G++)at[G*3]=(Math.random()-0.5)*240,at[G*3+1]=Math.random()*100-20,at[G*3+2]=-Math.random()*380+6,rt.setHSL(0.52+Math.random()*0.42,0.65,0.72+Math.random()*0.22),it[G*3]=rt.r,it[G*3+1]=rt.g,it[G*3+2]=rt.b;let ft=new hn;ft.setAttribute("position",new Sn(at,3)),ft.setAttribute("color",new Sn(it,3));let W=new ar({size:1.15,map:S,transparent:!0,opacity:0.75,depthWrite:!1,vertexColors:!0}),tt=new $r(ft,W);q.add(tt);let ut=300,D=new Float32Array(ut*3),K=new Float32Array(ut*3),Y=new Float32Array(ut);for(let G=0;G<ut;G++)D[G*3]=(Math.random()-0.5)*34,D[G*3+1]=-2+Math.random()*18,D[G*3+2]=-Math.random()*270+6,rt.setHSL(Math.random(),0.8,0.68),K[G*3]=rt.r,K[G*3+1]=rt.g,K[G*3+2]=rt.b,Y[G]=0.75+Math.random()*0.5;let ot=new hn;ot.setAttribute("position",new Sn(D,3)),ot.setAttribute("color",new Sn(K,3));let ct=new ar({size:0.5,map:S,transparent:!0,opacity:0.5,depthWrite:!1,vertexColors:!0,blending:$a}),mt=new $r(ot,ct);q.add(mt);let Ut=240,Rt=new Float32Array(Ut*3),_t=new Float32Array(Ut*3),It=new Float32Array(Ut*3),Wt=new Float32Array(Ut*3),yt=new Float32Array(Ut);for(let G=0;G<Ut;G++)Rt[G*3+1]=-999;let me=new hn;me.setAttribute("position",new Sn(Rt,3)),me.setAttribute("color",new Sn(_t,3));let pn=new $r(me,new ar({size:0.42,map:S,transparent:!0,opacity:0.85,depthWrite:!1,vertexColors:!0,blending:$a}));q.add(pn);let vi=0,ur=0,hr=1,zl=[],Hl=new es({color:58879}),vs=new es({color:16756768});function Gl(G,k){let Tt=new an,zt=k?vs:Hl,Lt=k?0.55:0.3,ne=new kt(new on(29.6,Lt,Lt),zt);ne.position.y=8.55;let _e=new kt(new on(29.6,Lt,Lt),zt);_e.position.y=-8.55;let ie=new kt(new on(Lt,17.4,Lt),zt);ie.position.x=-14.8;let ze=new kt(new on(Lt,17.4,Lt),zt);return ze.position.x=14.8,Tt.add(ne,_e,ie,ze),Tt.position.set(0,6.4-ai,G),U.add(Tt),{group:Tt,passed:!1}}for(let G=0;G<6;G++)zl.push(Gl(-48-G*72,G===3));let Ii=[];function Hu(G,k,Tt){let zt=Math.abs(Tt)/Math.max(Vt,1),Lt=Xn*Math.sin($n+ee*zt),ne=G,_e=k-ai,ie=Math.cos(-Lt),ze=Math.sin(-Lt);return{ax:ne*ie-_e*ze,ay:ne*ze+_e*ie}}function Pi(G,k){let Tt=Math.floor(Math.random()*jd.length),zt=jd[Tt]??jd[0];if(!zt)return;let Lt=zt.build(),ne=[];Lt.traverse((He)=>{if(He instanceof kt)(Array.isArray(He.material)?He.material:[He.material]).forEach((de)=>{if(de instanceof ns)de.transparent=!0,de.opacity=0,ne.push(de)})});let _e=0.72+Math.random()*0.32,ie,ze;if(k?.targetX!==void 0&&k?.targetY!==void 0){let He=Hu(fn(k.targetX,-10.5,10.5),fn(k.targetY,1.2,11),G);ie=He.ax,ze=He.ay}else{ie=(Math.random()*2-1)*10.5,ze=1.2+Math.random()*9.8-ai;let He=Ii[Ii.length-1];if(He&&Math.abs(He.ax-ie)<4.5&&Math.abs(He.ay-ze)<4.5)ie=ie>0?ie-7:ie+7}Lt.position.set(ie,ai+ze,G),Lt.rotation.y=Math.random()*Math.PI*2,Lt.scale.setScalar(0.15),q.add(Lt);let tn=new Ld(new Cu({map:S,color:Math.random()<0.5?58879:10316799,transparent:!0,opacity:0,depthWrite:!1,blending:$a}));tn.scale.setScalar(zt.radius*_e*4.6),tn.position.copy(Lt.position),q.add(tn),Ii.push({group:Lt,glow:tn,mats:ne,t:0,radius:zt.radius*_e,label:zt.label,passed:!1,spin:(Math.random()-0.5)*0.26,baseScale:_e,wobbleSeed:Math.random()*100,ax:ie,ay:ze})}let ya=0,_a=5.5,xa=0;function Gu(G){xa++;let k=Math.random();if(k<0.24){let ge=fn(J.x,-7.5,7.5),de=fn(J.y,2.6,10),ci=[[ge,de],[ge-7.5,de],[ge+7.5,de],[ge,de-4.4],[ge,de+4.4]];if(he>=3){let ys=de<=ai?4.4:-4.4;ci.push([ge-7.5,de+ys],[ge+7.5,de-ys])}ci.forEach(([ys,qu],Vl)=>{Pi(G-Vl%3*8,{targetX:ys+cr()*1.3,targetY:qu+cr()*1.1})}),ya=ge+(ge<=0?7.5:-7.5),_a=de+(de<=ai?4.4:-4.4);return}if(k<0.44){let ge=Math.random()*Math.PI*2,de=5+Math.min(3,he-1);Pi(G,{targetX:J.x+cr()*2,targetY:J.y+cr()*2});for(let ci=0;ci<de;ci++){let ys=ge+(ci+1)/(de+1)*Math.PI*2;Pi(G-Math.random()*16,{targetX:J.x+Math.cos(ys)*7.2,targetY:J.y+Math.sin(ys)*4.6})}ya=J.x+Math.cos(ge)*7.2,_a=J.y+Math.sin(ge)*4.6;return}let Tt=[-10,-5,0,5,10],zt=[1.9,6.1,10.3],Lt=0,ne=6.1,_e=-1/0;for(let ge of Tt)for(let de of zt){let ci=Math.hypot(ge-J.x,de-J.y)*0.9+Math.hypot(ge-ya,de-_a)*0.55+Math.random()*9;if(ci>_e)_e=ci,Lt=ge,ne=de}let ie=[];for(let ge of Tt)for(let de of zt){if(ge===Lt&&de===ne)continue;ie.push([ge,de])}ie.sort((ge,de)=>Math.hypot(ge[0]-J.x,ge[1]-J.y)-Math.hypot(de[0]-J.x,de[1]-J.y));let ze=fn(4+Math.floor((he-1)*0.7)+Math.min(2,Math.floor(Mt/2500))+(Math.random()<0.5?1:0),4,10),tn=ie.slice(0,2),He=ie.slice(2);for(let ge=He.length-1;ge>0;ge--){let de=Math.floor(Math.random()*(ge+1)),ci=He[ge];He[ge]=He[de],He[de]=ci}tn.push(...He.slice(0,Math.max(0,ze-2)));for(let[ge,de]of tn)Pi(G-Math.random()*15,{targetX:ge+cr()*1.2,targetY:de+cr()*1});ya=Lt,_a=ne}function oo(G){q.remove(G.group),q.remove(G.glow),G.group.traverse((k)=>{if(k instanceof kt)k.geometry.dispose(),(Array.isArray(k.material)?k.material:[k.material]).forEach((zt)=>zt.dispose())}),G.glow.material.dispose()}let fr=[];function ku(G,k){let zt=new Float32Array(270),Lt=new Float32Array(270);for(let ie=0;ie<90;ie++){zt[ie*3]=G.x,zt[ie*3+1]=G.y,zt[ie*3+2]=G.z;let ze=Math.random()*Math.PI*2,tn=Math.acos(2*Math.random()-1),He=4+Math.random()*10;Lt[ie*3]=Math.sin(tn)*Math.cos(ze)*He,Lt[ie*3+1]=Math.sin(tn)*Math.sin(ze)*He,Lt[ie*3+2]=Math.cos(tn)*He}let ne=new hn;ne.setAttribute("position",new Sn(zt,3));let _e=new $r(ne,new ar({size:0.55,map:S,transparent:!0,opacity:1,depthWrite:!1,color:k}));q.add(_e),fr.push({points:_e,vel:Lt,life:1})}let Ae=null,yi=null,_i=null,E=null;function L(){try{if(!Ae){let G=window.AudioContext||window.webkitAudioContext;if(!G)return;Ae=new G,yi=Ae.createGain(),yi.gain.value=m.current?0:0.9,yi.connect(Ae.destination)}if(Ae.state==="suspended")Ae.resume()}catch{}}function V(){if(!Ae||!yi||_i)return;try{_i=Ae.createOscillator(),_i.type="sine",_i.frequency.value=46;let G=Ae.createBiquadFilter();G.type="lowpass",G.frequency.value=180,E=Ae.createGain(),E.gain.value=0.022,_i.connect(G),G.connect(E),E.connect(yi),_i.start()}catch{}}function F(){try{_i?.stop()}catch{}_i=null,E=null}function B(G,k,Tt,zt,Lt){if(!Ae||!yi)return;try{let ne=Ae.createOscillator(),_e=Ae.createGain();ne.type=zt,ne.frequency.setValueAtTime(G,Ae.currentTime),ne.frequency.exponentialRampToValueAtTime(Math.max(k,1),Ae.currentTime+Tt),_e.gain.setValueAtTime(Lt,Ae.currentTime),_e.gain.exponentialRampToValueAtTime(0.001,Ae.currentTime+Tt),ne.connect(_e),_e.connect(yi),ne.start(),ne.stop(Ae.currentTime+Tt)}catch{}}function dt(G,k,Tt){if(!Ae||!yi)return;try{let zt=Math.floor(Ae.sampleRate*G),Lt=Ae.createBuffer(1,zt,Ae.sampleRate),ne=Lt.getChannelData(0);for(let tn=0;tn<zt;tn++)ne[tn]=(Math.random()*2-1)*(1-tn/zt);let _e=Ae.createBufferSource();_e.buffer=Lt;let ie=Ae.createBiquadFilter();ie.type="bandpass",ie.frequency.value=Tt;let ze=Ae.createGain();ze.gain.value=k,_e.connect(ie),ie.connect(ze),ze.connect(yi),_e.start()}catch{}}function Nt(){dt(0.3,0.08,700)}function pt(){B(523,523,0.16,"sine",0.04),setTimeout(()=>B(784,784,0.24,"sine",0.04),140)}function bt(){dt(0.6,0.32,200),B(140,40,0.6,"sine",0.22)}let Ct=window.matchMedia("(prefers-reduced-motion: reduce)").matches,J={x:0,y:5.5,vx:0,vy:0},Vt=0,Mt=0,jt=0,he=1,be=0,ye=0,ke=0,Et=0,En=0,fe=!1,xi=null,$e=0,Ps=0,$n=0,Xn=0,ee=0.26,mn=new vy(0),oi=new vy(5.5),Ue=0,Je=window.innerWidth<window.innerHeight?92:68,li=0,dr=0,Vu=0;function yy(G,k=1600){if(a(G),xi)clearTimeout(xi);xi=setTimeout(()=>a(""),k)}function HT(){for(let G of[...Ii])oo(G);Ii.length=0,J.x=0,J.y=5.5,J.vx=0,J.vy=0,Vt=30,Mt=0,jt=0,he=1,be=0,ye=0,ke=0,fe=!1,$e=0,Ps=0,$n=0,Xn=0,ee=0.26,ya=0,_a=5.5,xa=0,mn.snap(0),oi.snap(5.5),Ue=0,li=0,dr=0,Vu=0,Ft.visible=!0,Ft.position.set(0,-2.15,-5.6),Ft.rotation.set(0,0,0),R.current.mouseTarget=null,R.current.mode="keys",R.current.keys.clear(),R.current.btn={left:!1,right:!1,up:!1,down:!1},R.current.nudgeX=0,R.current.nudgeY=0,R.current.dragVX=0,R.current.dragVY=0;for(let G=0;G<4;G++)Gu(-88-G*42);i({score:0,section:1,speed:Math.round(Vt*3.6),distance:0}),b(null)}function ep(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(L(),yi&&Ae)yi.gain.value=m.current?0:0.9;HT(),h.current="playing",e("playing"),V(),yy("SECTION 1 — KEEP MOVING",1400)}function _y(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(h.current==="playing")h.current="paused",e("paused"),F();else if(h.current==="paused")L(),h.current="playing",e("playing"),V()}H.current={start:ep,togglePause:_y};function xy(G){let k=R.current;if(k.mode==="mouse"&&k.mouseTarget){let _e=fn((k.mouseTarget.x-J.x)*4.2,-24,24),ie=fn((k.mouseTarget.y-J.y)*4.2,-24,24);J.vx=gs(J.vx,_e,6.5,G),J.vy=gs(J.vy,ie,6.5,G)}else{if(k.keys.has("a")||k.keys.has("arrowleft")||k.btn.left)J.vx-=82*G;if(k.keys.has("d")||k.keys.has("arrowright")||k.btn.right)J.vx+=82*G;if(k.keys.has("w")||k.keys.has("arrowup")||k.btn.up)J.vy+=82*G;if(k.keys.has("s")||k.keys.has("arrowdown")||k.btn.down)J.vy-=82*G;J.vx*=Math.exp(-2.9*G),J.vy*=Math.exp(-2.9*G)}J.vx+=fn(k.dragVX,-26,26),J.vy+=fn(k.dragVY,-26,26),k.dragVX=0,k.dragVY=0;let Tt=1-Math.exp(-16*G);if(J.x+=k.nudgeX*Tt,J.y+=k.nudgeY*Tt,k.nudgeX*=1-Tt,k.nudgeY*=1-Tt,Math.abs(k.nudgeX)<0.001)k.nudgeX=0;if(Math.abs(k.nudgeY)<0.001)k.nudgeY=0;let zt=J.x,Lt=J.y-ai,ne=Math.hypot(zt,Lt);if(ne>0.01&&h.current==="playing"){let _e=fn((Math.abs(zt)-6.5)/6,0,1),ie=fn((Math.abs(Lt)-2.8)/3.1,0,1),ze=Math.max(_e,ie),tn=Ps*ne*ze*ze;J.x+=-Lt/ne*tn*G,J.y+=zt/ne*tn*G}if(J.x+=J.vx*G,J.y+=J.vy*G,J.x<-Oi.x)J.x=-Oi.x,J.vx=Math.abs(J.vx)*0.18;if(J.x>Oi.x)J.x=Oi.x,J.vx=-Math.abs(J.vx)*0.18;if(J.y<Oi.yMin)J.y=Oi.yMin,J.vy=Math.abs(J.vy)*0.18;if(J.y>Oi.yMax)J.y=Oi.yMax,J.vy=-Math.abs(J.vy)*0.18}function GT(G){ku(G.group.position.clone(),16734762),ku(kT(),58879),Ft.visible=!1,bt(),F(),ke=Ct?0.08:0.32,c(!0),setTimeout(()=>c(!1),160),h.current="over",e("over");let k=Math.floor(Mt)+jt;if(i({score:k,section:he,speed:0,distance:Math.floor(Mt)}),!fe&&k>0)fe=!0,O.current({score:k,distance:Math.floor(Mt),section:he});else if(k<=0)b({score:0,distance:0,section:1,isBest:!1})}function kT(){return new P(J.x,J.y,0)}let Sy=(G)=>{let Tt={ArrowLeft:"arrowleft",ArrowRight:"arrowright",ArrowUp:"arrowup",ArrowDown:"arrowdown",KeyA:"a",KeyD:"d",KeyW:"w",KeyS:"s",Space:" ",Enter:"enter",KeyP:"p"}[G.code];if(Tt)return Tt;let zt=G.key.toLowerCase();return{left:"arrowleft",right:"arrowright",up:"arrowup",down:"arrowdown",spacebar:" "}[zt]??zt},VT=["a","d","w","s","arrowup","arrowdown","arrowleft","arrowright"],by=(G)=>{let k=Sy(G);if(k.startsWith("arrow")||k===" ")G.preventDefault(),G.stopPropagation();if(R.current.keys.add(k),VT.includes(k)){if(R.current.mode="keys",!G.repeat&&h.current!=="paused"&&h.current!=="over"){let Tt=R.current;if(k==="a"||k==="arrowleft")Tt.nudgeX-=0.55,Tt.dragVX-=2.6;if(k==="d"||k==="arrowright")Tt.nudgeX+=0.55,Tt.dragVX+=2.6;if(k==="w"||k==="arrowup")Tt.nudgeY+=0.55,Tt.dragVY+=2.6;if(k==="s"||k==="arrowdown")Tt.nudgeY-=0.55,Tt.dragVY-=2.6}}if(k===" "&&h.current!=="playing")ep();if(k==="p")_y();if(k==="enter"&&h.current!=="playing")ep()},My=(G)=>{R.current.keys.delete(Sy(G))};window.addEventListener("keydown",by,!0),window.addEventListener("keyup",My,!0);function WT(){let G=nt.clientHeight||window.innerHeight;return 30*Math.tan(Hv.degToRad(Ot.fov)/2)/Math.max(G,1)*1.25}function Ey(G,k){let Tt=WT();R.current.mode="drag",R.current.nudgeX+=G*Tt,R.current.nudgeY+=-k*Tt,R.current.dragVX+=G*Tt*3,R.current.dragVY+=-k*Tt*3}let Ty=(G)=>G instanceof Element&&G.closest("button")!=null,ss=null,lo=0,co=0,wy=(G)=>{if(L(),Ty(G.target)||ss==="touch")return;ss="pointer",lo=G.clientX,co=G.clientY},Ay=(G)=>{if(ss==="pointer"){let k=G.clientX-lo,Tt=G.clientY-co;lo=G.clientX,co=G.clientY,Ey(k,Tt);return}if(G.pointerType==="mouse"&&G.buttons===0&&h.current==="playing"){let k=nt.clientWidth||window.innerWidth,Tt=nt.clientHeight||window.innerHeight,zt=G.clientX/Math.max(k,1)*2-1,Lt=-(G.clientY/Math.max(Tt,1)*2-1);R.current.mouseTarget={x:fn(zt*Oi.x*1.05,-Oi.x,Oi.x),y:fn(ai+Lt*5.6,Oi.yMin,Oi.yMax)},R.current.mode="mouse"}},Wu=()=>{if(ss==="pointer")ss=null};window.addEventListener("pointerdown",wy),window.addEventListener("pointermove",Ay),window.addEventListener("pointerup",Wu),window.addEventListener("pointercancel",Wu);let kl=null,Ry=(G)=>{if(L(),ss!==null||Ty(G.target))return;let k=G.changedTouches[0];if(!k)return;ss="touch",kl=k.identifier,lo=k.clientX,co=k.clientY},Cy=(G)=>{if(ss!=="touch")return;for(let k=0;k<G.changedTouches.length;k++){let Tt=G.changedTouches[k];if(!Tt||Tt.identifier!==kl)continue;if(h.current==="playing")G.preventDefault();Ey(Tt.clientX-lo,Tt.clientY-co),lo=Tt.clientX,co=Tt.clientY}},Xu=(G)=>{if(ss!=="touch")return;for(let k=0;k<G.changedTouches.length;k++)if(G.changedTouches[k]?.identifier===kl)ss=null,kl=null};window.addEventListener("touchstart",Ry,{passive:!0}),window.addEventListener("touchmove",Cy,{passive:!1}),window.addEventListener("touchend",Xu),window.addEventListener("touchcancel",Xu);let Ny=()=>{ss=null,kl=null,R.current.keys.clear(),R.current.btn={left:!1,right:!1,up:!1,down:!1}};window.addEventListener("blur",Ny);let Dy=(G)=>{p(G.message||"Something glitched in the render loop.")};window.addEventListener("error",Dy);function Ly(){let G=nt.clientWidth||window.innerWidth,k=nt.clientHeight||window.innerHeight;gt.setSize(G,k),Ot.aspect=G/k,Ot.updateProjectionMatrix()}Ly();let Uy=new ResizeObserver(Ly);if(Uy.observe(nt),document.fonts)document.fonts.load("700 20px Orbitron").catch(()=>{return});Pi(-110),Pi(-190);let np=0,Oy=performance.now();function Iy(G){try{let k=Math.min((G-Oy)/1000,0.05);Oy=G,Et+=k;let Tt=h.current,zt=Tt==="playing",Lt=zt?Vt:Tt==="ready"?11:Tt==="over"?Vt*0.1:0,ne=Ct?0.72:0.72+Math.sin(Et*0.055)*0.13;if(ri.uTime.value=Ct?0:Et,lt.setHSL(ne,0.7,0.032),Dt.color.setHSL(ne,0.65,0.045),Ht.color.setHSL((ne-0.18+1)%1,0.75,0.32),Yt.color.setHSL((ne+0.12)%1,0.7,0.3),dn.color.setHSL((ne-0.2+1)%1,0.85,0.42),Hl.color.setHSL((ne-0.2+1)%1,0.9,0.55),vs.color.setHSL(0.09+Math.sin(Et*0.055)*0.03,0.95,0.55),Rn.color.setHSL((ne-0.2+1)%1,0.95,0.62),Zt.color.setHSL((ne-0.1+1)%1,0.85,0.6),W.opacity=0.62+Math.sin(Et*0.7)*0.14,ct.opacity=0.42+Math.sin(Et*0.9+1.7)*0.12,zt){let xt=Math.min(0.13+Mt*0.000055+(he-1)*0.028,0.33)*(Ct?0.4:1);Xn=gs(Xn,xt,0.2,k),ee=Math.min(0.26+(he-1)*0.02,0.42),$n+=ee*k}else if(Tt==="ready")Xn=gs(Xn,Ct?0:0.045,0.4,k),ee=0.22,$n+=ee*k;$e=Xn*Math.sin($n),Ps=Xn*Math.cos($n)*ee,U.rotation.z=$e;let _e=Math.cos($e),ie=Math.sin($e);if(zt){Vt=Math.min(30+Mt*0.009+(he-1)*1.6,78),Mt+=Lt*k*1.7,ye+=Lt*k,be+=Lt*k;let xt=Math.floor(Mt/OU)+1;if(xt!==he)he=xt,yy(`SECTION ${he} — FASTER`),pt(),jt+=100;let At=Math.max(0.95,1.45-he*0.04);if(be>Vt*At){if(be=0,Gu(PT),Math.random()<0.4)Pi(PT-30,{targetX:J.x+cr()*5,targetY:J.y+cr()*5})}if(xy(k),_i&&E&&Ae)_i.frequency.value=42+Vt*0.45,E.gain.value=0.018+Vt/78*0.016;if(En+=k,En>0.12)En=0,i({score:Math.floor(Mt)+jt,section:he,speed:Math.round(Vt*3.6),distance:Math.floor(Mt)})}else if(Tt==="ready")xy(k);let ze=Ct?0:Math.sin(Et*1.6)*(zt?0.035:0.09);Ft.position.set(gs(Ft.position.x,fn(-J.vx*0.012,-0.3,0.3),4,k),-2.15+ze,-5.6),li=gs(li,fn(-J.vx*0.02,-0.55,0.55),4.5,k),dr=gs(dr,fn(J.vy*0.013,-0.3,0.3),4.5,k),Vu=gs(Vu,fn(-J.vx*0.01,-0.32,0.32),4.5,k),Ft.rotation.set(dr,Vu,li);let tn=(zt?0.7+fn((Vt-30)/48,0,1)*0.7:0.5)*(Ct?1:1+Math.sin(Et*13)*0.06);Pn.scale.set(1,tn,1),Nn.scale.setScalar(0.9+tn*0.3),Pn.material.color.setHSL((ne-0.2+1)%1,0.95,0.55);let He=Ot.aspect||1,de=(He>=1.2?68:He<=0.6?92:68+(1.2-He)*40)+(zt?fn((Vt-30)/48,0,1)*5:0);if(Je=gs(Je,de,1.6,k),Math.abs(Ot.fov-Je)>0.01)Ot.fov=Je,Ot.updateProjectionMatrix();St.position.x=mn.update(J.x,0.2,k),St.position.y=oi.update(J.y,0.2,k),St.position.z=ve,Ue=gs(Ue,zt?fn(-J.vx*0.0045-Ps*0.16,-0.18,0.18):0,3.5,k);let ci=0,ys=0,qu=0;if(ke>0)ke=Math.max(0,ke-k*1.1),ci=(Math.random()-0.5)*ke*0.5,ys=(Math.random()-0.5)*ke*0.5,qu=(Math.random()-0.5)*ke*0.08;if(St.position.x+=ci,St.position.y+=ys,Ot.lookAt(J.x+J.vx*0.1,J.y+J.vy*0.06,-40),Ot.rotateZ(Ue+qu),(zt||Tt==="ready")&&!Ct){ur+=k*80;while(ur>=1){ur-=1,hr=-hr;let xt=vi;vi=(vi+1)%Ut,Rt[xt*3]=St.position.x+hr*0.75+Ft.position.x,Rt[xt*3+1]=St.position.y-2.11+ze,Rt[xt*3+2]=-3.7,Wt[xt*3]=hr*0.5-J.vx*0.12,Wt[xt*3+1]=-0.5-J.vy*0.1,Wt[xt*3+2]=Lt*0.92+2.5,rt.setHSL((ne-0.2+(hr>0?0:0.35)+1)%1,0.95,0.62),It[xt*3]=rt.r,It[xt*3+1]=rt.g,It[xt*3+2]=rt.b,yt[xt]=1}}for(let xt=0;xt<Ut;xt++){if((yt[xt]??0)<=0)continue;yt[xt]=Math.max(0,(yt[xt]??0)-k*1.15);let At=yt[xt]??0;Rt[xt*3]=(Rt[xt*3]??0)+(Wt[xt*3]??0)*k,Rt[xt*3+1]=(Rt[xt*3+1]??0)+(Wt[xt*3+1]??0)*k,Rt[xt*3+2]=(Rt[xt*3+2]??0)+(Wt[xt*3+2]??0)*k;let Fn=At*At;if(_t[xt*3]=(It[xt*3]??0)*Fn,_t[xt*3+1]=(It[xt*3+1]??0)*Fn,_t[xt*3+2]=(It[xt*3+2]??0)*Fn,At<=0)Rt[xt*3+1]=-999}me.getAttribute("position").needsUpdate=!0,me.getAttribute("color").needsUpdate=!0,vt.position.z=ye%3,Se.position.z=ye%3;let Vl=ft.getAttribute("position");for(let xt=0;xt<I;xt++){let At=Vl.getZ(xt)+Lt*k*0.32;if(At>6)At-=386;Vl.setZ(xt,At)}Vl.needsUpdate=!0;let Wl=ot.getAttribute("position");for(let xt=0;xt<ut;xt++){let At=Wl.getZ(xt)+Lt*k*(Y[xt]??1);if(At>6)At-=276,Wl.setX(xt,(Math.random()-0.5)*34),Wl.setY(xt,-2+Math.random()*18);Wl.setZ(xt,At)}Wl.needsUpdate=!0;for(let xt of w){if(xt.mesh.position.z+=Lt*k,xt.mesh.position.z>10)xt.mesh.position.z-=384;let At=Ct?1:1+Math.sin(Et*1.5+xt.phase)*0.035;xt.mesh.scale.set(1.38*At,0.82*At,1),xt.mat.color.setHSL((ne-0.08+xt.phase*0.03+1)%1,0.9,0.58),xt.mat.opacity=0.2+(Ct?0:Math.sin(Et*1.5+xt.phase)*0.08)}for(let xt of zl)if(xt.group.position.z+=Lt*k,xt.group.position.z>12.5)xt.group.position.z-=432,xt.passed=!1;for(let xt=Ii.length-1;xt>=0;xt--){let At=Ii[xt];if(!At)continue;At.group.position.z+=Lt*k,At.group.rotation.y+=At.spin*k;{let Pe=Math.sin(Et*0.85+At.wobbleSeed)*0.18;At.group.position.x=At.ax*_e-(At.ay+Pe*0.2)*ie,At.group.position.y=ai+At.ax*ie+(At.ay+Pe*0.2)*_e}if(At.glow.position.copy(At.group.position),At.t<1){At.t=Math.min(1,At.t+k/2.4);let Pe=At.t,Fi=1-Math.pow(1-Pe,3);At.group.scale.setScalar(At.baseScale*(0.22+0.78*Fi)),At.mats.forEach((Yu)=>{Yu.opacity=Fi});let ip=At.glow.material;if(ip.opacity=0.4*Math.sin(Math.min(Pe*1.1,1)*Math.PI),At.glow.scale.setScalar(At.radius*(5.2-1.6*Fi)),At.t>=1)At.mats.forEach((Yu)=>{Yu.opacity=1,Yu.transparent=!1})}else{let Pe=At.glow.material;Pe.opacity=gs(Pe.opacity,0.05,2,k),At.glow.scale.setScalar(At.radius*3.6)}let Fn=At.group.position.z;if(Fn>-0.6){let Pe=fn(1-(Fn+0.6)/1.9,0,1);At.mats.forEach((Fi)=>{Fi.transparent=!0,Fi.opacity=Pe}),At.glow.material.opacity*=Pe}if(zt&&!At.passed&&Fn>1.4){At.passed=!0;let Pe=At.group.position.x-J.x,Fi=At.group.position.y-J.y;if(Math.sqrt(Pe*Pe+Fi*Fi)<At.radius+2.4)jt+=50,o(Date.now()),Nt()}if(zt&&Fn>-2.6&&Fn<2.6&&At.t>0.55){let Pe=At.group.position.x-J.x,Fi=At.group.position.y-J.y;if(Math.sqrt(Pe*Pe+Fi*Fi)<At.radius*0.86+0.65)GT(At)}if(Fn>2.6)oo(At),Ii.splice(xt,1)}for(let xt=fr.length-1;xt>=0;xt--){let At=fr[xt];if(!At)continue;At.life-=k*1.1;let Fn=At.points.geometry.getAttribute("position");for(let Pe=0;Pe<Fn.count;Pe++)Fn.setXYZ(Pe,Fn.getX(Pe)+(At.vel[Pe*3]??0)*k,Fn.getY(Pe)+(At.vel[Pe*3+1]??0)*k,Fn.getZ(Pe)+(At.vel[Pe*3+2]??0)*k+Lt*k);if(Fn.needsUpdate=!0,At.points.material.opacity=Math.max(At.life,0),At.life<=0)q.remove(At.points),At.points.geometry.dispose(),At.points.material.dispose(),fr.splice(xt,1)}gt.render(q,Ot)}catch(k){p(k instanceof Error?k.message:"Render loop error.")}finally{np=requestAnimationFrame(Iy)}}return np=requestAnimationFrame(Iy),()=>{if(cancelAnimationFrame(np),Uy.disconnect(),window.removeEventListener("keydown",by,!0),window.removeEventListener("keyup",My,!0),window.removeEventListener("error",Dy),window.removeEventListener("pointerdown",wy),window.removeEventListener("pointermove",Ay),window.removeEventListener("pointerup",Wu),window.removeEventListener("pointercancel",Wu),window.removeEventListener("touchstart",Ry),window.removeEventListener("touchmove",Cy),window.removeEventListener("touchend",Xu),window.removeEventListener("touchcancel",Xu),window.removeEventListener("blur",Ny),F(),xi)clearTimeout(xi);for(let G of[...Ii])oo(G);if(gt.dispose(),gt.domElement.parentElement===nt)nt.removeChild(gt.domElement)}},[]),Si(()=>{},[f]);let ht=Math.max(A,y?.isBest?y.score:0),Z=r>0&&Date.now()-r<900;return Me("div",{className:"game-no-select fixed inset-0 overflow-hidden bg-[#05060f] text-[#eef6ff]",style:{height:"100dvh"},children:[Pt("div",{ref:g,className:"absolute inset-0 cursor-crosshair","aria-label":"Flight view — move mouse, drag, or use WASD to steer",role:"img"}),Pt("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse at center, transparent 52%, rgba(2,4,16,0.55) 100%)"}}),l&&Pt("div",{className:"pointer-events-none absolute inset-0 bg-[#ff2a2a]/20"}),Z&&Pt("div",{className:"pointer-events-none absolute inset-0 border-2 border-[#ffb020]/35"}),Me("div",{className:"pointer-events-none absolute inset-x-0 top-0 pt-safe",children:[Me("div",{className:"flex items-start justify-between gap-2 px-3 pt-2 sm:px-5",children:[Me("div",{className:"min-w-[92px] bg-[#0e1226]/80 px-3 py-1.5 backdrop-blur-sm border border-[#1e2a4a]",children:[Pt("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SCORE"}),Pt("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:n.score.toLocaleString()}),Me("div",{className:"mt-0.5 text-[10px] text-[#8b9bb4] tabular-nums",children:["BEST ",ht.toLocaleString()]})]}),Pt("div",{className:"flex flex-col items-center",children:Me("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-center backdrop-blur-sm border border-[#1e2a4a]",children:[Pt("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SECTION"}),Pt("div",{className:"font-display text-xl font-bold leading-none text-[#00e5ff] tabular-nums",children:n.section})]})}),Me("div",{className:"flex min-w-[92px] flex-col items-end gap-1.5",children:[Me("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-right backdrop-blur-sm border border-[#1e2a4a]",children:[Pt("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"VELOCITY"}),Me("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:[t==="playing"?n.speed:0,Pt("span",{className:"ml-1 text-[10px] text-[#8b9bb4]",children:"KM/H"})]})]}),Me("div",{className:"flex gap-1.5",children:[Pt("button",{type:"button","aria-label":f?"Unmute sound":"Mute sound",onClick:()=>d((X)=>!X),className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:f?"\uD83D\uDD07":"\uD83D\uDD0A"}),(t==="playing"||t==="paused")&&Pt("button",{type:"button","aria-label":t==="paused"?"Resume game":"Pause game",onClick:N,className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:t==="paused"?"▶":"❚❚"})]})]})]}),s&&Pt("div",{className:"mt-2 text-center",children:Pt("span",{className:"font-display inline-block bg-[#05060f]/70 px-4 py-1.5 text-sm font-bold tracking-[0.22em] text-[#ffb020]",children:s})})]}),t==="playing"&&Pt("div",{className:"absolute bottom-0 left-0 z-30 pb-safe",children:Me("div",{className:"grid grid-cols-3 gap-1.5 p-3",style:{width:184},children:[Pt("div",{}),Pt($d,{label:"Move up",glyph:"▲",onPress:()=>z("up"),onRelease:()=>Q("up",!1)}),Pt("div",{}),Pt($d,{label:"Move left",glyph:"◀",onPress:()=>z("left"),onRelease:()=>Q("left",!1)}),Pt($d,{label:"Move down",glyph:"▼",onPress:()=>z("down"),onRelease:()=>Q("down",!1)}),Pt($d,{label:"Move right",glyph:"▶",onPress:()=>z("right"),onRelease:()=>Q("right",!1)})]})}),t==="playing"&&Pt("div",{className:"pointer-events-none absolute bottom-0 right-0 hidden pb-safe sm:block",children:Pt("p",{className:"p-4 text-[11px] tracking-wider text-[#8b9bb4]",children:"MOUSE · DRAG · WASD / ARROWS TO STEER"})}),t==="ready"&&Pt("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:Me("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#00e5ff]/35 bg-[#05060f]/88 px-5 py-4 backdrop-blur-md",children:[Me("h1",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-white",children:["MINEFIELD ",Pt("span",{className:"text-[#00e5ff]",children:"FLYER"})]}),Pt("p",{className:"mt-2 text-center text-[13px] leading-snug text-[#b8c7de]",children:"A fast psychedelic flight through an endless field of materializing junk — giant chairs, yetis, mega semiconductors. Waves of objects fade in around your lane with one way through, and the speed keeps climbing. Keep moving — one hit ends the run."}),Pt("button",{type:"button","aria-label":"Start flight",onClick:j,className:"font-display mt-3.5 w-full bg-[#00e5ff] py-3 text-base font-bold tracking-[0.2em] text-[#04121a] active:bg-[#7df3ff]",children:"▶ START FLIGHT"}),Pt("p",{className:"mt-2.5 text-center text-[11px] text-[#8b9bb4]",children:"Move your mouse, drag, WASD / arrow keys, or the on-screen pad to steer · Near misses +50 · Section clear +100"}),A>0&&Me("p",{className:"font-display mt-1.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",A.toLocaleString()]}),v.length>0&&Me("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Pt("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Pt("ul",{className:"mt-1 space-y-0.5",children:v.slice(0,3).map((X,nt)=>Me("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[Me("span",{children:["#",nt+1," · Section ",X.section]}),Pt("span",{className:"font-display font-bold",children:X.score.toLocaleString()})]},X.id))})]})]})}),t==="paused"&&Pt("div",{className:"absolute inset-0 flex items-center justify-center bg-[#05060f]/60",children:Me("div",{className:"w-[min(88vw,320px)] border border-[#1e2a4a] bg-[#05060f]/92 px-5 py-5 text-center backdrop-blur-md",children:[Pt("p",{className:"font-display text-xl font-bold tracking-[0.2em]",children:"PAUSED"}),Pt("button",{type:"button","aria-label":"Resume flight",onClick:N,className:"font-display mt-4 w-full bg-[#00e5ff] py-3 font-bold tracking-[0.18em] text-[#04121a]",children:"▶ RESUME"}),Pt("button",{type:"button","aria-label":"Restart run",onClick:j,className:"font-display mt-2 w-full border border-[#1e2a4a] py-3 font-bold tracking-[0.18em] text-[#cfe6ff]",children:"RESTART RUN"})]})}),t==="over"&&Pt("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:Me("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#ff2a6d]/45 bg-[#05060f]/90 px-5 py-4 backdrop-blur-md",children:[Pt("h2",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-[#ff2a6d]",children:"WRECKED"}),y?.isBest&&Pt("p",{className:"font-display mt-1 text-center text-sm font-bold tracking-[0.2em] text-[#ffb020]",children:"★ NEW HIGH SCORE ★"}),Me("div",{className:"mt-3 grid grid-cols-3 gap-2 text-center",children:[Me("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Pt("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SCORE"}),Pt("div",{className:"font-display text-lg font-bold tabular-nums",children:(y?.score??n.score).toLocaleString()})]}),Me("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Pt("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"DISTANCE"}),Me("div",{className:"font-display text-lg font-bold tabular-nums",children:[(y?.distance??n.distance).toLocaleString(),"m"]})]}),Me("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Pt("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SECTION"}),Pt("div",{className:"font-display text-lg font-bold tabular-nums",children:y?.section??n.section})]})]}),ht>0&&Me("p",{className:"font-display mt-2.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",ht.toLocaleString()]}),Pt("button",{type:"button","aria-label":"Fly again",onClick:j,className:"font-display mt-3.5 w-full bg-[#ff2a6d] py-3 text-base font-bold tracking-[0.2em] text-white active:bg-[#ff5c8f]",children:"↻ FLY AGAIN"}),v.length>0&&Me("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Pt("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Pt("ul",{className:"mt-1 space-y-0.5",children:v.slice(0,5).map((X,nt)=>Me("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[Me("span",{children:["#",nt+1," · Section ",X.section," · ",X.distance.toLocaleString(),"m"]}),Pt("span",{className:"font-display font-bold",children:X.score.toLocaleString()})]},X.id))})]})]})}),u&&Me("div",{className:"absolute inset-x-3 top-20 border border-[#ff2a6d] bg-[#2a0a18]/95 px-4 py-3 text-sm text-white",role:"alert",children:[u,Pt("button",{type:"button","aria-label":"Dismiss error",onClick:()=>p(""),className:"ml-3 underline",children:"Dismiss"})]})]})}var zT=document.querySelector("[data-generated-space-root]");if(!zT)throw Error("missing generated space root element");fg(zT).render(Pt(gp,{children:Pt(_p,{client:ei,children:Pt("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:Pt(BT,{})})})}));
