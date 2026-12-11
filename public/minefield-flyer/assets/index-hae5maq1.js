var OT=Object.defineProperty;var IT=(t,e,n)=>{for(var i in e)OT(t,i,{get:e[i],set:n[i],enumerable:!0,configurable:!0})};var lr={};IT(lr,{unstable_now:()=>ss,unstable_IdlePriority:()=>ih,unstable_ImmediatePriority:()=>sh,unstable_LowPriority:()=>ah,unstable_NormalPriority:()=>cr,unstable_Profiling:()=>z_,unstable_UserBlockingPriority:()=>rh,unstable_cancelCallback:()=>oh,unstable_forceFrameRate:()=>H_,unstable_getCurrentPriorityLevel:()=>lh,unstable_next:()=>G_,unstable_requestPaint:()=>ch,unstable_runWithPriority:()=>k_,unstable_scheduleCallback:()=>ur,unstable_shouldYield:()=>uh,unstable_wrapCallback:()=>V_},{unstable_now:(DP)=>ss=DP,unstable_IdlePriority:(DP)=>ih=DP,unstable_ImmediatePriority:(DP)=>sh=DP,unstable_LowPriority:(DP)=>ah=DP,unstable_NormalPriority:(DP)=>cr=DP,unstable_Profiling:(DP)=>z_=DP,unstable_UserBlockingPriority:(DP)=>rh=DP,unstable_cancelCallback:(DP)=>oh=DP,unstable_forceFrameRate:(DP)=>H_=DP,unstable_getCurrentPriorityLevel:(DP)=>lh=DP,unstable_next:(DP)=>G_=DP,unstable_requestPaint:(DP)=>ch=DP,unstable_runWithPriority:(DP)=>k_=DP,unstable_scheduleCallback:(DP)=>ur=DP,unstable_shouldYield:(DP)=>uh=DP,unstable_wrapCallback:(DP)=>V_=DP});var Ui=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var PT=class extends Ui{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},ao=new PT;var FT={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},BT=class{#t=FT;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},gs=new BT;function wy(t){setTimeout(t,0)}var Qd=typeof window>"u"||"Deno"in globalThis;function $e(){}function Cy(t,e){return typeof t==="function"?t(e):t}function Fl(t){return typeof t==="number"&&t>=0&&t!==1/0}function Gu(t,e){return Math.max(t+(e||0)-Date.now(),0)}function is(t,e){return typeof t==="function"?t(e):t}function ei(t,e){return typeof t==="function"?t(e):t}function ku(t,e){let{type:n="all",exact:i,fetchStatus:s,predicate:a,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==Bl(r,e.options))return!1}else if(!sr(e.queryKey,r))return!1}if(n!=="all"){let l=e.isActive();if(n==="active"&&!l)return!1;if(n==="inactive"&&l)return!1}if(typeof o==="boolean"&&e.isStale()!==o)return!1;if(s&&s!==e.state.fetchStatus)return!1;if(a&&!a(e))return!1;return!0}function Vu(t,e){let{exact:n,status:i,predicate:s,mutationKey:a}=t;if(a){if(!e.options.mutationKey)return!1;if(n){if(vs(e.options.mutationKey)!==vs(a))return!1}else if(!sr(e.options.mutationKey,a))return!1}if(i&&e.state.status!==i)return!1;if(s&&!s(e))return!1;return!0}function Bl(t,e){return(e?.queryKeyHashFn||vs)(t)}function vs(t){return JSON.stringify(t,(e,n)=>Zd(n)?Object.keys(n).sort().reduce((i,s)=>(i[s]=n[s],i),{}):n)}function sr(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>sr(t[n],e[n]));return!1}var zT=Object.prototype.hasOwnProperty;function Kd(t,e,n=0){if(t===e)return t;if(n>500)return e;let i=Ay(t)&&Ay(e);if(!i&&!(Zd(t)&&Zd(e)))return e;let a=(i?t:Object.keys(t)).length,r=i?e:Object.keys(e),o=r.length,l=i?Array(o):{},c=0;for(let h=0;h<o;h++){let d=i?h:r[h],u=t[d],p=e[d];if(u===p){if(l[d]=u,i?h<a:zT.call(t,d))c++;continue}if(u===null||p===null||typeof u!=="object"||typeof p!=="object"){l[d]=p;continue}let y=Kd(u,p,n+1);if(l[d]=y,y===u)c++}return a===o&&c===a?t:l}function ro(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let n in t)if(t[n]!==e[n])return!1;return!0}function Ay(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Zd(t){if(!Ry(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!Ry(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function Ry(t){return Object.prototype.toString.call(t)==="[object Object]"}function Ny(t){return new Promise((e)=>{gs.setTimeout(e,t)})}function zl(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return Kd(t,e);return e}function Dy(t,e,n=0){let i=[...t,e];return n&&i.length>n?i.slice(1):i}function Ly(t,e,n=0){let i=[e,...t];return n&&i.length>n?i.slice(0,-1):i}var oo=Symbol();function Wu(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===oo)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function lo(t,e){if(typeof t==="function")return t(...e);return!!t}function Uy(t,e,n){let i=!1,s;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(s??=e(),i)return s;if(i=!0,s.aborted)n();else s.addEventListener("abort",n,{once:!0});return s}}),t}var ys=(()=>{let t=()=>Qd;return{isServer(){return t()},setIsServer(e){t=e}}})();function Hl(){let t,e,n=new Promise((s,a)=>{t=s,e=a});n.status="pending",n.catch(()=>{});function i(s){Object.assign(n,s),delete n.resolve,delete n.reject}return n.resolve=(s)=>{i({status:"fulfilled",value:s}),t(s)},n.reject=(s)=>{i({status:"rejected",reason:s}),e(s)},n}var Oy=wy;function HT(){let t=[],e=0,n=(o)=>{o()},i=(o)=>{o()},s=Oy,a=(o)=>{if(e)t.push(o);else s(()=>{n(o)})},r=()=>{let o=t;if(t=[],o.length)s(()=>{i(()=>{o.forEach((l)=>{n(l)})})})};return{batch:(o)=>{let l;e++;try{l=o()}finally{if(e--,!e)r()}return l},batchCalls:(o)=>(...l)=>{a(()=>{o(...l)})},schedule:a,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{i=o},setScheduler:(o)=>{s=o}}}var Ae=HT();var GT=class extends Ui{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},co=new GT;function kT(t){return Math.min(1000*2**t,30000)}function Jd(t){return(t??"online")==="online"?co.isOnline():!0}var Xu=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function qu(t){let e=!1,n=0,i,s=Hl(),a=()=>s.status!=="pending",r=(S)=>{if(!a()){let g=new Xu(S);u(g),t.onCancel?.(g)}},o=()=>{e=!0},l=()=>{e=!1},c=()=>ao.isFocused()&&(t.networkMode==="always"||co.isOnline())&&t.canRun(),h=()=>Jd(t.networkMode)&&t.canRun(),d=(S)=>{if(!a())i?.(),s.resolve(S)},u=(S)=>{if(!a())i?.(),s.reject(S)},p=()=>new Promise((S)=>{i=(g)=>{if(a()||c())S(g)},t.onPause?.()}).then(()=>{if(i=void 0,!a())t.onContinue?.()}),y=()=>{if(a())return;let S,g=n===0?t.initialPromise:void 0;try{S=g??t.fn()}catch(f){S=Promise.reject(f)}Promise.resolve(S).then(d).catch((f)=>{if(a())return;let m=t.retry??(ys.isServer()?0:3),_=t.retryDelay??kT,x=typeof _==="function"?_(n,f):_,T=m===!0||typeof m==="number"&&n<m||typeof m==="function"&&m(n,f);if(e||!T){u(f);return}n++,t.onFail?.(n,f),Ny(x).then(()=>c()?void 0:p()).then(()=>{if(e)u(f);else y()})})};return{promise:s,status:()=>s.status,cancel:r,continue:()=>(i?.(),s),cancelRetry:o,continueRetry:l,canStart:h,start:()=>{if(h())y();else p().then(y);return s}}}var Yu=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Fl(this.gcTime))this.#t=gs.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(ys.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)gs.clearTimeout(this.#t),this.#t=void 0}};function Py(t){return{onFetch:(e,n)=>{let i=e.options,s=e.fetchOptions?.meta?.fetchMore?.direction,a=e.state.data?.pages||[],r=e.state.data?.pageParams||[],o={pages:[],pageParams:[]},l=0,c=async()=>{let h=!1,d=(y)=>{Uy(y,()=>e.signal,()=>h=!0)},u=Wu(e.options,e.fetchOptions),p=async(y,S,g)=>{if(h)return Promise.reject(e.signal.reason);if(S==null&&y.pages.length)return Promise.resolve(y);let m=(()=>{let A={client:e.client,queryKey:e.queryKey,pageParam:S,direction:g?"backward":"forward",meta:e.options.meta};return d(A),A})(),_=await u(m),{maxPages:x}=e.options,T=g?Ly:Dy;return{pages:T(y.pages,_,x),pageParams:T(y.pageParams,S,x)}};if(s&&a.length){let y=s==="backward",S=y?VT:Iy,g={pages:a,pageParams:r},f=S(i,g);o=await p(g,f,y)}else{let y=t??a.length;do{let S=l===0?r[0]??i.initialPageParam:Iy(i,o);if(l>0&&S==null)break;o=await p(o,S),l++}while(l<y)}return o};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function Iy(t,{pages:e,pageParams:n}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,n[i],n):void 0}function VT(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var zy=class extends Yu{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t){super();this.#r=!1,this.#o=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#a=t.client,this.#i=this.#a.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=By(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#s?.promise}setOptions(t){if(this.options={...this.#o,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=By(this.options);if(e.data!==void 0)this.setState(Fy(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#i.remove(this)}setData(t,e){let n=zl(this.state.data,t,this.options);return this.#l({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#l({type:"setState",state:t})}cancel(t){let e=this.#s?.promise;return this.#s?.cancel(t),e?e.then($e).catch($e):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>ei(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===oo||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>is(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!Gu(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#s?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#s?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#i.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#s)if(this.#r||this.#u())this.#s.cancel({revert:!0});else this.#s.cancelRetry();this.scheduleGc()}this.#i.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#u(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#l({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#s?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#s)return this.#s.continueRetry(),this.#s.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let l=this.observers.find((c)=>c.options.queryFn);if(l)this.setOptions(l.options)}let n=new AbortController,i=(l)=>{Object.defineProperty(l,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},s=()=>{let l=Wu(this.options,e),h=(()=>{let d={client:this.#a,queryKey:this.queryKey,meta:this.meta};return i(d),d})();if(this.#r=!1,this.options.persister)return this.options.persister(l,h,this);return l(h)},r=(()=>{let l={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#a,state:this.state,fetchFn:s};return i(l),l})();if((this.#t==="infinite"?Py(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#l({type:"fetch",meta:r.fetchOptions?.meta});this.#s=qu({initialPromise:e?.initialPromise,fn:r.fetchFn,onCancel:(l)=>{if(l instanceof Xu&&l.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(l,c)=>{this.#l({type:"failed",failureCount:l,error:c})},onPause:()=>{this.#l({type:"pause"})},onContinue:()=>{this.#l({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let l=await this.#s.start();if(l===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(l),this.#i.config.onSuccess?.(l,this),this.#i.config.onSettled?.(l,this.state.error,this),l}catch(l){if(l instanceof Xu){if(l.silent)return this.#s.promise;else if(l.revert){if(this.state.data===void 0)throw l;return this.state.data}}throw this.#l({type:"error",error:l}),this.#i.config.onError?.(l,this),this.#i.config.onSettled?.(this.state.data,l,this),l}finally{this.scheduleGc()}}#l(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...jd(n.data,this.options),fetchMeta:t.meta??null};case"success":let i={...n,...Fy(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?i:void 0,i;case"error":let s=t.error;return{...n,error:s,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),Ae.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#i.notify({query:this,type:"updated",action:t})})}};function jd(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Jd(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Fy(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function By(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,i=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?i??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var tp=class extends Ui{constructor(t,e){super();this.options=e,this.#t=t,this.#r=null,this.#o=Hl(),this.bindMethods(),this.setOptions(e)}#t;#e=void 0;#n=void 0;#i=void 0;#a;#s;#o;#r;#u;#l;#p;#h;#f;#c;#m=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#e.addObserver(this),Hy(this.#e,this.options))this.#d();else this.updateResult();this.#_()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return $d(this.#e,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return $d(this.#e,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#x(),this.#S(),this.#e.removeObserver(this)}setOptions(t){let e=this.options,n=this.#e;if(this.options=this.#t.defaultQueryOptions(t),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof ei(this.options.enabled,this.#e)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#b(),this.#e.setOptions(this.options),e._defaulted&&!ro(this.options,e))this.#t.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#e,observer:this});let i=this.hasListeners();if(i&&Gy(this.#e,n,this.options,e))this.#d();if(this.updateResult(),i&&(this.#e!==n||ei(this.options.enabled,this.#e)!==ei(e.enabled,this.#e)||is(this.options.staleTime,this.#e)!==is(e.staleTime,this.#e)))this.#g();let s=this.#v();if(i&&(this.#e!==n||ei(this.options.enabled,this.#e)!==ei(e.enabled,this.#e)||s!==this.#c))this.#y(s)}getOptimisticResult(t){let e=this.#t.getQueryCache().build(this.#t,t),n=this.createResult(e,t);if(XT(this,n))this.#i=n,this.#s=this.options,this.#a=this.#e.state;return n}getCurrentResult(){return this.#i}trackResult(t,e){return new Proxy(t,{get:(n,i)=>{if(this.trackProp(i),e?.(i),i==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(n,i)}})}trackProp(t){this.#m.add(t)}getCurrentQuery(){return this.#e}refetch({...t}={}){return this.fetch({...t})}fetchOptimistic(t){let e=this.#t.defaultQueryOptions(t),n=this.#t.getQueryCache().build(this.#t,e);return n.fetch().then(()=>this.createResult(n,e))}fetch(t){return this.#d({...t,cancelRefetch:t.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#i))}#d(t){this.#b();let e=this.#e.fetch(this.options,t);if(!t?.throwOnError)e=e.catch($e);return e}#g(){this.#x();let t=is(this.options.staleTime,this.#e);if(ys.isServer()||this.#i.isStale||!Fl(t))return;let n=Gu(this.#i.dataUpdatedAt,t)+1;this.#h=gs.setTimeout(()=>{if(!this.#i.isStale)this.updateResult()},n)}#v(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#e):this.options.refetchInterval)??!1}#y(t){if(this.#S(),this.#c=t,ys.isServer()||ei(this.options.enabled,this.#e)===!1||!Fl(this.#c)||this.#c===0)return;this.#f=gs.setInterval(()=>{if(this.options.refetchIntervalInBackground||ao.isFocused())this.#d()},this.#c)}#_(){this.#g(),this.#y(this.#v())}#x(){if(this.#h!==void 0)gs.clearTimeout(this.#h),this.#h=void 0}#S(){if(this.#f!==void 0)gs.clearInterval(this.#f),this.#f=void 0}createResult(t,e){let n=this.#e,i=this.options,s=this.#i,a=this.#a,r=this.#s,l=t!==n?t.state:this.#n,{state:c}=t,h={...c},d=!1,u;if(e._optimisticResults){let M=this.hasListeners(),R=!M&&Hy(t,e),O=M&&Gy(t,n,e,i);if(R||O)h={...h,...jd(c.data,t.options)};if(e._optimisticResults==="isRestoring")h.fetchStatus="idle"}let{error:p,errorUpdatedAt:y,status:S}=h;u=h.data;let g=!1;if(e.placeholderData!==void 0&&u===void 0&&S==="pending"){let M;if(s?.isPlaceholderData&&e.placeholderData===r?.placeholderData)M=s.data,g=!0;else M=typeof e.placeholderData==="function"?e.placeholderData(this.#p?.state.data,this.#p):e.placeholderData;if(M!==void 0)S="success",u=zl(s?.data,M,e),d=!0}if(e.select&&u!==void 0&&!g)if(s&&u===a?.data&&e.select===this.#u)u=this.#l;else try{this.#u=e.select,u=e.select(u),u=zl(s?.data,u,e),this.#l=u,this.#r=null}catch(M){this.#r=M}if(this.#r)p=this.#r,u=this.#l,y=Date.now(),S="error";let f=h.fetchStatus==="fetching",m=S==="pending",_=S==="error",x=m&&f,T=u!==void 0,v={status:S,fetchStatus:h.fetchStatus,isPending:m,isSuccess:S==="success",isError:_,isInitialLoading:x,isLoading:x,data:u,dataUpdatedAt:h.dataUpdatedAt,error:p,errorUpdatedAt:y,failureCount:h.fetchFailureCount,failureReason:h.fetchFailureReason,errorUpdateCount:h.errorUpdateCount,isFetched:t.isFetched(),isFetchedAfterMount:h.dataUpdateCount>l.dataUpdateCount||h.errorUpdateCount>l.errorUpdateCount,isFetching:f,isRefetching:f&&!m,isLoadingError:_&&!T,isPaused:h.fetchStatus==="paused",isPlaceholderData:d,isRefetchError:_&&T,isStale:ep(t,e),refetch:this.refetch,promise:this.#o,isEnabled:ei(e.enabled,t)!==!1};if(this.options.experimental_prefetchInRender){let M=v.data!==void 0,R=v.status==="error"&&!M,O=(W)=>{if(R)W.reject(v.error);else if(M)W.resolve(v.data)},C=()=>{let W=this.#o=v.promise=Hl();O(W)},G=this.#o;switch(G.status){case"pending":if(t.queryHash===n.queryHash)O(G);break;case"fulfilled":if(R||v.data!==G.value)C();break;case"rejected":if(!R||v.error!==G.reason)C();break}}return v}updateResult(){let t=this.#i,e=this.createResult(this.#e,this.options);if(this.#a=this.#e.state,this.#s=this.options,this.#a.data!==void 0)this.#p=this.#e;if(ro(e,t))return;this.#i=e;let n=()=>{if(!t)return!0;let{notifyOnChangeProps:i}=this.options,s=typeof i==="function"?i():i;if(s==="all"||!s&&!this.#m.size)return!0;let a=new Set(s??this.#m);if(this.options.throwOnError)a.add("error");return Object.keys(this.#i).some((r)=>{let o=r;return this.#i[o]!==t[o]&&a.has(o)})};this.#M({listeners:n()})}#b(){let t=this.#t.getQueryCache().build(this.#t,this.options);if(t===this.#e)return;let e=this.#e;if(this.#e=t,this.#n=t.state,this.hasListeners())e?.removeObserver(this),t.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#_()}#M(t){Ae.batch(()=>{if(t.listeners)this.listeners.forEach((e)=>{e(this.#i)});this.#t.getQueryCache().notify({query:this.#e,type:"observerResultsUpdated"})})}};function WT(t,e){return ei(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&ei(e.retryOnMount,t)===!1)}function Hy(t,e){return WT(t,e)||t.state.data!==void 0&&$d(t,e,e.refetchOnMount)}function $d(t,e,n){if(ei(e.enabled,t)!==!1&&is(e.staleTime,t)!=="static"){let i=typeof n==="function"?n(t):n;return i==="always"||i!==!1&&ep(t,e)}return!1}function Gy(t,e,n,i){return(t!==e||ei(i.enabled,t)===!1)&&(!n.suspense||t.state.status!=="error")&&ep(t,n)}function ep(t,e){return ei(e.enabled,t)!==!1&&t.isStaleByTime(is(e.staleTime,t))}function XT(t,e){if(!ro(t.getCurrentResult(),e))return!0;return!1}var ky=class extends Yu{#t;#e;#n;#i;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||np(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#i?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#a({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#i=qu({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(a,r)=>{this.#a({type:"failed",failureCount:a,error:r})},onPause:()=>{this.#a({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let i=this.state.status==="pending",s=!this.#i.canStart();try{if(i)e();else{if(this.#a({type:"pending",variables:t,isPaused:s}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let r=await this.options.onMutate?.(t,n);if(r!==this.state.context)this.#a({type:"pending",context:r,variables:t,isPaused:s})}let a=await this.#i.start();return await this.#n.config.onSuccess?.(a,t,this.state.context,this,n),await this.options.onSuccess?.(a,t,this.state.context,n),await this.#n.config.onSettled?.(a,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(a,null,t,this.state.context,n),this.#a({type:"success",data:a}),a}catch(a){try{await this.#n.config.onError?.(a,t,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(a,t,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,a,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,a,t,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#a({type:"error",error:a}),a}finally{this.#n.runNext(this)}}#a(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),Ae.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function np(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Gl=class extends Ui{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let i=new ky({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(i),i}add(t){this.#t.add(t);let e=Zu(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=Zu(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let i=n.indexOf(t);if(i!==-1)n.splice(i,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=Zu(t);if(typeof e==="string"){let i=this.#e.get(e)?.find((s)=>s.state.status==="pending");return!i||i===t}else return!0}runNext(t){let e=Zu(t);if(typeof e==="string")return this.#e.get(e)?.find((i)=>i!==t&&i.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){Ae.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Vu(e,n))}findAll(t={}){return this.getAll().filter((e)=>Vu(t,e))}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return Ae.batch(()=>Promise.all(t.map((e)=>e.continue().catch($e))))}};function Zu(t){return t.options.scope?.id}var ip=class extends Ui{#t;#e=void 0;#n;#i;constructor(t,e){super();this.#t=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;if(this.options=this.#t.defaultMutationOptions(t),!ro(this.options,e))this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#n,observer:this});if(e?.mutationKey&&this.options.mutationKey&&vs(e.mutationKey)!==vs(this.options.mutationKey))this.reset();else if(this.#n?.state.status==="pending")this.#n.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#n?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#s(t)}getCurrentResult(){return this.#e}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#a(),this.#s()}mutate(t,e){return this.#i=e,this.#n?.removeObserver(this),this.#n=this.#t.getMutationCache().build(this.#t,this.options),this.#n.addObserver(this),this.#n.execute(t)}#a(){let t=this.#n?.state??np();this.#e={...t,isPending:t.status==="pending",isSuccess:t.status==="success",isError:t.status==="error",isIdle:t.status==="idle",mutate:this.mutate,reset:this.reset}}#s(t){Ae.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,n=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};if(t?.type==="success"){try{this.#i.onSuccess?.(t.data,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(t.data,null,e,n,i)}catch(s){Promise.reject(s)}}else if(t?.type==="error"){try{this.#i.onError?.(t.error,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(void 0,t.error,e,n,i)}catch(s){Promise.reject(s)}}}this.listeners.forEach((e)=>{e(this.#e)})})}};var Vy=class extends Ui{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let i=e.queryKey,s=e.queryHash??Bl(i,e),a=this.get(s);if(!a)a=new zy({client:t,queryKey:i,queryHash:s,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(i)}),this.add(a);return a}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){Ae.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>ku(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>ku(t,n)):e}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var sp=class{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t={}){this.#t=t.queryCache||new Vy,this.#e=t.mutationCache||new Gl,this.#n=t.defaultOptions||{},this.#i=new Map,this.#a=new Map,this.#s=0}mount(){if(this.#s++,this.#s!==1)return;this.#o=ao.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#r=co.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#s--,this.#s!==0)return;this.#o?.(),this.#o=void 0,this.#r?.(),this.#r=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),i=n.state.data;if(i===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(is(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(i)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let i=n.data;return[e,i]})}setQueryData(t,e,n){let i=this.defaultQueryOptions({queryKey:t}),a=this.#t.get(i.queryHash)?.state.data,r=Cy(e,a);if(r===void 0)return;return this.#t.build(this,i).setData(r,{...n,manual:!0})}setQueriesData(t,e,n){return Ae.batch(()=>this.#t.findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;Ae.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return Ae.batch(()=>(n.findAll(t).forEach((i)=>{i.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},i=Ae.batch(()=>this.#t.findAll(t).map((s)=>s.cancel(n)));return Promise.all(i).then($e).catch($e)}invalidateQueries(t,e={}){return Ae.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},i=Ae.batch(()=>this.#t.findAll(t).filter((s)=>!s.isDisabled()&&!s.isStatic()).map((s)=>{let a=s.fetch(void 0,n);if(!n.throwOnError)a=a.catch($e);return s.state.fetchStatus==="paused"?Promise.resolve():a}));return Promise.all(i).then($e)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(is(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then($e).catch($e)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then($e).catch($e)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(co.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#i.set(vs(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((i)=>{if(sr(t,i.queryKey))Object.assign(n,i.defaultOptions)}),n}setMutationDefaults(t,e){this.#a.set(vs(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#a.values()],n={};return e.forEach((i)=>{if(sr(t,i.mutationKey))Object.assign(n,i.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Bl(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===oo)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var qT=Symbol.for("react.strict_mode");var YT=Symbol.for("react.consumer"),ZT=Symbol.for("react.context");var Wy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},QT=Object.assign,Xy={};function kl(t,e,n){this.props=t,this.context=e,this.refs=Xy,this.updater=n||Wy}kl.prototype.isReactComponent={};kl.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};kl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function qy(){}qy.prototype=kl.prototype;function Yy(t,e,n){this.props=t,this.context=e,this.refs=Xy,this.updater=n||Wy}var ap=Yy.prototype=new qy;ap.constructor=Yy;QT(ap,kl.prototype);ap.isPureReactComponent=!0;var ar={H:null,A:null,T:null,S:null};var rp=qT;var Qu=ar;var rr=function(t){return t={$$typeof:ZT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:YT,_context:t},t};var uo=function(t,e){return ar.H.useCallback(t,e)},or=function(t){return ar.H.useContext(t)};var xi=function(t,e){return ar.H.useEffect(t,e)};var Us=function(t){return ar.H.useRef(t)},Bn=function(t){return ar.H.useState(t)},ho=function(t,e,n){return ar.H.useSyncExternalStore(t,e,n)};var op="19.2.5";var KT=Symbol.for("react.transitional.element");function Zy(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var s in e)s!=="key"&&(n[s]=e[s])}else n=e;return e=n.ref,{$$typeof:KT,type:t,key:i,ref:e!==void 0?e:null,props:n}}var Ut=Zy,ye=Zy;var lp=rr(void 0),Vl=(t)=>{let e=or(lp);if(t)return t;if(!e)throw Error("No QueryClient set, use QueryClientProvider to set one");return e},cp=({client:t,children:e})=>(xi(()=>(t.mount(),()=>{t.unmount()}),[t]),Ut(lp.Provider,{value:t,children:e}));function JT(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var jT=rr(JT()),Qy=()=>or(jT);var Ky=(t,e,n)=>{let i=n?.state.error&&typeof t.throwOnError==="function"?lo(t.throwOnError,[n.state.error,n]):t.throwOnError;if(t.suspense||t.experimental_prefetchInRender||i){if(!e.isReset())t.retryOnMount=!1}},Jy=(t)=>{xi(()=>{t.clearReset()},[t])},jy=({result:t,errorResetBoundary:e,throwOnError:n,query:i,suspense:s})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(s&&t.data===void 0||lo(n,[t.error,i]));var $y=rr(!1),t_=()=>or($y),gI=$y.Provider;var e_=(t)=>{if(t.suspense){let n=(s)=>s==="static"?s:Math.max(s??1000,1000),i=t.staleTime;if(t.staleTime=typeof i==="function"?(...s)=>n(i(...s)):n(i),typeof t.gcTime==="number")t.gcTime=Math.max(t.gcTime,1000)}},n_=(t,e)=>t.isLoading&&t.isFetching&&!e,i_=(t,e)=>t?.suspense&&e.isPending,up=(t,e,n)=>e.fetchOptimistic(t).catch(()=>{n.clearReset()});function s_(t,e,n){let i=t_(),s=Qy(),a=Vl(n),r=a.defaultQueryOptions(t);a.getDefaultOptions().queries?._experimental_beforeQuery?.(r);let o=a.getQueryCache().get(r.queryHash);r._optimisticResults=i?"isRestoring":"optimistic",e_(r),Ky(r,s,o),Jy(s);let l=!a.getQueryCache().get(r.queryHash),[c]=Bn(()=>new e(a,r)),h=c.getOptimisticResult(r),d=!i&&t.subscribed!==!1;if(ho(uo((u)=>{let p=d?c.subscribe(Ae.batchCalls(u)):$e;return c.updateResult(),p},[c,d]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),xi(()=>{c.setOptions(r)},[r,c]),i_(r,h))throw up(r,c,s);if(jy({result:h,errorResetBoundary:s,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw h.error;if(a.getDefaultOptions().queries?._experimental_afterQuery?.(r,h),r.experimental_prefetchInRender&&!ys.isServer()&&n_(h,i))(l?up(r,c,s):o?.promise)?.catch($e).finally(()=>{c.updateResult()});return!r.notifyOnChangeProps?c.trackResult(h):h}function hp(t,e){return s_(t,tp,e)}function fp(t,e){let n=Vl(e),[i]=Bn(()=>new ip(n,t));xi(()=>{i.setOptions(t)},[i,t]);let s=ho(uo((r)=>i.subscribe(Ae.batchCalls(r)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),a=uo((r,o)=>{i.mutate(r,o).catch($e)},[i]);if(s.error&&lo(i.options.throwOnError,[s.error]))throw s.error;return{...s,mutate:a,mutateAsync:s.mutate}}var a_,$T;function tw(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function r_(t){if(typeof document>"u"||document.body===null)return;let e=tw(t),n;try{n=$T?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let i=document.getElementById("hatch-space-failure-notice");if(i===null)i=document.createElement("div"),i.id="hatch-space-failure-notice",i.setAttribute("role","alert"),Object.assign(i.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(i);i.textContent=n??e,i.hidden=!1,clearTimeout(a_),a_=setTimeout(()=>{if(i!==null)i.hidden=!0},6000)}var l_=["light","dark"],ew=["blue","green","red","purple","pink","orange","monochrome"];function dp(t,e){return typeof e==="string"&&t.includes(e)}function nw(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!dp(l_,e.colorScheme)||!dp(ew,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function pp(t){let e=t.dataset.hatchColorScheme,n=dp(l_,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function iw(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,pp(e)}var o_=!1;function c_(){if(o_||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(o_=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>pp(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=nw(e.data);if(n==null)return;iw(n,t)});pp(t)}function u_(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((i)=>i!==null&&typeof i==="object").map((i)=>({path:Array.isArray(i.path)?i.path.map(String):[],message:sw(i)}))}function h_(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function sw(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var f_=15000,aw=300000,rw=new Set([401,403,404]);function d_(t){let e=null,n=!1,i=null,s=null,a=!1,r=!1,o=null,l=null,c=new Set,h=(m)=>{for(let _ of[...c])_(m)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",u=()=>{if(l!=null)clearTimeout(l),l=null;if(n||c.size===0||!d())return;l=setTimeout(()=>{l=null,f().finally(u)},i??f_)},p=(m)=>{i=null,a=!0;let _=m.present.map(({since_ms:R,...O})=>({...O,sinceMs:R})),x={you:m.you,host:m.host,present:_},T=e,A=T!=null&&JSON.stringify(T)===JSON.stringify(x);if(!A)e=x;s=m.cursor;let v=[];if(T!=null){let R=new Map(T.present.map((C)=>[C.id,C])),O=new Map(_.map((C)=>[C.id,C]));for(let C of _)if(!R.has(C.id))v.push({type:"join",person:C});for(let C of T.present)if(!O.has(C.id))v.push({type:"leave",person:C})}let M=m.resync===!0||r;r=!1;for(let R of m.changes){if(R.call_id!=null&&t.isKnownCall(R.call_id))continue;M=!0,v.push({type:"change",by:R.by,atMs:R.at_ms})}if(M)t.refresh();if(v.length===0&&!A)h();for(let R of v)h(R)},y=()=>(n=!0,e=null,h(),null),S=()=>{if(i=Math.min((i??f_)*2,aw),s=null,r=a,e!=null)e=null,h();return null},g=async()=>{let m=new URL(globalThis.location?.href??"https://hatch.invalid/");m.hash="",m.search="";let _=new URL(s==null?"./_viewer":`./_viewer/${encodeURIComponent(s)}`,m),x;try{x=await globalThis.fetch(_.toString(),{headers:{accept:"application/json"}})}catch{return e}let T=await x.json().catch(()=>null);if(x.ok&&T?.ok!==!0)return y();if(!x.ok){let A=T?.error?.code;if(typeof A!=="string")return e;if(rw.has(x.status))return a?S():y();if(A==="peer_operation_unavailable")return S();return e}return p(T?.result),e},f=()=>{if(n)return Promise.resolve(null);return o??=g().catch(()=>e).finally(()=>{o=null}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(c.size>0&&d())f().finally(u);else u()});return{get:f,current:()=>e,subscribe(m){if(c.add(m),c.size===1)f().finally(u);return()=>{c.delete(m),u()}}}}class Os extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,i=!1,s,a=[],r=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=i,this.code=s,this.issues=a,this.detail=r,this.name="SpaceActionError"}}var ow=new Set([400,401,403,404,409,413,415,422]),lw=3,cw=1000,p_=30000,yp=!0;function uw(t,e){if(e instanceof Os&&ow.has(e.status))return!1;return e instanceof Os&&e.retrySafe&&t<lw}function hw(t,e){let n=Math.min(p_,cw*2**t);return(e instanceof Os&&e.retryAfterMs!=null?Math.min(p_,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var ni=new sp({mutationCache:new Gl({onSuccess:(t,e,n,i)=>{if(i.meta?.skipAutoInvalidate===!0)return;if(i.options.onSuccess===void 0&&i.options.onSettled===void 0)C_("all"),Xl();else Xl({refetchType:"none"})},onError:(t,e,n,i)=>{if(yp&&i.options.onError===void 0&&i.options.onSettled===void 0)r_(t)}}),defaultOptions:{queries:{retry:uw,retryDelay:hw,staleTime:30000,refetchOnWindowFocus:!1}}});ni.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)ni.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});ni.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)ni.getQueryCache().remove(t.query)});var m_="__hatchAuditSettle";function fw(t=ni){if(typeof window>"u")return;let e=window;if(typeof e[m_]==="function")return;e[m_]=()=>t.isFetching()+t.isMutating()}fw();c_();var dw="hatch:space:query-invalidated",pw="hatch:space-action-auth-refresh-required",mw="hatch:space-action-auth-refresh-result",gw="hatch:space-unavailable",w_="space_unavailable",vw=["notary_missing","notary_expired","notary_invalid","credential_stale"],yw=1e4,A_=1000,R_=30000,_w=30000;function xw(t){return typeof t==="object"&&t!=null&&t.type===dw}function Sw(t){return vw.includes(t)}function bw(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return Sw(e.code)}function g_(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===w_}function v_(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:pw,reason:t,requestId:e},"*"),!0}function Mw(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:gw,reason:w_,actionCallId:t},"*"),!0}function Ew(t,e){return typeof t==="object"&&t!=null&&t.type===mw&&t.requestId===e}function Tw(){return`refresh-${L_()}`}function ww(t){let e=Tw(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return v_(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((i,s)=>{let a=n.setTimeout(()=>{r(),s(Error("space action auth refresh timed out"))},yw),r=()=>{n.clearTimeout(a),n.removeEventListener("message",o)},o=(l)=>{if(l.source!==n.parent)return;if(!Ew(l.data,e))return;if(r(),l.data.ok===!0){i(l.data);return}let c=typeof l.data.error==="string"&&l.data.error.length>0?l.data.error:"space action auth refresh failed";s(Error(c))};if(n.addEventListener("message",o),!v_(t,e))r(),s(Error("space action auth refresh is unavailable"))})}function Aw(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",i=null;try{i=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(i==null||i.length===0)return null;try{let s=new URL(t,n);return s.searchParams.set("viewer_assertion",i),s.toString()}catch{return null}}function Rw(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var fo=new Map,Ju=new Map,mp=!1,Wl=[];function ql(){return Date.now()}function _p(t){let e=t-_w;while(!0){let n=Wl[0];if(n==null||n.tsMs>=e)break;Wl.shift()}}function Cw(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function y_(t,e){if(e.length>t.length)return!1;return e.every((n,i)=>Cw(n,t[i]))}function Nw(t,e){return y_(t,e)||y_(e,t)}function Dw(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function C_(t){let e=ql();_p(e),Wl.push({target:t,tsMs:e})}function __(t,e){let n=ql();return _p(n),Wl.some((i)=>i.tsMs>=e&&(i.target==="all"||Nw(t,i.target)))}function x_(t){let e=ql();return _p(e),Wl.some((n)=>n.tsMs>=t)}function Lw(t){let e=ql();if(fo.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(fo.get(t)===e)fo.delete(t)},R_)}function Uw(t){let e=ql();for(let[n,i]of Ju)if(e-i>R_*2)Ju.delete(n);Ju.set(t,e)}function S_(t){if(mp)return;mp=!0,ni.cancelQueries(),Mw(t)}function Ku(){if(!mp)return;throw new Os("Space is no longer available",404)}function Ow(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function Iw(t,e,n){let i=n==null?void 0:fo.get(n);if(i==null){b_(t,e);return}if(__(e,i))return;window.setTimeout(()=>{if(__(e,i))return;b_(t,e)},A_)}function Pw(t,e){let n=e==null?void 0:fo.get(e);if(n==null){gp(t);return}if(x_(n))return;window.setTimeout(()=>{if(x_(n))return;gp(t)},A_)}var Xl=ni.invalidateQueries.bind(ni);ni.invalidateQueries=(...t)=>{let e=Dw(t);if(e!=null)C_(e);return Xl(...t)};function b_(t,e){if(t===ni)return Xl({queryKey:e});return t.invalidateQueries({queryKey:e})}function gp(t){if(t===ni)return Xl();return t.invalidateQueries()}var M_=!1;function Fw(t=ni){if(M_||typeof window>"u")return;M_=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!xw(e.data))return;let n=Ow(e.data);if(n!=null)Uw(n);let i=Rw(e.data);if(i==null)return;if(i.length===0){Pw(t,n);return}for(let s of i)Iw(t,s,n)})}Fw();var Bw="./actions";function zw(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function N_(t={}){let e=t.endpoint??zw(Bw),n=t.fetch??globalThis.fetch,i=(a,r,o,l)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":l},body:JSON.stringify({action:a,args:r??{},actionCallId:l})}),s=async(a,r)=>{let o=await a.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${r} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(a,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let o=async(l)=>{Ku();let c=L_();Lw(c);let h=await i(r,l,e,c);if(!h.ok){let d=await T_(h);if(h.status===404&&g_(d))S_(c),Ku();if(bw(d)){let u=await ww(d.error.code);if(!("retrySafe"in d)||d.retrySafe!==!0)throw new Os("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=Aw(e,u.iframeSrc);if(p==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);Ku();let y=await i(r,l,p,c);if(!y.ok){let S=await T_(y);if(y.status===404&&g_(S))S_(c),Ku();throw E_(r,"failed after auth refresh",y,S)}return s(y,r)}throw E_(r,"failed",h,d)}return s(h,r)};return(l)=>o(l).catch((c)=>{if(!yp||c instanceof Os)throw c;throw new Os(vp,0,void 0,!1,void 0,[],String(c))})}})}function E_(t,e,n,i){let s=u_(i),a=Xw(t,e,n.status,i);return new Os(!yp?Vw(i,a):s.length>0?h_(s):Ww(n.status,i),n.status,Zw(n),Hw(i),Sp(i),s,a)}function Hw(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var Gw="Something went wrong. Please try again.",kw="The app is busy right now. Please try again in a moment.",vp="The app could not confirm the result. Reload to check your changes before trying again.",xp=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function Vw(t,e){let n=D_(t),i=Sp(t);return i!==void 0&&xp.has(i)&&n!==void 0&&n.length>0?n:e}function Ww(t,e){let n=D_(e),i=Sp(e);if(i!==void 0&&xp.has(i)&&n!==void 0&&n.length>0)return n;if(i==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(i==="action_outcome_unknown")return vp;if(n!==void 0&&/^response validation failed\b/.test(n))return vp;if(t<502&&n!==void 0&&Yw(n))return n;return t===429||t>=502?kw:Gw}function Xw(t,e,n,i){let s=typeof i==="string"?i:JSON.stringify(i??null);return`action ${t} ${e}: ${n} ${s}`}function D_(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var qw=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function Yw(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!qw.test(t)}function Sp(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&xp.has(n)?n:void 0}function Zw(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let i=Date.parse(e);if(Number.isFinite(i))return Math.max(0,i-Date.now());return}async function T_(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function L_(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var CP=d_({isKnownCall:(t)=>fo.has(t)||Ju.has(t),refresh:()=>{gp(ni)}});function ZM(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ZM)}catch(t){console.error(t)}}function Mp(t,e){var n=t.length;t.push(e);t:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<ju(s,e))t[i]=e,t[n]=s,n=i;else break t}}function _s(t){return t.length===0?null:t[0]}function nh(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>ju(o,n))l<s&&0>ju(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>ju(c,n))t[i]=c,t[l]=n,i=l;else break t}}return e}function ju(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var ss=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Ep=performance,ss=function(){return Ep.now()};else $u=Date,Tp=$u.now(),ss=function(){return $u.now()-Tp};var Ep,$u,Tp,Is=[],_a=[],Qw=1,Oi=null,Yn=3,wp=!1,Yl=!1,Zl=!1,Rp=!1,O_=typeof setTimeout==="function"?setTimeout:null,I_=typeof clearTimeout==="function"?clearTimeout:null,U_=typeof setImmediate<"u"?setImmediate:null;function th(t){for(var e=_s(_a);e!==null;){if(e.callback===null)nh(_a);else if(e.startTime<=t)nh(_a),e.sortIndex=e.expirationTime,Mp(Is,e);else break;e=_s(_a)}}function Cp(t){if(Zl=!1,th(t),!Yl)if(_s(Is)!==null)Yl=!0,mo||(mo=!0,po());else{var e=_s(_a);e!==null&&Np(Cp,e.startTime-t)}}var mo=!1,Ql=-1,P_=5,F_=-1;function B_(){return Rp?!0:lr.unstable_now()-F_<P_?!1:!0}function bp(){if(Rp=!1,mo){var t=lr.unstable_now();F_=t;var e=!0;try{t:{Yl=!1,Zl&&(Zl=!1,I_(Ql),Ql=-1),wp=!0;var n=Yn;try{e:{th(t);for(Oi=_s(Is);Oi!==null&&!(Oi.expirationTime>t&&B_());){var i=Oi.callback;if(typeof i==="function"){Oi.callback=null,Yn=Oi.priorityLevel;var s=i(Oi.expirationTime<=t);if(t=lr.unstable_now(),typeof s==="function"){Oi.callback=s,th(t),e=!0;break e}Oi===_s(Is)&&nh(Is),th(t)}else nh(Is);Oi=_s(Is)}if(Oi!==null)e=!0;else{var a=_s(_a);a!==null&&Np(Cp,a.startTime-t),e=!1}}break t}finally{Oi=null,Yn=n,wp=!1}e=void 0}}finally{e?po():mo=!1}}}var po;if(typeof U_==="function")po=function(){U_(bp)};else if(typeof MessageChannel<"u")eh=new MessageChannel,Ap=eh.port2,eh.port1.onmessage=bp,po=function(){Ap.postMessage(null)};else po=function(){O_(bp,0)};var eh,Ap;function Np(t,e){Ql=O_(function(){t(lr.unstable_now())},e)}var ih=5,sh=1,ah=4,cr=3,z_=null,rh=2,oh=function(t){t.callback=null},H_=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P_=0<t?Math.floor(1000/t):5},lh=function(){return Yn},G_=function(t){switch(Yn){case 1:case 2:case 3:var e=3;break;default:e=Yn}var n=Yn;Yn=e;try{return t()}finally{Yn=n}},ch=function(){Rp=!0},k_=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Yn;Yn=t;try{return e()}finally{Yn=n}},ur=function(t,e,n){var i=lr.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5000}return s=n+s,t={id:Qw++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,Mp(_a,t),_s(Is)===null&&t===_s(_a)&&(Zl?(I_(Ql),Ql=-1):Zl=!0,Np(Cp,n-i))):(t.sortIndex=s,Mp(Is,t),Yl||wp||(Yl=!0,mo||(mo=!0,po()))),t},uh=B_,V_=function(t){var e=Yn;return function(){var n=Yn;Yn=e;try{return t.apply(this,arguments)}finally{Yn=n}}};function W_(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(W_)}catch(t){console.error(t)}}function Kw(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xa(){}var Jw={d:{f:xa,r:function(){throw Error(Kw(522))},D:xa,C:xa,L:xa,m:xa,X:xa,S:xa,M:xa},p:0,findDOMNode:null};var Dp=Jw;W_();function it(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function $w(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Bc(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function pS(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function mS(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function X_(t){if(Bc(t)!==t)throw Error(it(188))}function tA(t){var e=t.alternate;if(!e){if(e=Bc(t),e===null)throw Error(it(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return X_(s),t;if(a===i)return X_(s),e;a=a.sibling}throw Error(it(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(it(189))}}if(n.alternate!==i)throw Error(it(190))}if(n.tag!==3)throw Error(it(188));return n.stateNode.current===n?t:e}function gS(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=gS(t),e!==null)return e;t=t.sibling}return null}var Ve=Object.assign,eA=Symbol.for("react.element"),hh=Symbol.for("react.transitional.element"),nc=Symbol.for("react.portal"),So=Symbol.for("react.fragment"),vS=Symbol.for("react.strict_mode"),um=Symbol.for("react.profiler"),yS=Symbol.for("react.consumer"),Vs=Symbol.for("react.context"),o0=Symbol.for("react.forward_ref"),hm=Symbol.for("react.suspense"),fm=Symbol.for("react.suspense_list"),l0=Symbol.for("react.memo"),Sa=Symbol.for("react.lazy"),dm=Symbol.for("react.activity"),nA=Symbol.for("react.memo_cache_sentinel"),q_=Symbol.iterator;function Kl(t){if(t===null||typeof t!=="object")return null;return t=q_&&t[q_]||t["@@iterator"],typeof t==="function"?t:null}var iA=Symbol.for("react.client.reference");function pm(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===iA?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case So:return"Fragment";case um:return"Profiler";case vS:return"StrictMode";case hm:return"Suspense";case fm:return"SuspenseList";case dm:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case nc:return"Portal";case Vs:return t.displayName||"Context";case yS:return(t._context.displayName||"Context")+".Consumer";case o0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case l0:return e=t.displayName||null,e!==null?e:pm(t.type)||"Memo";case Sa:e=t._payload,t=t._init;try{return pm(t(e))}catch(n){}}return null}var ic=Array.isArray,Yt=Qu,be=Dp,vr={pending:!1,data:null,method:null,action:null},mm=[],bo=-1;function Es(t){return{current:t}}function Ln(t){0>bo||(t.current=mm[bo],mm[bo]=null,bo--)}function He(t,e){bo++,mm[bo]=t.current,t.current=e}var Ms=Es(null),Ec=Es(null),La=Es(null),Gh=Es(null);function kh(t,e){switch(He(La,e),He(Ec,t),He(Ms,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?Jx(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Jx(e),t=FM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ln(Ms),He(Ms,t)}function Ho(){Ln(Ms),Ln(Ec),Ln(La)}function gm(t){t.memoizedState!==null&&He(Gh,t);var e=Ms.current,n=FM(e,t.type);e!==n&&(He(Ec,t),He(Ms,n))}function Vh(t){Ec.current===t&&(Ln(Ms),Ln(Ec)),Gh.current===t&&(Ln(Gh),Ic._currentValue=vr)}var Lp,Y_;function fr(t){if(Lp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Lp=e&&e[1]||"",Y_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lp+t+Y_}var Up=!1;function Op(t,e){if(!t||Up)return"";Up=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var u=p}Reflect.construct(t,[],d)}else{try{d.call()}catch(p){u=p}t.call(d.prototype)}}else{try{throw Error()}catch(p){u=p}(d=t())&&typeof d.catch==="function"&&d.catch(function(){})}}catch(p){if(p&&u&&typeof p.stack==="string")return[p.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var h=`
`+l[i].replace(" at new "," at ");return t.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",t.displayName)),h}while(1<=i&&0<=s);break}}}finally{Up=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?fr(n):""}function sA(t,e){switch(t.tag){case 26:case 27:case 5:return fr(t.type);case 16:return fr("Lazy");case 13:return t.child!==e&&e!==null?fr("Suspense Fallback"):fr("Suspense");case 19:return fr("SuspenseList");case 0:case 15:return Op(t.type,!1);case 11:return Op(t.type.render,!1);case 1:return Op(t.type,!0);case 31:return fr("Activity");default:return""}}function Z_(t){try{var e="",n=null;do e+=sA(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var vm=Object.prototype.hasOwnProperty,c0=ur,Ip=oh,aA=uh,rA=ch,Ti=ss,oA=lh,_S=sh,xS=rh,Wh=cr,lA=ah,SS=ih,cA=void 0,uA=void 0,zc=null,wi=null;function Aa(t){if(typeof cA==="function"&&uA(t),wi&&typeof wi.setStrictMode==="function")try{wi.setStrictMode(zc,t)}catch(e){}}var Ai=Math.clz32?Math.clz32:dA,{log:hA,LN2:fA}=Math;function dA(t){return t>>>=0,t===0?32:31-(hA(t)/fA|0)|0}var fh=256,dh=262144,ph=4194304;function dr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function vf(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var s=0,a=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=dr(i):(r&=o,r!==0?s=dr(r):n||(n=o&~t,n!==0&&(s=dr(n))))):(o=i&~a,o!==0?s=dr(o):r!==0?s=dr(r):n||(n=i&~t,n!==0&&(s=dr(n)))),s===0?0:e!==0&&e!==s&&(e&a)===0&&(a=s&-s,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:s}function Hc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function pA(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bS(){var t=ph;return ph<<=1,(ph&62914560)===0&&(ph=4194304),t}function Pp(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function yf(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function mA(t,e,n,i,s,a){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:o,expirationTimes:l,hiddenUpdates:c}=t;for(n=r&~n;0<n;){var h=31-Ai(n),d=1<<h;o[h]=0,l[h]=-1;var u=c[h];if(u!==null)for(c[h]=null,h=0;h<u.length;h++){var p=u[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&MS(t,i,0),a!==0&&s===0&&t.tag!==0&&(t.suspendedLanes|=a&~(r&~e))}function MS(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Ai(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function ES(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ai(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}function TS(t,e){var n=e&-e;return n=(n&42)!==0?1:wS(n),(n&(t.suspendedLanes|e))!==0?0:n}function wS(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function u0(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function AS(){var t=be.p;if(t!==0)return t;return t=window.event,t===void 0?32:qM(t.type)}function Q_(t,e){var n=be.p;try{return be.p=t,e()}finally{be.p=n}}var Va=Math.random().toString(36).slice(2),Hn="__reactFiber$"+Va,pi="__reactProps$"+Va,Gc="__reactContainer$"+Va,ym="__reactEvents$"+Va,gA="__reactListeners$"+Va,vA="__reactHandles$"+Va,K_="__reactResources$"+Va,kc="__reactMarker$"+Va;function h0(t){delete t[Hn],delete t[pi],delete t[ym],delete t[gA],delete t[vA]}function Mo(t){var e=t[Hn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Gc]||n[Hn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=nS(t);t!==null;){if(n=t[Hn])return n;t=nS(t)}return e}t=n,n=t.parentNode}return null}function Jo(t){if(t=t[Hn]||t[Gc]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function sc(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(it(33))}function Uo(t){var e=t[K_];return e||(e=t[K_]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Dn(t){t[kc]=!0}var RS=new Set,CS={};function Cr(t,e){Go(t,e),Go(t+"Capture",e)}function Go(t,e){CS[t]=e;for(t=0;t<e.length;t++)RS.add(e[t])}var yA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),J_={},j_={};function _A(t){if(vm.call(j_,t))return!0;if(vm.call(J_,t))return!1;if(yA.test(t))return j_[t]=!0;return J_[t]=!0,!1}function Th(t,e,n){if(_A(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function mh(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Ps(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Pi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function NS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function xA(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get==="function"&&typeof i.set==="function"){var{get:s,set:a}=i;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function _m(t){if(!t._valueTracker){var e=NS(t)?"checked":"value";t._valueTracker=xA(t,e,""+t[e])}}function DS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=NS(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Xh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var SA=/[\n"\\]/g;function zi(t){return t.replace(SA,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function xm(t,e,n,i,s,a,r,o){if(t.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.type=r:t.removeAttribute("type"),e!=null)if(r==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Pi(e)}else t.value!==""+Pi(e)&&(t.value=""+Pi(e));else r!=="submit"&&r!=="reset"||t.removeAttribute("value");e!=null?Sm(t,r,Pi(e)):n!=null?Sm(t,r,Pi(n)):i!=null&&t.removeAttribute("value"),s==null&&a!=null&&(t.defaultChecked=!!a),s!=null&&(t.checked=s&&typeof s!=="function"&&typeof s!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.name=""+Pi(o):t.removeAttribute("name")}function LS(t,e,n,i,s,a,r,o){if(a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&typeof a!=="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!==void 0&&e!==null)){_m(t);return}n=n!=null?""+Pi(n):"",e=e!=null?""+Pi(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:s,i=typeof i!=="function"&&typeof i!=="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(t.name=r),_m(t)}function Sm(t,e,n){e==="number"&&Xh(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Oo(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{n=""+Pi(n),e=null;for(s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function US(t,e,n){if(e!=null&&(e=""+Pi(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Pi(n):""}function OS(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(it(92));if(ic(i)){if(1<i.length)throw Error(it(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Pi(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),_m(t)}function ko(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var bA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $_(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!=="number"||n===0||bA.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function IS(t,e,n){if(e!=null&&typeof e!=="object")throw Error(it(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var s in e)i=e[s],e.hasOwnProperty(s)&&n[s]!==i&&$_(t,s,i)}else for(var a in e)e.hasOwnProperty(a)&&$_(t,a,e[a])}function f0(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var MA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),EA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wh(t){return EA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ws(){}var bm=null;function d0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Eo=null,Io=null;function tx(t){var e=Jo(t);if(e&&(t=e.stateNode)){var n=t[pi]||null;t:switch(t=e.stateNode,e.type){case"input":if(xm(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+zi(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=i[pi]||null;if(!s)throw Error(it(90));xm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&DS(i)}break t;case"textarea":US(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Oo(t,!!n.multiple,e,!1)}}}var Fp=!1;function PS(t,e,n){if(Fp)return t(e,n);Fp=!0;try{var i=t(e);return i}finally{if(Fp=!1,Eo!==null||Io!==null){if(Nf(),Eo&&(e=Eo,t=Io,Io=Eo=null,tx(e),t))for(e=0;e<t.length;e++)tx(t[e])}}}function Tc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[pi]||null;if(i===null)return null;n=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(it(231,e,typeof n));return n}var Qs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mm=!1;if(Qs)try{pr={},Object.defineProperty(pr,"passive",{get:function(){Mm=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch(t){Mm=!1}var pr,Ra=null,p0=null,Ah=null;function FS(){if(Ah)return Ah;var t,e=p0,n=e.length,i,s="value"in Ra?Ra.value:Ra.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return Ah=s.slice(t,1<i?1-i:void 0)}function Rh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function gh(){return!0}function ex(){return!1}function mi(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?gh:ex,this.isPropagationStopped=ex,this}return Ve(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gh)},persist:function(){},isPersistent:gh}),e}var Nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_f=mi(Nr),Vc=Ve({},Nr,{view:0,detail:0}),TA=mi(Vc),Bp,zp,Jl,xf=Ve({},Vc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:m0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==Jl&&(Jl&&t.type==="mousemove"?(Bp=t.screenX-Jl.screenX,zp=t.screenY-Jl.screenY):zp=Bp=0,Jl=t),Bp},movementY:function(t){return"movementY"in t?t.movementY:zp}}),nx=mi(xf),wA=Ve({},xf,{dataTransfer:0}),AA=mi(wA),RA=Ve({},Vc,{relatedTarget:0}),Hp=mi(RA),CA=Ve({},Nr,{animationName:0,elapsedTime:0,pseudoElement:0}),NA=mi(CA),DA=Ve({},Nr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),LA=mi(DA),UA=Ve({},Nr,{data:0}),ix=mi(UA),OA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},PA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function FA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=PA[t])?!!e[t]:!1}function m0(){return FA}var BA=Ve({},Vc,{key:function(t){if(t.key){var e=OA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Rh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?IA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:m0,charCode:function(t){return t.type==="keypress"?Rh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Rh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),zA=mi(BA),HA=Ve({},xf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sx=mi(HA),GA=Ve({},Vc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:m0}),kA=mi(GA),VA=Ve({},Nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),WA=mi(VA),XA=Ve({},xf,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),qA=mi(XA),YA=Ve({},Nr,{newState:0,oldState:0}),ZA=mi(YA),QA=[9,13,27,32],g0=Qs&&"CompositionEvent"in window,hc=null;Qs&&"documentMode"in document&&(hc=document.documentMode);var KA=Qs&&"TextEvent"in window&&!hc,BS=Qs&&(!g0||hc&&8<hc&&11>=hc),ax=String.fromCharCode(32),rx=!1;function zS(t,e){switch(t){case"keyup":return QA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function HS(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var To=!1;function JA(t,e){switch(t){case"compositionend":return HS(e);case"keypress":if(e.which!==32)return null;return rx=!0,ax;case"textInput":return t=e.data,t===ax&&rx?null:t;default:return null}}function jA(t,e){if(To)return t==="compositionend"||!g0&&zS(t,e)?(t=FS(),Ah=p0=Ra=null,To=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return BS&&e.locale!=="ko"?null:e.data;default:return null}}var $A={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ox(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!$A[t.type]:e==="textarea"?!0:!1}function GS(t,e,n,i){Eo?Io?Io.push(i):Io=[i]:Eo=i,e=uf(e,"onChange"),0<e.length&&(n=new _f("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var fc=null,wc=null;function tR(t){UM(t,0)}function Sf(t){var e=sc(t);if(DS(e))return t}function lx(t,e){if(t==="change")return e}var kS=!1;if(Qs){if(Qs){if(rc="oninput"in document,!rc)Ch=document.createElement("div"),Ch.setAttribute("oninput","return;"),rc=typeof Ch.oninput==="function";ac=rc}else ac=!1;kS=ac&&(!document.documentMode||9<document.documentMode)}var ac,rc,Ch;function cx(){fc&&(fc.detachEvent("onpropertychange",VS),wc=fc=null)}function VS(t){if(t.propertyName==="value"&&Sf(wc)){var e=[];GS(e,wc,t,d0(t)),PS(tR,e)}}function eR(t,e,n){t==="focusin"?(cx(),fc=e,wc=n,fc.attachEvent("onpropertychange",VS)):t==="focusout"&&cx()}function nR(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Sf(wc)}function iR(t,e){if(t==="click")return Sf(e)}function sR(t,e){if(t==="input"||t==="change")return Sf(e)}function aR(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ri=typeof Object.is==="function"?Object.is:aR;function Ac(t,e){if(Ri(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!vm.call(e,s)||!Ri(t[s],e[s]))return!1}return!0}function ux(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hx(t,e){var n=ux(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=ux(n)}}function WS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?WS(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function XS(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Xh(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(i){n=!1}if(n)t=e.contentWindow;else break;e=Xh(t.document)}return e}function v0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var rR=Qs&&"documentMode"in document&&11>=document.documentMode,wo=null,Em=null,dc=null,Tm=!1;function fx(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Tm||wo==null||wo!==Xh(i)||(i=wo,("selectionStart"in i)&&v0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),dc&&Ac(dc,i)||(dc=i,i=uf(Em,"onSelect"),0<i.length&&(e=new _f("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=wo)))}function hr(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ao={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionrun:hr("Transition","TransitionRun"),transitionstart:hr("Transition","TransitionStart"),transitioncancel:hr("Transition","TransitionCancel"),transitionend:hr("Transition","TransitionEnd")},Gp={},qS={};Qs&&(qS=document.createElement("div").style,("AnimationEvent"in window)||(delete Ao.animationend.animation,delete Ao.animationiteration.animation,delete Ao.animationstart.animation),("TransitionEvent"in window)||delete Ao.transitionend.transition);function Dr(t){if(Gp[t])return Gp[t];if(!Ao[t])return t;var e=Ao[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in qS)return Gp[t]=e[n];return t}var YS=Dr("animationend"),ZS=Dr("animationiteration"),QS=Dr("animationstart"),oR=Dr("transitionrun"),lR=Dr("transitionstart"),cR=Dr("transitioncancel"),KS=Dr("transitionend"),JS=new Map,wm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wm.push("scrollEnd");function os(t,e){JS.set(t,e),Cr(e,[t])}var qh=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},Ii=[],Ro=0,y0=0;function bf(){for(var t=Ro,e=y0=Ro=0;e<t;){var n=Ii[e];Ii[e++]=null;var i=Ii[e];Ii[e++]=null;var s=Ii[e];Ii[e++]=null;var a=Ii[e];if(Ii[e++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&jS(n,s,a)}}function Mf(t,e,n,i){Ii[Ro++]=t,Ii[Ro++]=e,Ii[Ro++]=n,Ii[Ro++]=i,y0|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function _0(t,e,n,i){return Mf(t,e,n,i),Yh(t)}function Lr(t,e){return Mf(t,null,null,e),Yh(t)}function jS(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=t.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(s=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,s&&e!==null&&(s=31-Ai(n),t=a.hiddenUpdates,i=t[s],i===null?t[s]=[e]:i.push(e),e.lane=n|536870912),a):null}function Yh(t){if(50<bc)throw bc=0,Ym=null,Error(it(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Co={};function uR(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(t,e,n,i){return new uR(t,e,n,i)}function x0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function qs(t,e){var n=t.alternate;return n===null?(n=Mi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function $S(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Nh(t,e,n,i,s,a){var r=0;if(i=t,typeof t==="function")x0(t)&&(r=1);else if(typeof t==="string")r=gC(t,n,Ms.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case dm:return t=Mi(31,n,e,s),t.elementType=dm,t.lanes=a,t;case So:return yr(n.children,s,a,e);case vS:r=8,s|=24;break;case um:return t=Mi(12,n,e,s|2),t.elementType=um,t.lanes=a,t;case hm:return t=Mi(13,n,e,s),t.elementType=hm,t.lanes=a,t;case fm:return t=Mi(19,n,e,s),t.elementType=fm,t.lanes=a,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case Vs:r=10;break t;case yS:r=9;break t;case o0:r=11;break t;case l0:r=14;break t;case Sa:r=16,i=null;break t}r=29,n=Error(it(130,t===null?"null":typeof t,"")),i=null}return e=Mi(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function yr(t,e,n,i){return t=Mi(7,t,i,e),t.lanes=n,t}function kp(t,e,n){return t=Mi(6,t,null,e),t.lanes=n,t}function tb(t){var e=Mi(18,null,null,0);return e.stateNode=t,e}function Vp(t,e,n){return e=Mi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var dx=new WeakMap;function Hi(t,e){if(typeof t==="object"&&t!==null){var n=dx.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:Z_(e)},dx.set(t,e),e}return{value:t,source:e,stack:Z_(e)}}var No=[],Do=0,Zh=null,Rc=0,Fi=[],Bi=0,za=null,xs=1,Ss="";function Gs(t,e){No[Do++]=Rc,No[Do++]=Zh,Zh=t,Rc=e}function eb(t,e,n){Fi[Bi++]=xs,Fi[Bi++]=Ss,Fi[Bi++]=za,za=t;var i=xs;t=Ss;var s=32-Ai(i)-1;i&=~(1<<s),n+=1;var a=32-Ai(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,xs=1<<32-Ai(e)+s|n<<s|i,Ss=a+t}else xs=1<<a|n<<s|i,Ss=t}function S0(t){t.return!==null&&(Gs(t,1),eb(t,1,0))}function b0(t){for(;t===Zh;)Zh=No[--Do],No[Do]=null,Rc=No[--Do],No[Do]=null;for(;t===za;)za=Fi[--Bi],Fi[Bi]=null,Ss=Fi[--Bi],Fi[Bi]=null,xs=Fi[--Bi],Fi[Bi]=null}function nb(t,e){Fi[Bi++]=xs,Fi[Bi++]=Ss,Fi[Bi++]=za,xs=e.id,Ss=e.overflow,za=t}var Gn=null,ke=null,ge=!1,Ua=null,Gi=!1,Am=Error(it(519));function Ha(t){var e=Error(it(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Cc(Hi(e,t)),Am}function px(t){var{stateNode:e,type:n,memoizedProps:i}=t;switch(e[Hn]=t,e[pi]=i,n){case"dialog":le("cancel",e),le("close",e);break;case"iframe":case"object":case"embed":le("load",e);break;case"video":case"audio":for(n=0;n<Uc.length;n++)le(Uc[n],e);break;case"source":le("error",e);break;case"img":case"image":case"link":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"input":le("invalid",e),LS(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":le("invalid",e);break;case"textarea":le("invalid",e),OS(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||PM(e.textContent,n)?(i.popover!=null&&(le("beforetoggle",e),le("toggle",e)),i.onScroll!=null&&le("scroll",e),i.onScrollEnd!=null&&le("scrollend",e),i.onClick!=null&&(e.onclick=Ws),e=!0):e=!1,e||Ha(t,!0)}function mx(t){for(Gn=t.return;Gn;)switch(Gn.tag){case 5:case 31:case 13:Gi=!1;return;case 27:case 3:Gi=!0;return;default:Gn=Gn.return}}function go(t){if(t!==Gn)return!1;if(!ge)return mx(t),ge=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||t0(t.type,t.memoizedProps);n=!n}if(n&&ke&&Ha(t),mx(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(it(317));ke=eS(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(it(317));ke=eS(t)}else e===27?(e=ke,Wa(t.type)?(t=s0,s0=null,ke=t):ke=e):ke=Gn?Wi(t.stateNode.nextSibling):null;return!0}function Er(){ke=Gn=null,ge=!1}function Wp(){var t=Ua;return t!==null&&(fi===null?fi=t:fi.push.apply(fi,t),Ua=null),t}function Cc(t){Ua===null?Ua=[t]:Ua.push(t)}var Rm=Es(null),Ur=null,Xs=null;function Ma(t,e,n){He(Rm,e._currentValue),e._currentValue=n}function Ys(t){t._currentValue=Rm.current,Ln(Rm)}function Cm(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Nm(t,e,n,i){var s=t.child;s!==null&&(s.return=t);for(;s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<e.length;l++)if(o.context===e[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Cm(a.return,n,t),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(it(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Cm(r,n,t),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function jo(t,e,n,i){t=null;for(var s=e,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(it(387));if(r=r.memoizedProps,r!==null){var o=s.type;Ri(s.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(s===Gh.current){if(r=s.alternate,r===null)throw Error(it(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(t!==null?t.push(Ic):t=[Ic])}s=s.return}t!==null&&Nm(e,t,n,i),e.flags|=262144}function Qh(t){for(t=t.firstContext;t!==null;){if(!Ri(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Ur=t,Xs=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function kn(t){return ib(Ur,t)}function vh(t,e){return Ur===null&&Tr(t),ib(t,e)}function ib(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Xs===null){if(t===null)throw Error(it(308));Xs=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Xs=Xs.next=e;return n}var hR=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},fR=ur,dR=cr,gn={$$typeof:Vs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function M0(){return{controller:new hR,data:new Map,refCount:0}}function Wc(t){t.refCount--,t.refCount===0&&fR(dR,function(){t.controller.abort()})}var pc=null,Dm=0,Vo=0,Po=null;function pR(t,e){if(pc===null){var n=pc=[];Dm=0,Vo=Z0(),Po={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Dm++,e.then(gx,gx),e}function gx(){if(--Dm===0&&pc!==null){Po!==null&&(Po.status="fulfilled");var t=pc;pc=null,Vo=0,Po=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function mR(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var s=0;s<n.length;s++)(0,n[s])(e)},function(s){i.status="rejected",i.reason=s;for(s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var vx=Yt.S;Yt.S=function(t,e){pM=Ti(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&pR(t,e),vx!==null&&vx(t,e)};var _r=Es(null);function E0(){var t=_r.current;return t!==null?t:Fe.pooledCache}function Dh(t,e){e===null?He(_r,_r.current):He(_r,e.pool)}function sb(){var t=E0();return t===null?null:{parent:gn._currentValue,pool:t}}var $o=Error(it(460)),T0=Error(it(474)),Ef=Error(it(542)),Kh={then:function(){}};function yx(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ab(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Ws,Ws),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,xx(t),t;default:if(typeof e.status==="string")e.then(Ws,Ws);else{if(t=Fe,t!==null&&100<t.shellSuspendCounter)throw Error(it(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=i}},function(i){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,xx(t),t}throw xr=e,$o}}function mr(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw xr=n,$o;throw n}}var xr=null;function _x(){if(xr===null)throw Error(it(459));var t=xr;return xr=null,t}function xx(t){if(t===$o||t===Ef)throw Error(it(483))}var Fo=null,Nc=0;function yh(t){var e=Nc;return Nc+=1,Fo===null&&(Fo=[]),ab(Fo,t,e)}function jl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function _h(t,e){if(e.$$typeof===eA)throw Error(it(525));throw t=Object.prototype.toString.call(e),Error(it(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function rb(t){function e(f,m){if(t){var _=f.deletions;_===null?(f.deletions=[m],f.flags|=16):_.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function s(f,m){return f=qs(f,m),f.index=0,f.sibling=null,f}function a(f,m,_){if(f.index=_,!t)return f.flags|=1048576,m;if(_=f.alternate,_!==null)return _=_.index,_<m?(f.flags|=67108866,m):_;return f.flags|=67108866,m}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function o(f,m,_,x){if(m===null||m.tag!==6)return m=kp(_,f.mode,x),m.return=f,m;return m=s(m,_),m.return=f,m}function l(f,m,_,x){var T=_.type;if(T===So)return h(f,m,_.props.children,x,_.key);if(m!==null&&(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===Sa&&mr(T)===m.type))return m=s(m,_.props),jl(m,_),m.return=f,m;return m=Nh(_.type,_.key,_.props,null,f.mode,x),jl(m,_),m.return=f,m}function c(f,m,_,x){if(m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation)return m=Vp(_,f.mode,x),m.return=f,m;return m=s(m,_.children||[]),m.return=f,m}function h(f,m,_,x,T){if(m===null||m.tag!==7)return m=yr(_,f.mode,x,T),m.return=f,m;return m=s(m,_),m.return=f,m}function d(f,m,_){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=kp(""+m,f.mode,_),m.return=f,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case hh:return _=Nh(m.type,m.key,m.props,null,f.mode,_),jl(_,m),_.return=f,_;case nc:return m=Vp(m,f.mode,_),m.return=f,m;case Sa:return m=mr(m),d(f,m,_)}if(ic(m)||Kl(m))return m=yr(m,f.mode,_,null),m.return=f,m;if(typeof m.then==="function")return d(f,yh(m),_);if(m.$$typeof===Vs)return d(f,vh(f,m),_);_h(f,m)}return null}function u(f,m,_,x){var T=m!==null?m.key:null;if(typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint")return T!==null?null:o(f,m,""+_,x);if(typeof _==="object"&&_!==null){switch(_.$$typeof){case hh:return _.key===T?l(f,m,_,x):null;case nc:return _.key===T?c(f,m,_,x):null;case Sa:return _=mr(_),u(f,m,_,x)}if(ic(_)||Kl(_))return T!==null?null:h(f,m,_,x,null);if(typeof _.then==="function")return u(f,m,yh(_),x);if(_.$$typeof===Vs)return u(f,m,vh(f,_),x);_h(f,_)}return null}function p(f,m,_,x,T){if(typeof x==="string"&&x!==""||typeof x==="number"||typeof x==="bigint")return f=f.get(_)||null,o(m,f,""+x,T);if(typeof x==="object"&&x!==null){switch(x.$$typeof){case hh:return f=f.get(x.key===null?_:x.key)||null,l(m,f,x,T);case nc:return f=f.get(x.key===null?_:x.key)||null,c(m,f,x,T);case Sa:return x=mr(x),p(f,m,_,x,T)}if(ic(x)||Kl(x))return f=f.get(_)||null,h(m,f,x,T,null);if(typeof x.then==="function")return p(f,m,_,yh(x),T);if(x.$$typeof===Vs)return p(f,m,_,vh(m,x),T);_h(m,x)}return null}function y(f,m,_,x){for(var T=null,A=null,v=m,M=m=0,R=null;v!==null&&M<_.length;M++){v.index>M?(R=v,v=null):R=v.sibling;var O=u(f,v,_[M],x);if(O===null){v===null&&(v=R);break}t&&v&&O.alternate===null&&e(f,v),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O,v=R}if(M===_.length)return n(f,v),ge&&Gs(f,M),T;if(v===null){for(;M<_.length;M++)v=d(f,_[M],x),v!==null&&(m=a(v,m,M),A===null?T=v:A.sibling=v,A=v);return ge&&Gs(f,M),T}for(v=i(v);M<_.length;M++)R=p(v,f,M,_[M],x),R!==null&&(t&&R.alternate!==null&&v.delete(R.key===null?M:R.key),m=a(R,m,M),A===null?T=R:A.sibling=R,A=R);return t&&v.forEach(function(C){return e(f,C)}),ge&&Gs(f,M),T}function S(f,m,_,x){if(_==null)throw Error(it(151));for(var T=null,A=null,v=m,M=m=0,R=null,O=_.next();v!==null&&!O.done;M++,O=_.next()){v.index>M?(R=v,v=null):R=v.sibling;var C=u(f,v,O.value,x);if(C===null){v===null&&(v=R);break}t&&v&&C.alternate===null&&e(f,v),m=a(C,m,M),A===null?T=C:A.sibling=C,A=C,v=R}if(O.done)return n(f,v),ge&&Gs(f,M),T;if(v===null){for(;!O.done;M++,O=_.next())O=d(f,O.value,x),O!==null&&(m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return ge&&Gs(f,M),T}for(v=i(v);!O.done;M++,O=_.next())O=p(v,f,M,O.value,x),O!==null&&(t&&O.alternate!==null&&v.delete(O.key===null?M:O.key),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return t&&v.forEach(function(G){return e(f,G)}),ge&&Gs(f,M),T}function g(f,m,_,x){if(typeof _==="object"&&_!==null&&_.type===So&&_.key===null&&(_=_.props.children),typeof _==="object"&&_!==null){switch(_.$$typeof){case hh:t:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===So){if(m.tag===7){n(f,m.sibling),x=s(m,_.props.children),x.return=f,f=x;break t}}else if(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===Sa&&mr(T)===m.type){n(f,m.sibling),x=s(m,_.props),jl(x,_),x.return=f,f=x;break t}n(f,m);break}else e(f,m);m=m.sibling}_.type===So?(x=yr(_.props.children,f.mode,x,_.key),x.return=f,f=x):(x=Nh(_.type,_.key,_.props,null,f.mode,x),jl(x,_),x.return=f,f=x)}return r(f);case nc:t:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(f,m.sibling),x=s(m,_.children||[]),x.return=f,f=x;break t}else{n(f,m);break}else e(f,m);m=m.sibling}x=Vp(_,f.mode,x),x.return=f,f=x}return r(f);case Sa:return _=mr(_),g(f,m,_,x)}if(ic(_))return y(f,m,_,x);if(Kl(_)){if(T=Kl(_),typeof T!=="function")throw Error(it(150));return _=T.call(_),S(f,m,_,x)}if(typeof _.then==="function")return g(f,m,yh(_),x);if(_.$$typeof===Vs)return g(f,m,vh(f,_),x);_h(f,_)}return typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint"?(_=""+_,m!==null&&m.tag===6?(n(f,m.sibling),x=s(m,_),x.return=f,f=x):(n(f,m),x=kp(_,f.mode,x),x.return=f,f=x),r(f)):n(f,m)}return function(f,m,_,x){try{Nc=0;var T=g(f,m,_,x);return Fo=null,T}catch(v){if(v===$o||v===Ef)throw v;var A=Mi(29,v,null,f.mode);return A.lanes=x,A.return=f,A}finally{}}}var wr=rb(!0),ob=rb(!1),ba=!1;function w0(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Sr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function br(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Se&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,e=Yh(t),jS(t,null,n),e}return Mf(t,i,e,n),Yh(t)}function mc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,ES(t,n)}}function Xp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Um=!1;function gc(){if(Um){var t=Po;if(t!==null)throw t}}function vc(t,e,n,i){Um=!1;var s=t.updateQueue;ba=!1;var{firstBaseUpdate:a,lastBaseUpdate:r}=s,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,h=c=l=null,o=a;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?(fe&u)===u:(i&u)===u){u!==0&&u===Vo&&(Um=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var y=t,S=o;u=e;var g=n;switch(S.tag){case 1:if(y=S.payload,typeof y==="function"){d=y.call(g,d,u);break t}d=y;break t;case 3:y.flags=y.flags&-65537|128;case 0:if(y=S.payload,u=typeof y==="function"?y.call(g,d,u):y,u===null||u===void 0)break t;d=Ve({},d,u);break t;case 2:ba=!0}}u=o.callback,u!==null&&(t.flags|=64,p&&(t.flags|=8192),p=s.callbacks,p===null?s.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,r|=u;if(o=o.next,o===null)if(o=s.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}while(1);h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,a===null&&(s.shared.lanes=0),ka|=r,t.lanes=r,t.memoizedState=d}}function lb(t,e){if(typeof t!=="function")throw Error(it(191,t));t.call(e)}function cb(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)lb(n[t],e)}var Wo=Es(null),Jh=Es(0);function Sx(t,e){t=$s,He(Jh,t),He(Wo,e),$s=t|e.baseLanes}function Om(){He(Jh,$s),He(Wo,Wo.current)}function A0(){$s=Jh.current,Ln(Wo),Ln(Jh)}var Ci=Es(null),ki=null;function Ea(t){var e=t.alternate;He(cn,cn.current&1),He(Ci,t),ki===null&&(e===null||Wo.current!==null?ki=t:e.memoizedState!==null&&(ki=t))}function Im(t){He(cn,cn.current),He(Ci,t),ki===null&&(ki=t)}function ub(t){t.tag===22?(He(cn,cn.current),He(Ci,t),ki===null&&(ki=t)):Ta(t)}function Ta(){He(cn,cn.current),He(Ci,Ci.current)}function bi(t){Ln(Ci),ki===t&&(ki=null),Ln(cn)}var cn=Es(0);function jh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n0(n)||i0(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ks=0,ne=null,Pe=null,pn=null,$h=!1,Bo=!1,Ar=!1,tf=0,Dc=0,zo=null,gR=0;function tn(){throw Error(it(321))}function R0(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ri(t[n],e[n]))return!1;return!0}function C0(t,e,n,i,s,a){return Ks=a,ne=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Yt.H=t===null||t.memoizedState===null?Gb:H0,Ar=!1,a=n(i,s),Ar=!1,Bo&&(a=fb(e,n,i,s)),hb(t),a}function hb(t){Yt.H=Lc;var e=Pe!==null&&Pe.next!==null;if(Ks=0,pn=Pe=ne=null,$h=!1,Dc=0,zo=null,e)throw Error(it(300));t===null||vn||(t=t.dependencies,t!==null&&Qh(t)&&(vn=!0))}function fb(t,e,n,i){ne=t;var s=0;do{if(Bo&&(zo=null),Dc=0,Bo=!1,25<=s)throw Error(it(301));if(s+=1,pn=Pe=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Yt.H=kb,a=e(n,i)}while(Bo);return a}function vR(){var t=Yt.H,e=t.useState()[0];return e=typeof e.then==="function"?Xc(e):e,t=t.useState()[0],(Pe!==null?Pe.memoizedState:null)!==t&&(ne.flags|=1024),e}function N0(){var t=tf!==0;return tf=0,t}function D0(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function L0(t){if($h){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}$h=!1}Ks=0,pn=Pe=ne=null,Bo=!1,Dc=tf=0,zo=null}function ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?ne.memoizedState=pn=t:pn=pn.next=t,pn}function un(){if(Pe===null){var t=ne.alternate;t=t!==null?t.memoizedState:null}else t=Pe.next;var e=pn===null?ne.memoizedState:pn.next;if(e!==null)pn=e,Pe=t;else{if(t===null){if(ne.alternate===null)throw Error(it(467));throw Error(it(310))}Pe=t,t={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},pn===null?ne.memoizedState=pn=t:pn=pn.next=t}return pn}function Tf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xc(t){var e=Dc;return Dc+=1,zo===null&&(zo=[]),t=ab(zo,t,e),e=ne,(pn===null?e.memoizedState:pn.next)===null&&(e=e.alternate,Yt.H=e===null||e.memoizedState===null?Gb:H0),t}function wf(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return Xc(t);if(t.$$typeof===Vs)return kn(t)}throw Error(it(438,String(t)))}function U0(t){var e=null,n=ne.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=ne.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Tf(),ne.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=nA;return e.index++,n}function Js(t,e){return typeof e==="function"?e(t):e}function Lh(t){var e=un();return O0(e,Pe,t)}function O0(t,e,n){var i=t.queue;if(i===null)throw Error(it(311));i.lastRenderedReducer=n;var s=t.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}e.baseQueue=s=a,i.pending=null}if(a=t.baseState,s===null)t.memoizedState=a;else{e=s.next;var o=r=null,l=null,c=e,h=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(fe&d)===d:(Ks&d)===d){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Vo&&(h=!0);else if((Ks&u)===u){c=c.next,u===Vo&&(h=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,ne.lanes|=u,ka|=u;d=c.action,Ar&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else u={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,ne.lanes|=d,ka|=d;c=c.next}while(c!==null&&c!==e);if(l===null?r=a:l.next=o,!Ri(a,t.memoizedState)&&(vn=!0,h&&(n=Po,n!==null)))throw n;t.memoizedState=a,t.baseState=r,t.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function qp(t){var e=un(),n=e.queue;if(n===null)throw Error(it(311));n.lastRenderedReducer=t;var{dispatch:i,pending:s}=n,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);Ri(a,e.memoizedState)||(vn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function db(t,e,n){var i=ne,s=un(),a=ge;if(a){if(n===void 0)throw Error(it(407));n=n()}else n=e();var r=!Ri((Pe||s).memoizedState,n);if(r&&(s.memoizedState=n,vn=!0),s=s.queue,I0(gb.bind(null,i,s,t),[t]),s.getSnapshot!==e||r||pn!==null&&pn.memoizedState.tag&1){if(i.flags|=2048,Xo(9,{destroy:void 0},mb.bind(null,i,s,n,e),null),Fe===null)throw Error(it(349));a||(Ks&127)!==0||pb(i,e,n)}return n}function pb(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ne.updateQueue,e===null?(e=Tf(),ne.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function mb(t,e,n,i){e.value=n,e.getSnapshot=i,vb(e)&&yb(t)}function gb(t,e,n){return n(function(){vb(e)&&yb(t)})}function vb(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ri(t,n)}catch(i){return!0}}function yb(t){var e=Lr(t,2);e!==null&&di(e,t,2)}function Pm(t){var e=ii();if(typeof t==="function"){var n=t;if(t=n(),Ar){Aa(!0);try{n()}finally{Aa(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Js,lastRenderedState:t},e}function _b(t,e,n,i){return t.baseState=n,O0(t,Pe,typeof i==="function"?i:Js)}function yR(t,e,n,i,s){if(Rf(t))throw Error(it(485));if(t=e.action,t!==null){var a={payload:s,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Yt.T!==null?n(!0):a.isTransition=!1,i(a),n=e.pending,n===null?(a.next=e.pending=a,xb(e,a)):(a.next=n.next,e.pending=n.next=a)}}function xb(t,e){var{action:n,payload:i}=e,s=t.state;if(e.isTransition){var a=Yt.T,r={};Yt.T=r;try{var o=n(s,i),l=Yt.S;l!==null&&l(r,o),bx(t,e,o)}catch(c){Fm(t,e,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Yt.T=a}}else try{a=n(s,i),bx(t,e,a)}catch(c){Fm(t,e,c)}}function bx(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(i){Mx(t,e,i)},function(i){return Fm(t,e,i)}):Mx(t,e,n)}function Mx(t,e,n){e.status="fulfilled",e.value=n,Sb(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,xb(t,n)))}function Fm(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,Sb(e),e=e.next;while(e!==i)}t.action=null}function Sb(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function bb(t,e){return e}function Ex(t,e){if(ge){var n=Fe.formState;if(n!==null){t:{var i=ne;if(ge){if(ke){e:{var s=ke;for(var a=Gi;s.nodeType!==8;){if(!a){s=null;break e}if(s=Wi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){ke=Wi(s.nextSibling),i=s.data==="F!";break t}}Ha(i)}i=!1}i&&(e=n[0])}}return n=ii(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bb,lastRenderedState:e},n.queue=i,n=Bb.bind(null,ne,i),i.dispatch=n,i=Pm(!1),a=z0.bind(null,ne,!1,i.queue),i=ii(),s={state:e,dispatch:null,action:t,pending:null},i.queue=s,n=yR.bind(null,ne,s,a,n),s.dispatch=n,i.memoizedState=t,[e,n,!1]}function Tx(t){var e=un();return Mb(e,Pe,t)}function Mb(t,e,n){if(e=O0(t,e,bb)[0],t=Lh(Js)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var i=Xc(e)}catch(r){if(r===$o)throw Ef;throw r}else i=e;e=un();var s=e.queue,a=s.dispatch;return n!==e.memoizedState&&(ne.flags|=2048,Xo(9,{destroy:void 0},_R.bind(null,s,n),null)),[i,a,t]}function _R(t,e){t.action=e}function wx(t){var e=un(),n=Pe;if(n!==null)return Mb(e,n,t);un(),e=e.memoizedState,n=un();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function Xo(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=ne.updateQueue,e===null&&(e=Tf(),ne.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function Eb(){return un().memoizedState}function Uh(t,e,n,i){var s=ii();ne.flags|=t,s.memoizedState=Xo(1|e,{destroy:void 0},n,i===void 0?null:i)}function Af(t,e,n,i){var s=un();i=i===void 0?null:i;var a=s.memoizedState.inst;Pe!==null&&i!==null&&R0(i,Pe.memoizedState.deps)?s.memoizedState=Xo(e,a,n,i):(ne.flags|=t,s.memoizedState=Xo(1|e,a,n,i))}function Ax(t,e){Uh(8390656,8,t,e)}function I0(t,e){Af(2048,8,t,e)}function xR(t){ne.flags|=4;var e=ne.updateQueue;if(e===null)e=Tf(),ne.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Tb(t){var e=un().memoizedState;return xR({ref:e,nextImpl:t}),function(){if((Se&2)!==0)throw Error(it(440));return e.impl.apply(void 0,arguments)}}function wb(t,e){return Af(4,2,t,e)}function Ab(t,e){return Af(4,4,t,e)}function Rb(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function Cb(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Af(4,4,Rb.bind(null,e,t),n)}function P0(){}function Nb(t,e){var n=un();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&R0(e,i[1]))return i[0];return n.memoizedState=[t,e],t}function Db(t,e){var n=un();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&R0(e,i[1]))return i[0];if(i=t(),Ar){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i}function F0(t,e,n){if(n===void 0||(Ks&1073741824)!==0&&(fe&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=gM(),ne.lanes|=t,ka|=t,n}function Lb(t,e,n,i){if(Ri(n,e))return n;if(Wo.current!==null)return t=F0(t,n,i),Ri(t,e)||(vn=!0),t;if((Ks&42)===0||(Ks&1073741824)!==0&&(fe&261930)===0)return vn=!0,t.memoizedState=n;return t=gM(),ne.lanes|=t,ka|=t,e}function Ub(t,e,n,i,s){var a=be.p;be.p=a!==0&&8>a?a:8;var r=Yt.T,o={};Yt.T=o,z0(t,!1,e,n);try{var l=s(),c=Yt.S;if(c!==null&&c(o,l),l!==null&&typeof l==="object"&&typeof l.then==="function"){var h=mR(l,i);yc(t,e,h,Vi(t))}else yc(t,e,i,Vi(t))}catch(d){yc(t,e,{then:function(){},status:"rejected",reason:d},Vi())}finally{be.p=a,r!==null&&o.types!==null&&(r.types=o.types),Yt.T=r}}function SR(){}function Bm(t,e,n,i){if(t.tag!==5)throw Error(it(476));var s=Ob(t).queue;Ub(t,s,e,vr,n===null?SR:function(){return Ib(t),n(i)})}function Ob(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:vr,baseState:vr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Js,lastRenderedState:vr},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Js,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Ib(t){var e=Ob(t);e.next===null&&(e=t.alternate.memoizedState),yc(t,e.next.queue,{},Vi())}function B0(){return kn(Ic)}function Pb(){return un().memoizedState}function Fb(){return un().memoizedState}function bR(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Vi();t=Sr(n);var i=br(e,t,n);i!==null&&(di(i,e,n),mc(i,e,n)),e={cache:M0()},t.payload=e;return}e=e.return}}function MR(t,e,n){var i=Vi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rf(t)?zb(e,n):(n=_0(t,e,n,i),n!==null&&(di(n,t,i),Hb(n,e,i)))}function Bb(t,e,n){var i=Vi();yc(t,e,n,i)}function yc(t,e,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rf(t))zb(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Ri(o,r))return Mf(t,e,s,0),Fe===null&&bf(),!1}catch(l){}finally{}if(n=_0(t,e,s,i),n!==null)return di(n,t,i),Hb(n,e,i),!0}return!1}function z0(t,e,n,i){if(i={lane:2,revertLane:Z0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Rf(t)){if(e)throw Error(it(479))}else e=_0(t,n,i,2),e!==null&&di(e,t,2)}function Rf(t){var e=t.alternate;return t===ne||e!==null&&e===ne}function zb(t,e){Bo=$h=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Hb(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,ES(t,n)}}var Lc={readContext:kn,use:wf,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn};Lc.useEffectEvent=tn;var Gb={readContext:kn,use:wf,useCallback:function(t,e){return ii().memoizedState=[t,e===void 0?null:e],t},useContext:kn,useEffect:Ax,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Uh(4194308,4,Rb.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Uh(4194308,4,t,e)},useInsertionEffect:function(t,e){Uh(4,2,t,e)},useMemo:function(t,e){var n=ii();e=e===void 0?null:e;var i=t();if(Ar){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=ii();if(n!==void 0){var s=n(e);if(Ar){Aa(!0);try{n(e)}finally{Aa(!1)}}}else s=e;return i.memoizedState=i.baseState=s,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},i.queue=t,t=t.dispatch=MR.bind(null,ne,t),[i.memoizedState,t]},useRef:function(t){var e=ii();return t={current:t},e.memoizedState=t},useState:function(t){t=Pm(t);var e=t.queue,n=Bb.bind(null,ne,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:P0,useDeferredValue:function(t,e){var n=ii();return F0(n,t,e)},useTransition:function(){var t=Pm(!1);return t=Ub.bind(null,ne,t.queue,!0,!1),ii().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=ne,s=ii();if(ge){if(n===void 0)throw Error(it(407));n=n()}else{if(n=e(),Fe===null)throw Error(it(349));(fe&127)!==0||pb(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,Ax(gb.bind(null,i,a,t),[t]),i.flags|=2048,Xo(9,{destroy:void 0},mb.bind(null,i,a,n,e),null),n},useId:function(){var t=ii(),e=Fe.identifierPrefix;if(ge){var n=Ss,i=xs;n=(i&~(1<<32-Ai(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=tf++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=gR++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:B0,useFormState:Ex,useActionState:Ex,useOptimistic:function(t){var e=ii();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=z0.bind(null,ne,!0,n),n.dispatch=e,[t,e]},useMemoCache:U0,useCacheRefresh:function(){return ii().memoizedState=bR.bind(null,ne)},useEffectEvent:function(t){var e=ii(),n={impl:t};return e.memoizedState=n,function(){if((Se&2)!==0)throw Error(it(440));return n.impl.apply(void 0,arguments)}}},H0={readContext:kn,use:wf,useCallback:Nb,useContext:kn,useEffect:I0,useImperativeHandle:Cb,useInsertionEffect:wb,useLayoutEffect:Ab,useMemo:Db,useReducer:Lh,useRef:Eb,useState:function(){return Lh(Js)},useDebugValue:P0,useDeferredValue:function(t,e){var n=un();return Lb(n,Pe.memoizedState,t,e)},useTransition:function(){var t=Lh(Js)[0],e=un().memoizedState;return[typeof t==="boolean"?t:Xc(t),e]},useSyncExternalStore:db,useId:Pb,useHostTransitionStatus:B0,useFormState:Tx,useActionState:Tx,useOptimistic:function(t,e){var n=un();return _b(n,Pe,t,e)},useMemoCache:U0,useCacheRefresh:Fb};H0.useEffectEvent=Tb;var kb={readContext:kn,use:wf,useCallback:Nb,useContext:kn,useEffect:I0,useImperativeHandle:Cb,useInsertionEffect:wb,useLayoutEffect:Ab,useMemo:Db,useReducer:qp,useRef:Eb,useState:function(){return qp(Js)},useDebugValue:P0,useDeferredValue:function(t,e){var n=un();return Pe===null?F0(n,t,e):Lb(n,Pe.memoizedState,t,e)},useTransition:function(){var t=qp(Js)[0],e=un().memoizedState;return[typeof t==="boolean"?t:Xc(t),e]},useSyncExternalStore:db,useId:Pb,useHostTransitionStatus:B0,useFormState:wx,useActionState:wx,useOptimistic:function(t,e){var n=un();if(Pe!==null)return _b(n,Pe,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:U0,useCacheRefresh:Fb};kb.useEffectEvent=Tb;function Yp(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n===null||n===void 0?e:Ve({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var zm={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Vi(),s=Sr(i);s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=br(t,s,i),e!==null&&(di(e,t,i),mc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Vi(),s=Sr(i);s.tag=1,s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=br(t,s,i),e!==null&&(di(e,t,i),mc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vi(),i=Sr(n);i.tag=2,e!==void 0&&e!==null&&(i.callback=e),e=br(t,i,n),e!==null&&(di(e,t,n),mc(e,t,n))}};function Rx(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!Ac(n,i)||!Ac(s,a):!0}function Cx(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&zm.enqueueReplaceState(e,e.state,null)}function Rr(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Ve({},n));for(var s in t)n[s]===void 0&&(n[s]=t[s])}return n}function ER(t){qh(t)}function TR(t){console.error(t)}function wR(t){qh(t)}function ef(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function Nx(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Hm(t,e,n){return n=Sr(n),n.tag=3,n.payload={element:null},n.callback=function(){ef(t,e)},n}function Vb(t){return t=Sr(t),t.tag=3,t}function Wb(t,e,n,i){var s=n.type.getDerivedStateFromError;if(typeof s==="function"){var a=i.value;t.payload=function(){return s(a)},t.callback=function(){Nx(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(t.callback=function(){Nx(e,n,i),typeof s!=="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function AR(t,e,n,i,s){if(n.flags|=32768,i!==null&&typeof i==="object"&&typeof i.then==="function"){if(e=n.alternate,e!==null&&jo(e,n,s,!0),n=Ci.current,n!==null){switch(n.tag){case 31:case 13:return ki===null?of():n.alternate===null&&en===0&&(en=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Kh?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),sm(t,i,s)),!1;case 22:return n.flags|=65536,i===Kh?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),sm(t,i,s)),!1}throw Error(it(435,n.tag))}return sm(t,i,s),of(),!1}if(ge)return e=Ci.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,i!==Am&&(t=Error(it(422),{cause:i}),Cc(Hi(t,n)))):(i!==Am&&(e=Error(it(423),{cause:i}),Cc(Hi(e,n))),t=t.current.alternate,t.flags|=65536,s&=-s,t.lanes|=s,i=Hi(i,n),s=Hm(t.stateNode,i,s),Xp(t,s),en!==4&&(en=2)),!1;var a=Error(it(520),{cause:i});if(a=Hi(a,n),Sc===null?Sc=[a]:Sc.push(a),en!==4&&(en=2),e===null)return!0;i=Hi(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=s&-s,n.lanes|=t,t=Hm(n.stateNode,i,t),Xp(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||a!==null&&typeof a.componentDidCatch==="function"&&(Oa===null||!Oa.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=Vb(s),Wb(s,t,n,i),Xp(n,s),!1}n=n.return}while(n!==null);return!1}var G0=Error(it(461)),vn=!1;function zn(t,e,n,i){e.child=t===null?ob(e,null,n,i):wr(e,t.child,n,i)}function Dx(t,e,n,i,s){n=n.render;var a=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;if(Tr(e),i=C0(t,e,n,r,a,s),o=N0(),t!==null&&!vn)return D0(t,e,s),js(t,e,s);return ge&&o&&S0(e),e.flags|=1,zn(t,e,i,s),e.child}function Lx(t,e,n,i,s){if(t===null){var a=n.type;if(typeof a==="function"&&!x0(a)&&a.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=a,Xb(t,e,a,i,s);return t=Nh(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t}if(a=t.child,!k0(t,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Ac,n(r,i)&&t.ref===e.ref)return js(t,e,s)}return e.flags|=1,t=qs(a,i),t.ref=e.ref,t.return=e,e.child=t}function Xb(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(Ac(a,i)&&t.ref===e.ref)if(vn=!1,e.pendingProps=i=a,k0(t,s))(t.flags&131072)!==0&&(vn=!0);else return e.lanes=t.lanes,js(t,e,s)}return Gm(t,e,n,i,s)}function qb(t,e,n,i){var s=i.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){i=e.child=t.child;for(s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,e.child=null;return Ux(t,e,a,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Dh(e,a!==null?a.cachePool:null),a!==null?Sx(e,a):Om(),ub(e);else return i=e.lanes=536870912,Ux(t,e,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Dh(e,a.cachePool),Sx(e,a),Ta(e),e.memoizedState=null):(t!==null&&Dh(e,null),Om(),Ta(e));return zn(t,e,s,n),e.child}function oc(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Ux(t,e,n,i,s){var a=E0();return a=a===null?null:{parent:gn._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&Dh(e,null),Om(),ub(e),t!==null&&jo(t,e,i,!0),e.childLanes=s,null}function Oh(t,e){return e=nf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ox(t,e,n){return wr(e,t.child,null,n),t=Oh(e,e.pendingProps),t.flags|=2,bi(e),e.memoizedState=null,t}function RR(t,e,n){var i=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ge){if(i.mode==="hidden")return t=Oh(e,i),e.lanes=536870912,oc(null,t);if(Im(e),(t=ke)?(t=zM(t,Gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:xs,overflow:Ss}:null,retryLane:536870912,hydrationErrors:null},n=tb(t),n.return=e,e.child=n,Gn=e,ke=null)):t=null,t===null)throw Ha(e);return e.lanes=536870912,null}return Oh(e,i)}var a=t.memoizedState;if(a!==null){var r=a.dehydrated;if(Im(e),s)if(e.flags&256)e.flags&=-257,e=Ox(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(it(558));else if(vn||jo(t,e,n,!1),s=(n&t.childLanes)!==0,vn||s){if(i=Fe,i!==null&&(r=TS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Lr(t,r),di(i,t,r),G0;of(),e=Ox(t,e,n)}else t=a.treeContext,ke=Wi(r.nextSibling),Gn=e,ge=!0,Ua=null,Gi=!1,t!==null&&nb(e,t),e=Oh(e,i),e.flags|=4096;return e}return t=qs(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Ih(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(it(284));if(t===null||t.ref!==n)e.flags|=4194816}}function Gm(t,e,n,i,s){if(Tr(e),n=C0(t,e,n,i,void 0,s),i=N0(),t!==null&&!vn)return D0(t,e,s),js(t,e,s);return ge&&i&&S0(e),e.flags|=1,zn(t,e,n,s),e.child}function Ix(t,e,n,i,s,a){if(Tr(e),e.updateQueue=null,n=fb(e,i,n,s),hb(t),i=N0(),t!==null&&!vn)return D0(t,e,a),js(t,e,a);return ge&&i&&S0(e),e.flags|=1,zn(t,e,n,a),e.child}function Px(t,e,n,i,s){if(Tr(e),e.stateNode===null){var a=Co,r=n.contextType;typeof r==="object"&&r!==null&&(a=kn(r)),a=new n(i,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=zm,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=i,a.state=e.memoizedState,a.refs={},w0(e),r=n.contextType,a.context=typeof r==="object"&&r!==null?kn(r):Co,a.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(Yp(e,n,r,i),a.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof a.getSnapshotBeforeUpdate==="function"||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(r=a.state,typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&zm.enqueueReplaceState(a,a.state,null),vc(e,i,a,s),gc(),a.state=e.memoizedState),typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!0}else if(t===null){a=e.stateNode;var o=e.memoizedProps,l=Rr(n,o);a.props=l;var c=a.context,h=n.contextType;r=Co,typeof h==="object"&&h!==null&&(r=kn(h));var d=n.getDerivedStateFromProps;h=typeof d==="function"||typeof a.getSnapshotBeforeUpdate==="function",o=e.pendingProps!==o,h||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(o||c!==r)&&Cx(e,a,i,r),ba=!1;var u=e.memoizedState;a.state=u,vc(e,i,a,s),gc(),c=e.memoizedState,o||u!==c||ba?(typeof d==="function"&&(Yp(e,n,d,i),c=e.memoizedState),(l=ba||Rx(e,n,l,i,u,c,r))?(h||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==="function"&&(e.flags|=4194308)):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Lm(t,e),r=e.memoizedProps,h=Rr(n,r),a.props=h,d=e.pendingProps,u=a.context,c=n.contextType,l=Co,typeof c==="object"&&c!==null&&(l=kn(c)),o=n.getDerivedStateFromProps,(c=typeof o==="function"||typeof a.getSnapshotBeforeUpdate==="function")||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(r!==d||u!==l)&&Cx(e,a,i,l),ba=!1,u=e.memoizedState,a.state=u,vc(e,i,a,s),gc();var p=e.memoizedState;r!==d||u!==p||ba||t!==null&&t.dependencies!==null&&Qh(t.dependencies)?(typeof o==="function"&&(Yp(e,n,o,i),p=e.memoizedState),(h=ba||Rx(e,n,h,i,u,p,l)||t!==null&&t.dependencies!==null&&Qh(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!=="function"&&typeof a.componentWillUpdate!=="function"||(typeof a.componentWillUpdate==="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate==="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate==="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),a.props=i,a.state=p,a.context=l,i=h):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return a=i,Ih(t,e),i=(e.flags&128)!==0,a||i?(a=e.stateNode,n=i&&typeof n.getDerivedStateFromError!=="function"?null:a.render(),e.flags|=1,t!==null&&i?(e.child=wr(e,t.child,null,s),e.child=wr(e,null,n,s)):zn(t,e,n,s),e.memoizedState=a.state,t=e.child):t=js(t,e,s),t}function Fx(t,e,n,i){return Er(),e.flags|=256,zn(t,e,n,i),e.child}var Zp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qp(t){return{baseLanes:t,cachePool:sb()}}function Kp(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Ei),t}function Yb(t,e,n){var i=e.pendingProps,s=!1,a=(e.flags&128)!==0,r;if((r=a)||(r=t!==null&&t.memoizedState===null?!1:(cn.current&2)!==0),r&&(s=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(ge){if(s?Ea(e):Ta(e),(t=ke)?(t=zM(t,Gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:xs,overflow:Ss}:null,retryLane:536870912,hydrationErrors:null},n=tb(t),n.return=e,e.child=n,Gn=e,ke=null)):t=null,t===null)throw Ha(e);return i0(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;if(i=i.fallback,s)return Ta(e),s=e.mode,o=nf({mode:"hidden",children:o},s),i=yr(i,s,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Qp(n),i.childLanes=Kp(t,r,n),e.memoizedState=Zp,oc(null,i);return Ea(e),km(e,o)}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)e.flags&256?(Ea(e),e.flags&=-257,e=Jp(t,e,n)):e.memoizedState!==null?(Ta(e),e.child=t.child,e.flags|=128,e=null):(Ta(e),o=i.fallback,s=e.mode,i=nf({mode:"visible",children:i.children},s),o=yr(o,s,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,wr(e,t.child,null,n),i=e.child,i.memoizedState=Qp(n),i.childLanes=Kp(t,r,n),e.memoizedState=Zp,e=oc(null,i));else if(Ea(e),i0(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(it(419)),i.stack="",i.digest=r,Cc({value:i,source:null,stack:null}),e=Jp(t,e,n)}else if(vn||jo(t,e,n,!1),r=(n&t.childLanes)!==0,vn||r){if(r=Fe,r!==null&&(i=TS(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Lr(t,i),di(r,t,i),G0;n0(o)||of(),e=Jp(t,e,n)}else n0(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,ke=Wi(o.nextSibling),Gn=e,ge=!0,Ua=null,Gi=!1,t!==null&&nb(e,t),e=km(e,i.children),e.flags|=4096);return e}if(s)return Ta(e),o=i.fallback,s=e.mode,l=t.child,c=l.sibling,i=qs(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=qs(c,o):(o=yr(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,oc(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Qp(n):(s=o.cachePool,s!==null?(l=gn._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=sb(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=Kp(t,r,n),e.memoizedState=Zp,oc(t.child,i);return Ea(e),n=t.child,t=n.sibling,n=qs(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function km(t,e){return e=nf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function nf(t,e){return t=Mi(22,t,null,e),t.lanes=0,t}function Jp(t,e,n){return wr(e,t.child,null,n),t=km(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Bx(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Cm(t.return,e,n)}function jp(t,e,n,i,s,a){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Zb(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=cn.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,He(cn,r),zn(t,e,i,n),i=ge?Rc:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bx(t,n,e);else if(t.tag===19)Bx(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(s){case"forwards":n=e.child;for(s=null;n!==null;)t=n.alternate,t!==null&&jh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),jp(e,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":n=null,s=e.child;for(e.child=null;s!==null;){if(t=s.alternate,t!==null&&jh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}jp(e,!0,n,null,a,i);break;case"together":jp(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function js(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ka|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(jo(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(it(153));if(e.child!==null){t=e.child,n=qs(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=qs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function k0(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Qh(t)?!0:!1}function CR(t,e,n){switch(e.tag){case 3:kh(e,e.stateNode.containerInfo),Ma(e,gn,t.memoizedState.cache),Er();break;case 27:case 5:gm(e);break;case 4:kh(e,e.stateNode.containerInfo);break;case 10:Ma(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Im(e),null;break;case 13:var i=e.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ea(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return Yb(t,e,n);return Ea(e),t=js(t,e,n),t!==null?t.sibling:null}Ea(e);break;case 19:var s=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(jo(t,e,n,!1),i=(n&e.childLanes)!==0),s){if(i)return Zb(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),He(cn,cn.current),i)break;else return null;case 22:return e.lanes=0,qb(t,e,n,e.pendingProps);case 24:Ma(e,gn,t.memoizedState.cache)}return js(t,e,n)}function Qb(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)vn=!0;else{if(!k0(t,n)&&(e.flags&128)===0)return vn=!1,CR(t,e,n);vn=(t.flags&131072)!==0?!0:!1}else vn=!1,ge&&(e.flags&1048576)!==0&&eb(e,Rc,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=mr(e.elementType),e.type=t,typeof t==="function")x0(t)?(i=Rr(t,i),e.tag=1,e=Px(null,e,t,i,n)):(e.tag=0,e=Gm(null,e,t,i,n));else{if(t!==void 0&&t!==null){var s=t.$$typeof;if(s===o0){e.tag=11,e=Dx(null,e,t,i,n);break t}else if(s===l0){e.tag=14,e=Lx(null,e,t,i,n);break t}}throw e=pm(t)||t,Error(it(306,e,""))}}return e;case 0:return Gm(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,s=Rr(i,e.pendingProps),Px(t,e,i,s,n);case 3:t:{if(kh(e,e.stateNode.containerInfo),t===null)throw Error(it(387));i=e.pendingProps;var a=e.memoizedState;s=a.element,Lm(t,e),vc(e,i,null,n);var r=e.memoizedState;if(i=r.cache,Ma(e,gn,i),i!==a.cache&&Nm(e,[gn],n,!0),gc(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=Fx(t,e,i,n);break t}else if(i!==s){s=Hi(Error(it(424)),e),Cc(s),e=Fx(t,e,i,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}ke=Wi(t.firstChild),Gn=e,ge=!0,Ua=null,Gi=!0,n=ob(e,null,i,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Er(),i===s){e=js(t,e,n);break t}zn(t,e,i,n)}e=e.child}return e;case 26:return Ih(t,e),t===null?(n=sS(e.type,null,e.pendingProps,null))?e.memoizedState=n:ge||(n=e.type,t=e.pendingProps,i=hf(La.current).createElement(n),i[Hn]=e,i[pi]=t,Vn(i,n,t),Dn(i),e.stateNode=i):e.memoizedState=sS(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return gm(e),t===null&&ge&&(i=e.stateNode=HM(e.type,e.pendingProps,La.current),Gn=e,Gi=!0,s=ke,Wa(e.type)?(s0=s,ke=Wi(i.firstChild)):ke=s),zn(t,e,e.pendingProps.children,n),Ih(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&ge){if(s=i=ke)i=iC(i,e.type,e.pendingProps,Gi),i!==null?(e.stateNode=i,Gn=e,ke=Wi(i.firstChild),Gi=!1,s=!0):s=!1;s||Ha(e)}return gm(e),s=e.type,a=e.pendingProps,r=t!==null?t.memoizedProps:null,i=a.children,t0(s,a)?i=null:r!==null&&t0(s,r)&&(e.flags|=32),e.memoizedState!==null&&(s=C0(t,e,vR,null,null,n),Ic._currentValue=s),Ih(t,e),zn(t,e,i,n),e.child;case 6:if(t===null&&ge){if(t=n=ke)n=sC(n,e.pendingProps,Gi),n!==null?(e.stateNode=n,Gn=e,ke=null,t=!0):t=!1;t||Ha(e)}return null;case 13:return Yb(t,e,n);case 4:return kh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=wr(e,null,i,n):zn(t,e,i,n),e.child;case 11:return Dx(t,e,e.type,e.pendingProps,n);case 7:return zn(t,e,e.pendingProps,n),e.child;case 8:return zn(t,e,e.pendingProps.children,n),e.child;case 12:return zn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,Ma(e,e.type,i.value),zn(t,e,i.children,n),e.child;case 9:return s=e.type._context,i=e.pendingProps.children,Tr(e),s=kn(s),i=i(s),e.flags|=1,zn(t,e,i,n),e.child;case 14:return Lx(t,e,e.type,e.pendingProps,n);case 15:return Xb(t,e,e.type,e.pendingProps,n);case 19:return Zb(t,e,n);case 31:return RR(t,e,n);case 22:return qb(t,e,n,e.pendingProps);case 24:return Tr(e),i=kn(gn),t===null?(s=E0(),s===null&&(s=Fe,a=M0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),e.memoizedState={parent:i,cache:s},w0(e),Ma(e,gn,s)):((t.lanes&n)!==0&&(Lm(t,e),vc(e,null,null,n),gc()),s=t.memoizedState,a=e.memoizedState,s.parent!==i?(s={parent:i,cache:i},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),Ma(e,gn,i)):(i=a.cache,Ma(e,gn,i),i!==s.cache&&Nm(e,[gn],n,!0))),zn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(it(156,e.tag))}function Fs(t){t.flags|=4}function $p(t,e,n,i,s){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(s&335544128)===s)if(t.stateNode.complete)t.flags|=8192;else if(_M())t.flags|=8192;else throw xr=Kh,T0}else t.flags&=-16777217}function zx(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!VM(e))if(_M())t.flags|=8192;else throw xr=Kh,T0}function xh(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?bS():536870912,t.lanes|=e,qo|=e)}function $l(t,e){if(!ge)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Ge(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function NR(t,e,n){var i=e.pendingProps;switch(b0(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(e),null;case 1:return Ge(e),null;case 3:if(n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Ys(gn),Ho(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)go(e)?Fs(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Wp());return Ge(e),null;case 26:var{type:s,memoizedState:a}=e;return t===null?(Fs(e),a!==null?(Ge(e),zx(e,a)):(Ge(e),$p(e,s,null,i,n))):a?a!==t.memoizedState?(Fs(e),Ge(e),zx(e,a)):(Ge(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Fs(e),Ge(e),$p(e,s,t,i,n)),null;case 27:if(Vh(e),n=La.current,s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Fs(e);else{if(!i){if(e.stateNode===null)throw Error(it(166));return Ge(e),null}t=Ms.current,go(e)?px(e,t):(t=HM(s,i,n),e.stateNode=t,Fs(e))}return Ge(e),null;case 5:if(Vh(e),s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Fs(e);else{if(!i){if(e.stateNode===null)throw Error(it(166));return Ge(e),null}if(a=Ms.current,go(e))px(e,a);else{var r=hf(La.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script></script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is==="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is==="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Hn]=e,a[pi]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=a;t:switch(Vn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Fs(e)}}return Ge(e),$p(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Fs(e);else{if(typeof i!=="string"&&e.stateNode===null)throw Error(it(166));if(t=La.current,go(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,s=Gn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}t[Hn]=e,t=t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||PM(t.nodeValue,n)?!0:!1,t||Ha(e,!0)}else t=hf(t).createTextNode(i),t[Hn]=e,e.stateNode=t}return Ge(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=go(e),n!==null){if(t===null){if(!i)throw Error(it(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(it(557));t[Hn]=e}else Er(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ge(e),t=!1}else n=Wp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return bi(e),e;return bi(e),null}if((e.flags&128)!==0)throw Error(it(558))}return Ge(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(s=go(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(it(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(it(317));s[Hn]=e}else Er(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ge(e),s=!1}else s=Wp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),s=!0;if(!s){if(e.flags&256)return bi(e),e;return bi(e),null}}if(bi(e),(e.flags&128)!==0)return e.lanes=n,e;return n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),xh(e,e.updateQueue),Ge(e),null;case 4:return Ho(),t===null&&OM(e.stateNode.containerInfo),Ge(e),null;case 10:return Ys(e.type),Ge(e),null;case 19:if(Ln(cn),i=e.memoizedState,i===null)return Ge(e),null;if(s=(e.flags&128)!==0,a=i.rendering,a===null)if(s)$l(i,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=jh(t),a!==null){e.flags|=128,$l(i,!1),t=a.updateQueue,e.updateQueue=t,xh(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)$S(n,t),n=n.sibling;return He(cn,cn.current&1|2),ge&&Gs(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&Ti()>af&&(e.flags|=128,s=!0,$l(i,!1),e.lanes=4194304)}else{if(!s)if(t=jh(a),t!==null){if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,xh(e,t),$l(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!ge)return Ge(e),null}else 2*Ti()-i.renderingStartTime>af&&n!==536870912&&(e.flags|=128,s=!0,$l(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(t=i.last,t!==null?t.sibling=a:e.child=a,i.last=a)}if(i.tail!==null)return t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Ti(),t.sibling=null,n=cn.current,He(cn,s?n&1|2:n&1),ge&&Gs(e,i.treeForkCount),t;return Ge(e),null;case 22:case 23:return bi(e),A0(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(Ge(e),e.subtreeFlags&6&&(e.flags|=8192)):Ge(e),n=e.updateQueue,n!==null&&xh(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Ln(_r),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Ys(gn),Ge(e),null;case 25:return null;case 30:return null}throw Error(it(156,e.tag))}function DR(t,e){switch(b0(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ys(gn),Ho(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Vh(e),null;case 31:if(e.memoizedState!==null){if(bi(e),e.alternate===null)throw Error(it(340));Er()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(bi(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(it(340));Er()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ln(cn),null;case 4:return Ho(),null;case 10:return Ys(e.type),null;case 22:case 23:return bi(e),A0(),t!==null&&Ln(_r),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ys(gn),null;case 25:return null;default:return null}}function Kb(t,e){switch(b0(e),e.tag){case 3:Ys(gn),Ho();break;case 26:case 27:case 5:Vh(e);break;case 4:Ho();break;case 31:e.memoizedState!==null&&bi(e);break;case 13:bi(e);break;case 19:Ln(cn);break;case 10:Ys(e.type);break;case 22:case 23:bi(e),A0(),t!==null&&Ln(_r);break;case 24:Ys(gn)}}function qc(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ce(e,e.return,o)}}function Ga(t,e,n){try{var i=e.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=e;var l=n,c=o;try{c()}catch(h){Ce(s,l,h)}}}i=i.next}while(i!==a)}}catch(h){Ce(e,e.return,h)}}function Jb(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{cb(e,n)}catch(i){Ce(t,t.return,i)}}}function jb(t,e,n){n.props=Rr(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Ce(t,e,i)}}function _c(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n==="function"?t.refCleanup=n(i):n.current=i}}catch(s){Ce(t,e,s)}}function bs(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i==="function")try{i()}catch(s){Ce(t,e,s)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(s){Ce(t,e,s)}else n.current=null}function $b(t){var{type:e,memoizedProps:n,stateNode:i}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ce(t,t.return,s)}}function tm(t,e,n){try{var i=t.stateNode;JR(i,t.type,n,e),i[pi]=e}catch(s){Ce(t,t.return,s)}}function tM(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function em(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||tM(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vm(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=Ws));else if(i!==4&&(i===27&&Wa(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Vm(t,e,n),t=t.sibling;t!==null;)Vm(t,e,n),t=t.sibling}function sf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&Wa(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(sf(t,e,n),t=t.sibling;t!==null;)sf(t,e,n),t=t.sibling}function eM(t){var{stateNode:e,memoizedProps:n}=t;try{for(var i=t.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);Vn(e,i,n),e[Hn]=t,e[pi]=n}catch(a){Ce(t,t.return,a)}}var ks=!1,mn=!1,nm=!1,Hx=typeof WeakSet==="function"?WeakSet:Set,Nn=null;function LR(t,e){if(t=t.containerInfo,jm=mf,t=XS(t),v0(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch(S){n=null;break t}var r=0,o=-1,l=-1,c=0,h=0,d=t,u=null;e:for(;;){for(var p;;){if(d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)===null)break;u=d,d=p}for(;;){if(d===t)break e;if(u===n&&++c===s&&(o=r),u===a&&++h===i&&(l=r),(p=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;$m={focusedElem:t,selectionRange:n},mf=!1;for(Nn=e;Nn!==null;)if(e=Nn,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Nn=t;else for(;Nn!==null;){switch(e=Nn,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)s=t[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,n=e,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var y=Rr(n.type,s);t=i.getSnapshotBeforeUpdate(y,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(S){Ce(n,n.return,S)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)e0(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":e0(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(it(163))}if(t=e.sibling,t!==null){t.return=e.return,Nn=t;break}Nn=e.return}}function nM(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:zs(t,n),i&4&&qc(5,n);break;case 1:if(zs(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Ce(n,n.return,r)}else{var s=Rr(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(s,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Ce(n,n.return,r)}}i&64&&Jb(n),i&512&&_c(n,n.return);break;case 3:if(zs(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{cb(t,e)}catch(r){Ce(n,n.return,r)}}break;case 27:e===null&&i&4&&eM(n);case 26:case 5:zs(t,n),e===null&&i&4&&$b(n),i&512&&_c(n,n.return);break;case 12:zs(t,n);break;case 31:zs(t,n),i&4&&aM(t,n);break;case 13:zs(t,n),i&4&&rM(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=GR.bind(null,n),aC(t,n))));break;case 22:if(i=n.memoizedState!==null||ks,!i){e=e!==null&&e.memoizedState!==null||mn,s=ks;var a=mn;ks=i,(mn=e)&&!a?Hs(t,n,(n.subtreeFlags&8772)!==0):zs(t,n),ks=s,mn=a}break;case 30:break;default:zs(t,n)}}function iM(t){var e=t.alternate;e!==null&&(t.alternate=null,iM(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&h0(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,hi=!1;function Bs(t,e,n){for(n=n.child;n!==null;)sM(t,e,n),n=n.sibling}function sM(t,e,n){if(wi&&typeof wi.onCommitFiberUnmount==="function")try{wi.onCommitFiberUnmount(zc,n)}catch(a){}switch(n.tag){case 26:mn||bs(n,e),Bs(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:mn||bs(n,e);var i=Ke,s=hi;Wa(n.type)&&(Ke=n.stateNode,hi=!1),Bs(t,e,n),Mc(n.stateNode),Ke=i,hi=s;break;case 5:mn||bs(n,e);case 6:if(i=Ke,s=hi,Ke=null,Bs(t,e,n),Ke=i,hi=s,Ke!==null)if(hi)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(n.stateNode)}catch(a){Ce(n,e,a)}else try{Ke.removeChild(n.stateNode)}catch(a){Ce(n,e,a)}break;case 18:Ke!==null&&(hi?(t=Ke,$x(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Ko(t)):$x(Ke,n.stateNode));break;case 4:i=Ke,s=hi,Ke=n.stateNode.containerInfo,hi=!0,Bs(t,e,n),Ke=i,hi=s;break;case 0:case 11:case 14:case 15:Ga(2,n,e),mn||Ga(4,n,e),Bs(t,e,n);break;case 1:mn||(bs(n,e),i=n.stateNode,typeof i.componentWillUnmount==="function"&&jb(n,e,i)),Bs(t,e,n);break;case 21:Bs(t,e,n);break;case 22:mn=(i=mn)||n.memoizedState!==null,Bs(t,e,n),mn=i;break;default:Bs(t,e,n)}}function aM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ko(t)}catch(n){Ce(e,e.return,n)}}}function rM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ko(t)}catch(n){Ce(e,e.return,n)}}function UR(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Hx),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Hx),e;default:throw Error(it(435,t.tag))}}function Sh(t,e){var n=UR(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var s=kR.bind(null,t,i);i.then(s,s)}})}function ci(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Wa(o.type)){Ke=o.stateNode,hi=!1;break t}break;case 5:Ke=o.stateNode,hi=!1;break t;case 3:case 4:Ke=o.stateNode.containerInfo,hi=!0;break t}o=o.return}if(Ke===null)throw Error(it(160));sM(a,r,s),Ke=null,hi=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)oM(e,t),e=e.sibling}var rs=null;function oM(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:ci(e,t),ui(t),i&4&&(Ga(3,t,t.return),qc(3,t),Ga(5,t,t.return));break;case 1:ci(e,t),ui(t),i&512&&(mn||n===null||bs(n,n.return)),i&64&&ks&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=rs;if(ci(e,t),ui(t),i&512&&(mn||n===null||bs(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){t:{i=t.type,n=t.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":if(a=s.getElementsByTagName("title")[0],!a||a[kc]||a[Hn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"));Vn(a,i,n),a[Hn]=t,Dn(a),i=a;break t;case"link":var r=rS("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),Vn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=rS("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),Vn(a,i,n),s.head.appendChild(a);break;default:throw Error(it(468,i))}a[Hn]=t,Dn(a),i=a}t.stateNode=i}else oS(s,t.type,t.stateNode);else t.stateNode=aS(s,i,t.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?oS(s,t.type,t.stateNode):aS(s,i,t.memoizedProps)):i===null&&t.stateNode!==null&&tm(t,t.memoizedProps,n.memoizedProps)}break;case 27:ci(e,t),ui(t),i&512&&(mn||n===null||bs(n,n.return)),n!==null&&i&4&&tm(t,t.memoizedProps,n.memoizedProps);break;case 5:if(ci(e,t),ui(t),i&512&&(mn||n===null||bs(n,n.return)),t.flags&32){s=t.stateNode;try{ko(s,"")}catch(y){Ce(t,t.return,y)}}i&4&&t.stateNode!=null&&(s=t.memoizedProps,tm(t,s,n!==null?n.memoizedProps:s)),i&1024&&(nm=!0);break;case 6:if(ci(e,t),ui(t),i&4){if(t.stateNode===null)throw Error(it(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(y){Ce(t,t.return,y)}}break;case 3:if(Bh=null,s=rs,rs=ff(e.containerInfo),ci(e,t),rs=s,ui(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ko(e.containerInfo)}catch(y){Ce(t,t.return,y)}nm&&(nm=!1,lM(t));break;case 4:i=rs,rs=ff(t.stateNode.containerInfo),ci(e,t),ui(t),rs=i;break;case 12:ci(e,t),ui(t);break;case 31:ci(e,t),ui(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Sh(t,i)));break;case 13:ci(e,t),ui(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(Cf=Ti()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Sh(t,i)));break;case 22:s=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=ks,h=mn;if(ks=c||s,mn=h||l,ci(e,t),mn=h,ks=c,ui(t),i&8192)t:for(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,s&&(n===null||l||ks||mn||gr(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,u=d!==void 0&&d!==null&&d.hasOwnProperty("display")?d.display:null;o.style.display=u==null||typeof u==="boolean"?"":(""+u).trim()}}catch(y){Ce(l,l.return,y)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(y){Ce(l,l.return,y)}}}else if(e.tag===18){if(n===null){l=e;try{var p=l.stateNode;s?tS(p,!0):tS(l.stateNode,!1)}catch(y){Ce(l,l.return,y)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Sh(t,n))));break;case 19:ci(e,t),ui(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Sh(t,i)));break;case 30:break;case 21:break;default:ci(e,t),ui(t)}}function ui(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(tM(i)){n=i;break}i=i.return}if(n==null)throw Error(it(160));switch(n.tag){case 27:var s=n.stateNode,a=em(t);sf(t,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(ko(r,""),n.flags&=-33);var o=em(t);sf(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=em(t);Vm(t,c,l);break;default:throw Error(it(161))}}catch(h){Ce(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function lM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;lM(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function zs(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)nM(t,e.alternate,e),e=e.sibling}function gr(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Ga(4,e,e.return),gr(e);break;case 1:bs(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&jb(e,e.return,n),gr(e);break;case 27:Mc(e.stateNode);case 26:case 5:bs(e,e.return),gr(e);break;case 22:e.memoizedState===null&&gr(e);break;case 30:gr(e);break;default:gr(e)}t=t.sibling}}function Hs(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var i=e.alternate,s=t,a=e,r=a.flags;switch(a.tag){case 0:case 11:case 15:Hs(s,a,n),qc(4,a);break;case 1:if(Hs(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount==="function")try{s.componentDidMount()}catch(c){Ce(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)lb(l[s],o)}catch(c){Ce(i,i.return,c)}}n&&r&64&&Jb(a),_c(a,a.return);break;case 27:eM(a);case 26:case 5:Hs(s,a,n),n&&i===null&&r&4&&$b(a),_c(a,a.return);break;case 12:Hs(s,a,n);break;case 31:Hs(s,a,n),n&&r&4&&aM(s,a);break;case 13:Hs(s,a,n),n&&r&4&&rM(s,a);break;case 22:a.memoizedState===null&&Hs(s,a,n),_c(a,a.return);break;case 30:break;default:Hs(s,a,n)}e=e.sibling}}function V0(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Wc(n))}function W0(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Wc(t))}function as(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cM(t,e,n,i),e=e.sibling}function cM(t,e,n,i){var s=e.flags;switch(e.tag){case 0:case 11:case 15:as(t,e,n,i),s&2048&&qc(9,e);break;case 1:as(t,e,n,i);break;case 3:as(t,e,n,i),s&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Wc(t)));break;case 12:if(s&2048){as(t,e,n,i),t=e.stateNode;try{var a=e.memoizedProps,r=a.id,o=a.onPostCommit;typeof o==="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Ce(e,e.return,l)}}else as(t,e,n,i);break;case 31:as(t,e,n,i);break;case 13:as(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,r=e.alternate,e.memoizedState!==null?a._visibility&2?as(t,e,n,i):xc(t,e):a._visibility&2?as(t,e,n,i):(a._visibility|=2,yo(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),s&2048&&V0(r,e);break;case 24:as(t,e,n,i),s&2048&&W0(e.alternate,e);break;default:as(t,e,n,i)}}function yo(t,e,n,i,s){s=s&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var a=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:yo(a,r,o,l,s),qc(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?yo(a,r,o,l,s):xc(a,r):(h._visibility|=2,yo(a,r,o,l,s)),s&&c&2048&&V0(r.alternate,r);break;case 24:yo(a,r,o,l,s),s&&c&2048&&W0(r.alternate,r);break;default:yo(a,r,o,l,s)}e=e.sibling}}function xc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,s=i.flags;switch(i.tag){case 22:xc(n,i),s&2048&&V0(i.alternate,i);break;case 24:xc(n,i),s&2048&&W0(i.alternate,i);break;default:xc(n,i)}e=e.sibling}}var lc=8192;function vo(t,e,n){if(t.subtreeFlags&lc)for(t=t.child;t!==null;)uM(t,e,n),t=t.sibling}function uM(t,e,n){switch(t.tag){case 26:vo(t,e,n),t.flags&lc&&t.memoizedState!==null&&vC(n,rs,t.memoizedState,t.memoizedProps);break;case 5:vo(t,e,n);break;case 3:case 4:var i=rs;rs=ff(t.stateNode.containerInfo),vo(t,e,n),rs=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=lc,lc=16777216,vo(t,e,n),lc=i):vo(t,e,n));break;default:vo(t,e,n)}}function hM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function tc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Nn=i,dM(i,t)}hM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)fM(t),t=t.sibling}function fM(t){switch(t.tag){case 0:case 11:case 15:tc(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:tc(t);break;case 12:tc(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ph(t)):tc(t);break;default:tc(t)}}function Ph(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Nn=i,dM(i,t)}hM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ga(8,e,e.return),Ph(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Ph(e));break;default:Ph(e)}t=t.sibling}}function dM(t,e){for(;Nn!==null;){var n=Nn;switch(n.tag){case 0:case 11:case 15:Ga(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Wc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Nn=i;else t:for(n=t;Nn!==null;){i=Nn;var s=i.sibling,a=i.return;if(iM(i),i===n){Nn=null;break t}if(s!==null){s.return=a,Nn=s;break t}Nn=a}}}var OR={getCacheForType:function(t){var e=kn(gn),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return kn(gn).controller.signal}},IR=typeof WeakMap==="function"?WeakMap:Map,Se=0,Fe=null,ce=null,fe=0,Re=0,Si=null,Ca=!1,tl=!1,X0=!1,$s=0,en=0,ka=0,Mr=0,q0=0,Ei=0,qo=0,Sc=null,fi=null,Wm=!1,Cf=0,pM=0,af=1/0,rf=null,Oa=null,Mn=0,Ia=null,Yo=null,Zs=0,Xm=0,qm=null,mM=null,bc=0,Ym=null;function Vi(){return(Se&2)!==0&&fe!==0?fe&-fe:Yt.T!==null?Z0():AS()}function gM(){if(Ei===0)if((fe&536870912)===0||ge){var t=dh;dh<<=1,(dh&3932160)===0&&(dh=262144),Ei=t}else Ei=536870912;return t=Ci.current,t!==null&&(t.flags|=32),Ei}function di(t,e,n){if(t===Fe&&(Re===2||Re===9)||t.cancelPendingCommit!==null)Zo(t,0),Na(t,fe,Ei,!1);if(yf(t,n),(Se&2)===0||t!==Fe)t===Fe&&((Se&2)===0&&(Mr|=n),en===4&&Na(t,fe,Ei,!1)),ta(t)}function vM(t,e,n){if((Se&6)!==0)throw Error(it(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Hc(t,e),s=i?BR(t,e):im(t,e,!0),a=i;do{if(s===0){tl&&!i&&Na(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!PR(n)){s=im(t,e,!1),a=!1;continue}if(s===2){if(a=e,t.errorRecoveryDisabledLanes&a)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;s=Sc;var l=o.current.memoizedState.isDehydrated;if(l&&(Zo(o,r).flags|=256),r=im(o,r,!1),r!==2){if(X0&&!l){o.errorRecoveryDisabledLanes|=a,Mr|=a,s=4;break t}a=fi,fi=s,a!==null&&(fi===null?fi=a:fi.push.apply(fi,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Zo(t,0),Na(t,e,0,!0);break}t:{switch(i=t,a=s,a){case 0:case 1:throw Error(it(345));case 4:if((e&4194048)!==e)break;case 6:Na(i,e,Ei,!Ca);break t;case 2:fi=null;break;case 3:case 5:break;default:throw Error(it(329))}if((e&62914560)===e&&(s=Cf+300-Ti(),10<s)){if(Na(i,e,Ei,!Ca),vf(i,0,!0)!==0)break t;Zs=e,i.timeoutHandle=BM(Gx.bind(null,i,n,fi,rf,Wm,e,Ei,Mr,qo,Ca,a,"Throttled",-0,0),s);break t}Gx(i,n,fi,rf,Wm,e,Ei,Mr,qo,Ca,a,null,-0,0)}}break}while(1);ta(t)}function Gx(t,e,n,i,s,a,r,o,l,c,h,d,u,p){if(t.timeoutHandle=-1,d=e.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ws},uM(e,a,d);var y=(a&62914560)===a?Cf-Ti():(a&4194048)===a?pM-Ti():0;if(y=yC(d,y),y!==null){Zs=a,t.cancelPendingCommit=y(Vx.bind(null,t,e,a,n,i,s,r,o,l,h,d,null,u,p)),Na(t,a,r,!c);return}}Vx(t,e,a,n,i,s,r,o,l)}function PR(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Ri(a(),s))return!1}catch(r){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Na(t,e,n,i){e&=~q0,e&=~Mr,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var s=e;0<s;){var a=31-Ai(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&MS(t,n,e)}function Nf(){return(Se&6)===0?(Yc(0,!1),!1):!0}function Y0(){if(ce!==null){if(Re===0)var t=ce.return;else t=ce,Xs=Ur=null,L0(t),Fo=null,Nc=0,t=ce;for(;t!==null;)Kb(t.alternate,t),t=t.return;ce=null}}function Zo(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,tC(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Zs=0,Y0(),Fe=t,ce=n=qs(t.current,null),fe=e,Re=0,Si=null,Ca=!1,tl=Hc(t,e),X0=!1,qo=Ei=q0=Mr=ka=en=0,fi=Sc=null,Wm=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var s=31-Ai(i),a=1<<s;e|=t[s],i&=~a}return $s=e,bf(),n}function yM(t,e){ne=null,Yt.H=Lc,e===$o||e===Ef?(e=_x(),Re=3):e===T0?(e=_x(),Re=4):Re=e===G0?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,Si=e,ce===null&&(en=1,ef(t,Hi(e,t.current)))}function _M(){var t=Ci.current;return t===null?!0:(fe&4194048)===fe?ki===null?!0:!1:(fe&62914560)===fe||(fe&536870912)!==0?t===ki:!1}function xM(){var t=Yt.H;return Yt.H=Lc,t===null?Lc:t}function SM(){var t=Yt.A;return Yt.A=OR,t}function of(){en=4,Ca||(fe&4194048)!==fe&&Ci.current!==null||(tl=!0),(ka&134217727)===0&&(Mr&134217727)===0||Fe===null||Na(Fe,fe,Ei,!1)}function im(t,e,n){var i=Se;Se|=2;var s=xM(),a=SM();if(Fe!==t||fe!==e)rf=null,Zo(t,e);e=!1;var r=en;t:do try{if(Re!==0&&ce!==null){var o=ce,l=Si;switch(Re){case 8:Y0(),r=6;break t;case 3:case 2:case 9:case 6:Ci.current===null&&(e=!0);var c=Re;if(Re=0,Si=null,Lo(t,o,l,c),n&&tl){r=0;break t}break;default:c=Re,Re=0,Si=null,Lo(t,o,l,c)}}FR(),r=en;break}catch(h){yM(t,h)}while(1);return e&&t.shellSuspendCounter++,Xs=Ur=null,Se=i,Yt.H=s,Yt.A=a,ce===null&&(Fe=null,fe=0,bf()),r}function FR(){for(;ce!==null;)bM(ce)}function BR(t,e){var n=Se;Se|=2;var i=xM(),s=SM();Fe!==t||fe!==e?(rf=null,af=Ti()+500,Zo(t,e)):tl=Hc(t,e);t:do try{if(Re!==0&&ce!==null){e=ce;var a=Si;e:switch(Re){case 1:Re=0,Si=null,Lo(t,e,a,1);break;case 2:case 9:if(yx(a)){Re=0,Si=null,kx(e);break}e=function(){Re!==2&&Re!==9||Fe!==t||(Re=7),ta(t)},a.then(e,e);break t;case 3:Re=7;break t;case 4:Re=5;break t;case 7:yx(a)?(Re=0,Si=null,kx(e)):(Re=0,Si=null,Lo(t,e,a,7));break;case 5:var r=null;switch(ce.tag){case 26:r=ce.memoizedState;case 5:case 27:var o=ce;if(r?VM(r):o.stateNode.complete){Re=0,Si=null;var l=o.sibling;if(l!==null)ce=l;else{var c=o.return;c!==null?(ce=c,Df(c)):ce=null}break e}}Re=0,Si=null,Lo(t,e,a,5);break;case 6:Re=0,Si=null,Lo(t,e,a,6);break;case 8:Y0(),en=6;break t;default:throw Error(it(462))}}zR();break}catch(h){yM(t,h)}while(1);if(Xs=Ur=null,Yt.H=i,Yt.A=s,Se=n,ce!==null)return 0;return Fe=null,fe=0,bf(),en}function zR(){for(;ce!==null&&!aA();)bM(ce)}function bM(t){var e=Qb(t.alternate,t,$s);t.memoizedProps=t.pendingProps,e===null?Df(t):ce=e}function kx(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Ix(n,e,e.pendingProps,e.type,void 0,fe);break;case 11:e=Ix(n,e,e.pendingProps,e.type.render,e.ref,fe);break;case 5:L0(e);default:Kb(n,e),e=ce=$S(e,$s),e=Qb(n,e,$s)}t.memoizedProps=t.pendingProps,e===null?Df(t):ce=e}function Lo(t,e,n,i){Xs=Ur=null,L0(e),Fo=null,Nc=0;var s=e.return;try{if(AR(t,s,e,n,fe)){en=1,ef(t,Hi(n,t.current)),ce=null;return}}catch(a){if(s!==null)throw ce=s,a;en=1,ef(t,Hi(n,t.current)),ce=null;return}if(e.flags&32768){if(ge||i===1)t=!0;else if(tl||(fe&536870912)!==0)t=!1;else if(Ca=t=!0,i===2||i===9||i===3||i===6)i=Ci.current,i!==null&&i.tag===13&&(i.flags|=16384);MM(e,t)}else Df(e)}function Df(t){var e=t;do{if((e.flags&32768)!==0){MM(e,Ca);return}t=e.return;var n=NR(e.alternate,e,$s);if(n!==null){ce=n;return}if(e=e.sibling,e!==null){ce=e;return}ce=e=t}while(e!==null);en===0&&(en=5)}function MM(t,e){do{var n=DR(t.alternate,t);if(n!==null){n.flags&=32767,ce=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ce=t;return}ce=t=n}while(t!==null);en=6,ce=null}function Vx(t,e,n,i,s,a,r,o,l){t.cancelPendingCommit=null;do Lf();while(Mn!==0);if((Se&6)!==0)throw Error(it(327));if(e!==null){if(e===t.current)throw Error(it(177));if(a=e.lanes|e.childLanes,a|=y0,mA(t,n,a,r,o,l),t===Fe&&(ce=Fe=null,fe=0),Yo=e,Ia=t,Zs=n,Xm=a,qm=s,mM=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,VR(Wh,function(){return RM(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=Yt.T,Yt.T=null,s=be.p,be.p=2,r=Se,Se|=4;try{LR(t,e,n)}finally{Se=r,be.p=s,Yt.T=i}}Mn=1,EM(),TM(),wM()}}function EM(){if(Mn===1){Mn=0;var t=Ia,e=Yo,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Yt.T,Yt.T=null;var i=be.p;be.p=2;var s=Se;Se|=4;try{oM(e,t);var a=$m,r=XS(t.containerInfo),{focusedElem:o,selectionRange:l}=a;if(r!==o&&o&&o.ownerDocument&&WS(o.ownerDocument.documentElement,o)){if(l!==null&&v0(o)){var{start:c,end:h}=l;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,u=d&&d.defaultView||window;if(u.getSelection){var p=u.getSelection(),y=o.textContent.length,S=Math.min(l.start,y),g=l.end===void 0?S:Math.min(l.end,y);!p.extend&&S>g&&(r=g,g=S,S=r);var f=hx(o,S),m=hx(o,g);if(f&&m&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var _=d.createRange();_.setStart(f.node,f.offset),p.removeAllRanges(),S>g?(p.addRange(_),p.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),p.addRange(_))}}}}d=[];for(p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}mf=!!jm,$m=jm=null}finally{Se=s,be.p=i,Yt.T=n}}t.current=e,Mn=2}}function TM(){if(Mn===2){Mn=0;var t=Ia,e=Yo,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Yt.T,Yt.T=null;var i=be.p;be.p=2;var s=Se;Se|=4;try{nM(t,e.alternate,e)}finally{Se=s,be.p=i,Yt.T=n}}Mn=3}}function wM(){if(Mn===4||Mn===3){Mn=0,rA();var t=Ia,e=Yo,n=Zs,i=mM;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Mn=5:(Mn=0,Yo=Ia=null,AM(t,t.pendingLanes));var s=t.pendingLanes;if(s===0&&(Oa=null),u0(n),e=e.stateNode,wi&&typeof wi.onCommitFiberRoot==="function")try{wi.onCommitFiberRoot(zc,e,void 0,(e.current.flags&128)===128)}catch(l){}if(i!==null){e=Yt.T,s=be.p,be.p=2,Yt.T=null;try{for(var a=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Yt.T=e,be.p=s}}(Zs&3)!==0&&Lf(),ta(t),s=t.pendingLanes,(n&261930)!==0&&(s&42)!==0?t===Ym?bc++:(bc=0,Ym=t):bc=0,Yc(0,!1)}}function AM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Wc(e)))}function Lf(){return EM(),TM(),wM(),RM()}function RM(){if(Mn!==5)return!1;var t=Ia,e=Xm;Xm=0;var n=u0(Zs),i=Yt.T,s=be.p;try{be.p=32>n?32:n,Yt.T=null,n=qm,qm=null;var a=Ia,r=Zs;if(Mn=0,Yo=Ia=null,Zs=0,(Se&6)!==0)throw Error(it(331));var o=Se;if(Se|=4,fM(a.current),cM(a,a.current,r,n),Se=o,Yc(0,!1),wi&&typeof wi.onPostCommitFiberRoot==="function")try{wi.onPostCommitFiberRoot(zc,a)}catch(l){}return!0}finally{be.p=s,Yt.T=i,AM(t,e)}}function Wx(t,e,n){e=Hi(n,e),e=Hm(t.stateNode,e,2),t=br(t,e,2),t!==null&&(yf(t,2),ta(t))}function Ce(t,e,n){if(t.tag===3)Wx(t,t,n);else for(;e!==null;){if(e.tag===3){Wx(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof i.componentDidCatch==="function"&&(Oa===null||!Oa.has(i))){t=Hi(n,t),n=Vb(2),i=br(e,n,2),i!==null&&(Wb(n,i,e,t),yf(i,2),ta(i));break}}e=e.return}}function sm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new IR;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(X0=!0,s.add(n),t=HR.bind(null,t,e,n),e.then(t,t))}function HR(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Fe===t&&(fe&n)===n&&(en===4||en===3&&(fe&62914560)===fe&&300>Ti()-Cf?(Se&2)===0&&Zo(t,0):q0|=n,qo===fe&&(qo=0)),ta(t)}function CM(t,e){e===0&&(e=bS()),t=Lr(t,e),t!==null&&(yf(t,e),ta(t))}function GR(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),CM(t,n)}function kR(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:i,memoizedState:s}=t;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(it(314))}i!==null&&i.delete(e),CM(t,n)}function VR(t,e){return c0(t,e)}var lf=null,_o=null,Zm=!1,cf=!1,am=!1,Da=0;function ta(t){t!==_o&&t.next===null&&(_o===null?lf=_o=t:_o=_o.next=t),cf=!0,Zm||(Zm=!0,XR())}function Yc(t,e){if(!am&&cf){am=!0;do{var n=!1;for(var i=lf;i!==null;){if(!e)if(t!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Ai(42|t)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Xx(i,a))}else a=fe,a=vf(i,i===Fe?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Hc(i,a)||(n=!0,Xx(i,a));i=i.next}}while(n);am=!1}}function WR(){NM()}function NM(){cf=Zm=!1;var t=0;Da!==0&&$R()&&(t=Da);for(var e=Ti(),n=null,i=lf;i!==null;){var s=i.next,a=DM(i,e);if(a===0)i.next=null,n===null?lf=s:n.next=s,s===null&&(_o=n);else if(n=i,t!==0||(a&3)!==0)cf=!0;i=s}Mn!==0&&Mn!==5||Yc(t,!1),Da!==0&&(Da=0)}function DM(t,e){for(var{suspendedLanes:n,pingedLanes:i,expirationTimes:s}=t,a=t.pendingLanes&-62914561;0<a;){var r=31-Ai(a),o=1<<r,l=s[r];if(l===-1){if((o&n)===0||(o&i)!==0)s[r]=pA(o,e)}else l<=e&&(t.expiredLanes|=o);a&=~o}if(e=Fe,n=fe,n=vf(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(Re===2||Re===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Ip(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Hc(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Ip(i),u0(n)){case 2:case 8:n=xS;break;case 32:n=Wh;break;case 268435456:n=SS;break;default:n=Wh}return i=LM.bind(null,t),n=c0(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Ip(i),t.callbackPriority=2,t.callbackNode=null,2}function LM(t,e){if(Mn!==0&&Mn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Lf()&&t.callbackNode!==n)return null;var i=fe;if(i=vf(t,t===Fe?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0)return null;return vM(t,i,e),DM(t,Ti()),t.callbackNode!=null&&t.callbackNode===n?LM.bind(null,t):null}function Xx(t,e){if(Lf())return null;vM(t,e,!0)}function XR(){eC(function(){(Se&6)!==0?c0(_S,WR):NM()})}function Z0(){if(Da===0){var t=Vo;t===0&&(t=fh,fh<<=1,(fh&261888)===0&&(fh=256)),Da=t}return Da}function qx(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:wh(""+t)}function Yx(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function qR(t,e,n,i,s){if(e==="submit"&&n&&n.stateNode===s){var a=qx((s[pi]||null).action),r=i.submitter;r&&(e=(e=r[pi]||null)?qx(e.formAction):r.getAttribute("formAction"),e!==null&&(a=e,r=null));var o=new _f("action","action",null,i,s);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Da!==0){var l=r?Yx(s,r):new FormData(s);Bm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a==="function"&&(o.preventDefault(),l=r?Yx(s,r):new FormData(s),Bm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(cc=0;cc<wm.length;cc++)uc=wm[cc],Qm=uc.toLowerCase(),Km=uc[0].toUpperCase()+uc.slice(1),os(Qm,"on"+Km);var uc,Qm,Km,cc;os(YS,"onAnimationEnd");os(ZS,"onAnimationIteration");os(QS,"onAnimationStart");os("dblclick","onDoubleClick");os("focusin","onFocus");os("focusout","onBlur");os(oR,"onTransitionRun");os(lR,"onTransitionStart");os(cR,"onTransitionCancel");os(KS,"onTransitionEnd");Go("onMouseEnter",["mouseout","mouseover"]);Go("onMouseLeave",["mouseout","mouseover"]);Go("onPointerEnter",["pointerout","pointerover"]);Go("onPointerLeave",["pointerout","pointerover"]);Cr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Cr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Cr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Cr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Cr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Cr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Uc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),YR=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Uc));function UM(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;t:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){qh(h)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){qh(h)}s.currentTarget=null,a=l}}}}function le(t,e){var n=e[ym];n===void 0&&(n=e[ym]=new Set);var i=t+"__bubble";n.has(i)||(IM(e,t,2,!1),n.add(i))}function rm(t,e,n){var i=0;e&&(i|=4),IM(n,t,i,e)}var bh="_reactListening"+Math.random().toString(36).slice(2);function OM(t){if(!t[bh]){t[bh]=!0,RS.forEach(function(n){n!=="selectionchange"&&(YR.has(n)||rm(n,!1,t),rm(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[bh]||(e[bh]=!0,rm("selectionchange",!1,e))}}function IM(t,e,n,i){switch(qM(e)){case 2:var s=MC;break;case 8:s=EC;break;default:s=j0}n=s.bind(null,e,n,t),s=void 0,!Mm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function om(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Mo(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}PS(function(){var c=a,h=d0(n),d=[];t:{var u=JS.get(t);if(u!==void 0){var p=_f,y=t;switch(t){case"keypress":if(Rh(n)===0)break t;case"keydown":case"keyup":p=zA;break;case"focusin":y="focus",p=Hp;break;case"focusout":y="blur",p=Hp;break;case"beforeblur":case"afterblur":p=Hp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=nx;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=AA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=kA;break;case YS:case ZS:case QS:p=NA;break;case KS:p=WA;break;case"scroll":case"scrollend":p=TA;break;case"wheel":p=qA;break;case"copy":case"cut":case"paste":p=LA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=sx;break;case"toggle":case"beforetoggle":p=ZA}var S=(e&4)!==0,g=!S&&(t==="scroll"||t==="scrollend"),f=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,_;m!==null;){var x=m;if(_=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||_===null||f===null||(x=Tc(m,f),x!=null&&S.push(Oc(m,x,_))),g)break;m=m.return}0<S.length&&(u=new p(u,y,null,n,h),d.push({event:u,listeners:S}))}}if((e&7)===0){t:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==bm&&(y=n.relatedTarget||n.fromElement)&&(Mo(y)||y[Gc]))break t;if(p||u){if(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,p){if(y=n.relatedTarget||n.toElement,p=c,y=y?Mo(y):null,y!==null&&(g=Bc(y),S=y.tag,y!==g||S!==5&&S!==27&&S!==6))y=null}else p=null,y=c;if(p!==y){if(S=nx,x="onMouseLeave",f="onMouseEnter",m="mouse",t==="pointerout"||t==="pointerover")S=sx,x="onPointerLeave",f="onPointerEnter",m="pointer";if(g=p==null?u:sc(p),_=y==null?u:sc(y),u=new S(x,m+"leave",p,n,h),u.target=g,u.relatedTarget=_,x=null,Mo(h)===c&&(S=new S(f,m+"enter",y,n,h),S.target=_,S.relatedTarget=g,x=S),g=x,p&&y)e:{S=ZR,f=p,m=y,_=0;for(x=f;x;x=S(x))_++;x=0;for(var T=m;T;T=S(T))x++;for(;0<_-x;)f=S(f),_--;for(;0<x-_;)m=S(m),x--;for(;_--;){if(f===m||m!==null&&f===m.alternate){S=f;break e}f=S(f),m=S(m)}S=null}else S=null;p!==null&&Zx(d,u,p,S,!1),y!==null&&g!==null&&Zx(d,g,y,S,!0)}}}t:{if(u=c?sc(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=lx;else if(ox(u))if(kS)A=sR;else{A=nR;var v=eR}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&f0(c.elementType)&&(A=lx):A=iR;if(A&&(A=A(t,c))){GS(d,A,n,h);break t}v&&v(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&Sm(u,"number",u.value)}switch(v=c?sc(c):window,t){case"focusin":if(ox(v)||v.contentEditable==="true")wo=v,Em=c,dc=null;break;case"focusout":dc=Em=wo=null;break;case"mousedown":Tm=!0;break;case"contextmenu":case"mouseup":case"dragend":Tm=!1,fx(d,n,h);break;case"selectionchange":if(rR)break;case"keydown":case"keyup":fx(d,n,h)}var M;if(g0)t:{switch(t){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else To?zS(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");if(R&&(BS&&n.locale!=="ko"&&(To||R!=="onCompositionStart"?R==="onCompositionEnd"&&To&&(M=FS()):(Ra=h,p0=("value"in Ra)?Ra.value:Ra.textContent,To=!0)),v=uf(c,R),0<v.length&&(R=new ix(R,t,null,n,h),d.push({event:R,listeners:v}),M?R.data=M:(M=HS(n),M!==null&&(R.data=M)))),M=KA?JA(t,n):jA(t,n))R=uf(c,"onBeforeInput"),0<R.length&&(v=new ix("onBeforeInput","beforeinput",null,n,h),d.push({event:v,listeners:R}),v.data=M);qR(d,t,c,n,h)}UM(d,e)})}function Oc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function uf(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Tc(t,n),s!=null&&i.unshift(Oc(t,s,a)),s=Tc(t,e),s!=null&&i.push(Oc(t,s,a))),t.tag===3)return i;t=t.return}return[]}function ZR(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function Zx(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Tc(n,a),c!=null&&r.unshift(Oc(n,c,l))):s||(c=Tc(n,a),c!=null&&r.push(Oc(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var QR=/\r\n?/g,KR=/\u0000|\uFFFD/g;function Qx(t){return(typeof t==="string"?t:""+t).replace(QR,`
`).replace(KR,"")}function PM(t,e){return e=Qx(e),Qx(t)===e?!0:!1}function Ie(t,e,n,i,s,a){switch(n){case"children":typeof i==="string"?e==="body"||e==="textarea"&&i===""||ko(t,i):(typeof i==="number"||typeof i==="bigint")&&e!=="body"&&ko(t,""+i);break;case"className":mh(t,"class",i);break;case"tabIndex":mh(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":mh(t,n,i);break;case"style":IS(t,i,a);break;case"data":if(e!=="object"){mh(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i==="function"||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=wh(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a==="function"&&(n==="formAction"?(e!=="input"&&Ie(t,e,"name",s.name,s,null),Ie(t,e,"formEncType",s.formEncType,s,null),Ie(t,e,"formMethod",s.formMethod,s,null),Ie(t,e,"formTarget",s.formTarget,s,null)):(Ie(t,e,"encType",s.encType,s,null),Ie(t,e,"method",s.method,s,null),Ie(t,e,"target",s.target,s,null)));if(i==null||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=wh(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Ws);break;case"onScroll":i!=null&&le("scroll",t);break;case"onScrollEnd":i!=null&&le("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"muted":t.muted=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i==="function"||typeof i==="boolean"||typeof i==="symbol"){t.removeAttribute("xlink:href");break}n=wh(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i==="function"||typeof i==="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":le("beforetoggle",t),le("toggle",t),Th(t,"popover",i);break;case"xlinkActuate":Ps(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ps(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ps(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ps(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ps(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ps(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ps(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ps(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ps(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Th(t,"is",i);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=MA.get(n)||n,Th(t,n,i)}}function Jm(t,e,n,i,s,a){switch(n){case"style":IS(t,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));t.innerHTML=n}}break;case"children":typeof i==="string"?ko(t,i):(typeof i==="number"||typeof i==="bigint")&&ko(t,""+i);break;case"onScroll":i!=null&&le("scroll",t);break;case"onScrollEnd":i!=null&&le("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Ws);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!CS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),e=n.slice(2,s?n.length-7:void 0),a=t[pi]||null,a=a!=null?a[n]:null,typeof a==="function"&&t.removeEventListener(e,a,s),typeof i==="function")){typeof a!=="function"&&a!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,s);break t}n in t?t[n]=i:i===!0?t.setAttribute(n,""):Th(t,n,i)}}}function Vn(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",t),le("load",t);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(it(137,e));default:Ie(t,e,a,r,n,null)}}s&&Ie(t,e,"srcSet",n.srcSet,n,null),i&&Ie(t,e,"src",n.src,n,null);return;case"input":le("invalid",t);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":s=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":a=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(it(137,e));break;default:Ie(t,e,i,h,n,null)}}LS(t,a,o,l,c,r,s,!1);return;case"select":le("invalid",t),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Ie(t,e,s,o,n,null)}e=a,n=r,t.multiple=!!i,e!=null?Oo(t,!!i,e,!1):n!=null&&Oo(t,!!i,n,!0);return;case"textarea":le("invalid",t),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(it(91));break;default:Ie(t,e,r,o,n,null)}OS(t,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!=="function"&&typeof i!=="symbol";break;default:Ie(t,e,l,i,n,null)}return;case"dialog":le("beforetoggle",t),le("toggle",t),le("cancel",t),le("close",t);break;case"iframe":case"object":le("load",t);break;case"video":case"audio":for(i=0;i<Uc.length;i++)le(Uc[i],t);break;case"image":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"embed":case"source":case"link":le("error",t),le("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(it(137,e));default:Ie(t,e,c,i,n,null)}return;default:if(f0(e)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&Jm(t,e,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Ie(t,e,o,i,n,null))}function JR(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Ie(t,e,p,null,i,d)}}for(var u in i){var p=i[u];if(d=n[u],i.hasOwnProperty(u)&&(p!=null||d!=null))switch(u){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":h=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(it(137,e));break;default:p!==d&&Ie(t,e,u,p,i,d)}}xm(t,r,o,l,c,h,a,s);return;case"select":p=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Ie(t,e,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Ie(t,e,s,a,i,l)}e=o,n=r,i=p,u!=null?Oo(t,!!n,u,!1):!!i!==!!n&&(e!=null?Oo(t,!!n,e,!0):Oo(t,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ie(t,e,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(it(91));break;default:s!==a&&Ie(t,e,r,s,i,a)}US(t,u,p);return;case"option":for(var y in n)if(u=n[y],n.hasOwnProperty(y)&&u!=null&&!i.hasOwnProperty(y))switch(y){case"selected":t.selected=!1;break;default:Ie(t,e,y,null,i,u)}for(l in i)if(u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null))switch(l){case"selected":t.selected=u&&typeof u!=="function"&&typeof u!=="symbol";break;default:Ie(t,e,l,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&Ie(t,e,S,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(it(137,e));break;default:Ie(t,e,c,u,i,p)}return;default:if(f0(e)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&Jm(t,e,g,void 0,i,u);for(h in i)u=i[h],p=n[h],!i.hasOwnProperty(h)||u===p||u===void 0&&p===void 0||Jm(t,e,h,u,i,p);return}}for(var f in n)u=n[f],n.hasOwnProperty(f)&&u!=null&&!i.hasOwnProperty(f)&&Ie(t,e,f,null,i,u);for(d in i)u=i[d],p=n[d],!i.hasOwnProperty(d)||u===p||u==null&&p==null||Ie(t,e,d,u,i,p)}function Kx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jR(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],{transferSize:a,initiatorType:r,duration:o}=s;if(a&&o&&Kx(r)){r=0,o=s.responseEnd;for(i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var h=l.transferSize,d=l.initiatorType;h&&Kx(d)&&(l=l.responseEnd,r+=h*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(a+r)/(s.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var jm=null,$m=null;function hf(t){return t.nodeType===9?t:t.ownerDocument}function Jx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function FM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function t0(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var lm=null;function $R(){var t=window.event;if(t&&t.type==="popstate"){if(t===lm)return!1;return lm=t,!0}return lm=null,!1}var BM=typeof setTimeout==="function"?setTimeout:void 0,tC=typeof clearTimeout==="function"?clearTimeout:void 0,jx=typeof Promise==="function"?Promise:void 0,eC=typeof queueMicrotask==="function"?queueMicrotask:typeof jx<"u"?function(t){return jx.resolve(null).then(t).catch(nC)}:BM;function nC(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function $x(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(s),Ko(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Mc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Mc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[kc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Mc(t.ownerDocument.body);n=s}while(n);Ko(e)}function tS(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function e0(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":e0(n),h0(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function iC(t,e,n,i){for(;t.nodeType===1;){var s=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!i)if(e==="input"&&t.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;else if(!t[kc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(a!==s.rel||t.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||t.getAttribute("title")!==(s.title==null?null:s.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(s.src==null?null:s.src)||t.getAttribute("type")!==(s.type==null?null:s.type)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=Wi(t.nextSibling),t===null)break}return null}function sC(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=Wi(t.nextSibling),t===null)return null}return t}function zM(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=Wi(t.nextSibling),t===null)return null}return t}function n0(t){return t.data==="$?"||t.data==="$~"}function i0(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function aC(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Wi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var s0=null;function eS(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Wi(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function nS(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function HM(t,e,n){switch(e=hf(n),t){case"html":if(t=e.documentElement,!t)throw Error(it(452));return t;case"head":if(t=e.head,!t)throw Error(it(453));return t;case"body":if(t=e.body,!t)throw Error(it(454));return t;default:throw Error(it(451))}}function Mc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);h0(t)}var Xi=new Map,iS=new Set;function ff(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ea=be.d;be.d={f:rC,r:oC,D:lC,C:cC,L:uC,m:hC,X:dC,S:fC,M:pC};function rC(){var t=ea.f(),e=Nf();return t||e}function oC(t){var e=Jo(t);e!==null&&e.tag===5&&e.type==="form"?Ib(e):ea.r(t)}var el=typeof document>"u"?null:document;function GM(t,e,n){var i=el;if(i&&typeof e==="string"&&e){var s=zi(e);s='link[rel="'+t+'"][href="'+s+'"]',typeof n==="string"&&(s+='[crossorigin="'+n+'"]'),iS.has(s)||(iS.add(s),t={rel:t,crossOrigin:n,href:e},i.querySelector(s)===null&&(e=i.createElement("link"),Vn(e,"link",t),Dn(e),i.head.appendChild(e)))}}function lC(t){ea.D(t),GM("dns-prefetch",t,null)}function cC(t,e){ea.C(t,e),GM("preconnect",t,e)}function uC(t,e,n){ea.L(t,e,n);var i=el;if(i&&t&&e){var s='link[rel="preload"][as="'+zi(e)+'"]';e==="image"?n&&n.imageSrcSet?(s+='[imagesrcset="'+zi(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(s+='[imagesizes="'+zi(n.imageSizes)+'"]')):s+='[href="'+zi(t)+'"]':s+='[href="'+zi(t)+'"]';var a=s;switch(e){case"style":a=Qo(t);break;case"script":a=nl(t)}Xi.has(a)||(t=Ve({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Xi.set(a,t),i.querySelector(s)!==null||e==="style"&&i.querySelector(Zc(a))||e==="script"&&i.querySelector(Qc(a))||(e=i.createElement("link"),Vn(e,"link",t),Dn(e),i.head.appendChild(e)))}}function hC(t,e){ea.m(t,e);var n=el;if(n&&t){var i=e&&typeof e.as==="string"?e.as:"script",s='link[rel="modulepreload"][as="'+zi(i)+'"][href="'+zi(t)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=nl(t)}if(!Xi.has(a)&&(t=Ve({rel:"modulepreload",href:t},e),Xi.set(a,t),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Qc(a)))return}i=n.createElement("link"),Vn(i,"link",t),Dn(i),n.head.appendChild(i)}}}function fC(t,e,n){ea.S(t,e,n);var i=el;if(i&&t){var s=Uo(i).hoistableStyles,a=Qo(t);e=e||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Zc(a)))o.loading=5;else{t=Ve({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Xi.get(a))&&Q0(t,n);var l=r=i.createElement("link");Dn(l),Vn(l,"link",t),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Fh(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function dC(t,e){ea.X(t,e);var n=el;if(n&&t){var i=Uo(n).hoistableScripts,s=nl(t),a=i.get(s);a||(a=n.querySelector(Qc(s)),a||(t=Ve({src:t,async:!0},e),(e=Xi.get(s))&&K0(t,e),a=n.createElement("script"),Dn(a),Vn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function pC(t,e){ea.M(t,e);var n=el;if(n&&t){var i=Uo(n).hoistableScripts,s=nl(t),a=i.get(s);a||(a=n.querySelector(Qc(s)),a||(t=Ve({src:t,async:!0,type:"module"},e),(e=Xi.get(s))&&K0(t,e),a=n.createElement("script"),Dn(a),Vn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function sS(t,e,n,i){var s=(s=La.current)?ff(s):null;if(!s)throw Error(it(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=Qo(n.href),n=Uo(s).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=Qo(n.href);var a=Uo(s).hoistableStyles,r=a.get(t);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,r),(a=s.querySelector(Zc(t)))&&!a._p&&(r.instance=a,r.state.loading=5),Xi.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Xi.set(t,n),a||mC(s,t,n,r.state))),e&&i===null)throw Error(it(528,""));return r}if(e&&i!==null)throw Error(it(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=nl(n),n=Uo(s).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(it(444,t))}}function Qo(t){return'href="'+zi(t)+'"'}function Zc(t){return'link[rel="stylesheet"]['+t+"]"}function kM(t){return Ve({},t,{"data-precedence":t.precedence,precedence:null})}function mC(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),Vn(e,"link",n),Dn(e),t.head.appendChild(e))}function nl(t){return'[src="'+zi(t)+'"]'}function Qc(t){return"script[async]"+t}function aS(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+zi(n.href)+'"]');if(i)return e.instance=i,Dn(i),i;var s=Ve({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Dn(i),Vn(i,"style",s),Fh(i,n.precedence,t),e.instance=i;case"stylesheet":s=Qo(n.href);var a=t.querySelector(Zc(s));if(a)return e.state.loading|=4,e.instance=a,Dn(a),a;i=kM(n),(s=Xi.get(s))&&Q0(i,s),a=(t.ownerDocument||t).createElement("link"),Dn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Vn(a,"link",i),e.state.loading|=4,Fh(a,n.precedence,t),e.instance=a;case"script":if(a=nl(n.src),s=t.querySelector(Qc(a)))return e.instance=s,Dn(s),s;if(i=n,s=Xi.get(a))i=Ve({},n),K0(i,s);return t=t.ownerDocument||t,s=t.createElement("script"),Dn(s),Vn(s,"link",i),t.head.appendChild(s),e.instance=s;case"void":return null;default:throw Error(it(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,Fh(i,n.precedence,t));return e.instance}function Fh(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Q0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function K0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Bh=null;function rS(t,e,n){if(Bh===null){var i=new Map,s=Bh=new Map;s.set(n,i)}else s=Bh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(t))return i;i.set(t,null),n=n.getElementsByTagName(t);for(s=0;s<n.length;s++){var a=n[s];if(!(a[kc]||a[Hn]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function oS(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function gC(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function VM(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function vC(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!=="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Qo(i.href),a=e.querySelector(Zc(s));if(a){e=a._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=df.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,Dn(a);return}a=e.ownerDocument||e,i=kM(i),(s=Xi.get(s))&&Q0(i,s),a=a.createElement("link"),Dn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Vn(a,"link",i),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=df.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var cm=0;function yC(t,e){return t.stylesheets&&t.count===0&&zh(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&zh(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},60000+e);0<t.imgBytes&&cm===0&&(cm=62500*jR());var s=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&zh(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>cm?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function df(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)zh(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var pf=null;function zh(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,pf=new Map,e.forEach(_C,t),pf=null,df.call(t))}function _C(t,e){if(!(e.state.loading&4)){var n=pf.get(t);if(n)var i=n.get(null);else{n=new Map,pf.set(t,n);for(var s=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),i=r}i&&n.set(null,i)}s=e.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=df.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(s,t.firstChild)),e.state.loading|=4}}var Ic={$$typeof:Vs,Provider:null,Consumer:null,_currentValue:vr,_currentValue2:vr,_threadCount:0};function xC(t,e,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Pp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pp(0),this.hiddenUpdates=Pp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function SC(t,e,n,i,s,a,r,o,l,c,h,d){return t=new xC(t,e,n,r,l,c,h,d,o),e=1,a===!0&&(e|=24),a=Mi(3,null,null,e),t.current=a,a.stateNode=t,e=M0(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:e},w0(a),t}function bC(t){if(!t)return Co;return t=Co,t}function WM(t,e,n,i,s,a){s=bC(s),i.context===null?i.context=s:i.pendingContext=s,i=Sr(e),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=br(t,i,e),n!==null&&(di(n,t,e),mc(n,t,e))}function lS(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function J0(t,e){lS(t,e),(t=t.alternate)&&lS(t,e)}function XM(t){if(t.tag===13||t.tag===31){var e=Lr(t,67108864);e!==null&&di(e,t,67108864),J0(t,67108864)}}function cS(t){if(t.tag===13||t.tag===31){var e=Vi();e=wS(e);var n=Lr(t,e);n!==null&&di(n,t,e),J0(t,e)}}var mf=!0;function MC(t,e,n,i){var s=Yt.T;Yt.T=null;var a=be.p;try{be.p=2,j0(t,e,n,i)}finally{be.p=a,Yt.T=s}}function EC(t,e,n,i){var s=Yt.T;Yt.T=null;var a=be.p;try{be.p=8,j0(t,e,n,i)}finally{be.p=a,Yt.T=s}}function j0(t,e,n,i){if(mf){var s=a0(i);if(s===null)om(t,e,i,gf,n),uS(t,i);else if(wC(s,t,e,n,i))i.stopPropagation();else if(uS(t,i),e&4&&-1<TC.indexOf(t)){for(;s!==null;){var a=Jo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=dr(a.pendingLanes);if(r!==0){var o=a;o.pendingLanes|=2;for(o.entangledLanes|=2;r;){var l=1<<31-Ai(r);o.entanglements[1]|=l,r&=~l}ta(a),(Se&6)===0&&(af=Ti()+500,Yc(0,!1))}}break;case 31:case 13:o=Lr(a,2),o!==null&&di(o,a,2),Nf(),J0(a,2)}if(a=a0(i),a===null&&om(t,e,i,gf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else om(t,e,i,null,n)}}function a0(t){return t=d0(t),$0(t)}var gf=null;function $0(t){if(gf=null,t=Mo(t),t!==null){var e=Bc(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=pS(e),t!==null)return t;t=null}else if(n===31){if(t=mS(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return gf=t,null}function qM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(oA()){case _S:return 2;case xS:return 8;case Wh:case lA:return 32;case SS:return 268435456;default:return 32}default:return 32}}var r0=!1,Pa=null,Fa=null,Ba=null,Pc=new Map,Fc=new Map,wa=[],TC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function uS(t,e){switch(t){case"focusin":case"focusout":Pa=null;break;case"dragenter":case"dragleave":Fa=null;break;case"mouseover":case"mouseout":Ba=null;break;case"pointerover":case"pointerout":Pc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fc.delete(e.pointerId)}}function ec(t,e,n,i,s,a){if(t===null||t.nativeEvent!==a)return t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=Jo(e),e!==null&&XM(e)),t;return t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t}function wC(t,e,n,i,s){switch(e){case"focusin":return Pa=ec(Pa,t,e,n,i,s),!0;case"dragenter":return Fa=ec(Fa,t,e,n,i,s),!0;case"mouseover":return Ba=ec(Ba,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return Pc.set(a,ec(Pc.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Fc.set(a,ec(Fc.get(a)||null,t,e,n,i,s)),!0}return!1}function YM(t){var e=Mo(t.target);if(e!==null){var n=Bc(e);if(n!==null){if(e=n.tag,e===13){if(e=pS(n),e!==null){t.blockedOn=e,Q_(t.priority,function(){cS(n)});return}}else if(e===31){if(e=mS(n),e!==null){t.blockedOn=e,Q_(t.priority,function(){cS(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Hh(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=a0(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);bm=i,n.target.dispatchEvent(i),bm=null}else return e=Jo(n),e!==null&&XM(e),t.blockedOn=n,!1;e.shift()}return!0}function hS(t,e,n){Hh(t)&&n.delete(e)}function AC(){r0=!1,Pa!==null&&Hh(Pa)&&(Pa=null),Fa!==null&&Hh(Fa)&&(Fa=null),Ba!==null&&Hh(Ba)&&(Ba=null),Pc.forEach(hS),Fc.forEach(hS)}function Mh(t,e){t.blockedOn===e&&(t.blockedOn=null,r0||(r0=!0,ur(cr,AC)))}var Eh=null;function fS(t){Eh!==t&&(Eh=t,ur(cr,function(){Eh===t&&(Eh=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],s=t[e+2];if(typeof i!=="function")if($0(i||n)===null)continue;else break;var a=Jo(n);a!==null&&(t.splice(e,3),e-=3,Bm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Ko(t){function e(l){return Mh(l,t)}Pa!==null&&Mh(Pa,t),Fa!==null&&Mh(Fa,t),Ba!==null&&Mh(Ba,t),Pc.forEach(e),Fc.forEach(e);for(var n=0;n<wa.length;n++){var i=wa[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<wa.length&&(n=wa[0],n.blockedOn===null);)YM(n),n.blockedOn===null&&wa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[pi]||null;if(typeof a==="function")r||fS(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[pi]||null)o=r.formAction;else if($0(s)!==null)continue}else o=r.action;typeof o==="function"?n[i+1]=o:(n.splice(i,3),i-=3),fS(n)}}}function RC(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var i=!1,s=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function tg(t){this._internalRoot=t}eg.prototype.render=tg.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(it(409));var n=e.current,i=Vi();WM(n,i,t,e,null,null)};eg.prototype.unmount=tg.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;WM(t.current,2,null,t,null,null),Nf(),e[Gc]=null}};function eg(t){this._internalRoot=t}eg.prototype.unstable_scheduleHydration=function(t){if(t){var e=AS();t={blockedOn:null,target:t,priority:e};for(var n=0;n<wa.length&&e!==0&&e<wa[n].priority;n++);wa.splice(n,0,t),n===0&&YM(t)}};var dS=op;if(dS!=="19.2.5")throw Error(it(527,dS,"19.2.5"));be.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(it(188));throw t=Object.keys(t).join(","),Error(it(268,t))}return t=tA(e),t=t!==null?gS(t):null,t=t===null?null:t.stateNode,t};var CC={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:Yt,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(xo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!xo.isDisabled&&xo.supportsFiber)try{zc=xo.inject(CC),wi=xo}catch(t){}}var xo;var ng=function(t,e){if(!$w(t))throw Error(it(299));var n=!1,i="",s=ER,a=TR,r=wR;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=SC(t,1,!1,null,null,n,i,null,s,a,r,RC),t[Gc]=e.current,OM(t),new tg(e)};ZM();var A1="187";var R1=0,Tg=1,C1=2;var ou=1,N1=2,xl=3,Sl=0,Kn=1,Zi=2,zr=0,lu=1,Hr=2,wg=3,Ag=4,D1=5;var bl=100,L1=101,U1=102,O1=103,I1=104,P1=200,F1=201,B1=202,z1=203,H1=204,G1=205,k1=206,V1=207,W1=208,X1=209,q1=210,Y1=211,Z1=212,Q1=213,K1=214,J1=0,j1=1,$1=2,Rg=3,tE=4,eE=5,nE=6,iE=7,sE=0,aE=1,rE=2,Rs=0,Cg=1,Ng=2,Dg=3,cu=4,Lg=5,Ug=6,Og=7;var uu=301,Ml=302,od=303,ld=304,oE=1000,cd=1001,lE=1002,Ka=1003,cE=1004;var hu=1005;var Qi=1006,ud=1007;var Ja=1008;var hs=1009,uE=1010,hE=1011,fu=1012,Ig=1013,ja=1014,la=1015,Cs=1016,Pg=1017,Fg=1018,Gr=1020,fE=35902,dE=35899,pE=1021,mE=1022,ca=1023,El=1026,$a=1027,gE=1028,Bg=1029,kr=1030,zg=1031;var Hg=1033,hd=33776,fd=33777,dd=33778,pd=33779,Gg=35840,kg=35841,Vg=35842,Wg=35843,Xg=36196,qg=37492,Yg=37496,Zg=37488,Qg=37489,md=37490,Kg=37491,Jg=37808,jg=37809,$g=37810,tv=37811,ev=37812,nv=37813,iv=37814,sv=37815,av=37816,rv=37817,ov=37818,lv=37819,cv=37820,uv=37821,hv=36492,fv=36494,dv=36495,pv=36283,mv=36284,gd=36285,gv=36286;var vv=0,vE=1,Vr="",yE="srgb",yv="srgb-linear",_v="linear",Be="srgb";var _E=512,xE=513,SE=514,xv=515,bE=516,ME=517,Sv=518,bv=519;var Mv="300 es",Ev=2000;function LC(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function UC(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ru(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function EE(){let t=ru("canvas");return t.style.display="block",t}var QM={},yl=null;function Tv(...t){let e="THREE."+t.shift();if(yl)yl("log",e,...t);else console.log(e,...t)}function TE(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function zt(...t){t=TE(t);let e="THREE."+t.shift();if(yl)yl("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Zt(...t){t=TE(t);let e="THREE."+t.shift();if(yl)yl("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function iu(...t){let e=t.join(" ");if(e in QM)return;QM[e]=!0,zt(...t)}function wE(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var AE={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ua{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],KM=1234567,su=Math.PI/180,_l=180/Math.PI;function Tl(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[t&255]+Zn[t>>8&255]+Zn[t>>16&255]+Zn[t>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[n&63|128]+Zn[n>>8&255]+"-"+Zn[n>>16&255]+Zn[n>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function pe(t,e,n){return Math.max(e,Math.min(n,t))}function wv(t,e){return(t%e+e)%e}function OC(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function IC(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function au(t,e,n){return(1-n)*t+n*e}function PC(t,e,n,i){return au(t,e,1-Math.exp(-n*i))}function FC(t,e=1){return e-Math.abs(wv(t,e*2)-e)}function BC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function zC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function HC(t,e){return t+Math.floor(Math.random()*(e-t+1))}function GC(t,e){return t+Math.random()*(e-t)}function kC(t){return t*(0.5-Math.random())}function VC(t){if(t!==void 0)KM=t;let e=KM+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function WC(t){return t*su}function XC(t){return t*_l}function qC(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function YC(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Av(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ZC(t,e,n,i,s){let{cos:a,sin:r}=Math,o=a(n/2),l=r(n/2),c=a((e+i)/2),h=r((e+i)/2),d=a((e-i)/2),u=r((e-i)/2),p=a((i-e)/2),y=r((i-e)/2);switch(s){case"XYX":t.set(o*h,l*d,l*u,o*c);break;case"YZY":t.set(l*u,o*h,l*d,o*c);break;case"ZXZ":t.set(l*d,l*u,o*h,o*c);break;case"XZX":t.set(o*h,l*y,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*y,o*c);break;case"ZYZ":t.set(l*y,l*p,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rv(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function RE(t,e){if(e.constructor===Float32Array)return t;let n=Rv(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function CE(t,e){if(e.constructor===Float32Array)return t;let n=Rv(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Cv={DEG2RAD:su,RAD2DEG:_l,generateUUID:Tl,clamp:pe,euclideanModulo:wv,mapLinear:OC,inverseLerp:IC,lerp:au,damp:PC,pingpong:FC,smoothstep:BC,smootherstep:zC,randInt:HC,randFloat:GC,randFloatSpread:kC,seededRandom:VC,degToRad:WC,radToDeg:XC,isPowerOfTwo:qC,ceilPowerOfTwo:YC,floorPowerOfTwo:Av,setQuaternionFromProperEuler:ZC,normalize:CE,denormalize:RE};class ue{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ha{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(h!==y||o!==d||l!==u||c!==p){let S=o*d+l*u+c*p+h*y;if(S<0)d=-d,u=-u,p=-p,y=-y,S=-S;let g=1-r;if(S<0.9995){let f=Math.acos(S),m=Math.sin(f);g=Math.sin(g*f)/m,r=Math.sin(r*f)/m,o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,h=h*g+y*r}else{o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,h=h*g+y*r;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[a],d=s[a+1],u=s[a+2],p=s[a+3];return t[e]=r*p+c*h+o*u-l*d,t[e+1]=o*p+c*d+l*h-r*u,t[e+2]=l*p+c*u+r*d-o*h,t[e+3]=c*p-r*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),c=r(i/2),h=r(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=n+r+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(a-i)*u}else if(n>r&&n>h){let u=2*Math.sqrt(1+n-r-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(s+l)/u}else if(r>h){let u=2*Math.sqrt(1+r-n-h);this._w=(s-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-r);this._w=(a-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:c}=e;return this._x=n*c+a*r+i*l-s*o,this._y=i*c+a*o+s*r-n*l,this._z=s*c+a*l+n*o-i*r,this._w=a*c-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(JM.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(JM.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),c=2*(r*e-s*i),h=2*(s*n-a*e);return this.x=e+o*l+a*h-r*c,this.y=n+o*c+r*l-s*h,this.z=i+o*h+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ig.copy(this).projectOnVector(t),this.sub(ig)}reflect(t){return this.sub(ig.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ig=new H,JM=new ha;class jt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],p=n[8],y=i[0],S=i[3],g=i[6],f=i[1],m=i[4],_=i[7],x=i[2],T=i[5],A=i[8];return s[0]=a*y+r*f+o*x,s[3]=a*S+r*m+o*T,s[6]=a*g+r*_+o*A,s[1]=l*y+c*f+h*x,s[4]=l*S+c*m+h*T,s[7]=l*g+c*_+h*A,s[2]=d*y+u*f+p*x,s[5]=d*S+u*m+p*T,s[8]=d*g+u*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8];return e*a*c-e*r*l-n*s*c+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],h=c*a-r*l,d=r*o-c*s,u=l*s-a*o,p=e*h+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=h*y,t[1]=(i*l-c*n)*y,t[2]=(r*n-i*a)*y,t[3]=d*y,t[4]=(c*e-i*o)*y,t[5]=(i*s-r*e)*y,t[6]=u*y,t[7]=(n*o-l*e)*y,t[8]=(a*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return iu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sg.makeScale(t,e)),this}rotate(t){return iu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sg.makeRotation(-t)),this}translate(t,e){return iu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sg.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var sg=new jt,jM=new jt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),$M=new jt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function QC(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=oa(s.r),s.g=oa(s.g),s.b=oa(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=vl(s.r),s.g=vl(s.g),s.b=vl(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:jM,fromXYZ:$M,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:jM,fromXYZ:$M,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var de=QC();function oa(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function vl(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var il;class Nv{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(il===void 0)il=ru("canvas");il.width=t.width,il.height=t.height;let i=il.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=il}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ru("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=oa(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(oa(e[n]/255)*255);else e[n]=oa(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var KC=0;class du{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KC++}),this.uuid=Tl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(ag(i[a].image));else s.push(ag(i[a]))}else s=ag(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ag(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Nv.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return zt("Texture: Unable to serialize Texture."),{}}var JC=0,rg=new H;class Wn extends ua{constructor(t=Wn.DEFAULT_IMAGE,e=Wn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=Wn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:JC++}),this.uuid=Tl(),this.name="",this.source=new du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rg).x}get height(){return this.source.getSize(rg).y}get depth(){return this.source.getSize(rg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=300;Wn.DEFAULT_ANISOTROPY=1;class je{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],p=o[9],y=o[2],S=o[6],g=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-y)<0.01&&Math.abs(p-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+y)<0.1&&Math.abs(p+S)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,_=(u+1)/2,x=(g+1)/2,T=(c+d)/4,A=(h+y)/4,v=(p+S)/4;if(m>_&&m>x)if(m<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(m),i=T/n,s=A/n;else if(_>x)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=T/i,s=v/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=A/s,i=v/s;return this.set(n,i,s,e),this}let f=Math.sqrt((S-p)*(S-p)+(h-y)*(h-y)+(d-c)*(d-c));if(Math.abs(f)<0.001)f=1;return this.x=(S-p)/f,this.y=(h-y)/f,this.z=(d-c)/f,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dv extends ua{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Wn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new du(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends Dv{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class vd extends Wn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lv extends Wn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class De{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,c,h,d,u,p,y,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,c,h,d,u,p,y,S)}set(t,e,n,i,s,a,r,o,l,c,h,d,u,p,y,S){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=r,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=d,g[3]=u,g[7]=p,g[11]=y,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/sl.setFromMatrixColumn(t,0).length(),s=1/sl.setFromMatrixColumn(t,1).length(),a=1/sl.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=a*c,u=a*h,p=r*c,y=r*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=u+p*l,e[5]=d-y*l,e[9]=-r*o,e[2]=y-d*l,e[6]=p+u*l,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,u=o*h,p=l*c,y=l*h;e[0]=d+y*r,e[4]=p*r-u,e[8]=a*l,e[1]=a*h,e[5]=a*c,e[9]=-r,e[2]=u*r-p,e[6]=y+d*r,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,u=o*h,p=l*c,y=l*h;e[0]=d-y*r,e[4]=-a*h,e[8]=p+u*r,e[1]=u+p*r,e[5]=a*c,e[9]=y-d*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,u=a*h,p=r*c,y=r*h;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+y,e[1]=o*h,e[5]=y*l+d,e[9]=u*l-p,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=y-d*h,e[8]=p*h+u,e[1]=h,e[5]=a*c,e[9]=-r*c,e[2]=-l*c,e[6]=u*h+p,e[10]=d-y*h}else if(t.order==="XZY"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=d*h+y,e[5]=a*c,e[9]=u*h-p,e[2]=p*h-u,e[6]=r*c,e[10]=y*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jC,t,$C)}lookAt(t,e,n){let i=this.elements;if(Ni.subVectors(t,e),Ni.lengthSq()===0)Ni.z=1;if(Ni.normalize(),Xa.crossVectors(n,Ni),Xa.lengthSq()===0){if(Math.abs(n.z)===1)Ni.x+=0.0001;else Ni.z+=0.0001;Ni.normalize(),Xa.crossVectors(n,Ni)}return Xa.normalize(),Uf.crossVectors(Ni,Xa),i[0]=Xa.x,i[4]=Uf.x,i[8]=Ni.x,i[1]=Xa.y,i[5]=Uf.y,i[9]=Ni.y,i[2]=Xa.z,i[6]=Uf.z,i[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],p=n[2],y=n[6],S=n[10],g=n[14],f=n[3],m=n[7],_=n[11],x=n[15],T=i[0],A=i[4],v=i[8],M=i[12],R=i[1],O=i[5],C=i[9],G=i[13],W=i[2],N=i[6],K=i[10],tt=i[14],z=i[3],ft=i[7],Q=i[11],nt=i[15];return s[0]=a*T+r*R+o*W+l*z,s[4]=a*A+r*O+o*N+l*ft,s[8]=a*v+r*C+o*K+l*Q,s[12]=a*M+r*G+o*tt+l*nt,s[1]=c*T+h*R+d*W+u*z,s[5]=c*A+h*O+d*N+u*ft,s[9]=c*v+h*C+d*K+u*Q,s[13]=c*M+h*G+d*tt+u*nt,s[2]=p*T+y*R+S*W+g*z,s[6]=p*A+y*O+S*N+g*ft,s[10]=p*v+y*C+S*K+g*Q,s[14]=p*M+y*G+S*tt+g*nt,s[3]=f*T+m*R+_*W+x*z,s[7]=f*A+m*O+_*N+x*ft,s[11]=f*v+m*C+_*K+x*Q,s[15]=f*M+m*G+_*tt+x*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],p=t[3],y=t[7],S=t[11],g=t[15],f=o*u-l*d,m=r*u-l*h,_=r*d-o*h,x=a*u-l*c,T=a*d-o*c,A=a*h-r*c;return e*(y*f-S*m+g*_)-n*(p*f-S*x+g*T)+i*(p*m-y*x+g*A)-s*(p*_-y*T+S*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],c=t[10];return e*(a*c-r*l)-n*(s*c-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],p=t[12],y=t[13],S=t[14],g=t[15],f=e*r-n*a,m=e*o-i*a,_=e*l-s*a,x=n*o-i*r,T=n*l-s*r,A=i*l-s*o,v=c*y-h*p,M=c*S-d*p,R=c*g-u*p,O=h*S-d*y,C=h*g-u*y,G=d*g-u*S,W=f*G-m*C+_*O+x*R-T*M+A*v;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/W;return t[0]=(r*G-o*C+l*O)*N,t[1]=(i*C-n*G-s*O)*N,t[2]=(y*A-S*T+g*x)*N,t[3]=(d*T-h*A-u*x)*N,t[4]=(o*R-a*G-l*M)*N,t[5]=(e*G-i*R+s*M)*N,t[6]=(S*_-p*A-g*m)*N,t[7]=(c*A-d*_+u*m)*N,t[8]=(a*C-r*R+l*v)*N,t[9]=(n*R-e*C-s*v)*N,t[10]=(p*T-y*_+g*f)*N,t[11]=(h*_-c*T-u*f)*N,t[12]=(r*M-a*O-o*v)*N,t[13]=(e*O-n*M+i*v)*N,t[14]=(y*m-p*x-S*f)*N,t[15]=(c*x-h*m+d*f)*N,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,c=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,c*r+n,c*o-i*a,0,l*o-i*r,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,c=a+a,h=r+r,d=s*l,u=s*c,p=s*h,y=a*c,S=a*h,g=r*h,f=o*l,m=o*c,_=o*h,{x,y:T,z:A}=n;return i[0]=(1-(y+g))*x,i[1]=(u+_)*x,i[2]=(p-m)*x,i[3]=0,i[4]=(u-_)*T,i[5]=(1-(d+g))*T,i[6]=(S+f)*T,i[7]=0,i[8]=(p+m)*A,i[9]=(S-f)*A,i[10]=(1-(d+y))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=sl.set(i[0],i[1],i[2]).length(),r=sl.set(i[4],i[5],i[6]).length(),o=sl.set(i[8],i[9],i[10]).length();if(s<0)a=-a;ls.copy(this);let l=1/a,c=1/r,h=1/o;return ls.elements[0]*=l,ls.elements[1]*=l,ls.elements[2]*=l,ls.elements[4]*=c,ls.elements[5]*=c,ls.elements[6]*=c,ls.elements[8]*=h,ls.elements[9]*=h,ls.elements[10]*=h,e.setFromRotationMatrix(ls),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,y;if(o)p=s/(a-s),y=a*s/(a-s);else if(r===2000)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(r===2001)p=-a/(a-s),y=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,y;if(o)p=1/(a-s),y=a/(a-s);else if(r===2000)p=-2/(a-s),y=-(a+s)/(a-s);else if(r===2001)p=-1/(a-s),y=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var sl=new H,ls=new De,jC=new H(0,0,0),$C=new H(1,1,1),Xa=new H,Uf=new H,Ni=new H,t1=new De,e1=new ha;class As{constructor(t=0,e=0,n=0,i=As.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(pe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-pe(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(r,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-pe(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(pe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(r,u);break;case"XZY":if(this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return t1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(t1,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return e1.setFromEuler(this),this.setFromQuaternion(e1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}As.DEFAULT_ORDER="XYZ";class yd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var t2=0,n1=new H,al=new ha,na=new De,Of=new H,Kc=new H,e2=new H,n2=new ha,i1=new H(1,0,0),s1=new H(0,1,0),a1=new H(0,0,1),r1={type:"added"},i2={type:"removed"},rl={type:"childadded",child:null},og={type:"childremoved",child:null};class hn extends ua{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();let t=new H,e=new As,n=new ha,i=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new jt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return al.setFromAxisAngle(t,e),this.quaternion.multiply(al),this}rotateOnWorldAxis(t,e){return al.setFromAxisAngle(t,e),this.quaternion.premultiply(al),this}rotateX(t){return this.rotateOnAxis(i1,t)}rotateY(t){return this.rotateOnAxis(s1,t)}rotateZ(t){return this.rotateOnAxis(a1,t)}translateOnAxis(t,e){return n1.copy(t).applyQuaternion(this.quaternion),this.position.add(n1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(i1,t)}translateY(t){return this.translateOnAxis(s1,t)}translateZ(t){return this.translateOnAxis(a1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(na.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Of.copy(t);else Of.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Kc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)na.lookAt(Kc,Of,this.up);else na.lookAt(Of,Kc,this.up);if(this.quaternion.setFromRotationMatrix(na),i)na.extractRotation(i.matrixWorld),al.setFromRotationMatrix(na),this.quaternion.premultiply(al.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Zt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r1),rl.child=t,this.dispatchEvent(rl),rl.child=null;else Zt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(i2),og.child=t,this.dispatchEvent(og),og.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),na.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),na.multiply(t.parent.matrixWorld);return t.applyMatrix4(na),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r1),rl.child=t,this.dispatchEvent(rl),rl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kc,t,e2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kc,n2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),c=a(t.images),h=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function a(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.DEFAULT_UP=new H(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nn extends hn{constructor(){super();this.isGroup=!0,this.type="Group"}}var s2={type:"move"};class pu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let S=e.getJointPose(y,n),g=this._getHandJoint(l,y);if(S!==null)g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius;g.visible=S!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,p=0.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(s2)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var NE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qa={h:0,s:0,l:0},If={h:0,s:0,l:0};function lg(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=wv(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=lg(a,s,t+0.3333333333333333),this.g=lg(a,s,t),this.b=lg(a,s,t-0.3333333333333333)}return de.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=NE[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else zt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oa(t.r),this.g=oa(t.g),this.b=oa(t.b),this}copyLinearToSRGB(t){return this.r=vl(t.r),this.g=vl(t.g),this.b=vl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return de.workingToColorSpace(Qn.copy(this),t),Math.round(pe(Qn.r*255,0,255))*65536+Math.round(pe(Qn.g*255,0,255))*256+Math.round(pe(Qn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Qn.copy(this),e);let{r:n,g:i,b:s}=Qn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,c=(r+a)/2;if(r===a)o=0,l=0;else{let h=a-r;switch(l=c<=0.5?h/(a+r):h/(2-a-r),a){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t="srgb"){de.workingToColorSpace(Qn.copy(this),t);let{r:e,g:n,b:i}=Qn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qa),this.setHSL(qa.h+t,qa.s+e,qa.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qa),t.getHSL(If);let n=au(qa.h,If.h,e),i=au(qa.s,If.s,e),s=au(qa.l,If.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Qn=new te;te.NAMES=NE;class mu{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new mu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wl extends hn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var cs=new H,ia=new H,cg=new H,sa=new H,ol=new H,ll=new H,o1=new H,ug=new H,hg=new H,fg=new H,dg=new je,pg=new je,mg=new je;class Yi{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),cs.subVectors(t,e),i.cross(cs);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){cs.subVectors(i,e),ia.subVectors(n,e),cg.subVectors(t,e);let a=cs.dot(cs),r=cs.dot(ia),o=cs.dot(cg),l=ia.dot(ia),c=ia.dot(cg),h=a*l-r*r;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-r*c)*d,p=(a*c-r*o)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,sa)===null)return!1;return sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,sa)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,sa.x),o.addScaledVector(a,sa.y),o.addScaledVector(r,sa.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return dg.setScalar(0),pg.setScalar(0),mg.setScalar(0),dg.fromBufferAttribute(t,e),pg.fromBufferAttribute(t,n),mg.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(dg,s.x),a.addScaledVector(pg,s.y),a.addScaledVector(mg,s.z),a}static isFrontFacing(t,e,n,i){return cs.subVectors(n,e),ia.subVectors(t,e),cs.cross(ia).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cs.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),cs.cross(ia).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Yi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;ol.subVectors(i,n),ll.subVectors(s,n),ug.subVectors(t,n);let o=ol.dot(ug),l=ll.dot(ug);if(o<=0&&l<=0)return e.copy(n);hg.subVectors(t,i);let c=ol.dot(hg),h=ll.dot(hg);if(c>=0&&h<=c)return e.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(ol,a);fg.subVectors(t,s);let u=ol.dot(fg),p=ll.dot(fg);if(p>=0&&u<=p)return e.copy(s);let y=u*l-o*p;if(y<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(n).addScaledVector(ll,r);let S=c*p-u*h;if(S<=0&&h-c>=0&&u-p>=0)return o1.subVectors(s,i),r=(h-c)/(h-c+(u-p)),e.copy(i).addScaledVector(o1,r);let g=1/(S+y+d);return a=y*g,r=d*g,e.copy(n).addScaledVector(ol,a).addScaledVector(ll,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class fa{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(us.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(us.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=us.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,us);else us.fromBufferAttribute(s,a);us.applyMatrix4(t.matrixWorld),this.expandByPoint(us)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Pf.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Pf.copy(n.boundingBox)}Pf.applyMatrix4(t.matrixWorld),this.union(Pf)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,us),us.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jc),Ff.subVectors(this.max,Jc),cl.subVectors(t.a,Jc),ul.subVectors(t.b,Jc),hl.subVectors(t.c,Jc),Ya.subVectors(ul,cl),Za.subVectors(hl,ul),Or.subVectors(cl,hl);let e=[0,-Ya.z,Ya.y,0,-Za.z,Za.y,0,-Or.z,Or.y,Ya.z,0,-Ya.x,Za.z,0,-Za.x,Or.z,0,-Or.x,-Ya.y,Ya.x,0,-Za.y,Za.x,0,-Or.y,Or.x,0];if(!gg(e,cl,ul,hl,Ff))return!1;if(e=[1,0,0,0,1,0,0,0,1],!gg(e,cl,ul,hl,Ff))return!1;return Bf.crossVectors(Ya,Za),e=[Bf.x,Bf.y,Bf.z],gg(e,cl,ul,hl,Ff)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,us).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(us).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(aa),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var aa=[new H,new H,new H,new H,new H,new H,new H,new H],us=new H,Pf=new fa,cl=new H,ul=new H,hl=new H,Ya=new H,Za=new H,Or=new H,Jc=new H,Ff=new H,Bf=new H,Ir=new H;function gg(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){Ir.fromArray(t,a);let o=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=e.dot(Ir),c=n.dot(Ir),h=i.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new H,zf=new ue,a2=0;class En extends ua{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Rv(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zf.fromBufferAttribute(this,e),zf.applyMatrix3(t),this.setXY(e,zf.x,zf.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):RE(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):CE(t,this.array)}}class _d extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xd extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}}var r2=new fa,jc=new H,vg=new H;class da{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else r2.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jc.subVectors(t,this.center);let e=jc.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(jc,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else vg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jc.copy(t.center).add(vg)),this.expandByPoint(jc.copy(t.center).sub(vg));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var o2=0,qi=new De,yg=new hn,fl=new H,Di=new fa,$c=new fa,Un=new H;class _n extends ua{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((LC(t))?xd:_d)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return qi.makeRotationFromQuaternion(t),this.applyMatrix4(qi),this}rotateX(t){return qi.makeRotationX(t),this.applyMatrix4(qi),this}rotateY(t){return qi.makeRotationY(t),this.applyMatrix4(qi),this}rotateZ(t){return qi.makeRotationZ(t),this.applyMatrix4(qi),this}translate(t,e,n){return qi.makeTranslation(t,e,n),this.applyMatrix4(qi),this}scale(t,e,n){return qi.makeScale(t,e,n),this.applyMatrix4(qi),this}lookAt(t){return yg.lookAt(t),yg.updateMatrix(),this.applyMatrix4(yg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fl).negate(),this.translate(fl.x,fl.y,fl.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new fa;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Di.setFromBufferAttribute(s),this.morphTargetsRelative)Un.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Un);else this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new da;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if($c.setFromBufferAttribute(r),this.morphTargetsRelative)Un.addVectors(Di.min,$c.min),Di.expandByPoint(Un),Un.addVectors(Di.max,$c.max),Di.expandByPoint(Un);else Di.expandByPoint($c.min),Di.expandByPoint($c.max)}Di.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Un.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Un));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,c=r.count;l<c;l++){if(Un.fromBufferAttribute(r,l),o)fl.fromBufferAttribute(t,l),Un.add(fl);i=Math.max(i,n.distanceToSquared(Un))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)r[M]=new H,o[M]=new H;let c=new H,h=new H,d=new H,u=new ue,p=new ue,y=new ue,S=new H,g=new H;function f(M,R,O){l[M]=l[R]=l[O]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,O),u.fromBufferAttribute(s,M),p.fromBufferAttribute(s,R),y.fromBufferAttribute(s,O),h.sub(c),d.sub(c),p.sub(u),y.sub(u);let C=1/(p.x*y.y-y.x*p.y);if(!isFinite(C))return;S.copy(h).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-y.x).multiplyScalar(C),r[M].add(S),r[R].add(S),r[O].add(S),o[M].add(g),o[R].add(g),o[O].add(g)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let M=0,R=m.length;M<R;++M){let O=m[M],{start:C,count:G}=O;for(let W=C,N=C+G;W<N;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let _=new H,x=new H,T=new H,A=new H;function v(M){T.fromBufferAttribute(i,M),A.copy(T);let R=r[M];_.copy(R),_.sub(T.multiplyScalar(T.dot(R))).normalize(),x.crossVectors(A,R);let C=x.dot(o[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,C)}for(let M=0,R=n.count;M<R;++M)if(l[M])v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,a=new H,r=new H,o=new H,l=new H,c=new H,h=new H;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),y=t.getX(d+1),S=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,S),c.subVectors(a,s),h.subVectors(i,s),c.cross(h),r.fromBufferAttribute(n,p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),r.add(c),o.add(c),l.add(c),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:c,normalized:h}=r,d=new l.constructor(o.length*c),u=0,p=0;for(let y=0,S=o.length;y<S;y++){if(r.isInterleavedBufferAttribute)u=o[y]*r.data.stride+r.offset;else u=o[y]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new En(d,c,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new _n,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var _g=new H,l2=new H,c2=new jt;class ws{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_g.subVectors(n,e).cross(l2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(_g),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||c2.getNormalMatrix(t),i=this.coplanarPoint(_g).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var u2=0;class Ns extends ua{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new te().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new ws().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ue().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var ra=new H,xg=new H,Hf=new H,Gf=new H;class gu{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ra)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ra.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return ra.copy(this.origin).addScaledVector(this.direction,e),ra.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){xg.copy(t).add(e).multiplyScalar(0.5),Hf.copy(e).sub(t).normalize(),Gf.copy(this.origin).sub(xg);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(Hf),r=Gf.dot(this.direction),o=-Gf.dot(Hf),l=Gf.lengthSq(),c=Math.abs(1-a*a),h,d,u,p;if(c>0)if(h=a*o-r,d=a*r-o,p=s*c,h>=0)if(d>=-p)if(d<=p){let y=1/c;h*=y,d*=y,u=h*(h+a*d+2*r)+d*(a*h+d+2*o)+l}else d=s,h=Math.max(0,-(a*d+r)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(a*d+r)),u=-h*h+d*(d+2*o)+l;else if(d<=-p)h=Math.max(0,-(-a*s+r)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=p)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(a*s+r)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=a>0?-s:s,h=Math.max(0,-(a*d+r)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(xg).addScaledVector(Hf,d);return u}intersectSphere(t,e){if(t.radius<0)return null;ra.subVectors(t.center,this.origin);let n=ra.dot(this.direction),i=ra.dot(ra)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(h>=0)r=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h;else r=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ra)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:c}=r,h=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,S=e.z-a.z,g=n.x-a.x,f=n.y-a.y,m=n.z-a.z,_=Math.abs(o),x=Math.abs(l),T=Math.abs(c),A,v,M,R,O,C,G,W,N,K,tt,z;if(_>=x&&_>=T)if(M=o,C=h,N=p,z=g,o>=0)A=l,v=c,R=d,O=u,G=y,W=S,K=f,tt=m;else A=c,v=l,R=u,O=d,G=S,W=y,K=m,tt=f;else if(x>=T)if(M=l,C=d,N=y,z=f,l>=0)A=c,v=o,R=u,O=h,G=S,W=p,K=m,tt=g;else A=o,v=c,R=h,O=u,G=p,W=S,K=g,tt=m;else if(M=c,C=u,N=S,z=m,c>=0)A=o,v=l,R=h,O=d,G=p,W=y,K=g,tt=f;else A=l,v=o,R=d,O=h,G=y,W=p,K=f,tt=g;if(M===0)return null;let ft=A/M,Q=v/M,nt=1/M,lt=R-ft*C,ct=O-Q*C,q=G-ft*N,at=W-Q*N,gt=K-ft*z,It=tt-Q*z,Ft=gt*at-It*q,Ct=lt*It-ct*gt,ie=q*ct-at*lt;if(i){if(Ft<0||Ct<0||ie<0)return null}else if((Ft<0||Ct<0||ie<0)&&(Ft>0||Ct>0||ie>0))return null;let Bt=Ft+Ct+ie;if(Bt===0)return null;let $t=nt*(Ft*C+Ct*N+ie*z);if(Bt>0?$t<0:$t>0)return null;return this.at($t/Bt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gi extends Ns{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var l1=new De,Pr=new gu,kf=new da,c1=new H,Vf=new H,Wf=new H,Xf=new H,Sg=new H,qf=new H,u1=new H,Yf=new H;class Ht extends hn{constructor(t=new _n,e=new gi){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let r=this.morphTargetInfluences;if(s&&r){qf.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=r[o],h=s[o];if(c===0)continue;if(Sg.fromBufferAttribute(h,t),a)qf.addScaledVector(Sg,c);else qf.addScaledVector(Sg.sub(e),c)}e.add(qf)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(kf.copy(n.boundingSphere),kf.applyMatrix4(s),Pr.copy(t.ray).recast(t.near),kf.containsPoint(Pr.origin)===!1){if(Pr.intersectSphere(kf,c1)===null)return;if(Pr.origin.distanceToSquared(c1)>(t.far-t.near)**2)return}if(l1.copy(s).invert(),Pr.copy(t.ray).applyMatrix4(l1),n.boundingBox!==null){if(Pr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Pr)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(r!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let S=d[p],g=a[S.materialIndex],f=Math.max(S.start,u.start),m=Math.min(r.count,Math.min(S.start+S.count,u.start+u.count));for(let _=f,x=m;_<x;_+=3){let T=r.getX(_),A=r.getX(_+1),v=r.getX(_+2);if(i=Zf(this,g,t,n,l,c,h,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(r.count,u.start+u.count);for(let S=p,g=y;S<g;S+=3){let f=r.getX(S),m=r.getX(S+1),_=r.getX(S+2);if(i=Zf(this,a,t,n,l,c,h,f,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let S=d[p],g=a[S.materialIndex],f=Math.max(S.start,u.start),m=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let _=f,x=m;_<x;_+=3){let T=_,A=_+1,v=_+2;if(i=Zf(this,g,t,n,l,c,h,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let S=p,g=y;S<g;S+=3){let f=S,m=S+1,_=S+2;if(i=Zf(this,a,t,n,l,c,h,f,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}}}function h2(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;Yf.copy(o),Yf.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Yf);if(c<n.near||c>n.far)return null;return{distance:c,point:Yf.clone(),object:t}}function Zf(t,e,n,i,s,a,r,o,l,c){t.getVertexPosition(o,Vf),t.getVertexPosition(l,Wf),t.getVertexPosition(c,Xf);let h=h2(t,e,n,i,Vf,Wf,Xf,u1);if(h){let d=new H;if(Yi.getBarycoord(u1,Vf,Wf,Xf,d),s)h.uv=Yi.getInterpolatedAttribute(s,o,l,c,d,new ue);if(a)h.uv1=Yi.getInterpolatedAttribute(a,o,l,c,d,new ue);if(r){if(h.normal=Yi.getInterpolatedAttribute(r,o,l,c,d,new H),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new H,materialIndex:0};Yi.getNormal(Vf,Wf,Xf,u.normal),h.face=u,h.barycoord=d}return h}class Sd extends Wn{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,c=1003,h,d){super(null,a,r,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sd extends En{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var dl=new De,h1=new De,Qf=[],f1=new fa,f2=new De,tu=new Ht,eu=new da;class bd extends Ht{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new sd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,f2)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new fa;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dl),f1.copy(t.boundingBox).applyMatrix4(dl),this.boundingBox.union(f1)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new da;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dl),eu.copy(t.boundingSphere).applyMatrix4(dl),this.boundingSphere.union(eu)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(tu.geometry=this.geometry,tu.material=this.material,tu.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(eu.copy(this.boundingSphere),eu.applyMatrix4(n),t.ray.intersectsSphere(eu)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,dl),h1.multiplyMatrices(n,dl),tu.matrixWorld=h1,tu.raycast(t,Qf);for(let a=0,r=Qf.length;a<r;a++){let o=Qf[a];o.instanceId=s,o.object=this,e.push(o)}Qf.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new sd(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Sd(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Fr=new da,d2=new ue(0.5,0.5),Kf=new H;class Br{constructor(t=new ws,e=new ws,n=new ws,i=new ws,s=new ws,a=new ws){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],y=s[9],S=s[10],g=s[11],f=s[12],m=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-a,u-c,g-p,x-f).normalize(),i[1].setComponents(l+a,u+c,g+p,x+f).normalize(),i[2].setComponents(l+r,u+h,g+y,x+m).normalize(),i[3].setComponents(l-r,u-h,g-y,x-m).normalize(),n)i[4].setComponents(o,d,S,_).normalize(),i[5].setComponents(l-o,u-d,g-S,x-_).normalize();else if(i[4].setComponents(l-o,u-d,g-S,x-_).normalize(),e===2000)i[5].setComponents(l+o,u+d,g+S,x+_).normalize();else if(e===2001)i[5].setComponents(o,d,S,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(t){Fr.center.set(0,0,0);let e=d2.distanceTo(t.center);return Fr.radius=0.7071067811865476+e,Fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Kf.x=i.normal.x>0?t.max.x:t.min.x,Kf.y=i.normal.y>0?t.max.y:t.min.y,Kf.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Kf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var d1=new De;class Md{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(d1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Br;n[i].setFromProjectionMatrix(d1,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Br;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Md().copy(this)}}class vu extends Ns{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var ad=new H,rd=new H,p1=new De,nu=new gu,Jf=new da,bg=new H,m1=new H;class Uv extends hn{constructor(t=new _n,e=new vu){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ad.fromBufferAttribute(e,i-1),rd.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ad.distanceTo(rd);t.setAttribute("lineDistance",new We(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Jf.copy(n.boundingSphere),Jf.applyMatrix4(i),Jf.radius+=s,t.ray.intersectsSphere(Jf)===!1)return;p1.copy(i).invert(),nu.copy(t.ray).applyMatrix4(p1);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let y=u,S=p-1;y<S;y+=l){let g=c.getX(y),f=c.getX(y+1),m=jf(this,t,nu,o,g,f,y);if(m)e.push(m)}if(this.isLineLoop){let y=c.getX(p-1),S=c.getX(u),g=jf(this,t,nu,o,y,S,p-1);if(g)e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=u,S=p-1;y<S;y+=l){let g=jf(this,t,nu,o,y,y+1,y);if(g)e.push(g)}if(this.isLineLoop){let y=jf(this,t,nu,o,p-1,u,p-1);if(y)e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function jf(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(ad.fromBufferAttribute(o,s),rd.fromBufferAttribute(o,a),n.distanceSqToSegment(ad,rd,bg,m1)>i)return;bg.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(bg);if(c<e.near||c>e.far)return;return{distance:c,point:m1.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var g1=new H,v1=new H;class Ed extends Uv{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)g1.fromBufferAttribute(e,i),v1.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+g1.distanceTo(v1);t.setAttribute("lineDistance",new We(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tr extends Ns{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var y1=new De,Eg=new gu,$f=new da,td=new H;class Wr extends hn{constructor(t=new _n,e=new tr){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if($f.copy(n.boundingSphere),$f.applyMatrix4(i),$f.radius+=s,t.ray.intersectsSphere($f)===!1)return;y1.copy(i).invert(),Eg.copy(t.ray).applyMatrix4(y1);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,y=u;p<y;p++){let S=l.getX(p);td.fromBufferAttribute(h,S),_1(td,S,o,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=d,y=u;p<y;p++)td.fromBufferAttribute(h,p),_1(td,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function _1(t,e,n,i,s,a,r){let o=Eg.distanceSqToPoint(t);if(o<n){let l=new H;Eg.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Td extends Wn{constructor(t=[],e=301,n,i,s,a,r,o,l,c){super(t,e,n,i,s,a,r,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wd extends Wn{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class er extends Wn{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,a,r,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new du(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ad extends er{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,r,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Rd extends Wn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sn extends _n{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],c=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2));function p(y,S,g,f,m,_,x,T,A,v,M){let R=_/A,O=x/v,C=_/2,G=x/2,W=T/2,N=A+1,K=v+1,tt=0,z=0,ft=new H;for(let Q=0;Q<K;Q++){let nt=Q*O-G;for(let lt=0;lt<N;lt++){let ct=lt*R-C;ft[y]=ct*f,ft[S]=nt*m,ft[g]=W,l.push(ft.x,ft.y,ft.z),ft[y]=0,ft[S]=0,ft[g]=T>0?1:-1,c.push(ft.x,ft.y,ft.z),h.push(lt/A),h.push(1-Q/v),tt+=1}}for(let Q=0;Q<v;Q++)for(let nt=0;nt<A;nt++){let lt=d+nt+N*Q,ct=d+nt+N*(Q+1),q=d+(nt+1)+N*(Q+1),at=d+(nt+1)+N*Q;o.push(lt,ct,at),o.push(ct,q,at),z+=6}r.addGroup(u,z,M),u+=z,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class yu extends _n{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],r=[],o=[],l=new H,c=new ue;a.push(0,0,0),r.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=n+h/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),r.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,o.push(c.x,c.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xr extends _n{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],p=0,y=[],S=n/2,g=0;if(f(),a===!1){if(t>0)m(!0);if(e>0)m(!1)}this.setIndex(c),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function f(){let _=new H,x=new H,T=0,A=(e-t)/n;for(let v=0;v<=s;v++){let M=[],R=v/s,O=R*(e-t)+t;for(let C=0;C<=i;C++){let G=C/i,W=G*o+r,N=Math.sin(W),K=Math.cos(W);x.x=O*N,x.y=-R*n+S,x.z=O*K,h.push(x.x,x.y,x.z),_.set(N,A,K).normalize(),d.push(_.x,_.y,_.z),u.push(G,1-R),M.push(p++)}y.push(M)}for(let v=0;v<i;v++)for(let M=0;M<s;M++){let R=y[M][v],O=y[M+1][v],C=y[M+1][v+1],G=y[M][v+1];if(t>0||M!==0)c.push(R,O,G),T+=3;if(e>0||M!==s-1)c.push(O,C,G),T+=3}l.addGroup(g,T,0),g+=T}function m(_){let x=p,T=new ue,A=new H,v=0,M=_===!0?t:e,R=_===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,S*R,0),d.push(0,R,0),u.push(0.5,0.5),p++;let O=p;for(let C=0;C<=i;C++){let W=C/i*o+r,N=Math.cos(W),K=Math.sin(W);A.x=M*K,A.y=S*R,A.z=M*N,h.push(A.x,A.y,A.z),d.push(0,R,0),T.x=N*0.5+0.5,T.y=K*0.5*R+0.5,u.push(T.x,T.y),p++}for(let C=0;C<i;C++){let G=x+C,W=O+C;if(_===!0)c.push(W,W+1,G);else c.push(W+1,W,G);v+=3}l.addGroup(g,v,_===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nr extends Xr{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,s,a,r);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new nr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qr extends _n{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,c=o+1,h=t/r,d=e/o,u=[],p=[],y=[],S=[];for(let g=0;g<c;g++){let f=g*d-a;for(let m=0;m<l;m++){let _=m*h-s;p.push(_,-f,0),y.push(0,0,1),S.push(m/r),S.push(1-g/o)}}for(let g=0;g<o;g++)for(let f=0;f<r;f++){let m=f+l*g,_=f+l*(g+1),x=f+1+l*(g+1),T=f+1+l*g;u.push(m,_,T),u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.width,t.height,t.widthSegments,t.heightSegments)}}class pa extends _n{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,c=[],h=new H,d=new H,u=[],p=[],y=[],S=[];for(let g=0;g<=n;g++){let f=[],m=g/n,_=a+m*r,x=t*Math.cos(_),T=Math.sqrt(t*t-x*x),A=0;if(g===0&&a===0)A=0.5/e;else if(g===n&&o===Math.PI)A=-0.5/e;for(let v=0;v<=e;v++){let M=v/e,R=i+M*s;h.x=-T*Math.cos(R),h.y=x,h.z=T*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),S.push(M+A,1-m),f.push(l++)}c.push(f)}for(let g=0;g<n;g++)for(let f=0;f<e;f++){let m=c[g][f+1],_=c[g][f],x=c[g+1][f],T=c[g+1][f+1];if(g!==0||a>0)u.push(m,_,T);if(g!==n-1||o<Math.PI)u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fs extends _n{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,a=0,r=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new H,u=new H,p=new H;for(let y=0;y<=n;y++){let S=a+y/n*r;for(let g=0;g<=i;g++){let f=g/i*s;u.x=(t+e*Math.cos(S))*Math.cos(f),u.y=(t+e*Math.cos(S))*Math.sin(f),u.z=e*Math.sin(S),l.push(u.x,u.y,u.z),d.x=t*Math.cos(f),d.y=t*Math.sin(f),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(g/i),h.push(y/n)}}for(let y=1;y<=n;y++)for(let S=1;S<=i;S++){let g=(i+1)*y+S-1,f=(i+1)*(y-1)+S-1,m=(i+1)*(y-1)+S,_=(i+1)*y+S;o.push(g,f,_),o.push(f,m,_)}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Yr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(x1(s))if(s.isRenderTargetTexture)zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(x1(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Jn(t){let e={};for(let n=0;n<t.length;n++){let i=Yr(t[n]);for(let s in i)e[s]=i[s]}return e}function x1(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function p2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ov(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return de.workingColorSpace}var DE={clone:Yr,merge:Jn},m2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends Ns{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m2,this.fragmentShader=g2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=p2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(i.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new De().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Iv extends ds{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ji extends Ns{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cd extends Ns{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pv extends Ns{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fv extends Ns{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function pl(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function ed(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Zr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Bv extends Zr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),y=p*p,S=y*p,g=-d*S+2*d*y-d*p,f=(1+d)*S+(-1.5-2*d)*y+(-0.5+d)*p+1,m=(-1-u)*S+(1.5+u)*y+0.5*p,_=u*S-u*y;for(let x=0;x!==r;++x)s[x]=g*a[c+x]+f*a[l+x]+m*a[o+x]+_*a[h+x];return s}}class zv extends Zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==r;++d)s[d]=a[l+d]*h+a[o+d]*c;return s}}class Hv extends Zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Gv extends Zr{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),y=1-p;for(let S=0;S!==r;++S)s[S]=a[l+S]*y+a[o+S]*p;return s}let d=r*2,u=t-1;for(let p=0;p!==r;++p){let y=a[l+p],S=a[o+p],g=u*d+p*2,f=h[g],m=h[g+1],_=t*d+p*2,x=c[_],T=c[_+1],A=y2(n,e,f,x,i);s[p]=LE(A,y,m,T,S)}return s}}function LE(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function v2(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function y2(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=LE(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=v2(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class ji{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pl(e,this.TimeBufferType),this.values=pl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pl(t.times,Array),values:pl(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(ed(t.settings))n.settings={inTangents:pl(t.settings.inTangents,Array),outTangents:pl(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gv(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(ed(this.settings))S1(this.settings.inTangents,t),S1(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(ed(this.settings))b1(this.settings.inTangents,t),b1(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Zt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Zt("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){Zt("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){Zt("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(UC(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],c=t[r+1];if(l!==c&&(r!==1||l!==t[0]))if(!i){let h=r*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let y=e[h+p];if(y!==e[d+p]||y!==e[u+p]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let h=r*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,ed(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function S1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function b1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}ji.prototype.ValueTypeName="";ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=2301;class Qr extends ji{constructor(t,e,n){super(t,e,n)}}Qr.prototype.ValueTypeName="bool";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=2300;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;class kv extends ji{constructor(t,e,n,i){super(t,e,n,i)}}kv.prototype.ValueTypeName="color";class Vv extends ji{constructor(t,e,n,i){super(t,e,n,i)}}Vv.prototype.ValueTypeName="number";class Wv extends Zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let c=l+r;l!==c;l+=4)ha.slerpFlat(s,0,a,l-r,a,l,o);return s}}class Nd extends ji{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Wv(this.times,this.values,this.getValueSize(),t)}}Nd.prototype.ValueTypeName="quaternion";Nd.prototype.InterpolantFactoryMethodSmooth=void 0;class Kr extends ji{constructor(t,e,n){super(t,e,n)}}Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=2300;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;class Xv extends ji{constructor(t,e,n,i){super(t,e,n,i)}}Xv.prototype.ValueTypeName="vector";class qv{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(c,a,r)}s=!0},this.itemEnd=function(c){if(a++,i.onProgress!==void 0)i.onProgress(c,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var UE=new qv;class Yv{constructor(t){if(this.manager=t!==void 0?t:UE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Yv.DEFAULT_MATERIAL_NAME="__DEFAULT";class _u extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var Mg=new De,M1=new H,E1=new H;class Dd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;M1.setFromMatrixPosition(t.matrixWorld),e.position.copy(M1),E1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Mg.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mg,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Mg)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var nd=new H,id=new ha,Ts=new H;class Ld extends hn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(nd,id,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(nd,id,Ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){if(super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(nd,id,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(nd,id,Ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Qa=new H,T1=new ue,w1=new ue;class si extends Ld{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(su*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(su*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qa.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qa.x,Qa.y).multiplyScalar(-t/Qa.z),Qa.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qa.x,Qa.y).multiplyScalar(-t/Qa.z)}getViewSize(t,e){return this.getViewBounds(t,T1,w1),e.subVectors(w1,T1)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(su*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class OE extends Dd{constructor(){super(new si(90,1,0.5,500));this.isPointLightShadow=!0}}class Al extends _u{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new OE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ud extends Ld{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class IE extends Dd{constructor(){super(new Ud(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class xu extends _u{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new IE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Od extends _u{constructor(t,e){super(t,e);this.isAmbientLight=!0,this.type="AmbientLight"}}var ml=-90,gl=1;class Su extends hn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new si(ml,gl,t,e);i.layers=this.layers,this.add(i);let s=new si(ml,gl,t,e);s.layers=this.layers,this.add(s);let a=new si(ml,gl,t,e);a.layers=this.layers,this.add(a);let r=new si(ml,gl,t,e);r.layers=this.layers,this.add(r);let o=new si(ml,gl,t,e);o.layers=this.layers,this.add(o);let l=new si(ml,gl,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(t.isWebGLRenderer===!0)S=t.state.buffers.depth.getReversed();else S=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),S&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Zv extends si{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Qv="\\[\\]\\.:\\/",_2=new RegExp("["+Qv+"]","g"),Kv="[^"+Qv+"]",x2="[^"+Qv.replace("\\.","")+"]",S2=/((?:WC+[\/:])*)/.source.replace("WC",Kv),b2=/(WCOD+)?/.source.replace("WCOD",x2),M2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kv),E2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kv),T2=new RegExp("^"+S2+b2+M2+E2+"$"),w2=["material","materials","bones","map"];class PE{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ne(t,e,n);else return new Ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_2,"")}static parseTrackName(t){let e=T2.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(w2.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=PE;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FP=new Float32Array(1);class FE{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function Jv(t,e,n,i){let s=A2(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function A2(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function aT(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function R2(t){let e=new WeakMap;function n(o,l){let{array:c,usage:h}=o,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=t.HALF_FLOAT;else p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:h,updateRanges:d}=l;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,h);else{d.sort((p,y)=>p.start-y.start);let u=0;for(let p=1;p<d.length;p++){let y=d[u],S=d[p];if(S.start<=y.start+y.count+1)y.count=Math.max(y.count,S.start+S.count-y.start);else++u,d[u]=S}d.length=u+1;for(let p=0,y=d.length;p<y;p++){let S=d[p];t.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function a(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function r(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let h=e.get(o);if(!h||h.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var C2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N2=`#ifdef USE_ALPHAHASH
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
#endif`,D2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I2=`#ifdef USE_AOMAP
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
#endif`,P2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F2=`#ifdef USE_BATCHING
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
#endif`,B2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k2=`#ifdef USE_IRIDESCENCE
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
#endif`,V2=`#ifdef USE_BUMPMAP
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
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j2=`#define PI 3.141592653589793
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
} // validated`,$2=`vec3 transformedNormal = objectNormal;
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
#endif`,t3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s3="gl_FragColor = linearToOutputTexel( gl_FragColor );",a3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r3=`#ifdef USE_ENVMAP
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
#endif`,o3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l3=`#ifdef USE_ENVMAP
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
#endif`,c3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u3=`#ifdef USE_ENVMAP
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
#endif`,h3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m3=`#ifdef USE_GRADIENTMAP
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
}`,g3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x3=`#ifdef USE_ENVMAP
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
#endif`,S3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T3=`PhysicalMaterial material;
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
#endif`,w3=`uniform sampler2D dfgLUT;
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
}`,A3=`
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
#endif`,R3=`#if defined( RE_IndirectDiffuse )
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
#endif`,C3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B3=`#if defined( USE_POINTS_UV )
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
#endif`,z3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k3=`#if defined( USE_MORPHCOLORS )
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
#endif`,V3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W3=`#ifdef USE_MORPHTARGETS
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
#endif`,X3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J3=`#ifdef USE_NORMALMAP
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
#endif`,j3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dN=`float getShadowMask() {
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
}`,pN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mN=`#ifdef USE_SKINNING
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
#endif`,gN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vN=`#ifdef USE_SKINNING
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
#endif`,yN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_N=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bN=`#ifdef USE_TRANSMISSION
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
#endif`,MN=`#ifdef USE_TRANSMISSION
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
#endif`,EN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var AN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,RN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CN=`uniform sampler2D t2D;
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
}`,NN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DN=`uniform float backgroundBlurriness;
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
}`,LN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ON=`#include <common>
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
}`,IN=`#if DEPTH_PACKING == 3200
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
}`,PN=`#define DISTANCE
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
}`,FN=`#define DISTANCE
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
}`,BN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HN=`uniform float scale;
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
}`,GN=`uniform vec3 diffuse;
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
}`,kN=`#include <common>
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
}`,VN=`uniform vec3 diffuse;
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
}`,WN=`#define LAMBERT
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
}`,XN=`#define LAMBERT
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
}`,qN=`#define MATCAP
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
}`,YN=`#define MATCAP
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
}`,ZN=`#define NORMAL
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
}`,QN=`#define NORMAL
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
}`,KN=`#define PHONG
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
}`,JN=`#define PHONG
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
}`,jN=`#define STANDARD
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
}`,$N=`#define STANDARD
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
}`,tD=`#define TOON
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
}`,eD=`#define TOON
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
}`,nD=`uniform float size;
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
}`,iD=`uniform vec3 diffuse;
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
}`,sD=`#include <common>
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
}`,aD=`uniform vec3 color;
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
}`,rD=`uniform float rotation;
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
}`,oD=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:C2,alphahash_pars_fragment:N2,alphamap_fragment:D2,alphamap_pars_fragment:L2,alphatest_fragment:U2,alphatest_pars_fragment:O2,aomap_fragment:I2,aomap_pars_fragment:P2,batching_pars_vertex:F2,batching_vertex:B2,begin_vertex:z2,beginnormal_vertex:H2,bsdfs:G2,iridescence_fragment:k2,bumpmap_pars_fragment:V2,clipping_planes_fragment:W2,clipping_planes_pars_fragment:X2,clipping_planes_pars_vertex:q2,clipping_planes_vertex:Y2,color_fragment:Z2,color_pars_fragment:Q2,color_pars_vertex:K2,color_vertex:J2,common:j2,defaultnormal_vertex:$2,displacementmap_pars_vertex:t3,displacementmap_vertex:e3,emissivemap_fragment:n3,emissivemap_pars_fragment:i3,colorspace_fragment:s3,colorspace_pars_fragment:a3,envmap_fragment:r3,envmap_common_pars_fragment:o3,envmap_pars_fragment:l3,envmap_pars_vertex:c3,envmap_physical_pars_fragment:x3,envmap_vertex:u3,fog_vertex:h3,fog_pars_vertex:f3,fog_fragment:d3,fog_pars_fragment:p3,gradientmap_pars_fragment:m3,lightmap_pars_fragment:g3,lights_lambert_fragment:v3,lights_lambert_pars_fragment:y3,lights_pars_begin:_3,lights_toon_fragment:S3,lights_toon_pars_fragment:b3,lights_phong_fragment:M3,lights_phong_pars_fragment:E3,lights_physical_fragment:T3,lights_physical_pars_fragment:w3,lights_fragment_begin:A3,lights_fragment_maps:R3,lights_fragment_end:C3,lightprobes_pars_fragment:N3,logdepthbuf_fragment:D3,logdepthbuf_pars_fragment:L3,logdepthbuf_pars_vertex:U3,logdepthbuf_vertex:O3,map_fragment:I3,map_pars_fragment:P3,map_particle_fragment:F3,map_particle_pars_fragment:B3,metalnessmap_fragment:z3,metalnessmap_pars_fragment:H3,morphinstance_vertex:G3,morphcolor_vertex:k3,morphnormal_vertex:V3,morphtarget_pars_vertex:W3,morphtarget_vertex:X3,normal_fragment_begin:q3,normal_fragment_maps:Y3,normal_pars_fragment:Z3,normal_pars_vertex:Q3,normal_vertex:K3,normalmap_pars_fragment:J3,clearcoat_normal_fragment_begin:j3,clearcoat_normal_fragment_maps:$3,clearcoat_pars_fragment:tN,iridescence_pars_fragment:eN,opaque_fragment:nN,packing:iN,premultiplied_alpha_fragment:sN,project_vertex:aN,dithering_fragment:rN,dithering_pars_fragment:oN,roughnessmap_fragment:lN,roughnessmap_pars_fragment:cN,shadowmap_pars_fragment:uN,shadowmap_pars_vertex:hN,shadowmap_vertex:fN,shadowmask_pars_fragment:dN,skinbase_vertex:pN,skinning_pars_vertex:mN,skinning_vertex:gN,skinnormal_vertex:vN,specularmap_fragment:yN,specularmap_pars_fragment:_N,tonemapping_fragment:xN,tonemapping_pars_fragment:SN,transmission_fragment:bN,transmission_pars_fragment:MN,uv_pars_fragment:EN,uv_pars_vertex:TN,uv_vertex:wN,worldpos_vertex:AN,background_vert:RN,background_frag:CN,backgroundCube_vert:NN,backgroundCube_frag:DN,cube_vert:LN,cube_frag:UN,depth_vert:ON,depth_frag:IN,distance_vert:PN,distance_frag:FN,equirect_vert:BN,equirect_frag:zN,linedashed_vert:HN,linedashed_frag:GN,meshbasic_vert:kN,meshbasic_frag:VN,meshlambert_vert:WN,meshlambert_frag:XN,meshmatcap_vert:qN,meshmatcap_frag:YN,meshnormal_vert:ZN,meshnormal_frag:QN,meshphong_vert:KN,meshphong_frag:JN,meshphysical_vert:jN,meshphysical_frag:$N,meshtoon_vert:tD,meshtoon_frag:eD,points_vert:nD,points_frag:iD,shadow_vert:sD,shadow_frag:aD,sprite_vert:rD,sprite_frag:oD},Tt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ue(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ls={basic:{uniforms:Jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Jn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Jn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Jn([Tt.points,Tt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Jn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Jn([Tt.common,Tt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Jn([Tt.sprite,Tt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Jn([Tt.common,Tt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Jn([Tt.lights,Tt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ls.physical={uniforms:Jn([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Id={r:0,b:0,g:0},lD=new De,rT=new jt;rT.set(-1,0,0,0,1,0,0,0,1);function cD(t,e,n,i,s,a){let r=new te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let x=m.backgroundBlurriness>0;_=e.get(_,x)}return _}function y(m){let _=!1,x=p(m);if(x===null)g(r,o);else if(x&&x.isColor)g(x,1),_=!0;let T=t.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||_)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(m,_){let x=p(_);if(x&&x.isCubeTexture){if(c===void 0)c=new Ht(new sn(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:Yr(Ls.backgroundCube.uniforms),vertexShader:Ls.backgroundCube.vertexShader,fragmentShader:Ls.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lD.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(rT);if(c.material.toneMapped=de.getTransfer(x.colorSpace)!==Be,h!==x||d!==x.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=x,d=x.version,u=t.toneMapping;c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new Ht(new qr(2,2),new ds({name:"BackgroundMaterial",uniforms:Yr(Ls.background.uniforms),vertexShader:Ls.background.vertexShader,fragmentShader:Ls.background.fragmentShader,side:Sl,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=de.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||d!==x.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=x,d=x.version,u=t.toneMapping;l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)}}function g(m,_){m.getRGB(Id,Ov(t)),n.buffers.color.setClear(Id.r,Id.g,Id.b,_,a)}function f(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:y,addToRenderList:S,dispose:f}}function uD(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(C,G,W,N,K){let tt=!1,z=d(C,N,W,G);if(a!==z)a=z,c(a.object);if(tt=p(C,N,W,K),tt)y(C,N,W,K);if(K!==null)e.update(K,t.ELEMENT_ARRAY_BUFFER);if(tt||r){if(r=!1,x(C,G,W,N),K!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(K).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function d(C,G,W,N){let K=N.wireframe===!0,tt=i[G.id];if(tt===void 0)tt={},i[G.id]=tt;let z=C.isInstancedMesh===!0?C.id:0,ft=tt[z];if(ft===void 0)ft={},tt[z]=ft;let Q=ft[W.id];if(Q===void 0)Q={},ft[W.id]=Q;let nt=Q[K];if(nt===void 0)nt=u(l()),Q[K]=nt;return nt}function u(C){let G=[],W=[],N=[];for(let K=0;K<n;K++)G[K]=0,W[K]=0,N[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:W,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,G,W,N){let K=a.attributes,tt=G.attributes,z=0,ft=W.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let lt=K[Q],ct=tt[Q];if(ct===void 0){if(Q==="instanceMatrix"&&C.instanceMatrix)ct=C.instanceMatrix;if(Q==="instanceColor"&&C.instanceColor)ct=C.instanceColor}if(lt===void 0)return!0;if(lt.attribute!==ct)return!0;if(ct&&lt.data!==ct.data)return!0;z++}if(a.attributesNum!==z)return!0;if(a.index!==N)return!0;return!1}function y(C,G,W,N){let K={},tt=G.attributes,z=0,ft=W.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let lt=tt[Q];if(lt===void 0){if(Q==="instanceMatrix"&&C.instanceMatrix)lt=C.instanceMatrix;if(Q==="instanceColor"&&C.instanceColor)lt=C.instanceColor}let ct={};if(ct.attribute=lt,lt&&lt.data)ct.data=lt.data;K[Q]=ct,z++}a.attributes=K,a.attributesNum=z,a.index=N}function S(){let C=a.newAttributes;for(let G=0,W=C.length;G<W;G++)C[G]=0}function g(C){f(C,0)}function f(C,G){let W=a.newAttributes,N=a.enabledAttributes,K=a.attributeDivisors;if(W[C]=1,N[C]===0)t.enableVertexAttribArray(C),N[C]=1;if(K[C]!==G)t.vertexAttribDivisor(C,G),K[C]=G}function m(){let C=a.newAttributes,G=a.enabledAttributes;for(let W=0,N=G.length;W<N;W++)if(G[W]!==C[W])t.disableVertexAttribArray(W),G[W]=0}function _(C,G,W,N,K,tt,z){if(z===!0)t.vertexAttribIPointer(C,G,W,K,tt);else t.vertexAttribPointer(C,G,W,N,K,tt)}function x(C,G,W,N){S();let K=N.attributes,tt=W.getAttributes(),z=G.defaultAttributeValues;for(let ft in tt){let Q=tt[ft];if(Q.location>=0){let nt=K[ft];if(nt===void 0){if(ft==="instanceMatrix"&&C.instanceMatrix)nt=C.instanceMatrix;if(ft==="instanceColor"&&C.instanceColor)nt=C.instanceColor}if(nt!==void 0){let lt=nt.normalized,ct=nt.itemSize,q=e.get(nt);if(q===void 0)continue;let{buffer:at,type:gt,bytesPerElement:It}=q,Ft=gt===t.INT||gt===t.UNSIGNED_INT||nt.gpuType===Ig;if(nt.isInterleavedBufferAttribute){let Ct=nt.data,ie=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Bt=nt.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let $t=0;$t<Q.locationSize;$t++)f(Q.location+$t,Ct.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Ct.meshPerAttribute*Ct.count}else for(let $t=0;$t<Q.locationSize;$t++)g(Q.location+$t);t.bindBuffer(t.ARRAY_BUFFER,at);for(let $t=0;$t<Q.locationSize;$t++)_(Q.location+$t,ct/Q.locationSize,gt,lt,ie*It,(Bt+ct/Q.locationSize*$t)*It,Ft)}else{if(nt.isInstancedBufferAttribute){for(let Ct=0;Ct<Q.locationSize;Ct++)f(Q.location+Ct,nt.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=nt.meshPerAttribute*nt.count}else for(let Ct=0;Ct<Q.locationSize;Ct++)g(Q.location+Ct);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Ct=0;Ct<Q.locationSize;Ct++)_(Q.location+Ct,ct/Q.locationSize,gt,lt,ct*It,ct/Q.locationSize*Ct*It,Ft)}}else if(z!==void 0){let lt=z[ft];if(lt!==void 0)switch(lt.length){case 2:t.vertexAttrib2fv(Q.location,lt);break;case 3:t.vertexAttrib3fv(Q.location,lt);break;case 4:t.vertexAttrib4fv(Q.location,lt);break;default:t.vertexAttrib1fv(Q.location,lt)}}}}m()}function T(){R();for(let C in i){let G=i[C];for(let W in G){let N=G[W];for(let K in N){let tt=N[K];for(let z in tt)h(tt[z].object),delete tt[z];delete N[K]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;let G=i[C.id];for(let W in G){let N=G[W];for(let K in N){let tt=N[K];for(let z in tt)h(tt[z].object),delete tt[z];delete N[K]}}delete i[C.id]}function v(C){for(let G in i){let W=i[G];for(let N in W){let K=W[N];if(K[C.id]===void 0)continue;let tt=K[C.id];for(let z in tt)h(tt[z].object),delete tt[z];delete K[C.id]}}}function M(C){for(let G in i){let W=i[G],N=C.isInstancedMesh===!0?C.id:0,K=W[N];if(K===void 0)continue;for(let tt in K){let z=K[tt];for(let ft in z)h(z[ft].object),delete z[ft];delete K[tt]}if(delete W[N],Object.keys(W).length===0)delete i[G]}}function R(){if(O(),r=!0,a===s)return;a=s,c(a.object)}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:O,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function hD(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function fD(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){if(v!==ca&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(v){let M=v===Cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(v!==hs&&v!==la&&!M&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}if(v==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,maxSamples:T,samples:A}}function dD(t){let e=this,n=null,i=0,s=!1,a=!1,r=new ws,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:y,clipIntersection:S,clipShadows:g}=d,f=t.get(d);if(!s||y===null||y.length===0||a&&!g)if(a)h(null);else c();else{let m=a?0:i,_=m*4,x=f.clippingState||null;l.value=x,x=h(y,u,_,p);for(let T=0;T!==_;++T)x[T]=n[T];f.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,p,y){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,y!==!0||g===null){let f=p+S*4,m=u.matrixWorldInverse;if(o.getNormalMatrix(m),g===null||g.length<f)g=new Float32Array(f);for(let _=0,x=p;_!==S;++_,x+=4)r.copy(d[_]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}class Fd extends Ki{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Td(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sn(5,5,5),s=new ds({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:zr});s.uniforms.tEquirect.value=e;let a=new Ht(i,s),r=e.minFilter;if(e.minFilter===Ja)e.minFilter=Qi;return new Su(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}var BE=256,pD=3,mD=20,oT=256,lT=16,gD=3,vD=new H,yD=new te;class Rl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Su(1,10,null),this._boxMesh=new Ht(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=vD}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,y=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null)t.background=o.getClearColor(yD);let S=new Su(n,i,c);if(S.position.copy(r),S.update(o,t),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=y,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=GE(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=HE(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(BE,Av(t))}_fromTexture(t,e){if(t.mapping===uu||t.mapping===Ml)this._setSize(t.image.length===0?BE:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zE(t,!1,!1),n=Math.log2(t)-pD;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=zE(e,!0,t)}return this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;if(t.mapping===uu||t.mapping===Ml){if(this._cubemapMaterial===null)this._cubemapMaterial=GE();e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=HE();e=this._equirectMaterial}e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=_D(),this._integrationMaterial=xD();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/lT);for(let a=0;a<=n;a++){let r=Rl.lodToRoughness(a,n);if(a>n-gD)s.roughness.value=r,this._renderCube(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(oT*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=SD();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function zE(t,e,n){return new Fd(t,{minFilter:Ja,generateMipmaps:e,type:Cs,colorSpace:yv,depthBuffer:n})}function Tu(t,e,n){return new ds({name:t,uniforms:e,vertexShader:ae.cube_vert,fragmentShader:n,side:Kn,blending:zr,depthTest:!1,depthWrite:!1})}function _D(){return Tu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oT}u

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
	`)}function xD(){return Tu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lT}},`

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
	`)}function SD(){return Tu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mD}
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
	`)}function HE(){return Tu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function GE(){return Tu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bD(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return r(u);return a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===od||p===ld)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let S=new Fd(y.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,y=p===od||p===ld,S=p===uu||p===Ml;if(y||S){let g=n.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f){if(i===null)i=new Rl(t);return g=y?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let m=u.image;if(y&&m&&m.height>0||S&&m&&l(m)){if(i===null)i=new Rl(t);return g=y?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture}else return null}}}return u}function o(u,p){if(p===od)u.mapping=uu;else if(p===ld)u.mapping=Ml;return u}function l(u){let p=0,y=6;for(let S=0;S<y;S++)if(u[S]!==void 0)p++;return p===y}function c(u){let p=u.target;p.removeEventListener("dispose",c);let y=e.get(p);if(y!==void 0)e.delete(p),y.dispose()}function h(u){let p=u.target;p.removeEventListener("dispose",h);let y=n.get(p);if(y!==void 0)n.delete(p),y.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function MD(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)iu("WebGLRenderer: "+i+" extension not supported.");return s}}}function ED(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((y)=>delete s[y]);function o(y){l(y.target)}function l(y){if(y.index!==null)e.remove(y.index);for(let g in y.attributes)e.remove(y.attributes[g]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let S=a.get(y);if(S)e.remove(S),a.delete(y);if(i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0)delete y._maxInstanceCount;n.memory.geometries--}function c(y,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++,S}function h(y){let S=y.attributes;for(let g in S)e.update(S[g],t.ARRAY_BUFFER)}function d(y){let S=y.index,g=y.attributes.position,f=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,x=new(g.count>=65535?xd:_d)(Math.ceil(m/3)*6,1),T=x.array;if(S!==null){let v=S.array;f=S.version;for(let M=0,R=0;M<m;M+=3){let O=v[M+0],C=v[M+1],G=v[M+2];T[R++]=O,T[R++]=C,T[R++]=C,T[R++]=G,T[R++]=G,T[R++]=O}}else{f=g.version;for(let v=0,M=0;v<m;v+=3){let R=v+0,O=v+1,C=v+2;T[M++]=R,T[M++]=O,T[M++]=O,T[M++]=C,T[M++]=C,T[M++]=R}}x.version=f;let A=a.get(y);if(A)e.remove(A);a.set(y,x)}function u(y){let S=a.get(y);if(S){let g=y.index;if(g!==null){if(S.version<g.version)d(y)}}else d(y);return a.get(y)}function p(){for(let y in s){let S=s[y].deref();if(S!==void 0)l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function TD(t,e,n){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){t.drawElements(i,u,a,d*r),n.update(u,i,1)}function c(d,u,p){if(p===0)return;t.drawElementsInstanced(i,u,a,d*r,p),n.update(u,i,p)}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,p);let S=0;for(let g=0;g<p;g++)S+=u[g];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wD(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:Zt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function AD(t,e,n){let i=new WeakMap,s=new je;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;if(p===!0)_=1;if(y===!0)_=2;if(S===!0)_=3;let x=o.attributes.position.count*_,T=1;if(x>e.maxTextureSize)T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize;let A=new Float32Array(x*T*4*d),v=new vd(A,x,T,d);v.type=la,v.needsUpdate=!0;let M=_*4;for(let O=0;O<d;O++){let C=g[O],G=f[O],W=m[O],N=x*T*4*O;for(let K=0;K<C.count;K++){let tt=K*M;if(p===!0)s.fromBufferAttribute(C,K),A[N+tt+0]=s.x,A[N+tt+1]=s.y,A[N+tt+2]=s.z,A[N+tt+3]=0;if(y===!0)s.fromBufferAttribute(G,K),A[N+tt+4]=s.x,A[N+tt+5]=s.y,A[N+tt+6]=s.z,A[N+tt+7]=0;if(S===!0)s.fromBufferAttribute(W,K),A[N+tt+8]=s.x,A[N+tt+9]=s.y,A[N+tt+10]=s.z,A[N+tt+11]=W.itemSize===4?s.w:1}}u={count:d,texture:v,size:new ue(x,T)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:a}}function RD(t,e,n,i,s){let a=new WeakMap;function r(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h)e.update(u),a.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(a.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);a.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(a.get(p)!==h)p.update(),a.set(p,h)}return u}function o(){a=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:o}}var CD={[Cg]:"LINEAR_TONE_MAPPING",[Ng]:"REINHARD_TONE_MAPPING",[Dg]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[Ug]:"AGX_TONE_MAPPING",[Og]:"NEUTRAL_TONE_MAPPING",[Lg]:"CUSTOM_TONE_MAPPING"};function ND(t,e,n,i,s,a){let r=new Ki(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _n;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new Iv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,d),p=new Ud(-1,1,1,-1,0,1),y=null,S=null,g=!1,f,m=null,_=[],x=!1;this.setSize=function(T,A){if(r.setSize(T,A),o!==null)o.setSize(T,A);if(l!==null)l.setSize(T,A);for(let v=0;v<_.length;v++){let M=_[v];if(M.setSize)M.setSize(T,A)}},this.setEffects=function(T){_=T,x=_.length>0&&_[0].isRenderPass===!0;let{width:A,height:v}=r;if(_.length>0&&o===null)o=new Ki(A,v,{type:Cs,depthBuffer:!1,stencilBuffer:!1}),l=new Ki(A,v,{type:Cs,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&_.some((R)=>R.needsDepthTexture===!0);if(M!==(r.depthTexture!==null)){if(M===!0&&c===null){if(c=new er(A,v),a===!0)c.format=$a,c.type=Gr}r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M}for(let R=0;R<_.length;R++){let O=_[R];if(O.setSize)O.setSize(A,v);if(M&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(c)}},this.begin=function(T,A){if(g)return!1;if(T.toneMapping===Rs&&_.length===0)return!1;if(m=A,A!==null){let{width:v,height:M}=A;if(r.width!==v||r.height!==M)this.setSize(v,M)}if(x===!1)T.setRenderTarget(r);return f=T.toneMapping,T.toneMapping=Rs,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=f,g=!0;let v=r,M=o;for(let R=0;R<_.length;R++){let O=_[R];if(O.enabled===!1)continue;if(O.render(T,M,v,A),O.needsSwap!==!1)v=M,M=M===o?l:o}if(y!==T.outputColorSpace||S!==T.toneMapping){if(y=T.outputColorSpace,S=T.toneMapping,d.defines={},de.getTransfer(y)===Be)d.defines.SRGB_TRANSFER="";let R=CD[S];if(R)d.defines[R]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(u,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();h.dispose(),d.dispose()}}var cT=new Wn,uT=new er(1,1),hT=new Ad(1),fT=new vd,dT=new Lv,pT=new Td,kE=[],VE=[],WE=new Float32Array(16),XE=new Float32Array(9),qE=new Float32Array(4);function Cl(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=kE[s];if(a===void 0)a=new Float32Array(s),kE[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function Tn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function wn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Bd(t,e){let n=VE[e];if(n===void 0)n=new Int32Array(e),VE[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function DD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function LD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Tn(n,e))return;t.uniform2fv(this.addr,e),wn(n,e)}}function UD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Tn(n,e))return;t.uniform3fv(this.addr,e),wn(n,e)}}function OD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Tn(n,e))return;t.uniform4fv(this.addr,e),wn(n,e)}}function ID(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Tn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),wn(n,e)}else{if(Tn(n,i))return;qE.set(i),t.uniformMatrix2fv(this.addr,!1,qE),wn(n,i)}}function PD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Tn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),wn(n,e)}else{if(Tn(n,i))return;XE.set(i),t.uniformMatrix3fv(this.addr,!1,XE),wn(n,i)}}function FD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Tn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),wn(n,e)}else{if(Tn(n,i))return;WE.set(i),t.uniformMatrix4fv(this.addr,!1,WE),wn(n,i)}}function BD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function zD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Tn(n,e))return;t.uniform2iv(this.addr,e),wn(n,e)}}function HD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Tn(n,e))return;t.uniform3iv(this.addr,e),wn(n,e)}}function GD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Tn(n,e))return;t.uniform4iv(this.addr,e),wn(n,e)}}function kD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function VD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Tn(n,e))return;t.uniform2uiv(this.addr,e),wn(n,e)}}function WD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Tn(n,e))return;t.uniform3uiv(this.addr,e),wn(n,e)}}function XD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Tn(n,e))return;t.uniform4uiv(this.addr,e),wn(n,e)}}function zd(t){if(t.version===0)t.compareFunction=bv,t.needsUpdate=!0;return t}function qD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=zd(uT);else a=cT;n.setTexture2D(e||a,s)}function YD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||dT,s)}function ZD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=zd(hT);else a=pT;n.setTextureCube(e||a,s)}function QD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||fT,s)}function KD(t){switch(t){case 5126:return DD;case 35664:return LD;case 35665:return UD;case 35666:return OD;case 35674:return ID;case 35675:return PD;case 35676:return FD;case 5124:case 35670:return BD;case 35667:case 35671:return zD;case 35668:case 35672:return HD;case 35669:case 35673:return GD;case 5125:return kD;case 36294:return VD;case 36295:return WD;case 36296:return XD;case 35678:case 36198:case 36298:case 36306:case 35682:return qD;case 35679:case 36299:case 36307:return YD;case 35680:case 36300:case 36308:case 36293:return ZD;case 36289:case 36303:case 36311:case 36292:return QD}}function JD(t,e){t.uniform1fv(this.addr,e)}function jD(t,e){let n=Cl(e,this.size,2);t.uniform2fv(this.addr,n)}function $D(t,e){let n=Cl(e,this.size,3);t.uniform3fv(this.addr,n)}function tL(t,e){let n=Cl(e,this.size,4);t.uniform4fv(this.addr,n)}function eL(t,e){let n=Cl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function nL(t,e){let n=Cl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function iL(t,e){let n=Cl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function sL(t,e){t.uniform1iv(this.addr,e)}function aL(t,e){t.uniform2iv(this.addr,e)}function rL(t,e){t.uniform3iv(this.addr,e)}function oL(t,e){t.uniform4iv(this.addr,e)}function lL(t,e){t.uniform1uiv(this.addr,e)}function cL(t,e){t.uniform2uiv(this.addr,e)}function uL(t,e){t.uniform3uiv(this.addr,e)}function hL(t,e){t.uniform4uiv(this.addr,e)}function fL(t,e,n){let i=this.cache,s=e.length,a=Bd(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=zd(uT);else r=cT;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function dL(t,e,n){let i=this.cache,s=e.length,a=Bd(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||dT,a[r])}function pL(t,e,n){let i=this.cache,s=e.length,a=Bd(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=zd(hT);else r=pT;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function mL(t,e,n){let i=this.cache,s=e.length,a=Bd(n,s);if(!Tn(i,a))t.uniform1iv(this.addr,a),wn(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||fT,a[r])}function gL(t){switch(t){case 5126:return JD;case 35664:return jD;case 35665:return $D;case 35666:return tL;case 35674:return eL;case 35675:return nL;case 35676:return iL;case 5124:case 35670:return sL;case 35667:case 35671:return aL;case 35668:case 35672:return rL;case 35669:case 35673:return oL;case 5125:return lL;case 36294:return cL;case 36295:return uL;case 36296:return hL;case 35678:case 36198:case 36298:case 36306:case 35682:return fL;case 35679:case 36299:case 36307:return dL;case 35680:case 36300:case 36308:case 36293:return pL;case 36289:case 36303:case 36311:case 36292:return mL}}class mT{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=KD(e.type)}}class gT{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gL(e.type)}}class vT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var jv=/(\w+)(\])?(\[|\.)?/g;function YE(t,e){t.seq.push(e),t.map[e.id]=e}function vL(t,e,n){let i=t.name,s=i.length;jv.lastIndex=0;while(!0){let a=jv.exec(i),r=jv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l)o=o|0;if(c===void 0||c==="["&&r+2===s){YE(n,c===void 0?new mT(o,t,e):new gT(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new vT(o),YE(n,d);n=d}}}class Eu{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);vL(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function ZE(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var yL=37297,_L=0;function xL(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var QE=new jt;function SL(t){de._getMatrix(QE,de.workingColorSpace,t);let e=`mat3( ${QE.elements.map((n)=>n.toFixed(4))} )`;switch(de.getTransfer(t)){case _v:return[e,"LinearTransferOETF"];case Be:return[e,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function KE(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+xL(t.getShaderSource(e),o)}else return a}function bL(t,e){let n=SL(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ML={[Cg]:"Linear",[Ng]:"Reinhard",[Dg]:"Cineon",[cu]:"ACESFilmic",[Ug]:"AgX",[Og]:"Neutral",[Lg]:"Custom"};function EL(t,e){let n=ML[e];if(n===void 0)return zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Pd=new H;function TL(){de.getLuminanceCoefficients(Pd);let t=Pd.x.toFixed(4),e=Pd.y.toFixed(4),n=Pd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function wL(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mu).join(`
`)}function AL(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function RL(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function Mu(t){return t!==""}function JE(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jE(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CL=/^[ \t]*#include +<([\w\d./]+)>/gm;function ty(t){return t.replace(CL,NL)}function NL(t,e){let n=ae[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ty(n)}var DL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $E(t){return t.replace(DL,LL)}function LL(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function tT(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var UL={[ou]:"SHADOWMAP_TYPE_PCF",[xl]:"SHADOWMAP_TYPE_VSM"};function OL(t){return UL[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IL={[Ml]:"ENVMAP_MODE_REFRACTION"};function PL(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return IL[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var FL={[sE]:"ENVMAP_BLENDING_MULTIPLY",[aE]:"ENVMAP_BLENDING_MIX",[rE]:"ENVMAP_BLENDING_ADD"};function BL(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return FL[t.combine]||"ENVMAP_BLENDING_NONE"}function zL(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=OL(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PL(n),d=BL(n),u=wL(n),p=AL(a),y=s.createProgram(),S,g,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Mu).join(`
`),S.length>0)S+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Mu).join(`
`),g.length>0)g+=`
`}else S=[tT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Mu).join(`
`),g=[tT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Rs?"#define TONE_MAPPING":"",n.toneMapping!==Rs?ae.tonemapping_pars_fragment:"",n.toneMapping!==Rs?EL("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,bL("linearToOutputTexel",n.outputColorSpace),TL(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Mu).join(`
`);if(r=ty(r),r=JE(r,n),r=jE(r,n),o=ty(o),o=JE(o,n),o=jE(o,n),r=$E(r),o=$E(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===Mv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let m=f+S+r,_=f+g+o,x=ZE(s,s.VERTEX_SHADER,m),T=ZE(s,s.FRAGMENT_SHADER,_);if(s.attachShader(y,x),s.attachShader(y,T),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function A(O){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(y)||"",G=s.getShaderInfoLog(x)||"",W=s.getShaderInfoLog(T)||"",N=C.trim(),K=G.trim(),tt=W.trim(),z=!0,ft=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,y,x,T);else{let Q=KE(s,x,"vertex"),nt=KE(s,T,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+N+`
`+Q+`
`+nt)}else if(N!=="")zt("WebGLProgram: Program Info Log:",N);else if(K===""||tt==="")ft=!1;if(ft)O.diagnostics={runnable:z,programLog:N,vertexShader:{log:K,prefix:S},fragmentShader:{log:tt,prefix:g}}}s.deleteShader(x),s.deleteShader(T),v=new Eu(s,y),M=RL(s,y)}let v;this.getUniforms=function(){if(v===void 0)A(this);return v};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(y,yL);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_L++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=T,this}var HL=0;class yT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new _T(t),e.set(t,n);return n}}class _T{constructor(t){this.id=HL++,this.code=t,this.usedTimes=0}}function GL(t){return t===kr||t===md||t===gd}function kL(t,e,n,i,s,a){let r=new yd,o=new yT,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){if(l.add(v),v===0)return"uv";return`uv${v}`}function y(v,M,R,O,C,G){let W=O.fog,N=C.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||K,tt),ft=u[v.type],Q=i.precision;if(v.precision!==null){if(Q=i.getMaxPrecision(v.precision),Q!==v.precision)zt("WebGLProgram.getParameters:",v.precision,"not supported, using",Q,"instead.")}let nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,lt=nt!==void 0?nt.length:0,ct=0;if(N.morphAttributes.position!==void 0)ct=1;if(N.morphAttributes.normal!==void 0)ct=2;if(N.morphAttributes.color!==void 0)ct=3;let q,at,gt,It;if(ft){let St=Ls[ft];q=St.vertexShader,at=St.fragmentShader}else{q=v.vertexShader,at=v.fragmentShader;let St=o.getVertexShaderStage(v),me=o.getFragmentShaderStage(v);o.update(v,St,me),gt=St.id,It=me.id}let Ft=t.getRenderTarget(),Ct=t.state.buffers.depth.getReversed(),ie=C.isInstancedMesh===!0,Bt=C.isBatchedMesh===!0,$t=!!v.map,Le=!!v.matcap,re=!!z,qe=re&&z.isPMREMTexture===!0,ee=!!v.aoMap,On=!!v.lightMap,qn=!!v.bumpMap&&v.wireframe===!1,Ye=!!v.normalMap,an=!!v.displacementMap,An=!!v.emissiveMap,In=!!v.metalnessMap,ai=!!v.roughnessMap,U=v.anisotropy>0,Pn=v.clearcoat>0,oe=v.diffuseRoughness>0,rn=v.dispersion>0,bt=v.retroreflectivity>0,Me=v.iridescence>0,Pt=v.sheen>0,Vt=v.transmission>0,Rn=U&&!!v.anisotropyMap,w=Pn&&!!v.clearcoatMap,b=Pn&&!!v.clearcoatNormalMap,P=Pn&&!!v.clearcoatRoughnessMap,rt=oe&&!!v.diffuseRoughnessMap,et=Me&&!!v.iridescenceMap,ut=Me&&!!v.iridescenceThicknessMap,dt=Pt&&!!v.sheenColorMap,V=Pt&&!!v.sheenRoughnessMap,j=!!v.specularMap,pt=!!v.specularColorMap,D=!!v.specularIntensityMap,J=Vt&&!!v.transmissionMap,Z=Vt&&!!v.thicknessMap,ot=!!v.gradientMap,ht=!!v.alphaMap,mt=v.alphaTest>0,Ot=!!v.alphaHash,Lt=!!v.extensions,_t=Rs;if(v.toneMapped){if(Ft===null||Ft.isXRRenderTarget===!0)_t=t.toneMapping}let At=qe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Qt={shaderID:ft,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:at,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Q,batching:Bt,batchingColor:Bt&&C._colorsTexture!==null,instancing:ie,instancingColor:ie&&C.instanceColor!==null,instancingMorph:ie&&C.morphTexture!==null,outputColorSpace:Ft===null?t.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$t,matcap:Le,envMap:re,envMapMode:re&&z.mapping,envMapPMREM:qe,envMapMaxLod:qe?At.length-1:null,envMapSize:qe?At[0].width:null,aoMap:ee,lightMap:On,bumpMap:qn,normalMap:Ye,displacementMap:an,emissiveMap:An,normalMapObjectSpace:Ye&&v.normalMapType===vE,normalMapTangentSpace:Ye&&v.normalMapType===vv,packedNormalMap:Ye&&v.normalMapType===vv&&GL(v.normalMap.format),metalnessMap:In,roughnessMap:ai,anisotropy:U,anisotropyMap:Rn,clearcoat:Pn,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:P,diffuseRoughness:oe,diffuseRoughnessMap:rt,dispersion:rn,retroreflection:bt,iridescence:Me,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Pt,sheenColorMap:dt,sheenRoughnessMap:V,specularMap:j,specularColorMap:pt,specularIntensityMap:D,transmission:Vt,transmissionMap:J,thicknessMap:Z,gradientMap:ot,opaque:v.transparent===!1&&v.blending===lu&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:mt,alphaHash:Ot,combine:v.combine,mapUv:$t&&p(v.map.channel),aoMapUv:ee&&p(v.aoMap.channel),lightMapUv:On&&p(v.lightMap.channel),bumpMapUv:qn&&p(v.bumpMap.channel),normalMapUv:Ye&&p(v.normalMap.channel),displacementMapUv:an&&p(v.displacementMap.channel),emissiveMapUv:An&&p(v.emissiveMap.channel),metalnessMapUv:In&&p(v.metalnessMap.channel),roughnessMapUv:ai&&p(v.roughnessMap.channel),anisotropyMapUv:Rn&&p(v.anisotropyMap.channel),clearcoatMapUv:w&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(v.sheenRoughnessMap.channel),specularMapUv:j&&p(v.specularMap.channel),specularColorMapUv:pt&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:J&&p(v.transmissionMap.channel),thicknessMapUv:Z&&p(v.thicknessMap.channel),alphaMapUv:ht&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ye||U),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&($t||ht),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ct,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ct,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:G.filter((St)=>St.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:$t&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===Be,decodeVideoTextureEmissive:An&&v.emissiveMap.isVideoTexture===!0&&de.getTransfer(v.emissiveMap.colorSpace)===Be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zi,flipSided:v.side===Kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function S(v){let M=[];if(v.shaderID)M.push(v.shaderID);else M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID);if(v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);if(v.isRawShaderMaterial===!1)g(M,v),f(M,v),M.push(t.outputColorSpace);return M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function f(v,M){if(r.disableAll(),M.instancing)r.enable(0);if(M.instancingColor)r.enable(1);if(M.instancingMorph)r.enable(2);if(M.matcap)r.enable(3);if(M.envMap)r.enable(4);if(M.normalMapObjectSpace)r.enable(5);if(M.normalMapTangentSpace)r.enable(6);if(M.clearcoat)r.enable(7);if(M.iridescence)r.enable(8);if(M.alphaTest)r.enable(9);if(M.vertexColors)r.enable(10);if(M.vertexAlphas)r.enable(11);if(M.vertexUv1s)r.enable(12);if(M.vertexUv2s)r.enable(13);if(M.vertexUv3s)r.enable(14);if(M.vertexTangents)r.enable(15);if(M.anisotropy)r.enable(16);if(M.alphaHash)r.enable(17);if(M.batching)r.enable(18);if(M.dispersion)r.enable(19);if(M.retroreflection)r.enable(24);if(M.diffuseRoughness)r.enable(25);if(M.batchingColor)r.enable(20);if(M.gradientMap)r.enable(21);if(M.packedNormalMap)r.enable(22);if(M.vertexNormals)r.enable(23);if(v.push(r.mask),r.disableAll(),M.fog)r.enable(0);if(M.useFog)r.enable(1);if(M.flatShading)r.enable(2);if(M.logarithmicDepthBuffer)r.enable(3);if(M.reversedDepthBuffer)r.enable(4);if(M.skinning)r.enable(5);if(M.morphTargets)r.enable(6);if(M.morphNormals)r.enable(7);if(M.morphColors)r.enable(8);if(M.premultipliedAlpha)r.enable(9);if(M.shadowMapEnabled)r.enable(10);if(M.doubleSided)r.enable(11);if(M.flipSided)r.enable(12);if(M.useDepthPacking)r.enable(13);if(M.dithering)r.enable(14);if(M.transmission)r.enable(15);if(M.sheen)r.enable(16);if(M.opaque)r.enable(17);if(M.pointsUvs)r.enable(18);if(M.decodeVideoTexture)r.enable(19);if(M.decodeVideoTextureEmissive)r.enable(20);if(M.alphaToCoverage)r.enable(21);if(M.numLightProbeGrids>0)r.enable(22);if(M.hasPositionAttribute)r.enable(23);v.push(r.mask)}function m(v){let M=u[v.type],R;if(M){let O=Ls[M];R=DE.clone(O.uniforms)}else R=v.uniforms;return R}function _(v,M){let R=h.get(M);if(R!==void 0)++R.usedTimes;else R=new zL(t,M,v,s),c.push(R),h.set(M,R);return R}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:m,acquireProgram:_,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:A}}function VL(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function WL(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function eT(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function nT(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function o(u,p,y,S,g,f){let m=t[e];if(m===void 0)m={id:u.id,object:u,geometry:p,material:y,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:f},t[e]=m;else m.id=u.id,m.object=u,m.geometry=p,m.material=y,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=g,m.group=f;return e++,m}function l(u,p,y,S,g,f,m){if(m.reversedDepth===!0)g=-g;let _=o(u,p,y,S,g,f);if(y.transmission>0)i.push(_);else if(y.transparent===!0)s.push(_);else n.push(_)}function c(u,p,y,S,g,f){let m=o(u,p,y,S,g,f);if(y.transmission>0)i.unshift(m);else if(y.transparent===!0)s.unshift(m);else n.unshift(m)}function h(u,p){if(n.length>1)n.sort(u||WL);if(i.length>1)i.sort(p||eT);if(s.length>1)s.sort(p||eT)}function d(){for(let u=e,p=t.length;u<p;u++){let y=t[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function XL(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new nT,t.set(i,[r]);else if(s>=a.length)r=new nT,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function qL(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new te};break;case"SpotLight":n={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":n={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function YL(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var ZL=0;function QL(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function KL(t){let e=new qL,n=YL(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,a=new De,r=new De;function o(c){let h=0,d=0,u=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let p=0,y=0,S=0,g=0,f=0,m=0,_=0,x=0,T=0,A=0,v=0,M=0,R=0,O=0;c.sort(QL);for(let G=0,W=c.length;G<W;G++){let N=c[G],{color:K,intensity:tt,distance:z}=N,ft=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===kr)ft=N.shadow.map.texture;else ft=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)h+=K.r*tt,d+=K.g*tt,u+=K.b*tt;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(N.sh.coefficients[Q],tt);O++}else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let nt=N.shadow,lt=n.get(N);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[y]=lt,i.sunShadowMap[y]=ft;let ct=nt.getViewportCount();for(let q=0;q<ct;q++)i.sunShadowMatrix[S+q]=nt.getMatrix(q),i.sunShadowCascade[S+q]=nt._cascadeData[q];S+=ct,y++}i.sun[p]=Q,p++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let nt=N.shadow,lt=n.get(N);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,i.directionalShadow[g]=lt,i.directionalShadowMap[g]=ft,i.directionalShadowMatrix[g]=N.shadow.matrix,T++}i.directional[g]=Q,g++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(K).multiplyScalar(tt),Q.distance=z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[m]=Q;let nt=N.shadow;if(N.map){if(i.spotLightMap[M]=N.map,M++,nt.updateMatrices(N),N.castShadow)R++}if(i.spotLightMatrix[m]=nt.matrix,N.castShadow){let lt=n.get(N);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,i.spotShadow[m]=lt,i.spotShadowMap[m]=ft,v++}m++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(K).multiplyScalar(tt),Q.halfWidth.set(N.width*0.5,0,0),Q.halfHeight.set(0,N.height*0.5,0),i.rectArea[_]=Q,_++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let nt=N.shadow,lt=n.get(N);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,lt.shadowCameraNear=nt.camera.near,lt.shadowCameraFar=nt.camera.far,i.pointShadow[f]=lt,i.pointShadowMap[f]=ft,i.pointShadowMatrix[f]=N.shadow.matrix,A++}i.point[f]=Q,f++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(tt),Q.groundColor.copy(N.groundColor).multiplyScalar(tt),i.hemi[x]=Q,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2;else i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;if(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==f||C.spotLength!==m||C.rectAreaLength!==_||C.hemiLength!==x||C.numSunShadows!==y||C.numDirectionalShadows!==T||C.numPointShadows!==A||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==O)i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=f,i.hemi.length=x,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=O,C.sunLength=p,C.directionalLength=g,C.pointLength=f,C.spotLength=m,C.rectAreaLength=_,C.hemiLength=x,C.numSunShadows=y,C.numDirectionalShadows=T,C.numPointShadows=A,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=O,i.version=ZL++}function l(c,h){let d=0,u=0,p=0,y=0,S=0,g=0,f=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(f),d++}else if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(x.isSpotLight){let T=i.spot[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),y++}else if(x.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),r.identity(),a.copy(x.matrixWorld),a.premultiply(f),r.extractRotation(a),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function iT(t){let e=new KL(t),n=[],i=[],s=[];function a(d){h.camera=d,n.length=0,i.length=0,s.length=0}function r(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function JL(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new iT(t),e.set(s,[o]);else if(a>=r.length)o=new iT(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var jL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$L=`uniform sampler2D shadow_pass;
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
}`,tU=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],eU=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],sT=new De,bu=new H,$v=new H;function nU(t,e,n){let i=new Br,s=new ue,a=new ue,r=new je,o=new Pv,l=new Fv,c={},h=n.maxTextureSize,d={[Sl]:Kn,[Kn]:Sl,[Zi]:Zi},u=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:jL,fragmentShader:$L}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let y=new _n;y.setAttribute("position",new En(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Ht(y,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let f=this.type;this.render=function(A,v,M){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===N1)zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ou;let R=t.getRenderTarget(),O=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),G=t.state;if(G.setBlending(zr),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let W=f!==this.type;if(W)v.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((K)=>K.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,K=A.length;N<K;N++){let tt=A[N],z=tt.shadow;if(z===void 0){zt("WebGLShadowMap:",tt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ft=z.getFrameExtents();if(s.multiply(ft),a.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)a.x=Math.floor(h/ft.x),s.x=a.x*ft.x,z.mapSize.x=a.x;if(s.y>h)a.y=Math.floor(h/ft.y),s.y=a.y*ft.y,z.mapSize.y=a.y}let Q=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Q,z.map===null||W===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===xl){if(tt.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ki(s.x,s.y,{format:kr,type:Cs,minFilter:Qi,magFilter:Qi,generateMipmaps:!1}),z.map.texture.name=tt.name+".shadowMap",z.map.depthTexture=new er(s.x,s.y,la),z.map.depthTexture.name=tt.name+".shadowMapDepth",z.map.depthTexture.format=El,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ka,z.map.depthTexture.magFilter=Ka}else{if(tt.isPointLight)z.map=new Fd(s.x),z.map.depthTexture=new Ad(s.x,ja);else z.map=new Ki(s.x,s.y),z.map.depthTexture=new er(s.x,s.y,ja);if(z.map.depthTexture.name=tt.name+".shadowMap",z.map.depthTexture.format=El,this.type===ou)z.map.depthTexture.compareFunction=Q?Sv:xv,z.map.depthTexture.minFilter=Qi,z.map.depthTexture.magFilter=Qi;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ka,z.map.depthTexture.magFilter=Ka}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let nt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(tt.isPointLight!==!0)z.updateMatrices(tt,M);let lt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ct=0;ct<nt;ct++){let q=z.getCamera(ct);if(tt.isPointLight){let{camera:at,matrix:gt}=z,It=tt.distance||at.far;if(It!==at.far)at.far=It,at.updateProjectionMatrix();bu.setFromMatrixPosition(tt.matrixWorld),at.position.copy(bu),$v.copy(at.position),$v.add(tU[ct]),at.up.copy(eU[ct]),at.lookAt($v),at.updateMatrixWorld(),gt.makeTranslation(-bu.x,-bu.y,-bu.z),sT.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),z._frustum.setFromProjectionMatrix(sT,at.coordinateSystem,at.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,ct),t.clear();else{if(ct===0)t.setRenderTarget(z.map),t.clear();let at=z.getViewport(ct);r.set(a.x*at.x,a.y*at.y,a.x*at.z,a.y*at.w),G.viewport(r)}i=z.getFrustum(ct),x(v,M,q,tt,lt,this.type)}if(z.isPointLightShadow!==!0&&this.type===xl)m(z,M);z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(R,O,C)};function m(A,v){let M=e.update(S);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Ki(s.x,s.y,{format:kr,type:Cs});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,M,u,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,M,p,S,null)}function _(A,v,M,R){let O=null,C=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)O=C;else if(O=M.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=O.uuid,W=v.uuid,N=c[G];if(N===void 0)N={},c[G]=N;let K=N[W];if(K===void 0)K=O.clone(),N[W]=K,v.addEventListener("dispose",T);O=K}if(O.visible=v.visible,O.wireframe=v.wireframe,R===xl)O.side=v.shadowSide!==null?v.shadowSide:v.side;else O.side=v.shadowSide!==null?v.shadowSide:d[v.side];if(O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?0.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,M.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let G=t.properties.get(O);G.light=M}return O}function x(A,v,M,R,O,C){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&C===xl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let N=e.update(A),K=A.material;if(Array.isArray(K)){let tt=N.groups;for(let z=0,ft=tt.length;z<ft;z++){let Q=tt[z],nt=K[Q.materialIndex];if(nt&&nt.visible){let lt=_(A,nt,R,C);A.onBeforeShadow(t,A,v,M,N,lt,Q),t.renderBufferDirect(M,null,N,lt,A,Q),A.onAfterShadow(t,A,v,M,N,lt,Q)}}}else if(K.visible){let tt=_(A,K,R,C);A.onBeforeShadow(t,A,v,M,N,tt,null),t.renderBufferDirect(M,null,N,tt,A,null),A.onAfterShadow(t,A,v,M,N,tt,null)}}}let W=A.children;for(let N=0,K=W.length;N<K;N++)x(W[N],v,M,R,O,C)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],O=A.target.uuid;if(O in R)R[O].dispose(),delete R[O]}}}function iU(t,e){function n(){let D=!1,J=new je,Z=null,ot=new je(0,0,0,0);return{setMask:function(ht){if(Z!==ht&&!D)t.colorMask(ht,ht,ht,ht),Z=ht},setLocked:function(ht){D=ht},setClear:function(ht,mt,Ot,Lt,_t){if(_t===!0)ht*=Lt,mt*=Lt,Ot*=Lt;if(J.set(ht,mt,Ot,Lt),ot.equals(J)===!1)t.clearColor(ht,mt,Ot,Lt),ot.copy(J)},reset:function(){D=!1,Z=null,ot.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,Z=null,ot=null,ht=null;return{setReversed:function(mt){if(J!==mt){let Ot=e.get("EXT_clip_control");if(mt)Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT);else Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);J=mt;let Lt=ht;ht=null,this.setClear(Lt)}},getReversed:function(){return J},setTest:function(mt){if(mt)Ct(t.DEPTH_TEST);else ie(t.DEPTH_TEST)},setMask:function(mt){if(Z!==mt&&!D)t.depthMask(mt),Z=mt},setFunc:function(mt){if(J)mt=AE[mt];if(ot!==mt){switch(mt){case J1:t.depthFunc(t.NEVER);break;case j1:t.depthFunc(t.ALWAYS);break;case $1:t.depthFunc(t.LESS);break;case Rg:t.depthFunc(t.LEQUAL);break;case tE:t.depthFunc(t.EQUAL);break;case eE:t.depthFunc(t.GEQUAL);break;case nE:t.depthFunc(t.GREATER);break;case iE:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ot=mt}},setLocked:function(mt){D=mt},setClear:function(mt){if(ht!==mt){if(ht=mt,J)mt=1-mt;t.clearDepth(mt)}},reset:function(){D=!1,Z=null,ot=null,ht=null,J=!1}}}function s(){let D=!1,J=null,Z=null,ot=null,ht=null,mt=null,Ot=null,Lt=null,_t=null;return{setTest:function(At){if(!D)if(At)Ct(t.STENCIL_TEST);else ie(t.STENCIL_TEST)},setMask:function(At){if(J!==At&&!D)t.stencilMask(At),J=At},setFunc:function(At,Qt,St){if(Z!==At||ot!==Qt||ht!==St)t.stencilFunc(At,Qt,St),Z=At,ot=Qt,ht=St},setOp:function(At,Qt,St){if(mt!==At||Ot!==Qt||Lt!==St)t.stencilOp(At,Qt,St),mt=At,Ot=Qt,Lt=St},setLocked:function(At){D=At},setClear:function(At){if(_t!==At)t.clearStencil(At),_t=At},reset:function(){D=!1,J=null,Z=null,ot=null,ht=null,mt=null,Ot=null,Lt=null,_t=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,y=[],S=null,g=!1,f=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new te(0,0,0),R=0,O=!1,C=null,G=null,W=null,N=null,K=null,tt=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ft=0,Q=t.getParameter(t.VERSION);if(Q.indexOf("WebGL")!==-1)ft=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=ft>=1;else if(Q.indexOf("OpenGL ES")!==-1)ft=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=ft>=2;let nt=null,lt={},ct=t.getParameter(t.SCISSOR_BOX),q=t.getParameter(t.VIEWPORT),at=new je().fromArray(ct),gt=new je().fromArray(q);function It(D,J,Z,ot){let ht=new Uint8Array(4),mt=t.createTexture();t.bindTexture(D,mt),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ot=0;Ot<Z;Ot++)if(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,ot,0,t.RGBA,t.UNSIGNED_BYTE,ht);else t.texImage2D(J+Ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ht);return mt}let Ft={};Ft[t.TEXTURE_2D]=It(t.TEXTURE_2D,t.TEXTURE_2D,1),Ft[t.TEXTURE_CUBE_MAP]=It(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[t.TEXTURE_2D_ARRAY]=It(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ft[t.TEXTURE_3D]=It(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ct(t.DEPTH_TEST),r.setFunc(Rg),qn(!1),Ye(Tg),Ct(t.CULL_FACE),ee(zr);function Ct(D){if(h[D]!==!0)t.enable(D),h[D]=!0}function ie(D){if(h[D]!==!1)t.disable(D),h[D]=!1}function Bt(D,J){if(u[D]!==J){if(t.bindFramebuffer(D,J),u[D]=J,D===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=J;if(D===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=J;return!0}return!1}function $t(D,J){let Z=y,ot=!1;if(D){if(Z=p.get(J),Z===void 0)Z=[],p.set(J,Z);let ht=D.textures;if(Z.length!==ht.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let mt=0,Ot=ht.length;mt<Ot;mt++)Z[mt]=t.COLOR_ATTACHMENT0+mt;Z.length=ht.length,ot=!0}}else if(Z[0]!==t.BACK)Z[0]=t.BACK,ot=!0;if(ot)t.drawBuffers(Z)}function Le(D){if(S!==D)return t.useProgram(D),S=D,!0;return!1}let re={[bl]:t.FUNC_ADD,[L1]:t.FUNC_SUBTRACT,[U1]:t.FUNC_REVERSE_SUBTRACT};re[O1]=t.MIN,re[I1]=t.MAX;let qe={[P1]:t.ZERO,[F1]:t.ONE,[B1]:t.SRC_COLOR,[H1]:t.SRC_ALPHA,[q1]:t.SRC_ALPHA_SATURATE,[W1]:t.DST_COLOR,[k1]:t.DST_ALPHA,[z1]:t.ONE_MINUS_SRC_COLOR,[G1]:t.ONE_MINUS_SRC_ALPHA,[X1]:t.ONE_MINUS_DST_COLOR,[V1]:t.ONE_MINUS_DST_ALPHA,[Y1]:t.CONSTANT_COLOR,[Z1]:t.ONE_MINUS_CONSTANT_COLOR,[Q1]:t.CONSTANT_ALPHA,[K1]:t.ONE_MINUS_CONSTANT_ALPHA};function ee(D,J,Z,ot,ht,mt,Ot,Lt,_t,At){if(D===zr){if(g===!0)ie(t.BLEND),g=!1;return}if(g===!1)Ct(t.BLEND),g=!0;if(D!==D1){if(D!==f||At!==O){if(m!==bl||T!==bl)t.blendEquation(t.FUNC_ADD),m=bl,T=bl;if(At)switch(D){case lu:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hr:t.blendFunc(t.ONE,t.ONE);break;case wg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ag:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Zt("WebGLState: Invalid blending: ",D);break}else switch(D){case lu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case wg:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ag:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",D);break}_=null,x=null,A=null,v=null,M.set(0,0,0),R=0,f=D,O=At}return}if(ht=ht||J,mt=mt||Z,Ot=Ot||ot,J!==m||ht!==T)t.blendEquationSeparate(re[J],re[ht]),m=J,T=ht;if(Z!==_||ot!==x||mt!==A||Ot!==v)t.blendFuncSeparate(qe[Z],qe[ot],qe[mt],qe[Ot]),_=Z,x=ot,A=mt,v=Ot;if(Lt.equals(M)===!1||_t!==R)t.blendColor(Lt.r,Lt.g,Lt.b,_t),M.copy(Lt),R=_t;f=D,O=!1}function On(D,J){D.side===Zi?ie(t.CULL_FACE):Ct(t.CULL_FACE);let Z=D.side===Kn;if(J)Z=!Z;qn(Z),D.blending===lu&&D.transparent===!1?ee(zr):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let ot=D.stencilWrite;if(o.setTest(ot),ot)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);An(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ct(t.SAMPLE_ALPHA_TO_COVERAGE):ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function qn(D){if(C!==D){if(D)t.frontFace(t.CW);else t.frontFace(t.CCW);C=D}}function Ye(D){if(D!==R1){if(Ct(t.CULL_FACE),D!==G)if(D===Tg)t.cullFace(t.BACK);else if(D===C1)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ie(t.CULL_FACE);G=D}function an(D){if(D!==W){if(z)t.lineWidth(D);W=D}}function An(D,J,Z){if(D){if(Ct(t.POLYGON_OFFSET_FILL),N!==J||K!==Z){if(N=J,K=Z,r.getReversed())J=-J,Z=-Z;t.polygonOffset(J,Z)}}else ie(t.POLYGON_OFFSET_FILL)}function In(D){if(D)Ct(t.SCISSOR_TEST);else ie(t.SCISSOR_TEST)}function ai(D){if(D===void 0)D=t.TEXTURE0+tt-1;if(nt!==D)t.activeTexture(D),nt=D}function U(D,J,Z){if(Z===void 0)if(nt===null)Z=t.TEXTURE0+tt-1;else Z=nt;let ot=lt[Z];if(ot===void 0)ot={type:void 0,texture:void 0},lt[Z]=ot;if(ot.type!==D||ot.texture!==J){if(nt!==Z)t.activeTexture(Z),nt=Z;t.bindTexture(D,J||Ft[D]),ot.type=D,ot.texture=J}}function Pn(){let D=lt[nt];if(D!==void 0&&D.type!==void 0)t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function oe(){try{t.compressedTexImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function rn(){try{t.compressedTexImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function bt(){try{t.texSubImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Me(){try{t.texSubImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Pt(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Vt(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Rn(){try{t.texStorage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function w(){try{t.texStorage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function b(){try{t.texImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function P(){try{t.texImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function rt(D){if(d[D]!==void 0)return d[D];else return t.getParameter(D)}function et(D,J){if(d[D]!==J)t.pixelStorei(D,J),d[D]=J}function ut(D){if(at.equals(D)===!1)t.scissor(D.x,D.y,D.z,D.w),at.copy(D)}function dt(D){if(gt.equals(D)===!1)t.viewport(D.x,D.y,D.z,D.w),gt.copy(D)}function V(D,J){let Z=c.get(J);if(Z===void 0)Z=new WeakMap,c.set(J,Z);let ot=Z.get(D);if(ot===void 0)ot=t.getUniformBlockIndex(J,D.name),t.uniformBlockBinding(J,ot,ot),Z.set(D,ot)}function j(D,J,Z){let ht=c.get(J).get(D);if(l[ht]!==Z)t.bindBufferBase(t.UNIFORM_BUFFER,ht,Z),l[ht]=Z}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,lt={},u={},l={},p=new WeakMap,y=[],S=null,g=!1,f=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new te(0,0,0),R=0,O=!1,C=null,G=null,W=null,N=null,K=null,at.set(0,0,t.canvas.width,t.canvas.height),gt.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Ct,disable:ie,bindFramebuffer:Bt,drawBuffers:$t,useProgram:Le,setBlending:ee,setMaterial:On,setFlipSided:qn,setCullFace:Ye,setLineWidth:an,setPolygonOffset:An,setScissorTest:In,activeTexture:ai,bindTexture:U,unbindTexture:Pn,compressedTexImage2D:oe,compressedTexImage3D:rn,texImage2D:b,texImage3D:P,pixelStorei:et,getParameter:rt,updateUBOMapping:V,uniformBlockBinding:j,texStorage2D:Rn,texStorage3D:w,texSubImage2D:bt,texSubImage3D:Me,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Vt,scissor:ut,viewport:dt,reset:pt}}function sU(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,d=new Set,u,p=new WeakMap,y=new Set,S=new FinalizationRegistry((w)=>y.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function f(w,b){return g?new OffscreenCanvas(w,b):ru("canvas")}function m(w,b,P){let rt=1,et=Rn(w);if(et.width>P||et.height>P)rt=P/Math.max(et.width,et.height);if(rt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ut=Math.floor(rt*et.width),dt=Math.floor(rt*et.height);if(u===void 0)u=f(ut,dt);let V=b?f(ut,dt):u;return V.width=ut,V.height=dt,V.getContext("2d").drawImage(w,0,0,ut,dt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+dt+")."),V}else{if("data"in w)zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+").");return w}return w}function _(w){return w.generateMipmaps}function x(w){t.generateMipmap(w)}function T(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(w,b,P,rt,et,ut=!1){if(w!==null){if(t[w]!==void 0)return t[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let dt;if(rt){if(dt=e.get("EXT_texture_norm16"),!dt)zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let V=b;if(b===t.RED){if(P===t.FLOAT)V=t.R32F;if(P===t.HALF_FLOAT)V=t.R16F;if(P===t.UNSIGNED_BYTE)V=t.R8;if(P===t.UNSIGNED_SHORT&&dt)V=dt.R16_EXT;if(P===t.SHORT&&dt)V=dt.R16_SNORM_EXT}if(b===t.RED_INTEGER){if(P===t.UNSIGNED_BYTE)V=t.R8UI;if(P===t.UNSIGNED_SHORT)V=t.R16UI;if(P===t.UNSIGNED_INT)V=t.R32UI;if(P===t.BYTE)V=t.R8I;if(P===t.SHORT)V=t.R16I;if(P===t.INT)V=t.R32I}if(b===t.RG){if(P===t.FLOAT)V=t.RG32F;if(P===t.HALF_FLOAT)V=t.RG16F;if(P===t.UNSIGNED_BYTE)V=t.RG8;if(P===t.UNSIGNED_SHORT&&dt)V=dt.RG16_EXT;if(P===t.SHORT&&dt)V=dt.RG16_SNORM_EXT}if(b===t.RG_INTEGER){if(P===t.UNSIGNED_BYTE)V=t.RG8UI;if(P===t.UNSIGNED_SHORT)V=t.RG16UI;if(P===t.UNSIGNED_INT)V=t.RG32UI;if(P===t.BYTE)V=t.RG8I;if(P===t.SHORT)V=t.RG16I;if(P===t.INT)V=t.RG32I}if(b===t.RGB_INTEGER){if(P===t.UNSIGNED_BYTE)V=t.RGB8UI;if(P===t.UNSIGNED_SHORT)V=t.RGB16UI;if(P===t.UNSIGNED_INT)V=t.RGB32UI;if(P===t.BYTE)V=t.RGB8I;if(P===t.SHORT)V=t.RGB16I;if(P===t.INT)V=t.RGB32I}if(b===t.RGBA_INTEGER){if(P===t.UNSIGNED_BYTE)V=t.RGBA8UI;if(P===t.UNSIGNED_SHORT)V=t.RGBA16UI;if(P===t.UNSIGNED_INT)V=t.RGBA32UI;if(P===t.BYTE)V=t.RGBA8I;if(P===t.SHORT)V=t.RGBA16I;if(P===t.INT)V=t.RGBA32I}if(b===t.RGB){if(P===t.UNSIGNED_SHORT&&dt)V=dt.RGB16_EXT;if(P===t.SHORT&&dt)V=dt.RGB16_SNORM_EXT;if(P===t.UNSIGNED_INT_5_9_9_9_REV)V=t.RGB9_E5;if(P===t.UNSIGNED_INT_10F_11F_11F_REV)V=t.R11F_G11F_B10F}if(b===t.RGBA){let j=ut?_v:de.getTransfer(et);if(P===t.FLOAT)V=t.RGBA32F;if(P===t.HALF_FLOAT)V=t.RGBA16F;if(P===t.UNSIGNED_BYTE)V=j===Be?t.SRGB8_ALPHA8:t.RGBA8;if(P===t.UNSIGNED_SHORT&&dt)V=dt.RGBA16_EXT;if(P===t.SHORT&&dt)V=dt.RGBA16_SNORM_EXT;if(P===t.UNSIGNED_SHORT_4_4_4_4)V=t.RGBA4;if(P===t.UNSIGNED_SHORT_5_5_5_1)V=t.RGB5_A1}if(V===t.R16F||V===t.R32F||V===t.RG16F||V===t.RG32F||V===t.RGBA16F||V===t.RGBA32F)e.get("EXT_color_buffer_float");return V}function v(w,b){let P;if(w){if(b===null||b===ja||b===Gr)P=t.DEPTH24_STENCIL8;else if(b===la)P=t.DEPTH32F_STENCIL8;else if(b===fu)P=t.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===ja||b===Gr)P=t.DEPTH_COMPONENT24;else if(b===la)P=t.DEPTH_COMPONENT32F;else if(b===fu)P=t.DEPTH_COMPONENT16;return P}function M(w,b){if(_(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ka&&w.minFilter!==Qi)return Math.log2(Math.max(b.width,b.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return b.mipmaps.length;else return 1}function R(w){let b=new WeakRef(w);i.get(w).__ref=b,y.add(b),S.register(w,b,b)}function O(w){let b=i.get(w).__ref;if(b===void 0)return;y.delete(b),S.unregister(b)}function C(w){W(w.target)}function G(w){N(w.target)}function W(w){if(w.removeEventListener("dispose",C),O(w),tt(w),w.isVideoTexture)h.delete(w);if(w.isHTMLTexture)d.delete(w)}function N(w){w.removeEventListener("dispose",G),O(w),ft(w)}function K(){for(let w of y){let b=w.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)N(b);else W(b)}y.clear(),d.clear()}function tt(w){let b=i.get(w);if(b.__webglInit===void 0)return;let P=w.source,rt=p.get(P);if(rt){let et=rt[b.__cacheKey];if(et.usedTimes--,et.usedTimes===0)z(w);if(Object.keys(rt).length===0)p.delete(P)}i.remove(w)}function z(w){let b=i.get(w);t.deleteTexture(b.__webglTexture);let P=w.source,rt=p.get(P);delete rt[b.__cacheKey],r.memory.textures--}function ft(w){let b=i.get(w);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let P=w.depthTexture;if(P&&P.renderTarget===w)W(P);if(w.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ut=0;ut<b.__webglFramebuffer[et].length;ut++)t.deleteFramebuffer(b.__webglFramebuffer[et][ut]);else t.deleteFramebuffer(b.__webglFramebuffer[et]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)t.deleteFramebuffer(b.__webglFramebuffer[et]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let et=0;et<b.__webglColorRenderbuffer.length;et++)if(b.__webglColorRenderbuffer[et])t.deleteRenderbuffer(b.__webglColorRenderbuffer[et])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let rt=w.textures;for(let et=0,ut=rt.length;et<ut;et++){let dt=i.get(rt[et]);if(dt.__webglTexture)t.deleteTexture(dt.__webglTexture),r.memory.textures--;i.remove(rt[et])}i.remove(w)}let Q=0;function nt(){Q=0}function lt(){return Q}function ct(w){Q=w}function q(){let w=Q;if(w>=s.maxTextures)zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return Q+=1,w}function at(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function gt(w,b){let P=i.get(w);if(w.isVideoTexture)Pt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&P.__version!==w.version){let rt=w.image;if(rt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{On(P,w,b);return}}else if(w.isExternalTexture)P.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,P.__webglTexture,t.TEXTURE0+b)}function It(w,b){let P=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){On(P,w,b);return}else if(w.isExternalTexture)P.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,P.__webglTexture,t.TEXTURE0+b)}function Ft(w,b){let P=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){On(P,w,b);return}n.bindTexture(t.TEXTURE_3D,P.__webglTexture,t.TEXTURE0+b)}function Ct(w,b){let P=i.get(w);if(w.version>0&&P.__version!==w.version){qn(P,w,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+b)}let ie={[oE]:t.REPEAT,[cd]:t.CLAMP_TO_EDGE,[lE]:t.MIRRORED_REPEAT},Bt={[Ka]:t.NEAREST,[cE]:t.NEAREST_MIPMAP_NEAREST,[hu]:t.NEAREST_MIPMAP_LINEAR,[Qi]:t.LINEAR,[ud]:t.LINEAR_MIPMAP_NEAREST,[Ja]:t.LINEAR_MIPMAP_LINEAR},$t={[_E]:t.NEVER,[bv]:t.ALWAYS,[xE]:t.LESS,[xv]:t.LEQUAL,[SE]:t.EQUAL,[Sv]:t.GEQUAL,[bE]:t.GREATER,[ME]:t.NOTEQUAL};function Le(w,b){if(b.type===la&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Qi||b.magFilter===ud||b.magFilter===hu||b.magFilter===Ja||b.minFilter===Qi||b.minFilter===ud||b.minFilter===hu||b.minFilter===Ja))zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(w,t.TEXTURE_WRAP_S,ie[b.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,ie[b.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,ie[b.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,Bt[b.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,Bt[b.minFilter]),b.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,$t[b.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ka)return;if(b.minFilter!==hu&&b.minFilter!==Ja)return;if(b.type===la&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function re(w,b){let P=!1;if(w.__webglInit===void 0)w.__webglInit=!0,b.addEventListener("dispose",C),R(b);let rt=b.source,et=p.get(rt);if(et===void 0)et={},p.set(rt,et);let ut=at(b);if(ut!==w.__cacheKey){if(et[ut]===void 0)et[ut]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,P=!0;et[ut].usedTimes++;let dt=et[w.__cacheKey];if(dt!==void 0){if(et[w.__cacheKey].usedTimes--,dt.usedTimes===0)z(b)}w.__cacheKey=ut,w.__webglTexture=et[ut].texture}return P}function qe(w,b,P){return Math.floor(Math.floor(w/P)/b)}function ee(w,b,P,rt){let ut=w.updateRanges;if(ut.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,P,rt,b.data);else{ut.sort((D,J)=>D.start-J.start);let dt=0;for(let D=1;D<ut.length;D++){let J=ut[dt],Z=ut[D],ot=J.start+J.count,ht=qe(Z.start,b.width,4),mt=qe(J.start,b.width,4);if(Z.start<=ot+1&&ht===mt&&qe(Z.start+Z.count-1,b.width,4)===ht)J.count=Math.max(J.count,Z.start+Z.count-J.start);else++dt,ut[dt]=Z}ut.length=dt+1;let V=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),pt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let D=0,J=ut.length;D<J;D++){let Z=ut[D],ot=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),mt=ot%b.width,Ot=Math.floor(ot/b.width),Lt=ht,_t=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ot),n.texSubImage2D(t.TEXTURE_2D,0,mt,Ot,Lt,1,P,rt,b.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,V),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,pt)}}function On(w,b,P){let rt=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)rt=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)rt=t.TEXTURE_3D;let et=re(w,b),ut=b.source;n.bindTexture(rt,w.__webglTexture,t.TEXTURE0+P);let dt=i.get(ut);if(ut.version!==dt.__version||et===!0){if(n.activeTexture(t.TEXTURE0+P),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let _t=de.getPrimaries(de.workingColorSpace),At=b.colorSpace===Vr?null:de.getPrimaries(b.colorSpace),Qt=b.colorSpace===Vr||_t===At?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let j=m(b.image,!1,s.maxTextureSize);j=Vt(b,j);let pt=a.convert(b.format,b.colorSpace),D=a.convert(b.type),J=A(b.internalFormat,pt,D,b.normalized,b.colorSpace,b.isVideoTexture);Le(rt,b);let Z,ot=b.mipmaps,ht=b.isVideoTexture!==!0,mt=dt.__version===void 0||et===!0,Ot=ut.dataReady,Lt=M(b,j);if(b.isDepthTexture){if(J=v(b.format===$a,b.type),mt)if(ht)n.texStorage2D(t.TEXTURE_2D,1,J,j.width,j.height);else n.texImage2D(t.TEXTURE_2D,0,J,j.width,j.height,0,pt,D,null)}else if(b.isDataTexture)if(ot.length>0){if(ht&&mt)n.texStorage2D(t.TEXTURE_2D,Lt,J,ot[0].width,ot[0].height);for(let _t=0,At=ot.length;_t<At;_t++)if(Z=ot[_t],ht){if(Ot)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,Z.width,Z.height,pt,D,Z.data)}else n.texImage2D(t.TEXTURE_2D,_t,J,Z.width,Z.height,0,pt,D,Z.data);b.generateMipmaps=!1}else if(ht){if(mt)n.texStorage2D(t.TEXTURE_2D,Lt,J,j.width,j.height);if(Ot)ee(b,j,pt,D)}else n.texImage2D(t.TEXTURE_2D,0,J,j.width,j.height,0,pt,D,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(ht&&mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,J,ot[0].width,ot[0].height,j.depth);for(let _t=0,At=ot.length;_t<At;_t++)if(Z=ot[_t],b.format!==ca)if(pt!==null)if(ht){if(Ot)if(b.layerUpdates.size>0){let Qt=Jv(Z.width,Z.height,b.format,b.type);for(let St of b.layerUpdates){let me=Z.data.subarray(St*Qt/Z.data.BYTES_PER_ELEMENT,(St+1)*Qt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,St,Z.width,Z.height,1,pt,me)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,Z.width,Z.height,j.depth,pt,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_t,J,Z.width,Z.height,j.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Ot)n.texSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,Z.width,Z.height,j.depth,pt,D,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,_t,J,Z.width,Z.height,j.depth,0,pt,D,Z.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(ht&&mt)n.texStorage2D(t.TEXTURE_2D,Lt,J,ot[0].width,ot[0].height);for(let _t=0,At=ot.length;_t<At;_t++)if(Z=ot[_t],b.format!==ca)if(pt!==null)if(ht){if(Ot)n.compressedTexSubImage2D(t.TEXTURE_2D,_t,0,0,Z.width,Z.height,pt,Z.data)}else n.compressedTexImage2D(t.TEXTURE_2D,_t,J,Z.width,Z.height,0,Z.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Ot)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,Z.width,Z.height,pt,D,Z.data)}else n.texImage2D(t.TEXTURE_2D,_t,J,Z.width,Z.height,0,pt,D,Z.data)}else if(b.isDataArrayTexture)if(ht){if(mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,J,j.width,j.height,j.depth);if(Ot)if(b.layerUpdates.size>0){let _t=Jv(j.width,j.height,b.format,b.type);for(let At of b.layerUpdates){let Qt=j.data.subarray(At*_t/j.data.BYTES_PER_ELEMENT,(At+1)*_t/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,At,j.width,j.height,1,pt,D,Qt)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,D,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,J,j.width,j.height,j.depth,0,pt,D,j.data);else if(b.isData3DTexture)if(ht){if(mt)n.texStorage3D(t.TEXTURE_3D,Lt,J,j.width,j.height,j.depth);if(Ot)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,D,j.data)}else n.texImage3D(t.TEXTURE_3D,0,J,j.width,j.height,j.depth,0,pt,D,j.data);else if(b.isFramebufferTexture){if(mt)if(ht)n.texStorage2D(t.TEXTURE_2D,Lt,J,j.width,j.height);else{let _t=j.width,At=j.height;for(let Qt=0;Qt<Lt;Qt++)n.texImage2D(t.TEXTURE_2D,Qt,J,_t,At,0,pt,D,null),_t>>=1,At>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){let _t=t.canvas;if(!_t.hasAttribute("layoutsubtree"))_t.setAttribute("layoutsubtree","true");if(j.parentNode!==_t){_t.appendChild(j),d.add(b),_t.onpaint=(At)=>{let Qt=At.changedElements;for(let St of d)if(Qt.includes(St.image))St.needsUpdate=!0},_t.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,j);else{let{RGBA:Qt,RGBA:St,UNSIGNED_BYTE:me}=t;t.texElementImage2D(t.TEXTURE_2D,0,Qt,St,me,j)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&mt){let _t=Rn(ot[0]);n.texStorage2D(t.TEXTURE_2D,Lt,J,_t.width,_t.height)}for(let _t=0,At=ot.length;_t<At;_t++)if(Z=ot[_t],ht){if(Ot)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,pt,D,Z)}else n.texImage2D(t.TEXTURE_2D,_t,J,pt,D,Z);b.generateMipmaps=!1}else if(ht){if(mt){let _t=Rn(j);n.texStorage2D(t.TEXTURE_2D,Lt,J,_t.width,_t.height)}if(Ot)n.texSubImage2D(t.TEXTURE_2D,0,0,0,pt,D,j)}else n.texImage2D(t.TEXTURE_2D,0,J,pt,D,j);if(_(b)&&b.mipmapsAutoUpdate===!0)x(rt);if(dt.__version=ut.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function qn(w,b,P){if(b.image.length!==6)return;let rt=re(w,b),et=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+P);let ut=i.get(et);if(et.version!==ut.__version||rt===!0){n.activeTexture(t.TEXTURE0+P);let dt=de.getPrimaries(de.workingColorSpace),V=b.colorSpace===Vr?null:de.getPrimaries(b.colorSpace),j=b.colorSpace===Vr||dt===V?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,J=[];for(let St=0;St<6;St++){if(!pt&&!D)J[St]=m(b.image[St],!0,s.maxCubemapSize);else J[St]=D?b.image[St].image:b.image[St];J[St]=Vt(b,J[St])}let Z=J[0],ot=a.convert(b.format,b.colorSpace),ht=a.convert(b.type),mt=A(b.internalFormat,ot,ht,b.normalized,b.colorSpace),Ot=b.isVideoTexture!==!0,Lt=ut.__version===void 0||rt===!0,_t=et.dataReady,At=M(b,Z);Le(t.TEXTURE_CUBE_MAP,b);let Qt;if(b.isDepthTexture){if(mt=v(b.format===$a,b.type),Lt)if(Ot)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let St=0;St<6;St++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,Z.width,Z.height,0,ot,ht,null)}else if(pt){if(Ot&&Lt)n.texStorage2D(t.TEXTURE_CUBE_MAP,At,mt,Z.width,Z.height);for(let St=0;St<6;St++){Qt=J[St].mipmaps;for(let me=0;me<Qt.length;me++){let Ze=Qt[me];if(b.format!==ca)if(ot!==null)if(Ot){if(_t)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me,0,0,Ze.width,Ze.height,ot,Ze.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me,mt,Ze.width,Ze.height,0,Ze.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ot){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me,0,0,Ze.width,Ze.height,ot,ht,Ze.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me,mt,Ze.width,Ze.height,0,ot,ht,Ze.data)}}}else{if(Qt=b.mipmaps,Ot&&Lt){if(Qt.length>0)At++;let St=Rn(J[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,At,mt,St.width,St.height)}for(let St=0;St<6;St++)if(D){if(Ot){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,J[St].width,J[St].height,ot,ht,J[St].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,J[St].width,J[St].height,0,ot,ht,J[St].data);for(let me=0;me<Qt.length;me++){let $n=Qt[me].image[St].image;if(Ot){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me+1,0,0,$n.width,$n.height,ot,ht,$n.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me+1,mt,$n.width,$n.height,0,ot,ht,$n.data)}}else{if(Ot){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ot,ht,J[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,ot,ht,J[St]);for(let me=0;me<Qt.length;me++){let Ze=Qt[me];if(Ot){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me+1,0,0,ot,ht,Ze.image[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,me+1,mt,ot,ht,Ze.image[St])}}}if(_(b)&&b.mipmapsAutoUpdate===!0)x(t.TEXTURE_CUBE_MAP);if(ut.__version=et.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function Ye(w,b,P,rt,et,ut){let dt=a.convert(P.format,P.colorSpace),V=a.convert(P.type),j=A(P.internalFormat,dt,V,P.normalized,P.colorSpace),pt=i.get(b),D=i.get(P);if(D.__renderTarget=b,!pt.__hasExternalTextures){let J=Math.max(1,b.width>>ut),Z=Math.max(1,b.height>>ut);if(et===t.TEXTURE_3D||et===t.TEXTURE_2D_ARRAY)n.texImage3D(et,ut,j,J,Z,b.depth,0,dt,V,null);else n.texImage2D(et,ut,j,J,Z,0,dt,V,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,w),Me(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,rt,et,D.__webglTexture,0,bt(b));else if(et===t.TEXTURE_2D||et>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,rt,et,D.__webglTexture,ut);n.bindFramebuffer(t.FRAMEBUFFER,null)}function an(w,b,P){if(t.bindRenderbuffer(t.RENDERBUFFER,w),b.depthBuffer){let rt=b.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ut=v(b.stencilBuffer,et),dt=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Me(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,bt(b),ut,b.width,b.height);else if(P)t.renderbufferStorageMultisample(t.RENDERBUFFER,bt(b),ut,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ut,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,dt,t.RENDERBUFFER,w)}else{let rt=b.textures;for(let et=0;et<rt.length;et++){let ut=rt[et],dt=a.convert(ut.format,ut.colorSpace),V=a.convert(ut.type),j=A(ut.internalFormat,dt,V,ut.normalized,ut.colorSpace);if(Me(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,bt(b),j,b.width,b.height);else if(P)t.renderbufferStorageMultisample(t.RENDERBUFFER,bt(b),j,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,j,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function An(w,b,P){let rt=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let ut=rt?b.depthTexture.image[0]:b.depthTexture.image;if(!et.__webglTexture||ut.width!==b.width||ut.height!==b.height)ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0;if(rt)Ct(b.depthTexture,0);else gt(b.depthTexture,0);let dt=et.__webglTexture,V=bt(b),j=rt?t.TEXTURE_CUBE_MAP_POSITIVE_X+P:t.TEXTURE_2D,pt=b.depthTexture.format===$a?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===El)if(Me(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,j,dt,0,V);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,j,dt,0);else if(b.depthTexture.format===$a)if(Me(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,j,dt,0,V);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,j,dt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(w){let b=i.get(w),P=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let rt=w.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(rt){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=rt}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(P)for(let rt=0;rt<6;rt++)An(b.__webglFramebuffer[rt],w,rt);else if(w.texture.mipmaps.length>0)An(b.__webglFramebuffer[0],w,0);else An(b.__webglFramebuffer,w,0);else if(P){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=t.createRenderbuffer(),an(b.__webglDepthbuffer[rt],w,!1);else{let et=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[rt];t.bindRenderbuffer(t.RENDERBUFFER,ut),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,ut)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),an(b.__webglDepthbuffer,w,!1);else{let et=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ut),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,ut)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ai(w,b,P){let rt=i.get(w);if(b!==void 0)Ye(rt.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(P!==void 0)In(w)}function U(w){let b=w.texture,P=i.get(w),rt=i.get(b);w.addEventListener("dispose",G),R(w);let et=w.textures,ut=w.isWebGLCubeRenderTarget===!0,dt=et.length>1;if(!dt){if(rt.__webglTexture===void 0)rt.__webglTexture=t.createTexture();rt.__version=b.version,r.memory.textures++}if(ut){P.__webglFramebuffer=[];for(let V=0;V<6;V++)if(b.mipmaps.length>0){P.__webglFramebuffer[V]=[];for(let j=0;j<b.mipmaps.length;j++)P.__webglFramebuffer[V][j]=t.createFramebuffer()}else P.__webglFramebuffer[V]=t.createFramebuffer()}else{if(b.mipmaps.length>0){P.__webglFramebuffer=[];for(let V=0;V<b.mipmaps.length;V++)P.__webglFramebuffer[V]=t.createFramebuffer()}else P.__webglFramebuffer=t.createFramebuffer();if(dt)for(let V=0,j=et.length;V<j;V++){let pt=i.get(et[V]);if(pt.__webglTexture===void 0)pt.__webglTexture=t.createTexture(),r.memory.textures++}if(w.samples>0&&Me(w)===!1){P.__webglMultisampledFramebuffer=t.createFramebuffer(),P.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let V=0;V<et.length;V++){let j=et[V];P.__webglColorRenderbuffer[V]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,P.__webglColorRenderbuffer[V]);let pt=a.convert(j.format,j.colorSpace),D=a.convert(j.type),J=A(j.internalFormat,pt,D,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),Z=bt(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,J,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+V,t.RENDERBUFFER,P.__webglColorRenderbuffer[V])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)P.__webglDepthRenderbuffer=t.createRenderbuffer(),an(P.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ut){n.bindTexture(t.TEXTURE_CUBE_MAP,rt.__webglTexture),Le(t.TEXTURE_CUBE_MAP,b);for(let V=0;V<6;V++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Ye(P.__webglFramebuffer[V][j],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+V,j);else Ye(P.__webglFramebuffer[V],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);if(_(b))x(t.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(dt){for(let V=0,j=et.length;V<j;V++){let pt=et[V],D=i.get(pt),J=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)J=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(J,D.__webglTexture),Le(J,pt),Ye(P.__webglFramebuffer,w,pt,t.COLOR_ATTACHMENT0+V,J,0),_(pt))x(J)}n.unbindTexture()}else{let V=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)V=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(V,rt.__webglTexture),Le(V,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Ye(P.__webglFramebuffer[j],w,b,t.COLOR_ATTACHMENT0,V,j);else Ye(P.__webglFramebuffer,w,b,t.COLOR_ATTACHMENT0,V,0);if(_(b))x(V);else if(b.mipmaps.length>0)t.texParameteri(V,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)In(w)}function Pn(w){let b=w.textures;for(let P=0,rt=b.length;P<rt;P++){let et=b[P];if(_(et)&&et.mipmapsAutoUpdate===!0){let ut=T(w),dt=i.get(et).__webglTexture;n.bindTexture(ut,dt),x(ut),n.unbindTexture()}}}let oe=[];function rn(w){if(w.samples>0){if(Me(w)===!1){let{textures:b,width:P,height:rt}=w,et=t.COLOR_BUFFER_BIT,ut=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,dt=i.get(w),V=b.length>1;if(V)for(let pt=0;pt<b.length;pt++)n.bindFramebuffer(t.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,dt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(w.resolveDepthBuffer){if(w.depthBuffer)et|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)et|=t.STENCIL_BUFFER_BIT}if(V){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let D=i.get(b[pt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}if(t.blitFramebuffer(0,0,P,rt,0,0,P,rt,et,t.NEAREST),l===!0){if(oe.length=0,oe.push(t.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)oe.push(ut);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,oe)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),V)for(let pt=0;pt<b.length;pt++){n.bindFramebuffer(t.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let D=i.get(b[pt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,dt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function bt(w){return Math.min(s.maxSamples,w.samples)}function Me(w){let b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(w){let b=r.render.frame;if(h.get(w)!==b)h.set(w,b),w.update()}function Vt(w,b){let{colorSpace:P,format:rt,type:et}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return b;if(P!==yv&&P!==Vr)if(de.getTransfer(P)===Be){if(rt!==ca||et!==hs)zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Zt("WebGLTextures: Unsupported texture color space:",P);return b}function Rn(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=q,this.resetTextureUnits=nt,this.getTextureUnits=lt,this.setTextureUnits=ct,this.setTexture2D=gt,this.setTexture2DArray=It,this.setTexture3D=Ft,this.setTextureCube=Ct,this.rebindTextures=ai,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Pn,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=Me,this.dispose=K}function aU(t,e){function n(i,s=Vr){let a,r=de.getTransfer(s);if(i===hs)return t.UNSIGNED_BYTE;if(i===Pg)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Fg)return t.UNSIGNED_SHORT_5_5_5_1;if(i===fE)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===dE)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===uE)return t.BYTE;if(i===hE)return t.SHORT;if(i===fu)return t.UNSIGNED_SHORT;if(i===Ig)return t.INT;if(i===ja)return t.UNSIGNED_INT;if(i===la)return t.FLOAT;if(i===Cs)return t.HALF_FLOAT;if(i===pE)return t.ALPHA;if(i===mE)return t.RGB;if(i===ca)return t.RGBA;if(i===El)return t.DEPTH_COMPONENT;if(i===$a)return t.DEPTH_STENCIL;if(i===gE)return t.RED;if(i===Bg)return t.RED_INTEGER;if(i===kr)return t.RG;if(i===zg)return t.RG_INTEGER;if(i===Hg)return t.RGBA_INTEGER;if(i===hd||i===fd||i===dd||i===pd)if(r===Be)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===hd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===hd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fd)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gg||i===kg||i===Vg||i===Wg)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Gg)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kg)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vg)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wg)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xg||i===qg||i===Yg||i===Zg||i===Qg||i===md||i===Kg)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Xg||i===qg)return r===Be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Yg)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zg)return a.COMPRESSED_R11_EAC;if(i===Qg)return a.COMPRESSED_SIGNED_R11_EAC;if(i===md)return a.COMPRESSED_RG11_EAC;if(i===Kg)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jg||i===jg||i===$g||i===tv||i===ev||i===nv||i===iv||i===sv||i===av||i===rv||i===ov||i===lv||i===cv||i===uv)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Jg)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jg)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$g)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ev)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===av)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ov)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uv)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hv||i===fv||i===dv)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===hv)return r===Be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dv)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pv||i===mv||i===gd||i===gv)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===pv)return a.COMPRESSED_RED_RGTC1_EXT;if(i===mv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gv)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Gr)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var rU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oU=`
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

}`;class xT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rd(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new ds({vertexShader:rU,fragmentShader:oU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new qr(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ST extends ua{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,y=typeof XRWebGLBinding<"u",S=new xT,g={},f=e.getContextAttributes(),m=null,_=null,x=[],T=[],A=new ue,v=null,M=null,R=new si;R.viewport=new je;let O=new si;O.viewport=new je;let C=[R,O],G=new Zv,W=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=x[q];if(at===void 0)at=new pu,x[q]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=x[q];if(at===void 0)at=new pu,x[q]=at;return at.getGripSpace()},this.getHand=function(q){let at=x[q];if(at===void 0)at=new pu,x[q]=at;return at.getHandSpace()};function K(q){let at=T.indexOf(q.inputSource);if(at===-1)return;let gt=x[at];if(gt!==void 0)gt.update(q.inputSource,q.frame,l||a),gt.dispatchEvent({type:q.type,data:q.inputSource})}function tt(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",tt),i.removeEventListener("inputsourceschange",z);for(let q=0;q<x.length;q++){let at=T[q];if(at===null)continue;T[q]=null,x[q].disconnect(at)}W=null,N=null,S.reset();for(let q in g)delete g[q];if(t.setRenderTarget(m),u=null,d=null,h=null,i=null,_=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),M!==null){let q=M.camera;q.fov=M.fov,q.zoom=M.zoom,q.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){if(s=q,n.isPresenting===!0)zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){if(r=q,n.isPresenting===!0)zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&y)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",tt),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await e.makeXRCompatible();if(v=t.getPixelRatio(),t.getSize(A),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let gt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Ki(u.framebufferWidth,u.framebufferHeight,{format:ca,type:hs,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt=null,It=null,Ft=null;if(f.depth)Ft=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=f.stencil?$a:El,It=f.stencil?Gr:ja;let Ct={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ct),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ki(d.textureWidth,d.textureHeight,{format:ca,type:hs,depthTexture:new er(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(q){for(let at=0;at<q.removed.length;at++){let gt=q.removed[at],It=T.indexOf(gt);if(It>=0)T[It]=null,x[It].disconnect(gt)}for(let at=0;at<q.added.length;at++){let gt=q.added[at],It=T.indexOf(gt);if(It===-1){for(let Ct=0;Ct<x.length;Ct++)if(Ct>=T.length){T.push(gt),It=Ct;break}else if(T[Ct]===null){T[Ct]=gt,It=Ct;break}if(It===-1)break}let Ft=x[It];if(Ft)Ft.connect(gt)}}function ft(q,at){if(at===null)q.matrixWorld.copy(q.matrix);else q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix);q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let{near:at,far:gt}=q;if(S.texture!==null){if(S.depthNear>0)at=S.depthNear;if(S.depthFar>0)gt=S.depthFar}if(G.near=O.near=R.near=at,G.far=O.far=R.far=gt,W!==G.near||N!==G.far)i.updateRenderState({depthNear:G.near,depthFar:G.far}),W=G.near,N=G.far;G.layers.mask=q.layers.mask|6,R.layers.mask=G.layers.mask&-5,O.layers.mask=G.layers.mask&-3;let It=q.parent,Ft=G.cameras;ft(G,It);for(let Ct=0;Ct<Ft.length;Ct++)ft(Ft[Ct],It);if(G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&q.isPerspectiveCamera)M={camera:q,fov:q.fov,zoom:q.zoom};Q(q,G,It)};function Q(q,at,gt){if(gt===null)q.matrix.copy(at.matrixWorld);else q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld);if(q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera)q.fov=_l*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1}this.getCamera=function(){return G},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(q){if(o=q,d!==null)d.fixedFoveation=q;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=q},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(G)},this.getCameraTexture=function(q){return g[q]};let nt=null;function lt(q,at){if(c=at.getViewerPose(l||a),p=at,c!==null){let gt=c.views;if(u!==null)t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_);let It=!1;if(gt.length!==G.cameras.length)G.cameras.length=0,It=!0;for(let Bt=0;Bt<gt.length;Bt++){let $t=gt[Bt],Le=null;if(u!==null)Le=u.getViewport($t);else{let qe=h.getViewSubImage(d,$t);if(Le=qe.viewport,Bt===0)t.setRenderTargetTextures(_,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(_)}let re=C[Bt];if(re===void 0)re=new si,re.layers.enable(Bt),re.viewport=new je,C[Bt]=re;if(re.matrix.fromArray($t.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray($t.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Le.x,Le.y,Le.width,Le.height),Bt===0)G.matrix.copy(re.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);if(It===!0)G.cameras.push(re)}let Ft=i.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Bt=h.getDepthInformation(gt[0]);if(Bt&&Bt.isValid&&Bt.texture)S.init(Bt,i.renderState)}if(Ft&&Ft.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let Bt=0;Bt<gt.length;Bt++){let $t=gt[Bt].camera;if($t){let Le=g[$t];if(!Le)Le=new Rd,g[$t]=Le;let re=h.getCameraImage($t);Le.sourceTexture=re}}}}for(let gt=0;gt<x.length;gt++){let It=T[gt],Ft=x[gt];if(It!==null&&Ft!==void 0)Ft.update(It,at,l||a)}if(nt)nt(q,at);if(at.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:at});p=null}let ct=new aT;ct.setAnimationLoop(lt),this.setAnimationLoop=function(q){nt=q},this.dispose=function(){}}}var lU=new De,bT=new jt;bT.set(-1,0,0,0,1,0,0,0,1);function cU(t,e){function n(g,f){if(g.matrixAutoUpdate===!0)g.updateMatrix();f.value.copy(g.matrix)}function i(g,f){if(f.color.getRGB(g.fogColor.value,Ov(t)),f.isFog)g.fogNear.value=f.near,g.fogFar.value=f.far;else if(f.isFogExp2)g.fogDensity.value=f.density}function s(g,f,m,_,x){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)a(g,f);else if(f.isMeshLambertMaterial){if(a(g,f),f.envMap)g.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)a(g,f),d(g,f);else if(f.isMeshPhongMaterial){if(a(g,f),h(g,f),f.envMap)g.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(a(g,f),u(g,f),f.isMeshPhysicalMaterial)p(g,f,x)}else if(f.isMeshMatcapMaterial)a(g,f),y(g,f);else if(f.isMeshDepthMaterial)a(g,f);else if(f.isMeshDistanceMaterial)a(g,f),S(g,f);else if(f.isMeshNormalMaterial)a(g,f);else if(f.isLineBasicMaterial){if(r(g,f),f.isLineDashedMaterial)o(g,f)}else if(f.isPointsMaterial)l(g,f,m,_);else if(f.isSpriteMaterial)c(g,f);else if(f.isShadowMaterial)g.color.value.copy(f.color),g.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function a(g,f){if(g.opacity.value=f.opacity,f.color)g.diffuse.value.copy(f.color);if(f.emissive)g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.bumpMap){if(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Kn)g.bumpScale.value*=-1}if(f.normalMap){if(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Kn)g.normalScale.value.negate()}if(f.displacementMap)g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias;if(f.emissiveMap)g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform);if(f.specularMap)g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest;let m=e.get(f),{envMap:_,envMapRotation:x}=m;if(_){if(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(lU.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(bT);g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio}if(f.lightMap)g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform);if(f.aoMap)g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform)}function r(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map)g.map.value=f.map,n(f.map,g.mapTransform)}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,_){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=_*0.5,f.map)g.map.value=f.map,n(f.map,g.uvTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function c(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,0.0001)}function d(g,f){if(f.gradientMap)g.gradientMap.value=f.gradientMap}function u(g,f){if(g.metalness.value=f.metalness,f.metalnessMap)g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=f.roughness,f.roughnessMap)g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform);if(f.envMap)g.envMapIntensity.value=f.envMapIntensity}function p(g,f,m){if(g.ior.value=f.ior,f.diffuseRoughness>0){if(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(f.sheen>0){if(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform);if(f.sheenRoughnessMap)g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform);if(f.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kn)g.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)g.dispersion.value=f.dispersion;if(f.retroreflectivity>0)g.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform);if(f.iridescenceThicknessMap)g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(f.transmission>0){if(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap)g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=f.thickness,f.thicknessMap)g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap)g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform);if(f.specularIntensityMap)g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform)}function y(g,f){if(f.matcap)g.matcap.value=f.matcap}function S(g,f){let m=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uU(t,e,n,i){let s={},a={};function r(m,_){let x=_.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,_){let x=s[m.id];if(x===void 0)y(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g);let T=_.program;i.updateUBOMapping(m,T);let A=e.render.frame;if(a[m.id]!==A)c(m),a[m.id]=A}function l(m){let _=t.createBuffer(),{__size:x,usage:T}=m;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,x,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],{uniforms:x,__cache:T}=m;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,v=x.length;A<v;A++){let M=x[A];if(Array.isArray(M))for(let R=0,O=M.length;R<O;R++)h(M[R],A,R,T);else h(M,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(m,_,x,T){if(u(m,_,x,T)===!0){let{__offset:A,value:v}=m;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let O=v[R],C=S(O,!0);d(O,m.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function d(m,_,x){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(m.isMatrix3)_[x]=m.elements[0],_[x+1]=m.elements[1],_[x+2]=m.elements[2],_[x+3]=0,_[x+4]=m.elements[3],_[x+5]=m.elements[4],_[x+6]=m.elements[5],_[x+7]=0,_[x+8]=m.elements[6],_[x+9]=m.elements[7],_[x+10]=m.elements[8],_[x+11]=0;else if(ArrayBuffer.isView(m))_.set(m.subarray(0,_.length-x),x);else m.toArray(_,x)}function u(m,_,x,T){let A=m.value,v=_+"_"+x;if(Array.isArray(A)){if(T[v]===void 0)T[v]=[];let M=T[v],R=!1;for(let O=0;O<A.length;O++)if(p(A[O],M,O)===!0)R=!0;return R}return p(A,T,v)}function p(m,_,x){if(_[x]===void 0){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(ArrayBuffer.isView(m))_[x]=m.slice();else _[x]=m.clone();return!0}else{let T=_[x];if(typeof m==="number"||typeof m==="boolean"){if(T!==m)return _[x]=m,!0}else if(ArrayBuffer.isView(m))return!0;else if(T.equals(m)===!1)return T.copy(m),!0}return!1}function y(m){let _=m.uniforms,x=0,T=16;for(let v=0,M=_.length;v<M;v++){let R=Array.isArray(_[v])?_[v]:[_[v]];for(let O=0,C=R.length;O<C;O++){let G=R[O],W=Array.isArray(G.value)?G.value:[G.value],N=Array.isArray(_[v])||Array.isArray(G.value),K=x;for(let z=0,ft=W.length;z<ft;z++){let Q=W[z],nt=S(Q,N),lt=x%T,ct=lt%nt.boundary,q=lt+ct;if(x+=ct,q!==0&&T-q<nt.storage)x+=T-q;if(z===0)K=x;x+=nt.storage}let tt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new tt((x-K)/Float32Array.BYTES_PER_ELEMENT),G.__offset=K}}let A=x%T;if(A>0)x+=T-A;return m.__size=x,m.__cache={},this}function S(m,_){let x={boundary:0,storage:0};if(typeof m==="number"||typeof m==="boolean")x.boundary=4,x.storage=4;else if(m.isVector2)x.boundary=8,x.storage=8;else if(m.isVector3||m.isColor)x.boundary=16,x.storage=12;else if(m.isVector4)x.boundary=16,x.storage=16;else if(m.isMatrix3)x.boundary=16,x.storage=48;else if(m.isMatrix4)x.boundary=16,x.storage=64;else if(m.isTexture)zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(m))x.boundary=16,x.storage=m.byteLength;else zt("WebGLRenderer: Unsupported uniform value type.",m);if(_===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function g(m){let _=m.target;_.removeEventListener("dispose",g),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function f(){for(let m in s)t.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:f}}var hU=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ds=null;function fU(){if(Ds===null)Ds=new Sd(hU,16,16,kr,Cs),Ds.name="DFG_LUT",Ds.minFilter=Qi,Ds.magFilter=Qi,Ds.wrapS=cd,Ds.wrapT=cd,Ds.generateMipmaps=!1,Ds.needsUpdate=!0;return Ds}class ey{constructor(t={}){let{canvas:e=EE(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=hs}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=u,S=new Set([Hg,zg,Bg]),g=new Set([hs,ja,fu,Gr,Pg,Fg]),f=new Uint32Array(4),m=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},x=null,T=null,A=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,C=null,G=null,W=null,N=null;this._outputColorSpace=yE;let K=0,tt=0,z=null,ft=-1,Q=null,nt=new je,lt=new je,ct=null,q=new te(0),at=0,{width:gt,height:It}=e,Ft=1,Ct=null,ie=null,Bt=new je(0,0,gt,It),$t=new je(0,0,gt,It),Le=!1,re=new Br,qe=new Md,ee=!1,On=!1,qn=new De,Ye=new H,an=new je,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function ai(){return z===null?Ft:1}let U=n;function Pn(E,L){return e.getContext(E,L)}let oe,rn,bt,Me,Pt,Vt,Rn,w,b,P,rt,et,ut,dt,V,j,pt,D,J,Z,ot,ht,mt;try{let E={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${A1}`);if(e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Qt,!1),U===null){if(U=Pn("webgl2",E),U===null)if(Pn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(E){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Qt,!1),Zt("WebGLRenderer: "+E.message),E}function Ot(){if(oe=new MD(U),oe.init(),ot=new aU(U,oe),rn=new fD(U,oe,t,ot),bt=new iU(U,oe),rn.reversedDepthBuffer&&d)bt.buffers.depth.setReversed(!0);G=U.createFramebuffer(),W=U.createFramebuffer(),N=U.createFramebuffer(),Me=new wD(U),Pt=new VL,Vt=new sU(U,oe,bt,Pt,rn,ot,Me),Rn=new bD(R),w=new R2(U),ht=new uD(U,w),b=new ED(U,w,Me,ht),P=new RD(U,b,w,ht,Me),D=new AD(U,rn,Vt),V=new dD(Pt),rt=new kL(R,Rn,oe,rn,ht,V),et=new cU(R,Pt),ut=new XL,dt=new JL(oe),pt=new cD(R,Rn,bt,P,p,o),j=new nU(R,P,rn),mt=new uU(U,Me,rn,bt),J=new hD(U,oe,Me),Z=new TD(U,oe,Me),Me.programs=rt.programs,R.capabilities=rn,R.extensions=oe,R.properties=Pt,R.renderLists=ut,R.shadowMap=j,R.state=bt,R.info=Me}if(y!==hs)M=new ND(y,e.width,e.height,r,i,s);let Lt=new ST(R,U);this.xr=Lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=oe.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=oe.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(E){if(E===void 0)return;Ft=E,this.setSize(gt,It,!1)},this.getSize=function(E){return E.set(gt,It)},this.setSize=function(E,L,X=!0){if(Lt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(gt=E,It=L,e.width=Math.floor(E*Ft),e.height=Math.floor(L*Ft),X===!0)e.style.width=E+"px",e.style.height=L+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(gt*Ft,It*Ft).floor()},this.setDrawingBufferSize=function(E,L,X){gt=E,It=L,Ft=X,e.width=Math.floor(E*X),e.height=Math.floor(L*X),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(y===hs){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(nt)},this.getViewport=function(E){return E.copy(Bt)},this.setViewport=function(E,L,X,I){if(E.isVector4)Bt.set(E.x,E.y,E.z,E.w);else Bt.set(E,L,X,I);bt.viewport(nt.copy(Bt).multiplyScalar(ai()).round())},this.getScissor=function(E){return E.copy($t)},this.setScissor=function(E,L,X,I){if(E.isVector4)$t.set(E.x,E.y,E.z,E.w);else $t.set(E,L,X,I);bt.scissor(lt.copy($t).multiplyScalar(ai()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){bt.setScissorTest(Le=E)},this.setOpaqueSort=function(E){Ct=E},this.setTransparentSort=function(E){ie=E},this.getClearColor=function(E){return E.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,X=!0){let I=0;if(E){let F=!1;if(z!==null){let vt=z.texture.format;F=S.has(vt)}if(F){let vt=z.texture.type,Rt=g.has(vt),yt=pt.getClearColor(),Et=pt.getClearAlpha(),{r:Dt,g:Kt,b:kt}=yt;if(Rt)f[0]=Dt,f[1]=Kt,f[2]=kt,f[3]=Et,U.clearBufferuiv(U.COLOR,0,f);else m[0]=Dt,m[1]=Kt,m[2]=kt,m[3]=Et,U.clearBufferiv(U.COLOR,0,m)}else I|=U.COLOR_BUFFER_BIT}if(L)I|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)I|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(I!==0)U.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Qt,!1),pt.dispose(),ut.dispose(),dt.dispose(),Vt.dispose(),Pt.dispose(),Rn.dispose(),P.dispose(),b.dispose(),ht.dispose(),mt.dispose(),rt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",jr),Lt.removeEventListener("sessionend",ma),ps.stop()};function _t(E){E.preventDefault(),Tv("WebGLRenderer: Context Lost."),O=!0}function At(){Tv("WebGLRenderer: Context Restored."),O=!1;let E=Me.autoReset,L=j.enabled,X=j.autoUpdate,I=j.needsUpdate,F=j.type;Ot(),Me.autoReset=E,j.enabled=L,j.autoUpdate=X,j.needsUpdate=I,j.type=F}function Qt(E){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let L=E.target;L.removeEventListener("dispose",St),me(L)}function me(E){Ze(E),Pt.remove(E)}function Ze(E){let L=Pt.get(E).programs;if(L!==void 0){if(L.forEach(function(X){rt.releaseProgram(X)}),E.isShaderMaterial)rt.releaseShaderCache(E)}}this.renderBufferDirect=function(E,L,X,I,F,vt){if(L===null)L=An;let Rt=F.isMesh&&F.matrixWorld.determinantAffine()<0,yt=Nu(E,L,X,I,F);bt.setMaterial(I,Rt);let Et=X.index,Dt=1;if(I.wireframe===!0){if(Et=b.getWireframeAttribute(X),Et===void 0)return;Dt=2}let Kt=X.drawRange,kt=X.attributes.position,Y=Kt.start*Dt,Xt=(Kt.start+Kt.count)*Dt;if(vt!==null)Y=Math.max(Y,vt.start*Dt),Xt=Math.min(Xt,(vt.start+vt.count)*Dt);if(Et!==null)Y=Math.max(Y,0),Xt=Math.min(Xt,Et.count);else if(kt!==void 0&&kt!==null)Y=Math.max(Y,0),Xt=Math.min(Xt,kt.count);let ve=Xt-Y;if(ve<0||ve===1/0)return;ht.setup(F,I,yt,X,Et);let _e,Jt=J;if(Et!==null)_e=w.get(Et),Jt=Z,Jt.setIndex(_e);if(F.isMesh)if(I.wireframe===!0)bt.setLineWidth(I.wireframeLinewidth*ai()),Jt.setMode(U.LINES);else Jt.setMode(U.TRIANGLES);else if(F.isLine){let on=I.linewidth;if(on===void 0)on=1;if(bt.setLineWidth(on*ai()),F.isLineSegments)Jt.setMode(U.LINES);else if(F.isLineLoop)Jt.setMode(U.LINE_LOOP);else Jt.setMode(U.LINE_STRIP)}else if(F.isPoints)Jt.setMode(U.POINTS);else if(F.isSprite)Jt.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(!oe.get("WEBGL_multi_draw")){let{_multiDrawStarts:on,_multiDrawCounts:wt,_multiDrawCount:Qe}=F,qt=Et?w.get(Et).bytesPerElement:1,ts=Pt.get(I).currentProgram.getUniforms();for(let dn=0;dn<Qe;dn++)ts.setValue(U,"_gl_DrawID",dn),Jt.render(on[dn]/qt,wt[dn])}else Jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)Jt.renderInstances(Y,ve,F.count);else if(X.isInstancedBufferGeometry){let on=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,on);Jt.renderInstances(Y,ve,wt)}else Jt.render(Y,ve)};function $n(E,L,X,I){if(C!==null&&E.isNodeMaterial)C.setObject(I,E);if(ee===!0)V.setState(E,X,!1);if(E.transparent===!0&&E.side===Zi&&E.forceSinglePass===!1)E.side=Kn,E.needsUpdate=!0,oi(E,L,I),E.side=Sl,E.needsUpdate=!0,oi(E,L,I),E.side=Zi;else oi(E,L,I)}this.compile=function(E,L,X=null){if(X===null)X=E;if(C!==null)C.renderStart(E,L,X);if(T=dt.get(X),T.init(L),v.push(T),X.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}}),E!==X)E.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(On=this.localClippingEnabled,ee=V.init(this.clippingPlanes,On),ee===!0)V.setGlobalState(this.clippingPlanes,L);if(C!==null)j.render(T.state.shadowsArray,X,L);let I=new Set;if(E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let vt=F.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let yt=vt[Rt];$n(yt,X,L,F),I.add(yt)}else $n(vt,X,L,F),I.add(vt)}),T=v.pop(),C!==null)C.renderEnd();return I},this.compileAsync=function(E,L,X=null){let I=this.compile(E,L,X);return new Promise((F)=>{function vt(){if(I.forEach(function(Rt){let Et=Pt.get(Rt).currentProgram;if(Et===void 0||Et.isReady())I.delete(Rt)}),I.size===0){F(E);return}setTimeout(vt,10)}if(oe.get("KHR_parallel_shader_compile")!==null)vt();else setTimeout(vt,10)})};let Dl=null;function Ll(E){if(Dl)Dl(E)}function jr(){ps.stop()}function ma(){ps.start()}let ps=new aT;if(ps.setAnimationLoop(Ll),typeof self<"u")ps.setContext(self);this.setAnimationLoop=function(E){Dl=E,Lt.setAnimationLoop(E),E===null?ps.stop():ps.start()},Lt.addEventListener("sessionstart",jr),Lt.addEventListener("sessionend",ma),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(C!==null)C.renderStart(E,L);let X=Lt.enabled===!0&&Lt.isPresenting===!0,I=M!==null&&(z===null||X)&&M.begin(R,z);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Lt.enabled===!0&&Lt.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Lt.cameraAutoUpdate===!0)Lt.updateCamera(L);L=Lt.getCamera()}if(E.isScene===!0)E.onBeforeRender(R,E,L,z);if(T=dt.get(E,v.length),T.init(L),T.state.textureUnits=Vt.getTextureUnits(),v.push(T),qn.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)qe.setFromArrayCamera(L);else re.setFromProjectionMatrix(qn,Ev,L.reversedDepth);if(On=this.localClippingEnabled,ee=V.init(this.clippingPlanes,On),x=ut.get(E,A.length),x.init(),A.push(x),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();if(Rt!==null)$r(Rt,L,-1/0,R.sortObjects)}if($r(E,L,0,R.sortObjects),x.finish(),C!==null)C.updateLights(T.state.lightsArray);if(R.sortObjects===!0)x.sort(Ct,ie);if(In=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,In)pt.addToRenderList(x,E);if(this.info.autoReset===!0)this.info.reset();if(ee===!0)V.beginShadows();let F=T.state.shadowsArray;if(j.render(F,E,L),ee===!0)V.endShadows();if((I&&M.hasRenderPass())===!1){let Rt=x.opaque,yt=x.transmissive;if(T.setupLights(),L.isArrayCamera){let Et=L.cameras;if(yt.length>0)for(let Dt=0,Kt=Et.length;Dt<Kt;Dt++){let kt=Et[Dt];wu(Rt,yt,E,kt)}if(In)pt.render(E);for(let Dt=0,Kt=Et.length;Dt<Kt;Dt++){let kt=Et[Dt];Ul(x,E,kt,kt.viewport)}}else{if(yt.length>0)wu(Rt,yt,E,L);if(In)pt.render(E);Ul(x,E,L)}}if(z!==null&&tt===0)Vt.updateMultisampleRenderTarget(z),Vt.updateRenderTargetMipmap(z);if(I)M.end(R);if(E.isScene===!0)E.onAfterRender(R,E,L);if(ht.resetDefaultState(),ft=-1,Q=null,v.pop(),v.length>0){if(T=v[v.length-1],Vt.setTextureUnits(T.state.textureUnits),ee===!0)V.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)x=A[A.length-1];else x=null;if(C!==null)C.renderEnd()};function $r(E,L,X,I){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(L)}else if(E.isLight){if(T.pushLight(E),E.castShadow)T.pushShadow(E)}else if(E.isSprite){let Rt=L.isArrayCamera?qe:re;if(!E.frustumCulled||E.intersectsFrustum(Rt)){if(I)an.setFromMatrixPosition(E.matrixWorld).applyMatrix4(qn);let yt=P.update(E),Et=E.material;if(Et.visible)x.push(E,yt,Et,X,an.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=L.isArrayCamera?qe:re;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let yt=P.update(E),Et=E.material;if(I){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();an.copy(E.boundingSphere.center)}else{if(yt.boundingSphere===null)yt.computeBoundingSphere();an.copy(yt.boundingSphere.center)}an.applyMatrix4(E.matrixWorld).applyMatrix4(qn)}if(Array.isArray(Et)){let Dt=yt.groups;for(let Kt=0,kt=Dt.length;Kt<kt;Kt++){let Y=Dt[Kt],Xt=Et[Y.materialIndex];if(Xt&&Xt.visible)x.push(E,yt,Xt,X,an.z,Y,L)}}else if(Et.visible)x.push(E,yt,Et,X,an.z,null,L)}}}let vt=E.children;for(let Rt=0,yt=vt.length;Rt<yt;Rt++)$r(vt[Rt],L,X,I)}function Ul(E,L,X,I){let{opaque:F,transmissive:vt,transparent:Rt}=E;if(T.setupLightsView(X),ee===!0)V.setGlobalState(R.clippingPlanes,X);if(I)bt.viewport(nt.copy(I));if(F.length>0)ri(F,L,X);if(vt.length>0)ri(vt,L,X);if(Rt.length>0)ri(Rt,L,X);bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function wu(E,L,X,I){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[I.id]===void 0){let Y=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[I.id]=new Ki(1,1,{generateMipmaps:!0,type:Y?Cs:hs,minFilter:Ja,samples:Math.max(4,rn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let vt=T.state.transmissionRenderTarget[I.id],Rt=I.viewport||nt;vt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();if(R.setRenderTarget(vt),R.getClearColor(q),at=R.getClearAlpha(),at<1)R.setClearColor(16777215,0.5);if(R.clear(),In)pt.render(X);let Kt=R.toneMapping;R.toneMapping=Rs;let kt=I.viewport;if(I.viewport!==void 0)I.viewport=void 0;if(T.setupLightsView(I),ee===!0)V.setGlobalState(R.clippingPlanes,I);if(ri(E,X,I),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Y=!1;for(let Xt=0,ve=L.length;Xt<ve;Xt++){let _e=L[Xt],{object:Jt,geometry:on,material:wt,group:Qe}=_e;if(wt.side===Zi&&Jt.layers.test(I.layers)){let qt=wt.side;wt.side=Kn,wt.needsUpdate=!0,Au(Jt,X,I,on,wt,Qe),wt.side=qt,wt.needsUpdate=!0,Y=!0}}if(Y===!0)Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt)}if(R.setRenderTarget(yt,Et,Dt),R.setClearColor(q,at),kt!==void 0)I.viewport=kt;R.toneMapping=Kt}function ri(E,L,X){let I=L.isScene===!0?L.overrideMaterial:null;for(let F=0,vt=E.length;F<vt;F++){let Rt=E[F],{object:yt,geometry:Et,group:Dt}=Rt,Kt=Rt.material;if(Kt.allowOverride===!0&&I!==null)Kt=I;if(yt.layers.test(X.layers))Au(yt,L,X,Et,Kt,Dt)}}function Au(E,L,X,I,F,vt){if(C!==null&&F.isNodeMaterial)C.setObject(E,F);if(E.onBeforeRender(R,L,X,I,F,vt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(R,L,X,I,E,vt),F.transparent===!0&&F.side===Zi&&F.forceSinglePass===!1)F.side=Kn,F.needsUpdate=!0,R.renderBufferDirect(X,L,I,F,E,vt),F.side=Sl,F.needsUpdate=!0,R.renderBufferDirect(X,L,I,F,E,vt),F.side=Zi;else R.renderBufferDirect(X,L,I,F,E,vt);E.onAfterRender(R,L,X,I,F,vt)}function Ru(E){let L=0;for(let X of E)if(X.texture!==null)L++;return L}function oi(E,L,X){if(L.isScene!==!0)L=An;let I=Pt.get(E),F=T.state.lights,vt=T.state.shadowsArray,Rt=F.state.version,yt=rt.getParameters(E,F.state,vt,L,X,T.state.lightProbeGridArray),Et=rt.getProgramCacheKey(yt),Dt=I.programs;I.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,I.fog=L.fog;let Kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(I.envMap=Rn.get(E.envMap||I.environment,Kt),I.envMapRotation=I.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Dt===void 0)E.addEventListener("dispose",St),Dt=new Map,I.programs=Dt,I.programVariants=new Map;let kt=Dt.get(Et);if(kt!==void 0){if(I.currentProgram===kt&&I.lightsStateVersion===Rt)return ir(E,yt),kt}else{if(yt.uniforms=rt.getUniforms(E),C!==null&&E.isNodeMaterial)C.build(E,X,yt);E.onBeforeCompile(yt,R),kt=rt.acquireProgram(yt,Et),Dt.set(Et,kt),I.uniforms=yt.uniforms}let Y=I.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Y.clippingPlanes=V.uniform;if(ir(E,yt),I.needsLights=yi(E),I.lightsStateVersion=Rt,I.needsLights)Y.ambientLightColor.value=F.state.ambient,Y.lightProbe.value=F.state.probe,Y.sunLights.value=F.state.sun,Y.sunLightShadows.value=F.state.sunShadow,Y.directionalLights.value=F.state.directional,Y.directionalLightShadows.value=F.state.directionalShadow,Y.spotLights.value=F.state.spot,Y.spotLightShadows.value=F.state.spotShadow,Y.rectAreaLights.value=F.state.rectArea,Y.ltc_1.value=F.state.rectAreaLTC1,Y.ltc_2.value=F.state.rectAreaLTC2,Y.pointLights.value=F.state.point,Y.pointLightShadows.value=F.state.pointShadow,Y.hemisphereLights.value=F.state.hemi,Y.sunShadowMatrix.value=F.state.sunShadowMatrix,Y.sunShadowCascade.value=F.state.sunShadowCascade,Y.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Y.spotLightMatrix.value=F.state.spotLightMatrix,Y.spotLightMap.value=F.state.spotLightMap,Y.pointShadowMatrix.value=F.state.pointShadowMatrix;return I.numLightProbeGrids=Ru(T.state.lightProbeGridArray),I.currentProgram=kt,I.uniformsList=null,kt}function Cu(E,L,X,I,F){let vt=Pt.get(E),Rt=vt.currentProgram.id+","+I+","+F,yt=vt.programVariants.get(Rt);if(yt===void 0)yt=oi(E,L,X),vt.programVariants.set(Rt,yt);else vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=I,vt.toneMapping=F;return yt}function to(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=Eu.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function ir(E,L){let X=Pt.get(E);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Nu(E,L,X,I,F){if(L.isScene!==!0)L=An;Vt.resetTextureUnits();let vt=L.fog,Rt=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?L.environment:null,yt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:de.workingColorSpace,Et=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Dt=Rn.get(I.envMap||Rt,Et),Kt=I.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Y=!!X.morphAttributes.position,Xt=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color,_e=Rs;if(I.toneMapped){if(z===null||z.isXRRenderTarget===!0)_e=R.toneMapping}let Jt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,on=Jt!==void 0?Jt.length:0,wt=Pt.get(I),Qe=T.state.lights;if(ee===!0){if(On===!0||E!==Q){let Ue=E===Q&&I.id===ft;V.setState(I,E,Ue)}}let qt=!1,ts=!1;if(I.version===wt.__version){if(wt.needsLights&&wt.lightsStateVersion!==Qe.state.version)qt=!0;else if(F.isBatchedMesh&&wt.batching===!1)qt=!0;else if(!F.isBatchedMesh&&wt.batching===!0)qt=!0;else if(F.isBatchedMesh&&wt.batchingColor===!0&&F._colorsTexture===null)qt=!0;else if(F.isBatchedMesh&&wt.batchingColor===!1&&F._colorsTexture!==null)qt=!0;else if(F.isInstancedMesh&&wt.instancing===!1)qt=!0;else if(!F.isInstancedMesh&&wt.instancing===!0)qt=!0;else if(F.isSkinnedMesh&&wt.skinning===!1)qt=!0;else if(!F.isSkinnedMesh&&wt.skinning===!0)qt=!0;else if(F.isInstancedMesh&&wt.instancingColor===!0&&F.instanceColor===null)qt=!0;else if(F.isInstancedMesh&&wt.instancingColor===!1&&F.instanceColor!==null)qt=!0;else if(F.isInstancedMesh&&wt.instancingMorph===!0&&F.morphTexture===null)qt=!0;else if(F.isInstancedMesh&&wt.instancingMorph===!1&&F.morphTexture!==null)qt=!0;else if(wt.envMap!==Dt)qt=!0;else if(I.fog===!0&&wt.fog!==vt)qt=!0;else if(wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==V.numPlanes||wt.numIntersection!==V.numIntersection))qt=!0;else if(wt.vertexAlphas!==Kt)qt=!0;else if(wt.vertexTangents!==kt)qt=!0;else if(wt.morphTargets!==Y)qt=!0;else if(wt.morphNormals!==Xt)qt=!0;else if(wt.morphColors!==ve)qt=!0;else if(wt.morphTargetsCount!==on)qt=!0;else if(wt.numLightProbeGrids!==Ru(T.state.lightProbeGridArray))qt=!0;else if(wt.outputColorSpace!==yt||wt.toneMapping!==_e)ts=!0}else qt=!0,wt.__version=I.version;let dn=wt.currentProgram;if(qt===!0||ts===!0){if(dn=ts===!0?Cu(I,L,F,yt,_e):oi(I,L,F),C&&I.isNodeMaterial)C.onUpdateProgram(I,dn,wt)}let ms=!1,li=!1,Li=!1,se=dn.getUniforms(),ze=wt.uniforms;if(bt.useProgram(dn.program))ms=!0,li=!0,Li=!0;if(I.id!==ft)ft=I.id,li=!0;if(ms||Q!==E){if(bt.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();se.setValue(U,"projectionMatrix",E.projectionMatrix),se.setValue(U,"viewMatrix",E.matrixWorldInverse);let Je=se.map.cameraPosition;if(Je!==void 0)Je.setValue(U,Ye.setFromMatrixPosition(E.matrixWorld));if(rn.logarithmicDepthBuffer)se.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)se.setValue(U,"isOrthographic",E.isOrthographicCamera===!0);if(Q!==E)Q=E,li=!0,Li=!0}if(wt.needsLights){if(Qe.state.sunShadowMap.length>0)se.setValue(U,"sunShadowMap",Qe.state.sunShadowMap,Vt);if(Qe.state.directionalShadowMap.length>0)se.setValue(U,"directionalShadowMap",Qe.state.directionalShadowMap,Vt);if(Qe.state.spotShadowMap.length>0)se.setValue(U,"spotShadowMap",Qe.state.spotShadowMap,Vt);if(Qe.state.pointShadowMap.length>0)se.setValue(U,"pointShadowMap",Qe.state.pointShadowMap,Vt)}if(F.isSkinnedMesh){se.setOptional(U,F,"bindMatrix"),se.setOptional(U,F,"bindMatrixInverse");let Ue=F.skeleton;if(Ue){if(Ue.boneTexture===null)Ue.computeBoneTexture();se.setValue(U,"boneTexture",Ue.boneTexture,Vt)}}if(F.isBatchedMesh){if(se.setOptional(U,F,"batchingTexture"),se.setValue(U,"batchingTexture",F._matricesTexture,Vt),se.setOptional(U,F,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",F._indirectTexture,Vt),se.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null)se.setValue(U,"batchingColorTexture",F._colorsTexture,Vt)}let Sn=X.morphAttributes;if(Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)D.update(F,X,dn);if(li||wt.receiveShadow!==F.receiveShadow)wt.receiveShadow=F.receiveShadow,se.setValue(U,"receiveShadow",F.receiveShadow);if((I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&L.environment!==null)ze.envMapIntensity.value=L.environmentIntensity;if(ze.dfgLUT!==void 0)ze.dfgLUT.value=fU();if(li){if(se.setValue(U,"toneMappingExposure",R.toneMappingExposure),wt.needsLights)Ee(ze,Li);if(vt&&I.fog===!0)et.refreshFogUniforms(ze,vt);if(et.refreshMaterialUniforms(ze,I,Ft,It,T.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ue=_,Je=0;for(let ti of T.state.lightProbeGridArray){if(ti.texture===null)continue;Ue.textures[Je]=ti.texture,Ue.min[Je]=ti.boundingBox.min,Ue.max[Je]=ti.boundingBox.max,Ue.resolution[Je]=ti.resolution,Je++}for(let ti in Ue)Ue[ti].length=Je;ze.probesSH.value=Ue.textures,ze.probesMin.value=Ue.min,ze.probesMax.value=Ue.max,ze.probesResolution.value=Ue.resolution}Eu.upload(U,to(wt),ze,Vt)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0)Eu.upload(U,to(wt),ze,Vt),I.uniformsNeedUpdate=!1;if(I.isSpriteMaterial)se.setValue(U,"center",F.center);if(se.setValue(U,"modelViewMatrix",F.modelViewMatrix),se.setValue(U,"normalMatrix",F.normalMatrix),se.setValue(U,"modelMatrix",F.matrixWorld),I.uniformsGroups!==void 0){let Ue=I.uniformsGroups;for(let Je=0,ti=Ue.length;Je<ti;Je++){let ga=Ue[Je];mt.update(ga,dn),mt.bind(ga,dn)}}return dn}function Ee(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function yi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,L,X){let I=Pt.get(E);if(I.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1)I.__useRenderToTexture=!1;Pt.get(E.texture).__webglTexture=L,Pt.get(E.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:X,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let X=Pt.get(E);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,X=0){z=E,K=L,tt=X;let I=null,F=!1,vt=!1;if(E){let yt=Pt.get(E);if(yt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),nt.copy(E.viewport),lt.copy(E.scissor),ct=E.scissorTest,bt.viewport(nt),bt.scissor(lt),bt.setScissorTest(ct),ft=-1;return}else if(yt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Vt.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(yt.__boundDepthTexture!==Kt){if(Kt!==null&&Pt.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let Et=E.texture;if(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)vt=!0;let Dt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Dt[L]))I=Dt[L][X];else I=Dt[L];F=!0}else if(E.samples>0&&Vt.useMultisampledRTT(E)===!1)I=Pt.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Dt))I=Dt[X];else I=Dt;nt.copy(E.viewport),lt.copy(E.scissor),ct=E.scissorTest}else nt.copy(Bt).multiplyScalar(Ft).floor(),lt.copy($t).multiplyScalar(Ft).floor(),ct=Le;if(X!==0)I=G;if(bt.bindFramebuffer(U.FRAMEBUFFER,I))bt.drawBuffers(E,I);if(bt.viewport(nt),bt.scissor(lt),bt.setScissorTest(ct),F){let yt=Pt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,yt.__webglTexture,X)}else if(vt){let yt=L;for(let Et=0;Et<E.textures.length;Et++){let Dt=Pt.get(E.textures[Et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Et,Dt.__webglTexture,X,yt)}}else if(E!==null&&X!==0){let yt=Pt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,X)}ft=-1};function _i(E){let L=Pt.get(E);if(L.__readFormat!==E.format||L.__readType!==E.type)L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=rn.textureFormatReadable(E.format),L.__typeReadable=rn.textureTypeReadable(E.type);return L}if(this.readRenderTargetPixels=function(E,L,X,I,F,vt,Rt,yt=0){if(!(E&&E.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0){if(Et=Et[Rt],Array.isArray(Et))Et=Et[0]}if(Et){bt.bindFramebuffer(U.FRAMEBUFFER,Et);try{let Dt=E.textures[yt],{format:Kt,type:kt}=Dt;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Y=_i(Dt);if(Y.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Y.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=E.width-I&&(X>=0&&X<=E.height-F))U.readPixels(L,X,I,F,ot.convert(Kt),ot.convert(kt),vt)}finally{let Dt=z!==null?Pt.get(z).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,L,X,I,F,vt,Rt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0){if(Et=Et[Rt],Array.isArray(Et))Et=Et[0]}if(Et)if(L>=0&&L<=E.width-I&&(X>=0&&X<=E.height-F)){bt.bindFramebuffer(U.FRAMEBUFFER,Et);let Dt=E.textures[yt],{format:Kt,type:kt}=Dt;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Y=_i(Dt);if(Y.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Y.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Xt),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(L,X,I,F,ot.convert(Kt),ot.convert(kt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let ve=z!==null?Pt.get(z).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,ve);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wE(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Xt),U.deleteSync(_e),vt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,X=0){let I=Math.pow(2,-X),F=Math.floor(E.image.width*I),vt=Math.floor(E.image.height*I),Rt=L!==null?L.x:0,yt=L!==null?L.y:0;Vt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Rt,yt,F,vt),bt.unbindTexture()},this.copyTextureToTexture=function(E,L,X=null,I=null,F=0,vt=0){let Rt,yt,Et,Dt,Kt,kt,Y,Xt,ve,_e=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(X!==null)Rt=X.max.x-X.min.x,yt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,Kt=X.min.y,kt=X.isBox3?X.min.z:0;else{let se=Math.pow(2,-F);if(Rt=Math.floor(_e.width*se),yt=Math.floor(_e.height*se),E.isDataArrayTexture)Et=_e.depth;else if(E.isData3DTexture)Et=Math.floor(_e.depth*se);else Et=1;Dt=0,Kt=0,kt=0}if(I!==null)Y=I.x,Xt=I.y,ve=I.z;else Y=0,Xt=0,ve=0;let Jt=ot.convert(L.format),on=ot.convert(L.type),wt;if(L.isData3DTexture)Vt.setTexture3D(L,0),wt=U.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)Vt.setTexture2DArray(L,0),wt=U.TEXTURE_2D_ARRAY;else Vt.setTexture2D(L,0),wt=U.TEXTURE_2D;bt.activeTexture(U.TEXTURE0),bt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),bt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),bt.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Qe=bt.getParameter(U.UNPACK_ROW_LENGTH),qt=bt.getParameter(U.UNPACK_IMAGE_HEIGHT),ts=bt.getParameter(U.UNPACK_SKIP_PIXELS),dn=bt.getParameter(U.UNPACK_SKIP_ROWS),ms=bt.getParameter(U.UNPACK_SKIP_IMAGES);bt.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,Dt),bt.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);let li=E.isDataArrayTexture||E.isData3DTexture,Li=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let se=Pt.get(E),ze=Pt.get(L),Sn=Pt.get(se.__renderTarget),Ue=Pt.get(ze.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Sn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Je=0;Je<Et;Je++){if(li)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,F,kt+Je),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(L).__webglTexture,vt,ve+Je);U.blitFramebuffer(Dt,Kt,Dt+Rt,Kt+yt,Y,Xt,Y+Rt,Xt+yt,U.DEPTH_BUFFER_BIT,U.NEAREST)}bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||Pt.has(E)){let se=Pt.get(E),ze=Pt.get(L);bt.bindFramebuffer(U.READ_FRAMEBUFFER,W),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let Sn=0;Sn<Et;Sn++){if(li)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,F,kt+Sn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,F);if(Li)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.__webglTexture,vt,ve+Sn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,vt);if(F!==0)U.blitFramebuffer(Dt,Kt,Dt+Rt,Kt+yt,Y,Xt,Y+Rt,Xt+yt,U.COLOR_BUFFER_BIT,U.NEAREST);else if(Li)U.copyTexSubImage3D(wt,vt,Y,Xt,ve+Sn,Dt,Kt,Rt,yt);else U.copyTexSubImage2D(wt,vt,Y,Xt,Dt,Kt,Rt,yt)}bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Li)if(E.isDataTexture||E.isData3DTexture)U.texSubImage3D(wt,vt,Y,Xt,ve,Rt,yt,Et,Jt,on,_e.data);else if(L.isCompressedArrayTexture)U.compressedTexSubImage3D(wt,vt,Y,Xt,ve,Rt,yt,Et,Jt,_e.data);else U.texSubImage3D(wt,vt,Y,Xt,ve,Rt,yt,Et,Jt,on,_e);else if(E.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,vt,Y,Xt,Rt,yt,Jt,on,_e.data);else if(E.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,vt,Y,Xt,_e.width,_e.height,Jt,_e.data);else U.texSubImage2D(U.TEXTURE_2D,vt,Y,Xt,Rt,yt,Jt,on,_e);if(bt.pixelStorei(U.UNPACK_ROW_LENGTH,Qe),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qt),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,ts),bt.pixelStorei(U.UNPACK_SKIP_ROWS,dn),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,ms),vt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)U.generateMipmap(wt);bt.unbindTexture()},this.initRenderTarget=function(E){if(Pt.get(E).__webglFramebuffer===void 0)Vt.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)Vt.setTextureCube(E,0);else if(E.isData3DTexture)Vt.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)Vt.setTexture2DArray(E,0);else Vt.setTexture2D(E,0);bt.unbindTexture()},this.resetState=function(){K=0,tt=0,z=null,bt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ev}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class ny extends wl{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new sn;t.deleteAttribute("uv");let e=new Ji({side:Kn}),n=new Ji,i=new Al(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Ht(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new bd(t,n,6),r=new hn;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-0.754,-0.758),r.rotation.set(0,0.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,0.857,7.803),r.rotation.set(0,0.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,0.018,6.124),r.rotation.set(0,0.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-0.756,-2.621),r.rotation.set(0,-0.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-0.369,-5.547),r.rotation.set(0,0.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);let o=new Ht(t,Nl(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let l=new Ht(t,Nl(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Ht(t,Nl(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new Ht(t,Nl(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new Ht(t,Nl(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new Ht(t,Nl(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Nl(t){return new Cd({color:0,emissive:16777215,emissiveIntensity:t})}var iy=N_();function he(t,e=0.65,n=0.05,i=0,s=0){return new Ji({color:t,roughness:e,metalness:n,emissive:i,emissiveIntensity:s})}function xn(t,e,n,i,s=0,a=0,r=0){let o=new Ht(new sn(t,e,n),i);return o.position.set(s,a,r),o}function jn(t,e,n,i,s=0,a=0,r=0,o=14){let l=new Ht(new Xr(t,e,n,o),i);return l.position.set(s,a,r),l}function Xn(t,e,n=0,i=0,s=0,a=20,r=16){let o=new Ht(new pa(t,a,r),e);return o.position.set(n,i,s),o}function Jr(t,e,n,i=0,s=0,a=0,r=16){let o=new Ht(new nr(t,e,r),n);return o.position.set(i,s,a),o}function dU(){let t=new nn,e=he(10117668,0.75,0),n=he(7291669,0.8,0),i=he(16722541,0.55,0);t.add(xn(3.4,0.35,3.1,e,0,0,0)),t.add(xn(3,0.28,2.7,i,0,0.3,0)),t.add(xn(3.4,3.6,0.35,e,0,1.95,-1.45)),t.add(xn(2.7,0.5,0.2,n,0,2.9,-1.28)),t.add(xn(2.7,0.5,0.2,n,0,1.9,-1.28));for(let s of[-1.45,1.45])for(let a of[-1.3,1.3])t.add(jn(0.14,0.11,2.4,n,s,-1.35,a,10));return t.position.y=0.4,t}function pU(){let t=new nn,e=he(16054267,0.95,0),n=he(13358822,0.95,0),i=he(9418457,0.6,0),s=he(1053468,0.4,0),a=Xn(1.85,e,0,0,0);a.scale.set(1,1.2,0.92),t.add(a);let r=Xn(1.25,n,0,-0.35,0.95);r.scale.set(1,1.15,0.55),t.add(r),t.add(Xn(1.12,e,0,2.55,0));let o=Xn(0.55,i,0,2.3,0.85);o.scale.set(1.15,0.75,0.8),t.add(o),t.add(Xn(0.13,s,-0.38,2.78,0.98)),t.add(Xn(0.13,s,0.38,2.78,0.98)),t.add(xn(0.34,0.1,0.1,s,0,2.18,1.32));for(let l of[-1,1]){let c=Jr(0.22,0.85,he(14272931,0.7,0),l*0.82,3.55,0);c.rotation.z=-l*0.5,t.add(c);let h=jn(0.42,0.34,2.7,e,l*2.05,0.35,0.1);h.rotation.z=l*0.5,t.add(h),t.add(Xn(0.48,i,l*2.75,-0.75,0.15));let d=jn(0.5,0.42,1.5,e,l*0.85,-2.35,0);t.add(d),t.add(xn(0.95,0.42,1.5,i,l*0.85,-3.05,0.3))}return t}function mU(){let t=new nn,e=he(1317422,0.35,0.55),n=he(1976906,0.3,0.6),i=he(16756768,0.3,0.9),s=he(731955,0.4,0.2,58879,1.4);t.add(xn(4.6,0.55,4.6,e,0,0,0)),t.add(xn(3.7,0.22,3.7,n,0,0.38,0)),t.add(xn(2.2,0.1,0.7,s,0,0.52,0.6)),t.add(xn(1.4,0.1,0.45,s,0,0.52,-0.55)),t.add(Xn(0.16,i,-1.85,0.52,-1.85,10,8));for(let a=0;a<6;a++){let r=-2+a*0.8;t.add(xn(0.34,0.3,0.9,i,r,-0.05,2.65)),t.add(xn(0.34,0.3,0.9,i,r,-0.05,-2.65)),t.add(xn(0.9,0.3,0.34,i,2.65,-0.05,r)),t.add(xn(0.9,0.3,0.34,i,-2.65,-0.05,r))}return t.rotation.x=0.5,t}function gU(){let t=new nn,e=he(16765471,0.5,0),n=he(16103424,0.55,0),i=new Ht(new fs(2.3,0.62,14,28,Math.PI*0.95),e);i.rotation.z=Math.PI*0.78,t.add(i);let s=new Ht(new fs(2.3,0.4,12,24,Math.PI*0.9),n);s.rotation.z=Math.PI*0.8,s.position.z=0.35,s.scale.setScalar(0.92),t.add(s);let a=Jr(0.3,0.8,he(5978650,0.8,0),2.55,1.15,0);a.rotation.z=-0.9,t.add(a);let r=jn(0.16,0.22,0.8,he(8034862,0.8,0),-2.3,1.35,0,8);return r.rotation.z=0.7,t.add(r),t}function vU(){let t=new nn,e=he(15922681,0.35,0.25),n=he(15086377,0.45,0.1),i=he(731955,0.15,0.4,58879,1.2),s=jn(0.95,0.95,3.6,e,0,0,0,22);t.add(s),t.add(Jr(0.95,1.7,n,0,2.65,0,22));let a=Xn(0.42,i,0,1.05,0.82,16,12);a.scale.set(1,1,0.45),t.add(a),t.add(jn(0.97,0.97,0.5,n,0,-1.55,0,22));for(let o=0;o<3;o++){let l=o/3*Math.PI*2,c=xn(0.18,1.5,1,n,Math.sin(l)*1.15,-1.7,Math.cos(l)*1.15);c.rotation.y=l,t.add(c)}let r=Jr(0.55,1.5,he(16742912,0.5,0,16734720,1.6),0,-2.9,0);return r.rotation.x=Math.PI,t.add(r),t.rotation.z=0.7,t.rotation.x=0.25,t}function yU(){let t=new nn,e=he(2071893,0.8,0),n=he(1540678,0.8,0);t.add(jn(0.85,0.95,4.6,e,0,0.4,0,16)),t.add(Xn(0.85,e,0,2.7,0,16,12));for(let i of[-1,1]){let s=jn(0.36,0.36,1.9,n,i*1.65,1.15,0,12);t.add(s);let a=jn(0.36,0.36,1,n,i*1.2,0.35,0,12);a.rotation.z=Math.PI/2,t.add(a),t.add(Xn(0.36,n,i*1.65,2.1,0,12,10))}return t.add(Xn(0.3,he(16740261,0.6,0),0,3.35,0,12,10)),t.add(xn(1.7,0.5,1.7,he(11818285,0.85,0),0,-2.05,0)),t}function _U(){let t=new nn,e=he(3817810,0.5,0.4),n=he(404019,0.2,0.2,58879,1.1);t.add(xn(4.4,3.3,2.4,e,0,0,0)),t.add(xn(3.1,2.3,0.15,n,-0.35,0.1,1.25));for(let i of[0.75,0.05]){let s=jn(0.2,0.2,0.25,he(14147305,0.4,0.5),1.65,i,1.2,14);s.rotation.x=Math.PI/2,t.add(s)}for(let i of[-1,1]){let s=jn(0.045,0.045,3,he(12174548,0.3,0.9),i*0.8,2.9,0,8);s.rotation.z=-i*0.55,t.add(s),t.add(jn(0.09,0.09,1,e,i*1.5,-2.05,0,8))}return t}function xU(){let t=new nn,e=he(43205,0.3,0.1),n=he(3809552,0.35,0),i=new Ht(new Xr(1.45,1.15,2.9,24,1,!0),e);t.add(i),t.add(jn(1.15,1.15,0.2,e,0,-1.4,0,24));let s=jn(1.38,1.38,0.08,n,0,1.32,0,24);t.add(s);let a=new Ht(new fs(0.95,0.22,12,24,Math.PI),e);a.position.set(1.55,0,0),a.rotation.z=-Math.PI/2,t.add(a);let r=new Ht(new fs(0.4,0.07,8,20,Math.PI*1.3),he(16777215,0.5,0,16777215,0.5));return r.position.set(-0.3,2.1,0),r.rotation.z=0.6,t.add(r),t}function SU(){let t=new nn,e=he(16764703,0.55,0),n=he(16742912,0.55,0),i=he(1053468,0.4,0),s=Xn(1.6,e,0,0,0);s.scale.set(1.15,0.9,1.3),t.add(s),t.add(Xn(0.95,e,0,1.45,0.95));let a=Jr(0.42,0.85,n,0,1.3,1.95);a.rotation.x=Math.PI/2,a.scale.set(1.35,1,0.55),t.add(a),t.add(Xn(0.11,i,-0.36,1.72,1.68,10,8)),t.add(Xn(0.11,i,0.36,1.72,1.68,10,8));let r=Jr(0.55,1.1,e,0,0.55,-1.85);r.rotation.x=-Math.PI/2.6,t.add(r);let o=Xn(0.8,he(16103424,0.6,0),-1.55,0.15,-0.1);o.scale.set(0.35,0.7,1.1),t.add(o);let l=o.clone();return l.position.x=1.55,t.add(l),t}function bU(){let t=new nn,e=he(16734751,0.6,0),n=he(16119802,0.5,0);return t.add(xn(2.6,0.3,2.6,e,0,-1.85,0)),t.add(Jr(1.15,3.9,e,0,0.25,0,22)),t.add(jn(0.62,0.78,0.7,n,0,0.35,0,22)),t.add(jn(0.88,1,0.55,n,0,-0.95,0,22)),t}var Hd=[{label:"Giant Chair",radius:2.5,build:dU},{label:"Yeti",radius:2.7,build:pU},{label:"Mega Semiconductor",radius:2.9,build:mU},{label:"Giant Banana",radius:2.6,build:gU},{label:"Rocket",radius:2.4,build:vU},{label:"Saguaro Cactus",radius:2.4,build:yU},{label:"Retro TV",radius:2.8,build:_U},{label:"Coffee Mug",radius:2.3,build:xU},{label:"Rubber Duck",radius:2.5,build:SU},{label:"Traffic Cone",radius:2.2,build:bU}];var fn={x:12.5,yMin:0.4,yMax:12.2},vi=6.3,MU=500,Gd=-235,Xe=(t,e,n)=>Math.min(n,Math.max(e,t)),$i=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),ET=()=>Math.random()+Math.random()-1,TT="minefield-flyer:best-score";function Vd(){try{let t=window.localStorage.getItem(TT),e=t==null?0:Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function sy(t){let e=Math.max(Vd(),Math.floor(t));try{if(e>0)window.localStorage.setItem(TT,String(e))}catch{}return e}class ay{value;vel=0;constructor(t){this.value=t}snap(t){this.value=t,this.vel=0}update(t,e,n){let i=2/Math.max(e,0.0001),s=i*n,a=1/(1+s+0.48*s*s+0.235*s*s*s),r=this.value-t,o=(this.vel+i*r)*n;return this.vel=(this.vel-i*o)*a,this.value=t+(r+o)*a,this.value}}function kd({label:t,glyph:e,onPress:n,onRelease:i}){let s=Us(!1),a=()=>{if(s.current)return;s.current=!0,n()},r=()=>{if(!s.current)return;s.current=!1,i()};return Ut("button",{type:"button","aria-label":t,className:"flex h-14 items-center justify-center border border-[#00e5ff]/40 bg-[#0e1226]/70 text-lg text-[#00e5ff] [touch-action:none] active:bg-[#00e5ff]/30",onPointerDown:(o)=>{o.preventDefault();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}a()},onPointerUp:r,onPointerCancel:r,onLostPointerCapture:r,onTouchStart:a,onTouchEnd:r,onTouchCancel:r,onContextMenu:(o)=>o.preventDefault(),children:e})}function EU(){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");if(e){let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(0.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new wd(t)}function wT(){let[t,e]=Bn("ready"),[n,i]=Bn({score:0,section:1,speed:0,distance:0}),[s,a]=Bn(""),[r,o]=Bn(null),[l,c]=Bn(0),[h,d]=Bn(!1),[u,p]=Bn(!1),[y,S]=Bn(""),[g,f]=Bn(null),m=Us(null),_=Us("ready");_.current=t;let x=Us(!1);x.current=u;let[T,A]=Bn(()=>Vd()),v=hp({queryKey:["scores"],queryFn:()=>iy.getScores({}),retry:!1}),M=Math.max(v.data?.best??0,T),R=v.data?.top??[],O=v.data?.best??0;xi(()=>{if(O>T)A(sy(O))},[O,T]);let C=fp({mutationFn:async(ct)=>await iy.submitScore(ct),onSuccess:(ct,q)=>{let at=Math.max(T,Vd());A(sy(Math.max(q.score,ct.best))),f({score:q.score,distance:q.distance,section:q.section,isBest:ct.isBest&&q.score>at})},onError:(ct,q)=>{let at=Math.max(Vd(),T,v.data?.best??0);A(sy(q.score)),f({score:q.score,distance:q.distance,section:q.section,isBest:q.score>at})}}),G=Us(C.mutate);G.current=C.mutate;let W=Us({keys:new Set,btn:{left:!1,right:!1,up:!1,down:!1},nudgeX:0,nudgeY:0,dragVX:0,dragVY:0,mouseTarget:null,mode:"keys"}),N=Us(null),K=()=>N.current?.start(),tt=()=>N.current?.togglePause(),z=(ct,q)=>{W.current.btn[ct]=q},ft=(ct,q)=>{W.current.nudgeX+=ct,W.current.nudgeY+=q},Q=(ct)=>{if(W.current.mode="keys",z(ct,!0),ct==="left")ft(-1.1,0),W.current.dragVX-=3;if(ct==="right")ft(1.1,0),W.current.dragVX+=3;if(ct==="up")ft(0,1.1),W.current.dragVY+=3;if(ct==="down")ft(0,-1.1),W.current.dragVY-=3};xi(()=>{let ct=m.current;if(!ct)return;let q=ct,at;try{at=new ey({antialias:!0,powerPreference:"high-performance"})}catch(k){S("WebGL could not start on this device.");return}at.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),at.toneMapping=cu,at.toneMappingExposure=1.05,at.shadowMap.enabled=!1,q.appendChild(at.domElement),at.domElement.style.display="block",at.domElement.style.width="100%",at.domElement.style.height="100%",at.domElement.style.touchAction="none";let gt=new wl,It=new te(460058);gt.background=It;let Ft=new mu(656928,0.0078);gt.fog=Ft;let Ct=new Rl(at);gt.environment=Ct.fromScene(new ny,0.04).texture;let ie=new si(68,1,0.1,700),Bt=new nn;Bt.add(ie),gt.add(Bt);let $t=1.4;Bt.position.set(0,5.5,$t),gt.add(new Od(8952251,0.85));let Le=new xu(16777215,1.7);Le.position.set(6,12,8),gt.add(Le);let re=new xu(58879,0.7);re.position.set(-8,4,-10),gt.add(re);let qe=new Al(12577279,22,55,1.6);qe.position.set(0,0.6,-4),Bt.add(qe);let ee=new nn,On=new Ji({color:4876456,roughness:0.38,metalness:0.65,emissive:1715277,emissiveIntensity:0.85}),qn=new Ji({color:3032176,roughness:0.45,metalness:0.65,emissive:1056570,emissiveIntensity:0.8}),Ye=new gi({color:58879}),an=new Ht(new nr(0.52,3.6,8),On);an.rotation.x=-Math.PI/2,an.scale.y=1,an.scale.x=1,ee.add(an);let An=new Ht(new pa(0.34,16,12),new Ji({color:928317,roughness:0.15,metalness:0.4,emissive:22635,emissiveIntensity:0.7}));An.scale.set(0.85,0.62,1.7),An.position.set(0,0.3,0.35),ee.add(An);let In=new Ht(new sn(0.09,0.05,1.9),Ye);In.position.set(0,0.34,-0.55),ee.add(In);for(let k of[-1,1]){let B=new Ht(new sn(1.95,0.09,1.2),On);B.position.set(k*1.12,-0.06,0.72),B.rotation.y=-k*0.38,B.rotation.z=k*0.08,ee.add(B);let xt=new Ht(new sn(1.75,0.06,0.2),Ye);xt.position.set(k*1.12,0.02,0.95),xt.rotation.y=-k*0.38,ee.add(xt);let Gt=new Ht(new sn(0.34,0.11,0.24),new gi({color:k<0?16722541:58879}));Gt.position.set(k*1.98,0.06,1.32),ee.add(Gt);let Nt=new Ht(new sn(0.07,0.55,0.6),qn);Nt.position.set(k*0.32,0.32,1.35),Nt.rotation.z=-k*0.35,ee.add(Nt)}let ai=new Ht(new yu(0.44,8),qn);ai.position.set(0,0,1.81),ee.add(ai);let U=new Ht(new pa(0.24,14,10),new gi({color:10219263,transparent:!0,opacity:0.95}));U.position.set(0,0,1.86),ee.add(U);let Pn=new Ht(new nr(0.27,1.7,12,1,!0),new gi({color:47321,transparent:!0,opacity:0.34,blending:Hr,depthWrite:!1,side:Zi}));Pn.rotation.x=Math.PI/2,Pn.position.set(0,0,2.55),ee.add(Pn),ee.position.set(0,-2.15,-5.6),ee.scale.setScalar(0.38),Bt.add(ee);let oe=new nn;oe.position.set(0,vi,0),gt.add(oe);let rn={uTime:{value:0}},bt=new Ht(new qr(1600,900),new ds({uniforms:rn,depthWrite:!1,fog:!1,vertexShader:`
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
          }`}));bt.position.set(0,vi,-398),gt.add(bt);function Me(k,B){let xt=[];for(let Nt=-18;Nt<=18;Nt+=3)xt.push(Nt,0,8,Nt,0,-384);for(let Nt=8;Nt>=-384;Nt-=3)xt.push(-18,0,Nt,18,0,Nt);let Gt=new _n;return Gt.setAttribute("position",new En(new Float32Array(xt),3)),new Ed(Gt,new vu({color:k,transparent:!0,opacity:B}))}let Pt=Me(1788531,0.34);Pt.position.y=-2.6-vi,oe.add(Pt);let Vt=Me(5709629,0.24);Vt.position.y=15.4-vi,oe.add(Vt);let Rn=Pt.material,w=Vt.material,b=new gi({color:949657});for(let k of[-1,1]){let B=new Ht(new sn(0.28,0.28,400),b);B.position.set(k*14.6,-2.4-vi,-192),oe.add(B);let xt=new Ht(new sn(0.22,0.22,400),b);xt.position.set(k*14.6,15.2-vi,-192),oe.add(xt)}let P=[];for(let k=0;k<8;k++){let B=new gi({color:58879,transparent:!0,opacity:0.26,depthWrite:!1}),xt=new Ht(new fs(9.5,0.07,8,72),B);xt.scale.set(1.38,0.82,1),xt.position.set(0,0.1,-36-k*48),oe.add(xt),P.push({mesh:xt,mat:B,phase:k*0.9})}let rt=EU(),et=420,ut=new Float32Array(et*3),dt=new Float32Array(et*3),V=new te;for(let k=0;k<et;k++)ut[k*3]=(Math.random()-0.5)*240,ut[k*3+1]=Math.random()*100-20,ut[k*3+2]=-Math.random()*380+6,V.setHSL(0.52+Math.random()*0.42,0.65,0.72+Math.random()*0.22),dt[k*3]=V.r,dt[k*3+1]=V.g,dt[k*3+2]=V.b;let j=new _n;j.setAttribute("position",new En(ut,3)),j.setAttribute("color",new En(dt,3));let pt=new tr({size:1.15,map:rt,transparent:!0,opacity:0.75,depthWrite:!1,vertexColors:!0}),D=new Wr(j,pt);gt.add(D);let J=300,Z=new Float32Array(J*3),ot=new Float32Array(J*3),ht=new Float32Array(J);for(let k=0;k<J;k++)Z[k*3]=(Math.random()-0.5)*34,Z[k*3+1]=-2+Math.random()*18,Z[k*3+2]=-Math.random()*270+6,V.setHSL(Math.random(),0.8,0.68),ot[k*3]=V.r,ot[k*3+1]=V.g,ot[k*3+2]=V.b,ht[k]=0.75+Math.random()*0.5;let mt=new _n;mt.setAttribute("position",new En(Z,3)),mt.setAttribute("color",new En(ot,3));let Ot=new tr({size:0.5,map:rt,transparent:!0,opacity:0.5,depthWrite:!1,vertexColors:!0,blending:Hr}),Lt=new Wr(mt,Ot);gt.add(Lt);let _t=240,At=new Float32Array(_t*3),Qt=new Float32Array(_t*3),St=new Float32Array(_t*3),me=new Float32Array(_t*3),Ze=new Float32Array(_t);for(let k=0;k<_t;k++)At[k*3+1]=-999;let $n=new _n;$n.setAttribute("position",new En(At,3)),$n.setAttribute("color",new En(Qt,3));let Dl=new Wr($n,new tr({size:0.42,map:rt,transparent:!0,opacity:0.85,depthWrite:!1,vertexColors:!0,blending:Hr}));gt.add(Dl);let Ll=0,jr=0,ma=1,ps=[],$r=new gi({color:58879}),Ul=new gi({color:16756768});function wu(k,B){let xt=new nn,Gt=B?Ul:$r,Nt=B?0.55:0.3,Wt=new Ht(new sn(29.6,Nt,Nt),Gt);Wt.position.y=8.55;let Oe=new Ht(new sn(29.6,Nt,Nt),Gt);Oe.position.y=-8.55;let Te=new Ht(new sn(Nt,17.4,Nt),Gt);Te.position.x=-14.8;let we=new Ht(new sn(Nt,17.4,Nt),Gt);return we.position.x=14.8,xt.add(Wt,Oe,Te,we),xt.position.set(0,6.4-vi,k),oe.add(xt),{group:xt,passed:!1}}for(let k=0;k<6;k++)ps.push(wu(-48-k*72,k===3));let ri=[],Au=new pa(1,10,8);function Ru(k,B,xt){let Gt=Math.abs(xt)/Math.max(Xt,1),Nt=ze*Math.sin(se+Sn*Gt),Wt=k,Oe=B-vi,Te=Math.cos(-Nt),we=Math.sin(-Nt);return{ax:Wt*Te-Oe*we,ay:Wt*we+Oe*Te}}function oi(k,B){let xt=B?.hunter??!1,Gt=Math.floor(Math.random()*Hd.length),Nt=Hd[Gt]??Hd[0];if(!Nt)return;let Wt=Nt.build(),Oe=[];Wt.traverse((Fn)=>{if(Fn instanceof Ht)(Array.isArray(Fn.material)?Fn.material:[Fn.material]).forEach((va)=>{if(va instanceof Ji)va.transparent=!0,va.opacity=0,Oe.push(va)})});let Te=xt?1:0.8+Math.random()*0.35,we,ln,ns=0,Bu=0;if(xt){let Fn=Math.random()*Math.PI*2;ns=Xe(Y.x+Math.cos(Fn)*7,-fn.x,fn.x),Bu=Xe(Y.y+Math.sin(Fn)*7,fn.yMin,fn.yMax),we=ns,ln=Bu-vi}else if(B?.targetX!==void 0&&B?.targetY!==void 0){let Fn=Ru(Xe(B.targetX,-10.5,10.5),Xe(B.targetY,1.2,11),k);we=Fn.ax,ln=Fn.ay}else{we=(Math.random()*2-1)*10.5,ln=1.2+Math.random()*9.8-vi;let Fn=ri[ri.length-1];if(Fn&&Math.abs(Fn.ax-we)<4.5&&Math.abs(Fn.ay-ln)<4.5)we=we>0?we-7:we+7}Wt.position.set(we,vi+ln,k),Wt.rotation.y=Math.random()*Math.PI*2,Wt.scale.setScalar(0.15),gt.add(Wt);let io=new Ht(Au,new gi({color:xt?16722474:58879,wireframe:!0,transparent:!0,opacity:0.5}));io.scale.setScalar(Nt.radius*1.25),io.position.copy(Wt.position),gt.add(io);let so=new Ht(new fs(Nt.radius*1.5,xt?0.11:0.07,8,48),new gi({color:xt?16722474:16722541,transparent:!0,opacity:0.75}));if(so.position.copy(Wt.position),gt.add(so),ri.push({group:Wt,wire:io,ring:so,mats:Oe,t:0,radius:Nt.radius*Te,label:xt?"HUNTER":Nt.label,passed:!1,spin:(Math.random()-0.5)*0.26,baseScale:Te,wobbleSeed:Math.random()*100,ax:we,ay:ln,hunter:xt,hx:ns,hy:Bu,hvx:0,hvy:0}),xt)o({label:"HUNTER — MOVE!",key:Date.now()+Math.random(),hunter:xt}),yt();else Rt()}function Cu(k){let B=Math.max(4.6,9-Jt*0.5),xt=Y.x+ET()*B,Gt=Y.y+ET()*B;if(oi(k,{targetX:xt,targetY:Gt}),Jt>=3&&Math.random()<0.14+Jt*0.015){let Nt=Math.random()*Math.PI*2,Wt=7.5+Math.random()*2.5;oi(k-34,{targetX:xt+Math.cos(Nt)*Wt,targetY:Gt+Math.sin(Nt)*Wt})}}function to(k){gt.remove(k.group),gt.remove(k.wire),gt.remove(k.ring),k.group.traverse((B)=>{if(B instanceof Ht)B.geometry.dispose(),(Array.isArray(B.material)?B.material:[B.material]).forEach((Gt)=>Gt.dispose())}),k.wire.material.dispose(),k.ring.material.dispose(),k.ring.geometry.dispose()}let ir=[];function Nu(k,B){let Gt=new Float32Array(270),Nt=new Float32Array(270);for(let Te=0;Te<90;Te++){Gt[Te*3]=k.x,Gt[Te*3+1]=k.y,Gt[Te*3+2]=k.z;let we=Math.random()*Math.PI*2,ln=Math.acos(2*Math.random()-1),ns=4+Math.random()*10;Nt[Te*3]=Math.sin(ln)*Math.cos(we)*ns,Nt[Te*3+1]=Math.sin(ln)*Math.sin(we)*ns,Nt[Te*3+2]=Math.cos(ln)*ns}let Wt=new _n;Wt.setAttribute("position",new En(Gt,3));let Oe=new Wr(Wt,new tr({size:0.55,map:rt,transparent:!0,opacity:1,depthWrite:!1,color:B}));gt.add(Oe),ir.push({points:Oe,vel:Nt,life:1})}let Ee=null,yi=null,_i=null,E=null;function L(){try{if(!Ee){let k=window.AudioContext||window.webkitAudioContext;if(!k)return;Ee=new k,yi=Ee.createGain(),yi.gain.value=x.current?0:0.9,yi.connect(Ee.destination)}if(Ee.state==="suspended")Ee.resume()}catch{}}function X(){if(!Ee||!yi||_i)return;try{_i=Ee.createOscillator(),_i.type="sine",_i.frequency.value=46;let k=Ee.createBiquadFilter();k.type="lowpass",k.frequency.value=180,E=Ee.createGain(),E.gain.value=0.022,_i.connect(k),k.connect(E),E.connect(yi),_i.start()}catch{}}function I(){try{_i?.stop()}catch{}_i=null,E=null}function F(k,B,xt,Gt,Nt){if(!Ee||!yi)return;try{let Wt=Ee.createOscillator(),Oe=Ee.createGain();Wt.type=Gt,Wt.frequency.setValueAtTime(k,Ee.currentTime),Wt.frequency.exponentialRampToValueAtTime(Math.max(B,1),Ee.currentTime+xt),Oe.gain.setValueAtTime(Nt,Ee.currentTime),Oe.gain.exponentialRampToValueAtTime(0.001,Ee.currentTime+xt),Wt.connect(Oe),Oe.connect(yi),Wt.start(),Wt.stop(Ee.currentTime+xt)}catch{}}function vt(k,B,xt){if(!Ee||!yi)return;try{let Gt=Math.floor(Ee.sampleRate*k),Nt=Ee.createBuffer(1,Gt,Ee.sampleRate),Wt=Nt.getChannelData(0);for(let ln=0;ln<Gt;ln++)Wt[ln]=(Math.random()*2-1)*(1-ln/Gt);let Oe=Ee.createBufferSource();Oe.buffer=Nt;let Te=Ee.createBiquadFilter();Te.type="bandpass",Te.frequency.value=xt;let we=Ee.createGain();we.gain.value=B,Oe.connect(Te),Te.connect(we),we.connect(yi),Oe.start()}catch{}}function Rt(){F(880,330,0.45,"sine",0.022)}function yt(){F(660,660,0.16,"sine",0.06),setTimeout(()=>F(660,660,0.16,"sine",0.06),200)}function Et(){vt(0.3,0.08,700)}function Dt(){F(523,523,0.16,"sine",0.04),setTimeout(()=>F(784,784,0.24,"sine",0.04),140)}function Kt(){vt(0.6,0.32,200),F(140,40,0.6,"sine",0.22)}let kt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Y={x:0,y:5.5,vx:0,vy:0},Xt=0,ve=0,_e=0,Jt=1,on=0,wt=0,Qe=0,qt=0,ts=0,dn=!1,ms=null,li=0,Li=0,se=0,ze=0,Sn=0.26,Ue=0,Je=5.5,ti=0,ga=0,ry=new ay(0),oy=new ay(5.5),Du=0,Lu=window.innerWidth<window.innerHeight?92:68,Uu=0,Ou=0,Iu=0;function Wd(k,B=1600){if(a(k),ms)clearTimeout(ms);ms=setTimeout(()=>a(""),B)}function RT(){for(let k of[...ri])to(k);ri.length=0,Y.x=0,Y.y=5.5,Y.vx=0,Y.vy=0,Xt=19,ve=0,_e=0,Jt=1,on=0,wt=0,Qe=0,dn=!1,li=0,Li=0,se=0,ze=0,Sn=0.26,Ue=0,Je=5.5,ti=0,ga=8,ry.snap(0),oy.snap(5.5),Du=0,Uu=0,Ou=0,Iu=0,ee.visible=!0,ee.position.set(0,-2.15,-5.6),ee.rotation.set(0,0,0),W.current.mouseTarget=null,W.current.mode="keys",W.current.keys.clear(),W.current.btn={left:!1,right:!1,up:!1,down:!1},W.current.nudgeX=0,W.current.nudgeY=0,W.current.dragVX=0,W.current.dragVY=0;for(let k=0;k<3;k++)oi(-95-k*68);i({score:0,section:1,speed:Math.round(Xt*3.6),distance:0}),f(null)}function Xd(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(L(),yi&&Ee)yi.gain.value=x.current?0:0.9;RT(),_.current="playing",e("playing"),X(),Wd("SECTION 1 — DRIFT IN",1400)}function ly(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(_.current==="playing")_.current="paused",e("paused"),I();else if(_.current==="paused")L(),_.current="playing",e("playing"),X()}N.current={start:Xd,togglePause:ly};function cy(k){let B=W.current;if(B.mode==="mouse"&&B.mouseTarget){let Oe=Xe((B.mouseTarget.x-Y.x)*4.2,-24,24),Te=Xe((B.mouseTarget.y-Y.y)*4.2,-24,24);Y.vx=$i(Y.vx,Oe,6.5,k),Y.vy=$i(Y.vy,Te,6.5,k)}else{if(B.keys.has("a")||B.keys.has("arrowleft")||B.btn.left)Y.vx-=82*k;if(B.keys.has("d")||B.keys.has("arrowright")||B.btn.right)Y.vx+=82*k;if(B.keys.has("w")||B.keys.has("arrowup")||B.btn.up)Y.vy+=82*k;if(B.keys.has("s")||B.keys.has("arrowdown")||B.btn.down)Y.vy-=82*k;Y.vx*=Math.exp(-2.9*k),Y.vy*=Math.exp(-2.9*k)}Y.vx+=Xe(B.dragVX,-26,26),Y.vy+=Xe(B.dragVY,-26,26),B.dragVX=0,B.dragVY=0;let xt=1-Math.exp(-16*k);if(Y.x+=B.nudgeX*xt,Y.y+=B.nudgeY*xt,B.nudgeX*=1-xt,B.nudgeY*=1-xt,Math.abs(B.nudgeX)<0.001)B.nudgeX=0;if(Math.abs(B.nudgeY)<0.001)B.nudgeY=0;let Gt=Y.x,Nt=Y.y-vi,Wt=Math.hypot(Gt,Nt);if(Wt>0.01&&_.current==="playing"){let Oe=Xe((Math.abs(Gt)-6.5)/6,0,1),Te=Xe((Math.abs(Nt)-2.8)/3.1,0,1),we=Math.max(Oe,Te),ln=Li*Wt*we*we;Y.x+=-Nt/Wt*ln*k,Y.y+=Gt/Wt*ln*k}if(Y.x+=Y.vx*k,Y.y+=Y.vy*k,Y.x<-fn.x)Y.x=-fn.x,Y.vx=Math.abs(Y.vx)*0.18;if(Y.x>fn.x)Y.x=fn.x,Y.vx=-Math.abs(Y.vx)*0.18;if(Y.y<fn.yMin)Y.y=fn.yMin,Y.vy=Math.abs(Y.vy)*0.18;if(Y.y>fn.yMax)Y.y=fn.yMax,Y.vy=-Math.abs(Y.vy)*0.18}function CT(k){Nu(k.group.position.clone(),16734762),Nu(NT(),58879),ee.visible=!1,Kt(),I(),Qe=kt?0.08:0.32,d(!0),setTimeout(()=>d(!1),160),_.current="over",e("over");let B=Math.floor(ve)+_e;if(i({score:B,section:Jt,speed:0,distance:Math.floor(ve)}),!dn&&B>0)dn=!0,G.current({score:B,distance:Math.floor(ve),section:Jt});else if(B<=0)f({score:0,distance:0,section:1,isBest:!1})}function NT(){return new H(Y.x,Y.y,0)}let uy=(k)=>{let xt={ArrowLeft:"arrowleft",ArrowRight:"arrowright",ArrowUp:"arrowup",ArrowDown:"arrowdown",KeyA:"a",KeyD:"d",KeyW:"w",KeyS:"s",Space:" ",Enter:"enter",KeyP:"p"}[k.code];if(xt)return xt;let Gt=k.key.toLowerCase();return{left:"arrowleft",right:"arrowright",up:"arrowup",down:"arrowdown",spacebar:" "}[Gt]??Gt},DT=["a","d","w","s","arrowup","arrowdown","arrowleft","arrowright"],hy=(k)=>{let B=uy(k);if(B.startsWith("arrow")||B===" ")k.preventDefault(),k.stopPropagation();if(W.current.keys.add(B),DT.includes(B)){if(W.current.mode="keys",!k.repeat&&_.current!=="paused"&&_.current!=="over"){let xt=W.current;if(B==="a"||B==="arrowleft")xt.nudgeX-=0.55,xt.dragVX-=2.6;if(B==="d"||B==="arrowright")xt.nudgeX+=0.55,xt.dragVX+=2.6;if(B==="w"||B==="arrowup")xt.nudgeY+=0.55,xt.dragVY+=2.6;if(B==="s"||B==="arrowdown")xt.nudgeY-=0.55,xt.dragVY-=2.6}}if(B===" "&&_.current!=="playing")Xd();if(B==="p")ly();if(B==="enter"&&_.current!=="playing")Xd()},fy=(k)=>{W.current.keys.delete(uy(k))};window.addEventListener("keydown",hy,!0),window.addEventListener("keyup",fy,!0);function LT(){let k=q.clientHeight||window.innerHeight;return 30*Math.tan(Cv.degToRad(ie.fov)/2)/Math.max(k,1)*1.25}function dy(k,B){let xt=LT();W.current.mode="drag",W.current.nudgeX+=k*xt,W.current.nudgeY+=-B*xt,W.current.dragVX+=k*xt*3,W.current.dragVY+=-B*xt*3}let py=(k)=>k instanceof Element&&k.closest("button")!=null,es=null,eo=0,no=0,my=(k)=>{if(L(),py(k.target)||es==="touch")return;es="pointer",eo=k.clientX,no=k.clientY},gy=(k)=>{if(es==="pointer"){let B=k.clientX-eo,xt=k.clientY-no;eo=k.clientX,no=k.clientY,dy(B,xt);return}if(k.pointerType==="mouse"&&k.buttons===0&&_.current==="playing"){let B=q.clientWidth||window.innerWidth,xt=q.clientHeight||window.innerHeight,Gt=k.clientX/Math.max(B,1)*2-1,Nt=-(k.clientY/Math.max(xt,1)*2-1);W.current.mouseTarget={x:Xe(Gt*fn.x*1.05,-fn.x,fn.x),y:Xe(vi+Nt*5.6,fn.yMin,fn.yMax)},W.current.mode="mouse"}},Pu=()=>{if(es==="pointer")es=null};window.addEventListener("pointerdown",my),window.addEventListener("pointermove",gy),window.addEventListener("pointerup",Pu),window.addEventListener("pointercancel",Pu);let Ol=null,vy=(k)=>{if(L(),es!==null||py(k.target))return;let B=k.changedTouches[0];if(!B)return;es="touch",Ol=B.identifier,eo=B.clientX,no=B.clientY},yy=(k)=>{if(es!=="touch")return;for(let B=0;B<k.changedTouches.length;B++){let xt=k.changedTouches[B];if(!xt||xt.identifier!==Ol)continue;if(_.current==="playing")k.preventDefault();dy(xt.clientX-eo,xt.clientY-no),eo=xt.clientX,no=xt.clientY}},Fu=(k)=>{if(es!=="touch")return;for(let B=0;B<k.changedTouches.length;B++)if(k.changedTouches[B]?.identifier===Ol)es=null,Ol=null};window.addEventListener("touchstart",vy,{passive:!0}),window.addEventListener("touchmove",yy,{passive:!1}),window.addEventListener("touchend",Fu),window.addEventListener("touchcancel",Fu);let _y=()=>{es=null,Ol=null,W.current.keys.clear(),W.current.btn={left:!1,right:!1,up:!1,down:!1}};window.addEventListener("blur",_y);let xy=(k)=>{S(k.message||"Something glitched in the render loop.")};window.addEventListener("error",xy);function Sy(){let k=q.clientWidth||window.innerWidth,B=q.clientHeight||window.innerHeight;at.setSize(k,B),ie.aspect=k/B,ie.updateProjectionMatrix()}Sy();let by=new ResizeObserver(Sy);if(by.observe(q),document.fonts)document.fonts.load("700 20px Orbitron").catch(()=>{return});oi(-110),oi(-190);let qd=0,My=performance.now();function Ey(k){try{let B=Math.min((k-My)/1000,0.05);My=k,qt+=B;let xt=_.current,Gt=xt==="playing",Nt=Gt?Xt:xt==="ready"?6:xt==="over"?Xt*0.1:0,Wt=kt?0.72:0.72+Math.sin(qt*0.055)*0.13;if(rn.uTime.value=kt?0:qt,It.setHSL(Wt,0.7,0.032),Ft.color.setHSL(Wt,0.65,0.045),Rn.color.setHSL((Wt-0.18+1)%1,0.75,0.32),w.color.setHSL((Wt+0.12)%1,0.7,0.3),b.color.setHSL((Wt-0.2+1)%1,0.85,0.42),$r.color.setHSL((Wt-0.2+1)%1,0.9,0.55),Ul.color.setHSL(0.09+Math.sin(qt*0.055)*0.03,0.95,0.55),Ye.color.setHSL((Wt-0.2+1)%1,0.95,0.62),re.color.setHSL((Wt-0.1+1)%1,0.85,0.6),pt.opacity=0.62+Math.sin(qt*0.7)*0.14,Ot.opacity=0.42+Math.sin(qt*0.9+1.7)*0.12,Gt){let Mt=Math.min(0.13+ve*0.000055+(Jt-1)*0.028,0.33)*(kt?0.4:1);ze=$i(ze,Mt,0.2,B),Sn=Math.min(0.26+(Jt-1)*0.02,0.42),se+=Sn*B}else if(xt==="ready")ze=$i(ze,kt?0:0.045,0.4,B),Sn=0.22,se+=Sn*B;li=ze*Math.sin(se),Li=ze*Math.cos(se)*Sn,oe.rotation.z=li;let Oe=Math.cos(li),Te=Math.sin(li);if(Gt){Xt=Math.min(19+ve*0.0055+(Jt-1)*1.1,52),ve+=Nt*B*1.7,wt+=Nt*B,on+=Nt*B,ga=Math.max(0,ga-B);let Mt=Math.floor(ve/MU)+1;if(Mt!==Jt)Jt=Mt,Wd(`SECTION ${Jt} — KEEP DRIFTING`),Dt(),_e+=100,Cu(Gd);let st=Math.max(36,72-Jt*2.4-ve*0.0012);if(on>st){on=0;let bn=Math.min(0.24+Jt*0.04,0.55);if(Math.random()<bn)Cu(Gd);else oi(Gd);if(Jt>=4&&Math.random()<0.16)oi(Gd-58)}if(cy(B),Math.hypot(Y.x-Ue,Y.y-Je)>2.6)Ue=Y.x,Je=Y.y,ti=0;else if(ti+=B,ti>3.2&&ga<=0&&ve>150)ti=0,ga=9,Ue=Y.x,Je=Y.y,oi(-175,{hunter:!0}),Wd("⚠ HUNTER INBOUND — KEEP MOVING",1400);if(_i&&E&&Ee)_i.frequency.value=42+Xt*0.45,E.gain.value=0.018+Xt/52*0.016;if(ts+=B,ts>0.12)ts=0,i({score:Math.floor(ve)+_e,section:Jt,speed:Math.round(Xt*3.6),distance:Math.floor(ve)})}else if(xt==="ready")cy(B);let we=kt?0:Math.sin(qt*1.6)*(Gt?0.035:0.09);ee.position.set($i(ee.position.x,Xe(-Y.vx*0.012,-0.3,0.3),4,B),-2.15+we,-5.6),Uu=$i(Uu,Xe(-Y.vx*0.02,-0.55,0.55),4.5,B),Ou=$i(Ou,Xe(Y.vy*0.013,-0.3,0.3),4.5,B),Iu=$i(Iu,Xe(-Y.vx*0.01,-0.32,0.32),4.5,B),ee.rotation.set(Ou,Iu,Uu);let ln=(Gt?0.7+Xe((Xt-19)/33,0,1)*0.7:0.5)*(kt?1:1+Math.sin(qt*13)*0.06);Pn.scale.set(1,ln,1),U.scale.setScalar(0.9+ln*0.3),Pn.material.color.setHSL((Wt-0.2+1)%1,0.95,0.55);let ns=ie.aspect||1,io=(ns>=1.2?68:ns<=0.6?92:68+(1.2-ns)*40)+(Gt?Xe((Xt-19)/33,0,1)*4:0);if(Lu=$i(Lu,io,1.6,B),Math.abs(ie.fov-Lu)>0.01)ie.fov=Lu,ie.updateProjectionMatrix();Bt.position.x=ry.update(Y.x,0.2,B),Bt.position.y=oy.update(Y.y,0.2,B),Bt.position.z=$t,Du=$i(Du,Gt?Xe(-Y.vx*0.0045-Li*0.16,-0.18,0.18):0,3.5,B);let so=0,Fn=0,Yd=0;if(Qe>0)Qe=Math.max(0,Qe-B*1.1),so=(Math.random()-0.5)*Qe*0.5,Fn=(Math.random()-0.5)*Qe*0.5,Yd=(Math.random()-0.5)*Qe*0.08;if(Bt.position.x+=so,Bt.position.y+=Fn,ie.lookAt(Y.x+Y.vx*0.1,Y.y+Y.vy*0.06,-40),ie.rotateZ(Du+Yd),(Gt||xt==="ready")&&!kt){jr+=B*80;while(jr>=1){jr-=1,ma=-ma;let Mt=Ll;Ll=(Ll+1)%_t,At[Mt*3]=Bt.position.x+ma*0.75+ee.position.x,At[Mt*3+1]=Bt.position.y-2.11+we,At[Mt*3+2]=-3.7,me[Mt*3]=ma*0.5-Y.vx*0.12,me[Mt*3+1]=-0.5-Y.vy*0.1,me[Mt*3+2]=Nt*0.92+2.5,V.setHSL((Wt-0.2+(ma>0?0:0.35)+1)%1,0.95,0.62),St[Mt*3]=V.r,St[Mt*3+1]=V.g,St[Mt*3+2]=V.b,Ze[Mt]=1}}for(let Mt=0;Mt<_t;Mt++){if((Ze[Mt]??0)<=0)continue;Ze[Mt]=Math.max(0,(Ze[Mt]??0)-B*1.15);let st=Ze[Mt]??0;At[Mt*3]=(At[Mt*3]??0)+(me[Mt*3]??0)*B,At[Mt*3+1]=(At[Mt*3+1]??0)+(me[Mt*3+1]??0)*B,At[Mt*3+2]=(At[Mt*3+2]??0)+(me[Mt*3+2]??0)*B;let bn=st*st;if(Qt[Mt*3]=(St[Mt*3]??0)*bn,Qt[Mt*3+1]=(St[Mt*3+1]??0)*bn,Qt[Mt*3+2]=(St[Mt*3+2]??0)*bn,st<=0)At[Mt*3+1]=-999}$n.getAttribute("position").needsUpdate=!0,$n.getAttribute("color").needsUpdate=!0,Pt.position.z=wt%3,Vt.position.z=wt%3;let va=j.getAttribute("position");for(let Mt=0;Mt<et;Mt++){let st=va.getZ(Mt)+Nt*B*0.32;if(st>6)st-=386;va.setZ(Mt,st)}va.needsUpdate=!0;let Il=mt.getAttribute("position");for(let Mt=0;Mt<J;Mt++){let st=Il.getZ(Mt)+Nt*B*(ht[Mt]??1);if(st>6)st-=276,Il.setX(Mt,(Math.random()-0.5)*34),Il.setY(Mt,-2+Math.random()*18);Il.setZ(Mt,st)}Il.needsUpdate=!0;for(let Mt of P){if(Mt.mesh.position.z+=Nt*B,Mt.mesh.position.z>10)Mt.mesh.position.z-=384;let st=kt?1:1+Math.sin(qt*1.5+Mt.phase)*0.035;Mt.mesh.scale.set(1.38*st,0.82*st,1),Mt.mat.color.setHSL((Wt-0.08+Mt.phase*0.03+1)%1,0.9,0.58),Mt.mat.opacity=0.2+(kt?0:Math.sin(qt*1.5+Mt.phase)*0.08)}for(let Mt of ps)if(Mt.group.position.z+=Nt*B,Mt.group.position.z>12.5)Mt.group.position.z-=432,Mt.passed=!1;for(let Mt=ri.length-1;Mt>=0;Mt--){let st=ri[Mt];if(!st)continue;if(st.group.position.z+=Nt*B,st.group.rotation.y+=st.spin*B,st.hunter){if(Gt&&st.group.position.z<0){let xe=Xe(-st.group.position.z/80,0.12,1),Cn=Math.min(4+Jt*0.25,7),Pl=Y.x+Y.vx*0.3,zu=Y.y+Y.vy*0.3;st.hvx=$i(st.hvx,Xe((Pl-st.hx)*1.3,-Cn,Cn),1.7*xe,B),st.hvy=$i(st.hvy,Xe((zu-st.hy)*1.3,-Cn,Cn),1.7*xe,B),st.hx=Xe(st.hx+st.hvx*B,-fn.x,fn.x),st.hy=Xe(st.hy+st.hvy*B,fn.yMin,fn.yMax)}st.group.position.x=st.hx,st.group.position.y=st.hy}else{let xe=Math.sin(qt*0.85+st.wobbleSeed)*0.18;st.group.position.x=st.ax*Oe-(st.ay+xe*0.2)*Te,st.group.position.y=vi+st.ax*Te+(st.ay+xe*0.2)*Oe}if(st.t<1){st.t=Math.min(1,st.t+B/2);let xe=st.t,Cn=1-Math.pow(1-xe,3),Pl=st.baseScale*(0.25+0.75*Cn);st.group.scale.setScalar(Pl),st.mats.forEach((Hu)=>{Hu.opacity=Cn}),st.wire.position.copy(st.group.position),st.wire.rotation.x+=B*0.9,st.wire.rotation.y+=B*0.7;let zu=st.wire.material;if(zu.opacity=0.45*(1-xe),!st.hunter)zu.color.setHSL((Wt-0.2+1)%1,0.9,0.6);st.wire.scale.setScalar(st.radius*(1.55-0.3*Cn)),st.ring.position.copy(st.group.position),st.ring.lookAt(Bt.position);let Ty=st.ring.material,UT=kt?1:1+Math.sin(qt*2.6+st.wobbleSeed)*0.07;if(Ty.opacity=(0.35+0.45*Math.sin(Math.min(xe*1.15,1)*Math.PI))*(st.hunter?1:0.9),!st.hunter)Ty.color.setHSL((Wt+0.15)%1,0.9,0.62);if(st.ring.scale.setScalar((0.5+Cn*0.62)*UT),st.t>=1)st.mats.forEach((Hu)=>{Hu.opacity=1,Hu.transparent=!1}),st.wire.visible=!1}else{st.wire.position.copy(st.group.position),st.ring.position.copy(st.group.position),st.ring.lookAt(Bt.position);let xe=st.ring.material;if(st.hunter)xe.opacity=0.6+Math.sin(qt*5)*0.28,st.ring.scale.setScalar(1.12+Math.sin(qt*5)*0.08);else xe.color.setHSL((Wt+0.15)%1,0.85,0.6),xe.opacity=0.22+(kt?0:Math.sin(qt*2.2+st.wobbleSeed)*0.08),st.ring.scale.setScalar(1.12+(kt?0:Math.sin(qt*2.2+st.wobbleSeed)*0.045))}let bn=st.group.position.z;if(bn>-0.6){let xe=Xe(1-(bn+0.6)/1.9,0,1);st.mats.forEach((Cn)=>{Cn.transparent=!0,Cn.opacity=xe}),st.ring.material.opacity*=xe}if(Gt&&!st.passed&&bn>1.4){st.passed=!0;let xe=st.group.position.x-Y.x,Cn=st.group.position.y-Y.y;if(Math.sqrt(xe*xe+Cn*Cn)<st.radius+2.4)_e+=50,c(Date.now()),Et()}if(Gt&&bn>-2.6&&bn<2.6&&st.t>0.55){let xe=st.group.position.x-Y.x,Cn=st.group.position.y-Y.y;if(Math.sqrt(xe*xe+Cn*Cn)<st.radius*0.86+0.65)CT(st)}if(bn>2.6)to(st),ri.splice(Mt,1)}for(let Mt=ir.length-1;Mt>=0;Mt--){let st=ir[Mt];if(!st)continue;st.life-=B*1.1;let bn=st.points.geometry.getAttribute("position");for(let xe=0;xe<bn.count;xe++)bn.setXYZ(xe,bn.getX(xe)+(st.vel[xe*3]??0)*B,bn.getY(xe)+(st.vel[xe*3+1]??0)*B,bn.getZ(xe)+(st.vel[xe*3+2]??0)*B+Nt*B);if(bn.needsUpdate=!0,st.points.material.opacity=Math.max(st.life,0),st.life<=0)gt.remove(st.points),st.points.geometry.dispose(),st.points.material.dispose(),ir.splice(Mt,1)}at.render(gt,ie)}catch(B){S(B instanceof Error?B.message:"Render loop error.")}finally{qd=requestAnimationFrame(Ey)}}return qd=requestAnimationFrame(Ey),()=>{if(cancelAnimationFrame(qd),by.disconnect(),window.removeEventListener("keydown",hy,!0),window.removeEventListener("keyup",fy,!0),window.removeEventListener("error",xy),window.removeEventListener("pointerdown",my),window.removeEventListener("pointermove",gy),window.removeEventListener("pointerup",Pu),window.removeEventListener("pointercancel",Pu),window.removeEventListener("touchstart",vy),window.removeEventListener("touchmove",yy),window.removeEventListener("touchend",Fu),window.removeEventListener("touchcancel",Fu),window.removeEventListener("blur",_y),I(),ms)clearTimeout(ms);for(let k of[...ri])to(k);if(at.dispose(),at.domElement.parentElement===q)q.removeChild(at.domElement)}},[]),xi(()=>{},[u]);let nt=Math.max(M,g?.isBest?g.score:0),lt=l>0&&Date.now()-l<900;return ye("div",{className:"game-no-select fixed inset-0 overflow-hidden bg-[#05060f] text-[#eef6ff]",style:{height:"100dvh"},children:[Ut("div",{ref:m,className:"absolute inset-0 cursor-crosshair","aria-label":"Flight view — move mouse, drag, or use WASD to steer",role:"img"}),Ut("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse at center, transparent 52%, rgba(2,4,16,0.55) 100%)"}}),h&&Ut("div",{className:"pointer-events-none absolute inset-0 bg-[#ff2a2a]/20"}),lt&&Ut("div",{className:"pointer-events-none absolute inset-0 border-2 border-[#ffb020]/35"}),ye("div",{className:"pointer-events-none absolute inset-x-0 top-0 pt-safe",children:[ye("div",{className:"flex items-start justify-between gap-2 px-3 pt-2 sm:px-5",children:[ye("div",{className:"min-w-[92px] bg-[#0e1226]/80 px-3 py-1.5 backdrop-blur-sm border border-[#1e2a4a]",children:[Ut("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SCORE"}),Ut("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:n.score.toLocaleString()}),ye("div",{className:"mt-0.5 text-[10px] text-[#8b9bb4] tabular-nums",children:["BEST ",nt.toLocaleString()]})]}),ye("div",{className:"flex flex-col items-center",children:[ye("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-center backdrop-blur-sm border border-[#1e2a4a]",children:[Ut("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SECTION"}),Ut("div",{className:"font-display text-xl font-bold leading-none text-[#00e5ff] tabular-nums",children:n.section})]}),r&&t==="playing"&&ye("div",{className:`mt-1.5 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white ${r.hunter?"bg-[#c40f0f]/90":"bg-[#ff2a6d]/85"}`,children:["⚠ ",r.label]},r.key)]}),ye("div",{className:"flex min-w-[92px] flex-col items-end gap-1.5",children:[ye("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-right backdrop-blur-sm border border-[#1e2a4a]",children:[Ut("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"VELOCITY"}),ye("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:[t==="playing"?n.speed:0,Ut("span",{className:"ml-1 text-[10px] text-[#8b9bb4]",children:"KM/H"})]})]}),ye("div",{className:"flex gap-1.5",children:[Ut("button",{type:"button","aria-label":u?"Unmute sound":"Mute sound",onClick:()=>p((ct)=>!ct),className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:u?"\uD83D\uDD07":"\uD83D\uDD0A"}),(t==="playing"||t==="paused")&&Ut("button",{type:"button","aria-label":t==="paused"?"Resume game":"Pause game",onClick:tt,className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:t==="paused"?"▶":"❚❚"})]})]})]}),s&&Ut("div",{className:"mt-2 text-center",children:Ut("span",{className:"font-display inline-block bg-[#05060f]/70 px-4 py-1.5 text-sm font-bold tracking-[0.22em] text-[#ffb020]",children:s})})]}),t==="playing"&&Ut("div",{className:"absolute bottom-0 left-0 z-30 pb-safe",children:ye("div",{className:"grid grid-cols-3 gap-1.5 p-3",style:{width:184},children:[Ut("div",{}),Ut(kd,{label:"Move up",glyph:"▲",onPress:()=>Q("up"),onRelease:()=>z("up",!1)}),Ut("div",{}),Ut(kd,{label:"Move left",glyph:"◀",onPress:()=>Q("left"),onRelease:()=>z("left",!1)}),Ut(kd,{label:"Move down",glyph:"▼",onPress:()=>Q("down"),onRelease:()=>z("down",!1)}),Ut(kd,{label:"Move right",glyph:"▶",onPress:()=>Q("right"),onRelease:()=>z("right",!1)})]})}),t==="playing"&&Ut("div",{className:"pointer-events-none absolute bottom-0 right-0 hidden pb-safe sm:block",children:Ut("p",{className:"p-4 text-[11px] tracking-wider text-[#8b9bb4]",children:"MOUSE · DRAG · WASD / ARROWS TO STEER"})}),t==="ready"&&Ut("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:ye("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#00e5ff]/35 bg-[#05060f]/88 px-5 py-4 backdrop-blur-md",children:[ye("h1",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-white",children:["MINEFIELD ",Ut("span",{className:"text-[#00e5ff]",children:"FLYER"})]}),Ut("p",{className:"mt-2 text-center text-[13px] leading-snug text-[#b8c7de]",children:"A slow psychedelic drift through an endless field of materializing junk — giant chairs, yetis, mega semiconductors. Glide around everything. The corridor gently tilts, spawns drift toward your lane, and lingering in one spot summons a hunter. One hit ends the run."}),Ut("button",{type:"button","aria-label":"Start flight",onClick:K,className:"font-display mt-3.5 w-full bg-[#00e5ff] py-3 text-base font-bold tracking-[0.2em] text-[#04121a] active:bg-[#7df3ff]",children:"▶ START FLIGHT"}),Ut("p",{className:"mt-2.5 text-center text-[11px] text-[#8b9bb4]",children:"Move your mouse, drag, WASD / arrow keys, or the on-screen pad to steer · Near misses +50 · Section clear +100"}),M>0&&ye("p",{className:"font-display mt-1.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",M.toLocaleString()]}),R.length>0&&ye("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Ut("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Ut("ul",{className:"mt-1 space-y-0.5",children:R.slice(0,3).map((ct,q)=>ye("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[ye("span",{children:["#",q+1," · Section ",ct.section]}),Ut("span",{className:"font-display font-bold",children:ct.score.toLocaleString()})]},ct.id))})]})]})}),t==="paused"&&Ut("div",{className:"absolute inset-0 flex items-center justify-center bg-[#05060f]/60",children:ye("div",{className:"w-[min(88vw,320px)] border border-[#1e2a4a] bg-[#05060f]/92 px-5 py-5 text-center backdrop-blur-md",children:[Ut("p",{className:"font-display text-xl font-bold tracking-[0.2em]",children:"PAUSED"}),Ut("button",{type:"button","aria-label":"Resume flight",onClick:tt,className:"font-display mt-4 w-full bg-[#00e5ff] py-3 font-bold tracking-[0.18em] text-[#04121a]",children:"▶ RESUME"}),Ut("button",{type:"button","aria-label":"Restart run",onClick:K,className:"font-display mt-2 w-full border border-[#1e2a4a] py-3 font-bold tracking-[0.18em] text-[#cfe6ff]",children:"RESTART RUN"})]})}),t==="over"&&Ut("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:ye("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#ff2a6d]/45 bg-[#05060f]/90 px-5 py-4 backdrop-blur-md",children:[Ut("h2",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-[#ff2a6d]",children:"WRECKED"}),g?.isBest&&Ut("p",{className:"font-display mt-1 text-center text-sm font-bold tracking-[0.2em] text-[#ffb020]",children:"★ NEW HIGH SCORE ★"}),ye("div",{className:"mt-3 grid grid-cols-3 gap-2 text-center",children:[ye("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ut("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SCORE"}),Ut("div",{className:"font-display text-lg font-bold tabular-nums",children:(g?.score??n.score).toLocaleString()})]}),ye("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ut("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"DISTANCE"}),ye("div",{className:"font-display text-lg font-bold tabular-nums",children:[(g?.distance??n.distance).toLocaleString(),"m"]})]}),ye("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ut("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SECTION"}),Ut("div",{className:"font-display text-lg font-bold tabular-nums",children:g?.section??n.section})]})]}),nt>0&&ye("p",{className:"font-display mt-2.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",nt.toLocaleString()]}),Ut("button",{type:"button","aria-label":"Fly again",onClick:K,className:"font-display mt-3.5 w-full bg-[#ff2a6d] py-3 text-base font-bold tracking-[0.2em] text-white active:bg-[#ff5c8f]",children:"↻ FLY AGAIN"}),R.length>0&&ye("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Ut("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Ut("ul",{className:"mt-1 space-y-0.5",children:R.slice(0,5).map((ct,q)=>ye("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[ye("span",{children:["#",q+1," · Section ",ct.section," · ",ct.distance.toLocaleString(),"m"]}),Ut("span",{className:"font-display font-bold",children:ct.score.toLocaleString()})]},ct.id))})]})]})}),y&&ye("div",{className:"absolute inset-x-3 top-20 border border-[#ff2a6d] bg-[#2a0a18]/95 px-4 py-3 text-sm text-white",role:"alert",children:[y,Ut("button",{type:"button","aria-label":"Dismiss error",onClick:()=>S(""),className:"ml-3 underline",children:"Dismiss"})]})]})}var AT=document.querySelector("[data-generated-space-root]");if(!AT)throw Error("missing generated space root element");ng(AT).render(Ut(rp,{children:Ut(cp,{client:ni,children:Ut("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:Ut(wT,{})})})}));
