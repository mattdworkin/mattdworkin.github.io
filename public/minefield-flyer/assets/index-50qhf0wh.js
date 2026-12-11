var zE=Object.defineProperty;var HE=(t,e,n)=>{for(var i in e)zE(t,i,{get:e[i],set:n[i],enumerable:!0,configurable:!0})};var lr={};HE(lr,{unstable_now:()=>es,unstable_IdlePriority:()=>Fu,unstable_ImmediatePriority:()=>Bu,unstable_LowPriority:()=>zu,unstable_NormalPriority:()=>cr,unstable_Profiling:()=>jy,unstable_UserBlockingPriority:()=>Hu,unstable_cancelCallback:()=>Gu,unstable_forceFrameRate:()=>$y,unstable_getCurrentPriorityLevel:()=>ku,unstable_next:()=>t_,unstable_requestPaint:()=>Vu,unstable_runWithPriority:()=>e_,unstable_scheduleCallback:()=>ur,unstable_shouldYield:()=>Wu,unstable_wrapCallback:()=>n_},{unstable_now:(TI)=>es=TI,unstable_IdlePriority:(TI)=>Fu=TI,unstable_ImmediatePriority:(TI)=>Bu=TI,unstable_LowPriority:(TI)=>zu=TI,unstable_NormalPriority:(TI)=>cr=TI,unstable_Profiling:(TI)=>jy=TI,unstable_UserBlockingPriority:(TI)=>Hu=TI,unstable_cancelCallback:(TI)=>Gu=TI,unstable_forceFrameRate:(TI)=>$y=TI,unstable_getCurrentPriorityLevel:(TI)=>ku=TI,unstable_next:(TI)=>t_=TI,unstable_requestPaint:(TI)=>Vu=TI,unstable_runWithPriority:(TI)=>e_=TI,unstable_scheduleCallback:(TI)=>ur=TI,unstable_shouldYield:(TI)=>Wu=TI,unstable_wrapCallback:(TI)=>n_=TI});var Ni=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var GE=class extends Ni{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},to=new GE;var kE={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},VE=class{#t=kE;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},hs=new VE;function zv(t){setTimeout(t,0)}var Rd=typeof window>"u"||"Deno"in globalThis;function nn(){}function kv(t,e){return typeof t==="function"?t(e):t}function Nl(t){return typeof t==="number"&&t>=0&&t!==1/0}function Su(t,e){return Math.max(t+(e||0)-Date.now(),0)}function $i(t,e){return typeof t==="function"?t(e):t}function ei(t,e){return typeof t==="function"?t(e):t}function bu(t,e){let{type:n="all",exact:i,fetchStatus:s,predicate:a,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==Dl(r,e.options))return!1}else if(!sr(e.queryKey,r))return!1}if(n!=="all"){let l=e.isActive();if(n==="active"&&!l)return!1;if(n==="inactive"&&l)return!1}if(typeof o==="boolean"&&e.isStale()!==o)return!1;if(s&&s!==e.state.fetchStatus)return!1;if(a&&!a(e))return!1;return!0}function Mu(t,e){let{exact:n,status:i,predicate:s,mutationKey:a}=t;if(a){if(!e.options.mutationKey)return!1;if(n){if(fs(e.options.mutationKey)!==fs(a))return!1}else if(!sr(e.options.mutationKey,a))return!1}if(i&&e.state.status!==i)return!1;if(s&&!s(e))return!1;return!0}function Dl(t,e){return(e?.queryKeyHashFn||fs)(t)}function fs(t){return JSON.stringify(t,(e,n)=>Ad(n)?Object.keys(n).sort().reduce((i,s)=>(i[s]=n[s],i),{}):n)}function sr(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>sr(t[n],e[n]));return!1}var WE=Object.prototype.hasOwnProperty;function Cd(t,e,n=0){if(t===e)return t;if(n>500)return e;let i=Hv(t)&&Hv(e);if(!i&&!(Ad(t)&&Ad(e)))return e;let a=(i?t:Object.keys(t)).length,r=i?e:Object.keys(e),o=r.length,l=i?Array(o):{},c=0;for(let f=0;f<o;f++){let d=i?f:r[f],u=t[d],p=e[d];if(u===p){if(l[d]=u,i?f<a:WE.call(t,d))c++;continue}if(u===null||p===null||typeof u!=="object"||typeof p!=="object"){l[d]=p;continue}let y=Cd(u,p,n+1);if(l[d]=y,y===u)c++}return a===o&&c===a?t:l}function eo(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let n in t)if(t[n]!==e[n])return!1;return!0}function Hv(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Ad(t){if(!Gv(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!Gv(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function Gv(t){return Object.prototype.toString.call(t)==="[object Object]"}function Vv(t){return new Promise((e)=>{hs.setTimeout(e,t)})}function Ll(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return Cd(t,e);return e}function Wv(t,e,n=0){let i=[...t,e];return n&&i.length>n?i.slice(1):i}function Xv(t,e,n=0){let i=[e,...t];return n&&i.length>n?i.slice(0,-1):i}var no=Symbol();function Eu(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===no)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function io(t,e){if(typeof t==="function")return t(...e);return!!t}function qv(t,e,n){let i=!1,s;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(s??=e(),i)return s;if(i=!0,s.aborted)n();else s.addEventListener("abort",n,{once:!0});return s}}),t}var ds=(()=>{let t=()=>Rd;return{isServer(){return t()},setIsServer(e){t=e}}})();function Ul(){let t,e,n=new Promise((s,a)=>{t=s,e=a});n.status="pending",n.catch(()=>{});function i(s){Object.assign(n,s),delete n.resolve,delete n.reject}return n.resolve=(s)=>{i({status:"fulfilled",value:s}),t(s)},n.reject=(s)=>{i({status:"rejected",reason:s}),e(s)},n}var Yv=zv;function XE(){let t=[],e=0,n=(o)=>{o()},i=(o)=>{o()},s=Yv,a=(o)=>{if(e)t.push(o);else s(()=>{n(o)})},r=()=>{let o=t;if(t=[],o.length)s(()=>{i(()=>{o.forEach((l)=>{n(l)})})})};return{batch:(o)=>{let l;e++;try{l=o()}finally{if(e--,!e)r()}return l},batchCalls:(o)=>(...l)=>{a(()=>{o(...l)})},schedule:a,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{i=o},setScheduler:(o)=>{s=o}}}var Ae=XE();var qE=class extends Ni{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},so=new qE;function YE(t){return Math.min(1000*2**t,30000)}function Nd(t){return(t??"online")==="online"?so.isOnline():!0}var Tu=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function wu(t){let e=!1,n=0,i,s=Ul(),a=()=>s.status!=="pending",r=(b)=>{if(!a()){let g=new Tu(b);u(g),t.onCancel?.(g)}},o=()=>{e=!0},l=()=>{e=!1},c=()=>to.isFocused()&&(t.networkMode==="always"||so.isOnline())&&t.canRun(),f=()=>Nd(t.networkMode)&&t.canRun(),d=(b)=>{if(!a())i?.(),s.resolve(b)},u=(b)=>{if(!a())i?.(),s.reject(b)},p=()=>new Promise((b)=>{i=(g)=>{if(a()||c())b(g)},t.onPause?.()}).then(()=>{if(i=void 0,!a())t.onContinue?.()}),y=()=>{if(a())return;let b,g=n===0?t.initialPromise:void 0;try{b=g??t.fn()}catch(h){b=Promise.reject(h)}Promise.resolve(b).then(d).catch((h)=>{if(a())return;let m=t.retry??(ds.isServer()?0:3),_=t.retryDelay??YE,x=typeof _==="function"?_(n,h):_,T=m===!0||typeof m==="number"&&n<m||typeof m==="function"&&m(n,h);if(e||!T){u(h);return}n++,t.onFail?.(n,h),Vv(x).then(()=>c()?void 0:p()).then(()=>{if(e)u(h);else y()})})};return{promise:s,status:()=>s.status,cancel:r,continue:()=>(i?.(),s),cancelRetry:o,continueRetry:l,canStart:f,start:()=>{if(f())y();else p().then(y);return s}}}var Au=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Nl(this.gcTime))this.#t=hs.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(ds.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)hs.clearTimeout(this.#t),this.#t=void 0}};function Qv(t){return{onFetch:(e,n)=>{let i=e.options,s=e.fetchOptions?.meta?.fetchMore?.direction,a=e.state.data?.pages||[],r=e.state.data?.pageParams||[],o={pages:[],pageParams:[]},l=0,c=async()=>{let f=!1,d=(y)=>{qv(y,()=>e.signal,()=>f=!0)},u=Eu(e.options,e.fetchOptions),p=async(y,b,g)=>{if(f)return Promise.reject(e.signal.reason);if(b==null&&y.pages.length)return Promise.resolve(y);let m=(()=>{let A={client:e.client,queryKey:e.queryKey,pageParam:b,direction:g?"backward":"forward",meta:e.options.meta};return d(A),A})(),_=await u(m),{maxPages:x}=e.options,T=g?Xv:Wv;return{pages:T(y.pages,_,x),pageParams:T(y.pageParams,b,x)}};if(s&&a.length){let y=s==="backward",b=y?ZE:Zv,g={pages:a,pageParams:r},h=b(i,g);o=await p(g,h,y)}else{let y=t??a.length;do{let b=l===0?r[0]??i.initialPageParam:Zv(i,o);if(l>0&&b==null)break;o=await p(o,b),l++}while(l<y)}return o};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function Zv(t,{pages:e,pageParams:n}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,n[i],n):void 0}function ZE(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var jv=class extends Au{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t){super();this.#r=!1,this.#o=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#a=t.client,this.#i=this.#a.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=Kv(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#s?.promise}setOptions(t){if(this.options={...this.#o,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Kv(this.options);if(e.data!==void 0)this.setState(Jv(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#i.remove(this)}setData(t,e){let n=Ll(this.state.data,t,this.options);return this.#l({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#l({type:"setState",state:t})}cancel(t){let e=this.#s?.promise;return this.#s?.cancel(t),e?e.then(nn).catch(nn):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>ei(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===no||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>$i(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!Su(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#s?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#s?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#i.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#s)if(this.#r||this.#u())this.#s.cancel({revert:!0});else this.#s.cancelRetry();this.scheduleGc()}this.#i.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#u(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#l({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#s?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#s)return this.#s.continueRetry(),this.#s.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let l=this.observers.find((c)=>c.options.queryFn);if(l)this.setOptions(l.options)}let n=new AbortController,i=(l)=>{Object.defineProperty(l,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},s=()=>{let l=Eu(this.options,e),f=(()=>{let d={client:this.#a,queryKey:this.queryKey,meta:this.meta};return i(d),d})();if(this.#r=!1,this.options.persister)return this.options.persister(l,f,this);return l(f)},r=(()=>{let l={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#a,state:this.state,fetchFn:s};return i(l),l})();if((this.#t==="infinite"?Qv(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#l({type:"fetch",meta:r.fetchOptions?.meta});this.#s=wu({initialPromise:e?.initialPromise,fn:r.fetchFn,onCancel:(l)=>{if(l instanceof Tu&&l.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(l,c)=>{this.#l({type:"failed",failureCount:l,error:c})},onPause:()=>{this.#l({type:"pause"})},onContinue:()=>{this.#l({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let l=await this.#s.start();if(l===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(l),this.#i.config.onSuccess?.(l,this),this.#i.config.onSettled?.(l,this.state.error,this),l}catch(l){if(l instanceof Tu){if(l.silent)return this.#s.promise;else if(l.revert){if(this.state.data===void 0)throw l;return this.state.data}}throw this.#l({type:"error",error:l}),this.#i.config.onError?.(l,this),this.#i.config.onSettled?.(this.state.data,l,this),l}finally{this.scheduleGc()}}#l(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...Dd(n.data,this.options),fetchMeta:t.meta??null};case"success":let i={...n,...Jv(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?i:void 0,i;case"error":let s=t.error;return{...n,error:s,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),Ae.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#i.notify({query:this,type:"updated",action:t})})}};function Dd(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Nd(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Jv(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Kv(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,i=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?i??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var Ud=class extends Ni{constructor(t,e){super();this.options=e,this.#t=t,this.#r=null,this.#o=Ul(),this.bindMethods(),this.setOptions(e)}#t;#e=void 0;#n=void 0;#i=void 0;#a;#s;#o;#r;#u;#l;#p;#h;#f;#c;#m=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#e.addObserver(this),$v(this.#e,this.options))this.#d();else this.updateResult();this.#_()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return Ld(this.#e,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Ld(this.#e,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#x(),this.#S(),this.#e.removeObserver(this)}setOptions(t){let e=this.options,n=this.#e;if(this.options=this.#t.defaultQueryOptions(t),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof ei(this.options.enabled,this.#e)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#b(),this.#e.setOptions(this.options),e._defaulted&&!eo(this.options,e))this.#t.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#e,observer:this});let i=this.hasListeners();if(i&&ty(this.#e,n,this.options,e))this.#d();if(this.updateResult(),i&&(this.#e!==n||ei(this.options.enabled,this.#e)!==ei(e.enabled,this.#e)||$i(this.options.staleTime,this.#e)!==$i(e.staleTime,this.#e)))this.#g();let s=this.#v();if(i&&(this.#e!==n||ei(this.options.enabled,this.#e)!==ei(e.enabled,this.#e)||s!==this.#c))this.#y(s)}getOptimisticResult(t){let e=this.#t.getQueryCache().build(this.#t,t),n=this.createResult(e,t);if(JE(this,n))this.#i=n,this.#s=this.options,this.#a=this.#e.state;return n}getCurrentResult(){return this.#i}trackResult(t,e){return new Proxy(t,{get:(n,i)=>{if(this.trackProp(i),e?.(i),i==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(n,i)}})}trackProp(t){this.#m.add(t)}getCurrentQuery(){return this.#e}refetch({...t}={}){return this.fetch({...t})}fetchOptimistic(t){let e=this.#t.defaultQueryOptions(t),n=this.#t.getQueryCache().build(this.#t,e);return n.fetch().then(()=>this.createResult(n,e))}fetch(t){return this.#d({...t,cancelRefetch:t.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#i))}#d(t){this.#b();let e=this.#e.fetch(this.options,t);if(!t?.throwOnError)e=e.catch(nn);return e}#g(){this.#x();let t=$i(this.options.staleTime,this.#e);if(ds.isServer()||this.#i.isStale||!Nl(t))return;let n=Su(this.#i.dataUpdatedAt,t)+1;this.#h=hs.setTimeout(()=>{if(!this.#i.isStale)this.updateResult()},n)}#v(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#e):this.options.refetchInterval)??!1}#y(t){if(this.#S(),this.#c=t,ds.isServer()||ei(this.options.enabled,this.#e)===!1||!Nl(this.#c)||this.#c===0)return;this.#f=hs.setInterval(()=>{if(this.options.refetchIntervalInBackground||to.isFocused())this.#d()},this.#c)}#_(){this.#g(),this.#y(this.#v())}#x(){if(this.#h!==void 0)hs.clearTimeout(this.#h),this.#h=void 0}#S(){if(this.#f!==void 0)hs.clearInterval(this.#f),this.#f=void 0}createResult(t,e){let n=this.#e,i=this.options,s=this.#i,a=this.#a,r=this.#s,l=t!==n?t.state:this.#n,{state:c}=t,f={...c},d=!1,u;if(e._optimisticResults){let M=this.hasListeners(),R=!M&&$v(t,e),U=M&&ty(t,n,e,i);if(R||U)f={...f,...Dd(c.data,t.options)};if(e._optimisticResults==="isRestoring")f.fetchStatus="idle"}let{error:p,errorUpdatedAt:y,status:b}=f;u=f.data;let g=!1;if(e.placeholderData!==void 0&&u===void 0&&b==="pending"){let M;if(s?.isPlaceholderData&&e.placeholderData===r?.placeholderData)M=s.data,g=!0;else M=typeof e.placeholderData==="function"?e.placeholderData(this.#p?.state.data,this.#p):e.placeholderData;if(M!==void 0)b="success",u=Ll(s?.data,M,e),d=!0}if(e.select&&u!==void 0&&!g)if(s&&u===a?.data&&e.select===this.#u)u=this.#l;else try{this.#u=e.select,u=e.select(u),u=Ll(s?.data,u,e),this.#l=u,this.#r=null}catch(M){this.#r=M}if(this.#r)p=this.#r,u=this.#l,y=Date.now(),b="error";let h=f.fetchStatus==="fetching",m=b==="pending",_=b==="error",x=m&&h,T=u!==void 0,v={status:b,fetchStatus:f.fetchStatus,isPending:m,isSuccess:b==="success",isError:_,isInitialLoading:x,isLoading:x,data:u,dataUpdatedAt:f.dataUpdatedAt,error:p,errorUpdatedAt:y,failureCount:f.fetchFailureCount,failureReason:f.fetchFailureReason,errorUpdateCount:f.errorUpdateCount,isFetched:t.isFetched(),isFetchedAfterMount:f.dataUpdateCount>l.dataUpdateCount||f.errorUpdateCount>l.errorUpdateCount,isFetching:h,isRefetching:h&&!m,isLoadingError:_&&!T,isPaused:f.fetchStatus==="paused",isPlaceholderData:d,isRefetchError:_&&T,isStale:Od(t,e),refetch:this.refetch,promise:this.#o,isEnabled:ei(e.enabled,t)!==!1};if(this.options.experimental_prefetchInRender){let M=v.data!==void 0,R=v.status==="error"&&!M,U=(J)=>{if(R)J.reject(v.error);else if(M)J.resolve(v.data)},C=()=>{let J=this.#o=v.promise=Ul();U(J)},B=this.#o;switch(B.status){case"pending":if(t.queryHash===n.queryHash)U(B);break;case"fulfilled":if(R||v.data!==B.value)C();break;case"rejected":if(!R||v.error!==B.reason)C();break}}return v}updateResult(){let t=this.#i,e=this.createResult(this.#e,this.options);if(this.#a=this.#e.state,this.#s=this.options,this.#a.data!==void 0)this.#p=this.#e;if(eo(e,t))return;this.#i=e;let n=()=>{if(!t)return!0;let{notifyOnChangeProps:i}=this.options,s=typeof i==="function"?i():i;if(s==="all"||!s&&!this.#m.size)return!0;let a=new Set(s??this.#m);if(this.options.throwOnError)a.add("error");return Object.keys(this.#i).some((r)=>{let o=r;return this.#i[o]!==t[o]&&a.has(o)})};this.#M({listeners:n()})}#b(){let t=this.#t.getQueryCache().build(this.#t,this.options);if(t===this.#e)return;let e=this.#e;if(this.#e=t,this.#n=t.state,this.hasListeners())e?.removeObserver(this),t.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#_()}#M(t){Ae.batch(()=>{if(t.listeners)this.listeners.forEach((e)=>{e(this.#i)});this.#t.getQueryCache().notify({query:this.#e,type:"observerResultsUpdated"})})}};function QE(t,e){return ei(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&ei(e.retryOnMount,t)===!1)}function $v(t,e){return QE(t,e)||t.state.data!==void 0&&Ld(t,e,e.refetchOnMount)}function Ld(t,e,n){if(ei(e.enabled,t)!==!1&&$i(e.staleTime,t)!=="static"){let i=typeof n==="function"?n(t):n;return i==="always"||i!==!1&&Od(t,e)}return!1}function ty(t,e,n,i){return(t!==e||ei(i.enabled,t)===!1)&&(!n.suspense||t.state.status!=="error")&&Od(t,n)}function Od(t,e){return ei(e.enabled,t)!==!1&&t.isStaleByTime($i(e.staleTime,t))}function JE(t,e){if(!eo(t.getCurrentResult(),e))return!0;return!1}var ey=class extends Au{#t;#e;#n;#i;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||Id(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#i?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#a({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#i=wu({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(a,r)=>{this.#a({type:"failed",failureCount:a,error:r})},onPause:()=>{this.#a({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let i=this.state.status==="pending",s=!this.#i.canStart();try{if(i)e();else{if(this.#a({type:"pending",variables:t,isPaused:s}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let r=await this.options.onMutate?.(t,n);if(r!==this.state.context)this.#a({type:"pending",context:r,variables:t,isPaused:s})}let a=await this.#i.start();return await this.#n.config.onSuccess?.(a,t,this.state.context,this,n),await this.options.onSuccess?.(a,t,this.state.context,n),await this.#n.config.onSettled?.(a,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(a,null,t,this.state.context,n),this.#a({type:"success",data:a}),a}catch(a){try{await this.#n.config.onError?.(a,t,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(a,t,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,a,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,a,t,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#a({type:"error",error:a}),a}finally{this.#n.runNext(this)}}#a(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),Ae.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function Id(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Ol=class extends Ni{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let i=new ey({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(i),i}add(t){this.#t.add(t);let e=Ru(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=Ru(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let i=n.indexOf(t);if(i!==-1)n.splice(i,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=Ru(t);if(typeof e==="string"){let i=this.#e.get(e)?.find((s)=>s.state.status==="pending");return!i||i===t}else return!0}runNext(t){let e=Ru(t);if(typeof e==="string")return this.#e.get(e)?.find((i)=>i!==t&&i.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){Ae.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Mu(e,n))}findAll(t={}){return this.getAll().filter((e)=>Mu(t,e))}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return Ae.batch(()=>Promise.all(t.map((e)=>e.continue().catch(nn))))}};function Ru(t){return t.options.scope?.id}var Pd=class extends Ni{#t;#e=void 0;#n;#i;constructor(t,e){super();this.#t=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;if(this.options=this.#t.defaultMutationOptions(t),!eo(this.options,e))this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#n,observer:this});if(e?.mutationKey&&this.options.mutationKey&&fs(e.mutationKey)!==fs(this.options.mutationKey))this.reset();else if(this.#n?.state.status==="pending")this.#n.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#n?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#s(t)}getCurrentResult(){return this.#e}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#a(),this.#s()}mutate(t,e){return this.#i=e,this.#n?.removeObserver(this),this.#n=this.#t.getMutationCache().build(this.#t,this.options),this.#n.addObserver(this),this.#n.execute(t)}#a(){let t=this.#n?.state??Id();this.#e={...t,isPending:t.status==="pending",isSuccess:t.status==="success",isError:t.status==="error",isIdle:t.status==="idle",mutate:this.mutate,reset:this.reset}}#s(t){Ae.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,n=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};if(t?.type==="success"){try{this.#i.onSuccess?.(t.data,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(t.data,null,e,n,i)}catch(s){Promise.reject(s)}}else if(t?.type==="error"){try{this.#i.onError?.(t.error,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(void 0,t.error,e,n,i)}catch(s){Promise.reject(s)}}}this.listeners.forEach((e)=>{e(this.#e)})})}};var ny=class extends Ni{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let i=e.queryKey,s=e.queryHash??Dl(i,e),a=this.get(s);if(!a)a=new jv({client:t,queryKey:i,queryHash:s,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(i)}),this.add(a);return a}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){Ae.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>bu(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>bu(t,n)):e}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var Fd=class{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t={}){this.#t=t.queryCache||new ny,this.#e=t.mutationCache||new Ol,this.#n=t.defaultOptions||{},this.#i=new Map,this.#a=new Map,this.#s=0}mount(){if(this.#s++,this.#s!==1)return;this.#o=to.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#r=so.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#s--,this.#s!==0)return;this.#o?.(),this.#o=void 0,this.#r?.(),this.#r=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),i=n.state.data;if(i===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime($i(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(i)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let i=n.data;return[e,i]})}setQueryData(t,e,n){let i=this.defaultQueryOptions({queryKey:t}),a=this.#t.get(i.queryHash)?.state.data,r=kv(e,a);if(r===void 0)return;return this.#t.build(this,i).setData(r,{...n,manual:!0})}setQueriesData(t,e,n){return Ae.batch(()=>this.#t.findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;Ae.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return Ae.batch(()=>(n.findAll(t).forEach((i)=>{i.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},i=Ae.batch(()=>this.#t.findAll(t).map((s)=>s.cancel(n)));return Promise.all(i).then(nn).catch(nn)}invalidateQueries(t,e={}){return Ae.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},i=Ae.batch(()=>this.#t.findAll(t).filter((s)=>!s.isDisabled()&&!s.isStatic()).map((s)=>{let a=s.fetch(void 0,n);if(!n.throwOnError)a=a.catch(nn);return s.state.fetchStatus==="paused"?Promise.resolve():a}));return Promise.all(i).then(nn)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime($i(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(nn).catch(nn)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(nn).catch(nn)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(so.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#i.set(fs(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((i)=>{if(sr(t,i.queryKey))Object.assign(n,i.defaultOptions)}),n}setMutationDefaults(t,e){this.#a.set(fs(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#a.values()],n={};return e.forEach((i)=>{if(sr(t,i.mutationKey))Object.assign(n,i.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Dl(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===no)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var KE=Symbol.for("react.strict_mode");var jE=Symbol.for("react.consumer"),$E=Symbol.for("react.context");var iy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tT=Object.assign,sy={};function Il(t,e,n){this.props=t,this.context=e,this.refs=sy,this.updater=n||iy}Il.prototype.isReactComponent={};Il.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Il.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ay(){}ay.prototype=Il.prototype;function ry(t,e,n){this.props=t,this.context=e,this.refs=sy,this.updater=n||iy}var Bd=ry.prototype=new ay;Bd.constructor=ry;tT(Bd,Il.prototype);Bd.isPureReactComponent=!0;var ar={H:null,A:null,T:null,S:null};var zd=KE;var Cu=ar;var rr=function(t){return t={$$typeof:$E,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:jE,_context:t},t};var ao=function(t,e){return ar.H.useCallback(t,e)},or=function(t){return ar.H.useContext(t)};var Di=function(t,e){return ar.H.useEffect(t,e)};var ts=function(t){return ar.H.useRef(t)},Bn=function(t){return ar.H.useState(t)},ro=function(t,e,n){return ar.H.useSyncExternalStore(t,e,n)};var Hd="19.2.5";var eT=Symbol.for("react.transitional.element");function oy(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var s in e)s!=="key"&&(n[s]=e[s])}else n=e;return e=n.ref,{$$typeof:eT,type:t,key:i,ref:e!==void 0?e:null,props:n}}var At=oy,oe=oy;var Gd=rr(void 0),Pl=(t)=>{let e=or(Gd);if(t)return t;if(!e)throw Error("No QueryClient set, use QueryClientProvider to set one");return e},kd=({client:t,children:e})=>(Di(()=>(t.mount(),()=>{t.unmount()}),[t]),At(Gd.Provider,{value:t,children:e}));function nT(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var iT=rr(nT()),ly=()=>or(iT);var cy=(t,e,n)=>{let i=n?.state.error&&typeof t.throwOnError==="function"?io(t.throwOnError,[n.state.error,n]):t.throwOnError;if(t.suspense||t.experimental_prefetchInRender||i){if(!e.isReset())t.retryOnMount=!1}},uy=(t)=>{Di(()=>{t.clearReset()},[t])},hy=({result:t,errorResetBoundary:e,throwOnError:n,query:i,suspense:s})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(s&&t.data===void 0||io(n,[t.error,i]));var fy=rr(!1),dy=()=>or(fy),uO=fy.Provider;var py=(t)=>{if(t.suspense){let n=(s)=>s==="static"?s:Math.max(s??1000,1000),i=t.staleTime;if(t.staleTime=typeof i==="function"?(...s)=>n(i(...s)):n(i),typeof t.gcTime==="number")t.gcTime=Math.max(t.gcTime,1000)}},my=(t,e)=>t.isLoading&&t.isFetching&&!e,gy=(t,e)=>t?.suspense&&e.isPending,Vd=(t,e,n)=>e.fetchOptimistic(t).catch(()=>{n.clearReset()});function vy(t,e,n){let i=dy(),s=ly(),a=Pl(n),r=a.defaultQueryOptions(t);a.getDefaultOptions().queries?._experimental_beforeQuery?.(r);let o=a.getQueryCache().get(r.queryHash);r._optimisticResults=i?"isRestoring":"optimistic",py(r),cy(r,s,o),uy(s);let l=!a.getQueryCache().get(r.queryHash),[c]=Bn(()=>new e(a,r)),f=c.getOptimisticResult(r),d=!i&&t.subscribed!==!1;if(ro(ao((u)=>{let p=d?c.subscribe(Ae.batchCalls(u)):nn;return c.updateResult(),p},[c,d]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),Di(()=>{c.setOptions(r)},[r,c]),gy(r,f))throw Vd(r,c,s);if(hy({result:f,errorResetBoundary:s,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw f.error;if(a.getDefaultOptions().queries?._experimental_afterQuery?.(r,f),r.experimental_prefetchInRender&&!ds.isServer()&&my(f,i))(l?Vd(r,c,s):o?.promise)?.catch(nn).finally(()=>{c.updateResult()});return!r.notifyOnChangeProps?c.trackResult(f):f}function Wd(t,e){return vy(t,Ud,e)}function Xd(t,e){let n=Pl(e),[i]=Bn(()=>new Pd(n,t));Di(()=>{i.setOptions(t)},[i,t]);let s=ro(ao((r)=>i.subscribe(Ae.batchCalls(r)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),a=ao((r,o)=>{i.mutate(r,o).catch(nn)},[i]);if(s.error&&io(i.options.throwOnError,[s.error]))throw s.error;return{...s,mutate:a,mutateAsync:s.mutate}}var yy,sT;function aT(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function _y(t){if(typeof document>"u"||document.body===null)return;let e=aT(t),n;try{n=sT?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let i=document.getElementById("hatch-space-failure-notice");if(i===null)i=document.createElement("div"),i.id="hatch-space-failure-notice",i.setAttribute("role","alert"),Object.assign(i.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(i);i.textContent=n??e,i.hidden=!1,clearTimeout(yy),yy=setTimeout(()=>{if(i!==null)i.hidden=!0},6000)}var Sy=["light","dark"],rT=["blue","green","red","purple","pink","orange","monochrome"];function qd(t,e){return typeof e==="string"&&t.includes(e)}function oT(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!qd(Sy,e.colorScheme)||!qd(rT,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function Yd(t){let e=t.dataset.hatchColorScheme,n=qd(Sy,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function lT(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,Yd(e)}var xy=!1;function by(){if(xy||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(xy=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>Yd(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=oT(e.data);if(n==null)return;lT(n,t)});Yd(t)}function My(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((i)=>i!==null&&typeof i==="object").map((i)=>({path:Array.isArray(i.path)?i.path.map(String):[],message:cT(i)}))}function Ey(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function cT(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var Ty=15000,uT=300000,hT=new Set([401,403,404]);function wy(t){let e=null,n=!1,i=null,s=null,a=!1,r=!1,o=null,l=null,c=new Set,f=(m)=>{for(let _ of[...c])_(m)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",u=()=>{if(l!=null)clearTimeout(l),l=null;if(n||c.size===0||!d())return;l=setTimeout(()=>{l=null,h().finally(u)},i??Ty)},p=(m)=>{i=null,a=!0;let _=m.present.map(({since_ms:R,...U})=>({...U,sinceMs:R})),x={you:m.you,host:m.host,present:_},T=e,A=T!=null&&JSON.stringify(T)===JSON.stringify(x);if(!A)e=x;s=m.cursor;let v=[];if(T!=null){let R=new Map(T.present.map((C)=>[C.id,C])),U=new Map(_.map((C)=>[C.id,C]));for(let C of _)if(!R.has(C.id))v.push({type:"join",person:C});for(let C of T.present)if(!U.has(C.id))v.push({type:"leave",person:C})}let M=m.resync===!0||r;r=!1;for(let R of m.changes){if(R.call_id!=null&&t.isKnownCall(R.call_id))continue;M=!0,v.push({type:"change",by:R.by,atMs:R.at_ms})}if(M)t.refresh();if(v.length===0&&!A)f();for(let R of v)f(R)},y=()=>(n=!0,e=null,f(),null),b=()=>{if(i=Math.min((i??Ty)*2,uT),s=null,r=a,e!=null)e=null,f();return null},g=async()=>{let m=new URL(globalThis.location?.href??"https://hatch.invalid/");m.hash="",m.search="";let _=new URL(s==null?"./_viewer":`./_viewer/${encodeURIComponent(s)}`,m),x;try{x=await globalThis.fetch(_.toString(),{headers:{accept:"application/json"}})}catch{return e}let T=await x.json().catch(()=>null);if(x.ok&&T?.ok!==!0)return y();if(!x.ok){let A=T?.error?.code;if(typeof A!=="string")return e;if(hT.has(x.status))return a?b():y();if(A==="peer_operation_unavailable")return b();return e}return p(T?.result),e},h=()=>{if(n)return Promise.resolve(null);return o??=g().catch(()=>e).finally(()=>{o=null}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(c.size>0&&d())h().finally(u);else u()});return{get:h,current:()=>e,subscribe(m){if(c.add(m),c.size===1)h().finally(u);return()=>{c.delete(m),u()}}}}class Us extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,i=!1,s,a=[],r=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=i,this.code=s,this.issues=a,this.detail=r,this.name="SpaceActionError"}}var fT=new Set([400,401,403,404,409,413,415,422]),dT=3,pT=1000,Ay=30000,Kd=!0;function mT(t,e){if(e instanceof Us&&fT.has(e.status))return!1;return e instanceof Us&&e.retrySafe&&t<dT}function gT(t,e){let n=Math.min(Ay,pT*2**t);return(e instanceof Us&&e.retryAfterMs!=null?Math.min(Ay,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var ni=new Fd({mutationCache:new Ol({onSuccess:(t,e,n,i)=>{if(i.meta?.skipAutoInvalidate===!0)return;if(i.options.onSuccess===void 0&&i.options.onSettled===void 0)ky("all"),Bl();else Bl({refetchType:"none"})},onError:(t,e,n,i)=>{if(Kd&&i.options.onError===void 0&&i.options.onSettled===void 0)_y(t)}}),defaultOptions:{queries:{retry:mT,retryDelay:gT,staleTime:30000,refetchOnWindowFocus:!1}}});ni.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)ni.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});ni.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)ni.getQueryCache().remove(t.query)});var Ry="__hatchAuditSettle";function vT(t=ni){if(typeof window>"u")return;let e=window;if(typeof e[Ry]==="function")return;e[Ry]=()=>t.isFetching()+t.isMutating()}vT();by();var yT="hatch:space:query-invalidated",_T="hatch:space-action-auth-refresh-required",xT="hatch:space-action-auth-refresh-result",ST="hatch:space-unavailable",zy="space_unavailable",bT=["notary_missing","notary_expired","notary_invalid","credential_stale"],MT=1e4,Hy=1000,Gy=30000,ET=30000;function TT(t){return typeof t==="object"&&t!=null&&t.type===yT}function wT(t){return bT.includes(t)}function AT(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return wT(e.code)}function Cy(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===zy}function Ny(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:_T,reason:t,requestId:e},"*"),!0}function RT(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:ST,reason:zy,actionCallId:t},"*"),!0}function CT(t,e){return typeof t==="object"&&t!=null&&t.type===xT&&t.requestId===e}function NT(){return`refresh-${Xy()}`}function DT(t){let e=NT(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return Ny(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((i,s)=>{let a=n.setTimeout(()=>{r(),s(Error("space action auth refresh timed out"))},MT),r=()=>{n.clearTimeout(a),n.removeEventListener("message",o)},o=(l)=>{if(l.source!==n.parent)return;if(!CT(l.data,e))return;if(r(),l.data.ok===!0){i(l.data);return}let c=typeof l.data.error==="string"&&l.data.error.length>0?l.data.error:"space action auth refresh failed";s(Error(c))};if(n.addEventListener("message",o),!Ny(t,e))r(),s(Error("space action auth refresh is unavailable"))})}function LT(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",i=null;try{i=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(i==null||i.length===0)return null;try{let s=new URL(t,n);return s.searchParams.set("viewer_assertion",i),s.toString()}catch{return null}}function UT(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var oo=new Map,Du=new Map,Zd=!1,Fl=[];function zl(){return Date.now()}function jd(t){let e=t-ET;while(!0){let n=Fl[0];if(n==null||n.tsMs>=e)break;Fl.shift()}}function OT(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function Dy(t,e){if(e.length>t.length)return!1;return e.every((n,i)=>OT(n,t[i]))}function IT(t,e){return Dy(t,e)||Dy(e,t)}function PT(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function ky(t){let e=zl();jd(e),Fl.push({target:t,tsMs:e})}function Ly(t,e){let n=zl();return jd(n),Fl.some((i)=>i.tsMs>=e&&(i.target==="all"||IT(t,i.target)))}function Uy(t){let e=zl();return jd(e),Fl.some((n)=>n.tsMs>=t)}function FT(t){let e=zl();if(oo.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(oo.get(t)===e)oo.delete(t)},Gy)}function BT(t){let e=zl();for(let[n,i]of Du)if(e-i>Gy*2)Du.delete(n);Du.set(t,e)}function Oy(t){if(Zd)return;Zd=!0,ni.cancelQueries(),RT(t)}function Nu(){if(!Zd)return;throw new Us("Space is no longer available",404)}function zT(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function HT(t,e,n){let i=n==null?void 0:oo.get(n);if(i==null){Iy(t,e);return}if(Ly(e,i))return;window.setTimeout(()=>{if(Ly(e,i))return;Iy(t,e)},Hy)}function GT(t,e){let n=e==null?void 0:oo.get(e);if(n==null){Qd(t);return}if(Uy(n))return;window.setTimeout(()=>{if(Uy(n))return;Qd(t)},Hy)}var Bl=ni.invalidateQueries.bind(ni);ni.invalidateQueries=(...t)=>{let e=PT(t);if(e!=null)ky(e);return Bl(...t)};function Iy(t,e){if(t===ni)return Bl({queryKey:e});return t.invalidateQueries({queryKey:e})}function Qd(t){if(t===ni)return Bl();return t.invalidateQueries()}var Py=!1;function kT(t=ni){if(Py||typeof window>"u")return;Py=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!TT(e.data))return;let n=zT(e.data);if(n!=null)BT(n);let i=UT(e.data);if(i==null)return;if(i.length===0){GT(t,n);return}for(let s of i)HT(t,s,n)})}kT();var VT="./actions";function WT(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function Vy(t={}){let e=t.endpoint??WT(VT),n=t.fetch??globalThis.fetch,i=(a,r,o,l)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":l},body:JSON.stringify({action:a,args:r??{},actionCallId:l})}),s=async(a,r)=>{let o=await a.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${r} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(a,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let o=async(l)=>{Nu();let c=Xy();FT(c);let f=await i(r,l,e,c);if(!f.ok){let d=await By(f);if(f.status===404&&Cy(d))Oy(c),Nu();if(AT(d)){let u=await DT(d.error.code);if(!("retrySafe"in d)||d.retrySafe!==!0)throw new Us("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=LT(e,u.iframeSrc);if(p==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);Nu();let y=await i(r,l,p,c);if(!y.ok){let b=await By(y);if(y.status===404&&Cy(b))Oy(c),Nu();throw Fy(r,"failed after auth refresh",y,b)}return s(y,r)}throw Fy(r,"failed",f,d)}return s(f,r)};return(l)=>o(l).catch((c)=>{if(!Kd||c instanceof Us)throw c;throw new Us(Jd,0,void 0,!1,void 0,[],String(c))})}})}function Fy(t,e,n,i){let s=My(i),a=JT(t,e,n.status,i);return new Us(!Kd?ZT(i,a):s.length>0?Ey(s):QT(n.status,i),n.status,$T(n),XT(i),tp(i),s,a)}function XT(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var qT="Something went wrong. Please try again.",YT="The app is busy right now. Please try again in a moment.",Jd="The app could not confirm the result. Reload to check your changes before trying again.",$d=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function ZT(t,e){let n=Wy(t),i=tp(t);return i!==void 0&&$d.has(i)&&n!==void 0&&n.length>0?n:e}function QT(t,e){let n=Wy(e),i=tp(e);if(i!==void 0&&$d.has(i)&&n!==void 0&&n.length>0)return n;if(i==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(i==="action_outcome_unknown")return Jd;if(n!==void 0&&/^response validation failed\b/.test(n))return Jd;if(t<502&&n!==void 0&&jT(n))return n;return t===429||t>=502?YT:qT}function JT(t,e,n,i){let s=typeof i==="string"?i:JSON.stringify(i??null);return`action ${t} ${e}: ${n} ${s}`}function Wy(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var KT=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function jT(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!KT.test(t)}function tp(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&$d.has(n)?n:void 0}function $T(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let i=Date.parse(e);if(Number.isFinite(i))return Math.max(0,i-Date.now());return}async function By(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function Xy(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var MI=wy({isKnownCall:(t)=>oo.has(t)||Du.has(t),refresh:()=>{Qd(ni)}});function oM(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(oM)}catch(t){console.error(t)}}function np(t,e){var n=t.length;t.push(e);t:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<Lu(s,e))t[i]=e,t[n]=s,n=i;else break t}}function ps(t){return t.length===0?null:t[0]}function Pu(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>Lu(o,n))l<s&&0>Lu(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>Lu(c,n))t[i]=c,t[l]=n,i=l;else break t}}return e}function Lu(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var es=void 0;if(typeof performance==="object"&&typeof performance.now==="function")ip=performance,es=function(){return ip.now()};else Uu=Date,sp=Uu.now(),es=function(){return Uu.now()-sp};var ip,Uu,sp,Os=[],_a=[],tw=1,Li=null,Qn=3,ap=!1,Hl=!1,Gl=!1,op=!1,Yy=typeof setTimeout==="function"?setTimeout:null,Zy=typeof clearTimeout==="function"?clearTimeout:null,qy=typeof setImmediate<"u"?setImmediate:null;function Ou(t){for(var e=ps(_a);e!==null;){if(e.callback===null)Pu(_a);else if(e.startTime<=t)Pu(_a),e.sortIndex=e.expirationTime,np(Os,e);else break;e=ps(_a)}}function lp(t){if(Gl=!1,Ou(t),!Hl)if(ps(Os)!==null)Hl=!0,co||(co=!0,lo());else{var e=ps(_a);e!==null&&cp(lp,e.startTime-t)}}var co=!1,kl=-1,Qy=5,Jy=-1;function Ky(){return op?!0:lr.unstable_now()-Jy<Qy?!1:!0}function ep(){if(op=!1,co){var t=lr.unstable_now();Jy=t;var e=!0;try{t:{Hl=!1,Gl&&(Gl=!1,Zy(kl),kl=-1),ap=!0;var n=Qn;try{e:{Ou(t);for(Li=ps(Os);Li!==null&&!(Li.expirationTime>t&&Ky());){var i=Li.callback;if(typeof i==="function"){Li.callback=null,Qn=Li.priorityLevel;var s=i(Li.expirationTime<=t);if(t=lr.unstable_now(),typeof s==="function"){Li.callback=s,Ou(t),e=!0;break e}Li===ps(Os)&&Pu(Os),Ou(t)}else Pu(Os);Li=ps(Os)}if(Li!==null)e=!0;else{var a=ps(_a);a!==null&&cp(lp,a.startTime-t),e=!1}}break t}finally{Li=null,Qn=n,ap=!1}e=void 0}}finally{e?lo():co=!1}}}var lo;if(typeof qy==="function")lo=function(){qy(ep)};else if(typeof MessageChannel<"u")Iu=new MessageChannel,rp=Iu.port2,Iu.port1.onmessage=ep,lo=function(){rp.postMessage(null)};else lo=function(){Yy(ep,0)};var Iu,rp;function cp(t,e){kl=Yy(function(){t(lr.unstable_now())},e)}var Fu=5,Bu=1,zu=4,cr=3,jy=null,Hu=2,Gu=function(t){t.callback=null},$y=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qy=0<t?Math.floor(1000/t):5},ku=function(){return Qn},t_=function(t){switch(Qn){case 1:case 2:case 3:var e=3;break;default:e=Qn}var n=Qn;Qn=e;try{return t()}finally{Qn=n}},Vu=function(){op=!0},e_=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Qn;Qn=t;try{return e()}finally{Qn=n}},ur=function(t,e,n){var i=lr.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5000}return s=n+s,t={id:tw++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,np(_a,t),ps(Os)===null&&t===ps(_a)&&(Gl?(Zy(kl),kl=-1):Gl=!0,cp(lp,n-i))):(t.sortIndex=s,np(Os,t),Hl||ap||(Hl=!0,co||(co=!0,lo()))),t},Wu=Ky,n_=function(t){var e=Qn;return function(){var n=Qn;Qn=e;try{return t.apply(this,arguments)}finally{Qn=n}}};function i_(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i_)}catch(t){console.error(t)}}function ew(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xa(){}var nw={d:{f:xa,r:function(){throw Error(ew(522))},D:xa,C:xa,L:xa,m:xa,X:xa,S:xa,M:xa},p:0,findDOMNode:null};var up=nw;i_();function et(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function sw(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Dc(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Ax(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Rx(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function s_(t){if(Dc(t)!==t)throw Error(et(188))}function aw(t){var e=t.alternate;if(!e){if(e=Dc(t),e===null)throw Error(et(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return s_(s),t;if(a===i)return s_(s),e;a=a.sibling}throw Error(et(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(et(189))}}if(n.alternate!==i)throw Error(et(190))}if(n.tag!==3)throw Error(et(188));return n.stateNode.current===n?t:e}function Cx(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Cx(t),e!==null)return e;t=t.sibling}return null}var Xe=Object.assign,rw=Symbol.for("react.element"),Xu=Symbol.for("react.transitional.element"),Ql=Symbol.for("react.portal"),go=Symbol.for("react.fragment"),Nx=Symbol.for("react.strict_mode"),Vp=Symbol.for("react.profiler"),Dx=Symbol.for("react.consumer"),ks=Symbol.for("react.context"),Hm=Symbol.for("react.forward_ref"),Wp=Symbol.for("react.suspense"),Xp=Symbol.for("react.suspense_list"),Gm=Symbol.for("react.memo"),Sa=Symbol.for("react.lazy"),qp=Symbol.for("react.activity"),ow=Symbol.for("react.memo_cache_sentinel"),a_=Symbol.iterator;function Vl(t){if(t===null||typeof t!=="object")return null;return t=a_&&t[a_]||t["@@iterator"],typeof t==="function"?t:null}var lw=Symbol.for("react.client.reference");function Yp(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===lw?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case go:return"Fragment";case Vp:return"Profiler";case Nx:return"StrictMode";case Wp:return"Suspense";case Xp:return"SuspenseList";case qp:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case Ql:return"Portal";case ks:return t.displayName||"Context";case Dx:return(t._context.displayName||"Context")+".Consumer";case Hm:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Gm:return e=t.displayName||null,e!==null?e:Yp(t.type)||"Memo";case Sa:e=t._payload,t=t._init;try{return Yp(t(e))}catch(n){}}return null}var Jl=Array.isArray,kt=Cu,be=up,vr={pending:!1,data:null,method:null,action:null},Zp=[],vo=-1;function _s(t){return{current:t}}function Dn(t){0>vo||(t.current=Zp[vo],Zp[vo]=null,vo--)}function ke(t,e){vo++,Zp[vo]=t.current,t.current=e}var ys=_s(null),vc=_s(null),La=_s(null),Sh=_s(null);function bh(t,e){switch(ke(La,e),ke(vc,t),ke(ys,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?ux(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=ux(e),t=Jb(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Dn(ys),ke(ys,t)}function Io(){Dn(ys),Dn(vc),Dn(La)}function Qp(t){t.memoizedState!==null&&ke(Sh,t);var e=ys.current,n=Jb(e,t.type);e!==n&&(ke(vc,t),ke(ys,n))}function Mh(t){vc.current===t&&(Dn(ys),Dn(vc)),Sh.current===t&&(Dn(Sh),Rc._currentValue=vr)}var hp,r_;function fr(t){if(hp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);hp=e&&e[1]||"",r_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hp+t+r_}var fp=!1;function dp(t,e){if(!t||fp)return"";fp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var u=p}Reflect.construct(t,[],d)}else{try{d.call()}catch(p){u=p}t.call(d.prototype)}}else{try{throw Error()}catch(p){u=p}(d=t())&&typeof d.catch==="function"&&d.catch(function(){})}}catch(p){if(p&&u&&typeof p.stack==="string")return[p.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=i&&0<=s);break}}}finally{fp=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?fr(n):""}function cw(t,e){switch(t.tag){case 26:case 27:case 5:return fr(t.type);case 16:return fr("Lazy");case 13:return t.child!==e&&e!==null?fr("Suspense Fallback"):fr("Suspense");case 19:return fr("SuspenseList");case 0:case 15:return dp(t.type,!1);case 11:return dp(t.type.render,!1);case 1:return dp(t.type,!0);case 31:return fr("Activity");default:return""}}function o_(t){try{var e="",n=null;do e+=cw(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Jp=Object.prototype.hasOwnProperty,km=ur,pp=Gu,uw=Wu,hw=Vu,xi=es,fw=ku,Lx=Bu,Ux=Hu,Eh=cr,dw=zu,Ox=Fu,pw=void 0,mw=void 0,Lc=null,Si=null;function Aa(t){if(typeof pw==="function"&&mw(t),Si&&typeof Si.setStrictMode==="function")try{Si.setStrictMode(Lc,t)}catch(e){}}var bi=Math.clz32?Math.clz32:yw,{log:gw,LN2:vw}=Math;function yw(t){return t>>>=0,t===0?32:31-(gw(t)/vw|0)|0}var qu=256,Yu=262144,Zu=4194304;function dr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Jh(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var s=0,a=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=dr(i):(r&=o,r!==0?s=dr(r):n||(n=o&~t,n!==0&&(s=dr(n))))):(o=i&~a,o!==0?s=dr(o):r!==0?s=dr(r):n||(n=i&~t,n!==0&&(s=dr(n)))),s===0?0:e!==0&&e!==s&&(e&a)===0&&(a=s&-s,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:s}function Uc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function _w(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ix(){var t=Zu;return Zu<<=1,(Zu&62914560)===0&&(Zu=4194304),t}function mp(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Kh(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function xw(t,e,n,i,s,a){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:o,expirationTimes:l,hiddenUpdates:c}=t;for(n=r&~n;0<n;){var f=31-bi(n),d=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var p=u[f];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&Px(t,i,0),a!==0&&s===0&&t.tag!==0&&(t.suspendedLanes|=a&~(r&~e))}function Px(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-bi(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function Fx(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-bi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}function Bx(t,e){var n=e&-e;return n=(n&42)!==0?1:zx(n),(n&(t.suspendedLanes|e))!==0?0:n}function zx(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Vm(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Hx(){var t=be.p;if(t!==0)return t;return t=window.event,t===void 0?32:aM(t.type)}function l_(t,e){var n=be.p;try{return be.p=t,e()}finally{be.p=n}}var Va=Math.random().toString(36).slice(2),Hn="__reactFiber$"+Va,fi="__reactProps$"+Va,Oc="__reactContainer$"+Va,Kp="__reactEvents$"+Va,Sw="__reactListeners$"+Va,bw="__reactHandles$"+Va,c_="__reactResources$"+Va,Ic="__reactMarker$"+Va;function Wm(t){delete t[Hn],delete t[fi],delete t[Kp],delete t[Sw],delete t[bw]}function yo(t){var e=t[Hn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Oc]||n[Hn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=mx(t);t!==null;){if(n=t[Hn])return n;t=mx(t)}return e}t=n,n=t.parentNode}return null}function qo(t){if(t=t[Hn]||t[Oc]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Kl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(et(33))}function Ro(t){var e=t[c_];return e||(e=t[c_]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Nn(t){t[Ic]=!0}var Gx=new Set,kx={};function Cr(t,e){Po(t,e),Po(t+"Capture",e)}function Po(t,e){kx[t]=e;for(t=0;t<e.length;t++)Gx.add(e[t])}var Mw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),u_={},h_={};function Ew(t){if(Jp.call(h_,t))return!0;if(Jp.call(u_,t))return!1;if(Mw.test(t))return h_[t]=!0;return u_[t]=!0,!1}function ah(t,e,n){if(Ew(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function Qu(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Is(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Oi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Vx(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Tw(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get==="function"&&typeof i.set==="function"){var{get:s,set:a}=i;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function jp(t){if(!t._valueTracker){var e=Vx(t)?"checked":"value";t._valueTracker=Tw(t,e,""+t[e])}}function Wx(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Vx(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Th(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var ww=/[\n"\\]/g;function Fi(t){return t.replace(ww,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function $p(t,e,n,i,s,a,r,o){if(t.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.type=r:t.removeAttribute("type"),e!=null)if(r==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Oi(e)}else t.value!==""+Oi(e)&&(t.value=""+Oi(e));else r!=="submit"&&r!=="reset"||t.removeAttribute("value");e!=null?tm(t,r,Oi(e)):n!=null?tm(t,r,Oi(n)):i!=null&&t.removeAttribute("value"),s==null&&a!=null&&(t.defaultChecked=!!a),s!=null&&(t.checked=s&&typeof s!=="function"&&typeof s!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.name=""+Oi(o):t.removeAttribute("name")}function Xx(t,e,n,i,s,a,r,o){if(a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&typeof a!=="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!==void 0&&e!==null)){jp(t);return}n=n!=null?""+Oi(n):"",e=e!=null?""+Oi(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:s,i=typeof i!=="function"&&typeof i!=="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(t.name=r),jp(t)}function tm(t,e,n){e==="number"&&Th(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Co(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{n=""+Oi(n),e=null;for(s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function qx(t,e,n){if(e!=null&&(e=""+Oi(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Oi(n):""}function Yx(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(et(92));if(Jl(i)){if(1<i.length)throw Error(et(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Oi(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),jp(t)}function Fo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Aw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function f_(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!=="number"||n===0||Aw.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Zx(t,e,n){if(e!=null&&typeof e!=="object")throw Error(et(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var s in e)i=e[s],e.hasOwnProperty(s)&&n[s]!==i&&f_(t,s,i)}else for(var a in e)e.hasOwnProperty(a)&&f_(t,a,e[a])}function Xm(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Cw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function rh(t){return Cw.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vs(){}var em=null;function qm(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _o=null,No=null;function d_(t){var e=qo(t);if(e&&(t=e.stateNode)){var n=t[fi]||null;t:switch(t=e.stateNode,e.type){case"input":if($p(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Fi(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=i[fi]||null;if(!s)throw Error(et(90));$p(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&Wx(i)}break t;case"textarea":qx(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Co(t,!!n.multiple,e,!1)}}}var gp=!1;function Qx(t,e,n){if(gp)return t(e,n);gp=!0;try{var i=t(e);return i}finally{if(gp=!1,_o!==null||No!==null){if(uf(),_o&&(e=_o,t=No,No=_o=null,d_(e),t))for(e=0;e<t.length;e++)d_(t[e])}}}function yc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[fi]||null;if(i===null)return null;n=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(et(231,e,typeof n));return n}var Zs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nm=!1;if(Zs)try{pr={},Object.defineProperty(pr,"passive",{get:function(){nm=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch(t){nm=!1}var pr,Ra=null,Ym=null,oh=null;function Jx(){if(oh)return oh;var t,e=Ym,n=e.length,i,s="value"in Ra?Ra.value:Ra.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return oh=s.slice(t,1<i?1-i:void 0)}function lh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ju(){return!0}function p_(){return!1}function di(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Ju:p_,this.isPropagationStopped=p_,this}return Xe(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ju)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ju)},persist:function(){},isPersistent:Ju}),e}var Nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jh=di(Nr),Pc=Xe({},Nr,{view:0,detail:0}),Nw=di(Pc),vp,yp,Wl,$h=Xe({},Pc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==Wl&&(Wl&&t.type==="mousemove"?(vp=t.screenX-Wl.screenX,yp=t.screenY-Wl.screenY):yp=vp=0,Wl=t),vp},movementY:function(t){return"movementY"in t?t.movementY:yp}}),m_=di($h),Dw=Xe({},$h,{dataTransfer:0}),Lw=di(Dw),Uw=Xe({},Pc,{relatedTarget:0}),_p=di(Uw),Ow=Xe({},Nr,{animationName:0,elapsedTime:0,pseudoElement:0}),Iw=di(Ow),Pw=Xe({},Nr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fw=di(Pw),Bw=Xe({},Nr,{data:0}),g_=di(Bw),zw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kw(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Gw[t])?!!e[t]:!1}function Zm(){return kw}var Vw=Xe({},Pc,{key:function(t){if(t.key){var e=zw[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=lh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Hw[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zm,charCode:function(t){return t.type==="keypress"?lh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?lh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ww=di(Vw),Xw=Xe({},$h,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),v_=di(Xw),qw=Xe({},Pc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zm}),Yw=di(qw),Zw=Xe({},Nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qw=di(Zw),Jw=Xe({},$h,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Kw=di(Jw),jw=Xe({},Nr,{newState:0,oldState:0}),$w=di(jw),tA=[9,13,27,32],Qm=Zs&&"CompositionEvent"in window,sc=null;Zs&&"documentMode"in document&&(sc=document.documentMode);var eA=Zs&&"TextEvent"in window&&!sc,Kx=Zs&&(!Qm||sc&&8<sc&&11>=sc),y_=String.fromCharCode(32),__=!1;function jx(t,e){switch(t){case"keyup":return tA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $x(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var xo=!1;function nA(t,e){switch(t){case"compositionend":return $x(e);case"keypress":if(e.which!==32)return null;return __=!0,y_;case"textInput":return t=e.data,t===y_&&__?null:t;default:return null}}function iA(t,e){if(xo)return t==="compositionend"||!Qm&&jx(t,e)?(t=Jx(),oh=Ym=Ra=null,xo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Kx&&e.locale!=="ko"?null:e.data;default:return null}}var sA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function x_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!sA[t.type]:e==="textarea"?!0:!1}function tS(t,e,n,i){_o?No?No.push(i):No=[i]:_o=i,e=Vh(e,"onChange"),0<e.length&&(n=new jh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ac=null,_c=null;function aA(t){qb(t,0)}function tf(t){var e=Kl(t);if(Wx(e))return t}function S_(t,e){if(t==="change")return e}var eS=!1;if(Zs){if(Zs){if($l="oninput"in document,!$l)ch=document.createElement("div"),ch.setAttribute("oninput","return;"),$l=typeof ch.oninput==="function";jl=$l}else jl=!1;eS=jl&&(!document.documentMode||9<document.documentMode)}var jl,$l,ch;function b_(){ac&&(ac.detachEvent("onpropertychange",nS),_c=ac=null)}function nS(t){if(t.propertyName==="value"&&tf(_c)){var e=[];tS(e,_c,t,qm(t)),Qx(aA,e)}}function rA(t,e,n){t==="focusin"?(b_(),ac=e,_c=n,ac.attachEvent("onpropertychange",nS)):t==="focusout"&&b_()}function oA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tf(_c)}function lA(t,e){if(t==="click")return tf(e)}function cA(t,e){if(t==="input"||t==="change")return tf(e)}function uA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mi=typeof Object.is==="function"?Object.is:uA;function xc(t,e){if(Mi(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Jp.call(e,s)||!Mi(t[s],e[s]))return!1}return!0}function M_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function E_(t,e){var n=M_(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=M_(n)}}function iS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?iS(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function sS(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Th(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(i){n=!1}if(n)t=e.contentWindow;else break;e=Th(t.document)}return e}function Jm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var hA=Zs&&"documentMode"in document&&11>=document.documentMode,So=null,im=null,rc=null,sm=!1;function T_(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;sm||So==null||So!==Th(i)||(i=So,("selectionStart"in i)&&Jm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),rc&&xc(rc,i)||(rc=i,i=Vh(im,"onSelect"),0<i.length&&(e=new jh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=So)))}function hr(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var bo={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionrun:hr("Transition","TransitionRun"),transitionstart:hr("Transition","TransitionStart"),transitioncancel:hr("Transition","TransitionCancel"),transitionend:hr("Transition","TransitionEnd")},xp={},aS={};Zs&&(aS=document.createElement("div").style,("AnimationEvent"in window)||(delete bo.animationend.animation,delete bo.animationiteration.animation,delete bo.animationstart.animation),("TransitionEvent"in window)||delete bo.transitionend.transition);function Dr(t){if(xp[t])return xp[t];if(!bo[t])return t;var e=bo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in aS)return xp[t]=e[n];return t}var rS=Dr("animationend"),oS=Dr("animationiteration"),lS=Dr("animationstart"),fA=Dr("transitionrun"),dA=Dr("transitionstart"),pA=Dr("transitioncancel"),cS=Dr("transitionend"),uS=new Map,am="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");am.push("scrollEnd");function ss(t,e){uS.set(t,e),Cr(e,[t])}var wh=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},Ui=[],Mo=0,Km=0;function ef(){for(var t=Mo,e=Km=Mo=0;e<t;){var n=Ui[e];Ui[e++]=null;var i=Ui[e];Ui[e++]=null;var s=Ui[e];Ui[e++]=null;var a=Ui[e];if(Ui[e++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&hS(n,s,a)}}function nf(t,e,n,i){Ui[Mo++]=t,Ui[Mo++]=e,Ui[Mo++]=n,Ui[Mo++]=i,Km|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function jm(t,e,n,i){return nf(t,e,n,i),Ah(t)}function Lr(t,e){return nf(t,null,null,e),Ah(t)}function hS(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=t.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(s=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,s&&e!==null&&(s=31-bi(n),t=a.hiddenUpdates,i=t[s],i===null?t[s]=[e]:i.push(e),e.lane=n|536870912),a):null}function Ah(t){if(50<mc)throw mc=0,wm=null,Error(et(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Eo={};function mA(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yi(t,e,n,i){return new mA(t,e,n,i)}function $m(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Xs(t,e){var n=t.alternate;return n===null?(n=yi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function fS(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function uh(t,e,n,i,s,a){var r=0;if(i=t,typeof t==="function")$m(t)&&(r=1);else if(typeof t==="string")r=SR(t,n,ys.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case qp:return t=yi(31,n,e,s),t.elementType=qp,t.lanes=a,t;case go:return yr(n.children,s,a,e);case Nx:r=8,s|=24;break;case Vp:return t=yi(12,n,e,s|2),t.elementType=Vp,t.lanes=a,t;case Wp:return t=yi(13,n,e,s),t.elementType=Wp,t.lanes=a,t;case Xp:return t=yi(19,n,e,s),t.elementType=Xp,t.lanes=a,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case ks:r=10;break t;case Dx:r=9;break t;case Hm:r=11;break t;case Gm:r=14;break t;case Sa:r=16,i=null;break t}r=29,n=Error(et(130,t===null?"null":typeof t,"")),i=null}return e=yi(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function yr(t,e,n,i){return t=yi(7,t,i,e),t.lanes=n,t}function Sp(t,e,n){return t=yi(6,t,null,e),t.lanes=n,t}function dS(t){var e=yi(18,null,null,0);return e.stateNode=t,e}function bp(t,e,n){return e=yi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var w_=new WeakMap;function Bi(t,e){if(typeof t==="object"&&t!==null){var n=w_.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:o_(e)},w_.set(t,e),e}return{value:t,source:e,stack:o_(e)}}var To=[],wo=0,Rh=null,Sc=0,Ii=[],Pi=0,za=null,ms=1,gs="";function Hs(t,e){To[wo++]=Sc,To[wo++]=Rh,Rh=t,Sc=e}function pS(t,e,n){Ii[Pi++]=ms,Ii[Pi++]=gs,Ii[Pi++]=za,za=t;var i=ms;t=gs;var s=32-bi(i)-1;i&=~(1<<s),n+=1;var a=32-bi(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ms=1<<32-bi(e)+s|n<<s|i,gs=a+t}else ms=1<<a|n<<s|i,gs=t}function tg(t){t.return!==null&&(Hs(t,1),pS(t,1,0))}function eg(t){for(;t===Rh;)Rh=To[--wo],To[wo]=null,Sc=To[--wo],To[wo]=null;for(;t===za;)za=Ii[--Pi],Ii[Pi]=null,gs=Ii[--Pi],Ii[Pi]=null,ms=Ii[--Pi],Ii[Pi]=null}function mS(t,e){Ii[Pi++]=ms,Ii[Pi++]=gs,Ii[Pi++]=za,ms=e.id,gs=e.overflow,za=t}var Gn=null,We=null,ge=!1,Ua=null,zi=!1,rm=Error(et(519));function Ha(t){var e=Error(et(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw bc(Bi(e,t)),rm}function A_(t){var{stateNode:e,type:n,memoizedProps:i}=t;switch(e[Hn]=t,e[fi]=i,n){case"dialog":le("cancel",e),le("close",e);break;case"iframe":case"object":case"embed":le("load",e);break;case"video":case"audio":for(n=0;n<wc.length;n++)le(wc[n],e);break;case"source":le("error",e);break;case"img":case"image":case"link":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"input":le("invalid",e),Xx(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":le("invalid",e);break;case"textarea":le("invalid",e),Yx(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||Qb(e.textContent,n)?(i.popover!=null&&(le("beforetoggle",e),le("toggle",e)),i.onScroll!=null&&le("scroll",e),i.onScrollEnd!=null&&le("scrollend",e),i.onClick!=null&&(e.onclick=Vs),e=!0):e=!1,e||Ha(t,!0)}function R_(t){for(Gn=t.return;Gn;)switch(Gn.tag){case 5:case 31:case 13:zi=!1;return;case 27:case 3:zi=!0;return;default:Gn=Gn.return}}function uo(t){if(t!==Gn)return!1;if(!ge)return R_(t),ge=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||Um(t.type,t.memoizedProps);n=!n}if(n&&We&&Ha(t),R_(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(et(317));We=px(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(et(317));We=px(t)}else e===27?(e=We,Wa(t.type)?(t=Fm,Fm=null,We=t):We=e):We=Gn?ki(t.stateNode.nextSibling):null;return!0}function Er(){We=Gn=null,ge=!1}function Mp(){var t=Ua;return t!==null&&(ui===null?ui=t:ui.push.apply(ui,t),Ua=null),t}function bc(t){Ua===null?Ua=[t]:Ua.push(t)}var om=_s(null),Ur=null,Ws=null;function Ma(t,e,n){ke(om,e._currentValue),e._currentValue=n}function qs(t){t._currentValue=om.current,Dn(om)}function lm(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function cm(t,e,n,i){var s=t.child;s!==null&&(s.return=t);for(;s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<e.length;l++)if(o.context===e[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),lm(a.return,n,t),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(et(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),lm(r,n,t),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Yo(t,e,n,i){t=null;for(var s=e,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(et(387));if(r=r.memoizedProps,r!==null){var o=s.type;Mi(s.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(s===Sh.current){if(r=s.alternate,r===null)throw Error(et(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(t!==null?t.push(Rc):t=[Rc])}s=s.return}t!==null&&cm(e,t,n,i),e.flags|=262144}function Ch(t){for(t=t.firstContext;t!==null;){if(!Mi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Ur=t,Ws=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function kn(t){return gS(Ur,t)}function Ku(t,e){return Ur===null&&Tr(t),gS(t,e)}function gS(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Ws===null){if(t===null)throw Error(et(308));Ws=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ws=Ws.next=e;return n}var gA=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},vA=ur,yA=cr,gn={$$typeof:ks,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ng(){return{controller:new gA,data:new Map,refCount:0}}function Fc(t){t.refCount--,t.refCount===0&&vA(yA,function(){t.controller.abort()})}var oc=null,um=0,Bo=0,Do=null;function _A(t,e){if(oc===null){var n=oc=[];um=0,Bo=Ag(),Do={status:"pending",value:void 0,then:function(i){n.push(i)}}}return um++,e.then(C_,C_),e}function C_(){if(--um===0&&oc!==null){Do!==null&&(Do.status="fulfilled");var t=oc;oc=null,Bo=0,Do=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function xA(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var s=0;s<n.length;s++)(0,n[s])(e)},function(s){i.status="rejected",i.reason=s;for(s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var N_=kt.S;kt.S=function(t,e){Ab=xi(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&_A(t,e),N_!==null&&N_(t,e)};var _r=_s(null);function ig(){var t=_r.current;return t!==null?t:ze.pooledCache}function hh(t,e){e===null?ke(_r,_r.current):ke(_r,e.pool)}function vS(){var t=ig();return t===null?null:{parent:gn._currentValue,pool:t}}var Zo=Error(et(460)),sg=Error(et(474)),sf=Error(et(542)),Nh={then:function(){}};function D_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function yS(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Vs,Vs),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,U_(t),t;default:if(typeof e.status==="string")e.then(Vs,Vs);else{if(t=ze,t!==null&&100<t.shellSuspendCounter)throw Error(et(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=i}},function(i){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,U_(t),t}throw xr=e,Zo}}function mr(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw xr=n,Zo;throw n}}var xr=null;function L_(){if(xr===null)throw Error(et(459));var t=xr;return xr=null,t}function U_(t){if(t===Zo||t===sf)throw Error(et(483))}var Lo=null,Mc=0;function ju(t){var e=Mc;return Mc+=1,Lo===null&&(Lo=[]),yS(Lo,t,e)}function Xl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function $u(t,e){if(e.$$typeof===rw)throw Error(et(525));throw t=Object.prototype.toString.call(e),Error(et(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function _S(t){function e(h,m){if(t){var _=h.deletions;_===null?(h.deletions=[m],h.flags|=16):_.push(m)}}function n(h,m){if(!t)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function s(h,m){return h=Xs(h,m),h.index=0,h.sibling=null,h}function a(h,m,_){if(h.index=_,!t)return h.flags|=1048576,m;if(_=h.alternate,_!==null)return _=_.index,_<m?(h.flags|=67108866,m):_;return h.flags|=67108866,m}function r(h){return t&&h.alternate===null&&(h.flags|=67108866),h}function o(h,m,_,x){if(m===null||m.tag!==6)return m=Sp(_,h.mode,x),m.return=h,m;return m=s(m,_),m.return=h,m}function l(h,m,_,x){var T=_.type;if(T===go)return f(h,m,_.props.children,x,_.key);if(m!==null&&(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===Sa&&mr(T)===m.type))return m=s(m,_.props),Xl(m,_),m.return=h,m;return m=uh(_.type,_.key,_.props,null,h.mode,x),Xl(m,_),m.return=h,m}function c(h,m,_,x){if(m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation)return m=bp(_,h.mode,x),m.return=h,m;return m=s(m,_.children||[]),m.return=h,m}function f(h,m,_,x,T){if(m===null||m.tag!==7)return m=yr(_,h.mode,x,T),m.return=h,m;return m=s(m,_),m.return=h,m}function d(h,m,_){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=Sp(""+m,h.mode,_),m.return=h,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case Xu:return _=uh(m.type,m.key,m.props,null,h.mode,_),Xl(_,m),_.return=h,_;case Ql:return m=bp(m,h.mode,_),m.return=h,m;case Sa:return m=mr(m),d(h,m,_)}if(Jl(m)||Vl(m))return m=yr(m,h.mode,_,null),m.return=h,m;if(typeof m.then==="function")return d(h,ju(m),_);if(m.$$typeof===ks)return d(h,Ku(h,m),_);$u(h,m)}return null}function u(h,m,_,x){var T=m!==null?m.key:null;if(typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint")return T!==null?null:o(h,m,""+_,x);if(typeof _==="object"&&_!==null){switch(_.$$typeof){case Xu:return _.key===T?l(h,m,_,x):null;case Ql:return _.key===T?c(h,m,_,x):null;case Sa:return _=mr(_),u(h,m,_,x)}if(Jl(_)||Vl(_))return T!==null?null:f(h,m,_,x,null);if(typeof _.then==="function")return u(h,m,ju(_),x);if(_.$$typeof===ks)return u(h,m,Ku(h,_),x);$u(h,_)}return null}function p(h,m,_,x,T){if(typeof x==="string"&&x!==""||typeof x==="number"||typeof x==="bigint")return h=h.get(_)||null,o(m,h,""+x,T);if(typeof x==="object"&&x!==null){switch(x.$$typeof){case Xu:return h=h.get(x.key===null?_:x.key)||null,l(m,h,x,T);case Ql:return h=h.get(x.key===null?_:x.key)||null,c(m,h,x,T);case Sa:return x=mr(x),p(h,m,_,x,T)}if(Jl(x)||Vl(x))return h=h.get(_)||null,f(m,h,x,T,null);if(typeof x.then==="function")return p(h,m,_,ju(x),T);if(x.$$typeof===ks)return p(h,m,_,Ku(m,x),T);$u(m,x)}return null}function y(h,m,_,x){for(var T=null,A=null,v=m,M=m=0,R=null;v!==null&&M<_.length;M++){v.index>M?(R=v,v=null):R=v.sibling;var U=u(h,v,_[M],x);if(U===null){v===null&&(v=R);break}t&&v&&U.alternate===null&&e(h,v),m=a(U,m,M),A===null?T=U:A.sibling=U,A=U,v=R}if(M===_.length)return n(h,v),ge&&Hs(h,M),T;if(v===null){for(;M<_.length;M++)v=d(h,_[M],x),v!==null&&(m=a(v,m,M),A===null?T=v:A.sibling=v,A=v);return ge&&Hs(h,M),T}for(v=i(v);M<_.length;M++)R=p(v,h,M,_[M],x),R!==null&&(t&&R.alternate!==null&&v.delete(R.key===null?M:R.key),m=a(R,m,M),A===null?T=R:A.sibling=R,A=R);return t&&v.forEach(function(C){return e(h,C)}),ge&&Hs(h,M),T}function b(h,m,_,x){if(_==null)throw Error(et(151));for(var T=null,A=null,v=m,M=m=0,R=null,U=_.next();v!==null&&!U.done;M++,U=_.next()){v.index>M?(R=v,v=null):R=v.sibling;var C=u(h,v,U.value,x);if(C===null){v===null&&(v=R);break}t&&v&&C.alternate===null&&e(h,v),m=a(C,m,M),A===null?T=C:A.sibling=C,A=C,v=R}if(U.done)return n(h,v),ge&&Hs(h,M),T;if(v===null){for(;!U.done;M++,U=_.next())U=d(h,U.value,x),U!==null&&(m=a(U,m,M),A===null?T=U:A.sibling=U,A=U);return ge&&Hs(h,M),T}for(v=i(v);!U.done;M++,U=_.next())U=p(v,h,M,U.value,x),U!==null&&(t&&U.alternate!==null&&v.delete(U.key===null?M:U.key),m=a(U,m,M),A===null?T=U:A.sibling=U,A=U);return t&&v.forEach(function(B){return e(h,B)}),ge&&Hs(h,M),T}function g(h,m,_,x){if(typeof _==="object"&&_!==null&&_.type===go&&_.key===null&&(_=_.props.children),typeof _==="object"&&_!==null){switch(_.$$typeof){case Xu:t:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===go){if(m.tag===7){n(h,m.sibling),x=s(m,_.props.children),x.return=h,h=x;break t}}else if(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===Sa&&mr(T)===m.type){n(h,m.sibling),x=s(m,_.props),Xl(x,_),x.return=h,h=x;break t}n(h,m);break}else e(h,m);m=m.sibling}_.type===go?(x=yr(_.props.children,h.mode,x,_.key),x.return=h,h=x):(x=uh(_.type,_.key,_.props,null,h.mode,x),Xl(x,_),x.return=h,h=x)}return r(h);case Ql:t:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(h,m.sibling),x=s(m,_.children||[]),x.return=h,h=x;break t}else{n(h,m);break}else e(h,m);m=m.sibling}x=bp(_,h.mode,x),x.return=h,h=x}return r(h);case Sa:return _=mr(_),g(h,m,_,x)}if(Jl(_))return y(h,m,_,x);if(Vl(_)){if(T=Vl(_),typeof T!=="function")throw Error(et(150));return _=T.call(_),b(h,m,_,x)}if(typeof _.then==="function")return g(h,m,ju(_),x);if(_.$$typeof===ks)return g(h,m,Ku(h,_),x);$u(h,_)}return typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint"?(_=""+_,m!==null&&m.tag===6?(n(h,m.sibling),x=s(m,_),x.return=h,h=x):(n(h,m),x=Sp(_,h.mode,x),x.return=h,h=x),r(h)):n(h,m)}return function(h,m,_,x){try{Mc=0;var T=g(h,m,_,x);return Lo=null,T}catch(v){if(v===Zo||v===sf)throw v;var A=yi(29,v,null,h.mode);return A.lanes=x,A.return=h,A}finally{}}}var wr=_S(!0),xS=_S(!1),ba=!1;function ag(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Sr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function br(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Se&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,e=Ah(t),hS(t,null,n),e}return nf(t,i,e,n),Ah(t)}function lc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Fx(t,n)}}function Ep(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var fm=!1;function cc(){if(fm){var t=Do;if(t!==null)throw t}}function uc(t,e,n,i){fm=!1;var s=t.updateQueue;ba=!1;var{firstBaseUpdate:a,lastBaseUpdate:r}=s,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?(fe&u)===u:(i&u)===u){u!==0&&u===Bo&&(fm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var y=t,b=o;u=e;var g=n;switch(b.tag){case 1:if(y=b.payload,typeof y==="function"){d=y.call(g,d,u);break t}d=y;break t;case 3:y.flags=y.flags&-65537|128;case 0:if(y=b.payload,u=typeof y==="function"?y.call(g,d,u):y,u===null||u===void 0)break t;d=Xe({},d,u);break t;case 2:ba=!0}}u=o.callback,u!==null&&(t.flags|=64,p&&(t.flags|=8192),p=s.callbacks,p===null?s.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=d):f=f.next=p,r|=u;if(o=o.next,o===null)if(o=s.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}while(1);f===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),ka|=r,t.lanes=r,t.memoizedState=d}}function SS(t,e){if(typeof t!=="function")throw Error(et(191,t));t.call(e)}function bS(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)SS(n[t],e)}var zo=_s(null),Dh=_s(0);function O_(t,e){t=js,ke(Dh,t),ke(zo,e),js=t|e.baseLanes}function dm(){ke(Dh,js),ke(zo,zo.current)}function rg(){js=Dh.current,Dn(zo),Dn(Dh)}var Ei=_s(null),Hi=null;function Ea(t){var e=t.alternate;ke(ln,ln.current&1),ke(Ei,t),Hi===null&&(e===null||zo.current!==null?Hi=t:e.memoizedState!==null&&(Hi=t))}function pm(t){ke(ln,ln.current),ke(Ei,t),Hi===null&&(Hi=t)}function MS(t){t.tag===22?(ke(ln,ln.current),ke(Ei,t),Hi===null&&(Hi=t)):Ta(t)}function Ta(){ke(ln,ln.current),ke(Ei,Ei.current)}function vi(t){Dn(Ei),Hi===t&&(Hi=null),Dn(ln)}var ln=_s(0);function Lh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Im(n)||Pm(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qs=0,ee=null,Ie=null,pn=null,Uh=!1,Uo=!1,Ar=!1,Oh=0,Ec=0,Oo=null,SA=0;function sn(){throw Error(et(321))}function og(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Mi(t[n],e[n]))return!1;return!0}function lg(t,e,n,i,s,a){return Qs=a,ee=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,kt.H=t===null||t.memoizedState===null?tb:_g,Ar=!1,a=n(i,s),Ar=!1,Uo&&(a=TS(e,n,i,s)),ES(t),a}function ES(t){kt.H=Tc;var e=Ie!==null&&Ie.next!==null;if(Qs=0,pn=Ie=ee=null,Uh=!1,Ec=0,Oo=null,e)throw Error(et(300));t===null||vn||(t=t.dependencies,t!==null&&Ch(t)&&(vn=!0))}function TS(t,e,n,i){ee=t;var s=0;do{if(Uo&&(Oo=null),Ec=0,Uo=!1,25<=s)throw Error(et(301));if(s+=1,pn=Ie=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}kt.H=eb,a=e(n,i)}while(Uo);return a}function bA(){var t=kt.H,e=t.useState()[0];return e=typeof e.then==="function"?Bc(e):e,t=t.useState()[0],(Ie!==null?Ie.memoizedState:null)!==t&&(ee.flags|=1024),e}function cg(){var t=Oh!==0;return Oh=0,t}function ug(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function hg(t){if(Uh){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Uh=!1}Qs=0,pn=Ie=ee=null,Uo=!1,Ec=Oh=0,Oo=null}function ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?ee.memoizedState=pn=t:pn=pn.next=t,pn}function cn(){if(Ie===null){var t=ee.alternate;t=t!==null?t.memoizedState:null}else t=Ie.next;var e=pn===null?ee.memoizedState:pn.next;if(e!==null)pn=e,Ie=t;else{if(t===null){if(ee.alternate===null)throw Error(et(467));throw Error(et(310))}Ie=t,t={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},pn===null?ee.memoizedState=pn=t:pn=pn.next=t}return pn}function af(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bc(t){var e=Ec;return Ec+=1,Oo===null&&(Oo=[]),t=yS(Oo,t,e),e=ee,(pn===null?e.memoizedState:pn.next)===null&&(e=e.alternate,kt.H=e===null||e.memoizedState===null?tb:_g),t}function rf(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return Bc(t);if(t.$$typeof===ks)return kn(t)}throw Error(et(438,String(t)))}function fg(t){var e=null,n=ee.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=ee.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=af(),ee.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=ow;return e.index++,n}function Js(t,e){return typeof e==="function"?e(t):e}function fh(t){var e=cn();return dg(e,Ie,t)}function dg(t,e,n){var i=t.queue;if(i===null)throw Error(et(311));i.lastRenderedReducer=n;var s=t.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}e.baseQueue=s=a,i.pending=null}if(a=t.baseState,s===null)t.memoizedState=a;else{e=s.next;var o=r=null,l=null,c=e,f=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(fe&d)===d:(Qs&d)===d){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Bo&&(f=!0);else if((Qs&u)===u){c=c.next,u===Bo&&(f=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,ee.lanes|=u,ka|=u;d=c.action,Ar&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else u={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,ee.lanes|=d,ka|=d;c=c.next}while(c!==null&&c!==e);if(l===null?r=a:l.next=o,!Mi(a,t.memoizedState)&&(vn=!0,f&&(n=Do,n!==null)))throw n;t.memoizedState=a,t.baseState=r,t.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Tp(t){var e=cn(),n=e.queue;if(n===null)throw Error(et(311));n.lastRenderedReducer=t;var{dispatch:i,pending:s}=n,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);Mi(a,e.memoizedState)||(vn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function wS(t,e,n){var i=ee,s=cn(),a=ge;if(a){if(n===void 0)throw Error(et(407));n=n()}else n=e();var r=!Mi((Ie||s).memoizedState,n);if(r&&(s.memoizedState=n,vn=!0),s=s.queue,pg(CS.bind(null,i,s,t),[t]),s.getSnapshot!==e||r||pn!==null&&pn.memoizedState.tag&1){if(i.flags|=2048,Ho(9,{destroy:void 0},RS.bind(null,i,s,n,e),null),ze===null)throw Error(et(349));a||(Qs&127)!==0||AS(i,e,n)}return n}function AS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ee.updateQueue,e===null?(e=af(),ee.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function RS(t,e,n,i){e.value=n,e.getSnapshot=i,NS(e)&&DS(t)}function CS(t,e,n){return n(function(){NS(e)&&DS(t)})}function NS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Mi(t,n)}catch(i){return!0}}function DS(t){var e=Lr(t,2);e!==null&&hi(e,t,2)}function mm(t){var e=ii();if(typeof t==="function"){var n=t;if(t=n(),Ar){Aa(!0);try{n()}finally{Aa(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Js,lastRenderedState:t},e}function LS(t,e,n,i){return t.baseState=n,dg(t,Ie,typeof i==="function"?i:Js)}function MA(t,e,n,i,s){if(lf(t))throw Error(et(485));if(t=e.action,t!==null){var a={payload:s,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};kt.T!==null?n(!0):a.isTransition=!1,i(a),n=e.pending,n===null?(a.next=e.pending=a,US(e,a)):(a.next=n.next,e.pending=n.next=a)}}function US(t,e){var{action:n,payload:i}=e,s=t.state;if(e.isTransition){var a=kt.T,r={};kt.T=r;try{var o=n(s,i),l=kt.S;l!==null&&l(r,o),I_(t,e,o)}catch(c){gm(t,e,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),kt.T=a}}else try{a=n(s,i),I_(t,e,a)}catch(c){gm(t,e,c)}}function I_(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(i){P_(t,e,i)},function(i){return gm(t,e,i)}):P_(t,e,n)}function P_(t,e,n){e.status="fulfilled",e.value=n,OS(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,US(t,n)))}function gm(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,OS(e),e=e.next;while(e!==i)}t.action=null}function OS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function IS(t,e){return e}function F_(t,e){if(ge){var n=ze.formState;if(n!==null){t:{var i=ee;if(ge){if(We){e:{var s=We;for(var a=zi;s.nodeType!==8;){if(!a){s=null;break e}if(s=ki(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){We=ki(s.nextSibling),i=s.data==="F!";break t}}Ha(i)}i=!1}i&&(e=n[0])}}return n=ii(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:IS,lastRenderedState:e},n.queue=i,n=KS.bind(null,ee,i),i.dispatch=n,i=mm(!1),a=yg.bind(null,ee,!1,i.queue),i=ii(),s={state:e,dispatch:null,action:t,pending:null},i.queue=s,n=MA.bind(null,ee,s,a,n),s.dispatch=n,i.memoizedState=t,[e,n,!1]}function B_(t){var e=cn();return PS(e,Ie,t)}function PS(t,e,n){if(e=dg(t,e,IS)[0],t=fh(Js)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var i=Bc(e)}catch(r){if(r===Zo)throw sf;throw r}else i=e;e=cn();var s=e.queue,a=s.dispatch;return n!==e.memoizedState&&(ee.flags|=2048,Ho(9,{destroy:void 0},EA.bind(null,s,n),null)),[i,a,t]}function EA(t,e){t.action=e}function z_(t){var e=cn(),n=Ie;if(n!==null)return PS(e,n,t);cn(),e=e.memoizedState,n=cn();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function Ho(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=ee.updateQueue,e===null&&(e=af(),ee.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function FS(){return cn().memoizedState}function dh(t,e,n,i){var s=ii();ee.flags|=t,s.memoizedState=Ho(1|e,{destroy:void 0},n,i===void 0?null:i)}function of(t,e,n,i){var s=cn();i=i===void 0?null:i;var a=s.memoizedState.inst;Ie!==null&&i!==null&&og(i,Ie.memoizedState.deps)?s.memoizedState=Ho(e,a,n,i):(ee.flags|=t,s.memoizedState=Ho(1|e,a,n,i))}function H_(t,e){dh(8390656,8,t,e)}function pg(t,e){of(2048,8,t,e)}function TA(t){ee.flags|=4;var e=ee.updateQueue;if(e===null)e=af(),ee.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function BS(t){var e=cn().memoizedState;return TA({ref:e,nextImpl:t}),function(){if((Se&2)!==0)throw Error(et(440));return e.impl.apply(void 0,arguments)}}function zS(t,e){return of(4,2,t,e)}function HS(t,e){return of(4,4,t,e)}function GS(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function kS(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,of(4,4,GS.bind(null,e,t),n)}function mg(){}function VS(t,e){var n=cn();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&og(e,i[1]))return i[0];return n.memoizedState=[t,e],t}function WS(t,e){var n=cn();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&og(e,i[1]))return i[0];if(i=t(),Ar){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i}function gg(t,e,n){if(n===void 0||(Qs&1073741824)!==0&&(fe&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=Cb(),ee.lanes|=t,ka|=t,n}function XS(t,e,n,i){if(Mi(n,e))return n;if(zo.current!==null)return t=gg(t,n,i),Mi(t,e)||(vn=!0),t;if((Qs&42)===0||(Qs&1073741824)!==0&&(fe&261930)===0)return vn=!0,t.memoizedState=n;return t=Cb(),ee.lanes|=t,ka|=t,e}function qS(t,e,n,i,s){var a=be.p;be.p=a!==0&&8>a?a:8;var r=kt.T,o={};kt.T=o,yg(t,!1,e,n);try{var l=s(),c=kt.S;if(c!==null&&c(o,l),l!==null&&typeof l==="object"&&typeof l.then==="function"){var f=xA(l,i);hc(t,e,f,Gi(t))}else hc(t,e,i,Gi(t))}catch(d){hc(t,e,{then:function(){},status:"rejected",reason:d},Gi())}finally{be.p=a,r!==null&&o.types!==null&&(r.types=o.types),kt.T=r}}function wA(){}function vm(t,e,n,i){if(t.tag!==5)throw Error(et(476));var s=YS(t).queue;qS(t,s,e,vr,n===null?wA:function(){return ZS(t),n(i)})}function YS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:vr,baseState:vr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Js,lastRenderedState:vr},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Js,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function ZS(t){var e=YS(t);e.next===null&&(e=t.alternate.memoizedState),hc(t,e.next.queue,{},Gi())}function vg(){return kn(Rc)}function QS(){return cn().memoizedState}function JS(){return cn().memoizedState}function AA(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Gi();t=Sr(n);var i=br(e,t,n);i!==null&&(hi(i,e,n),lc(i,e,n)),e={cache:ng()},t.payload=e;return}e=e.return}}function RA(t,e,n){var i=Gi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lf(t)?jS(e,n):(n=jm(t,e,n,i),n!==null&&(hi(n,t,i),$S(n,e,i)))}function KS(t,e,n){var i=Gi();hc(t,e,n,i)}function hc(t,e,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(lf(t))jS(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Mi(o,r))return nf(t,e,s,0),ze===null&&ef(),!1}catch(l){}finally{}if(n=jm(t,e,s,i),n!==null)return hi(n,t,i),$S(n,e,i),!0}return!1}function yg(t,e,n,i){if(i={lane:2,revertLane:Ag(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},lf(t)){if(e)throw Error(et(479))}else e=jm(t,n,i,2),e!==null&&hi(e,t,2)}function lf(t){var e=t.alternate;return t===ee||e!==null&&e===ee}function jS(t,e){Uo=Uh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function $S(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Fx(t,n)}}var Tc={readContext:kn,use:rf,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn};Tc.useEffectEvent=sn;var tb={readContext:kn,use:rf,useCallback:function(t,e){return ii().memoizedState=[t,e===void 0?null:e],t},useContext:kn,useEffect:H_,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,dh(4194308,4,GS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return dh(4194308,4,t,e)},useInsertionEffect:function(t,e){dh(4,2,t,e)},useMemo:function(t,e){var n=ii();e=e===void 0?null:e;var i=t();if(Ar){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=ii();if(n!==void 0){var s=n(e);if(Ar){Aa(!0);try{n(e)}finally{Aa(!1)}}}else s=e;return i.memoizedState=i.baseState=s,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},i.queue=t,t=t.dispatch=RA.bind(null,ee,t),[i.memoizedState,t]},useRef:function(t){var e=ii();return t={current:t},e.memoizedState=t},useState:function(t){t=mm(t);var e=t.queue,n=KS.bind(null,ee,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:mg,useDeferredValue:function(t,e){var n=ii();return gg(n,t,e)},useTransition:function(){var t=mm(!1);return t=qS.bind(null,ee,t.queue,!0,!1),ii().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=ee,s=ii();if(ge){if(n===void 0)throw Error(et(407));n=n()}else{if(n=e(),ze===null)throw Error(et(349));(fe&127)!==0||AS(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,H_(CS.bind(null,i,a,t),[t]),i.flags|=2048,Ho(9,{destroy:void 0},RS.bind(null,i,a,n,e),null),n},useId:function(){var t=ii(),e=ze.identifierPrefix;if(ge){var n=gs,i=ms;n=(i&~(1<<32-bi(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Oh++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=SA++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:vg,useFormState:F_,useActionState:F_,useOptimistic:function(t){var e=ii();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=yg.bind(null,ee,!0,n),n.dispatch=e,[t,e]},useMemoCache:fg,useCacheRefresh:function(){return ii().memoizedState=AA.bind(null,ee)},useEffectEvent:function(t){var e=ii(),n={impl:t};return e.memoizedState=n,function(){if((Se&2)!==0)throw Error(et(440));return n.impl.apply(void 0,arguments)}}},_g={readContext:kn,use:rf,useCallback:VS,useContext:kn,useEffect:pg,useImperativeHandle:kS,useInsertionEffect:zS,useLayoutEffect:HS,useMemo:WS,useReducer:fh,useRef:FS,useState:function(){return fh(Js)},useDebugValue:mg,useDeferredValue:function(t,e){var n=cn();return XS(n,Ie.memoizedState,t,e)},useTransition:function(){var t=fh(Js)[0],e=cn().memoizedState;return[typeof t==="boolean"?t:Bc(t),e]},useSyncExternalStore:wS,useId:QS,useHostTransitionStatus:vg,useFormState:B_,useActionState:B_,useOptimistic:function(t,e){var n=cn();return LS(n,Ie,t,e)},useMemoCache:fg,useCacheRefresh:JS};_g.useEffectEvent=BS;var eb={readContext:kn,use:rf,useCallback:VS,useContext:kn,useEffect:pg,useImperativeHandle:kS,useInsertionEffect:zS,useLayoutEffect:HS,useMemo:WS,useReducer:Tp,useRef:FS,useState:function(){return Tp(Js)},useDebugValue:mg,useDeferredValue:function(t,e){var n=cn();return Ie===null?gg(n,t,e):XS(n,Ie.memoizedState,t,e)},useTransition:function(){var t=Tp(Js)[0],e=cn().memoizedState;return[typeof t==="boolean"?t:Bc(t),e]},useSyncExternalStore:wS,useId:QS,useHostTransitionStatus:vg,useFormState:z_,useActionState:z_,useOptimistic:function(t,e){var n=cn();if(Ie!==null)return LS(n,Ie,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:fg,useCacheRefresh:JS};eb.useEffectEvent=BS;function wp(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n===null||n===void 0?e:Xe({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ym={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Gi(),s=Sr(i);s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=br(t,s,i),e!==null&&(hi(e,t,i),lc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Gi(),s=Sr(i);s.tag=1,s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=br(t,s,i),e!==null&&(hi(e,t,i),lc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Gi(),i=Sr(n);i.tag=2,e!==void 0&&e!==null&&(i.callback=e),e=br(t,i,n),e!==null&&(hi(e,t,n),lc(e,t,n))}};function G_(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!xc(n,i)||!xc(s,a):!0}function k_(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ym.enqueueReplaceState(e,e.state,null)}function Rr(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Xe({},n));for(var s in t)n[s]===void 0&&(n[s]=t[s])}return n}function CA(t){wh(t)}function NA(t){console.error(t)}function DA(t){wh(t)}function Ih(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function V_(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function _m(t,e,n){return n=Sr(n),n.tag=3,n.payload={element:null},n.callback=function(){Ih(t,e)},n}function nb(t){return t=Sr(t),t.tag=3,t}function ib(t,e,n,i){var s=n.type.getDerivedStateFromError;if(typeof s==="function"){var a=i.value;t.payload=function(){return s(a)},t.callback=function(){V_(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(t.callback=function(){V_(e,n,i),typeof s!=="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function LA(t,e,n,i,s){if(n.flags|=32768,i!==null&&typeof i==="object"&&typeof i.then==="function"){if(e=n.alternate,e!==null&&Yo(e,n,s,!0),n=Ei.current,n!==null){switch(n.tag){case 31:case 13:return Hi===null?Hh():n.alternate===null&&an===0&&(an=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Nh?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),Fp(t,i,s)),!1;case 22:return n.flags|=65536,i===Nh?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),Fp(t,i,s)),!1}throw Error(et(435,n.tag))}return Fp(t,i,s),Hh(),!1}if(ge)return e=Ei.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,i!==rm&&(t=Error(et(422),{cause:i}),bc(Bi(t,n)))):(i!==rm&&(e=Error(et(423),{cause:i}),bc(Bi(e,n))),t=t.current.alternate,t.flags|=65536,s&=-s,t.lanes|=s,i=Bi(i,n),s=_m(t.stateNode,i,s),Ep(t,s),an!==4&&(an=2)),!1;var a=Error(et(520),{cause:i});if(a=Bi(a,n),pc===null?pc=[a]:pc.push(a),an!==4&&(an=2),e===null)return!0;i=Bi(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=s&-s,n.lanes|=t,t=_m(n.stateNode,i,t),Ep(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||a!==null&&typeof a.componentDidCatch==="function"&&(Oa===null||!Oa.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=nb(s),ib(s,t,n,i),Ep(n,s),!1}n=n.return}while(n!==null);return!1}var xg=Error(et(461)),vn=!1;function zn(t,e,n,i){e.child=t===null?xS(e,null,n,i):wr(e,t.child,n,i)}function W_(t,e,n,i,s){n=n.render;var a=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;if(Tr(e),i=lg(t,e,n,r,a,s),o=cg(),t!==null&&!vn)return ug(t,e,s),Ks(t,e,s);return ge&&o&&tg(e),e.flags|=1,zn(t,e,i,s),e.child}function X_(t,e,n,i,s){if(t===null){var a=n.type;if(typeof a==="function"&&!$m(a)&&a.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=a,sb(t,e,a,i,s);return t=uh(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t}if(a=t.child,!Sg(t,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:xc,n(r,i)&&t.ref===e.ref)return Ks(t,e,s)}return e.flags|=1,t=Xs(a,i),t.ref=e.ref,t.return=e,e.child=t}function sb(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(xc(a,i)&&t.ref===e.ref)if(vn=!1,e.pendingProps=i=a,Sg(t,s))(t.flags&131072)!==0&&(vn=!0);else return e.lanes=t.lanes,Ks(t,e,s)}return xm(t,e,n,i,s)}function ab(t,e,n,i){var s=i.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){i=e.child=t.child;for(s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,e.child=null;return q_(t,e,a,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&hh(e,a!==null?a.cachePool:null),a!==null?O_(e,a):dm(),MS(e);else return i=e.lanes=536870912,q_(t,e,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(hh(e,a.cachePool),O_(e,a),Ta(e),e.memoizedState=null):(t!==null&&hh(e,null),dm(),Ta(e));return zn(t,e,s,n),e.child}function tc(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function q_(t,e,n,i,s){var a=ig();return a=a===null?null:{parent:gn._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&hh(e,null),dm(),MS(e),t!==null&&Yo(t,e,i,!0),e.childLanes=s,null}function ph(t,e){return e=Ph({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Y_(t,e,n){return wr(e,t.child,null,n),t=ph(e,e.pendingProps),t.flags|=2,vi(e),e.memoizedState=null,t}function UA(t,e,n){var i=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ge){if(i.mode==="hidden")return t=ph(e,i),e.lanes=536870912,tc(null,t);if(pm(e),(t=We)?(t=jb(t,zi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:ms,overflow:gs}:null,retryLane:536870912,hydrationErrors:null},n=dS(t),n.return=e,e.child=n,Gn=e,We=null)):t=null,t===null)throw Ha(e);return e.lanes=536870912,null}return ph(e,i)}var a=t.memoizedState;if(a!==null){var r=a.dehydrated;if(pm(e),s)if(e.flags&256)e.flags&=-257,e=Y_(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(et(558));else if(vn||Yo(t,e,n,!1),s=(n&t.childLanes)!==0,vn||s){if(i=ze,i!==null&&(r=Bx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Lr(t,r),hi(i,t,r),xg;Hh(),e=Y_(t,e,n)}else t=a.treeContext,We=ki(r.nextSibling),Gn=e,ge=!0,Ua=null,zi=!1,t!==null&&mS(e,t),e=ph(e,i),e.flags|=4096;return e}return t=Xs(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function mh(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(et(284));if(t===null||t.ref!==n)e.flags|=4194816}}function xm(t,e,n,i,s){if(Tr(e),n=lg(t,e,n,i,void 0,s),i=cg(),t!==null&&!vn)return ug(t,e,s),Ks(t,e,s);return ge&&i&&tg(e),e.flags|=1,zn(t,e,n,s),e.child}function Z_(t,e,n,i,s,a){if(Tr(e),e.updateQueue=null,n=TS(e,i,n,s),ES(t),i=cg(),t!==null&&!vn)return ug(t,e,a),Ks(t,e,a);return ge&&i&&tg(e),e.flags|=1,zn(t,e,n,a),e.child}function Q_(t,e,n,i,s){if(Tr(e),e.stateNode===null){var a=Eo,r=n.contextType;typeof r==="object"&&r!==null&&(a=kn(r)),a=new n(i,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=ym,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=i,a.state=e.memoizedState,a.refs={},ag(e),r=n.contextType,a.context=typeof r==="object"&&r!==null?kn(r):Eo,a.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(wp(e,n,r,i),a.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof a.getSnapshotBeforeUpdate==="function"||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(r=a.state,typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&ym.enqueueReplaceState(a,a.state,null),uc(e,i,a,s),cc(),a.state=e.memoizedState),typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!0}else if(t===null){a=e.stateNode;var o=e.memoizedProps,l=Rr(n,o);a.props=l;var c=a.context,f=n.contextType;r=Eo,typeof f==="object"&&f!==null&&(r=kn(f));var d=n.getDerivedStateFromProps;f=typeof d==="function"||typeof a.getSnapshotBeforeUpdate==="function",o=e.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(o||c!==r)&&k_(e,a,i,r),ba=!1;var u=e.memoizedState;a.state=u,uc(e,i,a,s),cc(),c=e.memoizedState,o||u!==c||ba?(typeof d==="function"&&(wp(e,n,d,i),c=e.memoizedState),(l=ba||G_(e,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==="function"&&(e.flags|=4194308)):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,hm(t,e),r=e.memoizedProps,f=Rr(n,r),a.props=f,d=e.pendingProps,u=a.context,c=n.contextType,l=Eo,typeof c==="object"&&c!==null&&(l=kn(c)),o=n.getDerivedStateFromProps,(c=typeof o==="function"||typeof a.getSnapshotBeforeUpdate==="function")||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(r!==d||u!==l)&&k_(e,a,i,l),ba=!1,u=e.memoizedState,a.state=u,uc(e,i,a,s),cc();var p=e.memoizedState;r!==d||u!==p||ba||t!==null&&t.dependencies!==null&&Ch(t.dependencies)?(typeof o==="function"&&(wp(e,n,o,i),p=e.memoizedState),(f=ba||G_(e,n,f,i,u,p,l)||t!==null&&t.dependencies!==null&&Ch(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!=="function"&&typeof a.componentWillUpdate!=="function"||(typeof a.componentWillUpdate==="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate==="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate==="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),a.props=i,a.state=p,a.context=l,i=f):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return a=i,mh(t,e),i=(e.flags&128)!==0,a||i?(a=e.stateNode,n=i&&typeof n.getDerivedStateFromError!=="function"?null:a.render(),e.flags|=1,t!==null&&i?(e.child=wr(e,t.child,null,s),e.child=wr(e,null,n,s)):zn(t,e,n,s),e.memoizedState=a.state,t=e.child):t=Ks(t,e,s),t}function J_(t,e,n,i){return Er(),e.flags|=256,zn(t,e,n,i),e.child}var Ap={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Rp(t){return{baseLanes:t,cachePool:vS()}}function Cp(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=_i),t}function rb(t,e,n){var i=e.pendingProps,s=!1,a=(e.flags&128)!==0,r;if((r=a)||(r=t!==null&&t.memoizedState===null?!1:(ln.current&2)!==0),r&&(s=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(ge){if(s?Ea(e):Ta(e),(t=We)?(t=jb(t,zi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:ms,overflow:gs}:null,retryLane:536870912,hydrationErrors:null},n=dS(t),n.return=e,e.child=n,Gn=e,We=null)):t=null,t===null)throw Ha(e);return Pm(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;if(i=i.fallback,s)return Ta(e),s=e.mode,o=Ph({mode:"hidden",children:o},s),i=yr(i,s,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Rp(n),i.childLanes=Cp(t,r,n),e.memoizedState=Ap,tc(null,i);return Ea(e),Sm(e,o)}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)e.flags&256?(Ea(e),e.flags&=-257,e=Np(t,e,n)):e.memoizedState!==null?(Ta(e),e.child=t.child,e.flags|=128,e=null):(Ta(e),o=i.fallback,s=e.mode,i=Ph({mode:"visible",children:i.children},s),o=yr(o,s,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,wr(e,t.child,null,n),i=e.child,i.memoizedState=Rp(n),i.childLanes=Cp(t,r,n),e.memoizedState=Ap,e=tc(null,i));else if(Ea(e),Pm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(et(419)),i.stack="",i.digest=r,bc({value:i,source:null,stack:null}),e=Np(t,e,n)}else if(vn||Yo(t,e,n,!1),r=(n&t.childLanes)!==0,vn||r){if(r=ze,r!==null&&(i=Bx(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Lr(t,i),hi(r,t,i),xg;Im(o)||Hh(),e=Np(t,e,n)}else Im(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,We=ki(o.nextSibling),Gn=e,ge=!0,Ua=null,zi=!1,t!==null&&mS(e,t),e=Sm(e,i.children),e.flags|=4096);return e}if(s)return Ta(e),o=i.fallback,s=e.mode,l=t.child,c=l.sibling,i=Xs(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Xs(c,o):(o=yr(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,tc(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Rp(n):(s=o.cachePool,s!==null?(l=gn._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=vS(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=Cp(t,r,n),e.memoizedState=Ap,tc(t.child,i);return Ea(e),n=t.child,t=n.sibling,n=Xs(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function Sm(t,e){return e=Ph({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Ph(t,e){return t=yi(22,t,null,e),t.lanes=0,t}function Np(t,e,n){return wr(e,t.child,null,n),t=Sm(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function K_(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),lm(t.return,e,n)}function Dp(t,e,n,i,s,a){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function ob(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=ln.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,ke(ln,r),zn(t,e,i,n),i=ge?Sc:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&K_(t,n,e);else if(t.tag===19)K_(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(s){case"forwards":n=e.child;for(s=null;n!==null;)t=n.alternate,t!==null&&Lh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Dp(e,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":n=null,s=e.child;for(e.child=null;s!==null;){if(t=s.alternate,t!==null&&Lh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Dp(e,!0,n,null,a,i);break;case"together":Dp(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function Ks(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ka|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Yo(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(et(153));if(e.child!==null){t=e.child,n=Xs(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Xs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Sg(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Ch(t)?!0:!1}function OA(t,e,n){switch(e.tag){case 3:bh(e,e.stateNode.containerInfo),Ma(e,gn,t.memoizedState.cache),Er();break;case 27:case 5:Qp(e);break;case 4:bh(e,e.stateNode.containerInfo);break;case 10:Ma(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,pm(e),null;break;case 13:var i=e.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ea(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return rb(t,e,n);return Ea(e),t=Ks(t,e,n),t!==null?t.sibling:null}Ea(e);break;case 19:var s=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Yo(t,e,n,!1),i=(n&e.childLanes)!==0),s){if(i)return ob(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),ke(ln,ln.current),i)break;else return null;case 22:return e.lanes=0,ab(t,e,n,e.pendingProps);case 24:Ma(e,gn,t.memoizedState.cache)}return Ks(t,e,n)}function lb(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)vn=!0;else{if(!Sg(t,n)&&(e.flags&128)===0)return vn=!1,OA(t,e,n);vn=(t.flags&131072)!==0?!0:!1}else vn=!1,ge&&(e.flags&1048576)!==0&&pS(e,Sc,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=mr(e.elementType),e.type=t,typeof t==="function")$m(t)?(i=Rr(t,i),e.tag=1,e=Q_(null,e,t,i,n)):(e.tag=0,e=xm(null,e,t,i,n));else{if(t!==void 0&&t!==null){var s=t.$$typeof;if(s===Hm){e.tag=11,e=W_(null,e,t,i,n);break t}else if(s===Gm){e.tag=14,e=X_(null,e,t,i,n);break t}}throw e=Yp(t)||t,Error(et(306,e,""))}}return e;case 0:return xm(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,s=Rr(i,e.pendingProps),Q_(t,e,i,s,n);case 3:t:{if(bh(e,e.stateNode.containerInfo),t===null)throw Error(et(387));i=e.pendingProps;var a=e.memoizedState;s=a.element,hm(t,e),uc(e,i,null,n);var r=e.memoizedState;if(i=r.cache,Ma(e,gn,i),i!==a.cache&&cm(e,[gn],n,!0),cc(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=J_(t,e,i,n);break t}else if(i!==s){s=Bi(Error(et(424)),e),bc(s),e=J_(t,e,i,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}We=ki(t.firstChild),Gn=e,ge=!0,Ua=null,zi=!0,n=xS(e,null,i,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Er(),i===s){e=Ks(t,e,n);break t}zn(t,e,i,n)}e=e.child}return e;case 26:return mh(t,e),t===null?(n=vx(e.type,null,e.pendingProps,null))?e.memoizedState=n:ge||(n=e.type,t=e.pendingProps,i=Wh(La.current).createElement(n),i[Hn]=e,i[fi]=t,Vn(i,n,t),Nn(i),e.stateNode=i):e.memoizedState=vx(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Qp(e),t===null&&ge&&(i=e.stateNode=$b(e.type,e.pendingProps,La.current),Gn=e,zi=!0,s=We,Wa(e.type)?(Fm=s,We=ki(i.firstChild)):We=s),zn(t,e,e.pendingProps.children,n),mh(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&ge){if(s=i=We)i=lR(i,e.type,e.pendingProps,zi),i!==null?(e.stateNode=i,Gn=e,We=ki(i.firstChild),zi=!1,s=!0):s=!1;s||Ha(e)}return Qp(e),s=e.type,a=e.pendingProps,r=t!==null?t.memoizedProps:null,i=a.children,Um(s,a)?i=null:r!==null&&Um(s,r)&&(e.flags|=32),e.memoizedState!==null&&(s=lg(t,e,bA,null,null,n),Rc._currentValue=s),mh(t,e),zn(t,e,i,n),e.child;case 6:if(t===null&&ge){if(t=n=We)n=cR(n,e.pendingProps,zi),n!==null?(e.stateNode=n,Gn=e,We=null,t=!0):t=!1;t||Ha(e)}return null;case 13:return rb(t,e,n);case 4:return bh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=wr(e,null,i,n):zn(t,e,i,n),e.child;case 11:return W_(t,e,e.type,e.pendingProps,n);case 7:return zn(t,e,e.pendingProps,n),e.child;case 8:return zn(t,e,e.pendingProps.children,n),e.child;case 12:return zn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,Ma(e,e.type,i.value),zn(t,e,i.children,n),e.child;case 9:return s=e.type._context,i=e.pendingProps.children,Tr(e),s=kn(s),i=i(s),e.flags|=1,zn(t,e,i,n),e.child;case 14:return X_(t,e,e.type,e.pendingProps,n);case 15:return sb(t,e,e.type,e.pendingProps,n);case 19:return ob(t,e,n);case 31:return UA(t,e,n);case 22:return ab(t,e,n,e.pendingProps);case 24:return Tr(e),i=kn(gn),t===null?(s=ig(),s===null&&(s=ze,a=ng(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),e.memoizedState={parent:i,cache:s},ag(e),Ma(e,gn,s)):((t.lanes&n)!==0&&(hm(t,e),uc(e,null,null,n),cc()),s=t.memoizedState,a=e.memoizedState,s.parent!==i?(s={parent:i,cache:i},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),Ma(e,gn,i)):(i=a.cache,Ma(e,gn,i),i!==s.cache&&cm(e,[gn],n,!0))),zn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(et(156,e.tag))}function Ps(t){t.flags|=4}function Lp(t,e,n,i,s){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(s&335544128)===s)if(t.stateNode.complete)t.flags|=8192;else if(Lb())t.flags|=8192;else throw xr=Nh,sg}else t.flags&=-16777217}function j_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!nM(e))if(Lb())t.flags|=8192;else throw xr=Nh,sg}function th(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Ix():536870912,t.lanes|=e,Go|=e)}function ql(t,e){if(!ge)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Ve(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function IA(t,e,n){var i=e.pendingProps;switch(eg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(e),null;case 1:return Ve(e),null;case 3:if(n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),qs(gn),Io(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)uo(e)?Ps(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Mp());return Ve(e),null;case 26:var{type:s,memoizedState:a}=e;return t===null?(Ps(e),a!==null?(Ve(e),j_(e,a)):(Ve(e),Lp(e,s,null,i,n))):a?a!==t.memoizedState?(Ps(e),Ve(e),j_(e,a)):(Ve(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Ps(e),Ve(e),Lp(e,s,t,i,n)),null;case 27:if(Mh(e),n=La.current,s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ps(e);else{if(!i){if(e.stateNode===null)throw Error(et(166));return Ve(e),null}t=ys.current,uo(e)?A_(e,t):(t=$b(s,i,n),e.stateNode=t,Ps(e))}return Ve(e),null;case 5:if(Mh(e),s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ps(e);else{if(!i){if(e.stateNode===null)throw Error(et(166));return Ve(e),null}if(a=ys.current,uo(e))A_(e,a);else{var r=Wh(La.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script></script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is==="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is==="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Hn]=e,a[fi]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=a;t:switch(Vn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ps(e)}}return Ve(e),Lp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Ps(e);else{if(typeof i!=="string"&&e.stateNode===null)throw Error(et(166));if(t=La.current,uo(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,s=Gn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}t[Hn]=e,t=t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Qb(t.nodeValue,n)?!0:!1,t||Ha(e,!0)}else t=Wh(t).createTextNode(i),t[Hn]=e,e.stateNode=t}return Ve(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=uo(e),n!==null){if(t===null){if(!i)throw Error(et(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(et(557));t[Hn]=e}else Er(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ve(e),t=!1}else n=Mp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return vi(e),e;return vi(e),null}if((e.flags&128)!==0)throw Error(et(558))}return Ve(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(s=uo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(et(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(et(317));s[Hn]=e}else Er(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ve(e),s=!1}else s=Mp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),s=!0;if(!s){if(e.flags&256)return vi(e),e;return vi(e),null}}if(vi(e),(e.flags&128)!==0)return e.lanes=n,e;return n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),th(e,e.updateQueue),Ve(e),null;case 4:return Io(),t===null&&Yb(e.stateNode.containerInfo),Ve(e),null;case 10:return qs(e.type),Ve(e),null;case 19:if(Dn(ln),i=e.memoizedState,i===null)return Ve(e),null;if(s=(e.flags&128)!==0,a=i.rendering,a===null)if(s)ql(i,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=Lh(t),a!==null){e.flags|=128,ql(i,!1),t=a.updateQueue,e.updateQueue=t,th(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)fS(n,t),n=n.sibling;return ke(ln,ln.current&1|2),ge&&Hs(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&xi()>Bh&&(e.flags|=128,s=!0,ql(i,!1),e.lanes=4194304)}else{if(!s)if(t=Lh(a),t!==null){if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,th(e,t),ql(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!ge)return Ve(e),null}else 2*xi()-i.renderingStartTime>Bh&&n!==536870912&&(e.flags|=128,s=!0,ql(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(t=i.last,t!==null?t.sibling=a:e.child=a,i.last=a)}if(i.tail!==null)return t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=xi(),t.sibling=null,n=ln.current,ke(ln,s?n&1|2:n&1),ge&&Hs(e,i.treeForkCount),t;return Ve(e),null;case 22:case 23:return vi(e),rg(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(Ve(e),e.subtreeFlags&6&&(e.flags|=8192)):Ve(e),n=e.updateQueue,n!==null&&th(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Dn(_r),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),qs(gn),Ve(e),null;case 25:return null;case 30:return null}throw Error(et(156,e.tag))}function PA(t,e){switch(eg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return qs(gn),Io(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Mh(e),null;case 31:if(e.memoizedState!==null){if(vi(e),e.alternate===null)throw Error(et(340));Er()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(vi(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(et(340));Er()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Dn(ln),null;case 4:return Io(),null;case 10:return qs(e.type),null;case 22:case 23:return vi(e),rg(),t!==null&&Dn(_r),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return qs(gn),null;case 25:return null;default:return null}}function cb(t,e){switch(eg(e),e.tag){case 3:qs(gn),Io();break;case 26:case 27:case 5:Mh(e);break;case 4:Io();break;case 31:e.memoizedState!==null&&vi(e);break;case 13:vi(e);break;case 19:Dn(ln);break;case 10:qs(e.type);break;case 22:case 23:vi(e),rg(),t!==null&&Dn(_r);break;case 24:qs(gn)}}function zc(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ce(e,e.return,o)}}function Ga(t,e,n){try{var i=e.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=e;var l=n,c=o;try{c()}catch(f){Ce(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Ce(e,e.return,f)}}function ub(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{bS(e,n)}catch(i){Ce(t,t.return,i)}}}function hb(t,e,n){n.props=Rr(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Ce(t,e,i)}}function fc(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n==="function"?t.refCleanup=n(i):n.current=i}}catch(s){Ce(t,e,s)}}function vs(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i==="function")try{i()}catch(s){Ce(t,e,s)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(s){Ce(t,e,s)}else n.current=null}function fb(t){var{type:e,memoizedProps:n,stateNode:i}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ce(t,t.return,s)}}function Up(t,e,n){try{var i=t.stateNode;nR(i,t.type,n,e),i[fi]=e}catch(s){Ce(t,t.return,s)}}function db(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function Op(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||db(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bm(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=Vs));else if(i!==4&&(i===27&&Wa(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(bm(t,e,n),t=t.sibling;t!==null;)bm(t,e,n),t=t.sibling}function Fh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&Wa(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Fh(t,e,n),t=t.sibling;t!==null;)Fh(t,e,n),t=t.sibling}function pb(t){var{stateNode:e,memoizedProps:n}=t;try{for(var i=t.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);Vn(e,i,n),e[Hn]=t,e[fi]=n}catch(a){Ce(t,t.return,a)}}var Gs=!1,mn=!1,Ip=!1,$_=typeof WeakSet==="function"?WeakSet:Set,Cn=null;function FA(t,e){if(t=t.containerInfo,Dm=Zh,t=sS(t),Jm(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch(b){n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,d=t,u=null;e:for(;;){for(var p;;){if(d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)===null)break;u=d,d=p}for(;;){if(d===t)break e;if(u===n&&++c===s&&(o=r),u===a&&++f===i&&(l=r),(p=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;Lm={focusedElem:t,selectionRange:n},Zh=!1;for(Cn=e;Cn!==null;)if(e=Cn,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Cn=t;else for(;Cn!==null;){switch(e=Cn,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)s=t[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,n=e,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var y=Rr(n.type,s);t=i.getSnapshotBeforeUpdate(y,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(b){Ce(n,n.return,b)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Om(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Om(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(et(163))}if(t=e.sibling,t!==null){t.return=e.return,Cn=t;break}Cn=e.return}}function mb(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Bs(t,n),i&4&&zc(5,n);break;case 1:if(Bs(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Ce(n,n.return,r)}else{var s=Rr(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(s,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Ce(n,n.return,r)}}i&64&&ub(n),i&512&&fc(n,n.return);break;case 3:if(Bs(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{bS(t,e)}catch(r){Ce(n,n.return,r)}}break;case 27:e===null&&i&4&&pb(n);case 26:case 5:Bs(t,n),e===null&&i&4&&fb(n),i&512&&fc(n,n.return);break;case 12:Bs(t,n);break;case 31:Bs(t,n),i&4&&yb(t,n);break;case 13:Bs(t,n),i&4&&_b(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=qA.bind(null,n),uR(t,n))));break;case 22:if(i=n.memoizedState!==null||Gs,!i){e=e!==null&&e.memoizedState!==null||mn,s=Gs;var a=mn;Gs=i,(mn=e)&&!a?zs(t,n,(n.subtreeFlags&8772)!==0):Bs(t,n),Gs=s,mn=a}break;case 30:break;default:Bs(t,n)}}function gb(t){var e=t.alternate;e!==null&&(t.alternate=null,gb(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Wm(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ye=null,ci=!1;function Fs(t,e,n){for(n=n.child;n!==null;)vb(t,e,n),n=n.sibling}function vb(t,e,n){if(Si&&typeof Si.onCommitFiberUnmount==="function")try{Si.onCommitFiberUnmount(Lc,n)}catch(a){}switch(n.tag){case 26:mn||vs(n,e),Fs(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:mn||vs(n,e);var i=Ye,s=ci;Wa(n.type)&&(Ye=n.stateNode,ci=!1),Fs(t,e,n),gc(n.stateNode),Ye=i,ci=s;break;case 5:mn||vs(n,e);case 6:if(i=Ye,s=ci,Ye=null,Fs(t,e,n),Ye=i,ci=s,Ye!==null)if(ci)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(n.stateNode)}catch(a){Ce(n,e,a)}else try{Ye.removeChild(n.stateNode)}catch(a){Ce(n,e,a)}break;case 18:Ye!==null&&(ci?(t=Ye,fx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Xo(t)):fx(Ye,n.stateNode));break;case 4:i=Ye,s=ci,Ye=n.stateNode.containerInfo,ci=!0,Fs(t,e,n),Ye=i,ci=s;break;case 0:case 11:case 14:case 15:Ga(2,n,e),mn||Ga(4,n,e),Fs(t,e,n);break;case 1:mn||(vs(n,e),i=n.stateNode,typeof i.componentWillUnmount==="function"&&hb(n,e,i)),Fs(t,e,n);break;case 21:Fs(t,e,n);break;case 22:mn=(i=mn)||n.memoizedState!==null,Fs(t,e,n),mn=i;break;default:Fs(t,e,n)}}function yb(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Xo(t)}catch(n){Ce(e,e.return,n)}}}function _b(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Xo(t)}catch(n){Ce(e,e.return,n)}}function BA(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new $_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new $_),e;default:throw Error(et(435,t.tag))}}function eh(t,e){var n=BA(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var s=YA.bind(null,t,i);i.then(s,s)}})}function oi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Wa(o.type)){Ye=o.stateNode,ci=!1;break t}break;case 5:Ye=o.stateNode,ci=!1;break t;case 3:case 4:Ye=o.stateNode.containerInfo,ci=!0;break t}o=o.return}if(Ye===null)throw Error(et(160));vb(a,r,s),Ye=null,ci=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)xb(e,t),e=e.sibling}var is=null;function xb(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:oi(e,t),li(t),i&4&&(Ga(3,t,t.return),zc(3,t),Ga(5,t,t.return));break;case 1:oi(e,t),li(t),i&512&&(mn||n===null||vs(n,n.return)),i&64&&Gs&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=is;if(oi(e,t),li(t),i&512&&(mn||n===null||vs(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){t:{i=t.type,n=t.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":if(a=s.getElementsByTagName("title")[0],!a||a[Ic]||a[Hn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"));Vn(a,i,n),a[Hn]=t,Nn(a),i=a;break t;case"link":var r=_x("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),Vn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=_x("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),Vn(a,i,n),s.head.appendChild(a);break;default:throw Error(et(468,i))}a[Hn]=t,Nn(a),i=a}t.stateNode=i}else xx(s,t.type,t.stateNode);else t.stateNode=yx(s,i,t.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?xx(s,t.type,t.stateNode):yx(s,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Up(t,t.memoizedProps,n.memoizedProps)}break;case 27:oi(e,t),li(t),i&512&&(mn||n===null||vs(n,n.return)),n!==null&&i&4&&Up(t,t.memoizedProps,n.memoizedProps);break;case 5:if(oi(e,t),li(t),i&512&&(mn||n===null||vs(n,n.return)),t.flags&32){s=t.stateNode;try{Fo(s,"")}catch(y){Ce(t,t.return,y)}}i&4&&t.stateNode!=null&&(s=t.memoizedProps,Up(t,s,n!==null?n.memoizedProps:s)),i&1024&&(Ip=!0);break;case 6:if(oi(e,t),li(t),i&4){if(t.stateNode===null)throw Error(et(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(y){Ce(t,t.return,y)}}break;case 3:if(yh=null,s=is,is=Xh(e.containerInfo),oi(e,t),is=s,li(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Xo(e.containerInfo)}catch(y){Ce(t,t.return,y)}Ip&&(Ip=!1,Sb(t));break;case 4:i=is,is=Xh(t.stateNode.containerInfo),oi(e,t),li(t),is=i;break;case 12:oi(e,t),li(t);break;case 31:oi(e,t),li(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,eh(t,i)));break;case 13:oi(e,t),li(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(cf=xi()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,eh(t,i)));break;case 22:s=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Gs,f=mn;if(Gs=c||s,mn=f||l,oi(e,t),mn=f,Gs=c,li(t),i&8192)t:for(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,s&&(n===null||l||Gs||mn||gr(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,u=d!==void 0&&d!==null&&d.hasOwnProperty("display")?d.display:null;o.style.display=u==null||typeof u==="boolean"?"":(""+u).trim()}}catch(y){Ce(l,l.return,y)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(y){Ce(l,l.return,y)}}}else if(e.tag===18){if(n===null){l=e;try{var p=l.stateNode;s?dx(p,!0):dx(l.stateNode,!1)}catch(y){Ce(l,l.return,y)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,eh(t,n))));break;case 19:oi(e,t),li(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,eh(t,i)));break;case 30:break;case 21:break;default:oi(e,t),li(t)}}function li(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(db(i)){n=i;break}i=i.return}if(n==null)throw Error(et(160));switch(n.tag){case 27:var s=n.stateNode,a=Op(t);Fh(t,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Fo(r,""),n.flags&=-33);var o=Op(t);Fh(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Op(t);bm(t,c,l);break;default:throw Error(et(161))}}catch(f){Ce(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Sb(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Sb(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Bs(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)mb(t,e.alternate,e),e=e.sibling}function gr(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Ga(4,e,e.return),gr(e);break;case 1:vs(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&hb(e,e.return,n),gr(e);break;case 27:gc(e.stateNode);case 26:case 5:vs(e,e.return),gr(e);break;case 22:e.memoizedState===null&&gr(e);break;case 30:gr(e);break;default:gr(e)}t=t.sibling}}function zs(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var i=e.alternate,s=t,a=e,r=a.flags;switch(a.tag){case 0:case 11:case 15:zs(s,a,n),zc(4,a);break;case 1:if(zs(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount==="function")try{s.componentDidMount()}catch(c){Ce(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)SS(l[s],o)}catch(c){Ce(i,i.return,c)}}n&&r&64&&ub(a),fc(a,a.return);break;case 27:pb(a);case 26:case 5:zs(s,a,n),n&&i===null&&r&4&&fb(a),fc(a,a.return);break;case 12:zs(s,a,n);break;case 31:zs(s,a,n),n&&r&4&&yb(s,a);break;case 13:zs(s,a,n),n&&r&4&&_b(s,a);break;case 22:a.memoizedState===null&&zs(s,a,n),fc(a,a.return);break;case 30:break;default:zs(s,a,n)}e=e.sibling}}function bg(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Fc(n))}function Mg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Fc(t))}function ns(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)bb(t,e,n,i),e=e.sibling}function bb(t,e,n,i){var s=e.flags;switch(e.tag){case 0:case 11:case 15:ns(t,e,n,i),s&2048&&zc(9,e);break;case 1:ns(t,e,n,i);break;case 3:ns(t,e,n,i),s&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Fc(t)));break;case 12:if(s&2048){ns(t,e,n,i),t=e.stateNode;try{var a=e.memoizedProps,r=a.id,o=a.onPostCommit;typeof o==="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Ce(e,e.return,l)}}else ns(t,e,n,i);break;case 31:ns(t,e,n,i);break;case 13:ns(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,r=e.alternate,e.memoizedState!==null?a._visibility&2?ns(t,e,n,i):dc(t,e):a._visibility&2?ns(t,e,n,i):(a._visibility|=2,fo(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),s&2048&&bg(r,e);break;case 24:ns(t,e,n,i),s&2048&&Mg(e.alternate,e);break;default:ns(t,e,n,i)}}function fo(t,e,n,i,s){s=s&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var a=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:fo(a,r,o,l,s),zc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?fo(a,r,o,l,s):dc(a,r):(f._visibility|=2,fo(a,r,o,l,s)),s&&c&2048&&bg(r.alternate,r);break;case 24:fo(a,r,o,l,s),s&&c&2048&&Mg(r.alternate,r);break;default:fo(a,r,o,l,s)}e=e.sibling}}function dc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,s=i.flags;switch(i.tag){case 22:dc(n,i),s&2048&&bg(i.alternate,i);break;case 24:dc(n,i),s&2048&&Mg(i.alternate,i);break;default:dc(n,i)}e=e.sibling}}var ec=8192;function ho(t,e,n){if(t.subtreeFlags&ec)for(t=t.child;t!==null;)Mb(t,e,n),t=t.sibling}function Mb(t,e,n){switch(t.tag){case 26:ho(t,e,n),t.flags&ec&&t.memoizedState!==null&&bR(n,is,t.memoizedState,t.memoizedProps);break;case 5:ho(t,e,n);break;case 3:case 4:var i=is;is=Xh(t.stateNode.containerInfo),ho(t,e,n),is=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=ec,ec=16777216,ho(t,e,n),ec=i):ho(t,e,n));break;default:ho(t,e,n)}}function Eb(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Yl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Cn=i,wb(i,t)}Eb(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Tb(t),t=t.sibling}function Tb(t){switch(t.tag){case 0:case 11:case 15:Yl(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:Yl(t);break;case 12:Yl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,gh(t)):Yl(t);break;default:Yl(t)}}function gh(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Cn=i,wb(i,t)}Eb(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ga(8,e,e.return),gh(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,gh(e));break;default:gh(e)}t=t.sibling}}function wb(t,e){for(;Cn!==null;){var n=Cn;switch(n.tag){case 0:case 11:case 15:Ga(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Fc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Cn=i;else t:for(n=t;Cn!==null;){i=Cn;var s=i.sibling,a=i.return;if(gb(i),i===n){Cn=null;break t}if(s!==null){s.return=a,Cn=s;break t}Cn=a}}}var zA={getCacheForType:function(t){var e=kn(gn),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return kn(gn).controller.signal}},HA=typeof WeakMap==="function"?WeakMap:Map,Se=0,ze=null,ce=null,fe=0,Re=0,gi=null,Ca=!1,Qo=!1,Eg=!1,js=0,an=0,ka=0,Mr=0,Tg=0,_i=0,Go=0,pc=null,ui=null,Mm=!1,cf=0,Ab=0,Bh=1/0,zh=null,Oa=null,En=0,Ia=null,ko=null,Ys=0,Em=0,Tm=null,Rb=null,mc=0,wm=null;function Gi(){return(Se&2)!==0&&fe!==0?fe&-fe:kt.T!==null?Ag():Hx()}function Cb(){if(_i===0)if((fe&536870912)===0||ge){var t=Yu;Yu<<=1,(Yu&3932160)===0&&(Yu=262144),_i=t}else _i=536870912;return t=Ei.current,t!==null&&(t.flags|=32),_i}function hi(t,e,n){if(t===ze&&(Re===2||Re===9)||t.cancelPendingCommit!==null)Vo(t,0),Na(t,fe,_i,!1);if(Kh(t,n),(Se&2)===0||t!==ze)t===ze&&((Se&2)===0&&(Mr|=n),an===4&&Na(t,fe,_i,!1)),$s(t)}function Nb(t,e,n){if((Se&6)!==0)throw Error(et(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Uc(t,e),s=i?VA(t,e):Pp(t,e,!0),a=i;do{if(s===0){Qo&&!i&&Na(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!GA(n)){s=Pp(t,e,!1),a=!1;continue}if(s===2){if(a=e,t.errorRecoveryDisabledLanes&a)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;s=pc;var l=o.current.memoizedState.isDehydrated;if(l&&(Vo(o,r).flags|=256),r=Pp(o,r,!1),r!==2){if(Eg&&!l){o.errorRecoveryDisabledLanes|=a,Mr|=a,s=4;break t}a=ui,ui=s,a!==null&&(ui===null?ui=a:ui.push.apply(ui,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Vo(t,0),Na(t,e,0,!0);break}t:{switch(i=t,a=s,a){case 0:case 1:throw Error(et(345));case 4:if((e&4194048)!==e)break;case 6:Na(i,e,_i,!Ca);break t;case 2:ui=null;break;case 3:case 5:break;default:throw Error(et(329))}if((e&62914560)===e&&(s=cf+300-xi(),10<s)){if(Na(i,e,_i,!Ca),Jh(i,0,!0)!==0)break t;Ys=e,i.timeoutHandle=Kb(tx.bind(null,i,n,ui,zh,Mm,e,_i,Mr,Go,Ca,a,"Throttled",-0,0),s);break t}tx(i,n,ui,zh,Mm,e,_i,Mr,Go,Ca,a,null,-0,0)}}break}while(1);$s(t)}function tx(t,e,n,i,s,a,r,o,l,c,f,d,u,p){if(t.timeoutHandle=-1,d=e.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vs},Mb(e,a,d);var y=(a&62914560)===a?cf-xi():(a&4194048)===a?Ab-xi():0;if(y=MR(d,y),y!==null){Ys=a,t.cancelPendingCommit=y(nx.bind(null,t,e,a,n,i,s,r,o,l,f,d,null,u,p)),Na(t,a,r,!c);return}}nx(t,e,a,n,i,s,r,o,l)}function GA(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Mi(a(),s))return!1}catch(r){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Na(t,e,n,i){e&=~Tg,e&=~Mr,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var s=e;0<s;){var a=31-bi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Px(t,n,e)}function uf(){return(Se&6)===0?(Hc(0,!1),!1):!0}function wg(){if(ce!==null){if(Re===0)var t=ce.return;else t=ce,Ws=Ur=null,hg(t),Lo=null,Mc=0,t=ce;for(;t!==null;)cb(t.alternate,t),t=t.return;ce=null}}function Vo(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,aR(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Ys=0,wg(),ze=t,ce=n=Xs(t.current,null),fe=e,Re=0,gi=null,Ca=!1,Qo=Uc(t,e),Eg=!1,Go=_i=Tg=Mr=ka=an=0,ui=pc=null,Mm=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var s=31-bi(i),a=1<<s;e|=t[s],i&=~a}return js=e,ef(),n}function Db(t,e){ee=null,kt.H=Tc,e===Zo||e===sf?(e=L_(),Re=3):e===sg?(e=L_(),Re=4):Re=e===xg?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,gi=e,ce===null&&(an=1,Ih(t,Bi(e,t.current)))}function Lb(){var t=Ei.current;return t===null?!0:(fe&4194048)===fe?Hi===null?!0:!1:(fe&62914560)===fe||(fe&536870912)!==0?t===Hi:!1}function Ub(){var t=kt.H;return kt.H=Tc,t===null?Tc:t}function Ob(){var t=kt.A;return kt.A=zA,t}function Hh(){an=4,Ca||(fe&4194048)!==fe&&Ei.current!==null||(Qo=!0),(ka&134217727)===0&&(Mr&134217727)===0||ze===null||Na(ze,fe,_i,!1)}function Pp(t,e,n){var i=Se;Se|=2;var s=Ub(),a=Ob();if(ze!==t||fe!==e)zh=null,Vo(t,e);e=!1;var r=an;t:do try{if(Re!==0&&ce!==null){var o=ce,l=gi;switch(Re){case 8:wg(),r=6;break t;case 3:case 2:case 9:case 6:Ei.current===null&&(e=!0);var c=Re;if(Re=0,gi=null,Ao(t,o,l,c),n&&Qo){r=0;break t}break;default:c=Re,Re=0,gi=null,Ao(t,o,l,c)}}kA(),r=an;break}catch(f){Db(t,f)}while(1);return e&&t.shellSuspendCounter++,Ws=Ur=null,Se=i,kt.H=s,kt.A=a,ce===null&&(ze=null,fe=0,ef()),r}function kA(){for(;ce!==null;)Ib(ce)}function VA(t,e){var n=Se;Se|=2;var i=Ub(),s=Ob();ze!==t||fe!==e?(zh=null,Bh=xi()+500,Vo(t,e)):Qo=Uc(t,e);t:do try{if(Re!==0&&ce!==null){e=ce;var a=gi;e:switch(Re){case 1:Re=0,gi=null,Ao(t,e,a,1);break;case 2:case 9:if(D_(a)){Re=0,gi=null,ex(e);break}e=function(){Re!==2&&Re!==9||ze!==t||(Re=7),$s(t)},a.then(e,e);break t;case 3:Re=7;break t;case 4:Re=5;break t;case 7:D_(a)?(Re=0,gi=null,ex(e)):(Re=0,gi=null,Ao(t,e,a,7));break;case 5:var r=null;switch(ce.tag){case 26:r=ce.memoizedState;case 5:case 27:var o=ce;if(r?nM(r):o.stateNode.complete){Re=0,gi=null;var l=o.sibling;if(l!==null)ce=l;else{var c=o.return;c!==null?(ce=c,hf(c)):ce=null}break e}}Re=0,gi=null,Ao(t,e,a,5);break;case 6:Re=0,gi=null,Ao(t,e,a,6);break;case 8:wg(),an=6;break t;default:throw Error(et(462))}}WA();break}catch(f){Db(t,f)}while(1);if(Ws=Ur=null,kt.H=i,kt.A=s,Se=n,ce!==null)return 0;return ze=null,fe=0,ef(),an}function WA(){for(;ce!==null&&!uw();)Ib(ce)}function Ib(t){var e=lb(t.alternate,t,js);t.memoizedProps=t.pendingProps,e===null?hf(t):ce=e}function ex(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Z_(n,e,e.pendingProps,e.type,void 0,fe);break;case 11:e=Z_(n,e,e.pendingProps,e.type.render,e.ref,fe);break;case 5:hg(e);default:cb(n,e),e=ce=fS(e,js),e=lb(n,e,js)}t.memoizedProps=t.pendingProps,e===null?hf(t):ce=e}function Ao(t,e,n,i){Ws=Ur=null,hg(e),Lo=null,Mc=0;var s=e.return;try{if(LA(t,s,e,n,fe)){an=1,Ih(t,Bi(n,t.current)),ce=null;return}}catch(a){if(s!==null)throw ce=s,a;an=1,Ih(t,Bi(n,t.current)),ce=null;return}if(e.flags&32768){if(ge||i===1)t=!0;else if(Qo||(fe&536870912)!==0)t=!1;else if(Ca=t=!0,i===2||i===9||i===3||i===6)i=Ei.current,i!==null&&i.tag===13&&(i.flags|=16384);Pb(e,t)}else hf(e)}function hf(t){var e=t;do{if((e.flags&32768)!==0){Pb(e,Ca);return}t=e.return;var n=IA(e.alternate,e,js);if(n!==null){ce=n;return}if(e=e.sibling,e!==null){ce=e;return}ce=e=t}while(e!==null);an===0&&(an=5)}function Pb(t,e){do{var n=PA(t.alternate,t);if(n!==null){n.flags&=32767,ce=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ce=t;return}ce=t=n}while(t!==null);an=6,ce=null}function nx(t,e,n,i,s,a,r,o,l){t.cancelPendingCommit=null;do ff();while(En!==0);if((Se&6)!==0)throw Error(et(327));if(e!==null){if(e===t.current)throw Error(et(177));if(a=e.lanes|e.childLanes,a|=Km,xw(t,n,a,r,o,l),t===ze&&(ce=ze=null,fe=0),ko=e,Ia=t,Ys=n,Em=a,Tm=s,Rb=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,ZA(Eh,function(){return Gb(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=kt.T,kt.T=null,s=be.p,be.p=2,r=Se,Se|=4;try{FA(t,e,n)}finally{Se=r,be.p=s,kt.T=i}}En=1,Fb(),Bb(),zb()}}function Fb(){if(En===1){En=0;var t=Ia,e=ko,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=kt.T,kt.T=null;var i=be.p;be.p=2;var s=Se;Se|=4;try{xb(e,t);var a=Lm,r=sS(t.containerInfo),{focusedElem:o,selectionRange:l}=a;if(r!==o&&o&&o.ownerDocument&&iS(o.ownerDocument.documentElement,o)){if(l!==null&&Jm(o)){var{start:c,end:f}=l;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var d=o.ownerDocument||document,u=d&&d.defaultView||window;if(u.getSelection){var p=u.getSelection(),y=o.textContent.length,b=Math.min(l.start,y),g=l.end===void 0?b:Math.min(l.end,y);!p.extend&&b>g&&(r=g,g=b,b=r);var h=E_(o,b),m=E_(o,g);if(h&&m&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var _=d.createRange();_.setStart(h.node,h.offset),p.removeAllRanges(),b>g?(p.addRange(_),p.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),p.addRange(_))}}}}d=[];for(p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Zh=!!Dm,Lm=Dm=null}finally{Se=s,be.p=i,kt.T=n}}t.current=e,En=2}}function Bb(){if(En===2){En=0;var t=Ia,e=ko,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=kt.T,kt.T=null;var i=be.p;be.p=2;var s=Se;Se|=4;try{mb(t,e.alternate,e)}finally{Se=s,be.p=i,kt.T=n}}En=3}}function zb(){if(En===4||En===3){En=0,hw();var t=Ia,e=ko,n=Ys,i=Rb;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?En=5:(En=0,ko=Ia=null,Hb(t,t.pendingLanes));var s=t.pendingLanes;if(s===0&&(Oa=null),Vm(n),e=e.stateNode,Si&&typeof Si.onCommitFiberRoot==="function")try{Si.onCommitFiberRoot(Lc,e,void 0,(e.current.flags&128)===128)}catch(l){}if(i!==null){e=kt.T,s=be.p,be.p=2,kt.T=null;try{for(var a=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{kt.T=e,be.p=s}}(Ys&3)!==0&&ff(),$s(t),s=t.pendingLanes,(n&261930)!==0&&(s&42)!==0?t===wm?mc++:(mc=0,wm=t):mc=0,Hc(0,!1)}}function Hb(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Fc(e)))}function ff(){return Fb(),Bb(),zb(),Gb()}function Gb(){if(En!==5)return!1;var t=Ia,e=Em;Em=0;var n=Vm(Ys),i=kt.T,s=be.p;try{be.p=32>n?32:n,kt.T=null,n=Tm,Tm=null;var a=Ia,r=Ys;if(En=0,ko=Ia=null,Ys=0,(Se&6)!==0)throw Error(et(331));var o=Se;if(Se|=4,Tb(a.current),bb(a,a.current,r,n),Se=o,Hc(0,!1),Si&&typeof Si.onPostCommitFiberRoot==="function")try{Si.onPostCommitFiberRoot(Lc,a)}catch(l){}return!0}finally{be.p=s,kt.T=i,Hb(t,e)}}function ix(t,e,n){e=Bi(n,e),e=_m(t.stateNode,e,2),t=br(t,e,2),t!==null&&(Kh(t,2),$s(t))}function Ce(t,e,n){if(t.tag===3)ix(t,t,n);else for(;e!==null;){if(e.tag===3){ix(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof i.componentDidCatch==="function"&&(Oa===null||!Oa.has(i))){t=Bi(n,t),n=nb(2),i=br(e,n,2),i!==null&&(ib(n,i,e,t),Kh(i,2),$s(i));break}}e=e.return}}function Fp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new HA;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(Eg=!0,s.add(n),t=XA.bind(null,t,e,n),e.then(t,t))}function XA(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,ze===t&&(fe&n)===n&&(an===4||an===3&&(fe&62914560)===fe&&300>xi()-cf?(Se&2)===0&&Vo(t,0):Tg|=n,Go===fe&&(Go=0)),$s(t)}function kb(t,e){e===0&&(e=Ix()),t=Lr(t,e),t!==null&&(Kh(t,e),$s(t))}function qA(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),kb(t,n)}function YA(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:i,memoizedState:s}=t;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(et(314))}i!==null&&i.delete(e),kb(t,n)}function ZA(t,e){return km(t,e)}var Gh=null,po=null,Am=!1,kh=!1,Bp=!1,Da=0;function $s(t){t!==po&&t.next===null&&(po===null?Gh=po=t:po=po.next=t),kh=!0,Am||(Am=!0,JA())}function Hc(t,e){if(!Bp&&kh){Bp=!0;do{var n=!1;for(var i=Gh;i!==null;){if(!e)if(t!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-bi(42|t)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,sx(i,a))}else a=fe,a=Jh(i,i===ze?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Uc(i,a)||(n=!0,sx(i,a));i=i.next}}while(n);Bp=!1}}function QA(){Vb()}function Vb(){kh=Am=!1;var t=0;Da!==0&&sR()&&(t=Da);for(var e=xi(),n=null,i=Gh;i!==null;){var s=i.next,a=Wb(i,e);if(a===0)i.next=null,n===null?Gh=s:n.next=s,s===null&&(po=n);else if(n=i,t!==0||(a&3)!==0)kh=!0;i=s}En!==0&&En!==5||Hc(t,!1),Da!==0&&(Da=0)}function Wb(t,e){for(var{suspendedLanes:n,pingedLanes:i,expirationTimes:s}=t,a=t.pendingLanes&-62914561;0<a;){var r=31-bi(a),o=1<<r,l=s[r];if(l===-1){if((o&n)===0||(o&i)!==0)s[r]=_w(o,e)}else l<=e&&(t.expiredLanes|=o);a&=~o}if(e=ze,n=fe,n=Jh(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(Re===2||Re===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&pp(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Uc(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&pp(i),Vm(n)){case 2:case 8:n=Ux;break;case 32:n=Eh;break;case 268435456:n=Ox;break;default:n=Eh}return i=Xb.bind(null,t),n=km(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&pp(i),t.callbackPriority=2,t.callbackNode=null,2}function Xb(t,e){if(En!==0&&En!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(ff()&&t.callbackNode!==n)return null;var i=fe;if(i=Jh(t,t===ze?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0)return null;return Nb(t,i,e),Wb(t,xi()),t.callbackNode!=null&&t.callbackNode===n?Xb.bind(null,t):null}function sx(t,e){if(ff())return null;Nb(t,e,!0)}function JA(){rR(function(){(Se&6)!==0?km(Lx,QA):Vb()})}function Ag(){if(Da===0){var t=Bo;t===0&&(t=qu,qu<<=1,(qu&261888)===0&&(qu=256)),Da=t}return Da}function ax(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:rh(""+t)}function rx(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function KA(t,e,n,i,s){if(e==="submit"&&n&&n.stateNode===s){var a=ax((s[fi]||null).action),r=i.submitter;r&&(e=(e=r[fi]||null)?ax(e.formAction):r.getAttribute("formAction"),e!==null&&(a=e,r=null));var o=new jh("action","action",null,i,s);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Da!==0){var l=r?rx(s,r):new FormData(s);vm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a==="function"&&(o.preventDefault(),l=r?rx(s,r):new FormData(s),vm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(nc=0;nc<am.length;nc++)ic=am[nc],Rm=ic.toLowerCase(),Cm=ic[0].toUpperCase()+ic.slice(1),ss(Rm,"on"+Cm);var ic,Rm,Cm,nc;ss(rS,"onAnimationEnd");ss(oS,"onAnimationIteration");ss(lS,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(fA,"onTransitionRun");ss(dA,"onTransitionStart");ss(pA,"onTransitionCancel");ss(cS,"onTransitionEnd");Po("onMouseEnter",["mouseout","mouseover"]);Po("onMouseLeave",["mouseout","mouseover"]);Po("onPointerEnter",["pointerout","pointerover"]);Po("onPointerLeave",["pointerout","pointerover"]);Cr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Cr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Cr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Cr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Cr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Cr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wc));function qb(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;t:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){wh(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){wh(f)}s.currentTarget=null,a=l}}}}function le(t,e){var n=e[Kp];n===void 0&&(n=e[Kp]=new Set);var i=t+"__bubble";n.has(i)||(Zb(e,t,2,!1),n.add(i))}function zp(t,e,n){var i=0;e&&(i|=4),Zb(n,t,i,e)}var nh="_reactListening"+Math.random().toString(36).slice(2);function Yb(t){if(!t[nh]){t[nh]=!0,Gx.forEach(function(n){n!=="selectionchange"&&(jA.has(n)||zp(n,!1,t),zp(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[nh]||(e[nh]=!0,zp("selectionchange",!1,e))}}function Zb(t,e,n,i){switch(aM(e)){case 2:var s=RR;break;case 8:s=CR;break;default:s=Dg}n=s.bind(null,e,n,t),s=void 0,!nm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Hp(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=yo(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Qx(function(){var c=a,f=qm(n),d=[];t:{var u=uS.get(t);if(u!==void 0){var p=jh,y=t;switch(t){case"keypress":if(lh(n)===0)break t;case"keydown":case"keyup":p=Ww;break;case"focusin":y="focus",p=_p;break;case"focusout":y="blur",p=_p;break;case"beforeblur":case"afterblur":p=_p;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=m_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Lw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Yw;break;case rS:case oS:case lS:p=Iw;break;case cS:p=Qw;break;case"scroll":case"scrollend":p=Nw;break;case"wheel":p=Kw;break;case"copy":case"cut":case"paste":p=Fw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=v_;break;case"toggle":case"beforetoggle":p=$w}var b=(e&4)!==0,g=!b&&(t==="scroll"||t==="scrollend"),h=b?u!==null?u+"Capture":null:u;b=[];for(var m=c,_;m!==null;){var x=m;if(_=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||_===null||h===null||(x=yc(m,h),x!=null&&b.push(Ac(m,x,_))),g)break;m=m.return}0<b.length&&(u=new p(u,y,null,n,f),d.push({event:u,listeners:b}))}}if((e&7)===0){t:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==em&&(y=n.relatedTarget||n.fromElement)&&(yo(y)||y[Oc]))break t;if(p||u){if(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,p){if(y=n.relatedTarget||n.toElement,p=c,y=y?yo(y):null,y!==null&&(g=Dc(y),b=y.tag,y!==g||b!==5&&b!==27&&b!==6))y=null}else p=null,y=c;if(p!==y){if(b=m_,x="onMouseLeave",h="onMouseEnter",m="mouse",t==="pointerout"||t==="pointerover")b=v_,x="onPointerLeave",h="onPointerEnter",m="pointer";if(g=p==null?u:Kl(p),_=y==null?u:Kl(y),u=new b(x,m+"leave",p,n,f),u.target=g,u.relatedTarget=_,x=null,yo(f)===c&&(b=new b(h,m+"enter",y,n,f),b.target=_,b.relatedTarget=g,x=b),g=x,p&&y)e:{b=$A,h=p,m=y,_=0;for(x=h;x;x=b(x))_++;x=0;for(var T=m;T;T=b(T))x++;for(;0<_-x;)h=b(h),_--;for(;0<x-_;)m=b(m),x--;for(;_--;){if(h===m||m!==null&&h===m.alternate){b=h;break e}h=b(h),m=b(m)}b=null}else b=null;p!==null&&ox(d,u,p,b,!1),y!==null&&g!==null&&ox(d,g,y,b,!0)}}}t:{if(u=c?Kl(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=S_;else if(x_(u))if(eS)A=cA;else{A=oA;var v=rA}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Xm(c.elementType)&&(A=S_):A=lA;if(A&&(A=A(t,c))){tS(d,A,n,f);break t}v&&v(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&tm(u,"number",u.value)}switch(v=c?Kl(c):window,t){case"focusin":if(x_(v)||v.contentEditable==="true")So=v,im=c,rc=null;break;case"focusout":rc=im=So=null;break;case"mousedown":sm=!0;break;case"contextmenu":case"mouseup":case"dragend":sm=!1,T_(d,n,f);break;case"selectionchange":if(hA)break;case"keydown":case"keyup":T_(d,n,f)}var M;if(Qm)t:{switch(t){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else xo?jx(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");if(R&&(Kx&&n.locale!=="ko"&&(xo||R!=="onCompositionStart"?R==="onCompositionEnd"&&xo&&(M=Jx()):(Ra=f,Ym=("value"in Ra)?Ra.value:Ra.textContent,xo=!0)),v=Vh(c,R),0<v.length&&(R=new g_(R,t,null,n,f),d.push({event:R,listeners:v}),M?R.data=M:(M=$x(n),M!==null&&(R.data=M)))),M=eA?nA(t,n):iA(t,n))R=Vh(c,"onBeforeInput"),0<R.length&&(v=new g_("onBeforeInput","beforeinput",null,n,f),d.push({event:v,listeners:R}),v.data=M);KA(d,t,c,n,f)}qb(d,e)})}function Ac(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Vh(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=yc(t,n),s!=null&&i.unshift(Ac(t,s,a)),s=yc(t,e),s!=null&&i.push(Ac(t,s,a))),t.tag===3)return i;t=t.return}return[]}function $A(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function ox(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=yc(n,a),c!=null&&r.unshift(Ac(n,c,l))):s||(c=yc(n,a),c!=null&&r.push(Ac(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var tR=/\r\n?/g,eR=/\u0000|\uFFFD/g;function lx(t){return(typeof t==="string"?t:""+t).replace(tR,`
`).replace(eR,"")}function Qb(t,e){return e=lx(e),lx(t)===e?!0:!1}function Oe(t,e,n,i,s,a){switch(n){case"children":typeof i==="string"?e==="body"||e==="textarea"&&i===""||Fo(t,i):(typeof i==="number"||typeof i==="bigint")&&e!=="body"&&Fo(t,""+i);break;case"className":Qu(t,"class",i);break;case"tabIndex":Qu(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Qu(t,n,i);break;case"style":Zx(t,i,a);break;case"data":if(e!=="object"){Qu(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i==="function"||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=rh(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a==="function"&&(n==="formAction"?(e!=="input"&&Oe(t,e,"name",s.name,s,null),Oe(t,e,"formEncType",s.formEncType,s,null),Oe(t,e,"formMethod",s.formMethod,s,null),Oe(t,e,"formTarget",s.formTarget,s,null)):(Oe(t,e,"encType",s.encType,s,null),Oe(t,e,"method",s.method,s,null),Oe(t,e,"target",s.target,s,null)));if(i==null||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=rh(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Vs);break;case"onScroll":i!=null&&le("scroll",t);break;case"onScrollEnd":i!=null&&le("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"muted":t.muted=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i==="function"||typeof i==="boolean"||typeof i==="symbol"){t.removeAttribute("xlink:href");break}n=rh(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i==="function"||typeof i==="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":le("beforetoggle",t),le("toggle",t),ah(t,"popover",i);break;case"xlinkActuate":Is(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Is(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Is(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Is(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Is(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Is(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Is(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Is(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Is(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ah(t,"is",i);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Rw.get(n)||n,ah(t,n,i)}}function Nm(t,e,n,i,s,a){switch(n){case"style":Zx(t,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));t.innerHTML=n}}break;case"children":typeof i==="string"?Fo(t,i):(typeof i==="number"||typeof i==="bigint")&&Fo(t,""+i);break;case"onScroll":i!=null&&le("scroll",t);break;case"onScrollEnd":i!=null&&le("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Vs);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!kx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),e=n.slice(2,s?n.length-7:void 0),a=t[fi]||null,a=a!=null?a[n]:null,typeof a==="function"&&t.removeEventListener(e,a,s),typeof i==="function")){typeof a!=="function"&&a!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,s);break t}n in t?t[n]=i:i===!0?t.setAttribute(n,""):ah(t,n,i)}}}function Vn(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",t),le("load",t);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(et(137,e));default:Oe(t,e,a,r,n,null)}}s&&Oe(t,e,"srcSet",n.srcSet,n,null),i&&Oe(t,e,"src",n.src,n,null);return;case"input":le("invalid",t);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(et(137,e));break;default:Oe(t,e,i,f,n,null)}}Xx(t,a,o,l,c,r,s,!1);return;case"select":le("invalid",t),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Oe(t,e,s,o,n,null)}e=a,n=r,t.multiple=!!i,e!=null?Co(t,!!i,e,!1):n!=null&&Co(t,!!i,n,!0);return;case"textarea":le("invalid",t),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(et(91));break;default:Oe(t,e,r,o,n,null)}Yx(t,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!=="function"&&typeof i!=="symbol";break;default:Oe(t,e,l,i,n,null)}return;case"dialog":le("beforetoggle",t),le("toggle",t),le("cancel",t),le("close",t);break;case"iframe":case"object":le("load",t);break;case"video":case"audio":for(i=0;i<wc.length;i++)le(wc[i],t);break;case"image":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"embed":case"source":case"link":le("error",t),le("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(et(137,e));default:Oe(t,e,c,i,n,null)}return;default:if(Xm(e)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Nm(t,e,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Oe(t,e,o,i,n,null))}function nR(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Oe(t,e,p,null,i,d)}}for(var u in i){var p=i[u];if(d=n[u],i.hasOwnProperty(u)&&(p!=null||d!=null))switch(u){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(et(137,e));break;default:p!==d&&Oe(t,e,u,p,i,d)}}$p(t,r,o,l,c,f,a,s);return;case"select":p=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Oe(t,e,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Oe(t,e,s,a,i,l)}e=o,n=r,i=p,u!=null?Co(t,!!n,u,!1):!!i!==!!n&&(e!=null?Co(t,!!n,e,!0):Co(t,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Oe(t,e,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(et(91));break;default:s!==a&&Oe(t,e,r,s,i,a)}qx(t,u,p);return;case"option":for(var y in n)if(u=n[y],n.hasOwnProperty(y)&&u!=null&&!i.hasOwnProperty(y))switch(y){case"selected":t.selected=!1;break;default:Oe(t,e,y,null,i,u)}for(l in i)if(u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null))switch(l){case"selected":t.selected=u&&typeof u!=="function"&&typeof u!=="symbol";break;default:Oe(t,e,l,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)u=n[b],n.hasOwnProperty(b)&&u!=null&&!i.hasOwnProperty(b)&&Oe(t,e,b,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(et(137,e));break;default:Oe(t,e,c,u,i,p)}return;default:if(Xm(e)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&Nm(t,e,g,void 0,i,u);for(f in i)u=i[f],p=n[f],!i.hasOwnProperty(f)||u===p||u===void 0&&p===void 0||Nm(t,e,f,u,i,p);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&Oe(t,e,h,null,i,u);for(d in i)u=i[d],p=n[d],!i.hasOwnProperty(d)||u===p||u==null&&p==null||Oe(t,e,d,u,i,p)}function cx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function iR(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],{transferSize:a,initiatorType:r,duration:o}=s;if(a&&o&&cx(r)){r=0,o=s.responseEnd;for(i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,d=l.initiatorType;f&&cx(d)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(a+r)/(s.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var Dm=null,Lm=null;function Wh(t){return t.nodeType===9?t:t.ownerDocument}function ux(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Jb(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Um(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Gp=null;function sR(){var t=window.event;if(t&&t.type==="popstate"){if(t===Gp)return!1;return Gp=t,!0}return Gp=null,!1}var Kb=typeof setTimeout==="function"?setTimeout:void 0,aR=typeof clearTimeout==="function"?clearTimeout:void 0,hx=typeof Promise==="function"?Promise:void 0,rR=typeof queueMicrotask==="function"?queueMicrotask:typeof hx<"u"?function(t){return hx.resolve(null).then(t).catch(oR)}:Kb;function oR(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function fx(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(s),Xo(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")gc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,gc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Ic]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&gc(t.ownerDocument.body);n=s}while(n);Xo(e)}function dx(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function Om(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Om(n),Wm(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function lR(t,e,n,i){for(;t.nodeType===1;){var s=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!i)if(e==="input"&&t.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;else if(!t[Ic])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(a!==s.rel||t.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||t.getAttribute("title")!==(s.title==null?null:s.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(s.src==null?null:s.src)||t.getAttribute("type")!==(s.type==null?null:s.type)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=ki(t.nextSibling),t===null)break}return null}function cR(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=ki(t.nextSibling),t===null)return null}return t}function jb(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=ki(t.nextSibling),t===null)return null}return t}function Im(t){return t.data==="$?"||t.data==="$~"}function Pm(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function uR(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function ki(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Fm=null;function px(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return ki(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function mx(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function $b(t,e,n){switch(e=Wh(n),t){case"html":if(t=e.documentElement,!t)throw Error(et(452));return t;case"head":if(t=e.head,!t)throw Error(et(453));return t;case"body":if(t=e.body,!t)throw Error(et(454));return t;default:throw Error(et(451))}}function gc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Wm(t)}var Vi=new Map,gx=new Set;function Xh(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ta=be.d;be.d={f:hR,r:fR,D:dR,C:pR,L:mR,m:gR,X:yR,S:vR,M:_R};function hR(){var t=ta.f(),e=uf();return t||e}function fR(t){var e=qo(t);e!==null&&e.tag===5&&e.type==="form"?ZS(e):ta.r(t)}var Jo=typeof document>"u"?null:document;function tM(t,e,n){var i=Jo;if(i&&typeof e==="string"&&e){var s=Fi(e);s='link[rel="'+t+'"][href="'+s+'"]',typeof n==="string"&&(s+='[crossorigin="'+n+'"]'),gx.has(s)||(gx.add(s),t={rel:t,crossOrigin:n,href:e},i.querySelector(s)===null&&(e=i.createElement("link"),Vn(e,"link",t),Nn(e),i.head.appendChild(e)))}}function dR(t){ta.D(t),tM("dns-prefetch",t,null)}function pR(t,e){ta.C(t,e),tM("preconnect",t,e)}function mR(t,e,n){ta.L(t,e,n);var i=Jo;if(i&&t&&e){var s='link[rel="preload"][as="'+Fi(e)+'"]';e==="image"?n&&n.imageSrcSet?(s+='[imagesrcset="'+Fi(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(s+='[imagesizes="'+Fi(n.imageSizes)+'"]')):s+='[href="'+Fi(t)+'"]':s+='[href="'+Fi(t)+'"]';var a=s;switch(e){case"style":a=Wo(t);break;case"script":a=Ko(t)}Vi.has(a)||(t=Xe({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Vi.set(a,t),i.querySelector(s)!==null||e==="style"&&i.querySelector(Gc(a))||e==="script"&&i.querySelector(kc(a))||(e=i.createElement("link"),Vn(e,"link",t),Nn(e),i.head.appendChild(e)))}}function gR(t,e){ta.m(t,e);var n=Jo;if(n&&t){var i=e&&typeof e.as==="string"?e.as:"script",s='link[rel="modulepreload"][as="'+Fi(i)+'"][href="'+Fi(t)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Ko(t)}if(!Vi.has(a)&&(t=Xe({rel:"modulepreload",href:t},e),Vi.set(a,t),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(kc(a)))return}i=n.createElement("link"),Vn(i,"link",t),Nn(i),n.head.appendChild(i)}}}function vR(t,e,n){ta.S(t,e,n);var i=Jo;if(i&&t){var s=Ro(i).hoistableStyles,a=Wo(t);e=e||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Gc(a)))o.loading=5;else{t=Xe({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Vi.get(a))&&Rg(t,n);var l=r=i.createElement("link");Nn(l),Vn(l,"link",t),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,vh(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function yR(t,e){ta.X(t,e);var n=Jo;if(n&&t){var i=Ro(n).hoistableScripts,s=Ko(t),a=i.get(s);a||(a=n.querySelector(kc(s)),a||(t=Xe({src:t,async:!0},e),(e=Vi.get(s))&&Cg(t,e),a=n.createElement("script"),Nn(a),Vn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function _R(t,e){ta.M(t,e);var n=Jo;if(n&&t){var i=Ro(n).hoistableScripts,s=Ko(t),a=i.get(s);a||(a=n.querySelector(kc(s)),a||(t=Xe({src:t,async:!0,type:"module"},e),(e=Vi.get(s))&&Cg(t,e),a=n.createElement("script"),Nn(a),Vn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function vx(t,e,n,i){var s=(s=La.current)?Xh(s):null;if(!s)throw Error(et(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=Wo(n.href),n=Ro(s).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=Wo(n.href);var a=Ro(s).hoistableStyles,r=a.get(t);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,r),(a=s.querySelector(Gc(t)))&&!a._p&&(r.instance=a,r.state.loading=5),Vi.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Vi.set(t,n),a||xR(s,t,n,r.state))),e&&i===null)throw Error(et(528,""));return r}if(e&&i!==null)throw Error(et(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=Ko(n),n=Ro(s).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(et(444,t))}}function Wo(t){return'href="'+Fi(t)+'"'}function Gc(t){return'link[rel="stylesheet"]['+t+"]"}function eM(t){return Xe({},t,{"data-precedence":t.precedence,precedence:null})}function xR(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),Vn(e,"link",n),Nn(e),t.head.appendChild(e))}function Ko(t){return'[src="'+Fi(t)+'"]'}function kc(t){return"script[async]"+t}function yx(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Fi(n.href)+'"]');if(i)return e.instance=i,Nn(i),i;var s=Xe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Nn(i),Vn(i,"style",s),vh(i,n.precedence,t),e.instance=i;case"stylesheet":s=Wo(n.href);var a=t.querySelector(Gc(s));if(a)return e.state.loading|=4,e.instance=a,Nn(a),a;i=eM(n),(s=Vi.get(s))&&Rg(i,s),a=(t.ownerDocument||t).createElement("link"),Nn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Vn(a,"link",i),e.state.loading|=4,vh(a,n.precedence,t),e.instance=a;case"script":if(a=Ko(n.src),s=t.querySelector(kc(a)))return e.instance=s,Nn(s),s;if(i=n,s=Vi.get(a))i=Xe({},n),Cg(i,s);return t=t.ownerDocument||t,s=t.createElement("script"),Nn(s),Vn(s,"link",i),t.head.appendChild(s),e.instance=s;case"void":return null;default:throw Error(et(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,vh(i,n.precedence,t));return e.instance}function vh(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Rg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Cg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var yh=null;function _x(t,e,n){if(yh===null){var i=new Map,s=yh=new Map;s.set(n,i)}else s=yh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(t))return i;i.set(t,null),n=n.getElementsByTagName(t);for(s=0;s<n.length;s++){var a=n[s];if(!(a[Ic]||a[Hn]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function xx(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function SR(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function nM(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function bR(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!=="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Wo(i.href),a=e.querySelector(Gc(s));if(a){e=a._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=qh.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,Nn(a);return}a=e.ownerDocument||e,i=eM(i),(s=Vi.get(s))&&Rg(i,s),a=a.createElement("link"),Nn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Vn(a,"link",i),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=qh.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var kp=0;function MR(t,e){return t.stylesheets&&t.count===0&&_h(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&_h(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},60000+e);0<t.imgBytes&&kp===0&&(kp=62500*iR());var s=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&_h(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>kp?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function qh(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)_h(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Yh=null;function _h(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yh=new Map,e.forEach(ER,t),Yh=null,qh.call(t))}function ER(t,e){if(!(e.state.loading&4)){var n=Yh.get(t);if(n)var i=n.get(null);else{n=new Map,Yh.set(t,n);for(var s=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),i=r}i&&n.set(null,i)}s=e.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=qh.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(s,t.firstChild)),e.state.loading|=4}}var Rc={$$typeof:ks,Provider:null,Consumer:null,_currentValue:vr,_currentValue2:vr,_threadCount:0};function TR(t,e,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mp(0),this.hiddenUpdates=mp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function wR(t,e,n,i,s,a,r,o,l,c,f,d){return t=new TR(t,e,n,r,l,c,f,d,o),e=1,a===!0&&(e|=24),a=yi(3,null,null,e),t.current=a,a.stateNode=t,e=ng(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:e},ag(a),t}function AR(t){if(!t)return Eo;return t=Eo,t}function iM(t,e,n,i,s,a){s=AR(s),i.context===null?i.context=s:i.pendingContext=s,i=Sr(e),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=br(t,i,e),n!==null&&(hi(n,t,e),lc(n,t,e))}function Sx(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Ng(t,e){Sx(t,e),(t=t.alternate)&&Sx(t,e)}function sM(t){if(t.tag===13||t.tag===31){var e=Lr(t,67108864);e!==null&&hi(e,t,67108864),Ng(t,67108864)}}function bx(t){if(t.tag===13||t.tag===31){var e=Gi();e=zx(e);var n=Lr(t,e);n!==null&&hi(n,t,e),Ng(t,e)}}var Zh=!0;function RR(t,e,n,i){var s=kt.T;kt.T=null;var a=be.p;try{be.p=2,Dg(t,e,n,i)}finally{be.p=a,kt.T=s}}function CR(t,e,n,i){var s=kt.T;kt.T=null;var a=be.p;try{be.p=8,Dg(t,e,n,i)}finally{be.p=a,kt.T=s}}function Dg(t,e,n,i){if(Zh){var s=Bm(i);if(s===null)Hp(t,e,i,Qh,n),Mx(t,i);else if(DR(s,t,e,n,i))i.stopPropagation();else if(Mx(t,i),e&4&&-1<NR.indexOf(t)){for(;s!==null;){var a=qo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=dr(a.pendingLanes);if(r!==0){var o=a;o.pendingLanes|=2;for(o.entangledLanes|=2;r;){var l=1<<31-bi(r);o.entanglements[1]|=l,r&=~l}$s(a),(Se&6)===0&&(Bh=xi()+500,Hc(0,!1))}}break;case 31:case 13:o=Lr(a,2),o!==null&&hi(o,a,2),uf(),Ng(a,2)}if(a=Bm(i),a===null&&Hp(t,e,i,Qh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Hp(t,e,i,null,n)}}function Bm(t){return t=qm(t),Lg(t)}var Qh=null;function Lg(t){if(Qh=null,t=yo(t),t!==null){var e=Dc(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=Ax(e),t!==null)return t;t=null}else if(n===31){if(t=Rx(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Qh=t,null}function aM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(fw()){case Lx:return 2;case Ux:return 8;case Eh:case dw:return 32;case Ox:return 268435456;default:return 32}default:return 32}}var zm=!1,Pa=null,Fa=null,Ba=null,Cc=new Map,Nc=new Map,wa=[],NR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Mx(t,e){switch(t){case"focusin":case"focusout":Pa=null;break;case"dragenter":case"dragleave":Fa=null;break;case"mouseover":case"mouseout":Ba=null;break;case"pointerover":case"pointerout":Cc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nc.delete(e.pointerId)}}function Zl(t,e,n,i,s,a){if(t===null||t.nativeEvent!==a)return t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=qo(e),e!==null&&sM(e)),t;return t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t}function DR(t,e,n,i,s){switch(e){case"focusin":return Pa=Zl(Pa,t,e,n,i,s),!0;case"dragenter":return Fa=Zl(Fa,t,e,n,i,s),!0;case"mouseover":return Ba=Zl(Ba,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return Cc.set(a,Zl(Cc.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Nc.set(a,Zl(Nc.get(a)||null,t,e,n,i,s)),!0}return!1}function rM(t){var e=yo(t.target);if(e!==null){var n=Dc(e);if(n!==null){if(e=n.tag,e===13){if(e=Ax(n),e!==null){t.blockedOn=e,l_(t.priority,function(){bx(n)});return}}else if(e===31){if(e=Rx(n),e!==null){t.blockedOn=e,l_(t.priority,function(){bx(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function xh(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Bm(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);em=i,n.target.dispatchEvent(i),em=null}else return e=qo(n),e!==null&&sM(e),t.blockedOn=n,!1;e.shift()}return!0}function Ex(t,e,n){xh(t)&&n.delete(e)}function LR(){zm=!1,Pa!==null&&xh(Pa)&&(Pa=null),Fa!==null&&xh(Fa)&&(Fa=null),Ba!==null&&xh(Ba)&&(Ba=null),Cc.forEach(Ex),Nc.forEach(Ex)}function ih(t,e){t.blockedOn===e&&(t.blockedOn=null,zm||(zm=!0,ur(cr,LR)))}var sh=null;function Tx(t){sh!==t&&(sh=t,ur(cr,function(){sh===t&&(sh=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],s=t[e+2];if(typeof i!=="function")if(Lg(i||n)===null)continue;else break;var a=qo(n);a!==null&&(t.splice(e,3),e-=3,vm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Xo(t){function e(l){return ih(l,t)}Pa!==null&&ih(Pa,t),Fa!==null&&ih(Fa,t),Ba!==null&&ih(Ba,t),Cc.forEach(e),Nc.forEach(e);for(var n=0;n<wa.length;n++){var i=wa[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<wa.length&&(n=wa[0],n.blockedOn===null);)rM(n),n.blockedOn===null&&wa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[fi]||null;if(typeof a==="function")r||Tx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[fi]||null)o=r.formAction;else if(Lg(s)!==null)continue}else o=r.action;typeof o==="function"?n[i+1]=o:(n.splice(i,3),i-=3),Tx(n)}}}function UR(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var i=!1,s=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function Ug(t){this._internalRoot=t}Og.prototype.render=Ug.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(et(409));var n=e.current,i=Gi();iM(n,i,t,e,null,null)};Og.prototype.unmount=Ug.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;iM(t.current,2,null,t,null,null),uf(),e[Oc]=null}};function Og(t){this._internalRoot=t}Og.prototype.unstable_scheduleHydration=function(t){if(t){var e=Hx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<wa.length&&e!==0&&e<wa[n].priority;n++);wa.splice(n,0,t),n===0&&rM(t)}};var wx=Hd;if(wx!=="19.2.5")throw Error(et(527,wx,"19.2.5"));be.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(et(188));throw t=Object.keys(t).join(","),Error(et(268,t))}return t=aw(e),t=t!==null?Cx(t):null,t=t===null?null:t.stateNode,t};var OR={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:kt,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(mo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!mo.isDisabled&&mo.supportsFiber)try{Lc=mo.inject(OR),Si=mo}catch(t){}}var mo;var Ig=function(t,e){if(!sw(t))throw Error(et(299));var n=!1,i="",s=CA,a=NA,r=DA;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=wR(t,1,!1,null,null,n,i,null,s,a,r,UR),t[Oc]=e.current,Yb(t),new Ug(e)};oM();var zM="187";var HM=0,r0=1,GM=2;var jc=1,kM=2,pl=3,ml=0,On=1,Ms=2,zr=0,$c=1,gl=2,o0=3,l0=4,VM=5;var vl=100,WM=101,XM=102,qM=103,YM=104,ZM=200,QM=201,JM=202,KM=203,jM=204,$M=205,t1=206,e1=207,n1=208,i1=209,s1=210,a1=211,r1=212,o1=213,l1=214,c1=0,u1=1,h1=2,c0=3,f1=4,d1=5,p1=6,m1=7,g1=0,v1=1,y1=2,Es=0,u0=1,h0=2,f0=3,tu=4,d0=5,p0=6,m0=7;var eu=301,yl=302,kf=303,Vf=304,_1=1000,Wf=1001,x1=1002,Ja=1003,S1=1004;var nu=1005;var qi=1006,Xf=1007;var Ka=1008;var ls=1009,b1=1010,M1=1011,iu=1012,g0=1013,ja=1014,oa=1015,Ts=1016,v0=1017,y0=1018,Hr=1020,E1=35902,T1=35899,w1=1021,A1=1022,la=1023,_l=1026,$a=1027,R1=1028,_0=1029,Gr=1030,x0=1031;var S0=1033,qf=33776,Yf=33777,Zf=33778,Qf=33779,b0=35840,M0=35841,E0=35842,T0=35843,w0=36196,A0=37492,R0=37496,C0=37488,N0=37489,Jf=37490,D0=37491,L0=37808,U0=37809,O0=37810,I0=37811,P0=37812,F0=37813,B0=37814,z0=37815,H0=37816,G0=37817,k0=37818,V0=37819,W0=37820,X0=37821,q0=36492,Y0=36494,Z0=36495,Q0=36283,J0=36284,Kf=36285,K0=36286;var j0=0,C1=1,kr="",N1="srgb",$0="srgb-linear",tv="linear",He="srgb";var D1=512,L1=513,U1=514,ev=515,O1=516,I1=517,nv=518,iv=519;var sv="300 es",av=2000;function FR(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function BR(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Kc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function P1(){let t=Kc("canvas");return t.style.display="block",t}var lM={},dl=null;function rv(...t){let e="THREE."+t.shift();if(dl)dl("log",e,...t);else console.log(e,...t)}function F1(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ft(...t){t=F1(t);let e="THREE."+t.shift();if(dl)dl("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Xt(...t){t=F1(t);let e="THREE."+t.shift();if(dl)dl("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Jc(...t){let e=t.join(" ");if(e in lM)return;lM[e]=!0,Ft(...t)}function B1(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var z1={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ca{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pg=Math.PI/180,Bf=180/Math.PI;function su(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[t&255]+Jn[t>>8&255]+Jn[t>>16&255]+Jn[t>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[n&63|128]+Jn[n>>8&255]+"-"+Jn[n>>16&255]+Jn[n>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function ve(t,e,n){return Math.max(e,Math.min(n,t))}function zR(t,e){return(t%e+e)%e}function Fg(t,e,n){return(1-n)*t+n*e}function H1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ov(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function HR(t,e){if(e.constructor===Float32Array)return t;let n=ov(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function GR(t,e){if(e.constructor===Float32Array)return t;let n=ov(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class pe{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ua{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],c=n[i+2],f=n[i+3],d=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(f!==y||o!==d||l!==u||c!==p){let b=o*d+l*u+c*p+f*y;if(b<0)d=-d,u=-u,p=-p,y=-y,b=-b;let g=1-r;if(b<0.9995){let h=Math.acos(b),m=Math.sin(h);g=Math.sin(g*h)/m,r=Math.sin(r*h)/m,o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+y*r}else{o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+y*r;let h=1/Math.sqrt(o*o+l*l+c*c+f*f);o*=h,l*=h,c*=h,f*=h}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],c=n[i+3],f=s[a],d=s[a+1],u=s[a+2],p=s[a+3];return t[e]=r*p+c*f+o*u-l*d,t[e+1]=o*p+c*d+l*f-r*u,t[e+2]=l*p+c*u+r*d-o*f,t[e+3]=c*p-r*f-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),c=r(i/2),f=r(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"YXZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"ZXY":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"ZYX":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"YZX":this._x=d*c*f+l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f-d*u*p;break;case"XZY":this._x=d*c*f-l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f+d*u*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10],d=n+r+f;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(a-i)*u}else if(n>r&&n>f){let u=2*Math.sqrt(1+n-r-f);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(s+l)/u}else if(r>f){let u=2*Math.sqrt(1+r-n-f);this._w=(s-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+f-n-r);this._w=(a-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:c}=e;return this._x=n*c+a*r+i*l-s*o,this._y=i*c+a*o+s*r-n*l,this._z=s*c+a*l+n*o-i*r,this._w=a*c-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cM.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cM.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),c=2*(r*e-s*i),f=2*(s*n-a*e);return this.x=e+o*l+a*f-r*c,this.y=n+o*c+r*l-s*f,this.z=i+o*f+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bg.copy(this).projectOnVector(t),this.sub(Bg)}reflect(t){return this.sub(Bg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Bg=new H,cM=new ua;class Yt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],c=n[4],f=n[7],d=n[2],u=n[5],p=n[8],y=i[0],b=i[3],g=i[6],h=i[1],m=i[4],_=i[7],x=i[2],T=i[5],A=i[8];return s[0]=a*y+r*h+o*x,s[3]=a*b+r*m+o*T,s[6]=a*g+r*_+o*A,s[1]=l*y+c*h+f*x,s[4]=l*b+c*m+f*T,s[7]=l*g+c*_+f*A,s[2]=d*y+u*h+p*x,s[5]=d*b+u*m+p*T,s[8]=d*g+u*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8];return e*a*c-e*r*l-n*s*c+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=c*a-r*l,d=r*o-c*s,u=l*s-a*o,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(i*l-c*n)*y,t[2]=(r*n-i*a)*y,t[3]=d*y,t[4]=(c*e-i*o)*y,t[5]=(i*s-r*e)*y,t[6]=u*y,t[7]=(n*o-l*e)*y,t[8]=(a*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return Jc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zg.makeScale(t,e)),this}rotate(t){return Jc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zg.makeRotation(-t)),this}translate(t,e){return Jc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zg.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var zg=new Yt,uM=new Yt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),hM=new Yt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function kR(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=fl(s.r),s.g=fl(s.g),s.b=fl(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:uM,fromXYZ:hM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:uM,fromXYZ:hM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var de=kR();function ra(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function fl(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var jo;class lv{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(jo===void 0)jo=Kc("canvas");jo.width=t.width,jo.height=t.height;let i=jo.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=jo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ra(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ra(e[n]/255)*255);else e[n]=ra(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var VR=0;class au{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:VR++}),this.uuid=su(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(Hg(i[a].image));else s.push(Hg(i[a]))}else s=Hg(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Hg(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return lv.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Ft("Texture: Unable to serialize Texture."),{}}var WR=0,Gg=new H;class Wn extends ca{constructor(t=Wn.DEFAULT_IMAGE,e=Wn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=Wn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:WR++}),this.uuid=su(),this.name="",this.source=new au(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gg).x}get height(){return this.source.getSize(Gg).y}get depth(){return this.source.getSize(Gg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=300;Wn.DEFAULT_ANISOTROPY=1;class Ke{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],c=o[4],f=o[8],d=o[1],u=o[5],p=o[9],y=o[2],b=o[6],g=o[10];if(Math.abs(c-d)<0.01&&Math.abs(f-y)<0.01&&Math.abs(p-b)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(f+y)<0.1&&Math.abs(p+b)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,_=(u+1)/2,x=(g+1)/2,T=(c+d)/4,A=(f+y)/4,v=(p+b)/4;if(m>_&&m>x)if(m<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(m),i=T/n,s=A/n;else if(_>x)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=T/i,s=v/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=A/s,i=v/s;return this.set(n,i,s,e),this}let h=Math.sqrt((b-p)*(b-p)+(f-y)*(f-y)+(d-c)*(d-c));if(Math.abs(h)<0.001)h=1;return this.x=(b-p)/h,this.y=(f-y)/h,this.z=(d-c)/h,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cv extends ca{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Wn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new au(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends cv{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class jf extends Wn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uv extends Wn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class De{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,b)}set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,b){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=r,g[13]=o,g[2]=l,g[6]=c,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=y,g[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$o.setFromMatrixColumn(t,0).length(),s=1/$o.setFromMatrixColumn(t,1).length(),a=1/$o.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=a*c,u=a*f,p=r*c,y=r*f;e[0]=o*c,e[4]=-o*f,e[8]=l,e[1]=u+p*l,e[5]=d-y*l,e[9]=-r*o,e[2]=y-d*l,e[6]=p+u*l,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,u=o*f,p=l*c,y=l*f;e[0]=d+y*r,e[4]=p*r-u,e[8]=a*l,e[1]=a*f,e[5]=a*c,e[9]=-r,e[2]=u*r-p,e[6]=y+d*r,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,u=o*f,p=l*c,y=l*f;e[0]=d-y*r,e[4]=-a*f,e[8]=p+u*r,e[1]=u+p*r,e[5]=a*c,e[9]=y-d*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,u=a*f,p=r*c,y=r*f;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+y,e[1]=o*f,e[5]=y*l+d,e[9]=u*l-p,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=y-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*c,e[9]=-r*c,e[2]=-l*c,e[6]=u*f+p,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=-f,e[8]=l*c,e[1]=d*f+y,e[5]=a*c,e[9]=u*f-p,e[2]=p*f-u,e[6]=r*c,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(XR,t,qR)}lookAt(t,e,n){let i=this.elements;if(Ti.subVectors(t,e),Ti.lengthSq()===0)Ti.z=1;if(Ti.normalize(),Xa.crossVectors(n,Ti),Xa.lengthSq()===0){if(Math.abs(n.z)===1)Ti.x+=0.0001;else Ti.z+=0.0001;Ti.normalize(),Xa.crossVectors(n,Ti)}return Xa.normalize(),df.crossVectors(Ti,Xa),i[0]=Xa.x,i[4]=df.x,i[8]=Ti.x,i[1]=Xa.y,i[5]=df.y,i[9]=Ti.y,i[2]=Xa.z,i[6]=df.z,i[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],c=n[1],f=n[5],d=n[9],u=n[13],p=n[2],y=n[6],b=n[10],g=n[14],h=n[3],m=n[7],_=n[11],x=n[15],T=i[0],A=i[4],v=i[8],M=i[12],R=i[1],U=i[5],C=i[9],B=i[13],J=i[2],N=i[6],q=i[10],K=i[14],z=i[3],ft=i[7],X=i[11],tt=i[15];return s[0]=a*T+r*R+o*J+l*z,s[4]=a*A+r*U+o*N+l*ft,s[8]=a*v+r*C+o*q+l*X,s[12]=a*M+r*B+o*K+l*tt,s[1]=c*T+f*R+d*J+u*z,s[5]=c*A+f*U+d*N+u*ft,s[9]=c*v+f*C+d*q+u*X,s[13]=c*M+f*B+d*K+u*tt,s[2]=p*T+y*R+b*J+g*z,s[6]=p*A+y*U+b*N+g*ft,s[10]=p*v+y*C+b*q+g*X,s[14]=p*M+y*B+b*K+g*tt,s[3]=h*T+m*R+_*J+x*z,s[7]=h*A+m*U+_*N+x*ft,s[11]=h*v+m*C+_*q+x*X,s[15]=h*M+m*B+_*K+x*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],c=t[2],f=t[6],d=t[10],u=t[14],p=t[3],y=t[7],b=t[11],g=t[15],h=o*u-l*d,m=r*u-l*f,_=r*d-o*f,x=a*u-l*c,T=a*d-o*c,A=a*f-r*c;return e*(y*h-b*m+g*_)-n*(p*h-b*x+g*T)+i*(p*m-y*x+g*A)-s*(p*_-y*T+b*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],c=t[10];return e*(a*c-r*l)-n*(s*c-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=t[9],d=t[10],u=t[11],p=t[12],y=t[13],b=t[14],g=t[15],h=e*r-n*a,m=e*o-i*a,_=e*l-s*a,x=n*o-i*r,T=n*l-s*r,A=i*l-s*o,v=c*y-f*p,M=c*b-d*p,R=c*g-u*p,U=f*b-d*y,C=f*g-u*y,B=d*g-u*b,J=h*B-m*C+_*U+x*R-T*M+A*v;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/J;return t[0]=(r*B-o*C+l*U)*N,t[1]=(i*C-n*B-s*U)*N,t[2]=(y*A-b*T+g*x)*N,t[3]=(d*T-f*A-u*x)*N,t[4]=(o*R-a*B-l*M)*N,t[5]=(e*B-i*R+s*M)*N,t[6]=(b*_-p*A-g*m)*N,t[7]=(c*A-d*_+u*m)*N,t[8]=(a*C-r*R+l*v)*N,t[9]=(n*R-e*C-s*v)*N,t[10]=(p*T-y*_+g*h)*N,t[11]=(f*_-c*T-u*h)*N,t[12]=(r*M-a*U-o*v)*N,t[13]=(e*U-n*M+i*v)*N,t[14]=(y*m-p*x-b*h)*N,t[15]=(c*x-f*m+d*h)*N,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,c=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,c*r+n,c*o-i*a,0,l*o-i*r,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,c=a+a,f=r+r,d=s*l,u=s*c,p=s*f,y=a*c,b=a*f,g=r*f,h=o*l,m=o*c,_=o*f,{x,y:T,z:A}=n;return i[0]=(1-(y+g))*x,i[1]=(u+_)*x,i[2]=(p-m)*x,i[3]=0,i[4]=(u-_)*T,i[5]=(1-(d+g))*T,i[6]=(b+h)*T,i[7]=0,i[8]=(p+m)*A,i[9]=(b-h)*A,i[10]=(1-(d+y))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=$o.set(i[0],i[1],i[2]).length(),r=$o.set(i[4],i[5],i[6]).length(),o=$o.set(i[8],i[9],i[10]).length();if(s<0)a=-a;as.copy(this);let l=1/a,c=1/r,f=1/o;return as.elements[0]*=l,as.elements[1]*=l,as.elements[2]*=l,as.elements[4]*=c,as.elements[5]*=c,as.elements[6]*=c,as.elements[8]*=f,as.elements[9]*=f,as.elements[10]*=f,e.setFromRotationMatrix(as),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,y;if(o)p=s/(a-s),y=a*s/(a-s);else if(r===2000)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(r===2001)p=-a/(a-s),y=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,y;if(o)p=1/(a-s),y=a/(a-s);else if(r===2000)p=-2/(a-s),y=-(a+s)/(a-s);else if(r===2001)p=-1/(a-s),y=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var $o=new H,as=new De,XR=new H(0,0,0),qR=new H(1,1,1),Xa=new H,df=new H,Ti=new H,fM=new De,dM=new ua;class bs{constructor(t=0,e=0,n=0,i=bs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],c=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ve(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ve(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(r,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-f,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(ve(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s);else this._x=0,this._y=Math.atan2(r,u);break;case"XZY":if(this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return fM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fM,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dM.setFromEuler(this),this.setFromQuaternion(dM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bs.DEFAULT_ORDER="XYZ";class $f{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var YR=0,pM=new H,tl=new ua,ea=new De,pf=new H,Vc=new H,ZR=new H,QR=new ua,mM=new H(1,0,0),gM=new H(0,1,0),vM=new H(0,0,1),yM={type:"added"},JR={type:"removed"},el={type:"childadded",child:null},kg={type:"childremoved",child:null};class hn extends ca{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:YR++}),this.uuid=su(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();let t=new H,e=new bs,n=new ua,i=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Yt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $f,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tl.setFromAxisAngle(t,e),this.quaternion.multiply(tl),this}rotateOnWorldAxis(t,e){return tl.setFromAxisAngle(t,e),this.quaternion.premultiply(tl),this}rotateX(t){return this.rotateOnAxis(mM,t)}rotateY(t){return this.rotateOnAxis(gM,t)}rotateZ(t){return this.rotateOnAxis(vM,t)}translateOnAxis(t,e){return pM.copy(t).applyQuaternion(this.quaternion),this.position.add(pM.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mM,t)}translateY(t){return this.translateOnAxis(gM,t)}translateZ(t){return this.translateOnAxis(vM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ea.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)pf.copy(t);else pf.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ea.lookAt(Vc,pf,this.up);else ea.lookAt(pf,Vc,this.up);if(this.quaternion.setFromRotationMatrix(ea),i)ea.extractRotation(i.matrixWorld),tl.setFromRotationMatrix(ea),this.quaternion.premultiply(tl.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Xt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yM),el.child=t,this.dispatchEvent(el),el.child=null;else Xt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(JR),kg.child=t,this.dispatchEvent(kg),kg.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ea.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ea.multiply(t.parent.matrixWorld);return t.applyMatrix4(ea),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yM),el.child=t,this.dispatchEvent(el),el.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,t,ZR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,QR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let f=o[l];s(t.shapes,f)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),c=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(f.length>0)n.shapes=f;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function a(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.DEFAULT_UP=new H(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class un extends hn{constructor(){super();this.isGroup=!0,this.type="Group"}}var KR={type:"move"};class ru{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let b=e.getJointPose(y,n),g=this._getHandJoint(l,y);if(b!==null)g.matrix.fromArray(b.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=b.radius;g.visible=b!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=c.position.distanceTo(f.position),u=0.02,p=0.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(KR)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var G1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qa={h:0,s:0,l:0},mf={h:0,s:0,l:0};function Vg(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=zR(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Vg(a,s,t+0.3333333333333333),this.g=Vg(a,s,t),this.b=Vg(a,s,t-0.3333333333333333)}return de.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ft("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=G1[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Ft("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}copyLinearToSRGB(t){return this.r=fl(t.r),this.g=fl(t.g),this.b=fl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return de.workingToColorSpace(Kn.copy(this),t),Math.round(ve(Kn.r*255,0,255))*65536+Math.round(ve(Kn.g*255,0,255))*256+Math.round(ve(Kn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Kn.copy(this),e);let{r:n,g:i,b:s}=Kn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,c=(r+a)/2;if(r===a)o=0,l=0;else{let f=a-r;switch(l=c<=0.5?f/(a+r):f/(2-a-r),a){case n:o=(i-s)/f+(i<s?6:0);break;case i:o=(s-n)/f+2;break;case s:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t="srgb"){de.workingToColorSpace(Kn.copy(this),t);let{r:e,g:n,b:i}=Kn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qa),this.setHSL(qa.h+t,qa.s+e,qa.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qa),t.getHSL(mf);let n=Fg(qa.h,mf.h,e),i=Fg(qa.s,mf.s,e),s=Fg(qa.l,mf.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Kn=new Qt;Qt.NAMES=G1;class ou{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new ou(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xl extends hn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var rs=new H,na=new H,Wg=new H,ia=new H,nl=new H,il=new H,_M=new H,Xg=new H,qg=new H,Yg=new H,Zg=new Ke,Qg=new Ke,Jg=new Ke;class Xi{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),rs.subVectors(t,e),i.cross(rs);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){rs.subVectors(i,e),na.subVectors(n,e),Wg.subVectors(t,e);let a=rs.dot(rs),r=rs.dot(na),o=rs.dot(Wg),l=na.dot(na),c=na.dot(Wg),f=a*l-r*r;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*o-r*c)*d,p=(a*c-r*o)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,ia)===null)return!1;return ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,ia)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ia.x),o.addScaledVector(a,ia.y),o.addScaledVector(r,ia.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return Zg.setScalar(0),Qg.setScalar(0),Jg.setScalar(0),Zg.fromBufferAttribute(t,e),Qg.fromBufferAttribute(t,n),Jg.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Zg,s.x),a.addScaledVector(Qg,s.y),a.addScaledVector(Jg,s.z),a}static isFrontFacing(t,e,n,i){return rs.subVectors(n,e),na.subVectors(t,e),rs.cross(na).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rs.subVectors(this.c,this.b),na.subVectors(this.a,this.b),rs.cross(na).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Xi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;nl.subVectors(i,n),il.subVectors(s,n),Xg.subVectors(t,n);let o=nl.dot(Xg),l=il.dot(Xg);if(o<=0&&l<=0)return e.copy(n);qg.subVectors(t,i);let c=nl.dot(qg),f=il.dot(qg);if(c>=0&&f<=c)return e.copy(i);let d=o*f-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(nl,a);Yg.subVectors(t,s);let u=nl.dot(Yg),p=il.dot(Yg);if(p>=0&&u<=p)return e.copy(s);let y=u*l-o*p;if(y<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(n).addScaledVector(il,r);let b=c*p-u*f;if(b<=0&&f-c>=0&&u-p>=0)return _M.subVectors(s,i),r=(f-c)/(f-c+(u-p)),e.copy(i).addScaledVector(_M,r);let g=1/(b+y+d);return a=y*g,r=d*g,e.copy(n).addScaledVector(nl,a).addScaledVector(il,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ha{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(os.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(os.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=os.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,os);else os.fromBufferAttribute(s,a);os.applyMatrix4(t.matrixWorld),this.expandByPoint(os)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();gf.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();gf.copy(n.boundingBox)}gf.applyMatrix4(t.matrixWorld),this.union(gf)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,os),os.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wc),vf.subVectors(this.max,Wc),sl.subVectors(t.a,Wc),al.subVectors(t.b,Wc),rl.subVectors(t.c,Wc),Ya.subVectors(al,sl),Za.subVectors(rl,al),Or.subVectors(sl,rl);let e=[0,-Ya.z,Ya.y,0,-Za.z,Za.y,0,-Or.z,Or.y,Ya.z,0,-Ya.x,Za.z,0,-Za.x,Or.z,0,-Or.x,-Ya.y,Ya.x,0,-Za.y,Za.x,0,-Or.y,Or.x,0];if(!Kg(e,sl,al,rl,vf))return!1;if(e=[1,0,0,0,1,0,0,0,1],!Kg(e,sl,al,rl,vf))return!1;return yf.crossVectors(Ya,Za),e=[yf.x,yf.y,yf.z],Kg(e,sl,al,rl,vf)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,os).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(os).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sa),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var sa=[new H,new H,new H,new H,new H,new H,new H,new H],os=new H,gf=new ha,sl=new H,al=new H,rl=new H,Ya=new H,Za=new H,Or=new H,Wc=new H,vf=new H,yf=new H,Ir=new H;function Kg(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){Ir.fromArray(t,a);let o=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=e.dot(Ir),c=n.dot(Ir),f=i.dot(Ir);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var yn=new H,_f=new pe,jR=0;class Un extends ca{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jR++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?ov(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_f.fromBufferAttribute(this,e),_f.applyMatrix3(t),this.setXY(e,_f.x,_f.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):HR(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):GR(t,this.array)}}class td extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ed extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class rn extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}var $R=new ha,Xc=new H,jg=new H;class fa{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else $R.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xc.subVectors(t,this.center);let e=Xc.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Xc,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else jg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xc.copy(t.center).add(jg)),this.expandByPoint(Xc.copy(t.center).sub(jg));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var tC=0,Wi=new De,$g=new hn,ol=new H,wi=new ha,qc=new ha,Ln=new H;class In extends ca{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tC++}),this.uuid=su(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((FR(t))?ed:td)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Wi.makeRotationFromQuaternion(t),this.applyMatrix4(Wi),this}rotateX(t){return Wi.makeRotationX(t),this.applyMatrix4(Wi),this}rotateY(t){return Wi.makeRotationY(t),this.applyMatrix4(Wi),this}rotateZ(t){return Wi.makeRotationZ(t),this.applyMatrix4(Wi),this}translate(t,e,n){return Wi.makeTranslation(t,e,n),this.applyMatrix4(Wi),this}scale(t,e,n){return Wi.makeScale(t,e,n),this.applyMatrix4(Wi),this}lookAt(t){return $g.lookAt(t),$g.updateMatrix(),this.applyMatrix4($g.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ol).negate(),this.translate(ol.x,ol.y,ol.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ha;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(wi.setFromBufferAttribute(s),this.morphTargetsRelative)Ln.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Ln);else this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new fa;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(qc.setFromBufferAttribute(r),this.morphTargetsRelative)Ln.addVectors(wi.min,qc.min),wi.expandByPoint(Ln),Ln.addVectors(wi.max,qc.max),wi.expandByPoint(Ln);else wi.expandByPoint(qc.min),wi.expandByPoint(qc.max)}wi.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ln.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ln));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,c=r.count;l<c;l++){if(Ln.fromBufferAttribute(r,l),o)ol.fromBufferAttribute(t,l),Ln.add(ol);i=Math.max(i,n.distanceToSquared(Ln))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)r[M]=new H,o[M]=new H;let c=new H,f=new H,d=new H,u=new pe,p=new pe,y=new pe,b=new H,g=new H;function h(M,R,U){l[M]=l[R]=l[U]=1,c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,U),u.fromBufferAttribute(s,M),p.fromBufferAttribute(s,R),y.fromBufferAttribute(s,U),f.sub(c),d.sub(c),p.sub(u),y.sub(u);let C=1/(p.x*y.y-y.x*p.y);if(!isFinite(C))return;b.copy(f).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(C),r[M].add(b),r[R].add(b),r[U].add(b),o[M].add(g),o[R].add(g),o[U].add(g)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let M=0,R=m.length;M<R;++M){let U=m[M],{start:C,count:B}=U;for(let J=C,N=C+B;J<N;J+=3)h(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let _=new H,x=new H,T=new H,A=new H;function v(M){T.fromBufferAttribute(i,M),A.copy(T);let R=r[M];_.copy(R),_.sub(T.multiplyScalar(T.dot(R))).normalize(),x.crossVectors(A,R);let C=x.dot(o[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,C)}for(let M=0,R=n.count;M<R;++M)if(l[M])v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,a=new H,r=new H,o=new H,l=new H,c=new H,f=new H;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),y=t.getX(d+1),b=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,b),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),r.fromBufferAttribute(n,p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),r.add(c),o.add(c),l.add(c),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:c,normalized:f}=r,d=new l.constructor(o.length*c),u=0,p=0;for(let y=0,b=o.length;y<b;y++){if(r.isInterleavedBufferAttribute)u=o[y]*r.data.stride+r.offset;else u=o[y]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new Un(d,c,f)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new In,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let c=0,f=l.length;c<f;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],f=s[l];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var t0=new H,eC=new H,nC=new Yt;class Ss{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=t0.subVectors(n,e).cross(eC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(t0),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nC.getNormalMatrix(t),i=this.coplanarPoint(t0).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var iC=0;class ws extends ca{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:iC++}),this.uuid=su(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Qt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Ss().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new pe().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new pe().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var aa=new H,e0=new H,xf=new H,Sf=new H;class lu{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,aa)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=aa.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return aa.copy(this.origin).addScaledVector(this.direction,e),aa.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){e0.copy(t).add(e).multiplyScalar(0.5),xf.copy(e).sub(t).normalize(),Sf.copy(this.origin).sub(e0);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(xf),r=Sf.dot(this.direction),o=-Sf.dot(xf),l=Sf.lengthSq(),c=Math.abs(1-a*a),f,d,u,p;if(c>0)if(f=a*o-r,d=a*r-o,p=s*c,f>=0)if(d>=-p)if(d<=p){let y=1/c;f*=y,d*=y,u=f*(f+a*d+2*r)+d*(a*f+d+2*o)+l}else d=s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else d=-s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else if(d<=-p)f=Math.max(0,-(-a*s+r)),d=f>0?-s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else if(d<=p)f=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else f=Math.max(0,-(a*s+r)),d=f>0?s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else d=a>0?-s:s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,f);if(i)i.copy(e0).addScaledVector(xf,d);return u}intersectSphere(t,e){if(t.radius<0)return null;aa.subVectors(t.center,this.origin);let n=aa.dot(this.direction),i=aa.dot(aa)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(f>=0)r=(t.min.z-d.z)*f,o=(t.max.z-d.z)*f;else r=(t.max.z-d.z)*f,o=(t.min.z-d.z)*f;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,aa)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:c}=r,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,b=e.z-a.z,g=n.x-a.x,h=n.y-a.y,m=n.z-a.z,_=Math.abs(o),x=Math.abs(l),T=Math.abs(c),A,v,M,R,U,C,B,J,N,q,K,z;if(_>=x&&_>=T)if(M=o,C=f,N=p,z=g,o>=0)A=l,v=c,R=d,U=u,B=y,J=b,q=h,K=m;else A=c,v=l,R=u,U=d,B=b,J=y,q=m,K=h;else if(x>=T)if(M=l,C=d,N=y,z=h,l>=0)A=c,v=o,R=u,U=f,B=b,J=p,q=m,K=g;else A=o,v=c,R=f,U=u,B=p,J=b,q=g,K=m;else if(M=c,C=u,N=b,z=m,c>=0)A=o,v=l,R=f,U=d,B=p,J=y,q=g,K=h;else A=l,v=o,R=d,U=f,B=y,J=p,q=h,K=g;if(M===0)return null;let ft=A/M,X=v/M,tt=1/M,ot=R-ft*C,Lt=U-X*C,k=B-ft*N,Q=J-X*N,vt=q-ft*z,bt=K-X*z,It=vt*Q-bt*k,Et=ot*bt-Lt*vt,Jt=k*Lt-Q*ot;if(i){if(It<0||Et<0||Jt<0)return null}else if((It<0||Et<0||Jt<0)&&(It>0||Et>0||Jt>0))return null;let ne=It+Et+Jt;if(ne===0)return null;let Zt=tt*(It*C+Et*N+Jt*z);if(ne>0?Zt<0:Zt>0)return null;return this.at(Zt/ne,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zi extends ws{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var xM=new De,Pr=new lu,bf=new fa,SM=new H,Mf=new H,Ef=new H,Tf=new H,n0=new H,wf=new H,bM=new H,Af=new H;class Kt extends hn{constructor(t=new In,e=new Zi){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let r=this.morphTargetInfluences;if(s&&r){wf.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=r[o],f=s[o];if(c===0)continue;if(n0.fromBufferAttribute(f,t),a)wf.addScaledVector(n0,c);else wf.addScaledVector(n0.sub(e),c)}e.add(wf)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(bf.copy(n.boundingSphere),bf.applyMatrix4(s),Pr.copy(t.ray).recast(t.near),bf.containsPoint(Pr.origin)===!1){if(Pr.intersectSphere(bf,SM)===null)return;if(Pr.origin.distanceToSquared(SM)>(t.far-t.near)**2)return}if(xM.copy(s).invert(),Pr.copy(t.ray).applyMatrix4(xM),n.boundingBox!==null){if(Pr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Pr)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,{groups:d,drawRange:u}=s;if(r!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let b=d[p],g=a[b.materialIndex],h=Math.max(b.start,u.start),m=Math.min(r.count,Math.min(b.start+b.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=r.getX(_),A=r.getX(_+1),v=r.getX(_+2);if(i=Rf(this,g,t,n,l,c,f,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(r.count,u.start+u.count);for(let b=p,g=y;b<g;b+=3){let h=r.getX(b),m=r.getX(b+1),_=r.getX(b+2);if(i=Rf(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let b=d[p],g=a[b.materialIndex],h=Math.max(b.start,u.start),m=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=_,A=_+1,v=_+2;if(i=Rf(this,g,t,n,l,c,f,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let b=p,g=y;b<g;b+=3){let h=b,m=b+1,_=b+2;if(i=Rf(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function sC(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;Af.copy(o),Af.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Af);if(c<n.near||c>n.far)return null;return{distance:c,point:Af.clone(),object:t}}function Rf(t,e,n,i,s,a,r,o,l,c){t.getVertexPosition(o,Mf),t.getVertexPosition(l,Ef),t.getVertexPosition(c,Tf);let f=sC(t,e,n,i,Mf,Ef,Tf,bM);if(f){let d=new H;if(Xi.getBarycoord(bM,Mf,Ef,Tf,d),s)f.uv=Xi.getInterpolatedAttribute(s,o,l,c,d,new pe);if(a)f.uv1=Xi.getInterpolatedAttribute(a,o,l,c,d,new pe);if(r){if(f.normal=Xi.getInterpolatedAttribute(r,o,l,c,d,new H),f.normal.dot(i.direction)>0)f.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new H,materialIndex:0};Xi.getNormal(Mf,Ef,Tf,u.normal),f.face=u,f.barycoord=d}return f}class nd extends Wn{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,c=1003,f,d){super(null,a,r,o,l,c,i,s,f,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zf extends Un{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ll=new De,MM=new De,Cf=[],EM=new ha,aC=new De,Yc=new Kt,Zc=new fa;class id extends Kt{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new zf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,aC)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new ha;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ll),EM.copy(t.boundingBox).applyMatrix4(ll),this.boundingBox.union(EM)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new fa;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ll),Zc.copy(t.boundingSphere).applyMatrix4(ll),this.boundingSphere.union(Zc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Yc.geometry=this.geometry,Yc.material=this.material,Yc.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Zc.copy(this.boundingSphere),Zc.applyMatrix4(n),t.ray.intersectsSphere(Zc)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ll),MM.multiplyMatrices(n,ll),Yc.matrixWorld=MM,Yc.raycast(t,Cf);for(let a=0,r=Cf.length;a<r;a++){let o=Cf[a];o.instanceId=s,o.object=this,e.push(o)}Cf.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new zf(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new nd(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Fr=new fa,rC=new pe(0.5,0.5),Nf=new H;class Br{constructor(t=new Ss,e=new Ss,n=new Ss,i=new Ss,s=new Ss,a=new Ss){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],u=s[7],p=s[8],y=s[9],b=s[10],g=s[11],h=s[12],m=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-a,u-c,g-p,x-h).normalize(),i[1].setComponents(l+a,u+c,g+p,x+h).normalize(),i[2].setComponents(l+r,u+f,g+y,x+m).normalize(),i[3].setComponents(l-r,u-f,g-y,x-m).normalize(),n)i[4].setComponents(o,d,b,_).normalize(),i[5].setComponents(l-o,u-d,g-b,x-_).normalize();else if(i[4].setComponents(l-o,u-d,g-b,x-_).normalize(),e===2000)i[5].setComponents(l+o,u+d,g+b,x+_).normalize();else if(e===2001)i[5].setComponents(o,d,b,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(t){Fr.center.set(0,0,0);let e=rC.distanceTo(t.center);return Fr.radius=0.7071067811865476+e,Fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Nf.x=i.normal.x>0?t.max.x:t.min.x,Nf.y=i.normal.y>0?t.max.y:t.min.y,Nf.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Nf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var TM=new De;class sd{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(TM.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Br;n[i].setFromProjectionMatrix(TM,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Br;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new sd().copy(this)}}class hv extends ws{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Hf=new H,Gf=new H,wM=new De,Qc=new lu,Df=new fa,i0=new H,AM=new H;class fv extends hn{constructor(t=new In,e=new hv){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Hf.fromBufferAttribute(e,i-1),Gf.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Hf.distanceTo(Gf);t.setAttribute("lineDistance",new rn(n,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Df.copy(n.boundingSphere),Df.applyMatrix4(i),Df.radius+=s,t.ray.intersectsSphere(Df)===!1)return;wM.copy(i).invert(),Qc.copy(t.ray).applyMatrix4(wM);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let y=u,b=p-1;y<b;y+=l){let g=c.getX(y),h=c.getX(y+1),m=Lf(this,t,Qc,o,g,h,y);if(m)e.push(m)}if(this.isLineLoop){let y=c.getX(p-1),b=c.getX(u),g=Lf(this,t,Qc,o,y,b,p-1);if(g)e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=u,b=p-1;y<b;y+=l){let g=Lf(this,t,Qc,o,y,y+1,y);if(g)e.push(g)}if(this.isLineLoop){let y=Lf(this,t,Qc,o,p-1,u,p-1);if(y)e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Lf(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(Hf.fromBufferAttribute(o,s),Gf.fromBufferAttribute(o,a),n.distanceSqToSegment(Hf,Gf,i0,AM)>i)return;i0.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(i0);if(c<e.near||c>e.far)return;return{distance:c,point:AM.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var RM=new H,CM=new H;class ad extends fv{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)RM.fromBufferAttribute(e,i),CM.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+RM.distanceTo(CM);t.setAttribute("lineDistance",new rn(n,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sl extends ws{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var NM=new De,a0=new lu,Uf=new fa,Of=new H;class bl extends hn{constructor(t=new In,e=new Sl){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Uf.copy(n.boundingSphere),Uf.applyMatrix4(i),Uf.radius+=s,t.ray.intersectsSphere(Uf)===!1)return;NM.copy(i).invert(),a0.copy(t.ray).applyMatrix4(NM);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,y=u;p<y;p++){let b=l.getX(p);Of.fromBufferAttribute(f,b),DM(Of,b,o,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,y=u;p<y;p++)Of.fromBufferAttribute(f,p),DM(Of,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function DM(t,e,n,i,s,a,r){let o=a0.distanceSqToPoint(t);if(o<n){let l=new H;a0.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class rd extends Wn{constructor(t=[],e=301,n,i,s,a,r,o,l,c){super(t,e,n,i,s,a,r,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class od extends Wn{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class tr extends Wn{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,c=1026,f=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,s,a,r,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new au(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ld extends tr{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,r,o,l);this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class cd extends Wn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Xn extends In{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],c=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(c,3)),this.setAttribute("uv",new rn(f,2));function p(y,b,g,h,m,_,x,T,A,v,M){let R=_/A,U=x/v,C=_/2,B=x/2,J=T/2,N=A+1,q=v+1,K=0,z=0,ft=new H;for(let X=0;X<q;X++){let tt=X*U-B;for(let ot=0;ot<N;ot++){let Lt=ot*R-C;ft[y]=Lt*h,ft[b]=tt*m,ft[g]=J,l.push(ft.x,ft.y,ft.z),ft[y]=0,ft[b]=0,ft[g]=T>0?1:-1,c.push(ft.x,ft.y,ft.z),f.push(ot/A),f.push(1-X/v),K+=1}}for(let X=0;X<v;X++)for(let tt=0;tt<A;tt++){let ot=d+tt+N*X,Lt=d+tt+N*(X+1),k=d+(tt+1)+N*(X+1),Q=d+(tt+1)+N*X;o.push(ot,Lt,Q),o.push(Lt,k,Q),z+=6}r.addGroup(u,z,M),u+=z,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class da extends In{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],d=[],u=[],p=0,y=[],b=n/2,g=0;if(h(),a===!1){if(t>0)m(!0);if(e>0)m(!1)}this.setIndex(c),this.setAttribute("position",new rn(f,3)),this.setAttribute("normal",new rn(d,3)),this.setAttribute("uv",new rn(u,2));function h(){let _=new H,x=new H,T=0,A=(e-t)/n;for(let v=0;v<=s;v++){let M=[],R=v/s,U=R*(e-t)+t;for(let C=0;C<=i;C++){let B=C/i,J=B*o+r,N=Math.sin(J),q=Math.cos(J);x.x=U*N,x.y=-R*n+b,x.z=U*q,f.push(x.x,x.y,x.z),_.set(N,A,q).normalize(),d.push(_.x,_.y,_.z),u.push(B,1-R),M.push(p++)}y.push(M)}for(let v=0;v<i;v++)for(let M=0;M<s;M++){let R=y[M][v],U=y[M+1][v],C=y[M+1][v+1],B=y[M][v+1];if(t>0||M!==0)c.push(R,U,B),T+=3;if(e>0||M!==s-1)c.push(U,C,B),T+=3}l.addGroup(g,T,0),g+=T}function m(_){let x=p,T=new pe,A=new H,v=0,M=_===!0?t:e,R=_===!0?1:-1;for(let C=1;C<=i;C++)f.push(0,b*R,0),d.push(0,R,0),u.push(0.5,0.5),p++;let U=p;for(let C=0;C<=i;C++){let J=C/i*o+r,N=Math.cos(J),q=Math.sin(J);A.x=M*q,A.y=b*R,A.z=M*N,f.push(A.x,A.y,A.z),d.push(0,R,0),T.x=N*0.5+0.5,T.y=q*0.5*R+0.5,u.push(T.x,T.y),p++}for(let C=0;C<i;C++){let B=x+C,J=U+C;if(_===!0)c.push(J,J+1,B);else c.push(J+1,J,B);v+=3}l.addGroup(g,v,_===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vr extends da{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,s,a,r);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Vr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cu extends In{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,c=o+1,f=t/r,d=e/o,u=[],p=[],y=[],b=[];for(let g=0;g<c;g++){let h=g*d-a;for(let m=0;m<l;m++){let _=m*f-s;p.push(_,-h,0),y.push(0,0,1),b.push(m/r),b.push(1-g/o)}}for(let g=0;g<o;g++)for(let h=0;h<r;h++){let m=h+l*g,_=h+l*(g+1),x=h+1+l*(g+1),T=h+1+l*g;u.push(m,_,T),u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cu(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wr extends In{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,c=[],f=new H,d=new H,u=[],p=[],y=[],b=[];for(let g=0;g<=n;g++){let h=[],m=g/n,_=a+m*r,x=t*Math.cos(_),T=Math.sqrt(t*t-x*x),A=0;if(g===0&&a===0)A=0.5/e;else if(g===n&&o===Math.PI)A=-0.5/e;for(let v=0;v<=e;v++){let M=v/e,R=i+M*s;f.x=-T*Math.cos(R),f.y=x,f.z=T*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),b.push(M+A,1-m),h.push(l++)}c.push(h)}for(let g=0;g<n;g++)for(let h=0;h<e;h++){let m=c[g][h+1],_=c[g][h],x=c[g+1][h],T=c[g+1][h+1];if(g!==0||a>0)u.push(m,_,T);if(g!==n-1||o<Math.PI)u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cs extends In{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,a=0,r=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],f=[],d=new H,u=new H,p=new H;for(let y=0;y<=n;y++){let b=a+y/n*r;for(let g=0;g<=i;g++){let h=g/i*s;u.x=(t+e*Math.cos(b))*Math.cos(h),u.y=(t+e*Math.cos(b))*Math.sin(h),u.z=e*Math.sin(b),l.push(u.x,u.y,u.z),d.x=t*Math.cos(h),d.y=t*Math.sin(h),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),f.push(g/i),f.push(y/n)}}for(let y=1;y<=n;y++)for(let b=1;b<=i;b++){let g=(i+1)*y+b-1,h=(i+1)*(y-1)+b-1,m=(i+1)*(y-1)+b,_=(i+1)*y+b;o.push(g,h,_),o.push(h,m,_)}this.setIndex(o),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(c,3)),this.setAttribute("uv",new rn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Xr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(LM(s))if(s.isRenderTargetTexture)Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(LM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function jn(t){let e={};for(let n=0;n<t.length;n++){let i=Xr(t[n]);for(let s in i)e[s]=i[s]}return e}function LM(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function oC(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function dv(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return de.workingColorSpace}var k1={clone:Xr,merge:jn},lC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends ws{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lC,this.fragmentShader=cC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=oC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new De().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class pv extends Ai{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class As extends ws{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ud extends ws{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mv extends ws{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gv extends ws{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function cl(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function If(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class qr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class vv extends qr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),y=p*p,b=y*p,g=-d*b+2*d*y-d*p,h=(1+d)*b+(-1.5-2*d)*y+(-0.5+d)*p+1,m=(-1-u)*b+(1.5+u)*y+0.5*p,_=u*b-u*y;for(let x=0;x!==r;++x)s[x]=g*a[c+x]+h*a[l+x]+m*a[o+x]+_*a[f+x];return s}}class yv extends qr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=(n-e)/(i-e),f=1-c;for(let d=0;d!==r;++d)s[d]=a[l+d]*f+a[o+d]*c;return s}}class _v extends qr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class xv extends qr{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(n-e)/(i-e),y=1-p;for(let b=0;b!==r;++b)s[b]=a[l+b]*y+a[o+b]*p;return s}let d=r*2,u=t-1;for(let p=0;p!==r;++p){let y=a[l+p],b=a[o+p],g=u*d+p*2,h=f[g],m=f[g+1],_=t*d+p*2,x=c[_],T=c[_+1],A=hC(n,e,h,x,i);s[p]=V1(A,y,m,T,b)}return s}}function V1(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function uC(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function hC(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=V1(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=uC(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class Qi{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cl(e,this.TimeBufferType),this.values=cl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cl(t.times,Array),values:cl(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(If(t.settings))n.settings={inTangents:cl(t.settings.inTangents,Array),outTangents:cl(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _v(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xv(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(If(this.settings))UM(this.settings.inTangents,t),UM(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(If(this.settings))OM(this.settings.inTangents,t),OM(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Xt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xt("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){Xt("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){Xt("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(BR(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],c=t[r+1];if(l!==c&&(r!==1||l!==t[0]))if(!i){let f=r*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[d+p]||y!==e[u+p]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let f=r*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,If(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function UM(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function OM(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=2301;class Yr extends Qi{constructor(t,e,n){super(t,e,n)}}Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=2300;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;class Sv extends Qi{constructor(t,e,n,i){super(t,e,n,i)}}Sv.prototype.ValueTypeName="color";class bv extends Qi{constructor(t,e,n,i){super(t,e,n,i)}}bv.prototype.ValueTypeName="number";class Mv extends qr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let c=l+r;l!==c;l+=4)ua.slerpFlat(s,0,a,l-r,a,l,o);return s}}class hd extends Qi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Mv(this.times,this.values,this.getValueSize(),t)}}hd.prototype.ValueTypeName="quaternion";hd.prototype.InterpolantFactoryMethodSmooth=void 0;class Zr extends Qi{constructor(t,e,n){super(t,e,n)}}Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=2300;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ev extends Qi{constructor(t,e,n,i){super(t,e,n,i)}}Ev.prototype.ValueTypeName="vector";class Tv{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(c,a,r)}s=!0},this.itemEnd=function(c){if(a++,i.onProgress!==void 0)i.onProgress(c,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);if(f!==-1)l.splice(f,2);return this},this.getHandler=function(c){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var W1=new Tv;class wv{constructor(t){if(this.manager=t!==void 0?t:W1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}wv.DEFAULT_MATERIAL_NAME="__DEFAULT";class uu extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var s0=new De,IM=new H,PM=new H;class fd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;IM.setFromMatrixPosition(t.matrixWorld),e.position.copy(IM),PM.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(PM),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){s0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(s0,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(s0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Pf=new H,Ff=new ua,xs=new H;class dd extends hn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Pf,Ff,xs),xs.x===1&&xs.y===1&&xs.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Pf,Ff,xs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){if(super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pf,Ff,xs),xs.x===1&&xs.y===1&&xs.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Pf,Ff,xs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Qa=new H,FM=new pe,BM=new pe;class si extends dd{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Bf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pg*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Bf*2*Math.atan(Math.tan(Pg*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qa.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qa.x,Qa.y).multiplyScalar(-t/Qa.z),Qa.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qa.x,Qa.y).multiplyScalar(-t/Qa.z)}getViewSize(t,e){return this.getViewBounds(t,FM,BM),e.subVectors(BM,FM)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pg*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class X1 extends fd{constructor(){super(new si(90,1,0.5,500));this.isPointLightShadow=!0}}class Ml extends uu{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new X1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class pd extends dd{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class q1 extends fd{constructor(){super(new pd(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class hu extends uu{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new q1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class md extends uu{constructor(t,e){super(t,e);this.isAmbientLight=!0,this.type="AmbientLight"}}var ul=-90,hl=1;class fu extends hn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new si(ul,hl,t,e);i.layers=this.layers,this.add(i);let s=new si(ul,hl,t,e);s.layers=this.layers,this.add(s);let a=new si(ul,hl,t,e);a.layers=this.layers,this.add(a);let r=new si(ul,hl,t,e);r.layers=this.layers,this.add(r);let o=new si(ul,hl,t,e);o.layers=this.layers,this.add(o);let l=new si(ul,hl,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,c]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Av extends si{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Rv="\\[\\]\\.:\\/",fC=new RegExp("["+Rv+"]","g"),Cv="[^"+Rv+"]",dC="[^"+Rv.replace("\\.","")+"]",pC=/((?:WC+[\/:])*)/.source.replace("WC",Cv),mC=/(WCOD+)?/.source.replace("WCOD",dC),gC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cv),vC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cv),yC=new RegExp("^"+pC+mC+gC+vC+"$"),_C=["material","materials","bones","map"];class Y1{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ne(t,e,n);else return new Ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fC,"")}static parseTrackName(t){let e=yC.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(_C.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=Y1;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DI=new Float32Array(1);class Z1{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function Nv(t,e,n,i){let s=xC(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xC(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Ft("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function gE(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function SC(t){let e=new WeakMap;function n(o,l){let{array:c,usage:f}=o,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=t.HALF_FLOAT;else p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:f,updateRanges:d}=l;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,f);else{d.sort((p,y)=>p.start-y.start);let u=0;for(let p=1;p<d.length;p++){let y=d[u],b=d[p];if(b.start<=y.start+y.count+1)y.count=Math.max(y.count,b.start+b.count-y.start);else++u,d[u]=b}d.length=u+1;for(let p=0,y=d.length;p<y;p++){let b=d[p];t.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function a(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function r(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let f=e.get(o);if(!f||f.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var bC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,MC=`#ifdef USE_ALPHAHASH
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
#endif`,EC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RC=`#ifdef USE_AOMAP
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
#endif`,CC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NC=`#ifdef USE_BATCHING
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
#endif`,DC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,UC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IC=`#ifdef USE_IRIDESCENCE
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
#endif`,PC=`#ifdef USE_BUMPMAP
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
#endif`,FC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,XC=`#define PI 3.141592653589793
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
} // validated`,qC=`vec3 transformedNormal = objectNormal;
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
#endif`,YC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KC="gl_FragColor = linearToOutputTexel( gl_FragColor );",jC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$C=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i2=`#ifdef USE_ENVMAP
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
#endif`,s2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r2=`#ifdef USE_FOG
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
#endif`,l2=`#ifdef USE_GRADIENTMAP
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
}`,c2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d2=`#ifdef USE_ENVMAP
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
#endif`,p2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y2=`PhysicalMaterial material;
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
#endif`,S2=`#if defined( RE_IndirectDiffuse )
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
#endif`,b2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D2=`#if defined( USE_POINTS_UV )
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
#endif`,U2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I2=`#if defined( USE_MORPHCOLORS )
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
#endif`,P2=`#ifdef USE_MORPHNORMALS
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
#endif`,B2=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,H2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W2=`#ifdef USE_NORMALMAP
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
#endif`,X2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q2=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Z2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r3=`float getShadowMask() {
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
}`,o3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l3=`#ifdef USE_SKINNING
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
#endif`,c3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u3=`#ifdef USE_SKINNING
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
#endif`,h3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m3=`#ifdef USE_TRANSMISSION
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
#endif`,g3=`#ifdef USE_TRANSMISSION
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
#endif`,v3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var x3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b3=`uniform sampler2D t2D;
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
}`,M3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E3=`uniform float backgroundBlurriness;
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
}`,T3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A3=`#include <common>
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
}`,R3=`#if DEPTH_PACKING == 3200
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
}`,C3=`#define DISTANCE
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
}`,N3=`#define DISTANCE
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
}`,D3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U3=`uniform float scale;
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
}`,O3=`uniform vec3 diffuse;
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
}`,I3=`#include <common>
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
}`,P3=`uniform vec3 diffuse;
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
}`,F3=`#define LAMBERT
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
}`,B3=`#define LAMBERT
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
}`,z3=`#define MATCAP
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
}`,H3=`#define MATCAP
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
}`,G3=`#define NORMAL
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
}`,k3=`#define NORMAL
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
}`,V3=`#define PHONG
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
}`,W3=`#define PHONG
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
}`,X3=`#define STANDARD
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
}`,q3=`#define STANDARD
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
}`,Y3=`#define TOON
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
}`,Z3=`#define TOON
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
}`,Q3=`uniform float size;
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
}`,J3=`uniform vec3 diffuse;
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
}`,K3=`#include <common>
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
}`,j3=`uniform vec3 color;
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
}`,$3=`uniform float rotation;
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
}`,tN=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:bC,alphahash_pars_fragment:MC,alphamap_fragment:EC,alphamap_pars_fragment:TC,alphatest_fragment:wC,alphatest_pars_fragment:AC,aomap_fragment:RC,aomap_pars_fragment:CC,batching_pars_vertex:NC,batching_vertex:DC,begin_vertex:LC,beginnormal_vertex:UC,bsdfs:OC,iridescence_fragment:IC,bumpmap_pars_fragment:PC,clipping_planes_fragment:FC,clipping_planes_pars_fragment:BC,clipping_planes_pars_vertex:zC,clipping_planes_vertex:HC,color_fragment:GC,color_pars_fragment:kC,color_pars_vertex:VC,color_vertex:WC,common:XC,defaultnormal_vertex:qC,displacementmap_pars_vertex:YC,displacementmap_vertex:ZC,emissivemap_fragment:QC,emissivemap_pars_fragment:JC,colorspace_fragment:KC,colorspace_pars_fragment:jC,envmap_fragment:$C,envmap_common_pars_fragment:t2,envmap_pars_fragment:e2,envmap_pars_vertex:n2,envmap_physical_pars_fragment:d2,envmap_vertex:i2,fog_vertex:s2,fog_pars_vertex:a2,fog_fragment:r2,fog_pars_fragment:o2,gradientmap_pars_fragment:l2,lightmap_pars_fragment:c2,lights_lambert_fragment:u2,lights_lambert_pars_fragment:h2,lights_pars_begin:f2,lights_toon_fragment:p2,lights_toon_pars_fragment:m2,lights_phong_fragment:g2,lights_phong_pars_fragment:v2,lights_physical_fragment:y2,lights_physical_pars_fragment:_2,lights_fragment_begin:x2,lights_fragment_maps:S2,lights_fragment_end:b2,lightprobes_pars_fragment:M2,logdepthbuf_fragment:E2,logdepthbuf_pars_fragment:T2,logdepthbuf_pars_vertex:w2,logdepthbuf_vertex:A2,map_fragment:R2,map_pars_fragment:C2,map_particle_fragment:N2,map_particle_pars_fragment:D2,metalnessmap_fragment:L2,metalnessmap_pars_fragment:U2,morphinstance_vertex:O2,morphcolor_vertex:I2,morphnormal_vertex:P2,morphtarget_pars_vertex:F2,morphtarget_vertex:B2,normal_fragment_begin:z2,normal_fragment_maps:H2,normal_pars_fragment:G2,normal_pars_vertex:k2,normal_vertex:V2,normalmap_pars_fragment:W2,clearcoat_normal_fragment_begin:X2,clearcoat_normal_fragment_maps:q2,clearcoat_pars_fragment:Y2,iridescence_pars_fragment:Z2,opaque_fragment:Q2,packing:J2,premultiplied_alpha_fragment:K2,project_vertex:j2,dithering_fragment:$2,dithering_pars_fragment:t3,roughnessmap_fragment:e3,roughnessmap_pars_fragment:n3,shadowmap_pars_fragment:i3,shadowmap_pars_vertex:s3,shadowmap_vertex:a3,shadowmask_pars_fragment:r3,skinbase_vertex:o3,skinning_pars_vertex:l3,skinning_vertex:c3,skinnormal_vertex:u3,specularmap_fragment:h3,specularmap_pars_fragment:f3,tonemapping_fragment:d3,tonemapping_pars_fragment:p3,transmission_fragment:m3,transmission_pars_fragment:g3,uv_pars_fragment:v3,uv_pars_vertex:y3,uv_vertex:_3,worldpos_vertex:x3,background_vert:S3,background_frag:b3,backgroundCube_vert:M3,backgroundCube_frag:E3,cube_vert:T3,cube_frag:w3,depth_vert:A3,depth_frag:R3,distance_vert:C3,distance_frag:N3,equirect_vert:D3,equirect_frag:L3,linedashed_vert:U3,linedashed_frag:O3,meshbasic_vert:I3,meshbasic_frag:P3,meshlambert_vert:F3,meshlambert_frag:B3,meshmatcap_vert:z3,meshmatcap_frag:H3,meshnormal_vert:G3,meshnormal_frag:k3,meshphong_vert:V3,meshphong_frag:W3,meshphysical_vert:X3,meshphysical_frag:q3,meshtoon_vert:Y3,meshtoon_frag:Z3,points_vert:Q3,points_frag:J3,shadow_vert:K3,shadow_frag:j3,sprite_vert:$3,sprite_frag:tN},Mt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new pe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Cs={basic:{uniforms:jn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:jn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:jn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:jn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:jn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:jn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:jn([Mt.points,Mt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:jn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:jn([Mt.common,Mt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:jn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:jn([Mt.sprite,Mt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:jn([Mt.common,Mt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:jn([Mt.lights,Mt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Cs.physical={uniforms:jn([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var gd={r:0,b:0,g:0},eN=new De,vE=new Yt;vE.set(-1,0,0,0,1,0,0,0,1);function nN(t,e,n,i,s,a){let r=new Qt(0),o=s===!0?0:1,l,c,f=null,d=0,u=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let x=m.backgroundBlurriness>0;_=e.get(_,x)}return _}function y(m){let _=!1,x=p(m);if(x===null)g(r,o);else if(x&&x.isColor)g(x,1),_=!0;let T=t.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||_)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function b(m,_){let x=p(_);if(x&&x.isCubeTexture){if(c===void 0)c=new Kt(new Xn(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Xr(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eN.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(vE);if(c.material.toneMapped=de.getTransfer(x.colorSpace)!==He,f!==x||d!==x.version||u!==t.toneMapping)c.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new Kt(new cu(2,2),new Ai({name:"BackgroundMaterial",uniforms:Xr(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:ml,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=de.getTransfer(x.colorSpace)!==He,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),f!==x||d!==x.version||u!==t.toneMapping)l.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)}}function g(m,_){m.getRGB(gd,dv(t)),n.buffers.color.setClear(gd.r,gd.g,gd.b,_,a)}function h(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:y,addToRenderList:b,dispose:h}}function iN(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(C,B,J,N,q){let K=!1,z=d(C,N,J,B);if(a!==z)a=z,c(a.object);if(K=p(C,N,J,q),K)y(C,N,J,q);if(q!==null)e.update(q,t.ELEMENT_ARRAY_BUFFER);if(K||r){if(r=!1,x(C,B,J,N),q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(q).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function f(C){return t.deleteVertexArray(C)}function d(C,B,J,N){let q=N.wireframe===!0,K=i[B.id];if(K===void 0)K={},i[B.id]=K;let z=C.isInstancedMesh===!0?C.id:0,ft=K[z];if(ft===void 0)ft={},K[z]=ft;let X=ft[J.id];if(X===void 0)X={},ft[J.id]=X;let tt=X[q];if(tt===void 0)tt=u(l()),X[q]=tt;return tt}function u(C){let B=[],J=[],N=[];for(let q=0;q<n;q++)B[q]=0,J[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:J,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,B,J,N){let q=a.attributes,K=B.attributes,z=0,ft=J.getAttributes();for(let X in ft)if(ft[X].location>=0){let ot=q[X],Lt=K[X];if(Lt===void 0){if(X==="instanceMatrix"&&C.instanceMatrix)Lt=C.instanceMatrix;if(X==="instanceColor"&&C.instanceColor)Lt=C.instanceColor}if(ot===void 0)return!0;if(ot.attribute!==Lt)return!0;if(Lt&&ot.data!==Lt.data)return!0;z++}if(a.attributesNum!==z)return!0;if(a.index!==N)return!0;return!1}function y(C,B,J,N){let q={},K=B.attributes,z=0,ft=J.getAttributes();for(let X in ft)if(ft[X].location>=0){let ot=K[X];if(ot===void 0){if(X==="instanceMatrix"&&C.instanceMatrix)ot=C.instanceMatrix;if(X==="instanceColor"&&C.instanceColor)ot=C.instanceColor}let Lt={};if(Lt.attribute=ot,ot&&ot.data)Lt.data=ot.data;q[X]=Lt,z++}a.attributes=q,a.attributesNum=z,a.index=N}function b(){let C=a.newAttributes;for(let B=0,J=C.length;B<J;B++)C[B]=0}function g(C){h(C,0)}function h(C,B){let J=a.newAttributes,N=a.enabledAttributes,q=a.attributeDivisors;if(J[C]=1,N[C]===0)t.enableVertexAttribArray(C),N[C]=1;if(q[C]!==B)t.vertexAttribDivisor(C,B),q[C]=B}function m(){let C=a.newAttributes,B=a.enabledAttributes;for(let J=0,N=B.length;J<N;J++)if(B[J]!==C[J])t.disableVertexAttribArray(J),B[J]=0}function _(C,B,J,N,q,K,z){if(z===!0)t.vertexAttribIPointer(C,B,J,q,K);else t.vertexAttribPointer(C,B,J,N,q,K)}function x(C,B,J,N){b();let q=N.attributes,K=J.getAttributes(),z=B.defaultAttributeValues;for(let ft in K){let X=K[ft];if(X.location>=0){let tt=q[ft];if(tt===void 0){if(ft==="instanceMatrix"&&C.instanceMatrix)tt=C.instanceMatrix;if(ft==="instanceColor"&&C.instanceColor)tt=C.instanceColor}if(tt!==void 0){let ot=tt.normalized,Lt=tt.itemSize,k=e.get(tt);if(k===void 0)continue;let{buffer:Q,type:vt,bytesPerElement:bt}=k,It=vt===t.INT||vt===t.UNSIGNED_INT||tt.gpuType===g0;if(tt.isInterleavedBufferAttribute){let Et=tt.data,Jt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,ne=tt.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Zt=0;Zt<X.locationSize;Zt++)h(X.location+Zt,Et.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Et.meshPerAttribute*Et.count}else for(let Zt=0;Zt<X.locationSize;Zt++)g(X.location+Zt);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let Zt=0;Zt<X.locationSize;Zt++)_(X.location+Zt,Lt/X.locationSize,vt,ot,Jt*bt,(ne+Lt/X.locationSize*Zt)*bt,It)}else{if(tt.isInstancedBufferAttribute){for(let Et=0;Et<X.locationSize;Et++)h(X.location+Et,tt.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=tt.meshPerAttribute*tt.count}else for(let Et=0;Et<X.locationSize;Et++)g(X.location+Et);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let Et=0;Et<X.locationSize;Et++)_(X.location+Et,Lt/X.locationSize,vt,ot,Lt*bt,Lt/X.locationSize*Et*bt,It)}}else if(z!==void 0){let ot=z[ft];if(ot!==void 0)switch(ot.length){case 2:t.vertexAttrib2fv(X.location,ot);break;case 3:t.vertexAttrib3fv(X.location,ot);break;case 4:t.vertexAttrib4fv(X.location,ot);break;default:t.vertexAttrib1fv(X.location,ot)}}}}m()}function T(){R();for(let C in i){let B=i[C];for(let J in B){let N=B[J];for(let q in N){let K=N[q];for(let z in K)f(K[z].object),delete K[z];delete N[q]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;let B=i[C.id];for(let J in B){let N=B[J];for(let q in N){let K=N[q];for(let z in K)f(K[z].object),delete K[z];delete N[q]}}delete i[C.id]}function v(C){for(let B in i){let J=i[B];for(let N in J){let q=J[N];if(q[C.id]===void 0)continue;let K=q[C.id];for(let z in K)f(K[z].object),delete K[z];delete q[C.id]}}}function M(C){for(let B in i){let J=i[B],N=C.isInstancedMesh===!0?C.id:0,q=J[N];if(q===void 0)continue;for(let K in q){let z=q[K];for(let ft in z)f(z[ft].object),delete z[ft];delete q[K]}if(delete J[N],Object.keys(J).length===0)delete i[B]}}function R(){if(U(),r=!0,a===s)return;a=s,c(a.object)}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:U,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:m}}function sN(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){if(f===0)return;t.drawArraysInstanced(i,l,c,f),n.update(c,i,f)}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function aN(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){if(v!==la&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(v){let M=v===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(v!==ls&&v!==oa&&!M&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}if(v==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);if(f!==c)Ft("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,maxSamples:T,samples:A}}function rN(t){let e=this,n=null,i=0,s=!1,a=!1,r=new Ss,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:y,clipIntersection:b,clipShadows:g}=d,h=t.get(d);if(!s||y===null||y.length===0||a&&!g)if(a)f(null);else c();else{let m=a?0:i,_=m*4,x=h.clippingState||null;l.value=x,x=f(y,u,_,p);for(let T=0;T!==_;++T)x[T]=n[T];h.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=m}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function f(d,u,p,y){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,y!==!0||g===null){let h=p+b*4,m=u.matrixWorldInverse;if(o.getNormalMatrix(m),g===null||g.length<h)g=new Float32Array(h);for(let _=0,x=p;_!==b;++_,x+=4)r.copy(d[_]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}class yd extends Yi{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xn(5,5,5),s=new Ai({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:zr});s.uniforms.tEquirect.value=e;let a=new Kt(i,s),r=e.minFilter;if(e.minFilter===Ka)e.minFilter=qi;return new fu(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}var Q1=256,oN=3,lN=20,yE=256,_E=16,cN=3,uN=new H,hN=new Qt;class El{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fu(1,10,null),this._boxMesh=new Kt(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=uN}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:f,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,y=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null)t.background=o.getClearColor(hN);let b=new fu(n,i,c);if(b.position.copy(r),b.update(o,t),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=y,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=j1(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=K1(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Q1,H1(t))}_fromTexture(t,e){if(t.mapping===eu||t.mapping===yl)this._setSize(t.image.length===0?Q1:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=J1(t,!1,!1),n=Math.log2(t)-oN;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=J1(e,!0,t)}return this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;if(t.mapping===eu||t.mapping===yl){if(this._cubemapMaterial===null)this._cubemapMaterial=j1();e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=K1();e=this._equirectMaterial}e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=fN(),this._integrationMaterial=dN();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/_E);for(let a=0;a<=n;a++){let r=El.lodToRoughness(a,n);if(a>n-cN)s.roughness.value=r,this._renderCube(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(yE*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=pN();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function J1(t,e,n){return new yd(t,{minFilter:Ka,generateMipmaps:e,type:Ts,colorSpace:$0,depthBuffer:n})}function gu(t,e,n){return new Ai({name:t,uniforms:e,vertexShader:se.cube_vert,fragmentShader:n,side:On,blending:zr,depthTest:!1,depthWrite:!1})}function fN(){return gu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yE}u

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
	`)}function dN(){return gu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_E}},`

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
	`)}function pN(){return gu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lN}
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
	`)}function K1(){return gu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j1(){return gu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mN(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return r(u);return a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===kf||p===Vf)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let b=new yd(y.height);return b.fromEquirectangularTexture(t,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,y=p===kf||p===Vf,b=p===eu||p===yl;if(y||b){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h){if(i===null)i=new El(t);return g=y?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let m=u.image;if(y&&m&&m.height>0||b&&m&&l(m)){if(i===null)i=new El(t);return g=y?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture}else return null}}}return u}function o(u,p){if(p===kf)u.mapping=eu;else if(p===Vf)u.mapping=yl;return u}function l(u){let p=0,y=6;for(let b=0;b<y;b++)if(u[b]!==void 0)p++;return p===y}function c(u){let p=u.target;p.removeEventListener("dispose",c);let y=e.get(p);if(y!==void 0)e.delete(p),y.dispose()}function f(u){let p=u.target;p.removeEventListener("dispose",f);let y=n.get(p);if(y!==void 0)n.delete(p),y.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function gN(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Jc("WebGLRenderer: "+i+" extension not supported.");return s}}}function vN(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((y)=>delete s[y]);function o(y){l(y.target)}function l(y){if(y.index!==null)e.remove(y.index);for(let g in y.attributes)e.remove(y.attributes[g]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let b=a.get(y);if(b)e.remove(b),a.delete(y);if(i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0)delete y._maxInstanceCount;n.memory.geometries--}function c(y,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),r.register(b,b.id,b),n.memory.geometries++,b}function f(y){let b=y.attributes;for(let g in b)e.update(b[g],t.ARRAY_BUFFER)}function d(y){let b=y.index,g=y.attributes.position,h=0;if(g===void 0)return;let m=b!==null?b.array.length:g.array.length/3-1,x=new(g.count>=65535?ed:td)(Math.ceil(m/3)*6,1),T=x.array;if(b!==null){let v=b.array;h=b.version;for(let M=0,R=0;M<m;M+=3){let U=v[M+0],C=v[M+1],B=v[M+2];T[R++]=U,T[R++]=C,T[R++]=C,T[R++]=B,T[R++]=B,T[R++]=U}}else{h=g.version;for(let v=0,M=0;v<m;v+=3){let R=v+0,U=v+1,C=v+2;T[M++]=R,T[M++]=U,T[M++]=U,T[M++]=C,T[M++]=C,T[M++]=R}}x.version=h;let A=a.get(y);if(A)e.remove(A);a.set(y,x)}function u(y){let b=a.get(y);if(b){let g=y.index;if(g!==null){if(b.version<g.version)d(y)}}else d(y);return a.get(y)}function p(){for(let y in s){let b=s[y].deref();if(b!==void 0)l(b)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function yN(t,e,n){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){t.drawElements(i,u,a,d*r),n.update(u,i,1)}function c(d,u,p){if(p===0)return;t.drawElementsInstanced(i,u,a,d*r,p),n.update(u,i,p)}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,p);let b=0;for(let g=0;g<p;g++)b+=u[g];n.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function _N(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:Xt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function xN(t,e,n){let i=new WeakMap,s=new Ke;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;if(p===!0)_=1;if(y===!0)_=2;if(b===!0)_=3;let x=o.attributes.position.count*_,T=1;if(x>e.maxTextureSize)T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize;let A=new Float32Array(x*T*4*d),v=new jf(A,x,T,d);v.type=oa,v.needsUpdate=!0;let M=_*4;for(let U=0;U<d;U++){let C=g[U],B=h[U],J=m[U],N=x*T*4*U;for(let q=0;q<C.count;q++){let K=q*M;if(p===!0)s.fromBufferAttribute(C,q),A[N+K+0]=s.x,A[N+K+1]=s.y,A[N+K+2]=s.z,A[N+K+3]=0;if(y===!0)s.fromBufferAttribute(B,q),A[N+K+4]=s.x,A[N+K+5]=s.y,A[N+K+6]=s.z,A[N+K+7]=0;if(b===!0)s.fromBufferAttribute(J,q),A[N+K+8]=s.x,A[N+K+9]=s.y,A[N+K+10]=s.z,A[N+K+11]=J.itemSize===4?s.w:1}}u={count:d,texture:v,size:new pe(x,T)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:a}}function SN(t,e,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==f)e.update(u),a.set(u,f);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(a.get(c)!==f){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);a.set(c,f)}}if(c.isSkinnedMesh){let p=c.skeleton;if(a.get(p)!==f)p.update(),a.set(p,f)}return u}function o(){a=new WeakMap}function l(c){let f=c.target;if(f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null)n.remove(f.instanceColor)}return{update:r,dispose:o}}var bN={[u0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[p0]:"AGX_TONE_MAPPING",[m0]:"NEUTRAL_TONE_MAPPING",[d0]:"CUSTOM_TONE_MAPPING"};function MN(t,e,n,i,s,a){let r=new Yi(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new In;f.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new rn([0,2,0,0,2,0],2));let d=new pv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Kt(f,d),p=new pd(-1,1,1,-1,0,1),y=null,b=null,g=!1,h,m=null,_=[],x=!1;this.setSize=function(T,A){if(r.setSize(T,A),o!==null)o.setSize(T,A);if(l!==null)l.setSize(T,A);for(let v=0;v<_.length;v++){let M=_[v];if(M.setSize)M.setSize(T,A)}},this.setEffects=function(T){_=T,x=_.length>0&&_[0].isRenderPass===!0;let{width:A,height:v}=r;if(_.length>0&&o===null)o=new Yi(A,v,{type:Ts,depthBuffer:!1,stencilBuffer:!1}),l=new Yi(A,v,{type:Ts,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&_.some((R)=>R.needsDepthTexture===!0);if(M!==(r.depthTexture!==null)){if(M===!0&&c===null){if(c=new tr(A,v),a===!0)c.format=$a,c.type=Hr}r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M}for(let R=0;R<_.length;R++){let U=_[R];if(U.setSize)U.setSize(A,v);if(M&&U.needsDepthTexture===!0&&U.setDepthTexture)U.setDepthTexture(c)}},this.begin=function(T,A){if(g)return!1;if(T.toneMapping===Es&&_.length===0)return!1;if(m=A,A!==null){let{width:v,height:M}=A;if(r.width!==v||r.height!==M)this.setSize(v,M)}if(x===!1)T.setRenderTarget(r);return h=T.toneMapping,T.toneMapping=Es,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=h,g=!0;let v=r,M=o;for(let R=0;R<_.length;R++){let U=_[R];if(U.enabled===!1)continue;if(U.render(T,M,v,A),U.needsSwap!==!1)v=M,M=M===o?l:o}if(y!==T.outputColorSpace||b!==T.toneMapping){if(y=T.outputColorSpace,b=T.toneMapping,d.defines={},de.getTransfer(y)===He)d.defines.SRGB_TRANSFER="";let R=bN[b];if(R)d.defines[R]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(u,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();f.dispose(),d.dispose()}}var xE=new Wn,SE=new tr(1,1),bE=new ld(1),ME=new jf,EE=new uv,TE=new rd,$1=[],tE=[],eE=new Float32Array(16),nE=new Float32Array(9),iE=new Float32Array(4);function Tl(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=$1[s];if(a===void 0)a=new Float32Array(s),$1[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function Tn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function wn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function _d(t,e){let n=tE[e];if(n===void 0)n=new Int32Array(e),tE[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function EN(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function TN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Tn(n,e))return;t.uniform2fv(this.addr,e),wn(n,e)}}function wN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Tn(n,e))return;t.uniform3fv(this.addr,e),wn(n,e)}}function AN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Tn(n,e))return;t.uniform4fv(this.addr,e),wn(n,e)}}function RN(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Tn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),wn(n,e)}else{if(Tn(n,i))return;iE.set(i),t.uniformMatrix2fv(this.addr,!1,iE),wn(n,i)}}function CN(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Tn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),wn(n,e)}else{if(Tn(n,i))return;nE.set(i),t.uniformMatrix3fv(this.addr,!1,nE),wn(n,i)}}function NN(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Tn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),wn(n,e)}else{if(Tn(n,i))return;eE.set(i),t.uniformMatrix4fv(this.addr,!1,eE),wn(n,i)}}function DN(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function LN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Tn(n,e))return;t.uniform2iv(this.addr,e),wn(n,e)}}function UN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Tn(n,e))return;t.uniform3iv(this.addr,e),wn(n,e)}}function ON(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Tn(n,e))return;t.uniform4iv(this.addr,e),wn(n,e)}}function IN(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function PN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Tn(n,e))return;t.uniform2uiv(this.addr,e),wn(n,e)}}function FN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Tn(n,e))return;t.uniform3uiv(this.addr,e),wn(n,e)}}function BN(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Tn(n,e))return;t.uniform4uiv(this.addr,e),wn(n,e)}}function xd(t){if(t.version===0)t.compareFunction=iv,t.needsUpdate=!0;return t}function zN(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=xd(SE);else a=xE;n.setTexture2D(e||a,s)}function HN(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||EE,s)}function GN(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=xd(bE);else a=TE;n.setTextureCube(e||a,s)}function kN(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||ME,s)}function VN(t){switch(t){case 5126:return EN;case 35664:return TN;case 35665:return wN;case 35666:return AN;case 35674:return RN;case 35675:return CN;case 35676:return NN;case 5124:case 35670:return DN;case 35667:case 35671:return LN;case 35668:case 35672:return UN;case 35669:case 35673:return ON;case 5125:return IN;case 36294:return PN;case 36295:return FN;case 36296:return BN;case 35678:case 36198:case 36298:case 36306:case 35682:return zN;case 35679:case 36299:case 36307:return HN;case 35680:case 36300:case 36308:case 36293:return GN;case 36289:case 36303:case 36311:case 36292:return kN}}function WN(t,e){t.uniform1fv(this.addr,e)}function XN(t,e){let n=Tl(e,this.size,2);t.uniform2fv(this.addr,n)}function qN(t,e){let n=Tl(e,this.size,3);t.uniform3fv(this.addr,n)}function YN(t,e){let n=Tl(e,this.size,4);t.uniform4fv(this.addr,n)}function ZN(t,e){let n=Tl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function QN(t,e){let n=Tl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function JN(t,e){let n=Tl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function KN(t,e){t.uniform1iv(this.addr,e)}function jN(t,e){t.uniform2iv(this.addr,e)}function $N(t,e){t.uniform3iv(this.addr,e)}function tD(t,e){t.uniform4iv(this.addr,e)}function eD(t,e){t.uniform1uiv(this.addr,e)}function nD(t,e){t.uniform2uiv(this.addr,e)}function iD(t,e){t.uniform3uiv(this.addr,e)}function sD(t,e){t.uniform4uiv(this.addr,e)}function aD(t,e,n){let i=this.cache,s=e.length,a=_d(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=xd(SE);else r=xE;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function rD(t,e,n){let i=this.cache,s=e.length,a=_d(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||EE,a[r])}function oD(t,e,n){let i=this.cache,s=e.length,a=_d(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=xd(bE);else r=TE;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function lD(t,e,n){let i=this.cache,s=e.length,a=_d(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||ME,a[r])}function cD(t){switch(t){case 5126:return WN;case 35664:return XN;case 35665:return qN;case 35666:return YN;case 35674:return ZN;case 35675:return QN;case 35676:return JN;case 5124:case 35670:return KN;case 35667:case 35671:return jN;case 35668:case 35672:return $N;case 35669:case 35673:return tD;case 5125:return eD;case 36294:return nD;case 36295:return iD;case 36296:return sD;case 35678:case 36198:case 36298:case 36306:case 35682:return aD;case 35679:case 36299:case 36307:return rD;case 35680:case 36300:case 36308:case 36293:return oD;case 36289:case 36303:case 36311:case 36292:return lD}}class wE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=VN(e.type)}}class AE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cD(e.type)}}class RE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var Dv=/(\w+)(\])?(\[|\.)?/g;function sE(t,e){t.seq.push(e),t.map[e.id]=e}function uD(t,e,n){let i=t.name,s=i.length;Dv.lastIndex=0;while(!0){let a=Dv.exec(i),r=Dv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l)o=o|0;if(c===void 0||c==="["&&r+2===s){sE(n,c===void 0?new wE(o,t,e):new AE(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new RE(o),sE(n,d);n=d}}}class mu{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);uD(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function aE(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var hD=37297,fD=0;function dD(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var rE=new Yt;function pD(t){de._getMatrix(rE,de.workingColorSpace,t);let e=`mat3( ${rE.elements.map((n)=>n.toFixed(4))} )`;switch(de.getTransfer(t)){case tv:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function oE(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+dD(t.getShaderSource(e),o)}else return a}function mD(t,e){let n=pD(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gD={[u0]:"Linear",[h0]:"Reinhard",[f0]:"Cineon",[tu]:"ACESFilmic",[p0]:"AgX",[m0]:"Neutral",[d0]:"Custom"};function vD(t,e){let n=gD[e];if(n===void 0)return Ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vd=new H;function yD(){de.getLuminanceCoefficients(vd);let t=vd.x.toFixed(4),e=vd.y.toFixed(4),n=vd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function _D(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pu).join(`
`)}function xD(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function SD(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function pu(t){return t!==""}function lE(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cE(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uv(t){return t.replace(bD,MD)}function MD(t,e){let n=se[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uv(n)}var ED=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uE(t){return t.replace(ED,TD)}function TD(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function hE(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var wD={[jc]:"SHADOWMAP_TYPE_PCF",[pl]:"SHADOWMAP_TYPE_VSM"};function AD(t){return wD[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RD={[yl]:"ENVMAP_MODE_REFRACTION"};function CD(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return RD[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ND={[g1]:"ENVMAP_BLENDING_MULTIPLY",[v1]:"ENVMAP_BLENDING_MIX",[y1]:"ENVMAP_BLENDING_ADD"};function DD(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return ND[t.combine]||"ENVMAP_BLENDING_NONE"}function LD(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=AD(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=CD(n),d=DD(n),u=_D(n),p=xD(a),y=s.createProgram(),b,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(pu).join(`
`),b.length>0)b+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(pu).join(`
`),g.length>0)g+=`
`}else b=[hE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(pu).join(`
`),g=[hE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Es?"#define TONE_MAPPING":"",n.toneMapping!==Es?se.tonemapping_pars_fragment:"",n.toneMapping!==Es?vD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,mD("linearToOutputTexel",n.outputColorSpace),yD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(pu).join(`
`);if(r=Uv(r),r=lE(r,n),r=cE(r,n),o=Uv(o),o=lE(o,n),o=cE(o,n),r=uE(r),o=uE(o),n.isRawShaderMaterial!==!0)h=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",n.glslVersion===sv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===sv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let m=h+b+r,_=h+g+o,x=aE(s,s.VERTEX_SHADER,m),T=aE(s,s.FRAGMENT_SHADER,_);if(s.attachShader(y,x),s.attachShader(y,T),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function A(U){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(y)||"",B=s.getShaderInfoLog(x)||"",J=s.getShaderInfoLog(T)||"",N=C.trim(),q=B.trim(),K=J.trim(),z=!0,ft=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,y,x,T);else{let X=oE(s,x,"vertex"),tt=oE(s,T,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+N+`
`+X+`
`+tt)}else if(N!=="")Ft("WebGLProgram: Program Info Log:",N);else if(q===""||K==="")ft=!1;if(ft)U.diagnostics={runnable:z,programLog:N,vertexShader:{log:q,prefix:b},fragmentShader:{log:K,prefix:g}}}s.deleteShader(x),s.deleteShader(T),v=new mu(s,y),M=SD(s,y)}let v;this.getUniforms=function(){if(v===void 0)A(this);return v};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(y,hD);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fD++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=T,this}var UD=0;class CE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new NE(t),e.set(t,n);return n}}class NE{constructor(t){this.id=UD++,this.code=t,this.usedTimes=0}}function OD(t){return t===Gr||t===Jf||t===Kf}function ID(t,e,n,i,s,a){let r=new $f,o=new CE,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){if(l.add(v),v===0)return"uv";return`uv${v}`}function y(v,M,R,U,C,B){let J=U.fog,N=C.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||q,K),ft=u[v.type],X=i.precision;if(v.precision!==null){if(X=i.getMaxPrecision(v.precision),X!==v.precision)Ft("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead.")}let tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=tt!==void 0?tt.length:0,Lt=0;if(N.morphAttributes.position!==void 0)Lt=1;if(N.morphAttributes.normal!==void 0)Lt=2;if(N.morphAttributes.color!==void 0)Lt=3;let k,Q,vt,bt;if(ft){let xt=Cs[ft];k=xt.vertexShader,Q=xt.fragmentShader}else{k=v.vertexShader,Q=v.fragmentShader;let xt=o.getVertexShaderStage(v),ye=o.getFragmentShaderStage(v);o.update(v,xt,ye),vt=xt.id,bt=ye.id}let It=t.getRenderTarget(),Et=t.state.buffers.depth.getReversed(),Jt=C.isInstancedMesh===!0,ne=C.isBatchedMesh===!0,Zt=!!v.map,Ue=!!v.matcap,ie=!!z,qe=ie&&z.isPMREMTexture===!0,Ze=!!v.aoMap,xn=!!v.lightMap,Yn=!!v.bumpMap&&v.wireframe===!1,Qe=!!v.normalMap,Sn=!!v.displacementMap,Pn=!!v.emissiveMap,An=!!v.metalnessMap,ai=!!v.roughnessMap,O=v.anisotropy>0,pi=v.clearcoat>0,Me=v.diffuseRoughness>0,fn=v.dispersion>0,_t=v.retroreflectivity>0,Ee=v.iridescence>0,Ot=v.sheen>0,Vt=v.transmission>0,$e=O&&!!v.anisotropyMap,w=pi&&!!v.clearcoatMap,S=pi&&!!v.clearcoatNormalMap,I=pi&&!!v.clearcoatRoughnessMap,st=Me&&!!v.diffuseRoughnessMap,j=Ee&&!!v.iridescenceMap,ct=Ee&&!!v.iridescenceThicknessMap,ut=Ot&&!!v.sheenColorMap,W=Ot&&!!v.sheenRoughnessMap,Y=!!v.specularMap,at=!!v.specularColorMap,D=!!v.specularIntensityMap,Z=Vt&&!!v.transmissionMap,V=Vt&&!!v.thicknessMap,rt=!!v.gradientMap,lt=!!v.alphaMap,mt=v.alphaTest>0,Ut=!!v.alphaHash,dt=!!v.extensions,pt=Es;if(v.toneMapped){if(It===null||It.isXRRenderTarget===!0)pt=t.toneMapping}let Nt=qe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Bt={shaderID:ft,shaderType:v.type,shaderName:v.name,vertexShader:k,fragmentShader:Q,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:ne,batchingColor:ne&&C._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&C.instanceColor!==null,instancingMorph:Jt&&C.morphTexture!==null,outputColorSpace:It===null?t.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Zt,matcap:Ue,envMap:ie,envMapMode:ie&&z.mapping,envMapPMREM:qe,envMapMaxLod:qe?Nt.length-1:null,envMapSize:qe?Nt[0].width:null,aoMap:Ze,lightMap:xn,bumpMap:Yn,normalMap:Qe,displacementMap:Sn,emissiveMap:Pn,normalMapObjectSpace:Qe&&v.normalMapType===C1,normalMapTangentSpace:Qe&&v.normalMapType===j0,packedNormalMap:Qe&&v.normalMapType===j0&&OD(v.normalMap.format),metalnessMap:An,roughnessMap:ai,anisotropy:O,anisotropyMap:$e,clearcoat:pi,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:I,diffuseRoughness:Me,diffuseRoughnessMap:st,dispersion:fn,retroreflection:_t,iridescence:Ee,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Ot,sheenColorMap:ut,sheenRoughnessMap:W,specularMap:Y,specularColorMap:at,specularIntensityMap:D,transmission:Vt,transmissionMap:Z,thicknessMap:V,gradientMap:rt,opaque:v.transparent===!1&&v.blending===$c&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:Ut,combine:v.combine,mapUv:Zt&&p(v.map.channel),aoMapUv:Ze&&p(v.aoMap.channel),lightMapUv:xn&&p(v.lightMap.channel),bumpMapUv:Yn&&p(v.bumpMap.channel),normalMapUv:Qe&&p(v.normalMap.channel),displacementMapUv:Sn&&p(v.displacementMap.channel),emissiveMapUv:Pn&&p(v.emissiveMap.channel),metalnessMapUv:An&&p(v.metalnessMap.channel),roughnessMapUv:ai&&p(v.roughnessMap.channel),anisotropyMapUv:$e&&p(v.anisotropyMap.channel),clearcoatMapUv:w&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(v.sheenRoughnessMap.channel),specularMapUv:Y&&p(v.specularMap.channel),specularColorMapUv:at&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:Z&&p(v.transmissionMap.channel),thicknessMapUv:V&&p(v.thicknessMap.channel),alphaMapUv:lt&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Qe||O),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Zt||lt),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Qe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Lt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter((xt)=>xt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:pt,decodeVideoTexture:Zt&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===He,decodeVideoTextureEmissive:Pn&&v.emissiveMap.isVideoTexture===!0&&de.getTransfer(v.emissiveMap.colorSpace)===He,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ms,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:dt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&v.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function b(v){let M=[];if(v.shaderID)M.push(v.shaderID);else M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID);if(v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);if(v.isRawShaderMaterial===!1)g(M,v),h(M,v),M.push(t.outputColorSpace);return M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function h(v,M){if(r.disableAll(),M.instancing)r.enable(0);if(M.instancingColor)r.enable(1);if(M.instancingMorph)r.enable(2);if(M.matcap)r.enable(3);if(M.envMap)r.enable(4);if(M.normalMapObjectSpace)r.enable(5);if(M.normalMapTangentSpace)r.enable(6);if(M.clearcoat)r.enable(7);if(M.iridescence)r.enable(8);if(M.alphaTest)r.enable(9);if(M.vertexColors)r.enable(10);if(M.vertexAlphas)r.enable(11);if(M.vertexUv1s)r.enable(12);if(M.vertexUv2s)r.enable(13);if(M.vertexUv3s)r.enable(14);if(M.vertexTangents)r.enable(15);if(M.anisotropy)r.enable(16);if(M.alphaHash)r.enable(17);if(M.batching)r.enable(18);if(M.dispersion)r.enable(19);if(M.retroreflection)r.enable(24);if(M.diffuseRoughness)r.enable(25);if(M.batchingColor)r.enable(20);if(M.gradientMap)r.enable(21);if(M.packedNormalMap)r.enable(22);if(M.vertexNormals)r.enable(23);if(v.push(r.mask),r.disableAll(),M.fog)r.enable(0);if(M.useFog)r.enable(1);if(M.flatShading)r.enable(2);if(M.logarithmicDepthBuffer)r.enable(3);if(M.reversedDepthBuffer)r.enable(4);if(M.skinning)r.enable(5);if(M.morphTargets)r.enable(6);if(M.morphNormals)r.enable(7);if(M.morphColors)r.enable(8);if(M.premultipliedAlpha)r.enable(9);if(M.shadowMapEnabled)r.enable(10);if(M.doubleSided)r.enable(11);if(M.flipSided)r.enable(12);if(M.useDepthPacking)r.enable(13);if(M.dithering)r.enable(14);if(M.transmission)r.enable(15);if(M.sheen)r.enable(16);if(M.opaque)r.enable(17);if(M.pointsUvs)r.enable(18);if(M.decodeVideoTexture)r.enable(19);if(M.decodeVideoTextureEmissive)r.enable(20);if(M.alphaToCoverage)r.enable(21);if(M.numLightProbeGrids>0)r.enable(22);if(M.hasPositionAttribute)r.enable(23);v.push(r.mask)}function m(v){let M=u[v.type],R;if(M){let U=Cs[M];R=k1.clone(U.uniforms)}else R=v.uniforms;return R}function _(v,M){let R=f.get(M);if(R!==void 0)++R.usedTimes;else R=new LD(t,M,v,s),c.push(R),f.set(M,R);return R}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:m,acquireProgram:_,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:A}}function PD(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function FD(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function fE(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function dE(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function o(u,p,y,b,g,h){let m=t[e];if(m===void 0)m={id:u.id,object:u,geometry:p,material:y,materialVariant:r(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:h},t[e]=m;else m.id=u.id,m.object=u,m.geometry=p,m.material=y,m.materialVariant=r(u),m.groupOrder=b,m.renderOrder=u.renderOrder,m.z=g,m.group=h;return e++,m}function l(u,p,y,b,g,h,m){if(m.reversedDepth===!0)g=-g;let _=o(u,p,y,b,g,h);if(y.transmission>0)i.push(_);else if(y.transparent===!0)s.push(_);else n.push(_)}function c(u,p,y,b,g,h){let m=o(u,p,y,b,g,h);if(y.transmission>0)i.unshift(m);else if(y.transparent===!0)s.unshift(m);else n.unshift(m)}function f(u,p){if(n.length>1)n.sort(u||FD);if(i.length>1)i.sort(p||fE);if(s.length>1)s.sort(p||fE)}function d(){for(let u=e,p=t.length;u<p;u++){let y=t[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:f}}function BD(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new dE,t.set(i,[r]);else if(s>=a.length)r=new dE,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function zD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Qt};break;case"SpotLight":n={position:new H,direction:new H,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":n={color:new Qt,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function HD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var GD=0;function kD(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function VD(t){let e=new zD,n=HD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,a=new De,r=new De;function o(c){let f=0,d=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let p=0,y=0,b=0,g=0,h=0,m=0,_=0,x=0,T=0,A=0,v=0,M=0,R=0,U=0;c.sort(kD);for(let B=0,J=c.length;B<J;B++){let N=c[B],{color:q,intensity:K,distance:z}=N,ft=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===Gr)ft=N.shadow.map.texture;else ft=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)f+=q.r*K,d+=q.g*K,u+=q.b*K;else if(N.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(N.sh.coefficients[X],K);U++}else if(N.isSunLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let tt=N.shadow,ot=n.get(N);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[y]=ot,i.sunShadowMap[y]=ft;let Lt=tt.getViewportCount();for(let k=0;k<Lt;k++)i.sunShadowMatrix[b+k]=tt.getMatrix(k),i.sunShadowCascade[b+k]=tt._cascadeData[k];b+=Lt,y++}i.sun[p]=X,p++}else if(N.isDirectionalLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let tt=N.shadow,ot=n.get(N);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize=tt.mapSize,i.directionalShadow[g]=ot,i.directionalShadowMap[g]=ft,i.directionalShadowMatrix[g]=N.shadow.matrix,T++}i.directional[g]=X,g++}else if(N.isSpotLight){let X=e.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(q).multiplyScalar(K),X.distance=z,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,i.spot[m]=X;let tt=N.shadow;if(N.map){if(i.spotLightMap[M]=N.map,M++,tt.updateMatrices(N),N.castShadow)R++}if(i.spotLightMatrix[m]=tt.matrix,N.castShadow){let ot=n.get(N);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize=tt.mapSize,i.spotShadow[m]=ot,i.spotShadowMap[m]=ft,v++}m++}else if(N.isRectAreaLight){let X=e.get(N);X.color.copy(q).multiplyScalar(K),X.halfWidth.set(N.width*0.5,0,0),X.halfHeight.set(0,N.height*0.5,0),i.rectArea[_]=X,_++}else if(N.isPointLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let tt=N.shadow,ot=n.get(N);ot.shadowIntensity=tt.intensity,ot.shadowBias=tt.bias,ot.shadowNormalBias=tt.normalBias,ot.shadowRadius=tt.radius,ot.shadowMapSize=tt.mapSize,ot.shadowCameraNear=tt.camera.near,ot.shadowCameraFar=tt.camera.far,i.pointShadow[h]=ot,i.pointShadowMap[h]=ft,i.pointShadowMatrix[h]=N.shadow.matrix,A++}i.point[h]=X,h++}else if(N.isHemisphereLight){let X=e.get(N);X.skyColor.copy(N.color).multiplyScalar(K),X.groundColor.copy(N.groundColor).multiplyScalar(K),i.hemi[x]=X,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2;else i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2;i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;if(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==h||C.spotLength!==m||C.rectAreaLength!==_||C.hemiLength!==x||C.numSunShadows!==y||C.numDirectionalShadows!==T||C.numPointShadows!==A||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==U)i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=h,i.hemi.length=x,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=U,C.sunLength=p,C.directionalLength=g,C.pointLength=h,C.spotLength=m,C.rectAreaLength=_,C.hemiLength=x,C.numSunShadows=y,C.numDirectionalShadows=T,C.numPointShadows=A,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=U,i.version=GD++}function l(c,f){let d=0,u=0,p=0,y=0,b=0,g=0,h=f.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),d++}else if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(x.isSpotLight){let T=i.spot[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),y++}else if(x.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),b++}else if(x.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function pE(t){let e=new VD(t),n=[],i=[],s=[];function a(d){f.camera=d,n.length=0,i.length=0,s.length=0}function r(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function WD(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new pE(t),e.set(s,[o]);else if(a>=r.length)o=new pE(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var XD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qD=`uniform sampler2D shadow_pass;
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
}`,YD=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ZD=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],mE=new De,du=new H,Lv=new H;function QD(t,e,n){let i=new Br,s=new pe,a=new pe,r=new Ke,o=new mv,l=new gv,c={},f=n.maxTextureSize,d={[ml]:On,[On]:ml,[Ms]:Ms},u=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:XD,fragmentShader:qD}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let y=new In;y.setAttribute("position",new Un(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new Kt(y,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let h=this.type;this.render=function(A,v,M){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===kM)Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jc;let R=t.getRenderTarget(),U=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),B=t.state;if(B.setBlending(zr),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let J=h!==this.type;if(J)v.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((q)=>q.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,q=A.length;N<q;N++){let K=A[N],z=K.shadow;if(z===void 0){Ft("WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ft=z.getFrameExtents();if(s.multiply(ft),a.copy(z.mapSize),s.x>f||s.y>f){if(s.x>f)a.x=Math.floor(f/ft.x),s.x=a.x*ft.x,z.mapSize.x=a.x;if(s.y>f)a.y=Math.floor(f/ft.y),s.y=a.y*ft.y,z.mapSize.y=a.y}let X=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||J===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===pl){if(K.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Yi(s.x,s.y,{format:Gr,type:Ts,minFilter:qi,magFilter:qi,generateMipmaps:!1}),z.map.texture.name=K.name+".shadowMap",z.map.depthTexture=new tr(s.x,s.y,oa),z.map.depthTexture.name=K.name+".shadowMapDepth",z.map.depthTexture.format=_l,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ja,z.map.depthTexture.magFilter=Ja}else{if(K.isPointLight)z.map=new yd(s.x),z.map.depthTexture=new ld(s.x,ja);else z.map=new Yi(s.x,s.y),z.map.depthTexture=new tr(s.x,s.y,ja);if(z.map.depthTexture.name=K.name+".shadowMap",z.map.depthTexture.format=_l,this.type===jc)z.map.depthTexture.compareFunction=X?nv:ev,z.map.depthTexture.minFilter=qi,z.map.depthTexture.magFilter=qi;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ja,z.map.depthTexture.magFilter=Ja}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(K.isPointLight!==!0)z.updateMatrices(K,M);let ot=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let Lt=0;Lt<tt;Lt++){let k=z.getCamera(Lt);if(K.isPointLight){let{camera:Q,matrix:vt}=z,bt=K.distance||Q.far;if(bt!==Q.far)Q.far=bt,Q.updateProjectionMatrix();du.setFromMatrixPosition(K.matrixWorld),Q.position.copy(du),Lv.copy(Q.position),Lv.add(YD[Lt]),Q.up.copy(ZD[Lt]),Q.lookAt(Lv),Q.updateMatrixWorld(),vt.makeTranslation(-du.x,-du.y,-du.z),mE.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(mE,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,Lt),t.clear();else{if(Lt===0)t.setRenderTarget(z.map),t.clear();let Q=z.getViewport(Lt);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),B.viewport(r)}i=z.getFrustum(Lt),x(v,M,k,K,ot,this.type)}if(z.isPointLightShadow!==!0&&this.type===pl)m(z,M);z.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(R,U,C)};function m(A,v){let M=e.update(b);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Yi(s.x,s.y,{format:Gr,type:Ts});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,M,u,b,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,M,p,b,null)}function _(A,v,M,R){let U=null,C=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)U=C;else if(U=M.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=U.uuid,J=v.uuid,N=c[B];if(N===void 0)N={},c[B]=N;let q=N[J];if(q===void 0)q=U.clone(),N[J]=q,v.addEventListener("dispose",T);U=q}if(U.visible=v.visible,U.wireframe=v.wireframe,R===pl)U.side=v.shadowSide!==null?v.shadowSide:v.side;else U.side=v.shadowSide!==null?v.shadowSide:d[v.side];if(U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?0.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let B=t.properties.get(U);B.light=M}return U}function x(A,v,M,R,U,C){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&C===pl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let N=e.update(A),q=A.material;if(Array.isArray(q)){let K=N.groups;for(let z=0,ft=K.length;z<ft;z++){let X=K[z],tt=q[X.materialIndex];if(tt&&tt.visible){let ot=_(A,tt,R,C);A.onBeforeShadow(t,A,v,M,N,ot,X),t.renderBufferDirect(M,null,N,ot,A,X),A.onAfterShadow(t,A,v,M,N,ot,X)}}}else if(q.visible){let K=_(A,q,R,C);A.onBeforeShadow(t,A,v,M,N,K,null),t.renderBufferDirect(M,null,N,K,A,null),A.onAfterShadow(t,A,v,M,N,K,null)}}}let J=A.children;for(let N=0,q=J.length;N<q;N++)x(J[N],v,M,R,U,C)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],U=A.target.uuid;if(U in R)R[U].dispose(),delete R[U]}}}function JD(t,e){function n(){let D=!1,Z=new Ke,V=null,rt=new Ke(0,0,0,0);return{setMask:function(lt){if(V!==lt&&!D)t.colorMask(lt,lt,lt,lt),V=lt},setLocked:function(lt){D=lt},setClear:function(lt,mt,Ut,dt,pt){if(pt===!0)lt*=dt,mt*=dt,Ut*=dt;if(Z.set(lt,mt,Ut,dt),rt.equals(Z)===!1)t.clearColor(lt,mt,Ut,dt),rt.copy(Z)},reset:function(){D=!1,V=null,rt.set(-1,0,0,0)}}}function i(){let D=!1,Z=!1,V=null,rt=null,lt=null;return{setReversed:function(mt){if(Z!==mt){let Ut=e.get("EXT_clip_control");if(mt)Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT);else Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);Z=mt;let dt=lt;lt=null,this.setClear(dt)}},getReversed:function(){return Z},setTest:function(mt){if(mt)Et(t.DEPTH_TEST);else Jt(t.DEPTH_TEST)},setMask:function(mt){if(V!==mt&&!D)t.depthMask(mt),V=mt},setFunc:function(mt){if(Z)mt=z1[mt];if(rt!==mt){switch(mt){case c1:t.depthFunc(t.NEVER);break;case u1:t.depthFunc(t.ALWAYS);break;case h1:t.depthFunc(t.LESS);break;case c0:t.depthFunc(t.LEQUAL);break;case f1:t.depthFunc(t.EQUAL);break;case d1:t.depthFunc(t.GEQUAL);break;case p1:t.depthFunc(t.GREATER);break;case m1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}rt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){if(lt!==mt){if(lt=mt,Z)mt=1-mt;t.clearDepth(mt)}},reset:function(){D=!1,V=null,rt=null,lt=null,Z=!1}}}function s(){let D=!1,Z=null,V=null,rt=null,lt=null,mt=null,Ut=null,dt=null,pt=null;return{setTest:function(Nt){if(!D)if(Nt)Et(t.STENCIL_TEST);else Jt(t.STENCIL_TEST)},setMask:function(Nt){if(Z!==Nt&&!D)t.stencilMask(Nt),Z=Nt},setFunc:function(Nt,Bt,xt){if(V!==Nt||rt!==Bt||lt!==xt)t.stencilFunc(Nt,Bt,xt),V=Nt,rt=Bt,lt=xt},setOp:function(Nt,Bt,xt){if(mt!==Nt||Ut!==Bt||dt!==xt)t.stencilOp(Nt,Bt,xt),mt=Nt,Ut=Bt,dt=xt},setLocked:function(Nt){D=Nt},setClear:function(Nt){if(pt!==Nt)t.clearStencil(Nt),pt=Nt},reset:function(){D=!1,Z=null,V=null,rt=null,lt=null,mt=null,Ut=null,dt=null,pt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,y=[],b=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new Qt(0,0,0),R=0,U=!1,C=null,B=null,J=null,N=null,q=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ft=0,X=t.getParameter(t.VERSION);if(X.indexOf("WebGL")!==-1)ft=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=ft>=1;else if(X.indexOf("OpenGL ES")!==-1)ft=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=ft>=2;let tt=null,ot={},Lt=t.getParameter(t.SCISSOR_BOX),k=t.getParameter(t.VIEWPORT),Q=new Ke().fromArray(Lt),vt=new Ke().fromArray(k);function bt(D,Z,V,rt){let lt=new Uint8Array(4),mt=t.createTexture();t.bindTexture(D,mt),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ut=0;Ut<V;Ut++)if(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)t.texImage3D(Z,0,t.RGBA,1,1,rt,0,t.RGBA,t.UNSIGNED_BYTE,lt);else t.texImage2D(Z+Ut,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,lt);return mt}let It={};It[t.TEXTURE_2D]=bt(t.TEXTURE_2D,t.TEXTURE_2D,1),It[t.TEXTURE_CUBE_MAP]=bt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[t.TEXTURE_2D_ARRAY]=bt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),It[t.TEXTURE_3D]=bt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Et(t.DEPTH_TEST),r.setFunc(c0),Yn(!1),Qe(r0),Et(t.CULL_FACE),Ze(zr);function Et(D){if(f[D]!==!0)t.enable(D),f[D]=!0}function Jt(D){if(f[D]!==!1)t.disable(D),f[D]=!1}function ne(D,Z){if(u[D]!==Z){if(t.bindFramebuffer(D,Z),u[D]=Z,D===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=Z;if(D===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=Z;return!0}return!1}function Zt(D,Z){let V=y,rt=!1;if(D){if(V=p.get(Z),V===void 0)V=[],p.set(Z,V);let lt=D.textures;if(V.length!==lt.length||V[0]!==t.COLOR_ATTACHMENT0){for(let mt=0,Ut=lt.length;mt<Ut;mt++)V[mt]=t.COLOR_ATTACHMENT0+mt;V.length=lt.length,rt=!0}}else if(V[0]!==t.BACK)V[0]=t.BACK,rt=!0;if(rt)t.drawBuffers(V)}function Ue(D){if(b!==D)return t.useProgram(D),b=D,!0;return!1}let ie={[vl]:t.FUNC_ADD,[WM]:t.FUNC_SUBTRACT,[XM]:t.FUNC_REVERSE_SUBTRACT};ie[qM]=t.MIN,ie[YM]=t.MAX;let qe={[ZM]:t.ZERO,[QM]:t.ONE,[JM]:t.SRC_COLOR,[jM]:t.SRC_ALPHA,[s1]:t.SRC_ALPHA_SATURATE,[n1]:t.DST_COLOR,[t1]:t.DST_ALPHA,[KM]:t.ONE_MINUS_SRC_COLOR,[$M]:t.ONE_MINUS_SRC_ALPHA,[i1]:t.ONE_MINUS_DST_COLOR,[e1]:t.ONE_MINUS_DST_ALPHA,[a1]:t.CONSTANT_COLOR,[r1]:t.ONE_MINUS_CONSTANT_COLOR,[o1]:t.CONSTANT_ALPHA,[l1]:t.ONE_MINUS_CONSTANT_ALPHA};function Ze(D,Z,V,rt,lt,mt,Ut,dt,pt,Nt){if(D===zr){if(g===!0)Jt(t.BLEND),g=!1;return}if(g===!1)Et(t.BLEND),g=!0;if(D!==VM){if(D!==h||Nt!==U){if(m!==vl||T!==vl)t.blendEquation(t.FUNC_ADD),m=vl,T=vl;if(Nt)switch(D){case $c:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gl:t.blendFunc(t.ONE,t.ONE);break;case o0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case l0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Xt("WebGLState: Invalid blending: ",D);break}else switch(D){case $c:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case o0:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l0:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",D);break}_=null,x=null,A=null,v=null,M.set(0,0,0),R=0,h=D,U=Nt}return}if(lt=lt||Z,mt=mt||V,Ut=Ut||rt,Z!==m||lt!==T)t.blendEquationSeparate(ie[Z],ie[lt]),m=Z,T=lt;if(V!==_||rt!==x||mt!==A||Ut!==v)t.blendFuncSeparate(qe[V],qe[rt],qe[mt],qe[Ut]),_=V,x=rt,A=mt,v=Ut;if(dt.equals(M)===!1||pt!==R)t.blendColor(dt.r,dt.g,dt.b,pt),M.copy(dt),R=pt;h=D,U=!1}function xn(D,Z){D.side===Ms?Jt(t.CULL_FACE):Et(t.CULL_FACE);let V=D.side===On;if(Z)V=!V;Yn(V),D.blending===$c&&D.transparent===!1?Ze(zr):Ze(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let rt=D.stencilWrite;if(o.setTest(rt),rt)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);Pn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Et(t.SAMPLE_ALPHA_TO_COVERAGE):Jt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Yn(D){if(C!==D){if(D)t.frontFace(t.CW);else t.frontFace(t.CCW);C=D}}function Qe(D){if(D!==HM){if(Et(t.CULL_FACE),D!==B)if(D===r0)t.cullFace(t.BACK);else if(D===GM)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Jt(t.CULL_FACE);B=D}function Sn(D){if(D!==J){if(z)t.lineWidth(D);J=D}}function Pn(D,Z,V){if(D){if(Et(t.POLYGON_OFFSET_FILL),N!==Z||q!==V){if(N=Z,q=V,r.getReversed())Z=-Z,V=-V;t.polygonOffset(Z,V)}}else Jt(t.POLYGON_OFFSET_FILL)}function An(D){if(D)Et(t.SCISSOR_TEST);else Jt(t.SCISSOR_TEST)}function ai(D){if(D===void 0)D=t.TEXTURE0+K-1;if(tt!==D)t.activeTexture(D),tt=D}function O(D,Z,V){if(V===void 0)if(tt===null)V=t.TEXTURE0+K-1;else V=tt;let rt=ot[V];if(rt===void 0)rt={type:void 0,texture:void 0},ot[V]=rt;if(rt.type!==D||rt.texture!==Z){if(tt!==V)t.activeTexture(V),tt=V;t.bindTexture(D,Z||It[D]),rt.type=D,rt.texture=Z}}function pi(){let D=ot[tt];if(D!==void 0&&D.type!==void 0)t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function Me(){try{t.compressedTexImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function fn(){try{t.compressedTexImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function _t(){try{t.texSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Ee(){try{t.texSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Ot(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Vt(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function $e(){try{t.texStorage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function w(){try{t.texStorage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function S(){try{t.texImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function I(){try{t.texImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function st(D){if(d[D]!==void 0)return d[D];else return t.getParameter(D)}function j(D,Z){if(d[D]!==Z)t.pixelStorei(D,Z),d[D]=Z}function ct(D){if(Q.equals(D)===!1)t.scissor(D.x,D.y,D.z,D.w),Q.copy(D)}function ut(D){if(vt.equals(D)===!1)t.viewport(D.x,D.y,D.z,D.w),vt.copy(D)}function W(D,Z){let V=c.get(Z);if(V===void 0)V=new WeakMap,c.set(Z,V);let rt=V.get(D);if(rt===void 0)rt=t.getUniformBlockIndex(Z,D.name),t.uniformBlockBinding(Z,rt,rt),V.set(D,rt)}function Y(D,Z,V){let lt=c.get(Z).get(D);if(l[lt]!==V)t.bindBufferBase(t.UNIFORM_BUFFER,lt,V),l[lt]=V}function at(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},tt=null,ot={},u={},l={},p=new WeakMap,y=[],b=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new Qt(0,0,0),R=0,U=!1,C=null,B=null,J=null,N=null,q=null,Q.set(0,0,t.canvas.width,t.canvas.height),vt.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Et,disable:Jt,bindFramebuffer:ne,drawBuffers:Zt,useProgram:Ue,setBlending:Ze,setMaterial:xn,setFlipSided:Yn,setCullFace:Qe,setLineWidth:Sn,setPolygonOffset:Pn,setScissorTest:An,activeTexture:ai,bindTexture:O,unbindTexture:pi,compressedTexImage2D:Me,compressedTexImage3D:fn,texImage2D:S,texImage3D:I,pixelStorei:j,getParameter:st,updateUBOMapping:W,uniformBlockBinding:Y,texStorage2D:$e,texStorage3D:w,texSubImage2D:_t,texSubImage3D:Ee,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Vt,scissor:ct,viewport:ut,reset:at}}function KD(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,f=new WeakMap,d=new Set,u,p=new WeakMap,y=new Set,b=new FinalizationRegistry((w)=>y.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function h(w,S){return g?new OffscreenCanvas(w,S):Kc("canvas")}function m(w,S,I){let st=1,j=$e(w);if(j.width>I||j.height>I)st=I/Math.max(j.width,j.height);if(st<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ct=Math.floor(st*j.width),ut=Math.floor(st*j.height);if(u===void 0)u=h(ct,ut);let W=S?h(ct,ut):u;return W.width=ct,W.height=ut,W.getContext("2d").drawImage(w,0,0,ct,ut),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+ut+")."),W}else{if("data"in w)Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+").");return w}return w}function _(w){return w.generateMipmaps}function x(w){t.generateMipmap(w)}function T(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(w,S,I,st,j,ct=!1){if(w!==null){if(t[w]!==void 0)return t[w];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ut;if(st){if(ut=e.get("EXT_texture_norm16"),!ut)Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W=S;if(S===t.RED){if(I===t.FLOAT)W=t.R32F;if(I===t.HALF_FLOAT)W=t.R16F;if(I===t.UNSIGNED_BYTE)W=t.R8;if(I===t.UNSIGNED_SHORT&&ut)W=ut.R16_EXT;if(I===t.SHORT&&ut)W=ut.R16_SNORM_EXT}if(S===t.RED_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.R8UI;if(I===t.UNSIGNED_SHORT)W=t.R16UI;if(I===t.UNSIGNED_INT)W=t.R32UI;if(I===t.BYTE)W=t.R8I;if(I===t.SHORT)W=t.R16I;if(I===t.INT)W=t.R32I}if(S===t.RG){if(I===t.FLOAT)W=t.RG32F;if(I===t.HALF_FLOAT)W=t.RG16F;if(I===t.UNSIGNED_BYTE)W=t.RG8;if(I===t.UNSIGNED_SHORT&&ut)W=ut.RG16_EXT;if(I===t.SHORT&&ut)W=ut.RG16_SNORM_EXT}if(S===t.RG_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.RG8UI;if(I===t.UNSIGNED_SHORT)W=t.RG16UI;if(I===t.UNSIGNED_INT)W=t.RG32UI;if(I===t.BYTE)W=t.RG8I;if(I===t.SHORT)W=t.RG16I;if(I===t.INT)W=t.RG32I}if(S===t.RGB_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.RGB8UI;if(I===t.UNSIGNED_SHORT)W=t.RGB16UI;if(I===t.UNSIGNED_INT)W=t.RGB32UI;if(I===t.BYTE)W=t.RGB8I;if(I===t.SHORT)W=t.RGB16I;if(I===t.INT)W=t.RGB32I}if(S===t.RGBA_INTEGER){if(I===t.UNSIGNED_BYTE)W=t.RGBA8UI;if(I===t.UNSIGNED_SHORT)W=t.RGBA16UI;if(I===t.UNSIGNED_INT)W=t.RGBA32UI;if(I===t.BYTE)W=t.RGBA8I;if(I===t.SHORT)W=t.RGBA16I;if(I===t.INT)W=t.RGBA32I}if(S===t.RGB){if(I===t.UNSIGNED_SHORT&&ut)W=ut.RGB16_EXT;if(I===t.SHORT&&ut)W=ut.RGB16_SNORM_EXT;if(I===t.UNSIGNED_INT_5_9_9_9_REV)W=t.RGB9_E5;if(I===t.UNSIGNED_INT_10F_11F_11F_REV)W=t.R11F_G11F_B10F}if(S===t.RGBA){let Y=ct?tv:de.getTransfer(j);if(I===t.FLOAT)W=t.RGBA32F;if(I===t.HALF_FLOAT)W=t.RGBA16F;if(I===t.UNSIGNED_BYTE)W=Y===He?t.SRGB8_ALPHA8:t.RGBA8;if(I===t.UNSIGNED_SHORT&&ut)W=ut.RGBA16_EXT;if(I===t.SHORT&&ut)W=ut.RGBA16_SNORM_EXT;if(I===t.UNSIGNED_SHORT_4_4_4_4)W=t.RGBA4;if(I===t.UNSIGNED_SHORT_5_5_5_1)W=t.RGB5_A1}if(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)e.get("EXT_color_buffer_float");return W}function v(w,S){let I;if(w){if(S===null||S===ja||S===Hr)I=t.DEPTH24_STENCIL8;else if(S===oa)I=t.DEPTH32F_STENCIL8;else if(S===iu)I=t.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===ja||S===Hr)I=t.DEPTH_COMPONENT24;else if(S===oa)I=t.DEPTH_COMPONENT32F;else if(S===iu)I=t.DEPTH_COMPONENT16;return I}function M(w,S){if(_(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ja&&w.minFilter!==qi)return Math.log2(Math.max(S.width,S.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return S.mipmaps.length;else return 1}function R(w){let S=new WeakRef(w);i.get(w).__ref=S,y.add(S),b.register(w,S,S)}function U(w){let S=i.get(w).__ref;if(S===void 0)return;y.delete(S),b.unregister(S)}function C(w){J(w.target)}function B(w){N(w.target)}function J(w){if(w.removeEventListener("dispose",C),U(w),K(w),w.isVideoTexture)f.delete(w);if(w.isHTMLTexture)d.delete(w)}function N(w){w.removeEventListener("dispose",B),U(w),ft(w)}function q(){for(let w of y){let S=w.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)N(S);else J(S)}y.clear(),d.clear()}function K(w){let S=i.get(w);if(S.__webglInit===void 0)return;let I=w.source,st=p.get(I);if(st){let j=st[S.__cacheKey];if(j.usedTimes--,j.usedTimes===0)z(w);if(Object.keys(st).length===0)p.delete(I)}i.remove(w)}function z(w){let S=i.get(w);t.deleteTexture(S.__webglTexture);let I=w.source,st=p.get(I);delete st[S.__cacheKey],r.memory.textures--}function ft(w){let S=i.get(w);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let I=w.depthTexture;if(I&&I.renderTarget===w)J(I);if(w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ct=0;ct<S.__webglFramebuffer[j].length;ct++)t.deleteFramebuffer(S.__webglFramebuffer[j][ct]);else t.deleteFramebuffer(S.__webglFramebuffer[j]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)t.deleteFramebuffer(S.__webglFramebuffer[j]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let j=0;j<S.__webglColorRenderbuffer.length;j++)if(S.__webglColorRenderbuffer[j])t.deleteRenderbuffer(S.__webglColorRenderbuffer[j])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=w.textures;for(let j=0,ct=st.length;j<ct;j++){let ut=i.get(st[j]);if(ut.__webglTexture)t.deleteTexture(ut.__webglTexture),r.memory.textures--;i.remove(st[j])}i.remove(w)}let X=0;function tt(){X=0}function ot(){return X}function Lt(w){X=w}function k(){let w=X;if(w>=s.maxTextures)Ft("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,w}function Q(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function vt(w,S){let I=i.get(w);if(w.isVideoTexture)Ot(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&I.__version!==w.version){let st=w.image;if(st===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{xn(I,w,S);return}}else if(w.isExternalTexture)I.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,I.__webglTexture,t.TEXTURE0+S)}function bt(w,S){let I=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){xn(I,w,S);return}else if(w.isExternalTexture)I.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,I.__webglTexture,t.TEXTURE0+S)}function It(w,S){let I=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version){xn(I,w,S);return}n.bindTexture(t.TEXTURE_3D,I.__webglTexture,t.TEXTURE0+S)}function Et(w,S){let I=i.get(w);if(w.version>0&&I.__version!==w.version){Yn(I,w,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+S)}let Jt={[_1]:t.REPEAT,[Wf]:t.CLAMP_TO_EDGE,[x1]:t.MIRRORED_REPEAT},ne={[Ja]:t.NEAREST,[S1]:t.NEAREST_MIPMAP_NEAREST,[nu]:t.NEAREST_MIPMAP_LINEAR,[qi]:t.LINEAR,[Xf]:t.LINEAR_MIPMAP_NEAREST,[Ka]:t.LINEAR_MIPMAP_LINEAR},Zt={[D1]:t.NEVER,[iv]:t.ALWAYS,[L1]:t.LESS,[ev]:t.LEQUAL,[U1]:t.EQUAL,[nv]:t.GEQUAL,[O1]:t.GREATER,[I1]:t.NOTEQUAL};function Ue(w,S){if(S.type===oa&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qi||S.magFilter===Xf||S.magFilter===nu||S.magFilter===Ka||S.minFilter===qi||S.minFilter===Xf||S.minFilter===nu||S.minFilter===Ka))Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(w,t.TEXTURE_WRAP_S,Jt[S.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Jt[S.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,Jt[S.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,ne[S.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,ne[S.minFilter]),S.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ja)return;if(S.minFilter!==nu&&S.minFilter!==Ka)return;if(S.type===oa&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(w,S){let I=!1;if(w.__webglInit===void 0)w.__webglInit=!0,S.addEventListener("dispose",C),R(S);let st=S.source,j=p.get(st);if(j===void 0)j={},p.set(st,j);let ct=Q(S);if(ct!==w.__cacheKey){if(j[ct]===void 0)j[ct]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,I=!0;j[ct].usedTimes++;let ut=j[w.__cacheKey];if(ut!==void 0){if(j[w.__cacheKey].usedTimes--,ut.usedTimes===0)z(S)}w.__cacheKey=ct,w.__webglTexture=j[ct].texture}return I}function qe(w,S,I){return Math.floor(Math.floor(w/I)/S)}function Ze(w,S,I,st){let ct=w.updateRanges;if(ct.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,I,st,S.data);else{ct.sort((D,Z)=>D.start-Z.start);let ut=0;for(let D=1;D<ct.length;D++){let Z=ct[ut],V=ct[D],rt=Z.start+Z.count,lt=qe(V.start,S.width,4),mt=qe(Z.start,S.width,4);if(V.start<=rt+1&&lt===mt&&qe(V.start+V.count-1,S.width,4)===lt)Z.count=Math.max(Z.count,V.start+V.count-Z.start);else++ut,ct[ut]=V}ct.length=ut+1;let W=n.getParameter(t.UNPACK_ROW_LENGTH),Y=n.getParameter(t.UNPACK_SKIP_PIXELS),at=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let D=0,Z=ct.length;D<Z;D++){let V=ct[D],rt=Math.floor(V.start/4),lt=Math.ceil(V.count/4),mt=rt%S.width,Ut=Math.floor(rt/S.width),dt=lt,pt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ut),n.texSubImage2D(t.TEXTURE_2D,0,mt,Ut,dt,1,I,st,S.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,W),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Y),n.pixelStorei(t.UNPACK_SKIP_ROWS,at)}}function xn(w,S,I){let st=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)st=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)st=t.TEXTURE_3D;let j=ie(w,S),ct=S.source;n.bindTexture(st,w.__webglTexture,t.TEXTURE0+I);let ut=i.get(ct);if(ct.version!==ut.__version||j===!0){if(n.activeTexture(t.TEXTURE0+I),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pt=de.getPrimaries(de.workingColorSpace),Nt=S.colorSpace===kr?null:de.getPrimaries(S.colorSpace),Bt=S.colorSpace===kr||pt===Nt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=m(S.image,!1,s.maxTextureSize);Y=Vt(S,Y);let at=a.convert(S.format,S.colorSpace),D=a.convert(S.type),Z=A(S.internalFormat,at,D,S.normalized,S.colorSpace,S.isVideoTexture);Ue(st,S);let V,rt=S.mipmaps,lt=S.isVideoTexture!==!0,mt=ut.__version===void 0||j===!0,Ut=ct.dataReady,dt=M(S,Y);if(S.isDepthTexture){if(Z=v(S.format===$a,S.type),mt)if(lt)n.texStorage2D(t.TEXTURE_2D,1,Z,Y.width,Y.height);else n.texImage2D(t.TEXTURE_2D,0,Z,Y.width,Y.height,0,at,D,null)}else if(S.isDataTexture)if(rt.length>0){if(lt&&mt)n.texStorage2D(t.TEXTURE_2D,dt,Z,rt[0].width,rt[0].height);for(let pt=0,Nt=rt.length;pt<Nt;pt++)if(V=rt[pt],lt){if(Ut)n.texSubImage2D(t.TEXTURE_2D,pt,0,0,V.width,V.height,at,D,V.data)}else n.texImage2D(t.TEXTURE_2D,pt,Z,V.width,V.height,0,at,D,V.data);S.generateMipmaps=!1}else if(lt){if(mt)n.texStorage2D(t.TEXTURE_2D,dt,Z,Y.width,Y.height);if(Ut)Ze(S,Y,at,D)}else n.texImage2D(t.TEXTURE_2D,0,Z,Y.width,Y.height,0,at,D,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(lt&&mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,dt,Z,rt[0].width,rt[0].height,Y.depth);for(let pt=0,Nt=rt.length;pt<Nt;pt++)if(V=rt[pt],S.format!==la)if(at!==null)if(lt){if(Ut)if(S.layerUpdates.size>0){let Bt=Nv(V.width,V.height,S.format,S.type);for(let xt of S.layerUpdates){let ye=V.data.subarray(xt*Bt/V.data.BYTES_PER_ELEMENT,(xt+1)*Bt/V.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pt,0,0,xt,V.width,V.height,1,at,ye)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pt,0,0,0,V.width,V.height,Y.depth,at,V.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,pt,Z,V.width,V.height,Y.depth,0,V.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(Ut)n.texSubImage3D(t.TEXTURE_2D_ARRAY,pt,0,0,0,V.width,V.height,Y.depth,at,D,V.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,pt,Z,V.width,V.height,Y.depth,0,at,D,V.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(lt&&mt)n.texStorage2D(t.TEXTURE_2D,dt,Z,rt[0].width,rt[0].height);for(let pt=0,Nt=rt.length;pt<Nt;pt++)if(V=rt[pt],S.format!==la)if(at!==null)if(lt){if(Ut)n.compressedTexSubImage2D(t.TEXTURE_2D,pt,0,0,V.width,V.height,at,V.data)}else n.compressedTexImage2D(t.TEXTURE_2D,pt,Z,V.width,V.height,0,V.data);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(Ut)n.texSubImage2D(t.TEXTURE_2D,pt,0,0,V.width,V.height,at,D,V.data)}else n.texImage2D(t.TEXTURE_2D,pt,Z,V.width,V.height,0,at,D,V.data)}else if(S.isDataArrayTexture)if(lt){if(mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,dt,Z,Y.width,Y.height,Y.depth);if(Ut)if(S.layerUpdates.size>0){let pt=Nv(Y.width,Y.height,S.format,S.type);for(let Nt of S.layerUpdates){let Bt=Y.data.subarray(Nt*pt/Y.data.BYTES_PER_ELEMENT,(Nt+1)*pt/Y.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Nt,Y.width,Y.height,1,at,D,Bt)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,at,D,Y.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Z,Y.width,Y.height,Y.depth,0,at,D,Y.data);else if(S.isData3DTexture)if(lt){if(mt)n.texStorage3D(t.TEXTURE_3D,dt,Z,Y.width,Y.height,Y.depth);if(Ut)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,at,D,Y.data)}else n.texImage3D(t.TEXTURE_3D,0,Z,Y.width,Y.height,Y.depth,0,at,D,Y.data);else if(S.isFramebufferTexture){if(mt)if(lt)n.texStorage2D(t.TEXTURE_2D,dt,Z,Y.width,Y.height);else{let pt=Y.width,Nt=Y.height;for(let Bt=0;Bt<dt;Bt++)n.texImage2D(t.TEXTURE_2D,Bt,Z,pt,Nt,0,at,D,null),pt>>=1,Nt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in t){let pt=t.canvas;if(!pt.hasAttribute("layoutsubtree"))pt.setAttribute("layoutsubtree","true");if(Y.parentNode!==pt){pt.appendChild(Y),d.add(S),pt.onpaint=(Nt)=>{let Bt=Nt.changedElements;for(let xt of d)if(Bt.includes(xt.image))xt.needsUpdate=!0},pt.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Y);else{let{RGBA:Bt,RGBA:xt,UNSIGNED_BYTE:ye}=t;t.texElementImage2D(t.TEXTURE_2D,0,Bt,xt,ye,Y)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(rt.length>0){if(lt&&mt){let pt=$e(rt[0]);n.texStorage2D(t.TEXTURE_2D,dt,Z,pt.width,pt.height)}for(let pt=0,Nt=rt.length;pt<Nt;pt++)if(V=rt[pt],lt){if(Ut)n.texSubImage2D(t.TEXTURE_2D,pt,0,0,at,D,V)}else n.texImage2D(t.TEXTURE_2D,pt,Z,at,D,V);S.generateMipmaps=!1}else if(lt){if(mt){let pt=$e(Y);n.texStorage2D(t.TEXTURE_2D,dt,Z,pt.width,pt.height)}if(Ut)n.texSubImage2D(t.TEXTURE_2D,0,0,0,at,D,Y)}else n.texImage2D(t.TEXTURE_2D,0,Z,at,D,Y);if(_(S)&&S.mipmapsAutoUpdate===!0)x(st);if(ut.__version=ct.version,S.onUpdate)S.onUpdate(S)}w.__version=S.version}function Yn(w,S,I){if(S.image.length!==6)return;let st=ie(w,S),j=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+I);let ct=i.get(j);if(j.version!==ct.__version||st===!0){n.activeTexture(t.TEXTURE0+I);let ut=de.getPrimaries(de.workingColorSpace),W=S.colorSpace===kr?null:de.getPrimaries(S.colorSpace),Y=S.colorSpace===kr||ut===W?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,Z=[];for(let xt=0;xt<6;xt++){if(!at&&!D)Z[xt]=m(S.image[xt],!0,s.maxCubemapSize);else Z[xt]=D?S.image[xt].image:S.image[xt];Z[xt]=Vt(S,Z[xt])}let V=Z[0],rt=a.convert(S.format,S.colorSpace),lt=a.convert(S.type),mt=A(S.internalFormat,rt,lt,S.normalized,S.colorSpace),Ut=S.isVideoTexture!==!0,dt=ct.__version===void 0||st===!0,pt=j.dataReady,Nt=M(S,V);Ue(t.TEXTURE_CUBE_MAP,S);let Bt;if(S.isDepthTexture){if(mt=v(S.format===$a,S.type),dt)if(Ut)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,mt,V.width,V.height);else for(let xt=0;xt<6;xt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,V.width,V.height,0,rt,lt,null)}else if(at){if(Ut&&dt)n.texStorage2D(t.TEXTURE_CUBE_MAP,Nt,mt,V.width,V.height);for(let xt=0;xt<6;xt++){Bt=Z[xt].mipmaps;for(let ye=0;ye<Bt.length;ye++){let tn=Bt[ye];if(S.format!==la)if(rt!==null)if(Ut){if(pt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye,0,0,tn.width,tn.height,rt,tn.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye,mt,tn.width,tn.height,0,tn.data);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ut){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye,0,0,tn.width,tn.height,rt,lt,tn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye,mt,tn.width,tn.height,0,rt,lt,tn.data)}}}else{if(Bt=S.mipmaps,Ut&&dt){if(Bt.length>0)Nt++;let xt=$e(Z[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Nt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(D){if(Ut){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Z[xt].width,Z[xt].height,rt,lt,Z[xt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,Z[xt].width,Z[xt].height,0,rt,lt,Z[xt].data);for(let ye=0;ye<Bt.length;ye++){let Zn=Bt[ye].image[xt].image;if(Ut){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye+1,0,0,Zn.width,Zn.height,rt,lt,Zn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye+1,mt,Zn.width,Zn.height,0,rt,lt,Zn.data)}}else{if(Ut){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,rt,lt,Z[xt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,rt,lt,Z[xt]);for(let ye=0;ye<Bt.length;ye++){let tn=Bt[ye];if(Ut){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye+1,0,0,rt,lt,tn.image[xt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ye+1,mt,rt,lt,tn.image[xt])}}}if(_(S)&&S.mipmapsAutoUpdate===!0)x(t.TEXTURE_CUBE_MAP);if(ct.__version=j.version,S.onUpdate)S.onUpdate(S)}w.__version=S.version}function Qe(w,S,I,st,j,ct){let ut=a.convert(I.format,I.colorSpace),W=a.convert(I.type),Y=A(I.internalFormat,ut,W,I.normalized,I.colorSpace),at=i.get(S),D=i.get(I);if(D.__renderTarget=S,!at.__hasExternalTextures){let Z=Math.max(1,S.width>>ct),V=Math.max(1,S.height>>ct);if(j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY)n.texImage3D(j,ct,Y,Z,V,S.depth,0,ut,W,null);else n.texImage2D(j,ct,Y,Z,V,0,ut,W,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,w),Ee(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,st,j,D.__webglTexture,0,_t(S));else if(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,st,j,D.__webglTexture,ct);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Sn(w,S,I){if(t.bindRenderbuffer(t.RENDERBUFFER,w),S.depthBuffer){let st=S.depthTexture,j=st&&st.isDepthTexture?st.type:null,ct=v(S.stencilBuffer,j),ut=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Ee(S))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(S),ct,S.width,S.height);else if(I)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(S),ct,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,ct,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,ut,t.RENDERBUFFER,w)}else{let st=S.textures;for(let j=0;j<st.length;j++){let ct=st[j],ut=a.convert(ct.format,ct.colorSpace),W=a.convert(ct.type),Y=A(ct.internalFormat,ut,W,ct.normalized,ct.colorSpace);if(Ee(S))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(S),Y,S.width,S.height);else if(I)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(S),Y,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,Y,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pn(w,S,I){let st=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let ct=st?S.depthTexture.image[0]:S.depthTexture.image;if(!j.__webglTexture||ct.width!==S.width||ct.height!==S.height)ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0;if(st)Et(S.depthTexture,0);else vt(S.depthTexture,0);let ut=j.__webglTexture,W=_t(S),Y=st?t.TEXTURE_CUBE_MAP_POSITIVE_X+I:t.TEXTURE_2D,at=S.depthTexture.format===$a?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(S.depthTexture.format===_l)if(Ee(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,at,Y,ut,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,at,Y,ut,0);else if(S.depthTexture.format===$a)if(Ee(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,at,Y,ut,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,at,Y,ut,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(w){let S=i.get(w),I=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(st){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=st}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(I)for(let st=0;st<6;st++)Pn(S.__webglFramebuffer[st],w,st);else if(w.texture.mipmaps.length>0)Pn(S.__webglFramebuffer[0],w,0);else Pn(S.__webglFramebuffer,w,0);else if(I){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=t.createRenderbuffer(),Sn(S.__webglDepthbuffer[st],w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[st];t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,ct)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Sn(S.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,ct)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ai(w,S,I){let st=i.get(w);if(S!==void 0)Qe(st.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(I!==void 0)An(w)}function O(w){let S=w.texture,I=i.get(w),st=i.get(S);w.addEventListener("dispose",B),R(w);let j=w.textures,ct=w.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(!ut){if(st.__webglTexture===void 0)st.__webglTexture=t.createTexture();st.__version=S.version,r.memory.textures++}if(ct){I.__webglFramebuffer=[];for(let W=0;W<6;W++)if(S.mipmaps.length>0){I.__webglFramebuffer[W]=[];for(let Y=0;Y<S.mipmaps.length;Y++)I.__webglFramebuffer[W][Y]=t.createFramebuffer()}else I.__webglFramebuffer[W]=t.createFramebuffer()}else{if(S.mipmaps.length>0){I.__webglFramebuffer=[];for(let W=0;W<S.mipmaps.length;W++)I.__webglFramebuffer[W]=t.createFramebuffer()}else I.__webglFramebuffer=t.createFramebuffer();if(ut)for(let W=0,Y=j.length;W<Y;W++){let at=i.get(j[W]);if(at.__webglTexture===void 0)at.__webglTexture=t.createTexture(),r.memory.textures++}if(w.samples>0&&Ee(w)===!1){I.__webglMultisampledFramebuffer=t.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let W=0;W<j.length;W++){let Y=j[W];I.__webglColorRenderbuffer[W]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,I.__webglColorRenderbuffer[W]);let at=a.convert(Y.format,Y.colorSpace),D=a.convert(Y.type),Z=A(Y.internalFormat,at,D,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),V=_t(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,V,Z,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.RENDERBUFFER,I.__webglColorRenderbuffer[W])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)I.__webglDepthRenderbuffer=t.createRenderbuffer(),Sn(I.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ct){n.bindTexture(t.TEXTURE_CUBE_MAP,st.__webglTexture),Ue(t.TEXTURE_CUBE_MAP,S);for(let W=0;W<6;W++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Qe(I.__webglFramebuffer[W][Y],w,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,Y);else Qe(I.__webglFramebuffer[W],w,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);if(_(S))x(t.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(ut){for(let W=0,Y=j.length;W<Y;W++){let at=j[W],D=i.get(at),Z=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)Z=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,D.__webglTexture),Ue(Z,at),Qe(I.__webglFramebuffer,w,at,t.COLOR_ATTACHMENT0+W,Z,0),_(at))x(Z)}n.unbindTexture()}else{let W=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)W=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(W,st.__webglTexture),Ue(W,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Qe(I.__webglFramebuffer[Y],w,S,t.COLOR_ATTACHMENT0,W,Y);else Qe(I.__webglFramebuffer,w,S,t.COLOR_ATTACHMENT0,W,0);if(_(S))x(W);else if(S.mipmaps.length>0)t.texParameteri(W,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)An(w)}function pi(w){let S=w.textures;for(let I=0,st=S.length;I<st;I++){let j=S[I];if(_(j)&&j.mipmapsAutoUpdate===!0){let ct=T(w),ut=i.get(j).__webglTexture;n.bindTexture(ct,ut),x(ct),n.unbindTexture()}}}let Me=[];function fn(w){if(w.samples>0){if(Ee(w)===!1){let{textures:S,width:I,height:st}=w,j=t.COLOR_BUFFER_BIT,ct=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=i.get(w),W=S.length>1;if(W)for(let at=0;at<S.length;at++)n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let at=0;at<S.length;at++){if(w.resolveDepthBuffer){if(w.depthBuffer)j|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)j|=t.STENCIL_BUFFER_BIT}if(W){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ut.__webglColorRenderbuffer[at]);let D=i.get(S[at]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}if(t.blitFramebuffer(0,0,I,st,0,0,I,st,j,t.NEAREST),l===!0){if(Me.length=0,Me.push(t.COLOR_ATTACHMENT0+at),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)Me.push(ct);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Me)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),W)for(let at=0;at<S.length;at++){n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.RENDERBUFFER,ut.__webglColorRenderbuffer[at]);let D=i.get(S[at]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let S=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function _t(w){return Math.min(s.maxSamples,w.samples)}function Ee(w){let S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ot(w){let S=r.render.frame;if(f.get(w)!==S)f.set(w,S),w.update()}function Vt(w,S){let{colorSpace:I,format:st,type:j}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return S;if(I!==$0&&I!==kr)if(de.getTransfer(I)===He){if(st!==la||j!==ls)Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xt("WebGLTextures: Unsupported texture color space:",I);return S}function $e(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=k,this.resetTextureUnits=tt,this.getTextureUnits=ot,this.setTextureUnits=Lt,this.setTexture2D=vt,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=Et,this.rebindTextures=ai,this.setupRenderTarget=O,this.updateRenderTargetMipmap=pi,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=Ee,this.dispose=q}function jD(t,e){function n(i,s=kr){let a,r=de.getTransfer(s);if(i===ls)return t.UNSIGNED_BYTE;if(i===v0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===y0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===E1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===T1)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===b1)return t.BYTE;if(i===M1)return t.SHORT;if(i===iu)return t.UNSIGNED_SHORT;if(i===g0)return t.INT;if(i===ja)return t.UNSIGNED_INT;if(i===oa)return t.FLOAT;if(i===Ts)return t.HALF_FLOAT;if(i===w1)return t.ALPHA;if(i===A1)return t.RGB;if(i===la)return t.RGBA;if(i===_l)return t.DEPTH_COMPONENT;if(i===$a)return t.DEPTH_STENCIL;if(i===R1)return t.RED;if(i===_0)return t.RED_INTEGER;if(i===Gr)return t.RG;if(i===x0)return t.RG_INTEGER;if(i===S0)return t.RGBA_INTEGER;if(i===qf||i===Yf||i===Zf||i===Qf)if(r===He)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===qf)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yf)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zf)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qf)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===qf)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yf)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zf)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qf)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===b0||i===M0||i===E0||i===T0)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===b0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===M0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===E0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===T0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===w0||i===A0||i===R0||i===C0||i===N0||i===Jf||i===D0)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===w0||i===A0)return r===He?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===R0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===C0)return a.COMPRESSED_R11_EAC;if(i===N0)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Jf)return a.COMPRESSED_RG11_EAC;if(i===D0)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===L0||i===U0||i===O0||i===I0||i===P0||i===F0||i===B0||i===z0||i===H0||i===G0||i===k0||i===V0||i===W0||i===X0)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===L0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===U0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===O0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===I0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===P0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===F0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===B0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===z0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===H0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===G0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===k0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===V0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===W0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===X0)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===q0||i===Y0||i===Z0)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===q0)return r===He?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Y0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Z0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Q0||i===J0||i===Kf||i===K0)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Q0)return a.COMPRESSED_RED_RGTC1_EXT;if(i===J0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===K0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Hr)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var $D=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tL=`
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

}`;class DE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new cd(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Ai({vertexShader:$D,fragmentShader:tL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new cu(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LE extends ca{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,c=null,f=null,d=null,u=null,p=null,y=typeof XRWebGLBinding<"u",b=new DE,g={},h=e.getContextAttributes(),m=null,_=null,x=[],T=[],A=new pe,v=null,M=null,R=new si;R.viewport=new Ke;let U=new si;U.viewport=new Ke;let C=[R,U],B=new Av,J=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=x[k];if(Q===void 0)Q=new ru,x[k]=Q;return Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=x[k];if(Q===void 0)Q=new ru,x[k]=Q;return Q.getGripSpace()},this.getHand=function(k){let Q=x[k];if(Q===void 0)Q=new ru,x[k]=Q;return Q.getHandSpace()};function q(k){let Q=T.indexOf(k.inputSource);if(Q===-1)return;let vt=x[Q];if(vt!==void 0)vt.update(k.inputSource,k.frame,l||a),vt.dispatchEvent({type:k.type,data:k.inputSource})}function K(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",z);for(let k=0;k<x.length;k++){let Q=T[k];if(Q===null)continue;T[k]=null,x[k].disconnect(Q)}J=null,N=null,b.reset();for(let k in g)delete g[k];if(t.setRenderTarget(m),u=null,d=null,f=null,i=null,_=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),M!==null){let k=M.camera;k.fov=M.fov,k.zoom=M.zoom,k.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){if(s=k,n.isPresenting===!0)Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){if(r=k,n.isPresenting===!0)Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(f===null&&y)f=new XRWebGLBinding(i,e);return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",K),i.addEventListener("inputsourceschange",z),h.xrCompatible!==!0)await e.makeXRCompatible();if(v=t.getPixelRatio(),t.getSize(A),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let vt={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Yi(u.framebufferWidth,u.framebufferHeight,{format:la,type:ls,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt=null,bt=null,It=null;if(h.depth)It=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=h.stencil?$a:_l,bt=h.stencil?Hr:ja;let Et={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Yi(d.textureWidth,d.textureHeight,{format:la,type:ls,depthTexture:new tr(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),Lt.setContext(i),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function z(k){for(let Q=0;Q<k.removed.length;Q++){let vt=k.removed[Q],bt=T.indexOf(vt);if(bt>=0)T[bt]=null,x[bt].disconnect(vt)}for(let Q=0;Q<k.added.length;Q++){let vt=k.added[Q],bt=T.indexOf(vt);if(bt===-1){for(let Et=0;Et<x.length;Et++)if(Et>=T.length){T.push(vt),bt=Et;break}else if(T[Et]===null){T[Et]=vt,bt=Et;break}if(bt===-1)break}let It=x[bt];if(It)It.connect(vt)}}function ft(k,Q){if(Q===null)k.matrixWorld.copy(k.matrix);else k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix);k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let{near:Q,far:vt}=k;if(b.texture!==null){if(b.depthNear>0)Q=b.depthNear;if(b.depthFar>0)vt=b.depthFar}if(B.near=U.near=R.near=Q,B.far=U.far=R.far=vt,J!==B.near||N!==B.far)i.updateRenderState({depthNear:B.near,depthFar:B.far}),J=B.near,N=B.far;B.layers.mask=k.layers.mask|6,R.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let bt=k.parent,It=B.cameras;ft(B,bt);for(let Et=0;Et<It.length;Et++)ft(It[Et],bt);if(B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&k.isPerspectiveCamera)M={camera:k,fov:k.fov,zoom:k.zoom};X(k,B,bt)};function X(k,Q,vt){if(vt===null)k.matrix.copy(Q.matrixWorld);else k.matrix.copy(vt.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld);if(k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera)k.fov=Bf*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(k){if(o=k,d!==null)d.fixedFoveation=k;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=k},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(B)},this.getCameraTexture=function(k){return g[k]};let tt=null;function ot(k,Q){if(c=Q.getViewerPose(l||a),p=Q,c!==null){let vt=c.views;if(u!==null)t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_);let bt=!1;if(vt.length!==B.cameras.length)B.cameras.length=0,bt=!0;for(let ne=0;ne<vt.length;ne++){let Zt=vt[ne],Ue=null;if(u!==null)Ue=u.getViewport(Zt);else{let qe=f.getViewSubImage(d,Zt);if(Ue=qe.viewport,ne===0)t.setRenderTargetTextures(_,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(_)}let ie=C[ne];if(ie===void 0)ie=new si,ie.layers.enable(ne),ie.viewport=new Ke,C[ne]=ie;if(ie.matrix.fromArray(Zt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Zt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ne===0)B.matrix.copy(ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(bt===!0)B.cameras.push(ie)}let It=i.enabledFeatures;if(It&&It.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let ne=f.getDepthInformation(vt[0]);if(ne&&ne.isValid&&ne.texture)b.init(ne,i.renderState)}if(It&&It.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let ne=0;ne<vt.length;ne++){let Zt=vt[ne].camera;if(Zt){let Ue=g[Zt];if(!Ue)Ue=new cd,g[Zt]=Ue;let ie=f.getCameraImage(Zt);Ue.sourceTexture=ie}}}}for(let vt=0;vt<x.length;vt++){let bt=T[vt],It=x[vt];if(bt!==null&&It!==void 0)It.update(bt,Q,l||a)}if(tt)tt(k,Q);if(Q.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Q});p=null}let Lt=new gE;Lt.setAnimationLoop(ot),this.setAnimationLoop=function(k){tt=k},this.dispose=function(){}}}var eL=new De,UE=new Yt;UE.set(-1,0,0,0,1,0,0,0,1);function nL(t,e){function n(g,h){if(g.matrixAutoUpdate===!0)g.updateMatrix();h.value.copy(g.matrix)}function i(g,h){if(h.color.getRGB(g.fogColor.value,dv(t)),h.isFog)g.fogNear.value=h.near,g.fogFar.value=h.far;else if(h.isFogExp2)g.fogDensity.value=h.density}function s(g,h,m,_,x){if(h.isNodeMaterial)h.uniformsNeedUpdate=!1;else if(h.isMeshBasicMaterial)a(g,h);else if(h.isMeshLambertMaterial){if(a(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshToonMaterial)a(g,h),d(g,h);else if(h.isMeshPhongMaterial){if(a(g,h),f(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshStandardMaterial){if(a(g,h),u(g,h),h.isMeshPhysicalMaterial)p(g,h,x)}else if(h.isMeshMatcapMaterial)a(g,h),y(g,h);else if(h.isMeshDepthMaterial)a(g,h);else if(h.isMeshDistanceMaterial)a(g,h),b(g,h);else if(h.isMeshNormalMaterial)a(g,h);else if(h.isLineBasicMaterial){if(r(g,h),h.isLineDashedMaterial)o(g,h)}else if(h.isPointsMaterial)l(g,h,m,_);else if(h.isSpriteMaterial)c(g,h);else if(h.isShadowMaterial)g.color.value.copy(h.color),g.opacity.value=h.opacity;else if(h.isShaderMaterial)h.uniformsNeedUpdate=!1}function a(g,h){if(g.opacity.value=h.opacity,h.color)g.diffuse.value.copy(h.color);if(h.emissive)g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity);if(h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.bumpMap){if(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===On)g.bumpScale.value*=-1}if(h.normalMap){if(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===On)g.normalScale.value.negate()}if(h.displacementMap)g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias;if(h.emissiveMap)g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform);if(h.specularMap)g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest;let m=e.get(h),{envMap:_,envMapRotation:x}=m;if(_){if(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(eL.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(UE);g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio}if(h.lightMap)g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform);if(h.aoMap)g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform)}function r(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map)g.map.value=h.map,n(h.map,g.mapTransform)}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,_){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=_*0.5,h.map)g.map.value=h.map,n(h.map,g.uvTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function c(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,0.0001)}function d(g,h){if(h.gradientMap)g.gradientMap.value=h.gradientMap}function u(g,h){if(g.metalness.value=h.metalness,h.metalnessMap)g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=h.roughness,h.roughnessMap)g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform);if(h.envMap)g.envMapIntensity.value=h.envMapIntensity}function p(g,h,m){if(g.ior.value=h.ior,h.diffuseRoughness>0){if(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap)g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(h.sheen>0){if(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap)g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform);if(h.sheenRoughnessMap)g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(h.clearcoat>0){if(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap)g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform);if(h.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(h.clearcoatNormalMap){if(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===On)g.clearcoatNormalScale.value.negate()}}if(h.dispersion>0)g.dispersion.value=h.dispersion;if(h.retroreflectivity>0)g.retroreflectivity.value=h.retroreflectivity;if(h.iridescence>0){if(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap)g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform);if(h.iridescenceThicknessMap)g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(h.transmission>0){if(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap)g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=h.thickness,h.thicknessMap)g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)}if(h.anisotropy>0){if(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap)g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap)g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform);if(h.specularIntensityMap)g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform)}function y(g,h){if(h.matcap)g.matcap.value=h.matcap}function b(g,h){let m=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iL(t,e,n,i){let s={},a={};function r(m,_){let x=_.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,_){let x=s[m.id];if(x===void 0)y(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g);let T=_.program;i.updateUBOMapping(m,T);let A=e.render.frame;if(a[m.id]!==A)c(m),a[m.id]=A}function l(m){let _=t.createBuffer(),{__size:x,usage:T}=m;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,x,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],{uniforms:x,__cache:T}=m;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,v=x.length;A<v;A++){let M=x[A];if(Array.isArray(M))for(let R=0,U=M.length;R<U;R++)f(M[R],A,R,T);else f(M,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,_,x,T){if(u(m,_,x,T)===!0){let{__offset:A,value:v}=m;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let U=v[R],C=b(U,!0);d(U,m.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function d(m,_,x){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(m.isMatrix3)_[x]=m.elements[0],_[x+1]=m.elements[1],_[x+2]=m.elements[2],_[x+3]=0,_[x+4]=m.elements[3],_[x+5]=m.elements[4],_[x+6]=m.elements[5],_[x+7]=0,_[x+8]=m.elements[6],_[x+9]=m.elements[7],_[x+10]=m.elements[8],_[x+11]=0;else if(ArrayBuffer.isView(m))_.set(m.subarray(0,_.length-x),x);else m.toArray(_,x)}function u(m,_,x,T){let A=m.value,v=_+"_"+x;if(Array.isArray(A)){if(T[v]===void 0)T[v]=[];let M=T[v],R=!1;for(let U=0;U<A.length;U++)if(p(A[U],M,U)===!0)R=!0;return R}return p(A,T,v)}function p(m,_,x){if(_[x]===void 0){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(ArrayBuffer.isView(m))_[x]=m.slice();else _[x]=m.clone();return!0}else{let T=_[x];if(typeof m==="number"||typeof m==="boolean"){if(T!==m)return _[x]=m,!0}else if(ArrayBuffer.isView(m))return!0;else if(T.equals(m)===!1)return T.copy(m),!0}return!1}function y(m){let _=m.uniforms,x=0,T=16;for(let v=0,M=_.length;v<M;v++){let R=Array.isArray(_[v])?_[v]:[_[v]];for(let U=0,C=R.length;U<C;U++){let B=R[U],J=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(_[v])||Array.isArray(B.value),q=x;for(let z=0,ft=J.length;z<ft;z++){let X=J[z],tt=b(X,N),ot=x%T,Lt=ot%tt.boundary,k=ot+Lt;if(x+=Lt,k!==0&&T-k<tt.storage)x+=T-k;if(z===0)q=x;x+=tt.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((x-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let A=x%T;if(A>0)x+=T-A;return m.__size=x,m.__cache={},this}function b(m,_){let x={boundary:0,storage:0};if(typeof m==="number"||typeof m==="boolean")x.boundary=4,x.storage=4;else if(m.isVector2)x.boundary=8,x.storage=8;else if(m.isVector3||m.isColor)x.boundary=16,x.storage=12;else if(m.isVector4)x.boundary=16,x.storage=16;else if(m.isMatrix3)x.boundary=16,x.storage=48;else if(m.isMatrix4)x.boundary=16,x.storage=64;else if(m.isTexture)Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(m))x.boundary=16,x.storage=m.byteLength;else Ft("WebGLRenderer: Unsupported uniform value type.",m);if(_===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function g(m){let _=m.target;_.removeEventListener("dispose",g),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function h(){for(let m in s)t.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var sL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rs=null;function aL(){if(Rs===null)Rs=new nd(sL,16,16,Gr,Ts),Rs.name="DFG_LUT",Rs.minFilter=qi,Rs.magFilter=qi,Rs.wrapS=Wf,Rs.wrapT=Wf,Rs.generateMipmaps=!1,Rs.needsUpdate=!0;return Rs}class Ov{constructor(t={}){let{canvas:e=P1(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ls}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=u,b=new Set([S0,x0,_0]),g=new Set([ls,ja,iu,Hr,v0,y0]),h=new Uint32Array(4),m=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},x=null,T=null,A=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,C=null,B=null,J=null,N=null;this._outputColorSpace=N1;let q=0,K=0,z=null,ft=-1,X=null,tt=new Ke,ot=new Ke,Lt=null,k=new Qt(0),Q=0,{width:vt,height:bt}=e,It=1,Et=null,Jt=null,ne=new Ke(0,0,vt,bt),Zt=new Ke(0,0,vt,bt),Ue=!1,ie=new Br,qe=new sd,Ze=!1,xn=!1,Yn=new De,Qe=new H,Sn=new Ke,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function ai(){return z===null?It:1}let O=n;function pi(E,L){return e.getContext(E,L)}let Me,fn,_t,Ee,Ot,Vt,$e,w,S,I,st,j,ct,ut,W,Y,at,D,Z,V,rt,lt,mt;try{let E={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${zM}`);if(e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),O===null){if(O=pi("webgl2",E),O===null)if(pi("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(E){throw e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Xt("WebGLRenderer: "+E.message),E}function Ut(){if(Me=new gN(O),Me.init(),rt=new jD(O,Me),fn=new aN(O,Me,t,rt),_t=new JD(O,Me),fn.reversedDepthBuffer&&d)_t.buffers.depth.setReversed(!0);B=O.createFramebuffer(),J=O.createFramebuffer(),N=O.createFramebuffer(),Ee=new _N(O),Ot=new PD,Vt=new KD(O,Me,_t,Ot,fn,rt,Ee),$e=new mN(R),w=new SC(O),lt=new iN(O,w),S=new vN(O,w,Ee,lt),I=new SN(O,S,w,lt,Ee),D=new xN(O,fn,Vt),W=new rN(Ot),st=new ID(R,$e,Me,fn,lt,W),j=new nL(R,Ot),ct=new BD,ut=new WD(Me),at=new nN(R,$e,_t,I,p,o),Y=new QD(R,I,fn),mt=new iL(O,Ee,fn,_t),Z=new sN(O,Me,Ee),V=new yN(O,Me,Ee),Ee.programs=st.programs,R.capabilities=fn,R.extensions=Me,R.properties=Ot,R.renderLists=ct,R.shadowMap=Y,R.state=_t,R.info=Ee}if(y!==ls)M=new MN(y,e.width,e.height,r,i,s);let dt=new LE(R,O);this.xr=dt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Me.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=Me.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(E){if(E===void 0)return;It=E,this.setSize(vt,bt,!1)},this.getSize=function(E){return E.set(vt,bt)},this.setSize=function(E,L,G=!0){if(dt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}if(vt=E,bt=L,e.width=Math.floor(E*It),e.height=Math.floor(L*It),G===!0)e.style.width=E+"px",e.style.height=L+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(vt*It,bt*It).floor()},this.setDrawingBufferSize=function(E,L,G){vt=E,bt=L,It=G,e.width=Math.floor(E*G),e.height=Math.floor(L*G),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(y===ls){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,L,G,P){if(E.isVector4)ne.set(E.x,E.y,E.z,E.w);else ne.set(E,L,G,P);_t.viewport(tt.copy(ne).multiplyScalar(ai()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,L,G,P){if(E.isVector4)Zt.set(E.x,E.y,E.z,E.w);else Zt.set(E,L,G,P);_t.scissor(ot.copy(Zt).multiplyScalar(ai()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){_t.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){Et=E},this.setTransparentSort=function(E){Jt=E},this.getClearColor=function(E){return E.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,G=!0){let P=0;if(E){let F=!1;if(z!==null){let ht=z.texture.format;F=b.has(ht)}if(F){let ht=z.texture.type,Tt=g.has(ht),gt=at.getClearColor(),St=at.getClearAlpha(),{r:Dt,g:zt,b:jt}=gt;if(Tt)h[0]=Dt,h[1]=zt,h[2]=jt,h[3]=St,O.clearBufferuiv(O.COLOR,0,h);else m[0]=Dt,m[1]=zt,m[2]=jt,m[3]=St,O.clearBufferiv(O.COLOR,0,m)}else P|=O.COLOR_BUFFER_BIT}if(L)P|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(G)P|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(P!==0)O.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),at.dispose(),ct.dispose(),ut.dispose(),Vt.dispose(),Ot.dispose(),$e.dispose(),I.dispose(),S.dispose(),lt.dispose(),mt.dispose(),st.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",yu),dt.removeEventListener("sessionend",_u),Ds.stop()};function pt(E){E.preventDefault(),rv("WebGLRenderer: Context Lost."),U=!0}function Nt(){rv("WebGLRenderer: Context Restored."),U=!1;let E=Ee.autoReset,L=Y.enabled,G=Y.autoUpdate,P=Y.needsUpdate,F=Y.type;Ut(),Ee.autoReset=E,Y.enabled=L,Y.autoUpdate=G,Y.needsUpdate=P,Y.type=F}function Bt(E){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xt(E){let L=E.target;L.removeEventListener("dispose",xt),ye(L)}function ye(E){tn(E),Ot.remove(E)}function tn(E){let L=Ot.get(E).programs;if(L!==void 0){if(L.forEach(function(G){st.releaseProgram(G)}),E.isShaderMaterial)st.releaseShaderCache(E)}}this.renderBufferDirect=function(E,L,G,P,F,ht){if(L===null)L=Pn;let Tt=F.isMesh&&F.matrixWorld.determinantAffine()<0,gt=Ls(E,L,G,P,F);_t.setMaterial(P,Tt);let St=G.index,Dt=1;if(P.wireframe===!0){if(St=S.getWireframeAttribute(G),St===void 0)return;Dt=2}let zt=G.drawRange,jt=G.attributes.position,wt=zt.start*Dt,ae=(zt.start+zt.count)*Dt;if(ht!==null)wt=Math.max(wt,ht.start*Dt),ae=Math.min(ae,(ht.start+ht.count)*Dt);if(St!==null)wt=Math.max(wt,0),ae=Math.min(ae,St.count);else if(jt!==void 0&&jt!==null)wt=Math.max(wt,0),ae=Math.min(ae,jt.count);let Je=ae-wt;if(Je<0||Je===1/0)return;lt.setup(F,P,gt,G,St);let Te,we=Z;if(St!==null)Te=w.get(St),we=V,we.setIndex(Te);if(F.isMesh)if(P.wireframe===!0)_t.setLineWidth(P.wireframeLinewidth*ai()),we.setMode(O.LINES);else we.setMode(O.TRIANGLES);else if(F.isLine){let bn=P.linewidth;if(bn===void 0)bn=1;if(_t.setLineWidth(bn*ai()),F.isLineSegments)we.setMode(O.LINES);else if(F.isLineLoop)we.setMode(O.LINE_LOOP);else we.setMode(O.LINE_STRIP)}else if(F.isPoints)we.setMode(O.POINTS);else if(F.isSprite)we.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(!Me.get("WEBGL_multi_draw")){let{_multiDrawStarts:bn,_multiDrawCounts:Ct,_multiDrawCount:Mn}=F,me=St?w.get(St).bytesPerElement:1,Ki=Ot.get(P).currentProgram.getUniforms();for(let Ge=0;Ge<Mn;Ge++)Ki.setValue(O,"_gl_DrawID",Ge),we.render(bn[Ge]/me,Ct[Ge])}else we.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)we.renderInstances(wt,Je,F.count);else if(G.isInstancedBufferGeometry){let bn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ct=Math.min(G.instanceCount,bn);we.renderInstances(wt,Je,Ct)}else we.render(wt,Je)};function Zn(E,L,G,P){if(C!==null&&E.isNodeMaterial)C.setObject(P,E);if(Ze===!0)W.setState(E,G,!1);if(E.transparent===!0&&E.side===Ms&&E.forceSinglePass===!1)E.side=On,E.needsUpdate=!0,en(E,L,P),E.side=ml,E.needsUpdate=!0,en(E,L,P),E.side=Ms;else en(E,L,P)}this.compile=function(E,L,G=null){if(G===null)G=E;if(C!==null)C.renderStart(E,L,G);if(T=ut.get(G),T.init(L),v.push(T),G.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}}),E!==G)E.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(xn=this.localClippingEnabled,Ze=W.init(this.clippingPlanes,xn),Ze===!0)W.setGlobalState(this.clippingPlanes,L);if(C!==null)Y.render(T.state.shadowsArray,G,L);let P=new Set;if(E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ht=F.material;if(ht)if(Array.isArray(ht))for(let Tt=0;Tt<ht.length;Tt++){let gt=ht[Tt];Zn(gt,G,L,F),P.add(gt)}else Zn(ht,G,L,F),P.add(ht)}),T=v.pop(),C!==null)C.renderEnd();return P},this.compileAsync=function(E,L,G=null){let P=this.compile(E,L,G);return new Promise((F)=>{function ht(){if(P.forEach(function(Tt){let St=Ot.get(Tt).currentProgram;if(St===void 0||St.isReady())P.delete(Tt)}),P.size===0){F(E);return}setTimeout(ht,10)}if(Me.get("KHR_parallel_shader_compile")!==null)ht();else setTimeout(ht,10)})};let Jr=null;function Ed(E){if(Jr)Jr(E)}function yu(){Ds.stop()}function _u(){Ds.start()}let Ds=new gE;if(Ds.setAnimationLoop(Ed),typeof self<"u")Ds.setContext(self);this.setAnimationLoop=function(E){Jr=E,dt.setAnimationLoop(E),E===null?Ds.stop():Ds.start()},dt.addEventListener("sessionstart",yu),dt.addEventListener("sessionend",_u),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(C!==null)C.renderStart(E,L);let G=dt.enabled===!0&&dt.isPresenting===!0,P=M!==null&&(z===null||G)&&M.begin(R,z);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(dt.enabled===!0&&dt.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(dt.cameraAutoUpdate===!0)dt.updateCamera(L);L=dt.getCamera()}if(E.isScene===!0)E.onBeforeRender(R,E,L,z);if(T=ut.get(E,v.length),T.init(L),T.state.textureUnits=Vt.getTextureUnits(),v.push(T),Yn.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)qe.setFromArrayCamera(L);else ie.setFromProjectionMatrix(Yn,av,L.reversedDepth);if(xn=this.localClippingEnabled,Ze=W.init(this.clippingPlanes,xn),x=ct.get(E,A.length),x.init(),A.push(x),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();if(Tt!==null)Al(Tt,L,-1/0,R.sortObjects)}if(Al(E,L,0,R.sortObjects),x.finish(),C!==null)C.updateLights(T.state.lightsArray);if(R.sortObjects===!0)x.sort(Et,Jt);if(An=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,An)at.addToRenderList(x,E);if(this.info.autoReset===!0)this.info.reset();if(Ze===!0)W.beginShadows();let F=T.state.shadowsArray;if(Y.render(F,E,L),Ze===!0)W.endShadows();if((P&&M.hasRenderPass())===!1){let Tt=x.opaque,gt=x.transmissive;if(T.setupLights(),L.isArrayCamera){let St=L.cameras;if(gt.length>0)for(let Dt=0,zt=St.length;Dt<zt;Dt++){let jt=St[Dt];Rt(Tt,gt,E,jt)}if(An)at.render(E);for(let Dt=0,zt=St.length;Dt<zt;Dt++){let jt=St[Dt];pa(x,E,jt,jt.viewport)}}else{if(gt.length>0)Rt(Tt,gt,E,L);if(An)at.render(E);pa(x,E,L)}}if(z!==null&&K===0)Vt.updateMultisampleRenderTarget(z),Vt.updateRenderTargetMipmap(z);if(P)M.end(R);if(E.isScene===!0)E.onAfterRender(R,E,L);if(lt.resetDefaultState(),ft=-1,X=null,v.pop(),v.length>0){if(T=v[v.length-1],Vt.setTextureUnits(T.state.textureUnits),Ze===!0)W.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)x=A[A.length-1];else x=null;if(C!==null)C.renderEnd()};function Al(E,L,G,P){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(L)}else if(E.isLight){if(T.pushLight(E),E.castShadow)T.pushShadow(E)}else if(E.isSprite){let Tt=L.isArrayCamera?qe:ie;if(!E.frustumCulled||E.intersectsFrustum(Tt)){if(P)Sn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Yn);let gt=I.update(E),St=E.material;if(St.visible)x.push(E,gt,St,G,Sn.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let Tt=L.isArrayCamera?qe:ie;if(!E.frustumCulled||E.intersectsFrustum(Tt)){let gt=I.update(E),St=E.material;if(P){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();Sn.copy(E.boundingSphere.center)}else{if(gt.boundingSphere===null)gt.computeBoundingSphere();Sn.copy(gt.boundingSphere.center)}Sn.applyMatrix4(E.matrixWorld).applyMatrix4(Yn)}if(Array.isArray(St)){let Dt=gt.groups;for(let zt=0,jt=Dt.length;zt<jt;zt++){let wt=Dt[zt],ae=St[wt.materialIndex];if(ae&&ae.visible)x.push(E,gt,ae,G,Sn.z,wt,L)}}else if(St.visible)x.push(E,gt,St,G,Sn.z,null,L)}}}let ht=E.children;for(let Tt=0,gt=ht.length;Tt<gt;Tt++)Al(ht[Tt],L,G,P)}function pa(E,L,G,P){let{opaque:F,transmissive:ht,transparent:Tt}=E;if(T.setupLightsView(G),Ze===!0)W.setGlobalState(R.clippingPlanes,G);if(P)_t.viewport(tt.copy(P));if(F.length>0)Rn(F,L,G);if(ht.length>0)Rn(ht,L,G);if(Tt.length>0)Rn(Tt,L,G);_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Rt(E,L,G,P){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[P.id]===void 0){let wt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[P.id]=new Yi(1,1,{generateMipmaps:!0,type:wt?Ts:ls,minFilter:Ka,samples:Math.max(4,fn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let ht=T.state.transmissionRenderTarget[P.id],Tt=P.viewport||tt;ht.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),St=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();if(R.setRenderTarget(ht),R.getClearColor(k),Q=R.getClearAlpha(),Q<1)R.setClearColor(16777215,0.5);if(R.clear(),An)at.render(G);let zt=R.toneMapping;R.toneMapping=Es;let jt=P.viewport;if(P.viewport!==void 0)P.viewport=void 0;if(T.setupLightsView(P),Ze===!0)W.setGlobalState(R.clippingPlanes,P);if(Rn(E,G,P),Vt.updateMultisampleRenderTarget(ht),Vt.updateRenderTargetMipmap(ht),Me.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ae=0,Je=L.length;ae<Je;ae++){let Te=L[ae],{object:we,geometry:bn,material:Ct,group:Mn}=Te;if(Ct.side===Ms&&we.layers.test(P.layers)){let me=Ct.side;Ct.side=On,Ct.needsUpdate=!0,ti(we,G,P,bn,Ct,Mn),Ct.side=me,Ct.needsUpdate=!0,wt=!0}}if(wt===!0)Vt.updateMultisampleRenderTarget(ht),Vt.updateRenderTargetMipmap(ht)}if(R.setRenderTarget(gt,St,Dt),R.setClearColor(k,Q),jt!==void 0)P.viewport=jt;R.toneMapping=zt}function Rn(E,L,G){let P=L.isScene===!0?L.overrideMaterial:null;for(let F=0,ht=E.length;F<ht;F++){let Tt=E[F],{object:gt,geometry:St,group:Dt}=Tt,zt=Tt.material;if(zt.allowOverride===!0&&P!==null)zt=P;if(gt.layers.test(G.layers))ti(gt,L,G,St,zt,Dt)}}function ti(E,L,G,P,F,ht){if(C!==null&&F.isNodeMaterial)C.setObject(E,F);if(E.onBeforeRender(R,L,G,P,F,ht),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(R,L,G,P,E,ht),F.transparent===!0&&F.side===Ms&&F.forceSinglePass===!1)F.side=On,F.needsUpdate=!0,R.renderBufferDirect(G,L,P,F,E,ht),F.side=ml,F.needsUpdate=!0,R.renderBufferDirect(G,L,P,F,E,ht),F.side=Ms;else R.renderBufferDirect(G,L,P,F,E,ht);E.onAfterRender(R,L,G,P,F,ht)}function ma(E){let L=0;for(let G of E)if(G.texture!==null)L++;return L}function en(E,L,G){if(L.isScene!==!0)L=Pn;let P=Ot.get(E),F=T.state.lights,ht=T.state.shadowsArray,Tt=F.state.version,gt=st.getParameters(E,F.state,ht,L,G,T.state.lightProbeGridArray),St=st.getProgramCacheKey(gt),Dt=P.programs;P.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,P.fog=L.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(P.envMap=$e.get(E.envMap||P.environment,zt),P.envMapRotation=P.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Dt===void 0)E.addEventListener("dispose",xt),Dt=new Map,P.programs=Dt,P.programVariants=new Map;let jt=Dt.get(St);if(jt!==void 0){if(P.currentProgram===jt&&P.lightsStateVersion===Tt)return Ji(E,gt),jt}else{if(gt.uniforms=st.getUniforms(E),C!==null&&E.isNodeMaterial)C.build(E,G,gt);E.onBeforeCompile(gt,R),jt=st.acquireProgram(gt,St),Dt.set(St,jt),P.uniforms=gt.uniforms}let wt=P.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)wt.clippingPlanes=W.uniform;if(Ji(E,gt),P.needsLights=Cl(E),P.lightsStateVersion=Tt,P.needsLights)wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.sunLights.value=F.state.sun,wt.sunLightShadows.value=F.state.sunShadow,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.sunShadowMatrix.value=F.state.sunShadowMatrix,wt.sunShadowCascade.value=F.state.sunShadowCascade,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix;return P.numLightProbeGrids=ma(T.state.lightProbeGridArray),P.currentProgram=jt,P.uniformsList=null,jt}function Kr(E,L,G,P,F){let ht=Ot.get(E),Tt=ht.currentProgram.id+","+P+","+F,gt=ht.programVariants.get(Tt);if(gt===void 0)gt=en(E,L,G),ht.programVariants.set(Tt,gt);else ht.currentProgram=gt,ht.uniformsList=null,ht.outputColorSpace=P,ht.toneMapping=F;return gt}function us(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=mu.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function Ji(E,L){let G=Ot.get(E);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Ls(E,L,G,P,F){if(L.isScene!==!0)L=Pn;Vt.resetTextureUnits();let ht=L.fog,Tt=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?L.environment:null,gt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:de.workingColorSpace,St=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Dt=$e.get(P.envMap||Tt,St),zt=P.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,jt=!!G.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),wt=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,Je=!!G.morphAttributes.color,Te=Es;if(P.toneMapped){if(z===null||z.isXRRenderTarget===!0)Te=R.toneMapping}let we=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bn=we!==void 0?we.length:0,Ct=Ot.get(P),Mn=T.state.lights;if(Ze===!0){if(xn===!0||E!==X){let Pe=E===X&&P.id===ft;W.setState(P,E,Pe)}}let me=!1,Ki=!1;if(P.version===Ct.__version){if(Ct.needsLights&&Ct.lightsStateVersion!==Mn.state.version)me=!0;else if(F.isBatchedMesh&&Ct.batching===!1)me=!0;else if(!F.isBatchedMesh&&Ct.batching===!0)me=!0;else if(F.isBatchedMesh&&Ct.batchingColor===!0&&F._colorsTexture===null)me=!0;else if(F.isBatchedMesh&&Ct.batchingColor===!1&&F._colorsTexture!==null)me=!0;else if(F.isInstancedMesh&&Ct.instancing===!1)me=!0;else if(!F.isInstancedMesh&&Ct.instancing===!0)me=!0;else if(F.isSkinnedMesh&&Ct.skinning===!1)me=!0;else if(!F.isSkinnedMesh&&Ct.skinning===!0)me=!0;else if(F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null)me=!0;else if(F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null)me=!0;else if(F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null)me=!0;else if(F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null)me=!0;else if(Ct.envMap!==Dt)me=!0;else if(P.fog===!0&&Ct.fog!==ht)me=!0;else if(Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==W.numPlanes||Ct.numIntersection!==W.numIntersection))me=!0;else if(Ct.vertexAlphas!==zt)me=!0;else if(Ct.vertexTangents!==jt)me=!0;else if(Ct.morphTargets!==wt)me=!0;else if(Ct.morphNormals!==ae)me=!0;else if(Ct.morphColors!==Je)me=!0;else if(Ct.morphTargetsCount!==bn)me=!0;else if(Ct.numLightProbeGrids!==ma(T.state.lightProbeGridArray))me=!0;else if(Ct.outputColorSpace!==gt||Ct.toneMapping!==Te)Ki=!0}else me=!0,Ct.__version=P.version;let Ge=Ct.currentProgram;if(me===!0||Ki===!0){if(Ge=Ki===!0?Kr(P,L,F,gt,Te):en(P,L,F),C&&P.isNodeMaterial)C.onUpdateProgram(P,Ge,Ct)}let nr=!1,ji=!1,Ri=!1,he=Ge.getUniforms(),dn=Ct.uniforms;if(_t.useProgram(Ge.program))nr=!0,ji=!0,Ri=!0;if(P.id!==ft)ft=P.id,ji=!0;if(nr||X!==E){if(_t.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();he.setValue(O,"projectionMatrix",E.projectionMatrix),he.setValue(O,"viewMatrix",E.matrixWorldInverse);let on=he.map.cameraPosition;if(on!==void 0)on.setValue(O,Qe.setFromMatrixPosition(E.matrixWorld));if(fn.logarithmicDepthBuffer)he.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)he.setValue(O,"isOrthographic",E.isOrthographicCamera===!0);if(X!==E)X=E,ji=!0,Ri=!0}if(Ct.needsLights){if(Mn.state.sunShadowMap.length>0)he.setValue(O,"sunShadowMap",Mn.state.sunShadowMap,Vt);if(Mn.state.directionalShadowMap.length>0)he.setValue(O,"directionalShadowMap",Mn.state.directionalShadowMap,Vt);if(Mn.state.spotShadowMap.length>0)he.setValue(O,"spotShadowMap",Mn.state.spotShadowMap,Vt);if(Mn.state.pointShadowMap.length>0)he.setValue(O,"pointShadowMap",Mn.state.pointShadowMap,Vt)}if(F.isSkinnedMesh){he.setOptional(O,F,"bindMatrix"),he.setOptional(O,F,"bindMatrixInverse");let Pe=F.skeleton;if(Pe){if(Pe.boneTexture===null)Pe.computeBoneTexture();he.setValue(O,"boneTexture",Pe.boneTexture,Vt)}}if(F.isBatchedMesh){if(he.setOptional(O,F,"batchingTexture"),he.setValue(O,"batchingTexture",F._matricesTexture,Vt),he.setOptional(O,F,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",F._indirectTexture,Vt),he.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null)he.setValue(O,"batchingColorTexture",F._colorsTexture,Vt)}let ri=G.morphAttributes;if(ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)D.update(F,G,Ge);if(ji||Ct.receiveShadow!==F.receiveShadow)Ct.receiveShadow=F.receiveShadow,he.setValue(O,"receiveShadow",F.receiveShadow);if((P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&L.environment!==null)dn.envMapIntensity.value=L.environmentIntensity;if(dn.dfgLUT!==void 0)dn.dfgLUT.value=aL();if(ji){if(he.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights)Rl(dn,Ri);if(ht&&P.fog===!0)j.refreshFogUniforms(dn,ht);if(j.refreshMaterialUniforms(dn,P,It,bt,T.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Pe=_,on=0;for(let Ci of T.state.lightProbeGridArray){if(Ci.texture===null)continue;Pe.textures[on]=Ci.texture,Pe.min[on]=Ci.boundingBox.min,Pe.max[on]=Ci.boundingBox.max,Pe.resolution[on]=Ci.resolution,on++}for(let Ci in Pe)Pe[Ci].length=on;dn.probesSH.value=Pe.textures,dn.probesMin.value=Pe.min,dn.probesMax.value=Pe.max,dn.probesResolution.value=Pe.resolution}mu.upload(O,us(Ct),dn,Vt)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0)mu.upload(O,us(Ct),dn,Vt),P.uniformsNeedUpdate=!1;if(P.isSpriteMaterial)he.setValue(O,"center",F.center);if(he.setValue(O,"modelViewMatrix",F.modelViewMatrix),he.setValue(O,"normalMatrix",F.normalMatrix),he.setValue(O,"modelMatrix",F.matrixWorld),P.uniformsGroups!==void 0){let Pe=P.uniformsGroups;for(let on=0,Ci=Pe.length;on<Ci;on++){let yt=Pe[on];mt.update(yt,Ge),mt.bind(yt,Ge)}}return Ge}function Rl(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function Cl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,L,G){let P=Ot.get(E);if(P.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1)P.__useRenderToTexture=!1;Ot.get(E.texture).__webglTexture=L,Ot.get(E.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:G,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let G=Ot.get(E);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,G=0){z=E,q=L,K=G;let P=null,F=!1,ht=!1;if(E){let gt=Ot.get(E);if(gt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),tt.copy(E.viewport),ot.copy(E.scissor),Lt=E.scissorTest,_t.viewport(tt),_t.scissor(ot),_t.setScissorTest(Lt),ft=-1;return}else if(gt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(gt.__hasExternalTextures)Vt.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(gt.__boundDepthTexture!==zt){if(zt!==null&&Ot.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let St=E.texture;if(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)ht=!0;let Dt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Dt[L]))P=Dt[L][G];else P=Dt[L];F=!0}else if(E.samples>0&&Vt.useMultisampledRTT(E)===!1)P=Ot.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Dt))P=Dt[G];else P=Dt;tt.copy(E.viewport),ot.copy(E.scissor),Lt=E.scissorTest}else tt.copy(ne).multiplyScalar(It).floor(),ot.copy(Zt).multiplyScalar(It).floor(),Lt=Ue;if(G!==0)P=B;if(_t.bindFramebuffer(O.FRAMEBUFFER,P))_t.drawBuffers(E,P);if(_t.viewport(tt),_t.scissor(ot),_t.setScissorTest(Lt),F){let gt=Ot.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,gt.__webglTexture,G)}else if(ht){let gt=L;for(let St=0;St<E.textures.length;St++){let Dt=Ot.get(E.textures[St]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+St,Dt.__webglTexture,G,gt)}}else if(E!==null&&G!==0){let gt=Ot.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,G)}ft=-1};function ga(E){let L=Ot.get(E);if(L.__readFormat!==E.format||L.__readType!==E.type)L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=fn.textureFormatReadable(E.format),L.__typeReadable=fn.textureTypeReadable(E.type);return L}if(this.readRenderTargetPixels=function(E,L,G,P,F,ht,Tt,gt=0){if(!(E&&E.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0){if(St=St[Tt],Array.isArray(St))St=St[0]}if(St){_t.bindFramebuffer(O.FRAMEBUFFER,St);try{let Dt=E.textures[gt],{format:zt,type:jt}=Dt;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+gt);let wt=ga(Dt);if(wt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=E.width-P&&(G>=0&&G<=E.height-F))O.readPixels(L,G,P,F,rt.convert(zt),rt.convert(jt),ht)}finally{let Dt=z!==null?Ot.get(z).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,L,G,P,F,ht,Tt,gt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0){if(St=St[Tt],Array.isArray(St))St=St[0]}if(St)if(L>=0&&L<=E.width-P&&(G>=0&&G<=E.height-F)){_t.bindFramebuffer(O.FRAMEBUFFER,St);let Dt=E.textures[gt],{format:zt,type:jt}=Dt;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+gt);let wt=ga(Dt);if(wt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,ht.byteLength,O.STREAM_READ),O.readPixels(L,G,P,F,rt.convert(zt),rt.convert(jt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Je=z!==null?Ot.get(z).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,Je);let Te=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await B1(O,Te,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ht),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ae),O.deleteSync(Te),ht}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,G=0){let P=Math.pow(2,-G),F=Math.floor(E.image.width*P),ht=Math.floor(E.image.height*P),Tt=L!==null?L.x:0,gt=L!==null?L.y:0;Vt.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,Tt,gt,F,ht),_t.unbindTexture()},this.copyTextureToTexture=function(E,L,G=null,P=null,F=0,ht=0){let Tt,gt,St,Dt,zt,jt,wt,ae,Je,Te=E.isCompressedTexture?E.mipmaps[ht]:E.image;if(G!==null)Tt=G.max.x-G.min.x,gt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,Dt=G.min.x,zt=G.min.y,jt=G.isBox3?G.min.z:0;else{let he=Math.pow(2,-F);if(Tt=Math.floor(Te.width*he),gt=Math.floor(Te.height*he),E.isDataArrayTexture)St=Te.depth;else if(E.isData3DTexture)St=Math.floor(Te.depth*he);else St=1;Dt=0,zt=0,jt=0}if(P!==null)wt=P.x,ae=P.y,Je=P.z;else wt=0,ae=0,Je=0;let we=rt.convert(L.format),bn=rt.convert(L.type),Ct;if(L.isData3DTexture)Vt.setTexture3D(L,0),Ct=O.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)Vt.setTexture2DArray(L,0),Ct=O.TEXTURE_2D_ARRAY;else Vt.setTexture2D(L,0),Ct=O.TEXTURE_2D;_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,L.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,L.unpackAlignment);let Mn=_t.getParameter(O.UNPACK_ROW_LENGTH),me=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),Ki=_t.getParameter(O.UNPACK_SKIP_PIXELS),Ge=_t.getParameter(O.UNPACK_SKIP_ROWS),nr=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,zt),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let ji=E.isDataArrayTexture||E.isData3DTexture,Ri=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let he=Ot.get(E),dn=Ot.get(L),ri=Ot.get(he.__renderTarget),Pe=Ot.get(dn.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,ri.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let on=0;on<St;on++){if(ji)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,F,jt+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,ht,Je+on);O.blitFramebuffer(Dt,zt,Dt+Tt,zt+gt,wt,ae,wt+Tt,ae+gt,O.DEPTH_BUFFER_BIT,O.NEAREST)}_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||Ot.has(E)){let he=Ot.get(E),dn=Ot.get(L);_t.bindFramebuffer(O.READ_FRAMEBUFFER,J),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let ri=0;ri<St;ri++){if(ji)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.__webglTexture,F,jt+ri);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,F);if(Ri)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,ht,Je+ri);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,ht);if(F!==0)O.blitFramebuffer(Dt,zt,Dt+Tt,zt+gt,wt,ae,wt+Tt,ae+gt,O.COLOR_BUFFER_BIT,O.NEAREST);else if(Ri)O.copyTexSubImage3D(Ct,ht,wt,ae,Je+ri,Dt,zt,Tt,gt);else O.copyTexSubImage2D(Ct,ht,wt,ae,Dt,zt,Tt,gt)}_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Ri)if(E.isDataTexture||E.isData3DTexture)O.texSubImage3D(Ct,ht,wt,ae,Je,Tt,gt,St,we,bn,Te.data);else if(L.isCompressedArrayTexture)O.compressedTexSubImage3D(Ct,ht,wt,ae,Je,Tt,gt,St,we,Te.data);else O.texSubImage3D(Ct,ht,wt,ae,Je,Tt,gt,St,we,bn,Te);else if(E.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,ht,wt,ae,Tt,gt,we,bn,Te.data);else if(E.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,ht,wt,ae,Te.width,Te.height,we,Te.data);else O.texSubImage2D(O.TEXTURE_2D,ht,wt,ae,Tt,gt,we,bn,Te);if(_t.pixelStorei(O.UNPACK_ROW_LENGTH,Mn),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Ki),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,nr),ht===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)O.generateMipmap(Ct);_t.unbindTexture()},this.initRenderTarget=function(E){if(Ot.get(E).__webglFramebuffer===void 0)Vt.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)Vt.setTextureCube(E,0);else if(E.isData3DTexture)Vt.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)Vt.setTexture2DArray(E,0);else Vt.setTexture2D(E,0);_t.unbindTexture()},this.resetState=function(){q=0,K=0,z=null,_t.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return av}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class Iv extends xl{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Xn;t.deleteAttribute("uv");let e=new As({side:On}),n=new As,i=new Ml(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Kt(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new id(t,n,6),r=new hn;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-0.754,-0.758),r.rotation.set(0,0.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,0.857,7.803),r.rotation.set(0,0.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,0.018,6.124),r.rotation.set(0,0.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-0.756,-2.621),r.rotation.set(0,-0.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-0.369,-5.547),r.rotation.set(0,0.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);let o=new Kt(t,wl(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let l=new Kt(t,wl(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Kt(t,wl(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let f=new Kt(t,wl(43));f.position.set(-0.462,8.89,14.52),f.scale.set(4.38,5.441,0.088),this.add(f);let d=new Kt(t,wl(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new Kt(t,wl(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function wl(t){return new ud({color:0,emissive:16777215,emissiveIntensity:t})}var Pv=Vy();function ue(t,e=0.65,n=0.05,i=0,s=0){return new As({color:t,roughness:e,metalness:n,emissive:i,emissiveIntensity:s})}function _n(t,e,n,i,s=0,a=0,r=0){let o=new Kt(new Xn(t,e,n),i);return o.position.set(s,a,r),o}function $n(t,e,n,i,s=0,a=0,r=0,o=14){let l=new Kt(new da(t,e,n,o),i);return l.position.set(s,a,r),l}function qn(t,e,n=0,i=0,s=0,a=20,r=16){let o=new Kt(new Wr(t,a,r),e);return o.position.set(n,i,s),o}function Qr(t,e,n,i=0,s=0,a=0,r=16){let o=new Kt(new Vr(t,e,r),n);return o.position.set(i,s,a),o}function rL(){let t=new un,e=ue(10117668,0.75,0),n=ue(7291669,0.8,0),i=ue(16722541,0.55,0);t.add(_n(3.4,0.35,3.1,e,0,0,0)),t.add(_n(3,0.28,2.7,i,0,0.3,0)),t.add(_n(3.4,3.6,0.35,e,0,1.95,-1.45)),t.add(_n(2.7,0.5,0.2,n,0,2.9,-1.28)),t.add(_n(2.7,0.5,0.2,n,0,1.9,-1.28));for(let s of[-1.45,1.45])for(let a of[-1.3,1.3])t.add($n(0.14,0.11,2.4,n,s,-1.35,a,10));return t.position.y=0.4,t}function oL(){let t=new un,e=ue(16054267,0.95,0),n=ue(13358822,0.95,0),i=ue(9418457,0.6,0),s=ue(1053468,0.4,0),a=qn(1.85,e,0,0,0);a.scale.set(1,1.2,0.92),t.add(a);let r=qn(1.25,n,0,-0.35,0.95);r.scale.set(1,1.15,0.55),t.add(r),t.add(qn(1.12,e,0,2.55,0));let o=qn(0.55,i,0,2.3,0.85);o.scale.set(1.15,0.75,0.8),t.add(o),t.add(qn(0.13,s,-0.38,2.78,0.98)),t.add(qn(0.13,s,0.38,2.78,0.98)),t.add(_n(0.34,0.1,0.1,s,0,2.18,1.32));for(let l of[-1,1]){let c=Qr(0.22,0.85,ue(14272931,0.7,0),l*0.82,3.55,0);c.rotation.z=-l*0.5,t.add(c);let f=$n(0.42,0.34,2.7,e,l*2.05,0.35,0.1);f.rotation.z=l*0.5,t.add(f),t.add(qn(0.48,i,l*2.75,-0.75,0.15));let d=$n(0.5,0.42,1.5,e,l*0.85,-2.35,0);t.add(d),t.add(_n(0.95,0.42,1.5,i,l*0.85,-3.05,0.3))}return t}function lL(){let t=new un,e=ue(1317422,0.35,0.55),n=ue(1976906,0.3,0.6),i=ue(16756768,0.3,0.9),s=ue(731955,0.4,0.2,58879,1.4);t.add(_n(4.6,0.55,4.6,e,0,0,0)),t.add(_n(3.7,0.22,3.7,n,0,0.38,0)),t.add(_n(2.2,0.1,0.7,s,0,0.52,0.6)),t.add(_n(1.4,0.1,0.45,s,0,0.52,-0.55)),t.add(qn(0.16,i,-1.85,0.52,-1.85,10,8));for(let a=0;a<6;a++){let r=-2+a*0.8;t.add(_n(0.34,0.3,0.9,i,r,-0.05,2.65)),t.add(_n(0.34,0.3,0.9,i,r,-0.05,-2.65)),t.add(_n(0.9,0.3,0.34,i,2.65,-0.05,r)),t.add(_n(0.9,0.3,0.34,i,-2.65,-0.05,r))}return t.rotation.x=0.5,t}function cL(){let t=new un,e=ue(16765471,0.5,0),n=ue(16103424,0.55,0),i=new Kt(new cs(2.3,0.62,14,28,Math.PI*0.95),e);i.rotation.z=Math.PI*0.78,t.add(i);let s=new Kt(new cs(2.3,0.4,12,24,Math.PI*0.9),n);s.rotation.z=Math.PI*0.8,s.position.z=0.35,s.scale.setScalar(0.92),t.add(s);let a=Qr(0.3,0.8,ue(5978650,0.8,0),2.55,1.15,0);a.rotation.z=-0.9,t.add(a);let r=$n(0.16,0.22,0.8,ue(8034862,0.8,0),-2.3,1.35,0,8);return r.rotation.z=0.7,t.add(r),t}function uL(){let t=new un,e=ue(15922681,0.35,0.25),n=ue(15086377,0.45,0.1),i=ue(731955,0.15,0.4,58879,1.2),s=$n(0.95,0.95,3.6,e,0,0,0,22);t.add(s),t.add(Qr(0.95,1.7,n,0,2.65,0,22));let a=qn(0.42,i,0,1.05,0.82,16,12);a.scale.set(1,1,0.45),t.add(a),t.add($n(0.97,0.97,0.5,n,0,-1.55,0,22));for(let o=0;o<3;o++){let l=o/3*Math.PI*2,c=_n(0.18,1.5,1,n,Math.sin(l)*1.15,-1.7,Math.cos(l)*1.15);c.rotation.y=l,t.add(c)}let r=Qr(0.55,1.5,ue(16742912,0.5,0,16734720,1.6),0,-2.9,0);return r.rotation.x=Math.PI,t.add(r),t.rotation.z=0.7,t.rotation.x=0.25,t}function hL(){let t=new un,e=ue(2071893,0.8,0),n=ue(1540678,0.8,0);t.add($n(0.85,0.95,4.6,e,0,0.4,0,16)),t.add(qn(0.85,e,0,2.7,0,16,12));for(let i of[-1,1]){let s=$n(0.36,0.36,1.9,n,i*1.65,1.15,0,12);t.add(s);let a=$n(0.36,0.36,1,n,i*1.2,0.35,0,12);a.rotation.z=Math.PI/2,t.add(a),t.add(qn(0.36,n,i*1.65,2.1,0,12,10))}return t.add(qn(0.3,ue(16740261,0.6,0),0,3.35,0,12,10)),t.add(_n(1.7,0.5,1.7,ue(11818285,0.85,0),0,-2.05,0)),t}function fL(){let t=new un,e=ue(3817810,0.5,0.4),n=ue(404019,0.2,0.2,58879,1.1);t.add(_n(4.4,3.3,2.4,e,0,0,0)),t.add(_n(3.1,2.3,0.15,n,-0.35,0.1,1.25));for(let i of[0.75,0.05]){let s=$n(0.2,0.2,0.25,ue(14147305,0.4,0.5),1.65,i,1.2,14);s.rotation.x=Math.PI/2,t.add(s)}for(let i of[-1,1]){let s=$n(0.045,0.045,3,ue(12174548,0.3,0.9),i*0.8,2.9,0,8);s.rotation.z=-i*0.55,t.add(s),t.add($n(0.09,0.09,1,e,i*1.5,-2.05,0,8))}return t}function dL(){let t=new un,e=ue(43205,0.3,0.1),n=ue(3809552,0.35,0),i=new Kt(new da(1.45,1.15,2.9,24,1,!0),e);t.add(i),t.add($n(1.15,1.15,0.2,e,0,-1.4,0,24));let s=$n(1.38,1.38,0.08,n,0,1.32,0,24);t.add(s);let a=new Kt(new cs(0.95,0.22,12,24,Math.PI),e);a.position.set(1.55,0,0),a.rotation.z=-Math.PI/2,t.add(a);let r=new Kt(new cs(0.4,0.07,8,20,Math.PI*1.3),ue(16777215,0.5,0,16777215,0.5));return r.position.set(-0.3,2.1,0),r.rotation.z=0.6,t.add(r),t}function pL(){let t=new un,e=ue(16764703,0.55,0),n=ue(16742912,0.55,0),i=ue(1053468,0.4,0),s=qn(1.6,e,0,0,0);s.scale.set(1.15,0.9,1.3),t.add(s),t.add(qn(0.95,e,0,1.45,0.95));let a=Qr(0.42,0.85,n,0,1.3,1.95);a.rotation.x=Math.PI/2,a.scale.set(1.35,1,0.55),t.add(a),t.add(qn(0.11,i,-0.36,1.72,1.68,10,8)),t.add(qn(0.11,i,0.36,1.72,1.68,10,8));let r=Qr(0.55,1.1,e,0,0.55,-1.85);r.rotation.x=-Math.PI/2.6,t.add(r);let o=qn(0.8,ue(16103424,0.6,0),-1.55,0.15,-0.1);o.scale.set(0.35,0.7,1.1),t.add(o);let l=o.clone();return l.position.x=1.55,t.add(l),t}function mL(){let t=new un,e=ue(16734751,0.6,0),n=ue(16119802,0.5,0);return t.add(_n(2.6,0.3,2.6,e,0,-1.85,0)),t.add(Qr(1.15,3.9,e,0,0.25,0,22)),t.add($n(0.62,0.78,0.7,n,0,0.35,0,22)),t.add($n(0.88,1,0.55,n,0,-0.95,0,22)),t}var Sd=[{label:"Giant Chair",radius:2.5,build:rL},{label:"Yeti",radius:2.7,build:oL},{label:"Mega Semiconductor",radius:2.9,build:lL},{label:"Giant Banana",radius:2.6,build:cL},{label:"Rocket",radius:2.4,build:uL},{label:"Saguaro Cactus",radius:2.4,build:hL},{label:"Retro TV",radius:2.8,build:fL},{label:"Coffee Mug",radius:2.3,build:dL},{label:"Rubber Duck",radius:2.5,build:pL},{label:"Traffic Cone",radius:2.2,build:mL}];var Le=6.3,je=11.3,gL=500,vu=-200,Ns=(t,e,n)=>Math.min(n,Math.max(e,t)),er=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),vL=(t)=>1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2),IE=()=>Math.random()+Math.random()-1,PE="minefield-flyer:best-score";function Md(){try{let t=window.localStorage.getItem(PE),e=t==null?0:Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Fv(t){let e=Math.max(Md(),Math.floor(t));try{if(e>0)window.localStorage.setItem(PE,String(e))}catch{}return e}class Bv{value;vel=0;constructor(t){this.value=t}snap(t){this.value=t,this.vel=0}update(t,e,n){let i=2/Math.max(e,0.0001),s=i*n,a=1/(1+s+0.48*s*s+0.235*s*s*s),r=this.value-t,o=(this.vel+i*r)*n;return this.vel=(this.vel-i*o)*a,this.value=t+(r+o)*a,this.value}}function bd({label:t,glyph:e,onPress:n,onRelease:i}){let s=ts(!1),a=()=>{if(s.current)return;s.current=!0,n()},r=()=>{if(!s.current)return;s.current=!1,i()};return At("button",{type:"button","aria-label":t,className:"flex h-14 items-center justify-center border border-[#00e5ff]/40 bg-[#0e1226]/70 text-lg text-[#00e5ff] [touch-action:none] active:bg-[#00e5ff]/30",onPointerDown:(o)=>{o.preventDefault();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}a()},onPointerUp:r,onPointerCancel:r,onLostPointerCapture:r,onTouchStart:a,onTouchEnd:r,onTouchCancel:r,onContextMenu:(o)=>o.preventDefault(),children:e})}function yL(){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");if(e){let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(0.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new od(t)}function FE(){let[t,e]=Bn("ready"),[n,i]=Bn({score:0,section:1,speed:0,distance:0,rotDir:1}),[s,a]=Bn(""),[r,o]=Bn(null),[l,c]=Bn(0),[f,d]=Bn(!1),[u,p]=Bn(!1),[y,b]=Bn(""),[g,h]=Bn(null),m=ts(null),_=ts(null),x=ts(null),T=ts("ready");T.current=t;let A=ts(!1);A.current=u;let[v,M]=Bn(()=>Md()),R=Wd({queryKey:["scores"],queryFn:()=>Pv.getScores({}),retry:!1}),U=Math.max(R.data?.best??0,v),C=R.data?.top??[],B=R.data?.best??0;Di(()=>{if(B>v)M(Fv(B))},[B,v]);let J=Xd({mutationFn:async(k)=>await Pv.submitScore(k),onSuccess:(k,Q)=>{let vt=Math.max(v,Md());M(Fv(Math.max(Q.score,k.best))),h({score:Q.score,distance:Q.distance,section:Q.section,isBest:k.isBest&&Q.score>vt})},onError:(k,Q)=>{let vt=Math.max(Md(),v,R.data?.best??0);M(Fv(Q.score)),h({score:Q.score,distance:Q.distance,section:Q.section,isBest:Q.score>vt})}}),N=ts(J.mutate);N.current=J.mutate;let q=ts({keys:new Set,btn:{left:!1,right:!1,up:!1,down:!1},nudgeX:0,nudgeY:0,dragVX:0,dragVY:0}),K=ts(null),z=()=>K.current?.start(),ft=()=>K.current?.togglePause(),X=(k,Q)=>{q.current.btn[k]=Q},tt=(k)=>{X(k,!0);let Q=q.current;if(k==="left")Q.nudgeX-=2.2,Q.dragVX-=9;if(k==="right")Q.nudgeX+=2.2,Q.dragVX+=9;if(k==="up")Q.nudgeY+=2.2,Q.dragVY+=9;if(k==="down")Q.nudgeY-=2.2,Q.dragVY-=9};Di(()=>{let k=m.current;if(!k)return;let Q=k,vt;try{vt=new Ov({antialias:!0,powerPreference:"high-performance"})}catch{b("WebGL could not start on this device.");return}vt.setPixelRatio(Math.min(window.devicePixelRatio,2)),vt.toneMapping=tu,vt.toneMappingExposure=1.12,Q.appendChild(vt.domElement),vt.domElement.style.display="block",vt.domElement.style.width="100%",vt.domElement.style.height="100%",vt.domElement.style.touchAction="none";let bt=new xl;bt.background=new Qt(329231),bt.fog=new ou(329231,0.0105);let It=new El(vt);bt.environment=It.fromScene(new Iv,0.04).texture;let Et=new si(72,1,0.1,700),Jt=new un;Jt.add(Et),bt.add(Jt),Jt.position.set(0,Le,0),bt.add(new md(8952251,0.85));let ne=new hu(16777215,1.7);ne.position.set(6,12,8),bt.add(ne);let Zt=new hu(58879,0.7);Zt.position.set(-8,4,-10),bt.add(Zt);let Ue=new Ml(12577279,60,60,1.6);Ue.position.set(0,0,-4),Jt.add(Ue);let ie=new un,qe=new As({color:2305095,roughness:0.35,metalness:0.8}),Ze=new Zi({color:58879}),xn=new Kt(new Vr(0.34,1.7,4),qe);xn.rotation.x=-Math.PI/2,xn.rotation.y=Math.PI/4,xn.position.set(0,-1.12,-2.7),ie.add(xn);let Yn=new Kt(new Xn(0.1,0.04,1.1),Ze);Yn.position.set(0,-0.86,-2.7),ie.add(Yn);for(let yt of[-1,1]){let nt=new Kt(new Xn(1.5,0.07,0.95),qe);nt.position.set(yt*1.35,-1.02,-2.15),nt.rotation.z=-yt*0.13,ie.add(nt);let Pt=new Kt(new Xn(0.3,0.09,0.2),new Zi({color:yt<0?16722541:58879}));Pt.position.set(yt*2.05,-0.92,-2.15),ie.add(Pt)}let Qe=new Kt(new Xn(0.95,0.05,0.05),Ze);Qe.position.set(0,-0.8,-2.45),ie.add(Qe),Et.add(ie),bt.add(Et);let Sn={uTravel:{value:0},uColorA:{value:new Qt(58879)},uColorB:{value:new Qt(16722541)}},Pn=new da(je+2.3,je+2.3,430,64,1,!0);Pn.rotateX(Math.PI/2);let An=new Kt(Pn,new Ai({uniforms:Sn,transparent:!0,depthWrite:!1,side:On,vertexShader:`
        varying vec2 vUv;
        varying float vDepth;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTravel;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;
        varying float vDepth;
        float line(float x, float w) {
          float f = abs(fract(x) - 0.5);
          return smoothstep(0.5, 0.5 - w, f);
        }
        void main() {
          float around = line(vUv.x * 36.0, 0.06);
          float along = line(vUv.y * 110.0 - uTravel * 0.055, 0.10);
          float fade = exp(-vDepth * 0.009) * smoothstep(2.0, 14.0, vDepth);
          vec3 col = uColorA * around + uColorB * along * 0.7;
          float alpha = (around * 0.30 + along * 0.16) * fade;
          gl_FragColor = vec4(col, alpha);
        }`}));An.position.set(0,Le,-200),bt.add(An);let ai=[],O=new Zi({color:949657,transparent:!0,opacity:0.85}),pi=new Zi({color:16756768,transparent:!0,opacity:0.95}),Me=new Zi({color:58879}),fn=new Zi({color:16756768}),_t=9,Ee=48;for(let yt=0;yt<_t;yt++){let nt=yt%4===3,Pt=new un,$t=new Kt(new cs(je+1.6,nt?0.16:0.07,8,72),nt?pi:O);Pt.add($t);for(let Ht=0;Ht<4;Ht++){let Wt=Ht/4*Math.PI*2,_e=new Kt(new Xn(0.22,1.5,0.22),Me);_e.position.set(Math.cos(Wt)*(je+1.6),Math.sin(Wt)*(je+1.6),0),_e.rotation.z=Wt+Math.PI/2,Pt.add(_e)}let te=new Kt(new Xn(0.55,2.6,0.55),fn);te.position.set(je+1.6,0,0),te.rotation.z=Math.PI/2,Pt.add(te),Pt.position.set(0,Le,-30-yt*Ee),bt.add(Pt),ai.push({group:Pt})}let Ot=yL(),Vt={uTravel:{value:0},uTex:{value:Ot}};{let nt=new Float32Array(2400),Pt=new Float32Array(800);for(let Ht=0;Ht<800;Ht++){let Wt=Math.random()*Math.PI*2,_e=20+Math.random()*90;nt[Ht*3]=Math.cos(Wt)*_e,nt[Ht*3+1]=Le+Math.sin(Wt)*_e,nt[Ht*3+2]=-Math.random()*435,Pt[Ht]=0.5+Math.random()*1.1}let $t=new In;$t.setAttribute("position",new Un(nt,3)),$t.setAttribute("aSize",new Un(Pt,1));let te=new bl($t,new Ai({uniforms:Vt,transparent:!0,depthWrite:!1,vertexShader:`
          attribute float aSize;
          uniform float uTravel;
          varying float vFade;
          void main() {
            vec3 p = position;
            p.z = mod(p.z + uTravel, 435.0) - 420.0;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vFade = smoothstep(-420.0, -260.0, p.z) * smoothstep(16.0, 2.0, p.z);
            gl_PointSize = aSize * (160.0 / max(-mv.z, 1.0));
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          uniform sampler2D uTex;
          varying float vFade;
          void main() {
            vec4 tex = texture2D(uTex, gl_PointCoord);
            gl_FragColor = vec4(vec3(0.87, 0.96, 1.0), tex.a * vFade * 0.9);
          }`}));te.frustumCulled=!1,bt.add(te)}let $e={uTravel:{value:0},uLen:{value:2},uOpacity:{value:0}};{let nt=new Float32Array(1020),Pt=new Float32Array(340);for(let Ht=0;Ht<170;Ht++){let Wt=Math.random()*Math.PI*2,_e=je+3.5+Math.random()*22,Fe=Math.cos(Wt)*_e,Be=Le+Math.sin(Wt)*_e,mi=-Math.random()*380;nt.set([Fe,Be,mi,Fe,Be,mi],Ht*6),Pt[Ht*2]=0,Pt[Ht*2+1]=1}let $t=new In;$t.setAttribute("position",new Un(nt,3)),$t.setAttribute("aEnd",new Un(Pt,1));let te=new ad($t,new Ai({uniforms:$e,transparent:!0,depthWrite:!1,blending:gl,vertexShader:`
          attribute float aEnd;
          uniform float uTravel;
          uniform float uLen;
          varying float vFade;
          void main() {
            vec3 p = position;
            p.z = mod(p.z + uTravel, 380.0) - 365.0 + aEnd * uLen;
            vFade = smoothstep(-365.0, -220.0, p.z) * smoothstep(16.0, 0.0, p.z) * (1.0 - aEnd * 0.75);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }`,fragmentShader:`
          uniform float uOpacity;
          varying float vFade;
          void main() {
            gl_FragColor = vec4(vec3(0.35, 0.85, 1.0), vFade * uOpacity);
          }`}));te.frustumCulled=!1,bt.add(te)}let w=260,S=new Float32Array(w*3),I=new Float32Array(w*3),st=new Float32Array(w),j=new Float32Array(w*3),ct=0,ut=new In;ut.setAttribute("position",new Un(S,3)),ut.setAttribute("color",new Un(I,3));let W=new bl(ut,new Sl({size:0.34,map:Ot,transparent:!0,depthWrite:!1,vertexColors:!0,blending:gl}));W.frustumCulled=!1,bt.add(W);function Y(yt,nt,Pt,$t,te,Ht){let Wt=ct;ct=(ct+1)%w,S[Wt*3]=yt,S[Wt*3+1]=nt,S[Wt*3+2]=Pt,I[Wt*3]=$t,I[Wt*3+1]=te,I[Wt*3+2]=Ht,j[Wt*3]=(Math.random()-0.5)*0.6,j[Wt*3+1]=(Math.random()-0.5)*0.6,j[Wt*3+2]=0,st[Wt]=1}let at=[],D=new Wr(1,10,8);function Z(yt,nt,Pt){let $t=Math.abs(Pt)/Math.max(Rn,1),te=E+L*$t,Ht=yt,Wt=nt-Le,_e=Math.cos(-te),Fe=Math.sin(-te);return{ax:Ht*_e-Wt*Fe,ay:Ht*Fe+Wt*_e}}function V(yt,nt){let Pt=nt?.hunter??!1,$t=Math.floor(Math.random()*Sd.length),te=Sd[$t]??Sd[0];if(!te)return;let Ht=te.build(),Wt=[];Ht.traverse((qt)=>{if(qt instanceof Kt)(Array.isArray(qt.material)?qt.material:[qt.material]).forEach((Fn)=>{if(Fn instanceof As)Fn.transparent=!0,Fn.opacity=0,Wt.push(Fn)})});let _e=Pt?1:0.85+Math.random()*0.45,Fe,Be,mi=0,Gt=0;if(Pt){let qt=Math.random()*Math.PI*2;mi=Rt.x+Math.cos(qt)*7,Gt=Rt.y+Math.sin(qt)*7;let xe=Math.hypot(mi,Gt-Le);if(xe>je-1)mi*=(je-1)/xe,Gt=Le+(Gt-Le)*(je-1)/xe;Fe=mi,Be=Gt-Le}else if(nt?.targetX!==void 0&&nt?.targetY!==void 0){let qt=Z(nt.targetX,nt.targetY,yt);Fe=qt.ax,Be=qt.ay}else{let qt=Math.random()*Math.PI*2,xe=Math.sqrt(Math.random())*(je-1.2);if(nt?.avoidCenter&&xe<5)xe=5+Math.random()*3.5;Fe=Math.cos(qt)*xe,Be=Math.sin(qt)*xe;let Fn=at[at.length-1];if(Fn&&Math.hypot(Fn.ax-Fe,Fn.ay-Be)<5)Fe=-Fe,Be=-Be}Ht.position.set(Fe,Le+Be,yt),Ht.rotation.y=Math.random()*Math.PI*2,Ht.scale.setScalar(0.15),bt.add(Ht);let it=new Kt(D,new Zi({color:Pt?16722474:58879,wireframe:!0,transparent:!0,opacity:0.85}));it.scale.setScalar(te.radius*1.25),it.position.copy(Ht.position),bt.add(it);let re=new Kt(new cs(te.radius*1.45,Pt?0.11:0.06,8,40),new Zi({color:Pt?16722474:16722541,transparent:!0,opacity:0.8}));if(re.position.copy(Ht.position),bt.add(re),at.push({group:Ht,wire:it,ring:re,mats:Wt,t:0,radius:te.radius*_e,label:Pt?"HUNTER":te.label,passed:!1,spin:(Math.random()-0.5)*0.5,baseScale:_e,wobbleSeed:Math.random()*100,ax:Fe,ay:Be,hunter:Pt,hx:mi,hy:Gt,hvx:0,hvy:0}),o({label:Pt?"HUNTER — MOVE!":te.label.toUpperCase(),key:Date.now()+Math.random(),hunter:Pt}),Pt)yu();else Ed()}function rt(yt){let nt=Math.max(3.2,7.5-en*0.55),Pt=Rt.x+IE()*nt,$t=Rt.y+IE()*nt;if(V(yt,{targetX:Pt,targetY:$t}),en>=2&&Math.random()<0.32+en*0.02){let te=Math.random()*Math.PI*2,Ht=6.5+Math.random()*2.5,Wt=Pt+Math.cos(te)*Ht,_e=$t+Math.sin(te)*Ht,Fe=Math.hypot(Wt,_e-Le);if(Fe>je-1)Wt*=(je-1)/Fe,_e=Le+(_e-Le)*(je-1)/Fe;V(yt-6,{targetX:Wt,targetY:_e})}}function lt(yt){bt.remove(yt.group),bt.remove(yt.wire),bt.remove(yt.ring),yt.group.traverse((nt)=>{if(nt instanceof Kt)nt.geometry.dispose(),(Array.isArray(nt.material)?nt.material:[nt.material]).forEach(($t)=>$t.dispose())}),yt.wire.material.dispose(),yt.ring.material.dispose(),yt.ring.geometry.dispose()}let mt=[];function Ut(yt,nt,Pt,$t){let Ht=new Float32Array(390),Wt=new Float32Array(390);for(let Be=0;Be<130;Be++){Ht[Be*3]=yt,Ht[Be*3+1]=nt,Ht[Be*3+2]=Pt;let mi=Math.random()*Math.PI*2,Gt=Math.acos(2*Math.random()-1),it=6+Math.random()*16;Wt[Be*3]=Math.sin(Gt)*Math.cos(mi)*it,Wt[Be*3+1]=Math.sin(Gt)*Math.sin(mi)*it,Wt[Be*3+2]=Math.cos(Gt)*it}let _e=new In;_e.setAttribute("position",new Un(Ht,3));let Fe=new bl(_e,new Sl({size:0.55,map:Ot,transparent:!0,opacity:1,depthWrite:!1,color:$t}));bt.add(Fe),mt.push({points:Fe,vel:Wt,life:1})}let dt=null,pt=null,Nt=null,Bt=null;function xt(){try{if(!dt){let yt=window.AudioContext||window.webkitAudioContext;if(!yt)return;dt=new yt,pt=dt.createGain(),pt.gain.value=A.current?0:0.9,pt.connect(dt.destination)}if(dt.state==="suspended")dt.resume()}catch{}}function ye(){if(!dt||!pt||Nt)return;try{Nt=dt.createOscillator(),Nt.type="sawtooth",Nt.frequency.value=52;let yt=dt.createBiquadFilter();yt.type="lowpass",yt.frequency.value=240,Bt=dt.createGain(),Bt.gain.value=0.035,Nt.connect(yt),yt.connect(Bt),Bt.connect(pt),Nt.start()}catch{}}function tn(){try{Nt?.stop()}catch{}Nt=null,Bt=null}function Zn(yt,nt,Pt,$t,te){if(!dt||!pt)return;try{let Ht=dt.createOscillator(),Wt=dt.createGain();Ht.type=$t,Ht.frequency.setValueAtTime(yt,dt.currentTime),Ht.frequency.exponentialRampToValueAtTime(Math.max(nt,1),dt.currentTime+Pt),Wt.gain.setValueAtTime(te,dt.currentTime),Wt.gain.exponentialRampToValueAtTime(0.001,dt.currentTime+Pt),Ht.connect(Wt),Wt.connect(pt),Ht.start(),Ht.stop(dt.currentTime+Pt)}catch{}}function Jr(yt,nt,Pt){if(!dt||!pt)return;try{let $t=Math.floor(dt.sampleRate*yt),te=dt.createBuffer(1,$t,dt.sampleRate),Ht=te.getChannelData(0);for(let Be=0;Be<$t;Be++)Ht[Be]=(Math.random()*2-1)*(1-Be/$t);let Wt=dt.createBufferSource();Wt.buffer=te;let _e=dt.createBiquadFilter();_e.type="bandpass",_e.frequency.value=Pt;let Fe=dt.createGain();Fe.gain.value=nt,Wt.connect(_e),_e.connect(Fe),Fe.connect(pt),Wt.start()}catch{}}function Ed(){Zn(1400,220,0.22,"sine",0.06)}function yu(){Zn(880,880,0.14,"square",0.07),setTimeout(()=>Zn(880,880,0.14,"square",0.07),170)}function _u(){Jr(0.25,0.16,900)}function Ds(){Zn(660,660,0.12,"square",0.05),setTimeout(()=>Zn(990,990,0.18,"square",0.05),110)}function Al(){Jr(0.7,0.5,220),Zn(160,38,0.7,"sawtooth",0.3)}let pa=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Rt={x:0,y:Le,vx:0,vy:0},Rn=0,ti=0,ma=0,en=1,Kr=0,us=0,Ji=0,Ls=0,Rl=0,Cl=!1,ga=null,E=0,L=0,G=1,P=0,F=Le,ht=0,Tt=0,gt=new Bv(0),St=new Bv(Le),Dt=0,zt=0,jt=72;function wt(yt,nt=1600){if(a(yt),ga)clearTimeout(ga);ga=setTimeout(()=>a(""),nt)}function ae(){for(let yt of[...at])lt(yt);at.length=0,Rt.x=0,Rt.y=Le,Rt.vx=0,Rt.vy=0,Rn=30,ti=0,ma=0,en=1,Kr=0,us=0,Ji=0,Cl=!1,E=0,L=0,G=Math.random()<0.5?-1:1,P=0,F=Le,ht=0,Tt=6,gt.snap(0),St.snap(Le),Dt=0,zt=0,jt=72,st.fill(0),I.fill(0);for(let yt=0;yt<5;yt++)V(-75-yt*40,{avoidCenter:!0});i({score:0,section:1,speed:Math.round(Rn*3.6),distance:0,rotDir:G}),h(null)}function Je(){if(xt(),pt&&dt)pt.gain.value=A.current?0:0.9;ae(),T.current="playing",e("playing"),ye(),wt("SECTION 1 — THE ARENA ROTATES",1600)}function Te(){if(T.current==="playing")T.current="paused",e("paused"),tn();else if(T.current==="paused")xt(),T.current="playing",e("playing"),ye()}K.current={start:Je,togglePause:Te};function we(yt){Ut(yt.group.position.x,yt.group.position.y,yt.group.position.z,16734762),Ut(Rt.x,Rt.y,0,58879),Al(),tn(),Ji=pa?0.15:0.7,d(!0),setTimeout(()=>d(!1),180),T.current="over",e("over");let nt=Math.floor(ti)+ma;if(i({score:nt,section:en,speed:0,distance:Math.floor(ti),rotDir:G}),!Cl&&nt>0)Cl=!0,N.current({score:nt,distance:Math.floor(ti),section:en});else if(nt<=0)h({score:0,distance:0,section:1,isBest:!1})}let bn=(yt)=>{let nt=yt.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(nt))yt.preventDefault();if(q.current.keys.add(nt),(nt===" "||nt==="enter")&&T.current!=="playing")Je();if(nt==="p")Te()},Ct=(yt)=>{q.current.keys.delete(yt.key.toLowerCase())};window.addEventListener("keydown",bn),window.addEventListener("keyup",Ct);let Mn=!1,me=0,Ki=0,Ge=vt.domElement,nr=(yt)=>{xt(),Mn=!0,me=yt.clientX,Ki=yt.clientY,Ge.setPointerCapture(yt.pointerId)},ji=(yt)=>{if(!Mn)return;let nt=yt.clientX-me,Pt=yt.clientY-Ki;me=yt.clientX,Ki=yt.clientY,q.current.dragVX+=nt*0.55,q.current.dragVY+=-Pt*0.55},Ri=()=>{Mn=!1};Ge.addEventListener("pointerdown",nr),Ge.addEventListener("pointermove",ji),Ge.addEventListener("pointerup",Ri),Ge.addEventListener("pointercancel",Ri);let he=(yt)=>{b(yt.message||"Something glitched in the render loop.")};window.addEventListener("error",he);function dn(){let yt=Q.clientWidth||window.innerWidth,nt=Q.clientHeight||window.innerHeight;vt.setSize(yt,nt),Et.aspect=yt/nt,Et.updateProjectionMatrix()}dn();let ri=new ResizeObserver(dn);if(ri.observe(Q),document.fonts)document.fonts.load("700 20px Orbitron").catch(()=>{return});V(-80),V(-130),V(-180);let Pe=0,on=performance.now();function Ci(yt){try{let nt=Math.min((yt-on)/1000,0.05);on=yt,Ls+=nt;let Pt=T.current,$t=Pt==="playing",te=$t?Rn:Pt==="ready"?11:Pt==="over"?Rn*0.12:0,Ht=$t?Math.min(0.05+ti*0.000055+(en-1)*0.028,0.38)*(pa?0.45:1):Pt==="ready"?0.045:0;L=er(L,G*Ht,$t?0.35:1.2,nt),E+=L*nt;let Wt=Math.cos(E),_e=Math.sin(E);if($t){Rn=Math.min(30+ti*0.014+(en-1)*2.4,92),ti+=te*nt*1.7,us+=te*nt,Kr+=te*nt,Tt=Math.max(0,Tt-nt);let Gt=Math.floor(ti/gL)+1;if(Gt!==en)en=Gt,G=-G,wt(`SECTION ${en} CLEARED — ROTATION REVERSES`),Ds(),ma+=100,rt(vu-15),V(vu-45);let it=Math.max(19,44-en*2-ti*0.0015);if(Kr>it){Kr=0;let va=Math.min(0.4+en*0.06,0.78);if(Math.random()<va)rt(vu);else V(vu);if(en>=3&&Math.random()<0.45)V(vu-37)}let re=q.current,qt=105;if(re.keys.has("a")||re.keys.has("arrowleft")||re.btn.left)Rt.vx-=qt*nt;if(re.keys.has("d")||re.keys.has("arrowright")||re.btn.right)Rt.vx+=qt*nt;if(re.keys.has("w")||re.keys.has("arrowup")||re.btn.up)Rt.vy+=qt*nt;if(re.keys.has("s")||re.keys.has("arrowdown")||re.btn.down)Rt.vy-=qt*nt;Rt.vx+=Ns(re.dragVX,-26,26),Rt.vy+=Ns(re.dragVY,-26,26),re.dragVX=0,re.dragVY=0,Rt.x+=re.nudgeX,Rt.y+=re.nudgeY,re.nudgeX=0,re.nudgeY=0;let xe=Math.exp(-4.6*nt);Rt.vx*=xe,Rt.vy*=xe;let Fn=Rt.x,xu=Rt.y-Le,ir=Math.hypot(Fn,xu);if(ir>0.01){let va=Ns((ir/je-0.55)/0.45,0,1),$r=L*ir*va*va;Rt.x+=-xu/ir*$r*nt,Rt.y+=Fn/ir*$r*nt}Rt.x+=Rt.vx*nt,Rt.y+=Rt.vy*nt;let jr=Rt.y-Le,Td=Math.hypot(Rt.x,jr);if(Td>je){let va=Rt.x/Td,$r=jr/Td;Rt.x=va*je,Rt.y=Le+$r*je;let wd=Rt.vx*va+Rt.vy*$r;if(wd>0)Rt.vx-=1.35*wd*va,Rt.vy-=1.35*wd*$r}if(Math.hypot(Rt.x-P,Rt.y-F)>2.4)P=Rt.x,F=Rt.y,ht=0;else if(ht+=nt,ht>2&&Tt<=0&&ti>120)ht=0,Tt=5,P=Rt.x,F=Rt.y,V(-150,{hunter:!0}),wt("⚠ HUNTER INBOUND — KEEP MOVING",1400);if(Nt&&Bt&&dt)Nt.frequency.value=48+Rn*0.55,Bt.gain.value=0.03+Rn/92*0.03;if(Rl+=nt,Rl>0.12)Rl=0,i({score:Math.floor(ti)+ma,section:en,speed:Math.round(Rn*3.6),distance:Math.floor(ti),rotDir:L>=0?1:-1})}else if(Pt==="ready")us+=te*nt,Rt.x=Math.sin(Ls*0.35)*2.4,Rt.y=Le+Math.cos(Ls*0.27)*1.6;else if(Pt==="over")us+=te*nt,Rn=er(Rn,0,1.4,nt);let Fe=pa||!$t?0:Math.sin(Ls*2.1)*0.05;Jt.position.x=gt.update(Rt.x,0.09,nt),Jt.position.y=St.update(Rt.y+Fe,0.09,nt);let Be=Ns(-Rt.vx*0.012-L*0.35,-0.42,0.42);if(Dt=er(Dt,$t?Be:0,7,nt),zt=er(zt,$t?Ns(Rt.vy*0.005,-0.16,0.16):0,7,nt),Jt.rotation.z=Dt,Jt.rotation.x=zt,Ji>0)Ji=Math.max(0,Ji-nt*1.4),Jt.position.x+=(Math.random()-0.5)*Ji*0.7,Jt.position.y+=(Math.random()-0.5)*Ji*0.7,Jt.rotation.z+=(Math.random()-0.5)*Ji*0.12;let mi=72+($t?Ns((Rn-30)/62,0,1)*10:0);if(jt=er(jt,mi,2.6,nt),Math.abs(Et.fov-jt)>0.01)Et.fov=jt,Et.updateProjectionMatrix();if(_.current)_.current.style.transform=`rotate(${(-E*180/Math.PI).toFixed(1)}deg)`;if(x.current){let Gt=Rt.x/je*26,it=-(Rt.y-Le)/je*26;x.current.style.transform=`translate(${Gt.toFixed(1)}px, ${it.toFixed(1)}px)`}An.rotation.z=E,Sn.uTravel.value=us,Vt.uTravel.value=us*0.55,$e.uTravel.value=us*1.15,$e.uLen.value=1.5+te*0.14,$e.uOpacity.value=er($e.uOpacity.value,$t&&!pa?Ns((Rn-26)/70,0,1)*0.55:0,3,nt);for(let Gt of ai)if(Gt.group.position.z+=te*nt,Gt.group.rotation.z=E,Gt.group.position.z>18)Gt.group.position.z-=_t*Ee;if($t&&!pa)Y(Rt.x-2.05,Rt.y-0.92,-2.15,0.5,0.08,0.22),Y(Rt.x+2.05,Rt.y-0.92,-2.15,0,0.45,0.55);for(let Gt=0;Gt<w;Gt++){let it=st[Gt]??0;if(it<=0)continue;let re=Math.max(0,it-nt*1.5);st[Gt]=re,S[Gt*3]=(S[Gt*3]??0)+(j[Gt*3]??0)*nt,S[Gt*3+1]=(S[Gt*3+1]??0)+(j[Gt*3+1]??0)*nt,S[Gt*3+2]=(S[Gt*3+2]??0)+te*nt*0.92;let qt=re/Math.max(it,0.0001);I[Gt*3]=(I[Gt*3]??0)*qt,I[Gt*3+1]=(I[Gt*3+1]??0)*qt,I[Gt*3+2]=(I[Gt*3+2]??0)*qt}ut.getAttribute("position").needsUpdate=!0,ut.getAttribute("color").needsUpdate=!0;for(let Gt=at.length-1;Gt>=0;Gt--){let it=at[Gt];if(!it)continue;it.group.position.z+=te*nt,it.group.rotation.y+=it.spin*nt;let re=it.group.position.z;if(it.hunter){if($t&&re<0){let qt=Ns(-re/70,0.15,1),xe=Math.min(5.5+en*0.35,9),Fn=0.35,xu=Rt.x+Rt.vx*0.35,ir=Rt.y+Rt.vy*0.35;it.hvx=er(it.hvx,Ns((xu-it.hx)*1.6,-xe,xe),2.2*qt,nt),it.hvy=er(it.hvy,Ns((ir-it.hy)*1.6,-xe,xe),2.2*qt,nt),it.hx+=it.hvx*nt,it.hy+=it.hvy*nt;let jr=Math.hypot(it.hx,it.hy-Le);if(jr>je-0.5)it.hx*=(je-0.5)/jr,it.hy=Le+(it.hy-Le)*(je-0.5)/jr}it.group.position.x=it.hx,it.group.position.y=it.hy}else{let qt=Math.sin(Ls*1.4+it.wobbleSeed)*0.35;it.group.position.x=it.ax*Wt-(it.ay+qt*0.2)*_e,it.group.position.y=Le+it.ax*_e+(it.ay+qt*0.2)*Wt}if(it.t<1){it.t=Math.min(1,it.t+nt/1.15);let qt=it.t,xe=it.baseScale*(0.2+0.8*Math.max(vL(qt),0.05));it.group.scale.setScalar(xe);for(let Fn of it.mats)Fn.opacity=qt;if(it.wire.position.copy(it.group.position),it.wire.rotation.x+=nt*2.2,it.wire.rotation.y+=nt*1.7,it.wire.material.opacity=0.85*(1-qt),it.wire.scale.setScalar(it.radius*(1.6-0.35*qt)),it.ring.position.copy(it.group.position),it.ring.lookAt(Jt.position),it.ring.material.opacity=0.8*(1-qt),it.ring.scale.setScalar(0.5+qt*0.9),it.t>=1){for(let Fn of it.mats)Fn.opacity=1,Fn.transparent=!1;if(it.wire.visible=!1,!it.hunter)it.ring.visible=!1}}else if(it.wire.position.copy(it.group.position),it.ring.position.copy(it.group.position),it.hunter){it.ring.lookAt(Jt.position);let qt=0.65+Math.sin(Ls*9)*0.35;it.ring.material.opacity=qt,it.ring.scale.setScalar(1+Math.sin(Ls*9)*0.08)}if($t&&!it.passed&&re>3){if(it.passed=!0,Math.hypot(it.group.position.x-Rt.x,it.group.position.y-Rt.y)<it.radius+2.4)ma+=50,c(Date.now()),_u(),wt("NEAR MISS +50",700)}if($t&&re>-2.6&&re<2.6&&it.t>0.55){if(Math.hypot(it.group.position.x-Rt.x,it.group.position.y-Rt.y)<it.radius*0.86+0.65)we(it)}if(re>16)lt(it),at.splice(Gt,1)}for(let Gt=mt.length-1;Gt>=0;Gt--){let it=mt[Gt];if(!it)continue;it.life-=nt*1.1;let re=it.points.geometry.getAttribute("position"),qt=re.array;for(let xe=0;xe<re.count;xe++)qt[xe*3]=(qt[xe*3]??0)+(it.vel[xe*3]??0)*nt,qt[xe*3+1]=(qt[xe*3+1]??0)+(it.vel[xe*3+1]??0)*nt,qt[xe*3+2]=(qt[xe*3+2]??0)+(it.vel[xe*3+2]??0)*nt+te*nt;if(re.needsUpdate=!0,it.points.material.opacity=Math.max(it.life,0),it.life<=0)bt.remove(it.points),it.points.geometry.dispose(),it.points.material.dispose(),mt.splice(Gt,1)}vt.render(bt,Et)}catch(nt){b(nt instanceof Error?nt.message:"Render loop error.")}finally{Pe=requestAnimationFrame(Ci)}}return Pe=requestAnimationFrame(Ci),()=>{if(cancelAnimationFrame(Pe),ri.disconnect(),window.removeEventListener("keydown",bn),window.removeEventListener("keyup",Ct),window.removeEventListener("error",he),Ge.removeEventListener("pointerdown",nr),Ge.removeEventListener("pointermove",ji),Ge.removeEventListener("pointerup",Ri),Ge.removeEventListener("pointercancel",Ri),tn(),ga)clearTimeout(ga);for(let yt of[...at])lt(yt);if(vt.dispose(),vt.domElement.parentElement===Q)Q.removeChild(vt.domElement)}},[]);let ot=Math.max(U,g?.isBest?g.score:0),Lt=l>0&&Date.now()-l<900;return oe("div",{className:"game-no-select fixed inset-0 overflow-hidden bg-[#05060f] text-[#eef6ff]",style:{height:"100dvh"},children:[At("div",{ref:m,className:"absolute inset-0 cursor-crosshair","aria-label":"Flight view — drag to steer",role:"img"}),At("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse at center, transparent 52%, rgba(2,4,16,0.55) 100%)"}}),f&&At("div",{className:"pointer-events-none absolute inset-0 bg-[#ff2a2a]/35"}),Lt&&At("div",{className:"pointer-events-none absolute inset-0 border-4 border-[#ffb020]/50"}),(t==="playing"||t==="paused")&&oe("div",{className:"pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2","aria-hidden":!0,children:[At("div",{className:"h-8 w-8 rounded-full border-2 border-[#00e5ff]/70"}),At("div",{className:"absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00e5ff]"})]}),oe("div",{className:"absolute inset-x-0 top-0 pt-safe",children:[oe("div",{className:"flex items-start justify-between gap-2 px-3 pt-2 sm:px-5",children:[oe("div",{className:"min-w-[92px] bg-[#0e1226]/80 px-3 py-1.5 backdrop-blur-sm border border-[#1e2a4a]",children:[At("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SCORE"}),At("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:n.score.toLocaleString()}),oe("div",{className:"mt-0.5 text-[10px] text-[#8b9bb4] tabular-nums",children:["BEST ",ot.toLocaleString()]})]}),oe("div",{className:"flex flex-col items-center",children:[oe("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-center backdrop-blur-sm border border-[#1e2a4a]",children:[At("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SECTION"}),At("div",{className:"font-display text-xl font-bold leading-none text-[#00e5ff] tabular-nums",children:n.section})]}),r&&t==="playing"&&oe("div",{className:`mt-1.5 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white ${r.hunter?"bg-[#c40f0f]/90":"bg-[#ff2a6d]/85"}`,children:["⚠ MATERIALIZING: ",r.label]},r.key)]}),oe("div",{className:"flex min-w-[92px] flex-col items-end gap-1.5",children:[oe("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-right backdrop-blur-sm border border-[#1e2a4a]",children:[At("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"VELOCITY"}),oe("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:[t==="playing"?n.speed:0,At("span",{className:"ml-1 text-[10px] text-[#8b9bb4]",children:"KM/H"})]})]}),oe("div",{className:"flex gap-1.5",children:[At("button",{type:"button","aria-label":u?"Unmute sound":"Mute sound",onClick:()=>p((k)=>!k),className:"flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:u?"\uD83D\uDD07":"\uD83D\uDD0A"}),(t==="playing"||t==="paused")&&At("button",{type:"button","aria-label":t==="paused"?"Resume game":"Pause game",onClick:ft,className:"flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:t==="paused"?"▶":"❚❚"})]})]})]}),s&&At("div",{className:"mt-2 text-center",children:At("span",{className:"font-display inline-block bg-[#05060f]/70 px-4 py-1.5 text-sm font-bold tracking-[0.22em] text-[#ffb020]",children:s})})]}),(t==="playing"||t==="paused")&&At("div",{className:"pointer-events-none absolute bottom-0 right-0 z-20 pb-safe","aria-hidden":!0,children:oe("div",{className:"m-3 flex flex-col items-center gap-1",children:[oe("div",{className:"relative h-[72px] w-[72px] rounded-full border-2 border-[#00e5ff]/45 bg-[#0e1226]/70 backdrop-blur-sm",children:[oe("div",{ref:_,className:"absolute inset-0 will-change-transform",children:[At("div",{className:"absolute left-1/2 top-[2px] h-3 w-[3px] -translate-x-1/2 bg-[#ffb020]"}),At("div",{className:"absolute bottom-[3px] left-1/2 h-2 w-[2px] -translate-x-1/2 bg-[#00e5ff]/70"}),At("div",{className:"absolute left-[3px] top-1/2 h-[2px] w-2 -translate-y-1/2 bg-[#00e5ff]/70"}),At("div",{className:"absolute right-[3px] top-1/2 h-[2px] w-2 -translate-y-1/2 bg-[#00e5ff]/70"})]}),At("div",{className:"absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px]",children:At("div",{ref:x,className:"h-[6px] w-[6px] rounded-full bg-white shadow-[0_0_6px_#00e5ff] will-change-transform"})})]}),oe("p",{className:"text-[9px] font-bold tracking-[0.18em] text-[#8b9bb4]",children:["ARENA ",n.rotDir>=0?"⟲":"⟳"]})]})}),t==="playing"&&At("div",{className:"absolute bottom-0 left-0 z-30 pb-safe",children:oe("div",{className:"grid grid-cols-3 gap-1.5 p-3",style:{width:184},children:[At("div",{}),At(bd,{label:"Move up",glyph:"▲",onPress:()=>tt("up"),onRelease:()=>X("up",!1)}),At("div",{}),At(bd,{label:"Move left",glyph:"◀",onPress:()=>tt("left"),onRelease:()=>X("left",!1)}),At(bd,{label:"Move down",glyph:"▼",onPress:()=>tt("down"),onRelease:()=>X("down",!1)}),At(bd,{label:"Move right",glyph:"▶",onPress:()=>tt("right"),onRelease:()=>X("right",!1)})]})}),t==="playing"&&At("div",{className:"pointer-events-none absolute bottom-24 right-0 hidden sm:block",children:At("p",{className:"p-4 text-[11px] tracking-wider text-[#8b9bb4]",children:"DRAG · WASD · ARROWS TO STEER"})}),t==="ready"&&At("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:oe("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#00e5ff]/35 bg-[#05060f]/88 px-5 py-4 backdrop-blur-md",children:[oe("h1",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-white",children:["MINEFIELD ",At("span",{className:"text-[#00e5ff]",children:"FLYER"})]}),At("p",{className:"mt-2 text-center text-[13px] leading-snug text-[#b8c7de]",children:"First-person flight through a rotating ring of materializing junk — giant chairs, yetis, mega semiconductors. The arena spins faster the farther you get, hugging the rim drags you around with it, and sitting still summons a hunter. Keep steering on both axes. One hit ends the run."}),At("button",{type:"button","aria-label":"Start flight",onClick:z,className:"font-display mt-3.5 w-full bg-[var(--accent)] py-3 text-base font-bold tracking-[0.2em] text-[var(--on-accent)] active:bg-[#7df3ff]",children:"▶ START FLIGHT"}),At("p",{className:"mt-2.5 text-center text-[11px] text-[#8b9bb4]",children:"Drag, WASD / arrow keys, or the on-screen pad to steer · Near misses +50 · Section clear +100"}),U>0&&oe("p",{className:"font-display mt-1.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",U.toLocaleString()]}),C.length>0&&oe("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[At("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),At("ul",{className:"mt-1 space-y-0.5",children:C.slice(0,3).map((k,Q)=>oe("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[oe("span",{children:["#",Q+1," · Section ",k.section]}),At("span",{className:"font-display font-bold",children:k.score.toLocaleString()})]},k.id))})]})]})}),t==="paused"&&At("div",{className:"absolute inset-0 flex items-center justify-center bg-[#05060f]/60",children:oe("div",{className:"w-[min(88vw,320px)] border border-[#1e2a4a] bg-[#05060f]/92 px-5 py-5 text-center backdrop-blur-md",children:[At("p",{className:"font-display text-xl font-bold tracking-[0.2em]",children:"PAUSED"}),At("button",{type:"button","aria-label":"Resume flight",onClick:ft,className:"font-display mt-4 w-full bg-[var(--accent)] py-3 font-bold tracking-[0.18em] text-[var(--on-accent)]",children:"▶ RESUME"}),At("button",{type:"button","aria-label":"Restart run",onClick:z,className:"font-display mt-2 w-full border border-[#1e2a4a] py-3 font-bold tracking-[0.18em] text-[#cfe6ff]",children:"RESTART RUN"})]})}),t==="over"&&At("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:oe("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#ff2a6d]/45 bg-[#05060f]/90 px-5 py-4 backdrop-blur-md",children:[At("h2",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-[#ff2a6d]",children:"WRECKED"}),g?.isBest&&At("p",{className:"font-display mt-1 text-center text-sm font-bold tracking-[0.2em] text-[#ffb020]",children:"★ NEW HIGH SCORE ★"}),oe("div",{className:"mt-3 grid grid-cols-3 gap-2 text-center",children:[oe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[At("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SCORE"}),At("div",{className:"font-display text-lg font-bold tabular-nums",children:(g?.score??n.score).toLocaleString()})]}),oe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[At("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"DISTANCE"}),oe("div",{className:"font-display text-lg font-bold tabular-nums",children:[(g?.distance??n.distance).toLocaleString(),"m"]})]}),oe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[At("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SECTION"}),At("div",{className:"font-display text-lg font-bold tabular-nums",children:g?.section??n.section})]})]}),ot>0&&oe("p",{className:"font-display mt-2.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",ot.toLocaleString()]}),At("button",{type:"button","aria-label":"Fly again",onClick:z,className:"font-display mt-3.5 w-full bg-[#ff2a6d] py-3 text-base font-bold tracking-[0.2em] text-white active:bg-[#ff5c8f]",children:"↻ FLY AGAIN"}),C.length>0&&oe("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[At("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),At("ul",{className:"mt-1 space-y-0.5",children:C.slice(0,5).map((k,Q)=>oe("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[oe("span",{children:["#",Q+1," · Section ",k.section," · ",k.distance.toLocaleString(),"m"]}),At("span",{className:"font-display font-bold",children:k.score.toLocaleString()})]},k.id))})]})]})}),y&&oe("div",{className:"absolute inset-x-3 top-20 border border-[#ff2a6d] bg-[#2a0a18]/95 px-4 py-3 text-sm text-white",role:"alert",children:[y,At("button",{type:"button","aria-label":"Dismiss error",onClick:()=>b(""),className:"ml-3 underline",children:"Dismiss"})]})]})}var BE=document.querySelector("[data-generated-space-root]");if(!BE)throw Error("missing generated space root element");Ig(BE).render(At(zd,{children:At(kd,{client:ni,children:At("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:At(FE,{})})})}));
