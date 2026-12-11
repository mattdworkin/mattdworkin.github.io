var xT=Object.defineProperty;var ST=(t,e,n)=>{for(var i in e)xT(t,i,{get:e[i],set:n[i],enumerable:!0,configurable:!0})};var fr={};ST(fr,{unstable_now:()=>ns,unstable_IdlePriority:()=>eh,unstable_ImmediatePriority:()=>nh,unstable_LowPriority:()=>ih,unstable_NormalPriority:()=>dr,unstable_Profiling:()=>C_,unstable_UserBlockingPriority:()=>sh,unstable_cancelCallback:()=>ah,unstable_forceFrameRate:()=>N_,unstable_getCurrentPriorityLevel:()=>rh,unstable_next:()=>D_,unstable_requestPaint:()=>oh,unstable_runWithPriority:()=>L_,unstable_scheduleCallback:()=>pr,unstable_shouldYield:()=>lh,unstable_wrapCallback:()=>U_},{unstable_now:(vP)=>ns=vP,unstable_IdlePriority:(vP)=>eh=vP,unstable_ImmediatePriority:(vP)=>nh=vP,unstable_LowPriority:(vP)=>ih=vP,unstable_NormalPriority:(vP)=>dr=vP,unstable_Profiling:(vP)=>C_=vP,unstable_UserBlockingPriority:(vP)=>sh=vP,unstable_cancelCallback:(vP)=>ah=vP,unstable_forceFrameRate:(vP)=>N_=vP,unstable_getCurrentPriorityLevel:(vP)=>rh=vP,unstable_next:(vP)=>D_=vP,unstable_requestPaint:(vP)=>oh=vP,unstable_runWithPriority:(vP)=>L_=vP,unstable_scheduleCallback:(vP)=>pr=vP,unstable_shouldYield:(vP)=>lh=vP,unstable_wrapCallback:(vP)=>U_=vP});var Oi=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var bT=class extends Oi{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},ao=new bT;var MT={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},ET=class{#t=MT;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},gs=new ET;function gy(t){setTimeout(t,0)}var Qd=typeof window>"u"||"Deno"in globalThis;function tn(){}function _y(t,e){return typeof t==="function"?t(e):t}function Hl(t){return typeof t==="number"&&t>=0&&t!==1/0}function zu(t,e){return Math.max(t+(e||0)-Date.now(),0)}function es(t,e){return typeof t==="function"?t(e):t}function $n(t,e){return typeof t==="function"?t(e):t}function Hu(t,e){let{type:n="all",exact:i,fetchStatus:s,predicate:a,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==Gl(r,e.options))return!1}else if(!lr(e.queryKey,r))return!1}if(n!=="all"){let l=e.isActive();if(n==="active"&&!l)return!1;if(n==="inactive"&&l)return!1}if(typeof o==="boolean"&&e.isStale()!==o)return!1;if(s&&s!==e.state.fetchStatus)return!1;if(a&&!a(e))return!1;return!0}function Gu(t,e){let{exact:n,status:i,predicate:s,mutationKey:a}=t;if(a){if(!e.options.mutationKey)return!1;if(n){if(vs(e.options.mutationKey)!==vs(a))return!1}else if(!lr(e.options.mutationKey,a))return!1}if(i&&e.state.status!==i)return!1;if(s&&!s(e))return!1;return!0}function Gl(t,e){return(e?.queryKeyHashFn||vs)(t)}function vs(t){return JSON.stringify(t,(e,n)=>Zd(n)?Object.keys(n).sort().reduce((i,s)=>(i[s]=n[s],i),{}):n)}function lr(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>lr(t[n],e[n]));return!1}var TT=Object.prototype.hasOwnProperty;function Kd(t,e,n=0){if(t===e)return t;if(n>500)return e;let i=vy(t)&&vy(e);if(!i&&!(Zd(t)&&Zd(e)))return e;let a=(i?t:Object.keys(t)).length,r=i?e:Object.keys(e),o=r.length,l=i?Array(o):{},c=0;for(let f=0;f<o;f++){let d=i?f:r[f],u=t[d],p=e[d];if(u===p){if(l[d]=u,i?f<a:TT.call(t,d))c++;continue}if(u===null||p===null||typeof u!=="object"||typeof p!=="object"){l[d]=p;continue}let y=Kd(u,p,n+1);if(l[d]=y,y===u)c++}return a===o&&c===a?t:l}function ro(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let n in t)if(t[n]!==e[n])return!1;return!0}function vy(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Zd(t){if(!yy(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!yy(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function yy(t){return Object.prototype.toString.call(t)==="[object Object]"}function xy(t){return new Promise((e)=>{gs.setTimeout(e,t)})}function kl(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return Kd(t,e);return e}function Sy(t,e,n=0){let i=[...t,e];return n&&i.length>n?i.slice(1):i}function by(t,e,n=0){let i=[e,...t];return n&&i.length>n?i.slice(0,-1):i}var oo=Symbol();function ku(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===oo)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function lo(t,e){if(typeof t==="function")return t(...e);return!!t}function My(t,e,n){let i=!1,s;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(s??=e(),i)return s;if(i=!0,s.aborted)n();else s.addEventListener("abort",n,{once:!0});return s}}),t}var ys=(()=>{let t=()=>Qd;return{isServer(){return t()},setIsServer(e){t=e}}})();function Vl(){let t,e,n=new Promise((s,a)=>{t=s,e=a});n.status="pending",n.catch(()=>{});function i(s){Object.assign(n,s),delete n.resolve,delete n.reject}return n.resolve=(s)=>{i({status:"fulfilled",value:s}),t(s)},n.reject=(s)=>{i({status:"rejected",reason:s}),e(s)},n}var Ey=gy;function wT(){let t=[],e=0,n=(o)=>{o()},i=(o)=>{o()},s=Ey,a=(o)=>{if(e)t.push(o);else s(()=>{n(o)})},r=()=>{let o=t;if(t=[],o.length)s(()=>{i(()=>{o.forEach((l)=>{n(l)})})})};return{batch:(o)=>{let l;e++;try{l=o()}finally{if(e--,!e)r()}return l},batchCalls:(o)=>(...l)=>{a(()=>{o(...l)})},schedule:a,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{i=o},setScheduler:(o)=>{s=o}}}var Ae=wT();var AT=class extends Oi{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},co=new AT;function RT(t){return Math.min(1000*2**t,30000)}function Jd(t){return(t??"online")==="online"?co.isOnline():!0}var Vu=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function Wu(t){let e=!1,n=0,i,s=Vl(),a=()=>s.status!=="pending",r=(S)=>{if(!a()){let g=new Vu(S);u(g),t.onCancel?.(g)}},o=()=>{e=!0},l=()=>{e=!1},c=()=>ao.isFocused()&&(t.networkMode==="always"||co.isOnline())&&t.canRun(),f=()=>Jd(t.networkMode)&&t.canRun(),d=(S)=>{if(!a())i?.(),s.resolve(S)},u=(S)=>{if(!a())i?.(),s.reject(S)},p=()=>new Promise((S)=>{i=(g)=>{if(a()||c())S(g)},t.onPause?.()}).then(()=>{if(i=void 0,!a())t.onContinue?.()}),y=()=>{if(a())return;let S,g=n===0?t.initialPromise:void 0;try{S=g??t.fn()}catch(h){S=Promise.reject(h)}Promise.resolve(S).then(d).catch((h)=>{if(a())return;let m=t.retry??(ys.isServer()?0:3),_=t.retryDelay??RT,x=typeof _==="function"?_(n,h):_,T=m===!0||typeof m==="number"&&n<m||typeof m==="function"&&m(n,h);if(e||!T){u(h);return}n++,t.onFail?.(n,h),xy(x).then(()=>c()?void 0:p()).then(()=>{if(e)u(h);else y()})})};return{promise:s,status:()=>s.status,cancel:r,continue:()=>(i?.(),s),cancelRetry:o,continueRetry:l,canStart:f,start:()=>{if(f())y();else p().then(y);return s}}}var Xu=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Hl(this.gcTime))this.#t=gs.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(ys.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)gs.clearTimeout(this.#t),this.#t=void 0}};function wy(t){return{onFetch:(e,n)=>{let i=e.options,s=e.fetchOptions?.meta?.fetchMore?.direction,a=e.state.data?.pages||[],r=e.state.data?.pageParams||[],o={pages:[],pageParams:[]},l=0,c=async()=>{let f=!1,d=(y)=>{My(y,()=>e.signal,()=>f=!0)},u=ku(e.options,e.fetchOptions),p=async(y,S,g)=>{if(f)return Promise.reject(e.signal.reason);if(S==null&&y.pages.length)return Promise.resolve(y);let m=(()=>{let A={client:e.client,queryKey:e.queryKey,pageParam:S,direction:g?"backward":"forward",meta:e.options.meta};return d(A),A})(),_=await u(m),{maxPages:x}=e.options,T=g?by:Sy;return{pages:T(y.pages,_,x),pageParams:T(y.pageParams,S,x)}};if(s&&a.length){let y=s==="backward",S=y?CT:Ty,g={pages:a,pageParams:r},h=S(i,g);o=await p(g,h,y)}else{let y=t??a.length;do{let S=l===0?r[0]??i.initialPageParam:Ty(i,o);if(l>0&&S==null)break;o=await p(o,S),l++}while(l<y)}return o};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function Ty(t,{pages:e,pageParams:n}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,n[i],n):void 0}function CT(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var Cy=class extends Xu{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t){super();this.#r=!1,this.#o=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#a=t.client,this.#i=this.#a.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=Ry(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#s?.promise}setOptions(t){if(this.options={...this.#o,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Ry(this.options);if(e.data!==void 0)this.setState(Ay(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#i.remove(this)}setData(t,e){let n=kl(this.state.data,t,this.options);return this.#l({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#l({type:"setState",state:t})}cancel(t){let e=this.#s?.promise;return this.#s?.cancel(t),e?e.then(tn).catch(tn):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>$n(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===oo||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>es(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!zu(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#s?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#s?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#i.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#s)if(this.#r||this.#u())this.#s.cancel({revert:!0});else this.#s.cancelRetry();this.scheduleGc()}this.#i.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#u(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#l({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#s?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#s)return this.#s.continueRetry(),this.#s.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let l=this.observers.find((c)=>c.options.queryFn);if(l)this.setOptions(l.options)}let n=new AbortController,i=(l)=>{Object.defineProperty(l,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},s=()=>{let l=ku(this.options,e),f=(()=>{let d={client:this.#a,queryKey:this.queryKey,meta:this.meta};return i(d),d})();if(this.#r=!1,this.options.persister)return this.options.persister(l,f,this);return l(f)},r=(()=>{let l={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#a,state:this.state,fetchFn:s};return i(l),l})();if((this.#t==="infinite"?wy(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#l({type:"fetch",meta:r.fetchOptions?.meta});this.#s=Wu({initialPromise:e?.initialPromise,fn:r.fetchFn,onCancel:(l)=>{if(l instanceof Vu&&l.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(l,c)=>{this.#l({type:"failed",failureCount:l,error:c})},onPause:()=>{this.#l({type:"pause"})},onContinue:()=>{this.#l({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let l=await this.#s.start();if(l===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(l),this.#i.config.onSuccess?.(l,this),this.#i.config.onSettled?.(l,this.state.error,this),l}catch(l){if(l instanceof Vu){if(l.silent)return this.#s.promise;else if(l.revert){if(this.state.data===void 0)throw l;return this.state.data}}throw this.#l({type:"error",error:l}),this.#i.config.onError?.(l,this),this.#i.config.onSettled?.(this.state.data,l,this),l}finally{this.scheduleGc()}}#l(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...jd(n.data,this.options),fetchMeta:t.meta??null};case"success":let i={...n,...Ay(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?i:void 0,i;case"error":let s=t.error;return{...n,error:s,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),Ae.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#i.notify({query:this,type:"updated",action:t})})}};function jd(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Jd(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Ay(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Ry(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,i=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?i??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var tp=class extends Oi{constructor(t,e){super();this.options=e,this.#t=t,this.#r=null,this.#o=Vl(),this.bindMethods(),this.setOptions(e)}#t;#e=void 0;#n=void 0;#i=void 0;#a;#s;#o;#r;#u;#l;#p;#h;#f;#c;#m=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#e.addObserver(this),Ny(this.#e,this.options))this.#d();else this.updateResult();this.#_()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return $d(this.#e,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return $d(this.#e,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#x(),this.#S(),this.#e.removeObserver(this)}setOptions(t){let e=this.options,n=this.#e;if(this.options=this.#t.defaultQueryOptions(t),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof $n(this.options.enabled,this.#e)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#b(),this.#e.setOptions(this.options),e._defaulted&&!ro(this.options,e))this.#t.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#e,observer:this});let i=this.hasListeners();if(i&&Dy(this.#e,n,this.options,e))this.#d();if(this.updateResult(),i&&(this.#e!==n||$n(this.options.enabled,this.#e)!==$n(e.enabled,this.#e)||es(this.options.staleTime,this.#e)!==es(e.staleTime,this.#e)))this.#g();let s=this.#v();if(i&&(this.#e!==n||$n(this.options.enabled,this.#e)!==$n(e.enabled,this.#e)||s!==this.#c))this.#y(s)}getOptimisticResult(t){let e=this.#t.getQueryCache().build(this.#t,t),n=this.createResult(e,t);if(DT(this,n))this.#i=n,this.#s=this.options,this.#a=this.#e.state;return n}getCurrentResult(){return this.#i}trackResult(t,e){return new Proxy(t,{get:(n,i)=>{if(this.trackProp(i),e?.(i),i==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(n,i)}})}trackProp(t){this.#m.add(t)}getCurrentQuery(){return this.#e}refetch({...t}={}){return this.fetch({...t})}fetchOptimistic(t){let e=this.#t.defaultQueryOptions(t),n=this.#t.getQueryCache().build(this.#t,e);return n.fetch().then(()=>this.createResult(n,e))}fetch(t){return this.#d({...t,cancelRefetch:t.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#i))}#d(t){this.#b();let e=this.#e.fetch(this.options,t);if(!t?.throwOnError)e=e.catch(tn);return e}#g(){this.#x();let t=es(this.options.staleTime,this.#e);if(ys.isServer()||this.#i.isStale||!Hl(t))return;let n=zu(this.#i.dataUpdatedAt,t)+1;this.#h=gs.setTimeout(()=>{if(!this.#i.isStale)this.updateResult()},n)}#v(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#e):this.options.refetchInterval)??!1}#y(t){if(this.#S(),this.#c=t,ys.isServer()||$n(this.options.enabled,this.#e)===!1||!Hl(this.#c)||this.#c===0)return;this.#f=gs.setInterval(()=>{if(this.options.refetchIntervalInBackground||ao.isFocused())this.#d()},this.#c)}#_(){this.#g(),this.#y(this.#v())}#x(){if(this.#h!==void 0)gs.clearTimeout(this.#h),this.#h=void 0}#S(){if(this.#f!==void 0)gs.clearInterval(this.#f),this.#f=void 0}createResult(t,e){let n=this.#e,i=this.options,s=this.#i,a=this.#a,r=this.#s,l=t!==n?t.state:this.#n,{state:c}=t,f={...c},d=!1,u;if(e._optimisticResults){let M=this.hasListeners(),C=!M&&Ny(t,e),O=M&&Dy(t,n,e,i);if(C||O)f={...f,...jd(c.data,t.options)};if(e._optimisticResults==="isRestoring")f.fetchStatus="idle"}let{error:p,errorUpdatedAt:y,status:S}=f;u=f.data;let g=!1;if(e.placeholderData!==void 0&&u===void 0&&S==="pending"){let M;if(s?.isPlaceholderData&&e.placeholderData===r?.placeholderData)M=s.data,g=!0;else M=typeof e.placeholderData==="function"?e.placeholderData(this.#p?.state.data,this.#p):e.placeholderData;if(M!==void 0)S="success",u=kl(s?.data,M,e),d=!0}if(e.select&&u!==void 0&&!g)if(s&&u===a?.data&&e.select===this.#u)u=this.#l;else try{this.#u=e.select,u=e.select(u),u=kl(s?.data,u,e),this.#l=u,this.#r=null}catch(M){this.#r=M}if(this.#r)p=this.#r,u=this.#l,y=Date.now(),S="error";let h=f.fetchStatus==="fetching",m=S==="pending",_=S==="error",x=m&&h,T=u!==void 0,v={status:S,fetchStatus:f.fetchStatus,isPending:m,isSuccess:S==="success",isError:_,isInitialLoading:x,isLoading:x,data:u,dataUpdatedAt:f.dataUpdatedAt,error:p,errorUpdatedAt:y,failureCount:f.fetchFailureCount,failureReason:f.fetchFailureReason,errorUpdateCount:f.errorUpdateCount,isFetched:t.isFetched(),isFetchedAfterMount:f.dataUpdateCount>l.dataUpdateCount||f.errorUpdateCount>l.errorUpdateCount,isFetching:h,isRefetching:h&&!m,isLoadingError:_&&!T,isPaused:f.fetchStatus==="paused",isPlaceholderData:d,isRefetchError:_&&T,isStale:ep(t,e),refetch:this.refetch,promise:this.#o,isEnabled:$n(e.enabled,t)!==!1};if(this.options.experimental_prefetchInRender){let M=v.data!==void 0,C=v.status==="error"&&!M,O=(j)=>{if(C)j.reject(v.error);else if(M)j.resolve(v.data)},R=()=>{let j=this.#o=v.promise=Vl();O(j)},H=this.#o;switch(H.status){case"pending":if(t.queryHash===n.queryHash)O(H);break;case"fulfilled":if(C||v.data!==H.value)R();break;case"rejected":if(!C||v.error!==H.reason)R();break}}return v}updateResult(){let t=this.#i,e=this.createResult(this.#e,this.options);if(this.#a=this.#e.state,this.#s=this.options,this.#a.data!==void 0)this.#p=this.#e;if(ro(e,t))return;this.#i=e;let n=()=>{if(!t)return!0;let{notifyOnChangeProps:i}=this.options,s=typeof i==="function"?i():i;if(s==="all"||!s&&!this.#m.size)return!0;let a=new Set(s??this.#m);if(this.options.throwOnError)a.add("error");return Object.keys(this.#i).some((r)=>{let o=r;return this.#i[o]!==t[o]&&a.has(o)})};this.#M({listeners:n()})}#b(){let t=this.#t.getQueryCache().build(this.#t,this.options);if(t===this.#e)return;let e=this.#e;if(this.#e=t,this.#n=t.state,this.hasListeners())e?.removeObserver(this),t.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#_()}#M(t){Ae.batch(()=>{if(t.listeners)this.listeners.forEach((e)=>{e(this.#i)});this.#t.getQueryCache().notify({query:this.#e,type:"observerResultsUpdated"})})}};function NT(t,e){return $n(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&$n(e.retryOnMount,t)===!1)}function Ny(t,e){return NT(t,e)||t.state.data!==void 0&&$d(t,e,e.refetchOnMount)}function $d(t,e,n){if($n(e.enabled,t)!==!1&&es(e.staleTime,t)!=="static"){let i=typeof n==="function"?n(t):n;return i==="always"||i!==!1&&ep(t,e)}return!1}function Dy(t,e,n,i){return(t!==e||$n(i.enabled,t)===!1)&&(!n.suspense||t.state.status!=="error")&&ep(t,n)}function ep(t,e){return $n(e.enabled,t)!==!1&&t.isStaleByTime(es(e.staleTime,t))}function DT(t,e){if(!ro(t.getCurrentResult(),e))return!0;return!1}var Ly=class extends Xu{#t;#e;#n;#i;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||np(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#i?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#a({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#i=Wu({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(a,r)=>{this.#a({type:"failed",failureCount:a,error:r})},onPause:()=>{this.#a({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let i=this.state.status==="pending",s=!this.#i.canStart();try{if(i)e();else{if(this.#a({type:"pending",variables:t,isPaused:s}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let r=await this.options.onMutate?.(t,n);if(r!==this.state.context)this.#a({type:"pending",context:r,variables:t,isPaused:s})}let a=await this.#i.start();return await this.#n.config.onSuccess?.(a,t,this.state.context,this,n),await this.options.onSuccess?.(a,t,this.state.context,n),await this.#n.config.onSettled?.(a,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(a,null,t,this.state.context,n),this.#a({type:"success",data:a}),a}catch(a){try{await this.#n.config.onError?.(a,t,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(a,t,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,a,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,a,t,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#a({type:"error",error:a}),a}finally{this.#n.runNext(this)}}#a(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),Ae.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function np(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Wl=class extends Oi{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let i=new Ly({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(i),i}add(t){this.#t.add(t);let e=qu(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=qu(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let i=n.indexOf(t);if(i!==-1)n.splice(i,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=qu(t);if(typeof e==="string"){let i=this.#e.get(e)?.find((s)=>s.state.status==="pending");return!i||i===t}else return!0}runNext(t){let e=qu(t);if(typeof e==="string")return this.#e.get(e)?.find((i)=>i!==t&&i.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){Ae.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Gu(e,n))}findAll(t={}){return this.getAll().filter((e)=>Gu(t,e))}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return Ae.batch(()=>Promise.all(t.map((e)=>e.continue().catch(tn))))}};function qu(t){return t.options.scope?.id}var ip=class extends Oi{#t;#e=void 0;#n;#i;constructor(t,e){super();this.#t=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;if(this.options=this.#t.defaultMutationOptions(t),!ro(this.options,e))this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#n,observer:this});if(e?.mutationKey&&this.options.mutationKey&&vs(e.mutationKey)!==vs(this.options.mutationKey))this.reset();else if(this.#n?.state.status==="pending")this.#n.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#n?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#s(t)}getCurrentResult(){return this.#e}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#a(),this.#s()}mutate(t,e){return this.#i=e,this.#n?.removeObserver(this),this.#n=this.#t.getMutationCache().build(this.#t,this.options),this.#n.addObserver(this),this.#n.execute(t)}#a(){let t=this.#n?.state??np();this.#e={...t,isPending:t.status==="pending",isSuccess:t.status==="success",isError:t.status==="error",isIdle:t.status==="idle",mutate:this.mutate,reset:this.reset}}#s(t){Ae.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,n=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};if(t?.type==="success"){try{this.#i.onSuccess?.(t.data,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(t.data,null,e,n,i)}catch(s){Promise.reject(s)}}else if(t?.type==="error"){try{this.#i.onError?.(t.error,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(void 0,t.error,e,n,i)}catch(s){Promise.reject(s)}}}this.listeners.forEach((e)=>{e(this.#e)})})}};var Uy=class extends Oi{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let i=e.queryKey,s=e.queryHash??Gl(i,e),a=this.get(s);if(!a)a=new Cy({client:t,queryKey:i,queryHash:s,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(i)}),this.add(a);return a}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){Ae.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Hu(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>Hu(t,n)):e}notify(t){Ae.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){Ae.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var sp=class{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t={}){this.#t=t.queryCache||new Uy,this.#e=t.mutationCache||new Wl,this.#n=t.defaultOptions||{},this.#i=new Map,this.#a=new Map,this.#s=0}mount(){if(this.#s++,this.#s!==1)return;this.#o=ao.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#r=co.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#s--,this.#s!==0)return;this.#o?.(),this.#o=void 0,this.#r?.(),this.#r=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),i=n.state.data;if(i===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(es(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(i)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let i=n.data;return[e,i]})}setQueryData(t,e,n){let i=this.defaultQueryOptions({queryKey:t}),a=this.#t.get(i.queryHash)?.state.data,r=_y(e,a);if(r===void 0)return;return this.#t.build(this,i).setData(r,{...n,manual:!0})}setQueriesData(t,e,n){return Ae.batch(()=>this.#t.findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;Ae.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return Ae.batch(()=>(n.findAll(t).forEach((i)=>{i.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},i=Ae.batch(()=>this.#t.findAll(t).map((s)=>s.cancel(n)));return Promise.all(i).then(tn).catch(tn)}invalidateQueries(t,e={}){return Ae.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},i=Ae.batch(()=>this.#t.findAll(t).filter((s)=>!s.isDisabled()&&!s.isStatic()).map((s)=>{let a=s.fetch(void 0,n);if(!n.throwOnError)a=a.catch(tn);return s.state.fetchStatus==="paused"?Promise.resolve():a}));return Promise.all(i).then(tn)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(es(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(tn).catch(tn)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(tn).catch(tn)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(co.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#i.set(vs(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((i)=>{if(lr(t,i.queryKey))Object.assign(n,i.defaultOptions)}),n}setMutationDefaults(t,e){this.#a.set(vs(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#a.values()],n={};return e.forEach((i)=>{if(lr(t,i.mutationKey))Object.assign(n,i.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Gl(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===oo)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var LT=Symbol.for("react.strict_mode");var UT=Symbol.for("react.consumer"),OT=Symbol.for("react.context");var Oy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},IT=Object.assign,Iy={};function Xl(t,e,n){this.props=t,this.context=e,this.refs=Iy,this.updater=n||Oy}Xl.prototype.isReactComponent={};Xl.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Xl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Py(){}Py.prototype=Xl.prototype;function Fy(t,e,n){this.props=t,this.context=e,this.refs=Iy,this.updater=n||Oy}var ap=Fy.prototype=new Py;ap.constructor=Fy;IT(ap,Xl.prototype);ap.isPureReactComponent=!0;var cr={H:null,A:null,T:null,S:null};var rp=LT;var Yu=cr;var ur=function(t){return t={$$typeof:OT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:UT,_context:t},t};var uo=function(t,e){return cr.H.useCallback(t,e)},hr=function(t){return cr.H.useContext(t)};var _i=function(t,e){return cr.H.useEffect(t,e)};var Is=function(t){return cr.H.useRef(t)},qn=function(t){return cr.H.useState(t)},ho=function(t,e,n){return cr.H.useSyncExternalStore(t,e,n)};var op="19.2.5";var PT=Symbol.for("react.transitional.element");function By(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var s in e)s!=="key"&&(n[s]=e[s])}else n=e;return e=n.ref,{$$typeof:PT,type:t,key:i,ref:e!==void 0?e:null,props:n}}var Ut=By,xe=By;var lp=ur(void 0),ql=(t)=>{let e=hr(lp);if(t)return t;if(!e)throw Error("No QueryClient set, use QueryClientProvider to set one");return e},cp=({client:t,children:e})=>(_i(()=>(t.mount(),()=>{t.unmount()}),[t]),Ut(lp.Provider,{value:t,children:e}));function FT(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var BT=ur(FT()),zy=()=>hr(BT);var Hy=(t,e,n)=>{let i=n?.state.error&&typeof t.throwOnError==="function"?lo(t.throwOnError,[n.state.error,n]):t.throwOnError;if(t.suspense||t.experimental_prefetchInRender||i){if(!e.isReset())t.retryOnMount=!1}},Gy=(t)=>{_i(()=>{t.clearReset()},[t])},ky=({result:t,errorResetBoundary:e,throwOnError:n,query:i,suspense:s})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(s&&t.data===void 0||lo(n,[t.error,i]));var Vy=ur(!1),Wy=()=>hr(Vy),nI=Vy.Provider;var Xy=(t)=>{if(t.suspense){let n=(s)=>s==="static"?s:Math.max(s??1000,1000),i=t.staleTime;if(t.staleTime=typeof i==="function"?(...s)=>n(i(...s)):n(i),typeof t.gcTime==="number")t.gcTime=Math.max(t.gcTime,1000)}},qy=(t,e)=>t.isLoading&&t.isFetching&&!e,Yy=(t,e)=>t?.suspense&&e.isPending,up=(t,e,n)=>e.fetchOptimistic(t).catch(()=>{n.clearReset()});function Zy(t,e,n){let i=Wy(),s=zy(),a=ql(n),r=a.defaultQueryOptions(t);a.getDefaultOptions().queries?._experimental_beforeQuery?.(r);let o=a.getQueryCache().get(r.queryHash);r._optimisticResults=i?"isRestoring":"optimistic",Xy(r),Hy(r,s,o),Gy(s);let l=!a.getQueryCache().get(r.queryHash),[c]=qn(()=>new e(a,r)),f=c.getOptimisticResult(r),d=!i&&t.subscribed!==!1;if(ho(uo((u)=>{let p=d?c.subscribe(Ae.batchCalls(u)):tn;return c.updateResult(),p},[c,d]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),_i(()=>{c.setOptions(r)},[r,c]),Yy(r,f))throw up(r,c,s);if(ky({result:f,errorResetBoundary:s,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw f.error;if(a.getDefaultOptions().queries?._experimental_afterQuery?.(r,f),r.experimental_prefetchInRender&&!ys.isServer()&&qy(f,i))(l?up(r,c,s):o?.promise)?.catch(tn).finally(()=>{c.updateResult()});return!r.notifyOnChangeProps?c.trackResult(f):f}function hp(t,e){return Zy(t,tp,e)}function fp(t,e){let n=ql(e),[i]=qn(()=>new ip(n,t));_i(()=>{i.setOptions(t)},[i,t]);let s=ho(uo((r)=>i.subscribe(Ae.batchCalls(r)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),a=uo((r,o)=>{i.mutate(r,o).catch(tn)},[i]);if(s.error&&lo(i.options.throwOnError,[s.error]))throw s.error;return{...s,mutate:a,mutateAsync:s.mutate}}var Qy,zT;function HT(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function Ky(t){if(typeof document>"u"||document.body===null)return;let e=HT(t),n;try{n=zT?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let i=document.getElementById("hatch-space-failure-notice");if(i===null)i=document.createElement("div"),i.id="hatch-space-failure-notice",i.setAttribute("role","alert"),Object.assign(i.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(i);i.textContent=n??e,i.hidden=!1,clearTimeout(Qy),Qy=setTimeout(()=>{if(i!==null)i.hidden=!0},6000)}var jy=["light","dark"],GT=["blue","green","red","purple","pink","orange","monochrome"];function dp(t,e){return typeof e==="string"&&t.includes(e)}function kT(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!dp(jy,e.colorScheme)||!dp(GT,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function pp(t){let e=t.dataset.hatchColorScheme,n=dp(jy,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function VT(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,pp(e)}var Jy=!1;function $y(){if(Jy||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(Jy=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>pp(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=kT(e.data);if(n==null)return;VT(n,t)});pp(t)}function t_(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((i)=>i!==null&&typeof i==="object").map((i)=>({path:Array.isArray(i.path)?i.path.map(String):[],message:WT(i)}))}function e_(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function WT(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var n_=15000,XT=300000,qT=new Set([401,403,404]);function i_(t){let e=null,n=!1,i=null,s=null,a=!1,r=!1,o=null,l=null,c=new Set,f=(m)=>{for(let _ of[...c])_(m)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",u=()=>{if(l!=null)clearTimeout(l),l=null;if(n||c.size===0||!d())return;l=setTimeout(()=>{l=null,h().finally(u)},i??n_)},p=(m)=>{i=null,a=!0;let _=m.present.map(({since_ms:C,...O})=>({...O,sinceMs:C})),x={you:m.you,host:m.host,present:_},T=e,A=T!=null&&JSON.stringify(T)===JSON.stringify(x);if(!A)e=x;s=m.cursor;let v=[];if(T!=null){let C=new Map(T.present.map((R)=>[R.id,R])),O=new Map(_.map((R)=>[R.id,R]));for(let R of _)if(!C.has(R.id))v.push({type:"join",person:R});for(let R of T.present)if(!O.has(R.id))v.push({type:"leave",person:R})}let M=m.resync===!0||r;r=!1;for(let C of m.changes){if(C.call_id!=null&&t.isKnownCall(C.call_id))continue;M=!0,v.push({type:"change",by:C.by,atMs:C.at_ms})}if(M)t.refresh();if(v.length===0&&!A)f();for(let C of v)f(C)},y=()=>(n=!0,e=null,f(),null),S=()=>{if(i=Math.min((i??n_)*2,XT),s=null,r=a,e!=null)e=null,f();return null},g=async()=>{let m=new URL(globalThis.location?.href??"https://hatch.invalid/");m.hash="",m.search="";let _=new URL(s==null?"./_viewer":`./_viewer/${encodeURIComponent(s)}`,m),x;try{x=await globalThis.fetch(_.toString(),{headers:{accept:"application/json"}})}catch{return e}let T=await x.json().catch(()=>null);if(x.ok&&T?.ok!==!0)return y();if(!x.ok){let A=T?.error?.code;if(typeof A!=="string")return e;if(qT.has(x.status))return a?S():y();if(A==="peer_operation_unavailable")return S();return e}return p(T?.result),e},h=()=>{if(n)return Promise.resolve(null);return o??=g().catch(()=>e).finally(()=>{o=null}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(c.size>0&&d())h().finally(u);else u()});return{get:h,current:()=>e,subscribe(m){if(c.add(m),c.size===1)h().finally(u);return()=>{c.delete(m),u()}}}}class Ps extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,i=!1,s,a=[],r=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=i,this.code=s,this.issues=a,this.detail=r,this.name="SpaceActionError"}}var YT=new Set([400,401,403,404,409,413,415,422]),ZT=3,QT=1000,s_=30000,yp=!0;function KT(t,e){if(e instanceof Ps&&YT.has(e.status))return!1;return e instanceof Ps&&e.retrySafe&&t<ZT}function JT(t,e){let n=Math.min(s_,QT*2**t);return(e instanceof Ps&&e.retryAfterMs!=null?Math.min(s_,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var ti=new sp({mutationCache:new Wl({onSuccess:(t,e,n,i)=>{if(i.meta?.skipAutoInvalidate===!0)return;if(i.options.onSuccess===void 0&&i.options.onSettled===void 0)__("all"),Zl();else Zl({refetchType:"none"})},onError:(t,e,n,i)=>{if(yp&&i.options.onError===void 0&&i.options.onSettled===void 0)Ky(t)}}),defaultOptions:{queries:{retry:KT,retryDelay:JT,staleTime:30000,refetchOnWindowFocus:!1}}});ti.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)ti.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});ti.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)ti.getQueryCache().remove(t.query)});var a_="__hatchAuditSettle";function jT(t=ti){if(typeof window>"u")return;let e=window;if(typeof e[a_]==="function")return;e[a_]=()=>t.isFetching()+t.isMutating()}jT();$y();var $T="hatch:space:query-invalidated",tw="hatch:space-action-auth-refresh-required",ew="hatch:space-action-auth-refresh-result",nw="hatch:space-unavailable",g_="space_unavailable",iw=["notary_missing","notary_expired","notary_invalid","credential_stale"],sw=1e4,v_=1000,y_=30000,aw=30000;function rw(t){return typeof t==="object"&&t!=null&&t.type===$T}function ow(t){return iw.includes(t)}function lw(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return ow(e.code)}function r_(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===g_}function o_(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:tw,reason:t,requestId:e},"*"),!0}function cw(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:nw,reason:g_,actionCallId:t},"*"),!0}function uw(t,e){return typeof t==="object"&&t!=null&&t.type===ew&&t.requestId===e}function hw(){return`refresh-${b_()}`}function fw(t){let e=hw(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return o_(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((i,s)=>{let a=n.setTimeout(()=>{r(),s(Error("space action auth refresh timed out"))},sw),r=()=>{n.clearTimeout(a),n.removeEventListener("message",o)},o=(l)=>{if(l.source!==n.parent)return;if(!uw(l.data,e))return;if(r(),l.data.ok===!0){i(l.data);return}let c=typeof l.data.error==="string"&&l.data.error.length>0?l.data.error:"space action auth refresh failed";s(Error(c))};if(n.addEventListener("message",o),!o_(t,e))r(),s(Error("space action auth refresh is unavailable"))})}function dw(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",i=null;try{i=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(i==null||i.length===0)return null;try{let s=new URL(t,n);return s.searchParams.set("viewer_assertion",i),s.toString()}catch{return null}}function pw(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var fo=new Map,Qu=new Map,mp=!1,Yl=[];function Ql(){return Date.now()}function _p(t){let e=t-aw;while(!0){let n=Yl[0];if(n==null||n.tsMs>=e)break;Yl.shift()}}function mw(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function l_(t,e){if(e.length>t.length)return!1;return e.every((n,i)=>mw(n,t[i]))}function gw(t,e){return l_(t,e)||l_(e,t)}function vw(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function __(t){let e=Ql();_p(e),Yl.push({target:t,tsMs:e})}function c_(t,e){let n=Ql();return _p(n),Yl.some((i)=>i.tsMs>=e&&(i.target==="all"||gw(t,i.target)))}function u_(t){let e=Ql();return _p(e),Yl.some((n)=>n.tsMs>=t)}function yw(t){let e=Ql();if(fo.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(fo.get(t)===e)fo.delete(t)},y_)}function _w(t){let e=Ql();for(let[n,i]of Qu)if(e-i>y_*2)Qu.delete(n);Qu.set(t,e)}function h_(t){if(mp)return;mp=!0,ti.cancelQueries(),cw(t)}function Zu(){if(!mp)return;throw new Ps("Space is no longer available",404)}function xw(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function Sw(t,e,n){let i=n==null?void 0:fo.get(n);if(i==null){f_(t,e);return}if(c_(e,i))return;window.setTimeout(()=>{if(c_(e,i))return;f_(t,e)},v_)}function bw(t,e){let n=e==null?void 0:fo.get(e);if(n==null){gp(t);return}if(u_(n))return;window.setTimeout(()=>{if(u_(n))return;gp(t)},v_)}var Zl=ti.invalidateQueries.bind(ti);ti.invalidateQueries=(...t)=>{let e=vw(t);if(e!=null)__(e);return Zl(...t)};function f_(t,e){if(t===ti)return Zl({queryKey:e});return t.invalidateQueries({queryKey:e})}function gp(t){if(t===ti)return Zl();return t.invalidateQueries()}var d_=!1;function Mw(t=ti){if(d_||typeof window>"u")return;d_=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!rw(e.data))return;let n=xw(e.data);if(n!=null)_w(n);let i=pw(e.data);if(i==null)return;if(i.length===0){bw(t,n);return}for(let s of i)Sw(t,s,n)})}Mw();var Ew="./actions";function Tw(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function x_(t={}){let e=t.endpoint??Tw(Ew),n=t.fetch??globalThis.fetch,i=(a,r,o,l)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":l},body:JSON.stringify({action:a,args:r??{},actionCallId:l})}),s=async(a,r)=>{let o=await a.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${r} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(a,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let o=async(l)=>{Zu();let c=b_();yw(c);let f=await i(r,l,e,c);if(!f.ok){let d=await m_(f);if(f.status===404&&r_(d))h_(c),Zu();if(lw(d)){let u=await fw(d.error.code);if(!("retrySafe"in d)||d.retrySafe!==!0)throw new Ps("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=dw(e,u.iframeSrc);if(p==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);Zu();let y=await i(r,l,p,c);if(!y.ok){let S=await m_(y);if(y.status===404&&r_(S))h_(c),Zu();throw p_(r,"failed after auth refresh",y,S)}return s(y,r)}throw p_(r,"failed",f,d)}return s(f,r)};return(l)=>o(l).catch((c)=>{if(!yp||c instanceof Ps)throw c;throw new Ps(vp,0,void 0,!1,void 0,[],String(c))})}})}function p_(t,e,n,i){let s=t_(i),a=Dw(t,e,n.status,i);return new Ps(!yp?Cw(i,a):s.length>0?e_(s):Nw(n.status,i),n.status,Ow(n),ww(i),Sp(i),s,a)}function ww(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var Aw="Something went wrong. Please try again.",Rw="The app is busy right now. Please try again in a moment.",vp="The app could not confirm the result. Reload to check your changes before trying again.",xp=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function Cw(t,e){let n=S_(t),i=Sp(t);return i!==void 0&&xp.has(i)&&n!==void 0&&n.length>0?n:e}function Nw(t,e){let n=S_(e),i=Sp(e);if(i!==void 0&&xp.has(i)&&n!==void 0&&n.length>0)return n;if(i==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(i==="action_outcome_unknown")return vp;if(n!==void 0&&/^response validation failed\b/.test(n))return vp;if(t<502&&n!==void 0&&Uw(n))return n;return t===429||t>=502?Rw:Aw}function Dw(t,e,n,i){let s=typeof i==="string"?i:JSON.stringify(i??null);return`action ${t} ${e}: ${n} ${s}`}function S_(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var Lw=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function Uw(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!Lw.test(t)}function Sp(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&xp.has(n)?n:void 0}function Ow(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let i=Date.parse(e);if(Number.isFinite(i))return Math.max(0,i-Date.now());return}async function m_(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function b_(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var mP=i_({isKnownCall:(t)=>fo.has(t)||Qu.has(t),refresh:()=>{gp(ti)}});function BM(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(BM)}catch(t){console.error(t)}}function Mp(t,e){var n=t.length;t.push(e);t:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<Ku(s,e))t[i]=e,t[n]=s,n=i;else break t}}function _s(t){return t.length===0?null:t[0]}function th(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>Ku(o,n))l<s&&0>Ku(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>Ku(c,n))t[i]=c,t[l]=n,i=l;else break t}}return e}function Ku(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var ns=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Ep=performance,ns=function(){return Ep.now()};else Ju=Date,Tp=Ju.now(),ns=function(){return Ju.now()-Tp};var Ep,Ju,Tp,Fs=[],xa=[],Iw=1,Ii=null,Yn=3,wp=!1,Kl=!1,Jl=!1,Rp=!1,E_=typeof setTimeout==="function"?setTimeout:null,T_=typeof clearTimeout==="function"?clearTimeout:null,M_=typeof setImmediate<"u"?setImmediate:null;function ju(t){for(var e=_s(xa);e!==null;){if(e.callback===null)th(xa);else if(e.startTime<=t)th(xa),e.sortIndex=e.expirationTime,Mp(Fs,e);else break;e=_s(xa)}}function Cp(t){if(Jl=!1,ju(t),!Kl)if(_s(Fs)!==null)Kl=!0,mo||(mo=!0,po());else{var e=_s(xa);e!==null&&Np(Cp,e.startTime-t)}}var mo=!1,jl=-1,w_=5,A_=-1;function R_(){return Rp?!0:fr.unstable_now()-A_<w_?!1:!0}function bp(){if(Rp=!1,mo){var t=fr.unstable_now();A_=t;var e=!0;try{t:{Kl=!1,Jl&&(Jl=!1,T_(jl),jl=-1),wp=!0;var n=Yn;try{e:{ju(t);for(Ii=_s(Fs);Ii!==null&&!(Ii.expirationTime>t&&R_());){var i=Ii.callback;if(typeof i==="function"){Ii.callback=null,Yn=Ii.priorityLevel;var s=i(Ii.expirationTime<=t);if(t=fr.unstable_now(),typeof s==="function"){Ii.callback=s,ju(t),e=!0;break e}Ii===_s(Fs)&&th(Fs),ju(t)}else th(Fs);Ii=_s(Fs)}if(Ii!==null)e=!0;else{var a=_s(xa);a!==null&&Np(Cp,a.startTime-t),e=!1}}break t}finally{Ii=null,Yn=n,wp=!1}e=void 0}}finally{e?po():mo=!1}}}var po;if(typeof M_==="function")po=function(){M_(bp)};else if(typeof MessageChannel<"u")$u=new MessageChannel,Ap=$u.port2,$u.port1.onmessage=bp,po=function(){Ap.postMessage(null)};else po=function(){E_(bp,0)};var $u,Ap;function Np(t,e){jl=E_(function(){t(fr.unstable_now())},e)}var eh=5,nh=1,ih=4,dr=3,C_=null,sh=2,ah=function(t){t.callback=null},N_=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w_=0<t?Math.floor(1000/t):5},rh=function(){return Yn},D_=function(t){switch(Yn){case 1:case 2:case 3:var e=3;break;default:e=Yn}var n=Yn;Yn=e;try{return t()}finally{Yn=n}},oh=function(){Rp=!0},L_=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Yn;Yn=t;try{return e()}finally{Yn=n}},pr=function(t,e,n){var i=fr.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5000}return s=n+s,t={id:Iw++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,Mp(xa,t),_s(Fs)===null&&t===_s(xa)&&(Jl?(T_(jl),jl=-1):Jl=!0,Np(Cp,n-i))):(t.sortIndex=s,Mp(Fs,t),Kl||wp||(Kl=!0,mo||(mo=!0,po()))),t},lh=R_,U_=function(t){var e=Yn;return function(){var n=Yn;Yn=e;try{return t.apply(this,arguments)}finally{Yn=n}}};function O_(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O_)}catch(t){console.error(t)}}function Pw(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Sa(){}var Fw={d:{f:Sa,r:function(){throw Error(Pw(522))},D:Sa,C:Sa,L:Sa,m:Sa,X:Sa,S:Sa,M:Sa},p:0,findDOMNode:null};var Dp=Fw;O_();function it(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zw(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Gc(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function sS(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function aS(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function I_(t){if(Gc(t)!==t)throw Error(it(188))}function Hw(t){var e=t.alternate;if(!e){if(e=Gc(t),e===null)throw Error(it(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return I_(s),t;if(a===i)return I_(s),e;a=a.sibling}throw Error(it(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(it(189))}}if(n.alternate!==i)throw Error(it(190))}if(n.tag!==3)throw Error(it(188));return n.stateNode.current===n?t:e}function rS(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=rS(t),e!==null)return e;t=t.sibling}return null}var We=Object.assign,Gw=Symbol.for("react.element"),ch=Symbol.for("react.transitional.element"),ac=Symbol.for("react.portal"),So=Symbol.for("react.fragment"),oS=Symbol.for("react.strict_mode"),um=Symbol.for("react.profiler"),lS=Symbol.for("react.consumer"),Xs=Symbol.for("react.context"),og=Symbol.for("react.forward_ref"),hm=Symbol.for("react.suspense"),fm=Symbol.for("react.suspense_list"),lg=Symbol.for("react.memo"),ba=Symbol.for("react.lazy"),dm=Symbol.for("react.activity"),kw=Symbol.for("react.memo_cache_sentinel"),P_=Symbol.iterator;function $l(t){if(t===null||typeof t!=="object")return null;return t=P_&&t[P_]||t["@@iterator"],typeof t==="function"?t:null}var Vw=Symbol.for("react.client.reference");function pm(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===Vw?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case So:return"Fragment";case um:return"Profiler";case oS:return"StrictMode";case hm:return"Suspense";case fm:return"SuspenseList";case dm:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case ac:return"Portal";case Xs:return t.displayName||"Context";case lS:return(t._context.displayName||"Context")+".Consumer";case og:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case lg:return e=t.displayName||null,e!==null?e:pm(t.type)||"Memo";case ba:e=t._payload,t=t._init;try{return pm(t(e))}catch(n){}}return null}var rc=Array.isArray,kt=Yu,Me=Dp,Sr={pending:!1,data:null,method:null,action:null},mm=[],bo=-1;function Es(t){return{current:t}}function Nn(t){0>bo||(t.current=mm[bo],mm[bo]=null,bo--)}function He(t,e){bo++,mm[bo]=t.current,t.current=e}var Ms=Es(null),Ac=Es(null),Ua=Es(null),zh=Es(null);function Hh(t,e){switch(He(Ua,e),He(Ac,t),He(Ms,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?Gx(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Gx(e),t=AM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nn(Ms),He(Ms,t)}function Ho(){Nn(Ms),Nn(Ac),Nn(Ua)}function gm(t){t.memoizedState!==null&&He(zh,t);var e=Ms.current,n=AM(e,t.type);e!==n&&(He(Ac,t),He(Ms,n))}function Gh(t){Ac.current===t&&(Nn(Ms),Nn(Ac)),zh.current===t&&(Nn(zh),Bc._currentValue=Sr)}var Lp,F_;function gr(t){if(Lp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Lp=e&&e[1]||"",F_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lp+t+F_}var Up=!1;function Op(t,e){if(!t||Up)return"";Up=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var u=p}Reflect.construct(t,[],d)}else{try{d.call()}catch(p){u=p}t.call(d.prototype)}}else{try{throw Error()}catch(p){u=p}(d=t())&&typeof d.catch==="function"&&d.catch(function(){})}}catch(p){if(p&&u&&typeof p.stack==="string")return[p.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=i&&0<=s);break}}}finally{Up=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?gr(n):""}function Ww(t,e){switch(t.tag){case 26:case 27:case 5:return gr(t.type);case 16:return gr("Lazy");case 13:return t.child!==e&&e!==null?gr("Suspense Fallback"):gr("Suspense");case 19:return gr("SuspenseList");case 0:case 15:return Op(t.type,!1);case 11:return Op(t.type.render,!1);case 1:return Op(t.type,!0);case 31:return gr("Activity");default:return""}}function B_(t){try{var e="",n=null;do e+=Ww(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var vm=Object.prototype.hasOwnProperty,cg=pr,Ip=ah,Xw=lh,qw=oh,Ei=ns,Yw=rh,cS=nh,uS=sh,kh=dr,Zw=ih,hS=eh,Qw=void 0,Kw=void 0,kc=null,Ti=null;function Ra(t){if(typeof Qw==="function"&&Kw(t),Ti&&typeof Ti.setStrictMode==="function")try{Ti.setStrictMode(kc,t)}catch(e){}}var wi=Math.clz32?Math.clz32:$w,{log:Jw,LN2:jw}=Math;function $w(t){return t>>>=0,t===0?32:31-(Jw(t)/jw|0)|0}var uh=256,hh=262144,fh=4194304;function vr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function mf(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var s=0,a=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=vr(i):(r&=o,r!==0?s=vr(r):n||(n=o&~t,n!==0&&(s=vr(n))))):(o=i&~a,o!==0?s=vr(o):r!==0?s=vr(r):n||(n=i&~t,n!==0&&(s=vr(n)))),s===0?0:e!==0&&e!==s&&(e&a)===0&&(a=s&-s,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:s}function Vc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function tA(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fS(){var t=fh;return fh<<=1,(fh&62914560)===0&&(fh=4194304),t}function Pp(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function gf(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function eA(t,e,n,i,s,a){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:o,expirationTimes:l,hiddenUpdates:c}=t;for(n=r&~n;0<n;){var f=31-wi(n),d=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var p=u[f];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&dS(t,i,0),a!==0&&s===0&&t.tag!==0&&(t.suspendedLanes|=a&~(r&~e))}function dS(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-wi(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function pS(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-wi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}function mS(t,e){var n=e&-e;return n=(n&42)!==0?1:gS(n),(n&(t.suspendedLanes|e))!==0?0:n}function gS(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ug(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function vS(){var t=Me.p;if(t!==0)return t;return t=window.event,t===void 0?32:PM(t.type)}function z_(t,e){var n=Me.p;try{return Me.p=t,e()}finally{Me.p=n}}var Wa=Math.random().toString(36).slice(2),Pn="__reactFiber$"+Wa,gi="__reactProps$"+Wa,Wc="__reactContainer$"+Wa,ym="__reactEvents$"+Wa,nA="__reactListeners$"+Wa,iA="__reactHandles$"+Wa,H_="__reactResources$"+Wa,Xc="__reactMarker$"+Wa;function hg(t){delete t[Pn],delete t[gi],delete t[ym],delete t[nA],delete t[iA]}function Mo(t){var e=t[Pn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Wc]||n[Pn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=qx(t);t!==null;){if(n=t[Pn])return n;t=qx(t)}return e}t=n,n=t.parentNode}return null}function Jo(t){if(t=t[Pn]||t[Wc]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function oc(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(it(33))}function Uo(t){var e=t[H_];return e||(e=t[H_]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Cn(t){t[Xc]=!0}var yS=new Set,_S={};function Ur(t,e){Go(t,e),Go(t+"Capture",e)}function Go(t,e){_S[t]=e;for(t=0;t<e.length;t++)yS.add(e[t])}var sA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),G_={},k_={};function aA(t){if(vm.call(k_,t))return!0;if(vm.call(G_,t))return!1;if(sA.test(t))return k_[t]=!0;return G_[t]=!0,!1}function Mh(t,e,n){if(aA(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function dh(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Bs(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Fi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function xS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function rA(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get==="function"&&typeof i.set==="function"){var{get:s,set:a}=i;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function _m(t){if(!t._valueTracker){var e=xS(t)?"checked":"value";t._valueTracker=rA(t,e,""+t[e])}}function SS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=xS(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Vh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var oA=/[\n"\\]/g;function Hi(t){return t.replace(oA,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function xm(t,e,n,i,s,a,r,o){if(t.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.type=r:t.removeAttribute("type"),e!=null)if(r==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Fi(e)}else t.value!==""+Fi(e)&&(t.value=""+Fi(e));else r!=="submit"&&r!=="reset"||t.removeAttribute("value");e!=null?Sm(t,r,Fi(e)):n!=null?Sm(t,r,Fi(n)):i!=null&&t.removeAttribute("value"),s==null&&a!=null&&(t.defaultChecked=!!a),s!=null&&(t.checked=s&&typeof s!=="function"&&typeof s!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.name=""+Fi(o):t.removeAttribute("name")}function bS(t,e,n,i,s,a,r,o){if(a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&typeof a!=="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!==void 0&&e!==null)){_m(t);return}n=n!=null?""+Fi(n):"",e=e!=null?""+Fi(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:s,i=typeof i!=="function"&&typeof i!=="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(t.name=r),_m(t)}function Sm(t,e,n){e==="number"&&Vh(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Oo(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{n=""+Fi(n),e=null;for(s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function MS(t,e,n){if(e!=null&&(e=""+Fi(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Fi(n):""}function ES(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(it(92));if(rc(i)){if(1<i.length)throw Error(it(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Fi(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),_m(t)}function ko(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var lA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function V_(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!=="number"||n===0||lA.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function TS(t,e,n){if(e!=null&&typeof e!=="object")throw Error(it(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var s in e)i=e[s],e.hasOwnProperty(s)&&n[s]!==i&&V_(t,s,i)}else for(var a in e)e.hasOwnProperty(a)&&V_(t,a,e[a])}function fg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Eh(t){return uA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qs(){}var bm=null;function dg(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Eo=null,Io=null;function W_(t){var e=Jo(t);if(e&&(t=e.stateNode)){var n=t[gi]||null;t:switch(t=e.stateNode,e.type){case"input":if(xm(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Hi(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=i[gi]||null;if(!s)throw Error(it(90));xm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&SS(i)}break t;case"textarea":MS(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Oo(t,!!n.multiple,e,!1)}}}var Fp=!1;function wS(t,e,n){if(Fp)return t(e,n);Fp=!0;try{var i=t(e);return i}finally{if(Fp=!1,Eo!==null||Io!==null){if(Rf(),Eo&&(e=Eo,t=Io,Io=Eo=null,W_(e),t))for(e=0;e<t.length;e++)W_(t[e])}}}function Rc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[gi]||null;if(i===null)return null;n=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(it(231,e,typeof n));return n}var Js=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mm=!1;if(Js)try{yr={},Object.defineProperty(yr,"passive",{get:function(){Mm=!0}}),window.addEventListener("test",yr,yr),window.removeEventListener("test",yr,yr)}catch(t){Mm=!1}var yr,Ca=null,pg=null,Th=null;function AS(){if(Th)return Th;var t,e=pg,n=e.length,i,s="value"in Ca?Ca.value:Ca.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return Th=s.slice(t,1<i?1-i:void 0)}function wh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ph(){return!0}function X_(){return!1}function vi(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ph:X_,this.isPropagationStopped=X_,this}return We(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ph)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ph)},persist:function(){},isPersistent:ph}),e}var Or={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vf=vi(Or),qc=We({},Or,{view:0,detail:0}),hA=vi(qc),Bp,zp,tc,yf=We({},qc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==tc&&(tc&&t.type==="mousemove"?(Bp=t.screenX-tc.screenX,zp=t.screenY-tc.screenY):zp=Bp=0,tc=t),Bp},movementY:function(t){return"movementY"in t?t.movementY:zp}}),q_=vi(yf),fA=We({},yf,{dataTransfer:0}),dA=vi(fA),pA=We({},qc,{relatedTarget:0}),Hp=vi(pA),mA=We({},Or,{animationName:0,elapsedTime:0,pseudoElement:0}),gA=vi(mA),vA=We({},Or,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),yA=vi(vA),_A=We({},Or,{data:0}),Y_=vi(_A),xA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},SA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function MA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=bA[t])?!!e[t]:!1}function mg(){return MA}var EA=We({},qc,{key:function(t){if(t.key){var e=xA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=wh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?SA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mg,charCode:function(t){return t.type==="keypress"?wh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?wh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),TA=vi(EA),wA=We({},yf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Z_=vi(wA),AA=We({},qc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mg}),RA=vi(AA),CA=We({},Or,{propertyName:0,elapsedTime:0,pseudoElement:0}),NA=vi(CA),DA=We({},yf,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),LA=vi(DA),UA=We({},Or,{newState:0,oldState:0}),OA=vi(UA),IA=[9,13,27,32],gg=Js&&"CompositionEvent"in window,pc=null;Js&&"documentMode"in document&&(pc=document.documentMode);var PA=Js&&"TextEvent"in window&&!pc,RS=Js&&(!gg||pc&&8<pc&&11>=pc),Q_=String.fromCharCode(32),K_=!1;function CS(t,e){switch(t){case"keyup":return IA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function NS(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var To=!1;function FA(t,e){switch(t){case"compositionend":return NS(e);case"keypress":if(e.which!==32)return null;return K_=!0,Q_;case"textInput":return t=e.data,t===Q_&&K_?null:t;default:return null}}function BA(t,e){if(To)return t==="compositionend"||!gg&&CS(t,e)?(t=AS(),Th=pg=Ca=null,To=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return RS&&e.locale!=="ko"?null:e.data;default:return null}}var zA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function J_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!zA[t.type]:e==="textarea"?!0:!1}function DS(t,e,n,i){Eo?Io?Io.push(i):Io=[i]:Eo=i,e=lf(e,"onChange"),0<e.length&&(n=new vf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var mc=null,Cc=null;function HA(t){MM(t,0)}function _f(t){var e=oc(t);if(SS(e))return t}function j_(t,e){if(t==="change")return e}var LS=!1;if(Js){if(Js){if(cc="oninput"in document,!cc)Ah=document.createElement("div"),Ah.setAttribute("oninput","return;"),cc=typeof Ah.oninput==="function";lc=cc}else lc=!1;LS=lc&&(!document.documentMode||9<document.documentMode)}var lc,cc,Ah;function $_(){mc&&(mc.detachEvent("onpropertychange",US),Cc=mc=null)}function US(t){if(t.propertyName==="value"&&_f(Cc)){var e=[];DS(e,Cc,t,dg(t)),wS(HA,e)}}function GA(t,e,n){t==="focusin"?($_(),mc=e,Cc=n,mc.attachEvent("onpropertychange",US)):t==="focusout"&&$_()}function kA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _f(Cc)}function VA(t,e){if(t==="click")return _f(e)}function WA(t,e){if(t==="input"||t==="change")return _f(e)}function XA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ai=typeof Object.is==="function"?Object.is:XA;function Nc(t,e){if(Ai(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!vm.call(e,s)||!Ai(t[s],e[s]))return!1}return!0}function tx(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ex(t,e){var n=tx(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=tx(n)}}function OS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?OS(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function IS(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Vh(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(i){n=!1}if(n)t=e.contentWindow;else break;e=Vh(t.document)}return e}function vg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var qA=Js&&"documentMode"in document&&11>=document.documentMode,wo=null,Em=null,gc=null,Tm=!1;function nx(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Tm||wo==null||wo!==Vh(i)||(i=wo,("selectionStart"in i)&&vg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),gc&&Nc(gc,i)||(gc=i,i=lf(Em,"onSelect"),0<i.length&&(e=new vf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=wo)))}function mr(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ao={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},Gp={},PS={};Js&&(PS=document.createElement("div").style,("AnimationEvent"in window)||(delete Ao.animationend.animation,delete Ao.animationiteration.animation,delete Ao.animationstart.animation),("TransitionEvent"in window)||delete Ao.transitionend.transition);function Ir(t){if(Gp[t])return Gp[t];if(!Ao[t])return t;var e=Ao[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in PS)return Gp[t]=e[n];return t}var FS=Ir("animationend"),BS=Ir("animationiteration"),zS=Ir("animationstart"),YA=Ir("transitionrun"),ZA=Ir("transitionstart"),QA=Ir("transitioncancel"),HS=Ir("transitionend"),GS=new Map,wm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wm.push("scrollEnd");function as(t,e){GS.set(t,e),Ur(e,[t])}var Wh=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},Pi=[],Ro=0,yg=0;function xf(){for(var t=Ro,e=yg=Ro=0;e<t;){var n=Pi[e];Pi[e++]=null;var i=Pi[e];Pi[e++]=null;var s=Pi[e];Pi[e++]=null;var a=Pi[e];if(Pi[e++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&kS(n,s,a)}}function Sf(t,e,n,i){Pi[Ro++]=t,Pi[Ro++]=e,Pi[Ro++]=n,Pi[Ro++]=i,yg|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function _g(t,e,n,i){return Sf(t,e,n,i),Xh(t)}function Pr(t,e){return Sf(t,null,null,e),Xh(t)}function kS(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=t.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(s=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,s&&e!==null&&(s=31-wi(n),t=a.hiddenUpdates,i=t[s],i===null?t[s]=[e]:i.push(e),e.lane=n|536870912),a):null}function Xh(t){if(50<Tc)throw Tc=0,Ym=null,Error(it(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Co={};function KA(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bi(t,e,n,i){return new KA(t,e,n,i)}function xg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Zs(t,e){var n=t.alternate;return n===null?(n=bi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function VS(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Rh(t,e,n,i,s,a){var r=0;if(i=t,typeof t==="function")xg(t)&&(r=1);else if(typeof t==="string")r=nC(t,n,Ms.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case dm:return t=bi(31,n,e,s),t.elementType=dm,t.lanes=a,t;case So:return br(n.children,s,a,e);case oS:r=8,s|=24;break;case um:return t=bi(12,n,e,s|2),t.elementType=um,t.lanes=a,t;case hm:return t=bi(13,n,e,s),t.elementType=hm,t.lanes=a,t;case fm:return t=bi(19,n,e,s),t.elementType=fm,t.lanes=a,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case Xs:r=10;break t;case lS:r=9;break t;case og:r=11;break t;case lg:r=14;break t;case ba:r=16,i=null;break t}r=29,n=Error(it(130,t===null?"null":typeof t,"")),i=null}return e=bi(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function br(t,e,n,i){return t=bi(7,t,i,e),t.lanes=n,t}function kp(t,e,n){return t=bi(6,t,null,e),t.lanes=n,t}function WS(t){var e=bi(18,null,null,0);return e.stateNode=t,e}function Vp(t,e,n){return e=bi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var ix=new WeakMap;function Gi(t,e){if(typeof t==="object"&&t!==null){var n=ix.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:B_(e)},ix.set(t,e),e}return{value:t,source:e,stack:B_(e)}}var No=[],Do=0,qh=null,Dc=0,Bi=[],zi=0,Ha=null,xs=1,Ss="";function Vs(t,e){No[Do++]=Dc,No[Do++]=qh,qh=t,Dc=e}function XS(t,e,n){Bi[zi++]=xs,Bi[zi++]=Ss,Bi[zi++]=Ha,Ha=t;var i=xs;t=Ss;var s=32-wi(i)-1;i&=~(1<<s),n+=1;var a=32-wi(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,xs=1<<32-wi(e)+s|n<<s|i,Ss=a+t}else xs=1<<a|n<<s|i,Ss=t}function Sg(t){t.return!==null&&(Vs(t,1),XS(t,1,0))}function bg(t){for(;t===qh;)qh=No[--Do],No[Do]=null,Dc=No[--Do],No[Do]=null;for(;t===Ha;)Ha=Bi[--zi],Bi[zi]=null,Ss=Bi[--zi],Bi[zi]=null,xs=Bi[--zi],Bi[zi]=null}function qS(t,e){Bi[zi++]=xs,Bi[zi++]=Ss,Bi[zi++]=Ha,xs=e.id,Ss=e.overflow,Ha=t}var Fn=null,Ve=null,me=!1,Oa=null,ki=!1,Am=Error(it(519));function Ga(t){var e=Error(it(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lc(Gi(e,t)),Am}function sx(t){var{stateNode:e,type:n,memoizedProps:i}=t;switch(e[Pn]=t,e[gi]=i,n){case"dialog":oe("cancel",e),oe("close",e);break;case"iframe":case"object":case"embed":oe("load",e);break;case"video":case"audio":for(n=0;n<Pc.length;n++)oe(Pc[n],e);break;case"source":oe("error",e);break;case"img":case"image":case"link":oe("error",e),oe("load",e);break;case"details":oe("toggle",e);break;case"input":oe("invalid",e),bS(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":oe("invalid",e);break;case"textarea":oe("invalid",e),ES(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||wM(e.textContent,n)?(i.popover!=null&&(oe("beforetoggle",e),oe("toggle",e)),i.onScroll!=null&&oe("scroll",e),i.onScrollEnd!=null&&oe("scrollend",e),i.onClick!=null&&(e.onclick=qs),e=!0):e=!1,e||Ga(t,!0)}function ax(t){for(Fn=t.return;Fn;)switch(Fn.tag){case 5:case 31:case 13:ki=!1;return;case 27:case 3:ki=!0;return;default:Fn=Fn.return}}function go(t){if(t!==Fn)return!1;if(!me)return ax(t),me=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||tg(t.type,t.memoizedProps);n=!n}if(n&&Ve&&Ga(t),ax(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(it(317));Ve=Xx(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(it(317));Ve=Xx(t)}else e===27?(e=Ve,Xa(t.type)?(t=sg,sg=null,Ve=t):Ve=e):Ve=Fn?Xi(t.stateNode.nextSibling):null;return!0}function Rr(){Ve=Fn=null,me=!1}function Wp(){var t=Oa;return t!==null&&(pi===null?pi=t:pi.push.apply(pi,t),Oa=null),t}function Lc(t){Oa===null?Oa=[t]:Oa.push(t)}var Rm=Es(null),Fr=null,Ys=null;function Ea(t,e,n){He(Rm,e._currentValue),e._currentValue=n}function Qs(t){t._currentValue=Rm.current,Nn(Rm)}function Cm(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Nm(t,e,n,i){var s=t.child;s!==null&&(s.return=t);for(;s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<e.length;l++)if(o.context===e[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Cm(a.return,n,t),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(it(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Cm(r,n,t),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function jo(t,e,n,i){t=null;for(var s=e,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(it(387));if(r=r.memoizedProps,r!==null){var o=s.type;Ai(s.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(s===zh.current){if(r=s.alternate,r===null)throw Error(it(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(t!==null?t.push(Bc):t=[Bc])}s=s.return}t!==null&&Nm(e,t,n,i),e.flags|=262144}function Yh(t){for(t=t.firstContext;t!==null;){if(!Ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Cr(t){Fr=t,Ys=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Bn(t){return YS(Fr,t)}function mh(t,e){return Fr===null&&Cr(t),YS(t,e)}function YS(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Ys===null){if(t===null)throw Error(it(308));Ys=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ys=Ys.next=e;return n}var JA=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},jA=pr,$A=dr,dn={$$typeof:Xs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mg(){return{controller:new JA,data:new Map,refCount:0}}function Yc(t){t.refCount--,t.refCount===0&&jA($A,function(){t.controller.abort()})}var vc=null,Dm=0,Vo=0,Po=null;function tR(t,e){if(vc===null){var n=vc=[];Dm=0,Vo=Zg(),Po={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Dm++,e.then(rx,rx),e}function rx(){if(--Dm===0&&vc!==null){Po!==null&&(Po.status="fulfilled");var t=vc;vc=null,Vo=0,Po=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function eR(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var s=0;s<n.length;s++)(0,n[s])(e)},function(s){i.status="rejected",i.reason=s;for(s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var ox=kt.S;kt.S=function(t,e){sM=Ei(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&tR(t,e),ox!==null&&ox(t,e)};var Mr=Es(null);function Eg(){var t=Mr.current;return t!==null?t:Pe.pooledCache}function Ch(t,e){e===null?He(Mr,Mr.current):He(Mr,e.pool)}function ZS(){var t=Eg();return t===null?null:{parent:dn._currentValue,pool:t}}var $o=Error(it(460)),Tg=Error(it(474)),bf=Error(it(542)),Zh={then:function(){}};function lx(t){return t=t.status,t==="fulfilled"||t==="rejected"}function QS(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(qs,qs),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,ux(t),t;default:if(typeof e.status==="string")e.then(qs,qs);else{if(t=Pe,t!==null&&100<t.shellSuspendCounter)throw Error(it(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=i}},function(i){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,ux(t),t}throw Er=e,$o}}function _r(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw Er=n,$o;throw n}}var Er=null;function cx(){if(Er===null)throw Error(it(459));var t=Er;return Er=null,t}function ux(t){if(t===$o||t===bf)throw Error(it(483))}var Fo=null,Uc=0;function gh(t){var e=Uc;return Uc+=1,Fo===null&&(Fo=[]),QS(Fo,t,e)}function ec(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function vh(t,e){if(e.$$typeof===Gw)throw Error(it(525));throw t=Object.prototype.toString.call(e),Error(it(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function KS(t){function e(h,m){if(t){var _=h.deletions;_===null?(h.deletions=[m],h.flags|=16):_.push(m)}}function n(h,m){if(!t)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function s(h,m){return h=Zs(h,m),h.index=0,h.sibling=null,h}function a(h,m,_){if(h.index=_,!t)return h.flags|=1048576,m;if(_=h.alternate,_!==null)return _=_.index,_<m?(h.flags|=67108866,m):_;return h.flags|=67108866,m}function r(h){return t&&h.alternate===null&&(h.flags|=67108866),h}function o(h,m,_,x){if(m===null||m.tag!==6)return m=kp(_,h.mode,x),m.return=h,m;return m=s(m,_),m.return=h,m}function l(h,m,_,x){var T=_.type;if(T===So)return f(h,m,_.props.children,x,_.key);if(m!==null&&(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===ba&&_r(T)===m.type))return m=s(m,_.props),ec(m,_),m.return=h,m;return m=Rh(_.type,_.key,_.props,null,h.mode,x),ec(m,_),m.return=h,m}function c(h,m,_,x){if(m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation)return m=Vp(_,h.mode,x),m.return=h,m;return m=s(m,_.children||[]),m.return=h,m}function f(h,m,_,x,T){if(m===null||m.tag!==7)return m=br(_,h.mode,x,T),m.return=h,m;return m=s(m,_),m.return=h,m}function d(h,m,_){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=kp(""+m,h.mode,_),m.return=h,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case ch:return _=Rh(m.type,m.key,m.props,null,h.mode,_),ec(_,m),_.return=h,_;case ac:return m=Vp(m,h.mode,_),m.return=h,m;case ba:return m=_r(m),d(h,m,_)}if(rc(m)||$l(m))return m=br(m,h.mode,_,null),m.return=h,m;if(typeof m.then==="function")return d(h,gh(m),_);if(m.$$typeof===Xs)return d(h,mh(h,m),_);vh(h,m)}return null}function u(h,m,_,x){var T=m!==null?m.key:null;if(typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint")return T!==null?null:o(h,m,""+_,x);if(typeof _==="object"&&_!==null){switch(_.$$typeof){case ch:return _.key===T?l(h,m,_,x):null;case ac:return _.key===T?c(h,m,_,x):null;case ba:return _=_r(_),u(h,m,_,x)}if(rc(_)||$l(_))return T!==null?null:f(h,m,_,x,null);if(typeof _.then==="function")return u(h,m,gh(_),x);if(_.$$typeof===Xs)return u(h,m,mh(h,_),x);vh(h,_)}return null}function p(h,m,_,x,T){if(typeof x==="string"&&x!==""||typeof x==="number"||typeof x==="bigint")return h=h.get(_)||null,o(m,h,""+x,T);if(typeof x==="object"&&x!==null){switch(x.$$typeof){case ch:return h=h.get(x.key===null?_:x.key)||null,l(m,h,x,T);case ac:return h=h.get(x.key===null?_:x.key)||null,c(m,h,x,T);case ba:return x=_r(x),p(h,m,_,x,T)}if(rc(x)||$l(x))return h=h.get(_)||null,f(m,h,x,T,null);if(typeof x.then==="function")return p(h,m,_,gh(x),T);if(x.$$typeof===Xs)return p(h,m,_,mh(m,x),T);vh(m,x)}return null}function y(h,m,_,x){for(var T=null,A=null,v=m,M=m=0,C=null;v!==null&&M<_.length;M++){v.index>M?(C=v,v=null):C=v.sibling;var O=u(h,v,_[M],x);if(O===null){v===null&&(v=C);break}t&&v&&O.alternate===null&&e(h,v),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O,v=C}if(M===_.length)return n(h,v),me&&Vs(h,M),T;if(v===null){for(;M<_.length;M++)v=d(h,_[M],x),v!==null&&(m=a(v,m,M),A===null?T=v:A.sibling=v,A=v);return me&&Vs(h,M),T}for(v=i(v);M<_.length;M++)C=p(v,h,M,_[M],x),C!==null&&(t&&C.alternate!==null&&v.delete(C.key===null?M:C.key),m=a(C,m,M),A===null?T=C:A.sibling=C,A=C);return t&&v.forEach(function(R){return e(h,R)}),me&&Vs(h,M),T}function S(h,m,_,x){if(_==null)throw Error(it(151));for(var T=null,A=null,v=m,M=m=0,C=null,O=_.next();v!==null&&!O.done;M++,O=_.next()){v.index>M?(C=v,v=null):C=v.sibling;var R=u(h,v,O.value,x);if(R===null){v===null&&(v=C);break}t&&v&&R.alternate===null&&e(h,v),m=a(R,m,M),A===null?T=R:A.sibling=R,A=R,v=C}if(O.done)return n(h,v),me&&Vs(h,M),T;if(v===null){for(;!O.done;M++,O=_.next())O=d(h,O.value,x),O!==null&&(m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return me&&Vs(h,M),T}for(v=i(v);!O.done;M++,O=_.next())O=p(v,h,M,O.value,x),O!==null&&(t&&O.alternate!==null&&v.delete(O.key===null?M:O.key),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return t&&v.forEach(function(H){return e(h,H)}),me&&Vs(h,M),T}function g(h,m,_,x){if(typeof _==="object"&&_!==null&&_.type===So&&_.key===null&&(_=_.props.children),typeof _==="object"&&_!==null){switch(_.$$typeof){case ch:t:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===So){if(m.tag===7){n(h,m.sibling),x=s(m,_.props.children),x.return=h,h=x;break t}}else if(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===ba&&_r(T)===m.type){n(h,m.sibling),x=s(m,_.props),ec(x,_),x.return=h,h=x;break t}n(h,m);break}else e(h,m);m=m.sibling}_.type===So?(x=br(_.props.children,h.mode,x,_.key),x.return=h,h=x):(x=Rh(_.type,_.key,_.props,null,h.mode,x),ec(x,_),x.return=h,h=x)}return r(h);case ac:t:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(h,m.sibling),x=s(m,_.children||[]),x.return=h,h=x;break t}else{n(h,m);break}else e(h,m);m=m.sibling}x=Vp(_,h.mode,x),x.return=h,h=x}return r(h);case ba:return _=_r(_),g(h,m,_,x)}if(rc(_))return y(h,m,_,x);if($l(_)){if(T=$l(_),typeof T!=="function")throw Error(it(150));return _=T.call(_),S(h,m,_,x)}if(typeof _.then==="function")return g(h,m,gh(_),x);if(_.$$typeof===Xs)return g(h,m,mh(h,_),x);vh(h,_)}return typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint"?(_=""+_,m!==null&&m.tag===6?(n(h,m.sibling),x=s(m,_),x.return=h,h=x):(n(h,m),x=kp(_,h.mode,x),x.return=h,h=x),r(h)):n(h,m)}return function(h,m,_,x){try{Uc=0;var T=g(h,m,_,x);return Fo=null,T}catch(v){if(v===$o||v===bf)throw v;var A=bi(29,v,null,h.mode);return A.lanes=x,A.return=h,A}finally{}}}var Nr=KS(!0),JS=KS(!1),Ma=!1;function wg(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Tr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function wr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(be&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,e=Xh(t),kS(t,null,n),e}return Sf(t,i,e,n),Xh(t)}function yc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,pS(t,n)}}function Xp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Um=!1;function _c(){if(Um){var t=Po;if(t!==null)throw t}}function xc(t,e,n,i){Um=!1;var s=t.updateQueue;Ma=!1;var{firstBaseUpdate:a,lastBaseUpdate:r}=s,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?(he&u)===u:(i&u)===u){u!==0&&u===Vo&&(Um=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var y=t,S=o;u=e;var g=n;switch(S.tag){case 1:if(y=S.payload,typeof y==="function"){d=y.call(g,d,u);break t}d=y;break t;case 3:y.flags=y.flags&-65537|128;case 0:if(y=S.payload,u=typeof y==="function"?y.call(g,d,u):y,u===null||u===void 0)break t;d=We({},d,u);break t;case 2:Ma=!0}}u=o.callback,u!==null&&(t.flags|=64,p&&(t.flags|=8192),p=s.callbacks,p===null?s.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=d):f=f.next=p,r|=u;if(o=o.next,o===null)if(o=s.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}while(1);f===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Va|=r,t.lanes=r,t.memoizedState=d}}function jS(t,e){if(typeof t!=="function")throw Error(it(191,t));t.call(e)}function $S(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)jS(n[t],e)}var Wo=Es(null),Qh=Es(0);function hx(t,e){t=ea,He(Qh,t),He(Wo,e),ea=t|e.baseLanes}function Om(){He(Qh,ea),He(Wo,Wo.current)}function Ag(){ea=Qh.current,Nn(Wo),Nn(Qh)}var Ri=Es(null),Vi=null;function Ta(t){var e=t.alternate;He(on,on.current&1),He(Ri,t),Vi===null&&(e===null||Wo.current!==null?Vi=t:e.memoizedState!==null&&(Vi=t))}function Im(t){He(on,on.current),He(Ri,t),Vi===null&&(Vi=t)}function tb(t){t.tag===22?(He(on,on.current),He(Ri,t),Vi===null&&(Vi=t)):wa(t)}function wa(){He(on,on.current),He(Ri,Ri.current)}function Si(t){Nn(Ri),Vi===t&&(Vi=null),Nn(on)}var on=Es(0);function Kh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ng(n)||ig(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var js=0,jt=null,Ue=null,hn=null,Jh=!1,Bo=!1,Dr=!1,jh=0,Oc=0,zo=null,nR=0;function en(){throw Error(it(321))}function Rg(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ai(t[n],e[n]))return!1;return!0}function Cg(t,e,n,i,s,a){return js=a,jt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,kt.H=t===null||t.memoizedState===null?Db:Hg,Dr=!1,a=n(i,s),Dr=!1,Bo&&(a=nb(e,n,i,s)),eb(t),a}function eb(t){kt.H=Ic;var e=Ue!==null&&Ue.next!==null;if(js=0,hn=Ue=jt=null,Jh=!1,Oc=0,zo=null,e)throw Error(it(300));t===null||pn||(t=t.dependencies,t!==null&&Yh(t)&&(pn=!0))}function nb(t,e,n,i){jt=t;var s=0;do{if(Bo&&(zo=null),Oc=0,Bo=!1,25<=s)throw Error(it(301));if(s+=1,hn=Ue=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}kt.H=Lb,a=e(n,i)}while(Bo);return a}function iR(){var t=kt.H,e=t.useState()[0];return e=typeof e.then==="function"?Zc(e):e,t=t.useState()[0],(Ue!==null?Ue.memoizedState:null)!==t&&(jt.flags|=1024),e}function Ng(){var t=jh!==0;return jh=0,t}function Dg(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Lg(t){if(Jh){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Jh=!1}js=0,hn=Ue=jt=null,Bo=!1,Oc=jh=0,zo=null}function ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?jt.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(Ue===null){var t=jt.alternate;t=t!==null?t.memoizedState:null}else t=Ue.next;var e=hn===null?jt.memoizedState:hn.next;if(e!==null)hn=e,Ue=t;else{if(t===null){if(jt.alternate===null)throw Error(it(467));throw Error(it(310))}Ue=t,t={memoizedState:Ue.memoizedState,baseState:Ue.baseState,baseQueue:Ue.baseQueue,queue:Ue.queue,next:null},hn===null?jt.memoizedState=hn=t:hn=hn.next=t}return hn}function Mf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zc(t){var e=Oc;return Oc+=1,zo===null&&(zo=[]),t=QS(zo,t,e),e=jt,(hn===null?e.memoizedState:hn.next)===null&&(e=e.alternate,kt.H=e===null||e.memoizedState===null?Db:Hg),t}function Ef(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return Zc(t);if(t.$$typeof===Xs)return Bn(t)}throw Error(it(438,String(t)))}function Ug(t){var e=null,n=jt.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=jt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Mf(),jt.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=kw;return e.index++,n}function $s(t,e){return typeof e==="function"?e(t):e}function Nh(t){var e=ln();return Og(e,Ue,t)}function Og(t,e,n){var i=t.queue;if(i===null)throw Error(it(311));i.lastRenderedReducer=n;var s=t.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}e.baseQueue=s=a,i.pending=null}if(a=t.baseState,s===null)t.memoizedState=a;else{e=s.next;var o=r=null,l=null,c=e,f=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(he&d)===d:(js&d)===d){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Vo&&(f=!0);else if((js&u)===u){c=c.next,u===Vo&&(f=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,jt.lanes|=u,Va|=u;d=c.action,Dr&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else u={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,jt.lanes|=d,Va|=d;c=c.next}while(c!==null&&c!==e);if(l===null?r=a:l.next=o,!Ai(a,t.memoizedState)&&(pn=!0,f&&(n=Po,n!==null)))throw n;t.memoizedState=a,t.baseState=r,t.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function qp(t){var e=ln(),n=e.queue;if(n===null)throw Error(it(311));n.lastRenderedReducer=t;var{dispatch:i,pending:s}=n,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);Ai(a,e.memoizedState)||(pn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function ib(t,e,n){var i=jt,s=ln(),a=me;if(a){if(n===void 0)throw Error(it(407));n=n()}else n=e();var r=!Ai((Ue||s).memoizedState,n);if(r&&(s.memoizedState=n,pn=!0),s=s.queue,Ig(rb.bind(null,i,s,t),[t]),s.getSnapshot!==e||r||hn!==null&&hn.memoizedState.tag&1){if(i.flags|=2048,Xo(9,{destroy:void 0},ab.bind(null,i,s,n,e),null),Pe===null)throw Error(it(349));a||(js&127)!==0||sb(i,e,n)}return n}function sb(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=jt.updateQueue,e===null?(e=Mf(),jt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ab(t,e,n,i){e.value=n,e.getSnapshot=i,ob(e)&&lb(t)}function rb(t,e,n){return n(function(){ob(e)&&lb(t)})}function ob(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ai(t,n)}catch(i){return!0}}function lb(t){var e=Pr(t,2);e!==null&&mi(e,t,2)}function Pm(t){var e=ei();if(typeof t==="function"){var n=t;if(t=n(),Dr){Ra(!0);try{n()}finally{Ra(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$s,lastRenderedState:t},e}function cb(t,e,n,i){return t.baseState=n,Og(t,Ue,typeof i==="function"?i:$s)}function sR(t,e,n,i,s){if(wf(t))throw Error(it(485));if(t=e.action,t!==null){var a={payload:s,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};kt.T!==null?n(!0):a.isTransition=!1,i(a),n=e.pending,n===null?(a.next=e.pending=a,ub(e,a)):(a.next=n.next,e.pending=n.next=a)}}function ub(t,e){var{action:n,payload:i}=e,s=t.state;if(e.isTransition){var a=kt.T,r={};kt.T=r;try{var o=n(s,i),l=kt.S;l!==null&&l(r,o),fx(t,e,o)}catch(c){Fm(t,e,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),kt.T=a}}else try{a=n(s,i),fx(t,e,a)}catch(c){Fm(t,e,c)}}function fx(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(i){dx(t,e,i)},function(i){return Fm(t,e,i)}):dx(t,e,n)}function dx(t,e,n){e.status="fulfilled",e.value=n,hb(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,ub(t,n)))}function Fm(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,hb(e),e=e.next;while(e!==i)}t.action=null}function hb(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function fb(t,e){return e}function px(t,e){if(me){var n=Pe.formState;if(n!==null){t:{var i=jt;if(me){if(Ve){e:{var s=Ve;for(var a=ki;s.nodeType!==8;){if(!a){s=null;break e}if(s=Xi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ve=Xi(s.nextSibling),i=s.data==="F!";break t}}Ga(i)}i=!1}i&&(e=n[0])}}return n=ei(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fb,lastRenderedState:e},n.queue=i,n=Rb.bind(null,jt,i),i.dispatch=n,i=Pm(!1),a=zg.bind(null,jt,!1,i.queue),i=ei(),s={state:e,dispatch:null,action:t,pending:null},i.queue=s,n=sR.bind(null,jt,s,a,n),s.dispatch=n,i.memoizedState=t,[e,n,!1]}function mx(t){var e=ln();return db(e,Ue,t)}function db(t,e,n){if(e=Og(t,e,fb)[0],t=Nh($s)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var i=Zc(e)}catch(r){if(r===$o)throw bf;throw r}else i=e;e=ln();var s=e.queue,a=s.dispatch;return n!==e.memoizedState&&(jt.flags|=2048,Xo(9,{destroy:void 0},aR.bind(null,s,n),null)),[i,a,t]}function aR(t,e){t.action=e}function gx(t){var e=ln(),n=Ue;if(n!==null)return db(e,n,t);ln(),e=e.memoizedState,n=ln();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function Xo(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=jt.updateQueue,e===null&&(e=Mf(),jt.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function pb(){return ln().memoizedState}function Dh(t,e,n,i){var s=ei();jt.flags|=t,s.memoizedState=Xo(1|e,{destroy:void 0},n,i===void 0?null:i)}function Tf(t,e,n,i){var s=ln();i=i===void 0?null:i;var a=s.memoizedState.inst;Ue!==null&&i!==null&&Rg(i,Ue.memoizedState.deps)?s.memoizedState=Xo(e,a,n,i):(jt.flags|=t,s.memoizedState=Xo(1|e,a,n,i))}function vx(t,e){Dh(8390656,8,t,e)}function Ig(t,e){Tf(2048,8,t,e)}function rR(t){jt.flags|=4;var e=jt.updateQueue;if(e===null)e=Mf(),jt.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function mb(t){var e=ln().memoizedState;return rR({ref:e,nextImpl:t}),function(){if((be&2)!==0)throw Error(it(440));return e.impl.apply(void 0,arguments)}}function gb(t,e){return Tf(4,2,t,e)}function vb(t,e){return Tf(4,4,t,e)}function yb(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function _b(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Tf(4,4,yb.bind(null,e,t),n)}function Pg(){}function xb(t,e){var n=ln();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&Rg(e,i[1]))return i[0];return n.memoizedState=[t,e],t}function Sb(t,e){var n=ln();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&Rg(e,i[1]))return i[0];if(i=t(),Dr){Ra(!0);try{t()}finally{Ra(!1)}}return n.memoizedState=[i,e],i}function Fg(t,e,n){if(n===void 0||(js&1073741824)!==0&&(he&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=rM(),jt.lanes|=t,Va|=t,n}function bb(t,e,n,i){if(Ai(n,e))return n;if(Wo.current!==null)return t=Fg(t,n,i),Ai(t,e)||(pn=!0),t;if((js&42)===0||(js&1073741824)!==0&&(he&261930)===0)return pn=!0,t.memoizedState=n;return t=rM(),jt.lanes|=t,Va|=t,e}function Mb(t,e,n,i,s){var a=Me.p;Me.p=a!==0&&8>a?a:8;var r=kt.T,o={};kt.T=o,zg(t,!1,e,n);try{var l=s(),c=kt.S;if(c!==null&&c(o,l),l!==null&&typeof l==="object"&&typeof l.then==="function"){var f=eR(l,i);Sc(t,e,f,Wi(t))}else Sc(t,e,i,Wi(t))}catch(d){Sc(t,e,{then:function(){},status:"rejected",reason:d},Wi())}finally{Me.p=a,r!==null&&o.types!==null&&(r.types=o.types),kt.T=r}}function oR(){}function Bm(t,e,n,i){if(t.tag!==5)throw Error(it(476));var s=Eb(t).queue;Mb(t,s,e,Sr,n===null?oR:function(){return Tb(t),n(i)})}function Eb(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Sr,baseState:Sr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$s,lastRenderedState:Sr},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$s,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Tb(t){var e=Eb(t);e.next===null&&(e=t.alternate.memoizedState),Sc(t,e.next.queue,{},Wi())}function Bg(){return Bn(Bc)}function wb(){return ln().memoizedState}function Ab(){return ln().memoizedState}function lR(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Wi();t=Tr(n);var i=wr(e,t,n);i!==null&&(mi(i,e,n),yc(i,e,n)),e={cache:Mg()},t.payload=e;return}e=e.return}}function cR(t,e,n){var i=Wi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},wf(t)?Cb(e,n):(n=_g(t,e,n,i),n!==null&&(mi(n,t,i),Nb(n,e,i)))}function Rb(t,e,n){var i=Wi();Sc(t,e,n,i)}function Sc(t,e,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(wf(t))Cb(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Ai(o,r))return Sf(t,e,s,0),Pe===null&&xf(),!1}catch(l){}finally{}if(n=_g(t,e,s,i),n!==null)return mi(n,t,i),Nb(n,e,i),!0}return!1}function zg(t,e,n,i){if(i={lane:2,revertLane:Zg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},wf(t)){if(e)throw Error(it(479))}else e=_g(t,n,i,2),e!==null&&mi(e,t,2)}function wf(t){var e=t.alternate;return t===jt||e!==null&&e===jt}function Cb(t,e){Bo=Jh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Nb(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,pS(t,n)}}var Ic={readContext:Bn,use:Ef,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en};Ic.useEffectEvent=en;var Db={readContext:Bn,use:Ef,useCallback:function(t,e){return ei().memoizedState=[t,e===void 0?null:e],t},useContext:Bn,useEffect:vx,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Dh(4194308,4,yb.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Dh(4194308,4,t,e)},useInsertionEffect:function(t,e){Dh(4,2,t,e)},useMemo:function(t,e){var n=ei();e=e===void 0?null:e;var i=t();if(Dr){Ra(!0);try{t()}finally{Ra(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=ei();if(n!==void 0){var s=n(e);if(Dr){Ra(!0);try{n(e)}finally{Ra(!1)}}}else s=e;return i.memoizedState=i.baseState=s,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},i.queue=t,t=t.dispatch=cR.bind(null,jt,t),[i.memoizedState,t]},useRef:function(t){var e=ei();return t={current:t},e.memoizedState=t},useState:function(t){t=Pm(t);var e=t.queue,n=Rb.bind(null,jt,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:Pg,useDeferredValue:function(t,e){var n=ei();return Fg(n,t,e)},useTransition:function(){var t=Pm(!1);return t=Mb.bind(null,jt,t.queue,!0,!1),ei().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=jt,s=ei();if(me){if(n===void 0)throw Error(it(407));n=n()}else{if(n=e(),Pe===null)throw Error(it(349));(he&127)!==0||sb(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,vx(rb.bind(null,i,a,t),[t]),i.flags|=2048,Xo(9,{destroy:void 0},ab.bind(null,i,a,n,e),null),n},useId:function(){var t=ei(),e=Pe.identifierPrefix;if(me){var n=Ss,i=xs;n=(i&~(1<<32-wi(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=jh++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=nR++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Bg,useFormState:px,useActionState:px,useOptimistic:function(t){var e=ei();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=zg.bind(null,jt,!0,n),n.dispatch=e,[t,e]},useMemoCache:Ug,useCacheRefresh:function(){return ei().memoizedState=lR.bind(null,jt)},useEffectEvent:function(t){var e=ei(),n={impl:t};return e.memoizedState=n,function(){if((be&2)!==0)throw Error(it(440));return n.impl.apply(void 0,arguments)}}},Hg={readContext:Bn,use:Ef,useCallback:xb,useContext:Bn,useEffect:Ig,useImperativeHandle:_b,useInsertionEffect:gb,useLayoutEffect:vb,useMemo:Sb,useReducer:Nh,useRef:pb,useState:function(){return Nh($s)},useDebugValue:Pg,useDeferredValue:function(t,e){var n=ln();return bb(n,Ue.memoizedState,t,e)},useTransition:function(){var t=Nh($s)[0],e=ln().memoizedState;return[typeof t==="boolean"?t:Zc(t),e]},useSyncExternalStore:ib,useId:wb,useHostTransitionStatus:Bg,useFormState:mx,useActionState:mx,useOptimistic:function(t,e){var n=ln();return cb(n,Ue,t,e)},useMemoCache:Ug,useCacheRefresh:Ab};Hg.useEffectEvent=mb;var Lb={readContext:Bn,use:Ef,useCallback:xb,useContext:Bn,useEffect:Ig,useImperativeHandle:_b,useInsertionEffect:gb,useLayoutEffect:vb,useMemo:Sb,useReducer:qp,useRef:pb,useState:function(){return qp($s)},useDebugValue:Pg,useDeferredValue:function(t,e){var n=ln();return Ue===null?Fg(n,t,e):bb(n,Ue.memoizedState,t,e)},useTransition:function(){var t=qp($s)[0],e=ln().memoizedState;return[typeof t==="boolean"?t:Zc(t),e]},useSyncExternalStore:ib,useId:wb,useHostTransitionStatus:Bg,useFormState:gx,useActionState:gx,useOptimistic:function(t,e){var n=ln();if(Ue!==null)return cb(n,Ue,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:Ug,useCacheRefresh:Ab};Lb.useEffectEvent=mb;function Yp(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n===null||n===void 0?e:We({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var zm={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Wi(),s=Tr(i);s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=wr(t,s,i),e!==null&&(mi(e,t,i),yc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Wi(),s=Tr(i);s.tag=1,s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=wr(t,s,i),e!==null&&(mi(e,t,i),yc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Wi(),i=Tr(n);i.tag=2,e!==void 0&&e!==null&&(i.callback=e),e=wr(t,i,n),e!==null&&(mi(e,t,n),yc(e,t,n))}};function yx(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!Nc(n,i)||!Nc(s,a):!0}function _x(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&zm.enqueueReplaceState(e,e.state,null)}function Lr(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=We({},n));for(var s in t)n[s]===void 0&&(n[s]=t[s])}return n}function uR(t){Wh(t)}function hR(t){console.error(t)}function fR(t){Wh(t)}function $h(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function xx(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Hm(t,e,n){return n=Tr(n),n.tag=3,n.payload={element:null},n.callback=function(){$h(t,e)},n}function Ub(t){return t=Tr(t),t.tag=3,t}function Ob(t,e,n,i){var s=n.type.getDerivedStateFromError;if(typeof s==="function"){var a=i.value;t.payload=function(){return s(a)},t.callback=function(){xx(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(t.callback=function(){xx(e,n,i),typeof s!=="function"&&(Ia===null?Ia=new Set([this]):Ia.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function dR(t,e,n,i,s){if(n.flags|=32768,i!==null&&typeof i==="object"&&typeof i.then==="function"){if(e=n.alternate,e!==null&&jo(e,n,s,!0),n=Ri.current,n!==null){switch(n.tag){case 31:case 13:return Vi===null?af():n.alternate===null&&nn===0&&(nn=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Zh?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),sm(t,i,s)),!1;case 22:return n.flags|=65536,i===Zh?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),sm(t,i,s)),!1}throw Error(it(435,n.tag))}return sm(t,i,s),af(),!1}if(me)return e=Ri.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,i!==Am&&(t=Error(it(422),{cause:i}),Lc(Gi(t,n)))):(i!==Am&&(e=Error(it(423),{cause:i}),Lc(Gi(e,n))),t=t.current.alternate,t.flags|=65536,s&=-s,t.lanes|=s,i=Gi(i,n),s=Hm(t.stateNode,i,s),Xp(t,s),nn!==4&&(nn=2)),!1;var a=Error(it(520),{cause:i});if(a=Gi(a,n),Ec===null?Ec=[a]:Ec.push(a),nn!==4&&(nn=2),e===null)return!0;i=Gi(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=s&-s,n.lanes|=t,t=Hm(n.stateNode,i,t),Xp(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||a!==null&&typeof a.componentDidCatch==="function"&&(Ia===null||!Ia.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=Ub(s),Ob(s,t,n,i),Xp(n,s),!1}n=n.return}while(n!==null);return!1}var Gg=Error(it(461)),pn=!1;function In(t,e,n,i){e.child=t===null?JS(e,null,n,i):Nr(e,t.child,n,i)}function Sx(t,e,n,i,s){n=n.render;var a=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;if(Cr(e),i=Cg(t,e,n,r,a,s),o=Ng(),t!==null&&!pn)return Dg(t,e,s),ta(t,e,s);return me&&o&&Sg(e),e.flags|=1,In(t,e,i,s),e.child}function bx(t,e,n,i,s){if(t===null){var a=n.type;if(typeof a==="function"&&!xg(a)&&a.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=a,Ib(t,e,a,i,s);return t=Rh(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t}if(a=t.child,!kg(t,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Nc,n(r,i)&&t.ref===e.ref)return ta(t,e,s)}return e.flags|=1,t=Zs(a,i),t.ref=e.ref,t.return=e,e.child=t}function Ib(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(Nc(a,i)&&t.ref===e.ref)if(pn=!1,e.pendingProps=i=a,kg(t,s))(t.flags&131072)!==0&&(pn=!0);else return e.lanes=t.lanes,ta(t,e,s)}return Gm(t,e,n,i,s)}function Pb(t,e,n,i){var s=i.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){i=e.child=t.child;for(s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,e.child=null;return Mx(t,e,a,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ch(e,a!==null?a.cachePool:null),a!==null?hx(e,a):Om(),tb(e);else return i=e.lanes=536870912,Mx(t,e,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Ch(e,a.cachePool),hx(e,a),wa(e),e.memoizedState=null):(t!==null&&Ch(e,null),Om(),wa(e));return In(t,e,s,n),e.child}function uc(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Mx(t,e,n,i,s){var a=Eg();return a=a===null?null:{parent:dn._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&Ch(e,null),Om(),tb(e),t!==null&&jo(t,e,i,!0),e.childLanes=s,null}function Lh(t,e){return e=tf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ex(t,e,n){return Nr(e,t.child,null,n),t=Lh(e,e.pendingProps),t.flags|=2,Si(e),e.memoizedState=null,t}function pR(t,e,n){var i=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(me){if(i.mode==="hidden")return t=Lh(e,i),e.lanes=536870912,uc(null,t);if(Im(e),(t=Ve)?(t=CM(t,ki),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:xs,overflow:Ss}:null,retryLane:536870912,hydrationErrors:null},n=WS(t),n.return=e,e.child=n,Fn=e,Ve=null)):t=null,t===null)throw Ga(e);return e.lanes=536870912,null}return Lh(e,i)}var a=t.memoizedState;if(a!==null){var r=a.dehydrated;if(Im(e),s)if(e.flags&256)e.flags&=-257,e=Ex(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(it(558));else if(pn||jo(t,e,n,!1),s=(n&t.childLanes)!==0,pn||s){if(i=Pe,i!==null&&(r=mS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Pr(t,r),mi(i,t,r),Gg;af(),e=Ex(t,e,n)}else t=a.treeContext,Ve=Xi(r.nextSibling),Fn=e,me=!0,Oa=null,ki=!1,t!==null&&qS(e,t),e=Lh(e,i),e.flags|=4096;return e}return t=Zs(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Uh(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(it(284));if(t===null||t.ref!==n)e.flags|=4194816}}function Gm(t,e,n,i,s){if(Cr(e),n=Cg(t,e,n,i,void 0,s),i=Ng(),t!==null&&!pn)return Dg(t,e,s),ta(t,e,s);return me&&i&&Sg(e),e.flags|=1,In(t,e,n,s),e.child}function Tx(t,e,n,i,s,a){if(Cr(e),e.updateQueue=null,n=nb(e,i,n,s),eb(t),i=Ng(),t!==null&&!pn)return Dg(t,e,a),ta(t,e,a);return me&&i&&Sg(e),e.flags|=1,In(t,e,n,a),e.child}function wx(t,e,n,i,s){if(Cr(e),e.stateNode===null){var a=Co,r=n.contextType;typeof r==="object"&&r!==null&&(a=Bn(r)),a=new n(i,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=zm,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=i,a.state=e.memoizedState,a.refs={},wg(e),r=n.contextType,a.context=typeof r==="object"&&r!==null?Bn(r):Co,a.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(Yp(e,n,r,i),a.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof a.getSnapshotBeforeUpdate==="function"||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(r=a.state,typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&zm.enqueueReplaceState(a,a.state,null),xc(e,i,a,s),_c(),a.state=e.memoizedState),typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!0}else if(t===null){a=e.stateNode;var o=e.memoizedProps,l=Lr(n,o);a.props=l;var c=a.context,f=n.contextType;r=Co,typeof f==="object"&&f!==null&&(r=Bn(f));var d=n.getDerivedStateFromProps;f=typeof d==="function"||typeof a.getSnapshotBeforeUpdate==="function",o=e.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(o||c!==r)&&_x(e,a,i,r),Ma=!1;var u=e.memoizedState;a.state=u,xc(e,i,a,s),_c(),c=e.memoizedState,o||u!==c||Ma?(typeof d==="function"&&(Yp(e,n,d,i),c=e.memoizedState),(l=Ma||yx(e,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==="function"&&(e.flags|=4194308)):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Lm(t,e),r=e.memoizedProps,f=Lr(n,r),a.props=f,d=e.pendingProps,u=a.context,c=n.contextType,l=Co,typeof c==="object"&&c!==null&&(l=Bn(c)),o=n.getDerivedStateFromProps,(c=typeof o==="function"||typeof a.getSnapshotBeforeUpdate==="function")||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(r!==d||u!==l)&&_x(e,a,i,l),Ma=!1,u=e.memoizedState,a.state=u,xc(e,i,a,s),_c();var p=e.memoizedState;r!==d||u!==p||Ma||t!==null&&t.dependencies!==null&&Yh(t.dependencies)?(typeof o==="function"&&(Yp(e,n,o,i),p=e.memoizedState),(f=Ma||yx(e,n,f,i,u,p,l)||t!==null&&t.dependencies!==null&&Yh(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!=="function"&&typeof a.componentWillUpdate!=="function"||(typeof a.componentWillUpdate==="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate==="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate==="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),a.props=i,a.state=p,a.context=l,i=f):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return a=i,Uh(t,e),i=(e.flags&128)!==0,a||i?(a=e.stateNode,n=i&&typeof n.getDerivedStateFromError!=="function"?null:a.render(),e.flags|=1,t!==null&&i?(e.child=Nr(e,t.child,null,s),e.child=Nr(e,null,n,s)):In(t,e,n,s),e.memoizedState=a.state,t=e.child):t=ta(t,e,s),t}function Ax(t,e,n,i){return Rr(),e.flags|=256,In(t,e,n,i),e.child}var Zp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qp(t){return{baseLanes:t,cachePool:ZS()}}function Kp(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Mi),t}function Fb(t,e,n){var i=e.pendingProps,s=!1,a=(e.flags&128)!==0,r;if((r=a)||(r=t!==null&&t.memoizedState===null?!1:(on.current&2)!==0),r&&(s=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(me){if(s?Ta(e):wa(e),(t=Ve)?(t=CM(t,ki),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:xs,overflow:Ss}:null,retryLane:536870912,hydrationErrors:null},n=WS(t),n.return=e,e.child=n,Fn=e,Ve=null)):t=null,t===null)throw Ga(e);return ig(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;if(i=i.fallback,s)return wa(e),s=e.mode,o=tf({mode:"hidden",children:o},s),i=br(i,s,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Qp(n),i.childLanes=Kp(t,r,n),e.memoizedState=Zp,uc(null,i);return Ta(e),km(e,o)}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)e.flags&256?(Ta(e),e.flags&=-257,e=Jp(t,e,n)):e.memoizedState!==null?(wa(e),e.child=t.child,e.flags|=128,e=null):(wa(e),o=i.fallback,s=e.mode,i=tf({mode:"visible",children:i.children},s),o=br(o,s,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,Nr(e,t.child,null,n),i=e.child,i.memoizedState=Qp(n),i.childLanes=Kp(t,r,n),e.memoizedState=Zp,e=uc(null,i));else if(Ta(e),ig(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(it(419)),i.stack="",i.digest=r,Lc({value:i,source:null,stack:null}),e=Jp(t,e,n)}else if(pn||jo(t,e,n,!1),r=(n&t.childLanes)!==0,pn||r){if(r=Pe,r!==null&&(i=mS(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Pr(t,i),mi(r,t,i),Gg;ng(o)||af(),e=Jp(t,e,n)}else ng(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,Ve=Xi(o.nextSibling),Fn=e,me=!0,Oa=null,ki=!1,t!==null&&qS(e,t),e=km(e,i.children),e.flags|=4096);return e}if(s)return wa(e),o=i.fallback,s=e.mode,l=t.child,c=l.sibling,i=Zs(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Zs(c,o):(o=br(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,uc(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Qp(n):(s=o.cachePool,s!==null?(l=dn._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=ZS(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=Kp(t,r,n),e.memoizedState=Zp,uc(t.child,i);return Ta(e),n=t.child,t=n.sibling,n=Zs(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function km(t,e){return e=tf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function tf(t,e){return t=bi(22,t,null,e),t.lanes=0,t}function Jp(t,e,n){return Nr(e,t.child,null,n),t=km(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Rx(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Cm(t.return,e,n)}function jp(t,e,n,i,s,a){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Bb(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=on.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,He(on,r),In(t,e,i,n),i=me?Dc:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Rx(t,n,e);else if(t.tag===19)Rx(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(s){case"forwards":n=e.child;for(s=null;n!==null;)t=n.alternate,t!==null&&Kh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),jp(e,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":n=null,s=e.child;for(e.child=null;s!==null;){if(t=s.alternate,t!==null&&Kh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}jp(e,!0,n,null,a,i);break;case"together":jp(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function ta(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Va|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(jo(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(it(153));if(e.child!==null){t=e.child,n=Zs(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Zs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function kg(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Yh(t)?!0:!1}function mR(t,e,n){switch(e.tag){case 3:Hh(e,e.stateNode.containerInfo),Ea(e,dn,t.memoizedState.cache),Rr();break;case 27:case 5:gm(e);break;case 4:Hh(e,e.stateNode.containerInfo);break;case 10:Ea(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Im(e),null;break;case 13:var i=e.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ta(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return Fb(t,e,n);return Ta(e),t=ta(t,e,n),t!==null?t.sibling:null}Ta(e);break;case 19:var s=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(jo(t,e,n,!1),i=(n&e.childLanes)!==0),s){if(i)return Bb(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),He(on,on.current),i)break;else return null;case 22:return e.lanes=0,Pb(t,e,n,e.pendingProps);case 24:Ea(e,dn,t.memoizedState.cache)}return ta(t,e,n)}function zb(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)pn=!0;else{if(!kg(t,n)&&(e.flags&128)===0)return pn=!1,mR(t,e,n);pn=(t.flags&131072)!==0?!0:!1}else pn=!1,me&&(e.flags&1048576)!==0&&XS(e,Dc,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=_r(e.elementType),e.type=t,typeof t==="function")xg(t)?(i=Lr(t,i),e.tag=1,e=wx(null,e,t,i,n)):(e.tag=0,e=Gm(null,e,t,i,n));else{if(t!==void 0&&t!==null){var s=t.$$typeof;if(s===og){e.tag=11,e=Sx(null,e,t,i,n);break t}else if(s===lg){e.tag=14,e=bx(null,e,t,i,n);break t}}throw e=pm(t)||t,Error(it(306,e,""))}}return e;case 0:return Gm(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,s=Lr(i,e.pendingProps),wx(t,e,i,s,n);case 3:t:{if(Hh(e,e.stateNode.containerInfo),t===null)throw Error(it(387));i=e.pendingProps;var a=e.memoizedState;s=a.element,Lm(t,e),xc(e,i,null,n);var r=e.memoizedState;if(i=r.cache,Ea(e,dn,i),i!==a.cache&&Nm(e,[dn],n,!0),_c(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=Ax(t,e,i,n);break t}else if(i!==s){s=Gi(Error(it(424)),e),Lc(s),e=Ax(t,e,i,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}Ve=Xi(t.firstChild),Fn=e,me=!0,Oa=null,ki=!0,n=JS(e,null,i,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Rr(),i===s){e=ta(t,e,n);break t}In(t,e,i,n)}e=e.child}return e;case 26:return Uh(t,e),t===null?(n=Zx(e.type,null,e.pendingProps,null))?e.memoizedState=n:me||(n=e.type,t=e.pendingProps,i=cf(Ua.current).createElement(n),i[Pn]=e,i[gi]=t,zn(i,n,t),Cn(i),e.stateNode=i):e.memoizedState=Zx(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return gm(e),t===null&&me&&(i=e.stateNode=NM(e.type,e.pendingProps,Ua.current),Fn=e,ki=!0,s=Ve,Xa(e.type)?(sg=s,Ve=Xi(i.firstChild)):Ve=s),In(t,e,e.pendingProps.children,n),Uh(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&me){if(s=i=Ve)i=VR(i,e.type,e.pendingProps,ki),i!==null?(e.stateNode=i,Fn=e,Ve=Xi(i.firstChild),ki=!1,s=!0):s=!1;s||Ga(e)}return gm(e),s=e.type,a=e.pendingProps,r=t!==null?t.memoizedProps:null,i=a.children,tg(s,a)?i=null:r!==null&&tg(s,r)&&(e.flags|=32),e.memoizedState!==null&&(s=Cg(t,e,iR,null,null,n),Bc._currentValue=s),Uh(t,e),In(t,e,i,n),e.child;case 6:if(t===null&&me){if(t=n=Ve)n=WR(n,e.pendingProps,ki),n!==null?(e.stateNode=n,Fn=e,Ve=null,t=!0):t=!1;t||Ga(e)}return null;case 13:return Fb(t,e,n);case 4:return Hh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Nr(e,null,i,n):In(t,e,i,n),e.child;case 11:return Sx(t,e,e.type,e.pendingProps,n);case 7:return In(t,e,e.pendingProps,n),e.child;case 8:return In(t,e,e.pendingProps.children,n),e.child;case 12:return In(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,Ea(e,e.type,i.value),In(t,e,i.children,n),e.child;case 9:return s=e.type._context,i=e.pendingProps.children,Cr(e),s=Bn(s),i=i(s),e.flags|=1,In(t,e,i,n),e.child;case 14:return bx(t,e,e.type,e.pendingProps,n);case 15:return Ib(t,e,e.type,e.pendingProps,n);case 19:return Bb(t,e,n);case 31:return pR(t,e,n);case 22:return Pb(t,e,n,e.pendingProps);case 24:return Cr(e),i=Bn(dn),t===null?(s=Eg(),s===null&&(s=Pe,a=Mg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),e.memoizedState={parent:i,cache:s},wg(e),Ea(e,dn,s)):((t.lanes&n)!==0&&(Lm(t,e),xc(e,null,null,n),_c()),s=t.memoizedState,a=e.memoizedState,s.parent!==i?(s={parent:i,cache:i},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),Ea(e,dn,i)):(i=a.cache,Ea(e,dn,i),i!==s.cache&&Nm(e,[dn],n,!0))),In(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(it(156,e.tag))}function zs(t){t.flags|=4}function $p(t,e,n,i,s){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(s&335544128)===s)if(t.stateNode.complete)t.flags|=8192;else if(cM())t.flags|=8192;else throw Er=Zh,Tg}else t.flags&=-16777217}function Cx(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!UM(e))if(cM())t.flags|=8192;else throw Er=Zh,Tg}function yh(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?fS():536870912,t.lanes|=e,qo|=e)}function nc(t,e){if(!me)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ke(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function gR(t,e,n){var i=e.pendingProps;switch(bg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(e),null;case 1:return ke(e),null;case 3:if(n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Qs(dn),Ho(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)go(e)?zs(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Wp());return ke(e),null;case 26:var{type:s,memoizedState:a}=e;return t===null?(zs(e),a!==null?(ke(e),Cx(e,a)):(ke(e),$p(e,s,null,i,n))):a?a!==t.memoizedState?(zs(e),ke(e),Cx(e,a)):(ke(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&zs(e),ke(e),$p(e,s,t,i,n)),null;case 27:if(Gh(e),n=Ua.current,s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&zs(e);else{if(!i){if(e.stateNode===null)throw Error(it(166));return ke(e),null}t=Ms.current,go(e)?sx(e,t):(t=NM(s,i,n),e.stateNode=t,zs(e))}return ke(e),null;case 5:if(Gh(e),s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&zs(e);else{if(!i){if(e.stateNode===null)throw Error(it(166));return ke(e),null}if(a=Ms.current,go(e))sx(e,a);else{var r=cf(Ua.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script></script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is==="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is==="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Pn]=e,a[gi]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=a;t:switch(zn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&zs(e)}}return ke(e),$p(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&zs(e);else{if(typeof i!=="string"&&e.stateNode===null)throw Error(it(166));if(t=Ua.current,go(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,s=Fn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}t[Pn]=e,t=t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||wM(t.nodeValue,n)?!0:!1,t||Ga(e,!0)}else t=cf(t).createTextNode(i),t[Pn]=e,e.stateNode=t}return ke(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=go(e),n!==null){if(t===null){if(!i)throw Error(it(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(it(557));t[Pn]=e}else Rr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ke(e),t=!1}else n=Wp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return Si(e),e;return Si(e),null}if((e.flags&128)!==0)throw Error(it(558))}return ke(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(s=go(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(it(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(it(317));s[Pn]=e}else Rr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ke(e),s=!1}else s=Wp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),s=!0;if(!s){if(e.flags&256)return Si(e),e;return Si(e),null}}if(Si(e),(e.flags&128)!==0)return e.lanes=n,e;return n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),yh(e,e.updateQueue),ke(e),null;case 4:return Ho(),t===null&&EM(e.stateNode.containerInfo),ke(e),null;case 10:return Qs(e.type),ke(e),null;case 19:if(Nn(on),i=e.memoizedState,i===null)return ke(e),null;if(s=(e.flags&128)!==0,a=i.rendering,a===null)if(s)nc(i,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=Kh(t),a!==null){e.flags|=128,nc(i,!1),t=a.updateQueue,e.updateQueue=t,yh(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)VS(n,t),n=n.sibling;return He(on,on.current&1|2),me&&Vs(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&Ei()>nf&&(e.flags|=128,s=!0,nc(i,!1),e.lanes=4194304)}else{if(!s)if(t=Kh(a),t!==null){if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,yh(e,t),nc(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!me)return ke(e),null}else 2*Ei()-i.renderingStartTime>nf&&n!==536870912&&(e.flags|=128,s=!0,nc(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(t=i.last,t!==null?t.sibling=a:e.child=a,i.last=a)}if(i.tail!==null)return t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Ei(),t.sibling=null,n=on.current,He(on,s?n&1|2:n&1),me&&Vs(e,i.treeForkCount),t;return ke(e),null;case 22:case 23:return Si(e),Ag(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(ke(e),e.subtreeFlags&6&&(e.flags|=8192)):ke(e),n=e.updateQueue,n!==null&&yh(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Nn(Mr),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Qs(dn),ke(e),null;case 25:return null;case 30:return null}throw Error(it(156,e.tag))}function vR(t,e){switch(bg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Qs(dn),Ho(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Gh(e),null;case 31:if(e.memoizedState!==null){if(Si(e),e.alternate===null)throw Error(it(340));Rr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Si(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(it(340));Rr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nn(on),null;case 4:return Ho(),null;case 10:return Qs(e.type),null;case 22:case 23:return Si(e),Ag(),t!==null&&Nn(Mr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Qs(dn),null;case 25:return null;default:return null}}function Hb(t,e){switch(bg(e),e.tag){case 3:Qs(dn),Ho();break;case 26:case 27:case 5:Gh(e);break;case 4:Ho();break;case 31:e.memoizedState!==null&&Si(e);break;case 13:Si(e);break;case 19:Nn(on);break;case 10:Qs(e.type);break;case 22:case 23:Si(e),Ag(),t!==null&&Nn(Mr);break;case 24:Qs(dn)}}function Qc(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ce(e,e.return,o)}}function ka(t,e,n){try{var i=e.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=e;var l=n,c=o;try{c()}catch(f){Ce(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Ce(e,e.return,f)}}function Gb(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{$S(e,n)}catch(i){Ce(t,t.return,i)}}}function kb(t,e,n){n.props=Lr(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Ce(t,e,i)}}function bc(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n==="function"?t.refCleanup=n(i):n.current=i}}catch(s){Ce(t,e,s)}}function bs(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i==="function")try{i()}catch(s){Ce(t,e,s)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(s){Ce(t,e,s)}else n.current=null}function Vb(t){var{type:e,memoizedProps:n,stateNode:i}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ce(t,t.return,s)}}function tm(t,e,n){try{var i=t.stateNode;FR(i,t.type,n,e),i[gi]=e}catch(s){Ce(t,t.return,s)}}function Wb(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Xa(t.type)||t.tag===4}function em(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Wb(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Xa(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vm(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=qs));else if(i!==4&&(i===27&&Xa(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Vm(t,e,n),t=t.sibling;t!==null;)Vm(t,e,n),t=t.sibling}function ef(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&Xa(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(ef(t,e,n),t=t.sibling;t!==null;)ef(t,e,n),t=t.sibling}function Xb(t){var{stateNode:e,memoizedProps:n}=t;try{for(var i=t.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);zn(e,i,n),e[Pn]=t,e[gi]=n}catch(a){Ce(t,t.return,a)}}var Ws=!1,fn=!1,nm=!1,Nx=typeof WeakSet==="function"?WeakSet:Set,Rn=null;function yR(t,e){if(t=t.containerInfo,jm=df,t=IS(t),vg(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch(S){n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,d=t,u=null;e:for(;;){for(var p;;){if(d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)===null)break;u=d,d=p}for(;;){if(d===t)break e;if(u===n&&++c===s&&(o=r),u===a&&++f===i&&(l=r),(p=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;$m={focusedElem:t,selectionRange:n},df=!1;for(Rn=e;Rn!==null;)if(e=Rn,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Rn=t;else for(;Rn!==null;){switch(e=Rn,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)s=t[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,n=e,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var y=Lr(n.type,s);t=i.getSnapshotBeforeUpdate(y,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(S){Ce(n,n.return,S)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)eg(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":eg(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(it(163))}if(t=e.sibling,t!==null){t.return=e.return,Rn=t;break}Rn=e.return}}function qb(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Gs(t,n),i&4&&Qc(5,n);break;case 1:if(Gs(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Ce(n,n.return,r)}else{var s=Lr(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(s,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Ce(n,n.return,r)}}i&64&&Gb(n),i&512&&bc(n,n.return);break;case 3:if(Gs(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{$S(t,e)}catch(r){Ce(n,n.return,r)}}break;case 27:e===null&&i&4&&Xb(n);case 26:case 5:Gs(t,n),e===null&&i&4&&Vb(n),i&512&&bc(n,n.return);break;case 12:Gs(t,n);break;case 31:Gs(t,n),i&4&&Qb(t,n);break;case 13:Gs(t,n),i&4&&Kb(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=AR.bind(null,n),XR(t,n))));break;case 22:if(i=n.memoizedState!==null||Ws,!i){e=e!==null&&e.memoizedState!==null||fn,s=Ws;var a=fn;Ws=i,(fn=e)&&!a?ks(t,n,(n.subtreeFlags&8772)!==0):Gs(t,n),Ws=s,fn=a}break;case 30:break;default:Gs(t,n)}}function Yb(t){var e=t.alternate;e!==null&&(t.alternate=null,Yb(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&hg(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,di=!1;function Hs(t,e,n){for(n=n.child;n!==null;)Zb(t,e,n),n=n.sibling}function Zb(t,e,n){if(Ti&&typeof Ti.onCommitFiberUnmount==="function")try{Ti.onCommitFiberUnmount(kc,n)}catch(a){}switch(n.tag){case 26:fn||bs(n,e),Hs(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:fn||bs(n,e);var i=Qe,s=di;Xa(n.type)&&(Qe=n.stateNode,di=!1),Hs(t,e,n),wc(n.stateNode),Qe=i,di=s;break;case 5:fn||bs(n,e);case 6:if(i=Qe,s=di,Qe=null,Hs(t,e,n),Qe=i,di=s,Qe!==null)if(di)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(n.stateNode)}catch(a){Ce(n,e,a)}else try{Qe.removeChild(n.stateNode)}catch(a){Ce(n,e,a)}break;case 18:Qe!==null&&(di?(t=Qe,Vx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Ko(t)):Vx(Qe,n.stateNode));break;case 4:i=Qe,s=di,Qe=n.stateNode.containerInfo,di=!0,Hs(t,e,n),Qe=i,di=s;break;case 0:case 11:case 14:case 15:ka(2,n,e),fn||ka(4,n,e),Hs(t,e,n);break;case 1:fn||(bs(n,e),i=n.stateNode,typeof i.componentWillUnmount==="function"&&kb(n,e,i)),Hs(t,e,n);break;case 21:Hs(t,e,n);break;case 22:fn=(i=fn)||n.memoizedState!==null,Hs(t,e,n),fn=i;break;default:Hs(t,e,n)}}function Qb(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ko(t)}catch(n){Ce(e,e.return,n)}}}function Kb(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ko(t)}catch(n){Ce(e,e.return,n)}}function _R(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Nx),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Nx),e;default:throw Error(it(435,t.tag))}}function _h(t,e){var n=_R(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var s=RR.bind(null,t,i);i.then(s,s)}})}function hi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Xa(o.type)){Qe=o.stateNode,di=!1;break t}break;case 5:Qe=o.stateNode,di=!1;break t;case 3:case 4:Qe=o.stateNode.containerInfo,di=!0;break t}o=o.return}if(Qe===null)throw Error(it(160));Zb(a,r,s),Qe=null,di=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Jb(e,t),e=e.sibling}var ss=null;function Jb(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:hi(e,t),fi(t),i&4&&(ka(3,t,t.return),Qc(3,t),ka(5,t,t.return));break;case 1:hi(e,t),fi(t),i&512&&(fn||n===null||bs(n,n.return)),i&64&&Ws&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=ss;if(hi(e,t),fi(t),i&512&&(fn||n===null||bs(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){t:{i=t.type,n=t.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":if(a=s.getElementsByTagName("title")[0],!a||a[Xc]||a[Pn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"));zn(a,i,n),a[Pn]=t,Cn(a),i=a;break t;case"link":var r=Kx("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),zn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=Kx("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),zn(a,i,n),s.head.appendChild(a);break;default:throw Error(it(468,i))}a[Pn]=t,Cn(a),i=a}t.stateNode=i}else Jx(s,t.type,t.stateNode);else t.stateNode=Qx(s,i,t.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Jx(s,t.type,t.stateNode):Qx(s,i,t.memoizedProps)):i===null&&t.stateNode!==null&&tm(t,t.memoizedProps,n.memoizedProps)}break;case 27:hi(e,t),fi(t),i&512&&(fn||n===null||bs(n,n.return)),n!==null&&i&4&&tm(t,t.memoizedProps,n.memoizedProps);break;case 5:if(hi(e,t),fi(t),i&512&&(fn||n===null||bs(n,n.return)),t.flags&32){s=t.stateNode;try{ko(s,"")}catch(y){Ce(t,t.return,y)}}i&4&&t.stateNode!=null&&(s=t.memoizedProps,tm(t,s,n!==null?n.memoizedProps:s)),i&1024&&(nm=!0);break;case 6:if(hi(e,t),fi(t),i&4){if(t.stateNode===null)throw Error(it(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(y){Ce(t,t.return,y)}}break;case 3:if(Ph=null,s=ss,ss=uf(e.containerInfo),hi(e,t),ss=s,fi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ko(e.containerInfo)}catch(y){Ce(t,t.return,y)}nm&&(nm=!1,jb(t));break;case 4:i=ss,ss=uf(t.stateNode.containerInfo),hi(e,t),fi(t),ss=i;break;case 12:hi(e,t),fi(t);break;case 31:hi(e,t),fi(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_h(t,i)));break;case 13:hi(e,t),fi(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(Af=Ei()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_h(t,i)));break;case 22:s=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Ws,f=fn;if(Ws=c||s,fn=f||l,hi(e,t),fn=f,Ws=c,fi(t),i&8192)t:for(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,s&&(n===null||l||Ws||fn||xr(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,u=d!==void 0&&d!==null&&d.hasOwnProperty("display")?d.display:null;o.style.display=u==null||typeof u==="boolean"?"":(""+u).trim()}}catch(y){Ce(l,l.return,y)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(y){Ce(l,l.return,y)}}}else if(e.tag===18){if(n===null){l=e;try{var p=l.stateNode;s?Wx(p,!0):Wx(l.stateNode,!1)}catch(y){Ce(l,l.return,y)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,_h(t,n))));break;case 19:hi(e,t),fi(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_h(t,i)));break;case 30:break;case 21:break;default:hi(e,t),fi(t)}}function fi(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(Wb(i)){n=i;break}i=i.return}if(n==null)throw Error(it(160));switch(n.tag){case 27:var s=n.stateNode,a=em(t);ef(t,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(ko(r,""),n.flags&=-33);var o=em(t);ef(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=em(t);Vm(t,c,l);break;default:throw Error(it(161))}}catch(f){Ce(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function jb(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;jb(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Gs(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)qb(t,e.alternate,e),e=e.sibling}function xr(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ka(4,e,e.return),xr(e);break;case 1:bs(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&kb(e,e.return,n),xr(e);break;case 27:wc(e.stateNode);case 26:case 5:bs(e,e.return),xr(e);break;case 22:e.memoizedState===null&&xr(e);break;case 30:xr(e);break;default:xr(e)}t=t.sibling}}function ks(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var i=e.alternate,s=t,a=e,r=a.flags;switch(a.tag){case 0:case 11:case 15:ks(s,a,n),Qc(4,a);break;case 1:if(ks(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount==="function")try{s.componentDidMount()}catch(c){Ce(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)jS(l[s],o)}catch(c){Ce(i,i.return,c)}}n&&r&64&&Gb(a),bc(a,a.return);break;case 27:Xb(a);case 26:case 5:ks(s,a,n),n&&i===null&&r&4&&Vb(a),bc(a,a.return);break;case 12:ks(s,a,n);break;case 31:ks(s,a,n),n&&r&4&&Qb(s,a);break;case 13:ks(s,a,n),n&&r&4&&Kb(s,a);break;case 22:a.memoizedState===null&&ks(s,a,n),bc(a,a.return);break;case 30:break;default:ks(s,a,n)}e=e.sibling}}function Vg(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Yc(n))}function Wg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Yc(t))}function is(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$b(t,e,n,i),e=e.sibling}function $b(t,e,n,i){var s=e.flags;switch(e.tag){case 0:case 11:case 15:is(t,e,n,i),s&2048&&Qc(9,e);break;case 1:is(t,e,n,i);break;case 3:is(t,e,n,i),s&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Yc(t)));break;case 12:if(s&2048){is(t,e,n,i),t=e.stateNode;try{var a=e.memoizedProps,r=a.id,o=a.onPostCommit;typeof o==="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Ce(e,e.return,l)}}else is(t,e,n,i);break;case 31:is(t,e,n,i);break;case 13:is(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,r=e.alternate,e.memoizedState!==null?a._visibility&2?is(t,e,n,i):Mc(t,e):a._visibility&2?is(t,e,n,i):(a._visibility|=2,yo(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),s&2048&&Vg(r,e);break;case 24:is(t,e,n,i),s&2048&&Wg(e.alternate,e);break;default:is(t,e,n,i)}}function yo(t,e,n,i,s){s=s&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var a=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:yo(a,r,o,l,s),Qc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?yo(a,r,o,l,s):Mc(a,r):(f._visibility|=2,yo(a,r,o,l,s)),s&&c&2048&&Vg(r.alternate,r);break;case 24:yo(a,r,o,l,s),s&&c&2048&&Wg(r.alternate,r);break;default:yo(a,r,o,l,s)}e=e.sibling}}function Mc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,s=i.flags;switch(i.tag){case 22:Mc(n,i),s&2048&&Vg(i.alternate,i);break;case 24:Mc(n,i),s&2048&&Wg(i.alternate,i);break;default:Mc(n,i)}e=e.sibling}}var hc=8192;function vo(t,e,n){if(t.subtreeFlags&hc)for(t=t.child;t!==null;)tM(t,e,n),t=t.sibling}function tM(t,e,n){switch(t.tag){case 26:vo(t,e,n),t.flags&hc&&t.memoizedState!==null&&iC(n,ss,t.memoizedState,t.memoizedProps);break;case 5:vo(t,e,n);break;case 3:case 4:var i=ss;ss=uf(t.stateNode.containerInfo),vo(t,e,n),ss=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=hc,hc=16777216,vo(t,e,n),hc=i):vo(t,e,n));break;default:vo(t,e,n)}}function eM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function ic(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Rn=i,iM(i,t)}eM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)nM(t),t=t.sibling}function nM(t){switch(t.tag){case 0:case 11:case 15:ic(t),t.flags&2048&&ka(9,t,t.return);break;case 3:ic(t);break;case 12:ic(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Oh(t)):ic(t);break;default:ic(t)}}function Oh(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Rn=i,iM(i,t)}eM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ka(8,e,e.return),Oh(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Oh(e));break;default:Oh(e)}t=t.sibling}}function iM(t,e){for(;Rn!==null;){var n=Rn;switch(n.tag){case 0:case 11:case 15:ka(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Yc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Rn=i;else t:for(n=t;Rn!==null;){i=Rn;var s=i.sibling,a=i.return;if(Yb(i),i===n){Rn=null;break t}if(s!==null){s.return=a,Rn=s;break t}Rn=a}}}var xR={getCacheForType:function(t){var e=Bn(dn),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Bn(dn).controller.signal}},SR=typeof WeakMap==="function"?WeakMap:Map,be=0,Pe=null,le=null,he=0,Re=0,xi=null,Na=!1,tl=!1,Xg=!1,ea=0,nn=0,Va=0,Ar=0,qg=0,Mi=0,qo=0,Ec=null,pi=null,Wm=!1,Af=0,sM=0,nf=1/0,sf=null,Ia=null,yn=0,Pa=null,Yo=null,Ks=0,Xm=0,qm=null,aM=null,Tc=0,Ym=null;function Wi(){return(be&2)!==0&&he!==0?he&-he:kt.T!==null?Zg():vS()}function rM(){if(Mi===0)if((he&536870912)===0||me){var t=hh;hh<<=1,(hh&3932160)===0&&(hh=262144),Mi=t}else Mi=536870912;return t=Ri.current,t!==null&&(t.flags|=32),Mi}function mi(t,e,n){if(t===Pe&&(Re===2||Re===9)||t.cancelPendingCommit!==null)Zo(t,0),Da(t,he,Mi,!1);if(gf(t,n),(be&2)===0||t!==Pe)t===Pe&&((be&2)===0&&(Ar|=n),nn===4&&Da(t,he,Mi,!1)),na(t)}function oM(t,e,n){if((be&6)!==0)throw Error(it(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Vc(t,e),s=i?ER(t,e):im(t,e,!0),a=i;do{if(s===0){tl&&!i&&Da(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!bR(n)){s=im(t,e,!1),a=!1;continue}if(s===2){if(a=e,t.errorRecoveryDisabledLanes&a)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;s=Ec;var l=o.current.memoizedState.isDehydrated;if(l&&(Zo(o,r).flags|=256),r=im(o,r,!1),r!==2){if(Xg&&!l){o.errorRecoveryDisabledLanes|=a,Ar|=a,s=4;break t}a=pi,pi=s,a!==null&&(pi===null?pi=a:pi.push.apply(pi,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Zo(t,0),Da(t,e,0,!0);break}t:{switch(i=t,a=s,a){case 0:case 1:throw Error(it(345));case 4:if((e&4194048)!==e)break;case 6:Da(i,e,Mi,!Na);break t;case 2:pi=null;break;case 3:case 5:break;default:throw Error(it(329))}if((e&62914560)===e&&(s=Af+300-Ei(),10<s)){if(Da(i,e,Mi,!Na),mf(i,0,!0)!==0)break t;Ks=e,i.timeoutHandle=RM(Dx.bind(null,i,n,pi,sf,Wm,e,Mi,Ar,qo,Na,a,"Throttled",-0,0),s);break t}Dx(i,n,pi,sf,Wm,e,Mi,Ar,qo,Na,a,null,-0,0)}}break}while(1);na(t)}function Dx(t,e,n,i,s,a,r,o,l,c,f,d,u,p){if(t.timeoutHandle=-1,d=e.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qs},tM(e,a,d);var y=(a&62914560)===a?Af-Ei():(a&4194048)===a?sM-Ei():0;if(y=sC(d,y),y!==null){Ks=a,t.cancelPendingCommit=y(Ux.bind(null,t,e,a,n,i,s,r,o,l,f,d,null,u,p)),Da(t,a,r,!c);return}}Ux(t,e,a,n,i,s,r,o,l)}function bR(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Ai(a(),s))return!1}catch(r){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Da(t,e,n,i){e&=~qg,e&=~Ar,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var s=e;0<s;){var a=31-wi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&dS(t,n,e)}function Rf(){return(be&6)===0?(Kc(0,!1),!1):!0}function Yg(){if(le!==null){if(Re===0)var t=le.return;else t=le,Ys=Fr=null,Lg(t),Fo=null,Uc=0,t=le;for(;t!==null;)Hb(t.alternate,t),t=t.return;le=null}}function Zo(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,HR(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Ks=0,Yg(),Pe=t,le=n=Zs(t.current,null),he=e,Re=0,xi=null,Na=!1,tl=Vc(t,e),Xg=!1,qo=Mi=qg=Ar=Va=nn=0,pi=Ec=null,Wm=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var s=31-wi(i),a=1<<s;e|=t[s],i&=~a}return ea=e,xf(),n}function lM(t,e){jt=null,kt.H=Ic,e===$o||e===bf?(e=cx(),Re=3):e===Tg?(e=cx(),Re=4):Re=e===Gg?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,xi=e,le===null&&(nn=1,$h(t,Gi(e,t.current)))}function cM(){var t=Ri.current;return t===null?!0:(he&4194048)===he?Vi===null?!0:!1:(he&62914560)===he||(he&536870912)!==0?t===Vi:!1}function uM(){var t=kt.H;return kt.H=Ic,t===null?Ic:t}function hM(){var t=kt.A;return kt.A=xR,t}function af(){nn=4,Na||(he&4194048)!==he&&Ri.current!==null||(tl=!0),(Va&134217727)===0&&(Ar&134217727)===0||Pe===null||Da(Pe,he,Mi,!1)}function im(t,e,n){var i=be;be|=2;var s=uM(),a=hM();if(Pe!==t||he!==e)sf=null,Zo(t,e);e=!1;var r=nn;t:do try{if(Re!==0&&le!==null){var o=le,l=xi;switch(Re){case 8:Yg(),r=6;break t;case 3:case 2:case 9:case 6:Ri.current===null&&(e=!0);var c=Re;if(Re=0,xi=null,Lo(t,o,l,c),n&&tl){r=0;break t}break;default:c=Re,Re=0,xi=null,Lo(t,o,l,c)}}MR(),r=nn;break}catch(f){lM(t,f)}while(1);return e&&t.shellSuspendCounter++,Ys=Fr=null,be=i,kt.H=s,kt.A=a,le===null&&(Pe=null,he=0,xf()),r}function MR(){for(;le!==null;)fM(le)}function ER(t,e){var n=be;be|=2;var i=uM(),s=hM();Pe!==t||he!==e?(sf=null,nf=Ei()+500,Zo(t,e)):tl=Vc(t,e);t:do try{if(Re!==0&&le!==null){e=le;var a=xi;e:switch(Re){case 1:Re=0,xi=null,Lo(t,e,a,1);break;case 2:case 9:if(lx(a)){Re=0,xi=null,Lx(e);break}e=function(){Re!==2&&Re!==9||Pe!==t||(Re=7),na(t)},a.then(e,e);break t;case 3:Re=7;break t;case 4:Re=5;break t;case 7:lx(a)?(Re=0,xi=null,Lx(e)):(Re=0,xi=null,Lo(t,e,a,7));break;case 5:var r=null;switch(le.tag){case 26:r=le.memoizedState;case 5:case 27:var o=le;if(r?UM(r):o.stateNode.complete){Re=0,xi=null;var l=o.sibling;if(l!==null)le=l;else{var c=o.return;c!==null?(le=c,Cf(c)):le=null}break e}}Re=0,xi=null,Lo(t,e,a,5);break;case 6:Re=0,xi=null,Lo(t,e,a,6);break;case 8:Yg(),nn=6;break t;default:throw Error(it(462))}}TR();break}catch(f){lM(t,f)}while(1);if(Ys=Fr=null,kt.H=i,kt.A=s,be=n,le!==null)return 0;return Pe=null,he=0,xf(),nn}function TR(){for(;le!==null&&!Xw();)fM(le)}function fM(t){var e=zb(t.alternate,t,ea);t.memoizedProps=t.pendingProps,e===null?Cf(t):le=e}function Lx(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Tx(n,e,e.pendingProps,e.type,void 0,he);break;case 11:e=Tx(n,e,e.pendingProps,e.type.render,e.ref,he);break;case 5:Lg(e);default:Hb(n,e),e=le=VS(e,ea),e=zb(n,e,ea)}t.memoizedProps=t.pendingProps,e===null?Cf(t):le=e}function Lo(t,e,n,i){Ys=Fr=null,Lg(e),Fo=null,Uc=0;var s=e.return;try{if(dR(t,s,e,n,he)){nn=1,$h(t,Gi(n,t.current)),le=null;return}}catch(a){if(s!==null)throw le=s,a;nn=1,$h(t,Gi(n,t.current)),le=null;return}if(e.flags&32768){if(me||i===1)t=!0;else if(tl||(he&536870912)!==0)t=!1;else if(Na=t=!0,i===2||i===9||i===3||i===6)i=Ri.current,i!==null&&i.tag===13&&(i.flags|=16384);dM(e,t)}else Cf(e)}function Cf(t){var e=t;do{if((e.flags&32768)!==0){dM(e,Na);return}t=e.return;var n=gR(e.alternate,e,ea);if(n!==null){le=n;return}if(e=e.sibling,e!==null){le=e;return}le=e=t}while(e!==null);nn===0&&(nn=5)}function dM(t,e){do{var n=vR(t.alternate,t);if(n!==null){n.flags&=32767,le=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){le=t;return}le=t=n}while(t!==null);nn=6,le=null}function Ux(t,e,n,i,s,a,r,o,l){t.cancelPendingCommit=null;do Nf();while(yn!==0);if((be&6)!==0)throw Error(it(327));if(e!==null){if(e===t.current)throw Error(it(177));if(a=e.lanes|e.childLanes,a|=yg,eA(t,n,a,r,o,l),t===Pe&&(le=Pe=null,he=0),Yo=e,Pa=t,Ks=n,Xm=a,qm=s,aM=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,CR(kh,function(){return yM(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=kt.T,kt.T=null,s=Me.p,Me.p=2,r=be,be|=4;try{yR(t,e,n)}finally{be=r,Me.p=s,kt.T=i}}yn=1,pM(),mM(),gM()}}function pM(){if(yn===1){yn=0;var t=Pa,e=Yo,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=kt.T,kt.T=null;var i=Me.p;Me.p=2;var s=be;be|=4;try{Jb(e,t);var a=$m,r=IS(t.containerInfo),{focusedElem:o,selectionRange:l}=a;if(r!==o&&o&&o.ownerDocument&&OS(o.ownerDocument.documentElement,o)){if(l!==null&&vg(o)){var{start:c,end:f}=l;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var d=o.ownerDocument||document,u=d&&d.defaultView||window;if(u.getSelection){var p=u.getSelection(),y=o.textContent.length,S=Math.min(l.start,y),g=l.end===void 0?S:Math.min(l.end,y);!p.extend&&S>g&&(r=g,g=S,S=r);var h=ex(o,S),m=ex(o,g);if(h&&m&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var _=d.createRange();_.setStart(h.node,h.offset),p.removeAllRanges(),S>g?(p.addRange(_),p.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),p.addRange(_))}}}}d=[];for(p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}df=!!jm,$m=jm=null}finally{be=s,Me.p=i,kt.T=n}}t.current=e,yn=2}}function mM(){if(yn===2){yn=0;var t=Pa,e=Yo,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=kt.T,kt.T=null;var i=Me.p;Me.p=2;var s=be;be|=4;try{qb(t,e.alternate,e)}finally{be=s,Me.p=i,kt.T=n}}yn=3}}function gM(){if(yn===4||yn===3){yn=0,qw();var t=Pa,e=Yo,n=Ks,i=aM;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?yn=5:(yn=0,Yo=Pa=null,vM(t,t.pendingLanes));var s=t.pendingLanes;if(s===0&&(Ia=null),ug(n),e=e.stateNode,Ti&&typeof Ti.onCommitFiberRoot==="function")try{Ti.onCommitFiberRoot(kc,e,void 0,(e.current.flags&128)===128)}catch(l){}if(i!==null){e=kt.T,s=Me.p,Me.p=2,kt.T=null;try{for(var a=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{kt.T=e,Me.p=s}}(Ks&3)!==0&&Nf(),na(t),s=t.pendingLanes,(n&261930)!==0&&(s&42)!==0?t===Ym?Tc++:(Tc=0,Ym=t):Tc=0,Kc(0,!1)}}function vM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Yc(e)))}function Nf(){return pM(),mM(),gM(),yM()}function yM(){if(yn!==5)return!1;var t=Pa,e=Xm;Xm=0;var n=ug(Ks),i=kt.T,s=Me.p;try{Me.p=32>n?32:n,kt.T=null,n=qm,qm=null;var a=Pa,r=Ks;if(yn=0,Yo=Pa=null,Ks=0,(be&6)!==0)throw Error(it(331));var o=be;if(be|=4,nM(a.current),$b(a,a.current,r,n),be=o,Kc(0,!1),Ti&&typeof Ti.onPostCommitFiberRoot==="function")try{Ti.onPostCommitFiberRoot(kc,a)}catch(l){}return!0}finally{Me.p=s,kt.T=i,vM(t,e)}}function Ox(t,e,n){e=Gi(n,e),e=Hm(t.stateNode,e,2),t=wr(t,e,2),t!==null&&(gf(t,2),na(t))}function Ce(t,e,n){if(t.tag===3)Ox(t,t,n);else for(;e!==null;){if(e.tag===3){Ox(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof i.componentDidCatch==="function"&&(Ia===null||!Ia.has(i))){t=Gi(n,t),n=Ub(2),i=wr(e,n,2),i!==null&&(Ob(n,i,e,t),gf(i,2),na(i));break}}e=e.return}}function sm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new SR;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(Xg=!0,s.add(n),t=wR.bind(null,t,e,n),e.then(t,t))}function wR(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Pe===t&&(he&n)===n&&(nn===4||nn===3&&(he&62914560)===he&&300>Ei()-Af?(be&2)===0&&Zo(t,0):qg|=n,qo===he&&(qo=0)),na(t)}function _M(t,e){e===0&&(e=fS()),t=Pr(t,e),t!==null&&(gf(t,e),na(t))}function AR(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),_M(t,n)}function RR(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:i,memoizedState:s}=t;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(it(314))}i!==null&&i.delete(e),_M(t,n)}function CR(t,e){return cg(t,e)}var rf=null,_o=null,Zm=!1,of=!1,am=!1,La=0;function na(t){t!==_o&&t.next===null&&(_o===null?rf=_o=t:_o=_o.next=t),of=!0,Zm||(Zm=!0,DR())}function Kc(t,e){if(!am&&of){am=!0;do{var n=!1;for(var i=rf;i!==null;){if(!e)if(t!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-wi(42|t)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Ix(i,a))}else a=he,a=mf(i,i===Pe?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Vc(i,a)||(n=!0,Ix(i,a));i=i.next}}while(n);am=!1}}function NR(){xM()}function xM(){of=Zm=!1;var t=0;La!==0&&zR()&&(t=La);for(var e=Ei(),n=null,i=rf;i!==null;){var s=i.next,a=SM(i,e);if(a===0)i.next=null,n===null?rf=s:n.next=s,s===null&&(_o=n);else if(n=i,t!==0||(a&3)!==0)of=!0;i=s}yn!==0&&yn!==5||Kc(t,!1),La!==0&&(La=0)}function SM(t,e){for(var{suspendedLanes:n,pingedLanes:i,expirationTimes:s}=t,a=t.pendingLanes&-62914561;0<a;){var r=31-wi(a),o=1<<r,l=s[r];if(l===-1){if((o&n)===0||(o&i)!==0)s[r]=tA(o,e)}else l<=e&&(t.expiredLanes|=o);a&=~o}if(e=Pe,n=he,n=mf(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(Re===2||Re===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Ip(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Vc(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Ip(i),ug(n)){case 2:case 8:n=uS;break;case 32:n=kh;break;case 268435456:n=hS;break;default:n=kh}return i=bM.bind(null,t),n=cg(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Ip(i),t.callbackPriority=2,t.callbackNode=null,2}function bM(t,e){if(yn!==0&&yn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Nf()&&t.callbackNode!==n)return null;var i=he;if(i=mf(t,t===Pe?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0)return null;return oM(t,i,e),SM(t,Ei()),t.callbackNode!=null&&t.callbackNode===n?bM.bind(null,t):null}function Ix(t,e){if(Nf())return null;oM(t,e,!0)}function DR(){GR(function(){(be&6)!==0?cg(cS,NR):xM()})}function Zg(){if(La===0){var t=Vo;t===0&&(t=uh,uh<<=1,(uh&261888)===0&&(uh=256)),La=t}return La}function Px(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:Eh(""+t)}function Fx(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function LR(t,e,n,i,s){if(e==="submit"&&n&&n.stateNode===s){var a=Px((s[gi]||null).action),r=i.submitter;r&&(e=(e=r[gi]||null)?Px(e.formAction):r.getAttribute("formAction"),e!==null&&(a=e,r=null));var o=new vf("action","action",null,i,s);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(La!==0){var l=r?Fx(s,r):new FormData(s);Bm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a==="function"&&(o.preventDefault(),l=r?Fx(s,r):new FormData(s),Bm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(fc=0;fc<wm.length;fc++)dc=wm[fc],Qm=dc.toLowerCase(),Km=dc[0].toUpperCase()+dc.slice(1),as(Qm,"on"+Km);var dc,Qm,Km,fc;as(FS,"onAnimationEnd");as(BS,"onAnimationIteration");as(zS,"onAnimationStart");as("dblclick","onDoubleClick");as("focusin","onFocus");as("focusout","onBlur");as(YA,"onTransitionRun");as(ZA,"onTransitionStart");as(QA,"onTransitionCancel");as(HS,"onTransitionEnd");Go("onMouseEnter",["mouseout","mouseover"]);Go("onMouseLeave",["mouseout","mouseover"]);Go("onPointerEnter",["pointerout","pointerover"]);Go("onPointerLeave",["pointerout","pointerover"]);Ur("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ur("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ur("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ur("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ur("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ur("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),UR=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pc));function MM(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;t:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Wh(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Wh(f)}s.currentTarget=null,a=l}}}}function oe(t,e){var n=e[ym];n===void 0&&(n=e[ym]=new Set);var i=t+"__bubble";n.has(i)||(TM(e,t,2,!1),n.add(i))}function rm(t,e,n){var i=0;e&&(i|=4),TM(n,t,i,e)}var xh="_reactListening"+Math.random().toString(36).slice(2);function EM(t){if(!t[xh]){t[xh]=!0,yS.forEach(function(n){n!=="selectionchange"&&(UR.has(n)||rm(n,!1,t),rm(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[xh]||(e[xh]=!0,rm("selectionchange",!1,e))}}function TM(t,e,n,i){switch(PM(e)){case 2:var s=cC;break;case 8:s=uC;break;default:s=jg}n=s.bind(null,e,n,t),s=void 0,!Mm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function om(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Mo(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}wS(function(){var c=a,f=dg(n),d=[];t:{var u=GS.get(t);if(u!==void 0){var p=vf,y=t;switch(t){case"keypress":if(wh(n)===0)break t;case"keydown":case"keyup":p=TA;break;case"focusin":y="focus",p=Hp;break;case"focusout":y="blur",p=Hp;break;case"beforeblur":case"afterblur":p=Hp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=q_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=dA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=RA;break;case FS:case BS:case zS:p=gA;break;case HS:p=NA;break;case"scroll":case"scrollend":p=hA;break;case"wheel":p=LA;break;case"copy":case"cut":case"paste":p=yA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Z_;break;case"toggle":case"beforetoggle":p=OA}var S=(e&4)!==0,g=!S&&(t==="scroll"||t==="scrollend"),h=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,_;m!==null;){var x=m;if(_=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||_===null||h===null||(x=Rc(m,h),x!=null&&S.push(Fc(m,x,_))),g)break;m=m.return}0<S.length&&(u=new p(u,y,null,n,f),d.push({event:u,listeners:S}))}}if((e&7)===0){t:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==bm&&(y=n.relatedTarget||n.fromElement)&&(Mo(y)||y[Wc]))break t;if(p||u){if(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,p){if(y=n.relatedTarget||n.toElement,p=c,y=y?Mo(y):null,y!==null&&(g=Gc(y),S=y.tag,y!==g||S!==5&&S!==27&&S!==6))y=null}else p=null,y=c;if(p!==y){if(S=q_,x="onMouseLeave",h="onMouseEnter",m="mouse",t==="pointerout"||t==="pointerover")S=Z_,x="onPointerLeave",h="onPointerEnter",m="pointer";if(g=p==null?u:oc(p),_=y==null?u:oc(y),u=new S(x,m+"leave",p,n,f),u.target=g,u.relatedTarget=_,x=null,Mo(f)===c&&(S=new S(h,m+"enter",y,n,f),S.target=_,S.relatedTarget=g,x=S),g=x,p&&y)e:{S=OR,h=p,m=y,_=0;for(x=h;x;x=S(x))_++;x=0;for(var T=m;T;T=S(T))x++;for(;0<_-x;)h=S(h),_--;for(;0<x-_;)m=S(m),x--;for(;_--;){if(h===m||m!==null&&h===m.alternate){S=h;break e}h=S(h),m=S(m)}S=null}else S=null;p!==null&&Bx(d,u,p,S,!1),y!==null&&g!==null&&Bx(d,g,y,S,!0)}}}t:{if(u=c?oc(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=j_;else if(J_(u))if(LS)A=WA;else{A=kA;var v=GA}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&fg(c.elementType)&&(A=j_):A=VA;if(A&&(A=A(t,c))){DS(d,A,n,f);break t}v&&v(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&Sm(u,"number",u.value)}switch(v=c?oc(c):window,t){case"focusin":if(J_(v)||v.contentEditable==="true")wo=v,Em=c,gc=null;break;case"focusout":gc=Em=wo=null;break;case"mousedown":Tm=!0;break;case"contextmenu":case"mouseup":case"dragend":Tm=!1,nx(d,n,f);break;case"selectionchange":if(qA)break;case"keydown":case"keyup":nx(d,n,f)}var M;if(gg)t:{switch(t){case"compositionstart":var C="onCompositionStart";break t;case"compositionend":C="onCompositionEnd";break t;case"compositionupdate":C="onCompositionUpdate";break t}C=void 0}else To?CS(t,n)&&(C="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(C="onCompositionStart");if(C&&(RS&&n.locale!=="ko"&&(To||C!=="onCompositionStart"?C==="onCompositionEnd"&&To&&(M=AS()):(Ca=f,pg=("value"in Ca)?Ca.value:Ca.textContent,To=!0)),v=lf(c,C),0<v.length&&(C=new Y_(C,t,null,n,f),d.push({event:C,listeners:v}),M?C.data=M:(M=NS(n),M!==null&&(C.data=M)))),M=PA?FA(t,n):BA(t,n))C=lf(c,"onBeforeInput"),0<C.length&&(v=new Y_("onBeforeInput","beforeinput",null,n,f),d.push({event:v,listeners:C}),v.data=M);LR(d,t,c,n,f)}MM(d,e)})}function Fc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function lf(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Rc(t,n),s!=null&&i.unshift(Fc(t,s,a)),s=Rc(t,e),s!=null&&i.push(Fc(t,s,a))),t.tag===3)return i;t=t.return}return[]}function OR(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function Bx(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Rc(n,a),c!=null&&r.unshift(Fc(n,c,l))):s||(c=Rc(n,a),c!=null&&r.push(Fc(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var IR=/\r\n?/g,PR=/\u0000|\uFFFD/g;function zx(t){return(typeof t==="string"?t:""+t).replace(IR,`
`).replace(PR,"")}function wM(t,e){return e=zx(e),zx(t)===e?!0:!1}function Le(t,e,n,i,s,a){switch(n){case"children":typeof i==="string"?e==="body"||e==="textarea"&&i===""||ko(t,i):(typeof i==="number"||typeof i==="bigint")&&e!=="body"&&ko(t,""+i);break;case"className":dh(t,"class",i);break;case"tabIndex":dh(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":dh(t,n,i);break;case"style":TS(t,i,a);break;case"data":if(e!=="object"){dh(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i==="function"||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=Eh(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a==="function"&&(n==="formAction"?(e!=="input"&&Le(t,e,"name",s.name,s,null),Le(t,e,"formEncType",s.formEncType,s,null),Le(t,e,"formMethod",s.formMethod,s,null),Le(t,e,"formTarget",s.formTarget,s,null)):(Le(t,e,"encType",s.encType,s,null),Le(t,e,"method",s.method,s,null),Le(t,e,"target",s.target,s,null)));if(i==null||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=Eh(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=qs);break;case"onScroll":i!=null&&oe("scroll",t);break;case"onScrollEnd":i!=null&&oe("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"muted":t.muted=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i==="function"||typeof i==="boolean"||typeof i==="symbol"){t.removeAttribute("xlink:href");break}n=Eh(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i==="function"||typeof i==="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":oe("beforetoggle",t),oe("toggle",t),Mh(t,"popover",i);break;case"xlinkActuate":Bs(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Bs(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Bs(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Bs(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Bs(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Bs(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Bs(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Bs(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Bs(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Mh(t,"is",i);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=cA.get(n)||n,Mh(t,n,i)}}function Jm(t,e,n,i,s,a){switch(n){case"style":TS(t,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));t.innerHTML=n}}break;case"children":typeof i==="string"?ko(t,i):(typeof i==="number"||typeof i==="bigint")&&ko(t,""+i);break;case"onScroll":i!=null&&oe("scroll",t);break;case"onScrollEnd":i!=null&&oe("scrollend",t);break;case"onClick":i!=null&&(t.onclick=qs);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!_S.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),e=n.slice(2,s?n.length-7:void 0),a=t[gi]||null,a=a!=null?a[n]:null,typeof a==="function"&&t.removeEventListener(e,a,s),typeof i==="function")){typeof a!=="function"&&a!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,s);break t}n in t?t[n]=i:i===!0?t.setAttribute(n,""):Mh(t,n,i)}}}function zn(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":oe("error",t),oe("load",t);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(it(137,e));default:Le(t,e,a,r,n,null)}}s&&Le(t,e,"srcSet",n.srcSet,n,null),i&&Le(t,e,"src",n.src,n,null);return;case"input":oe("invalid",t);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(it(137,e));break;default:Le(t,e,i,f,n,null)}}bS(t,a,o,l,c,r,s,!1);return;case"select":oe("invalid",t),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Le(t,e,s,o,n,null)}e=a,n=r,t.multiple=!!i,e!=null?Oo(t,!!i,e,!1):n!=null&&Oo(t,!!i,n,!0);return;case"textarea":oe("invalid",t),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(it(91));break;default:Le(t,e,r,o,n,null)}ES(t,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!=="function"&&typeof i!=="symbol";break;default:Le(t,e,l,i,n,null)}return;case"dialog":oe("beforetoggle",t),oe("toggle",t),oe("cancel",t),oe("close",t);break;case"iframe":case"object":oe("load",t);break;case"video":case"audio":for(i=0;i<Pc.length;i++)oe(Pc[i],t);break;case"image":oe("error",t),oe("load",t);break;case"details":oe("toggle",t);break;case"embed":case"source":case"link":oe("error",t),oe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(it(137,e));default:Le(t,e,c,i,n,null)}return;default:if(fg(e)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Jm(t,e,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Le(t,e,o,i,n,null))}function FR(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Le(t,e,p,null,i,d)}}for(var u in i){var p=i[u];if(d=n[u],i.hasOwnProperty(u)&&(p!=null||d!=null))switch(u){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(it(137,e));break;default:p!==d&&Le(t,e,u,p,i,d)}}xm(t,r,o,l,c,f,a,s);return;case"select":p=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Le(t,e,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Le(t,e,s,a,i,l)}e=o,n=r,i=p,u!=null?Oo(t,!!n,u,!1):!!i!==!!n&&(e!=null?Oo(t,!!n,e,!0):Oo(t,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Le(t,e,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(it(91));break;default:s!==a&&Le(t,e,r,s,i,a)}MS(t,u,p);return;case"option":for(var y in n)if(u=n[y],n.hasOwnProperty(y)&&u!=null&&!i.hasOwnProperty(y))switch(y){case"selected":t.selected=!1;break;default:Le(t,e,y,null,i,u)}for(l in i)if(u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null))switch(l){case"selected":t.selected=u&&typeof u!=="function"&&typeof u!=="symbol";break;default:Le(t,e,l,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&Le(t,e,S,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(it(137,e));break;default:Le(t,e,c,u,i,p)}return;default:if(fg(e)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&Jm(t,e,g,void 0,i,u);for(f in i)u=i[f],p=n[f],!i.hasOwnProperty(f)||u===p||u===void 0&&p===void 0||Jm(t,e,f,u,i,p);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&Le(t,e,h,null,i,u);for(d in i)u=i[d],p=n[d],!i.hasOwnProperty(d)||u===p||u==null&&p==null||Le(t,e,d,u,i,p)}function Hx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function BR(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],{transferSize:a,initiatorType:r,duration:o}=s;if(a&&o&&Hx(r)){r=0,o=s.responseEnd;for(i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,d=l.initiatorType;f&&Hx(d)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(a+r)/(s.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var jm=null,$m=null;function cf(t){return t.nodeType===9?t:t.ownerDocument}function Gx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function AM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function tg(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var lm=null;function zR(){var t=window.event;if(t&&t.type==="popstate"){if(t===lm)return!1;return lm=t,!0}return lm=null,!1}var RM=typeof setTimeout==="function"?setTimeout:void 0,HR=typeof clearTimeout==="function"?clearTimeout:void 0,kx=typeof Promise==="function"?Promise:void 0,GR=typeof queueMicrotask==="function"?queueMicrotask:typeof kx<"u"?function(t){return kx.resolve(null).then(t).catch(kR)}:RM;function kR(t){setTimeout(function(){throw t})}function Xa(t){return t==="head"}function Vx(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(s),Ko(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")wc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,wc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Xc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&wc(t.ownerDocument.body);n=s}while(n);Ko(e)}function Wx(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function eg(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":eg(n),hg(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function VR(t,e,n,i){for(;t.nodeType===1;){var s=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!i)if(e==="input"&&t.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;else if(!t[Xc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(a!==s.rel||t.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||t.getAttribute("title")!==(s.title==null?null:s.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(s.src==null?null:s.src)||t.getAttribute("type")!==(s.type==null?null:s.type)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=Xi(t.nextSibling),t===null)break}return null}function WR(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=Xi(t.nextSibling),t===null)return null}return t}function CM(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=Xi(t.nextSibling),t===null)return null}return t}function ng(t){return t.data==="$?"||t.data==="$~"}function ig(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function XR(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Xi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var sg=null;function Xx(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Xi(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function qx(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function NM(t,e,n){switch(e=cf(n),t){case"html":if(t=e.documentElement,!t)throw Error(it(452));return t;case"head":if(t=e.head,!t)throw Error(it(453));return t;case"body":if(t=e.body,!t)throw Error(it(454));return t;default:throw Error(it(451))}}function wc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);hg(t)}var qi=new Map,Yx=new Set;function uf(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ia=Me.d;Me.d={f:qR,r:YR,D:ZR,C:QR,L:KR,m:JR,X:$R,S:jR,M:tC};function qR(){var t=ia.f(),e=Rf();return t||e}function YR(t){var e=Jo(t);e!==null&&e.tag===5&&e.type==="form"?Tb(e):ia.r(t)}var el=typeof document>"u"?null:document;function DM(t,e,n){var i=el;if(i&&typeof e==="string"&&e){var s=Hi(e);s='link[rel="'+t+'"][href="'+s+'"]',typeof n==="string"&&(s+='[crossorigin="'+n+'"]'),Yx.has(s)||(Yx.add(s),t={rel:t,crossOrigin:n,href:e},i.querySelector(s)===null&&(e=i.createElement("link"),zn(e,"link",t),Cn(e),i.head.appendChild(e)))}}function ZR(t){ia.D(t),DM("dns-prefetch",t,null)}function QR(t,e){ia.C(t,e),DM("preconnect",t,e)}function KR(t,e,n){ia.L(t,e,n);var i=el;if(i&&t&&e){var s='link[rel="preload"][as="'+Hi(e)+'"]';e==="image"?n&&n.imageSrcSet?(s+='[imagesrcset="'+Hi(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(s+='[imagesizes="'+Hi(n.imageSizes)+'"]')):s+='[href="'+Hi(t)+'"]':s+='[href="'+Hi(t)+'"]';var a=s;switch(e){case"style":a=Qo(t);break;case"script":a=nl(t)}qi.has(a)||(t=We({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),qi.set(a,t),i.querySelector(s)!==null||e==="style"&&i.querySelector(Jc(a))||e==="script"&&i.querySelector(jc(a))||(e=i.createElement("link"),zn(e,"link",t),Cn(e),i.head.appendChild(e)))}}function JR(t,e){ia.m(t,e);var n=el;if(n&&t){var i=e&&typeof e.as==="string"?e.as:"script",s='link[rel="modulepreload"][as="'+Hi(i)+'"][href="'+Hi(t)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=nl(t)}if(!qi.has(a)&&(t=We({rel:"modulepreload",href:t},e),qi.set(a,t),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(jc(a)))return}i=n.createElement("link"),zn(i,"link",t),Cn(i),n.head.appendChild(i)}}}function jR(t,e,n){ia.S(t,e,n);var i=el;if(i&&t){var s=Uo(i).hoistableStyles,a=Qo(t);e=e||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Jc(a)))o.loading=5;else{t=We({rel:"stylesheet",href:t,"data-precedence":e},n),(n=qi.get(a))&&Qg(t,n);var l=r=i.createElement("link");Cn(l),zn(l,"link",t),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Ih(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function $R(t,e){ia.X(t,e);var n=el;if(n&&t){var i=Uo(n).hoistableScripts,s=nl(t),a=i.get(s);a||(a=n.querySelector(jc(s)),a||(t=We({src:t,async:!0},e),(e=qi.get(s))&&Kg(t,e),a=n.createElement("script"),Cn(a),zn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function tC(t,e){ia.M(t,e);var n=el;if(n&&t){var i=Uo(n).hoistableScripts,s=nl(t),a=i.get(s);a||(a=n.querySelector(jc(s)),a||(t=We({src:t,async:!0,type:"module"},e),(e=qi.get(s))&&Kg(t,e),a=n.createElement("script"),Cn(a),zn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Zx(t,e,n,i){var s=(s=Ua.current)?uf(s):null;if(!s)throw Error(it(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=Qo(n.href),n=Uo(s).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=Qo(n.href);var a=Uo(s).hoistableStyles,r=a.get(t);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,r),(a=s.querySelector(Jc(t)))&&!a._p&&(r.instance=a,r.state.loading=5),qi.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},qi.set(t,n),a||eC(s,t,n,r.state))),e&&i===null)throw Error(it(528,""));return r}if(e&&i!==null)throw Error(it(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=nl(n),n=Uo(s).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(it(444,t))}}function Qo(t){return'href="'+Hi(t)+'"'}function Jc(t){return'link[rel="stylesheet"]['+t+"]"}function LM(t){return We({},t,{"data-precedence":t.precedence,precedence:null})}function eC(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),zn(e,"link",n),Cn(e),t.head.appendChild(e))}function nl(t){return'[src="'+Hi(t)+'"]'}function jc(t){return"script[async]"+t}function Qx(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Hi(n.href)+'"]');if(i)return e.instance=i,Cn(i),i;var s=We({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Cn(i),zn(i,"style",s),Ih(i,n.precedence,t),e.instance=i;case"stylesheet":s=Qo(n.href);var a=t.querySelector(Jc(s));if(a)return e.state.loading|=4,e.instance=a,Cn(a),a;i=LM(n),(s=qi.get(s))&&Qg(i,s),a=(t.ownerDocument||t).createElement("link"),Cn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),zn(a,"link",i),e.state.loading|=4,Ih(a,n.precedence,t),e.instance=a;case"script":if(a=nl(n.src),s=t.querySelector(jc(a)))return e.instance=s,Cn(s),s;if(i=n,s=qi.get(a))i=We({},n),Kg(i,s);return t=t.ownerDocument||t,s=t.createElement("script"),Cn(s),zn(s,"link",i),t.head.appendChild(s),e.instance=s;case"void":return null;default:throw Error(it(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,Ih(i,n.precedence,t));return e.instance}function Ih(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Qg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Kg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ph=null;function Kx(t,e,n){if(Ph===null){var i=new Map,s=Ph=new Map;s.set(n,i)}else s=Ph,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(t))return i;i.set(t,null),n=n.getElementsByTagName(t);for(s=0;s<n.length;s++){var a=n[s];if(!(a[Xc]||a[Pn]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Jx(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function nC(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function UM(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function iC(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!=="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Qo(i.href),a=e.querySelector(Jc(s));if(a){e=a._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=hf.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,Cn(a);return}a=e.ownerDocument||e,i=LM(i),(s=qi.get(s))&&Qg(i,s),a=a.createElement("link"),Cn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),zn(a,"link",i),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=hf.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var cm=0;function sC(t,e){return t.stylesheets&&t.count===0&&Fh(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&Fh(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},60000+e);0<t.imgBytes&&cm===0&&(cm=62500*BR());var s=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Fh(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>cm?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function hf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Fh(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ff=null;function Fh(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ff=new Map,e.forEach(aC,t),ff=null,hf.call(t))}function aC(t,e){if(!(e.state.loading&4)){var n=ff.get(t);if(n)var i=n.get(null);else{n=new Map,ff.set(t,n);for(var s=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),i=r}i&&n.set(null,i)}s=e.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=hf.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(s,t.firstChild)),e.state.loading|=4}}var Bc={$$typeof:Xs,Provider:null,Consumer:null,_currentValue:Sr,_currentValue2:Sr,_threadCount:0};function rC(t,e,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Pp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pp(0),this.hiddenUpdates=Pp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function oC(t,e,n,i,s,a,r,o,l,c,f,d){return t=new rC(t,e,n,r,l,c,f,d,o),e=1,a===!0&&(e|=24),a=bi(3,null,null,e),t.current=a,a.stateNode=t,e=Mg(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:e},wg(a),t}function lC(t){if(!t)return Co;return t=Co,t}function OM(t,e,n,i,s,a){s=lC(s),i.context===null?i.context=s:i.pendingContext=s,i=Tr(e),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=wr(t,i,e),n!==null&&(mi(n,t,e),yc(n,t,e))}function jx(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Jg(t,e){jx(t,e),(t=t.alternate)&&jx(t,e)}function IM(t){if(t.tag===13||t.tag===31){var e=Pr(t,67108864);e!==null&&mi(e,t,67108864),Jg(t,67108864)}}function $x(t){if(t.tag===13||t.tag===31){var e=Wi();e=gS(e);var n=Pr(t,e);n!==null&&mi(n,t,e),Jg(t,e)}}var df=!0;function cC(t,e,n,i){var s=kt.T;kt.T=null;var a=Me.p;try{Me.p=2,jg(t,e,n,i)}finally{Me.p=a,kt.T=s}}function uC(t,e,n,i){var s=kt.T;kt.T=null;var a=Me.p;try{Me.p=8,jg(t,e,n,i)}finally{Me.p=a,kt.T=s}}function jg(t,e,n,i){if(df){var s=ag(i);if(s===null)om(t,e,i,pf,n),tS(t,i);else if(fC(s,t,e,n,i))i.stopPropagation();else if(tS(t,i),e&4&&-1<hC.indexOf(t)){for(;s!==null;){var a=Jo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=vr(a.pendingLanes);if(r!==0){var o=a;o.pendingLanes|=2;for(o.entangledLanes|=2;r;){var l=1<<31-wi(r);o.entanglements[1]|=l,r&=~l}na(a),(be&6)===0&&(nf=Ei()+500,Kc(0,!1))}}break;case 31:case 13:o=Pr(a,2),o!==null&&mi(o,a,2),Rf(),Jg(a,2)}if(a=ag(i),a===null&&om(t,e,i,pf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else om(t,e,i,null,n)}}function ag(t){return t=dg(t),$g(t)}var pf=null;function $g(t){if(pf=null,t=Mo(t),t!==null){var e=Gc(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=sS(e),t!==null)return t;t=null}else if(n===31){if(t=aS(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return pf=t,null}function PM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Yw()){case cS:return 2;case uS:return 8;case kh:case Zw:return 32;case hS:return 268435456;default:return 32}default:return 32}}var rg=!1,Fa=null,Ba=null,za=null,zc=new Map,Hc=new Map,Aa=[],hC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function tS(t,e){switch(t){case"focusin":case"focusout":Fa=null;break;case"dragenter":case"dragleave":Ba=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":zc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hc.delete(e.pointerId)}}function sc(t,e,n,i,s,a){if(t===null||t.nativeEvent!==a)return t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=Jo(e),e!==null&&IM(e)),t;return t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t}function fC(t,e,n,i,s){switch(e){case"focusin":return Fa=sc(Fa,t,e,n,i,s),!0;case"dragenter":return Ba=sc(Ba,t,e,n,i,s),!0;case"mouseover":return za=sc(za,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return zc.set(a,sc(zc.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Hc.set(a,sc(Hc.get(a)||null,t,e,n,i,s)),!0}return!1}function FM(t){var e=Mo(t.target);if(e!==null){var n=Gc(e);if(n!==null){if(e=n.tag,e===13){if(e=sS(n),e!==null){t.blockedOn=e,z_(t.priority,function(){$x(n)});return}}else if(e===31){if(e=aS(n),e!==null){t.blockedOn=e,z_(t.priority,function(){$x(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bh(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ag(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);bm=i,n.target.dispatchEvent(i),bm=null}else return e=Jo(n),e!==null&&IM(e),t.blockedOn=n,!1;e.shift()}return!0}function eS(t,e,n){Bh(t)&&n.delete(e)}function dC(){rg=!1,Fa!==null&&Bh(Fa)&&(Fa=null),Ba!==null&&Bh(Ba)&&(Ba=null),za!==null&&Bh(za)&&(za=null),zc.forEach(eS),Hc.forEach(eS)}function Sh(t,e){t.blockedOn===e&&(t.blockedOn=null,rg||(rg=!0,pr(dr,dC)))}var bh=null;function nS(t){bh!==t&&(bh=t,pr(dr,function(){bh===t&&(bh=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],s=t[e+2];if(typeof i!=="function")if($g(i||n)===null)continue;else break;var a=Jo(n);a!==null&&(t.splice(e,3),e-=3,Bm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Ko(t){function e(l){return Sh(l,t)}Fa!==null&&Sh(Fa,t),Ba!==null&&Sh(Ba,t),za!==null&&Sh(za,t),zc.forEach(e),Hc.forEach(e);for(var n=0;n<Aa.length;n++){var i=Aa[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<Aa.length&&(n=Aa[0],n.blockedOn===null);)FM(n),n.blockedOn===null&&Aa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[gi]||null;if(typeof a==="function")r||nS(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[gi]||null)o=r.formAction;else if($g(s)!==null)continue}else o=r.action;typeof o==="function"?n[i+1]=o:(n.splice(i,3),i-=3),nS(n)}}}function pC(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var i=!1,s=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function t0(t){this._internalRoot=t}e0.prototype.render=t0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(it(409));var n=e.current,i=Wi();OM(n,i,t,e,null,null)};e0.prototype.unmount=t0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;OM(t.current,2,null,t,null,null),Rf(),e[Wc]=null}};function e0(t){this._internalRoot=t}e0.prototype.unstable_scheduleHydration=function(t){if(t){var e=vS();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Aa.length&&e!==0&&e<Aa[n].priority;n++);Aa.splice(n,0,t),n===0&&FM(t)}};var iS=op;if(iS!=="19.2.5")throw Error(it(527,iS,"19.2.5"));Me.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(it(188));throw t=Object.keys(t).join(","),Error(it(268,t))}return t=Hw(e),t=t!==null?rS(t):null,t=t===null?null:t.stateNode,t};var mC={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:kt,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(xo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!xo.isDisabled&&xo.supportsFiber)try{kc=xo.inject(mC),Ti=xo}catch(t){}}var xo;var n0=function(t,e){if(!zw(t))throw Error(it(299));var n=!1,i="",s=uR,a=hR,r=fR;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=oC(t,1,!1,null,null,n,i,null,s,a,r,pC),t[Wc]=e.current,EM(t),new t0(e)};BM();var x1="187";var S1=0,w0=1,b1=2;var mu=1,M1=2,El=3,Tl=0,Kn=1,Rs=2,Vr=0,gu=1,wl=2,A0=3,R0=4,E1=5;var Al=100,T1=101,w1=102,A1=103,R1=104,C1=200,N1=201,D1=202,L1=203,U1=204,O1=205,I1=206,P1=207,F1=208,B1=209,z1=210,H1=211,G1=212,k1=213,V1=214,W1=0,X1=1,q1=2,C0=3,Y1=4,Z1=5,Q1=6,K1=7,J1=0,j1=1,$1=2,Cs=0,N0=1,D0=2,L0=3,vu=4,U0=5,O0=6,I0=7;var yu=301,Rl=302,ld=303,cd=304,tE=1000,ud=1001,eE=1002,Ja=1003,nE=1004;var _u=1005;var Zi=1006,hd=1007;var ja=1008;var cs=1009,iE=1010,sE=1011,xu=1012,P0=1013,$a=1014,ua=1015,Ns=1016,F0=1017,B0=1018,Wr=1020,aE=35902,rE=35899,oE=1021,lE=1022,ha=1023,Cl=1026,tr=1027,cE=1028,z0=1029,Xr=1030,H0=1031;var G0=1033,fd=33776,dd=33777,pd=33778,md=33779,k0=35840,V0=35841,W0=35842,X0=35843,q0=36196,Y0=37492,Z0=37496,Q0=37488,K0=37489,gd=37490,J0=37491,j0=37808,$0=37809,tv=37810,ev=37811,nv=37812,iv=37813,sv=37814,av=37815,rv=37816,ov=37817,lv=37818,cv=37819,uv=37820,hv=37821,fv=36492,dv=36494,pv=36495,mv=36283,gv=36284,vd=36285,vv=36286;var yv=0,uE=1,qr="",hE="srgb",_v="srgb-linear",xv="linear",Fe="srgb";var fE=512,dE=513,pE=514,Sv=515,mE=516,gE=517,bv=518,Mv=519;var Ev="300 es",Tv=2000;function yC(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function _C(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function fu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function vE(){let t=fu("canvas");return t.style.display="block",t}var zM={},bl=null;function du(...t){let e="THREE."+t.shift();if(bl)bl("log",e,...t);else console.log(e,...t)}function yE(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function zt(...t){t=yE(t);let e="THREE."+t.shift();if(bl)bl("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Vt(...t){t=yE(t);let e="THREE."+t.shift();if(bl)bl("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function cu(...t){let e=t.join(" ");if(e in zM)return;zM[e]=!0,zt(...t)}function _E(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var xE={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class fa{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],HM=1234567,uu=Math.PI/180,Ml=180/Math.PI;function er(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[t&255]+Zn[t>>8&255]+Zn[t>>16&255]+Zn[t>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[n&63|128]+Zn[n>>8&255]+"-"+Zn[n>>16&255]+Zn[n>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function de(t,e,n){return Math.max(e,Math.min(n,t))}function wv(t,e){return(t%e+e)%e}function xC(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function SC(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function hu(t,e,n){return(1-n)*t+n*e}function bC(t,e,n,i){return hu(t,e,1-Math.exp(-n*i))}function MC(t,e=1){return e-Math.abs(wv(t,e*2)-e)}function EC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function TC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function wC(t,e){return t+Math.floor(Math.random()*(e-t+1))}function AC(t,e){return t+Math.random()*(e-t)}function RC(t){return t*(0.5-Math.random())}function CC(t){if(t!==void 0)HM=t;let e=HM+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function NC(t){return t*uu}function DC(t){return t*Ml}function LC(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function UC(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Av(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function OC(t,e,n,i,s){let{cos:a,sin:r}=Math,o=a(n/2),l=r(n/2),c=a((e+i)/2),f=r((e+i)/2),d=a((e-i)/2),u=r((e-i)/2),p=a((i-e)/2),y=r((i-e)/2);switch(s){case"XYX":t.set(o*f,l*d,l*u,o*c);break;case"YZY":t.set(l*u,o*f,l*d,o*c);break;case"ZXZ":t.set(l*d,l*u,o*f,o*c);break;case"XZX":t.set(o*f,l*y,l*p,o*c);break;case"YXY":t.set(l*p,o*f,l*y,o*c);break;case"ZYZ":t.set(l*y,l*p,o*f,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yd(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rv(t,e){if(e.constructor===Float32Array)return t;let n=yd(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Cv(t,e){if(e.constructor===Float32Array)return t;let n=yd(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Nv={DEG2RAD:uu,RAD2DEG:Ml,generateUUID:er,clamp:de,euclideanModulo:wv,mapLinear:xC,inverseLerp:SC,lerp:hu,damp:bC,pingpong:MC,smoothstep:EC,smootherstep:TC,randInt:wC,randFloat:AC,randFloatSpread:RC,seededRandom:CC,degToRad:NC,radToDeg:DC,isPowerOfTwo:LC,ceilPowerOfTwo:UC,floorPowerOfTwo:Av,setQuaternionFromProperEuler:OC,normalize:Cv,denormalize:Rv};class Jt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class da{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],c=n[i+2],f=n[i+3],d=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(f!==y||o!==d||l!==u||c!==p){let S=o*d+l*u+c*p+f*y;if(S<0)d=-d,u=-u,p=-p,y=-y,S=-S;let g=1-r;if(S<0.9995){let h=Math.acos(S),m=Math.sin(h);g=Math.sin(g*h)/m,r=Math.sin(r*h)/m,o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+y*r}else{o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,f=f*g+y*r;let h=1/Math.sqrt(o*o+l*l+c*c+f*f);o*=h,l*=h,c*=h,f*=h}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],c=n[i+3],f=s[a],d=s[a+1],u=s[a+2],p=s[a+3];return t[e]=r*p+c*f+o*u-l*d,t[e+1]=o*p+c*d+l*f-r*u,t[e+2]=l*p+c*u+r*d-o*f,t[e+3]=c*p-r*f-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),c=r(i/2),f=r(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"YXZ":this._x=d*c*f+l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"ZXY":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f-d*u*p;break;case"ZYX":this._x=d*c*f-l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f+d*u*p;break;case"YZX":this._x=d*c*f+l*u*p,this._y=l*u*f+d*c*p,this._z=l*c*p-d*u*f,this._w=l*c*f-d*u*p;break;case"XZY":this._x=d*c*f-l*u*p,this._y=l*u*f-d*c*p,this._z=l*c*p+d*u*f,this._w=l*c*f+d*u*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10],d=n+r+f;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(a-i)*u}else if(n>r&&n>f){let u=2*Math.sqrt(1+n-r-f);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(s+l)/u}else if(r>f){let u=2*Math.sqrt(1+r-n-f);this._w=(s-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+f-n-r);this._w=(a-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:c}=e;return this._x=n*c+a*r+i*l-s*o,this._y=i*c+a*o+s*r-n*l,this._z=s*c+a*l+n*o-i*r,this._w=a*c-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(GM.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(GM.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),c=2*(r*e-s*i),f=2*(s*n-a*e);return this.x=e+o*l+a*f-r*c,this.y=n+o*c+r*l-s*f,this.z=i+o*f+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return i0.copy(this).projectOnVector(t),this.sub(i0)}reflect(t){return this.sub(i0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var i0=new F,GM=new da;class Yt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],c=n[4],f=n[7],d=n[2],u=n[5],p=n[8],y=i[0],S=i[3],g=i[6],h=i[1],m=i[4],_=i[7],x=i[2],T=i[5],A=i[8];return s[0]=a*y+r*h+o*x,s[3]=a*S+r*m+o*T,s[6]=a*g+r*_+o*A,s[1]=l*y+c*h+f*x,s[4]=l*S+c*m+f*T,s[7]=l*g+c*_+f*A,s[2]=d*y+u*h+p*x,s[5]=d*S+u*m+p*T,s[8]=d*g+u*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8];return e*a*c-e*r*l-n*s*c+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=c*a-r*l,d=r*o-c*s,u=l*s-a*o,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(i*l-c*n)*y,t[2]=(r*n-i*a)*y,t[3]=d*y,t[4]=(c*e-i*o)*y,t[5]=(i*s-r*e)*y,t[6]=u*y,t[7]=(n*o-l*e)*y,t[8]=(a*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return cu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(s0.makeScale(t,e)),this}rotate(t){return cu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(s0.makeRotation(-t)),this}translate(t,e){return cu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(s0.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var s0=new Yt,kM=new Yt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),VM=new Yt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function IC(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=Sl(s.r),s.g=Sl(s.g),s.b=Sl(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:kM,fromXYZ:VM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:kM,fromXYZ:VM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var fe=IC();function ca(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Sl(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var il;class Dv{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(il===void 0)il=fu("canvas");il.width=t.width,il.height=t.height;let i=il.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=il}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fu("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ca(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ca(e[n]/255)*255);else e[n]=ca(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var PC=0;class Su{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:PC++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(a0(i[a].image));else s.push(a0(i[a]))}else s=a0(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function a0(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Dv.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return zt("Texture: Unable to serialize Texture."),{}}var FC=0,r0=new F;class Hn extends fa{constructor(t=Hn.DEFAULT_IMAGE,e=Hn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=Hn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:FC++}),this.uuid=er(),this.name="",this.source=new Su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(r0).x}get height(){return this.source.getSize(r0).y}get depth(){return this.source.getSize(r0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=300;Hn.DEFAULT_ANISOTROPY=1;class je{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],c=o[4],f=o[8],d=o[1],u=o[5],p=o[9],y=o[2],S=o[6],g=o[10];if(Math.abs(c-d)<0.01&&Math.abs(f-y)<0.01&&Math.abs(p-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(f+y)<0.1&&Math.abs(p+S)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,_=(u+1)/2,x=(g+1)/2,T=(c+d)/4,A=(f+y)/4,v=(p+S)/4;if(m>_&&m>x)if(m<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(m),i=T/n,s=A/n;else if(_>x)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=T/i,s=v/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=A/s,i=v/s;return this.set(n,i,s,e),this}let h=Math.sqrt((S-p)*(S-p)+(f-y)*(f-y)+(d-c)*(d-c));if(Math.abs(h)<0.001)h=1;return this.x=(S-p)/h,this.y=(f-y)/h,this.z=(d-c)/h,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lv extends fa{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Hn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Su(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends Lv{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class _d extends Hn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uv extends Hn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Te{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,S)}set(t,e,n,i,s,a,r,o,l,c,f,d,u,p,y,S){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=r,g[13]=o,g[2]=l,g[6]=c,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=y,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/sl.setFromMatrixColumn(t,0).length(),s=1/sl.setFromMatrixColumn(t,1).length(),a=1/sl.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=a*c,u=a*f,p=r*c,y=r*f;e[0]=o*c,e[4]=-o*f,e[8]=l,e[1]=u+p*l,e[5]=d-y*l,e[9]=-r*o,e[2]=y-d*l,e[6]=p+u*l,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,u=o*f,p=l*c,y=l*f;e[0]=d+y*r,e[4]=p*r-u,e[8]=a*l,e[1]=a*f,e[5]=a*c,e[9]=-r,e[2]=u*r-p,e[6]=y+d*r,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,u=o*f,p=l*c,y=l*f;e[0]=d-y*r,e[4]=-a*f,e[8]=p+u*r,e[1]=u+p*r,e[5]=a*c,e[9]=y-d*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,u=a*f,p=r*c,y=r*f;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+y,e[1]=o*f,e[5]=y*l+d,e[9]=u*l-p,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=y-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*c,e[9]=-r*c,e[2]=-l*c,e[6]=u*f+p,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*o,u=a*l,p=r*o,y=r*l;e[0]=o*c,e[4]=-f,e[8]=l*c,e[1]=d*f+y,e[5]=a*c,e[9]=u*f-p,e[2]=p*f-u,e[6]=r*c,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(BC,t,zC)}lookAt(t,e,n){let i=this.elements;if(Ci.subVectors(t,e),Ci.lengthSq()===0)Ci.z=1;if(Ci.normalize(),qa.crossVectors(n,Ci),qa.lengthSq()===0){if(Math.abs(n.z)===1)Ci.x+=0.0001;else Ci.z+=0.0001;Ci.normalize(),qa.crossVectors(n,Ci)}return qa.normalize(),Df.crossVectors(Ci,qa),i[0]=qa.x,i[4]=Df.x,i[8]=Ci.x,i[1]=qa.y,i[5]=Df.y,i[9]=Ci.y,i[2]=qa.z,i[6]=Df.z,i[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],c=n[1],f=n[5],d=n[9],u=n[13],p=n[2],y=n[6],S=n[10],g=n[14],h=n[3],m=n[7],_=n[11],x=n[15],T=i[0],A=i[4],v=i[8],M=i[12],C=i[1],O=i[5],R=i[9],H=i[13],j=i[2],D=i[6],Q=i[10],tt=i[14],z=i[3],ct=i[7],Z=i[11],q=i[15];return s[0]=a*T+r*C+o*j+l*z,s[4]=a*A+r*O+o*D+l*ct,s[8]=a*v+r*R+o*Q+l*Z,s[12]=a*M+r*H+o*tt+l*q,s[1]=c*T+f*C+d*j+u*z,s[5]=c*A+f*O+d*D+u*ct,s[9]=c*v+f*R+d*Q+u*Z,s[13]=c*M+f*H+d*tt+u*q,s[2]=p*T+y*C+S*j+g*z,s[6]=p*A+y*O+S*D+g*ct,s[10]=p*v+y*R+S*Q+g*Z,s[14]=p*M+y*H+S*tt+g*q,s[3]=h*T+m*C+_*j+x*z,s[7]=h*A+m*O+_*D+x*ct,s[11]=h*v+m*R+_*Q+x*Z,s[15]=h*M+m*H+_*tt+x*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],c=t[2],f=t[6],d=t[10],u=t[14],p=t[3],y=t[7],S=t[11],g=t[15],h=o*u-l*d,m=r*u-l*f,_=r*d-o*f,x=a*u-l*c,T=a*d-o*c,A=a*f-r*c;return e*(y*h-S*m+g*_)-n*(p*h-S*x+g*T)+i*(p*m-y*x+g*A)-s*(p*_-y*T+S*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],c=t[10];return e*(a*c-r*l)-n*(s*c-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=t[9],d=t[10],u=t[11],p=t[12],y=t[13],S=t[14],g=t[15],h=e*r-n*a,m=e*o-i*a,_=e*l-s*a,x=n*o-i*r,T=n*l-s*r,A=i*l-s*o,v=c*y-f*p,M=c*S-d*p,C=c*g-u*p,O=f*S-d*y,R=f*g-u*y,H=d*g-u*S,j=h*H-m*R+_*O+x*C-T*M+A*v;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/j;return t[0]=(r*H-o*R+l*O)*D,t[1]=(i*R-n*H-s*O)*D,t[2]=(y*A-S*T+g*x)*D,t[3]=(d*T-f*A-u*x)*D,t[4]=(o*C-a*H-l*M)*D,t[5]=(e*H-i*C+s*M)*D,t[6]=(S*_-p*A-g*m)*D,t[7]=(c*A-d*_+u*m)*D,t[8]=(a*R-r*C+l*v)*D,t[9]=(n*C-e*R-s*v)*D,t[10]=(p*T-y*_+g*h)*D,t[11]=(f*_-c*T-u*h)*D,t[12]=(r*M-a*O-o*v)*D,t[13]=(e*O-n*M+i*v)*D,t[14]=(y*m-p*x-S*h)*D,t[15]=(c*x-f*m+d*h)*D,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,c=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,c*r+n,c*o-i*a,0,l*o-i*r,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,c=a+a,f=r+r,d=s*l,u=s*c,p=s*f,y=a*c,S=a*f,g=r*f,h=o*l,m=o*c,_=o*f,{x,y:T,z:A}=n;return i[0]=(1-(y+g))*x,i[1]=(u+_)*x,i[2]=(p-m)*x,i[3]=0,i[4]=(u-_)*T,i[5]=(1-(d+g))*T,i[6]=(S+h)*T,i[7]=0,i[8]=(p+m)*A,i[9]=(S-h)*A,i[10]=(1-(d+y))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=sl.set(i[0],i[1],i[2]).length(),r=sl.set(i[4],i[5],i[6]).length(),o=sl.set(i[8],i[9],i[10]).length();if(s<0)a=-a;rs.copy(this);let l=1/a,c=1/r,f=1/o;return rs.elements[0]*=l,rs.elements[1]*=l,rs.elements[2]*=l,rs.elements[4]*=c,rs.elements[5]*=c,rs.elements[6]*=c,rs.elements[8]*=f,rs.elements[9]*=f,rs.elements[10]*=f,e.setFromRotationMatrix(rs),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,y;if(o)p=s/(a-s),y=a*s/(a-s);else if(r===2000)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(r===2001)p=-a/(a-s),y=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,y;if(o)p=1/(a-s),y=a/(a-s);else if(r===2000)p=-2/(a-s),y=-(a+s)/(a-s);else if(r===2001)p=-1/(a-s),y=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var sl=new F,rs=new Te,BC=new F(0,0,0),zC=new F(1,1,1),qa=new F,Df=new F,Ci=new F,WM=new Te,XM=new da;class As{constructor(t=0,e=0,n=0,i=As.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],c=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(de(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-de(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(r,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-f,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(de(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(de(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s);else this._x=0,this._y=Math.atan2(r,u);break;case"XZY":if(this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return WM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(WM,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return XM.setFromEuler(this),this.setFromQuaternion(XM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}As.DEFAULT_ORDER="XYZ";class xd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var HC=0,qM=new F,al=new da,sa=new Te,Lf=new F,$c=new F,GC=new F,kC=new da,YM=new F(1,0,0),ZM=new F(0,1,0),QM=new F(0,0,1),KM={type:"added"},VC={type:"removed"},rl={type:"childadded",child:null},o0={type:"childremoved",child:null};class sn extends fa{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:HC++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();let t=new F,e=new As,n=new da,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new Yt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return al.setFromAxisAngle(t,e),this.quaternion.multiply(al),this}rotateOnWorldAxis(t,e){return al.setFromAxisAngle(t,e),this.quaternion.premultiply(al),this}rotateX(t){return this.rotateOnAxis(YM,t)}rotateY(t){return this.rotateOnAxis(ZM,t)}rotateZ(t){return this.rotateOnAxis(QM,t)}translateOnAxis(t,e){return qM.copy(t).applyQuaternion(this.quaternion),this.position.add(qM.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(YM,t)}translateY(t){return this.translateOnAxis(ZM,t)}translateZ(t){return this.translateOnAxis(QM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Lf.copy(t);else Lf.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),$c.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)sa.lookAt($c,Lf,this.up);else sa.lookAt(Lf,$c,this.up);if(this.quaternion.setFromRotationMatrix(sa),i)sa.extractRotation(i.matrixWorld),al.setFromRotationMatrix(sa),this.quaternion.premultiply(al.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Vt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(KM),rl.child=t,this.dispatchEvent(rl),rl.child=null;else Vt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(VC),o0.child=t,this.dispatchEvent(o0),o0.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),sa.multiply(t.parent.matrixWorld);return t.applyMatrix4(sa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(KM),rl.child=t,this.dispatchEvent(rl),rl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($c,t,GC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($c,kC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let f=o[l];s(t.shapes,f)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),c=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(f.length>0)n.shapes=f;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function a(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}sn.DEFAULT_UP=new F(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class cn extends sn{constructor(){super();this.isGroup=!0,this.type="Group"}}var WC={type:"move"};class bu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let S=e.getJointPose(y,n),g=this._getHandJoint(l,y);if(S!==null)g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius;g.visible=S!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=c.position.distanceTo(f.position),u=0.02,p=0.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(WC)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var SE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ya={h:0,s:0,l:0},Uf={h:0,s:0,l:0};function l0(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=wv(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=l0(a,s,t+0.3333333333333333),this.g=l0(a,s,t),this.b=l0(a,s,t-0.3333333333333333)}return fe.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=SE[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else zt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}copyLinearToSRGB(t){return this.r=Sl(t.r),this.g=Sl(t.g),this.b=Sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return fe.workingToColorSpace(Qn.copy(this),t),Math.round(de(Qn.r*255,0,255))*65536+Math.round(de(Qn.g*255,0,255))*256+Math.round(de(Qn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Qn.copy(this),e);let{r:n,g:i,b:s}=Qn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,c=(r+a)/2;if(r===a)o=0,l=0;else{let f=a-r;switch(l=c<=0.5?f/(a+r):f/(2-a-r),a){case n:o=(i-s)/f+(i<s?6:0);break;case i:o=(s-n)/f+2;break;case s:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t="srgb"){fe.workingToColorSpace(Qn.copy(this),t);let{r:e,g:n,b:i}=Qn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ya),this.setHSL(Ya.h+t,Ya.s+e,Ya.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ya),t.getHSL(Uf);let n=hu(Ya.h,Uf.h,e),i=hu(Ya.s,Uf.s,e),s=hu(Ya.l,Uf.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Qn=new Kt;Kt.NAMES=SE;class Mu{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Mu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nl extends sn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var os=new F,aa=new F,c0=new F,ra=new F,ol=new F,ll=new F,JM=new F,u0=new F,h0=new F,f0=new F,d0=new je,p0=new je,m0=new je;class Di{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),os.subVectors(t,e),i.cross(os);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){os.subVectors(i,e),aa.subVectors(n,e),c0.subVectors(t,e);let a=os.dot(os),r=os.dot(aa),o=os.dot(c0),l=aa.dot(aa),c=aa.dot(c0),f=a*l-r*r;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*o-r*c)*d,p=(a*c-r*o)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,ra)===null)return!1;return ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,ra)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ra.x),o.addScaledVector(a,ra.y),o.addScaledVector(r,ra.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return d0.setScalar(0),p0.setScalar(0),m0.setScalar(0),d0.fromBufferAttribute(t,e),p0.fromBufferAttribute(t,n),m0.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(d0,s.x),a.addScaledVector(p0,s.y),a.addScaledVector(m0,s.z),a}static isFrontFacing(t,e,n,i){return os.subVectors(n,e),aa.subVectors(t,e),os.cross(aa).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return os.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),os.cross(aa).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Di.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;ol.subVectors(i,n),ll.subVectors(s,n),u0.subVectors(t,n);let o=ol.dot(u0),l=ll.dot(u0);if(o<=0&&l<=0)return e.copy(n);h0.subVectors(t,i);let c=ol.dot(h0),f=ll.dot(h0);if(c>=0&&f<=c)return e.copy(i);let d=o*f-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(ol,a);f0.subVectors(t,s);let u=ol.dot(f0),p=ll.dot(f0);if(p>=0&&u<=p)return e.copy(s);let y=u*l-o*p;if(y<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(n).addScaledVector(ll,r);let S=c*p-u*f;if(S<=0&&f-c>=0&&u-p>=0)return JM.subVectors(s,i),r=(f-c)/(f-c+(u-p)),e.copy(i).addScaledVector(JM,r);let g=1/(S+y+d);return a=y*g,r=d*g,e.copy(n).addScaledVector(ol,a).addScaledVector(ll,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class pa{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ls.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ls.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ls.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,ls);else ls.fromBufferAttribute(s,a);ls.applyMatrix4(t.matrixWorld),this.expandByPoint(ls)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Of.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Of.copy(n.boundingBox)}Of.applyMatrix4(t.matrixWorld),this.union(Of)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ls),ls.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tu),If.subVectors(this.max,tu),cl.subVectors(t.a,tu),ul.subVectors(t.b,tu),hl.subVectors(t.c,tu),Za.subVectors(ul,cl),Qa.subVectors(hl,ul),Br.subVectors(cl,hl);let e=[0,-Za.z,Za.y,0,-Qa.z,Qa.y,0,-Br.z,Br.y,Za.z,0,-Za.x,Qa.z,0,-Qa.x,Br.z,0,-Br.x,-Za.y,Za.x,0,-Qa.y,Qa.x,0,-Br.y,Br.x,0];if(!g0(e,cl,ul,hl,If))return!1;if(e=[1,0,0,0,1,0,0,0,1],!g0(e,cl,ul,hl,If))return!1;return Pf.crossVectors(Za,Qa),e=[Pf.x,Pf.y,Pf.z],g0(e,cl,ul,hl,If)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ls).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ls).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oa),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var oa=[new F,new F,new F,new F,new F,new F,new F,new F],ls=new F,Of=new pa,cl=new F,ul=new F,hl=new F,Za=new F,Qa=new F,Br=new F,tu=new F,If=new F,Pf=new F,zr=new F;function g0(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){zr.fromArray(t,a);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),l=e.dot(zr),c=n.dot(zr),f=i.dot(zr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var mn=new F,Ff=new Jt,XC=0;class Ln extends fa{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?yd(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ff.fromBufferAttribute(this,e),Ff.applyMatrix3(t),this.setXY(e,Ff.x,Ff.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rv(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cv(t,this.array)}}class Sd extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bd extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class an extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}var qC=new pa,eu=new F,v0=new F;class ma{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else qC.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eu.subVectors(t,this.center);let e=eu.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(eu,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else v0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eu.copy(t.center).add(v0)),this.expandByPoint(eu.copy(t.center).sub(v0));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var YC=0,Yi=new Te,y0=new sn,fl=new F,Ni=new pa,nu=new pa,Dn=new F;class _n extends fa{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YC++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((yC(t))?bd:Sd)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,n){return Yi.makeTranslation(t,e,n),this.applyMatrix4(Yi),this}scale(t,e,n){return Yi.makeScale(t,e,n),this.applyMatrix4(Yi),this}lookAt(t){return y0.lookAt(t),y0.updateMatrix(),this.applyMatrix4(y0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fl).negate(),this.translate(fl.x,fl.y,fl.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new pa;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Ni.setFromBufferAttribute(s),this.morphTargetsRelative)Dn.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Dn);else this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ma;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(nu.setFromBufferAttribute(r),this.morphTargetsRelative)Dn.addVectors(Ni.min,nu.min),Ni.expandByPoint(Dn),Dn.addVectors(Ni.max,nu.max),Ni.expandByPoint(Dn);else Ni.expandByPoint(nu.min),Ni.expandByPoint(nu.max)}Ni.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Dn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Dn));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,c=r.count;l<c;l++){if(Dn.fromBufferAttribute(r,l),o)fl.fromBufferAttribute(t,l),Dn.add(fl);i=Math.max(i,n.distanceToSquared(Dn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)r[M]=new F,o[M]=new F;let c=new F,f=new F,d=new F,u=new Jt,p=new Jt,y=new Jt,S=new F,g=new F;function h(M,C,O){l[M]=l[C]=l[O]=1,c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,O),u.fromBufferAttribute(s,M),p.fromBufferAttribute(s,C),y.fromBufferAttribute(s,O),f.sub(c),d.sub(c),p.sub(u),y.sub(u);let R=1/(p.x*y.y-y.x*p.y);if(!isFinite(R))return;S.copy(f).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(R),r[M].add(S),r[C].add(S),r[O].add(S),o[M].add(g),o[C].add(g),o[O].add(g)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let M=0,C=m.length;M<C;++M){let O=m[M],{start:R,count:H}=O;for(let j=R,D=R+H;j<D;j+=3)h(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let _=new F,x=new F,T=new F,A=new F;function v(M){T.fromBufferAttribute(i,M),A.copy(T);let C=r[M];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),x.crossVectors(A,C);let R=x.dot(o[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,R)}for(let M=0,C=n.count;M<C;++M)if(l[M])v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new F,s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),y=t.getX(d+1),S=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,S),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),r.fromBufferAttribute(n,p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),r.add(c),o.add(c),l.add(c),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:c,normalized:f}=r,d=new l.constructor(o.length*c),u=0,p=0;for(let y=0,S=o.length;y<S;y++){if(r.isInterleavedBufferAttribute)u=o[y]*r.data.stride+r.offset;else u=o[y]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new Ln(d,c,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new _n,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let c=0,f=l.length;c<f;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],f=s[l];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ov{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=er()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=jM(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=jM(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function jM(t){if(t.buffer._uuid===void 0)t.buffer._uuid=er();if(t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer._uuid;return t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var ni=new F;class pu{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?yd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];if(this.normalized)e=this._denormalize(e);return e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)e=this._denormalize(e);return e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)e=this._denormalize(e);return e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)e=this._denormalize(e);return e}setXY(t,e,n){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){du("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new pu(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){du("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rv(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cv(t,this.data.array)}}var _0=new F,ZC=new F,QC=new Yt;class ws{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_0.subVectors(n,e).cross(ZC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(_0),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||QC.getNormalMatrix(t),i=this.coplanarPoint(_0).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var KC=0;class us extends fa{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:KC++}),this.uuid=er(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Kt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new ws().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Jt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}class Eu extends us{constructor(t){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var dl,iu=new F,pl=new F,ml=new F,gl=new Jt,su=new Jt,bE=new Te,Bf=new F,au=new F,zf=new F,$M=new Jt,x0=new Jt,t1=new Jt;class Md extends sn{constructor(t=new Eu){super();if(this.isSprite=!0,this.type="Sprite",dl===void 0){dl=new _n;let e=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new Ov(e,5);dl.setIndex([0,1,2,0,2,3]),dl.setAttribute("position",new pu(n,3,0,!1)),dl.setAttribute("uv",new pu(n,2,3,!1))}this.geometry=dl,this.material=t,this.center=new Jt(0.5,0.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){if(t.camera===null)Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(pl.setFromMatrixScale(this.matrixWorld),bE.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ml.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)pl.multiplyScalar(-ml.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let a=this.center;Hf(Bf.set(-0.5,-0.5,0),ml,a,pl,i,s),Hf(au.set(0.5,-0.5,0),ml,a,pl,i,s),Hf(zf.set(0.5,0.5,0),ml,a,pl,i,s),$M.set(0,0),x0.set(1,0),t1.set(1,1);let r=t.ray.intersectTriangle(Bf,au,zf,!1,iu);if(r===null){if(Hf(au.set(-0.5,0.5,0),ml,a,pl,i,s),x0.set(0,1),r=t.ray.intersectTriangle(Bf,zf,au,!1,iu),r===null)return}let o=t.ray.origin.distanceTo(iu);if(o<t.near||o>t.far)return;e.push({distance:o,point:iu.clone(),uv:Di.getInterpolation(iu,Bf,au,zf,$M,x0,t1,new Jt),face:null,object:this})}copy(t,e){if(super.copy(t,e),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Hf(t,e,n,i,s,a){if(gl.subVectors(t,n).addScalar(0.5).multiply(i),s!==void 0)su.x=a*gl.x-s*gl.y,su.y=s*gl.x+a*gl.y;else su.copy(gl);t.copy(e),t.x+=su.x,t.y+=su.y,t.applyMatrix4(bE)}var la=new F,S0=new F,Gf=new F,kf=new F;class Tu{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,la)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=la.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return la.copy(this.origin).addScaledVector(this.direction,e),la.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){S0.copy(t).add(e).multiplyScalar(0.5),Gf.copy(e).sub(t).normalize(),kf.copy(this.origin).sub(S0);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(Gf),r=kf.dot(this.direction),o=-kf.dot(Gf),l=kf.lengthSq(),c=Math.abs(1-a*a),f,d,u,p;if(c>0)if(f=a*o-r,d=a*r-o,p=s*c,f>=0)if(d>=-p)if(d<=p){let y=1/c;f*=y,d*=y,u=f*(f+a*d+2*r)+d*(a*f+d+2*o)+l}else d=s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else d=-s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;else if(d<=-p)f=Math.max(0,-(-a*s+r)),d=f>0?-s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else if(d<=p)f=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else f=Math.max(0,-(a*s+r)),d=f>0?s:Math.min(Math.max(-s,-o),s),u=-f*f+d*(d+2*o)+l;else d=a>0?-s:s,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,f);if(i)i.copy(S0).addScaledVector(Gf,d);return u}intersectSphere(t,e){if(t.radius<0)return null;la.subVectors(t.center,this.origin);let n=la.dot(this.direction),i=la.dot(la)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(f>=0)r=(t.min.z-d.z)*f,o=(t.max.z-d.z)*f;else r=(t.max.z-d.z)*f,o=(t.min.z-d.z)*f;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,la)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:c}=r,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,S=e.z-a.z,g=n.x-a.x,h=n.y-a.y,m=n.z-a.z,_=Math.abs(o),x=Math.abs(l),T=Math.abs(c),A,v,M,C,O,R,H,j,D,Q,tt,z;if(_>=x&&_>=T)if(M=o,R=f,D=p,z=g,o>=0)A=l,v=c,C=d,O=u,H=y,j=S,Q=h,tt=m;else A=c,v=l,C=u,O=d,H=S,j=y,Q=m,tt=h;else if(x>=T)if(M=l,R=d,D=y,z=h,l>=0)A=c,v=o,C=u,O=f,H=S,j=p,Q=m,tt=g;else A=o,v=c,C=f,O=u,H=p,j=S,Q=g,tt=m;else if(M=c,R=u,D=S,z=m,c>=0)A=o,v=l,C=f,O=d,H=p,j=y,Q=g,tt=h;else A=l,v=o,C=d,O=f,H=y,j=p,Q=h,tt=g;if(M===0)return null;let ct=A/M,Z=v/M,q=1/M,et=C-ct*R,vt=O-Z*R,Y=H-ct*D,ot=j-Z*D,Rt=Q-ct*z,Ft=tt-Z*z,Dt=Rt*ot-Ft*Y,bt=et*Ft-vt*Rt,ye=Y*vt-ot*et;if(i){if(Dt<0||bt<0||ye<0)return null}else if((Dt<0||bt<0||ye<0)&&(Dt>0||bt>0||ye>0))return null;let $t=Dt+bt+ye;if($t===0)return null;let Xt=q*(Dt*R+bt*D+ye*z);if($t>0?Xt<0:Xt>0)return null;return this.at(Xt/$t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nr extends us{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var e1=new Te,Hr=new Tu,Vf=new ma,n1=new F,Wf=new F,Xf=new F,qf=new F,b0=new F,Yf=new F,i1=new F,Zf=new F;class ne extends sn{constructor(t=new _n,e=new nr){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let r=this.morphTargetInfluences;if(s&&r){Yf.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=r[o],f=s[o];if(c===0)continue;if(b0.fromBufferAttribute(f,t),a)Yf.addScaledVector(b0,c);else Yf.addScaledVector(b0.sub(e),c)}e.add(Yf)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Vf.copy(n.boundingSphere),Vf.applyMatrix4(s),Hr.copy(t.ray).recast(t.near),Vf.containsPoint(Hr.origin)===!1){if(Hr.intersectSphere(Vf,n1)===null)return;if(Hr.origin.distanceToSquared(n1)>(t.far-t.near)**2)return}if(e1.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(e1),n.boundingBox!==null){if(Hr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Hr)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,{groups:d,drawRange:u}=s;if(r!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let S=d[p],g=a[S.materialIndex],h=Math.max(S.start,u.start),m=Math.min(r.count,Math.min(S.start+S.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=r.getX(_),A=r.getX(_+1),v=r.getX(_+2);if(i=Qf(this,g,t,n,l,c,f,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(r.count,u.start+u.count);for(let S=p,g=y;S<g;S+=3){let h=r.getX(S),m=r.getX(S+1),_=r.getX(S+2);if(i=Qf(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let S=d[p],g=a[S.materialIndex],h=Math.max(S.start,u.start),m=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let _=h,x=m;_<x;_+=3){let T=_,A=_+1,v=_+2;if(i=Qf(this,g,t,n,l,c,f,T,A,v),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let S=p,g=y;S<g;S+=3){let h=S,m=S+1,_=S+2;if(i=Qf(this,a,t,n,l,c,f,h,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}}}function JC(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;Zf.copy(o),Zf.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Zf);if(c<n.near||c>n.far)return null;return{distance:c,point:Zf.clone(),object:t}}function Qf(t,e,n,i,s,a,r,o,l,c){t.getVertexPosition(o,Wf),t.getVertexPosition(l,Xf),t.getVertexPosition(c,qf);let f=JC(t,e,n,i,Wf,Xf,qf,i1);if(f){let d=new F;if(Di.getBarycoord(i1,Wf,Xf,qf,d),s)f.uv=Di.getInterpolatedAttribute(s,o,l,c,d,new Jt);if(a)f.uv1=Di.getInterpolatedAttribute(a,o,l,c,d,new Jt);if(r){if(f.normal=Di.getInterpolatedAttribute(r,o,l,c,d,new F),f.normal.dot(i.direction)>0)f.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new F,materialIndex:0};Di.getNormal(Wf,Xf,qf,u.normal),f.face=u,f.barycoord=d}return f}class Ed extends Hn{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,c=1003,f,d){super(null,a,r,o,l,c,i,s,f,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ad extends Ln{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var vl=new Te,s1=new Te,Kf=[],a1=new pa,jC=new Te,ru=new ne,ou=new ma;class Td extends ne{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new ad(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jC)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new pa;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vl),a1.copy(t.boundingBox).applyMatrix4(vl),this.boundingBox.union(a1)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new ma;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vl),ou.copy(t.boundingSphere).applyMatrix4(vl),this.boundingSphere.union(ou)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ru.geometry=this.geometry,ru.material=this.material,ru.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ou.copy(this.boundingSphere),ou.applyMatrix4(n),t.ray.intersectsSphere(ou)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,vl),s1.multiplyMatrices(n,vl),ru.matrixWorld=s1,ru.raycast(t,Kf);for(let a=0,r=Kf.length;a<r;a++){let o=Kf[a];o.instanceId=s,o.object=this,e.push(o)}Kf.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new ad(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ed(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Gr=new ma,$C=new Jt(0.5,0.5),Jf=new F;class kr{constructor(t=new ws,e=new ws,n=new ws,i=new ws,s=new ws,a=new ws){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],u=s[7],p=s[8],y=s[9],S=s[10],g=s[11],h=s[12],m=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-a,u-c,g-p,x-h).normalize(),i[1].setComponents(l+a,u+c,g+p,x+h).normalize(),i[2].setComponents(l+r,u+f,g+y,x+m).normalize(),i[3].setComponents(l-r,u-f,g-y,x-m).normalize(),n)i[4].setComponents(o,d,S,_).normalize(),i[5].setComponents(l-o,u-d,g-S,x-_).normalize();else if(i[4].setComponents(l-o,u-d,g-S,x-_).normalize(),e===2000)i[5].setComponents(l+o,u+d,g+S,x+_).normalize();else if(e===2001)i[5].setComponents(o,d,S,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(t){Gr.center.set(0,0,0);let e=$C.distanceTo(t.center);return Gr.radius=0.7071067811865476+e,Gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Jf.x=i.normal.x>0?t.max.x:t.min.x,Jf.y=i.normal.y>0?t.max.y:t.min.y,Jf.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Jf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var r1=new Te;class wd{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(r1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new kr;n[i].setFromProjectionMatrix(r1,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new kr;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new wd().copy(this)}}class wu extends us{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var rd=new F,od=new F,o1=new Te,lu=new Tu,jf=new ma,M0=new F,l1=new F;class Iv extends sn{constructor(t=new _n,e=new wu){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)rd.fromBufferAttribute(e,i-1),od.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=rd.distanceTo(od);t.setAttribute("lineDistance",new an(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(jf.copy(n.boundingSphere),jf.applyMatrix4(i),jf.radius+=s,t.ray.intersectsSphere(jf)===!1)return;o1.copy(i).invert(),lu.copy(t.ray).applyMatrix4(o1);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let y=u,S=p-1;y<S;y+=l){let g=c.getX(y),h=c.getX(y+1),m=$f(this,t,lu,o,g,h,y);if(m)e.push(m)}if(this.isLineLoop){let y=c.getX(p-1),S=c.getX(u),g=$f(this,t,lu,o,y,S,p-1);if(g)e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=u,S=p-1;y<S;y+=l){let g=$f(this,t,lu,o,y,y+1,y);if(g)e.push(g)}if(this.isLineLoop){let y=$f(this,t,lu,o,p-1,u,p-1);if(y)e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function $f(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(rd.fromBufferAttribute(o,s),od.fromBufferAttribute(o,a),n.distanceSqToSegment(rd,od,M0,l1)>i)return;M0.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(M0);if(c<e.near||c>e.far)return;return{distance:c,point:l1.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var c1=new F,u1=new F;class Ad extends Iv{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)c1.fromBufferAttribute(e,i),u1.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+c1.distanceTo(u1);t.setAttribute("lineDistance",new an(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yr extends us{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var h1=new Te,T0=new Tu,td=new ma,ed=new F;class Dl extends sn{constructor(t=new _n,e=new Yr){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(td.copy(n.boundingSphere),td.applyMatrix4(i),td.radius+=s,t.ray.intersectsSphere(td)===!1)return;h1.copy(i).invert(),T0.copy(t.ray).applyMatrix4(h1);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,y=u;p<y;p++){let S=l.getX(p);ed.fromBufferAttribute(f,S),f1(ed,S,o,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,y=u;p<y;p++)ed.fromBufferAttribute(f,p),f1(ed,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function f1(t,e,n,i,s,a,r){let o=T0.distanceSqToPoint(t);if(o<n){let l=new F;T0.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Rd extends Hn{constructor(t=[],e=301,n,i,s,a,r,o,l,c){super(t,e,n,i,s,a,r,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cd extends Hn{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ir extends Hn{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,c=1026,f=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,s,a,r,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Su(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Nd extends ir{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,r,o,l);this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Dd extends Hn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gn extends _n{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],c=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new an(l,3)),this.setAttribute("normal",new an(c,3)),this.setAttribute("uv",new an(f,2));function p(y,S,g,h,m,_,x,T,A,v,M){let C=_/A,O=x/v,R=_/2,H=x/2,j=T/2,D=A+1,Q=v+1,tt=0,z=0,ct=new F;for(let Z=0;Z<Q;Z++){let q=Z*O-H;for(let et=0;et<D;et++){let vt=et*C-R;ct[y]=vt*h,ct[S]=q*m,ct[g]=j,l.push(ct.x,ct.y,ct.z),ct[y]=0,ct[S]=0,ct[g]=T>0?1:-1,c.push(ct.x,ct.y,ct.z),f.push(et/A),f.push(1-Z/v),tt+=1}}for(let Z=0;Z<v;Z++)for(let q=0;q<A;q++){let et=d+q+D*Z,vt=d+q+D*(Z+1),Y=d+(q+1)+D*(Z+1),ot=d+(q+1)+D*Z;o.push(et,vt,ot),o.push(vt,Y,ot),z+=6}r.addGroup(u,z,M),u+=z,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Zr extends _n{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],d=[],u=[],p=0,y=[],S=n/2,g=0;if(h(),a===!1){if(t>0)m(!0);if(e>0)m(!1)}this.setIndex(c),this.setAttribute("position",new an(f,3)),this.setAttribute("normal",new an(d,3)),this.setAttribute("uv",new an(u,2));function h(){let _=new F,x=new F,T=0,A=(e-t)/n;for(let v=0;v<=s;v++){let M=[],C=v/s,O=C*(e-t)+t;for(let R=0;R<=i;R++){let H=R/i,j=H*o+r,D=Math.sin(j),Q=Math.cos(j);x.x=O*D,x.y=-C*n+S,x.z=O*Q,f.push(x.x,x.y,x.z),_.set(D,A,Q).normalize(),d.push(_.x,_.y,_.z),u.push(H,1-C),M.push(p++)}y.push(M)}for(let v=0;v<i;v++)for(let M=0;M<s;M++){let C=y[M][v],O=y[M+1][v],R=y[M+1][v+1],H=y[M][v+1];if(t>0||M!==0)c.push(C,O,H),T+=3;if(e>0||M!==s-1)c.push(O,R,H),T+=3}l.addGroup(g,T,0),g+=T}function m(_){let x=p,T=new Jt,A=new F,v=0,M=_===!0?t:e,C=_===!0?1:-1;for(let R=1;R<=i;R++)f.push(0,S*C,0),d.push(0,C,0),u.push(0.5,0.5),p++;let O=p;for(let R=0;R<=i;R++){let j=R/i*o+r,D=Math.cos(j),Q=Math.sin(j);A.x=M*Q,A.y=S*C,A.z=M*D,f.push(A.x,A.y,A.z),d.push(0,C,0),T.x=D*0.5+0.5,T.y=Q*0.5*C+0.5,u.push(T.x,T.y),p++}for(let R=0;R<i;R++){let H=x+R,j=O+R;if(_===!0)c.push(j,j+1,H);else c.push(j+1,j,H);v+=3}l.addGroup(g,v,_===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Au extends Zr{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,s,a,r);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Au(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qr extends _n{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,c=o+1,f=t/r,d=e/o,u=[],p=[],y=[],S=[];for(let g=0;g<c;g++){let h=g*d-a;for(let m=0;m<l;m++){let _=m*f-s;p.push(_,-h,0),y.push(0,0,1),S.push(m/r),S.push(1-g/o)}}for(let g=0;g<o;g++)for(let h=0;h<r;h++){let m=h+l*g,_=h+l*(g+1),x=h+1+l*(g+1),T=h+1+l*g;u.push(m,_,T),u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(y,3)),this.setAttribute("uv",new an(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ru extends _n{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,c=[],f=new F,d=new F,u=[],p=[],y=[],S=[];for(let g=0;g<=n;g++){let h=[],m=g/n,_=a+m*r,x=t*Math.cos(_),T=Math.sqrt(t*t-x*x),A=0;if(g===0&&a===0)A=0.5/e;else if(g===n&&o===Math.PI)A=-0.5/e;for(let v=0;v<=e;v++){let M=v/e,C=i+M*s;f.x=-T*Math.cos(C),f.y=x,f.z=T*Math.sin(C),p.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),S.push(M+A,1-m),h.push(l++)}c.push(h)}for(let g=0;g<n;g++)for(let h=0;h<e;h++){let m=c[g][h+1],_=c[g][h],x=c[g+1][h],T=c[g+1][h+1];if(g!==0||a>0)u.push(m,_,T);if(g!==n-1||o<Math.PI)u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(y,3)),this.setAttribute("uv",new an(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ru(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ds extends _n{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,a=0,r=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],f=[],d=new F,u=new F,p=new F;for(let y=0;y<=n;y++){let S=a+y/n*r;for(let g=0;g<=i;g++){let h=g/i*s;u.x=(t+e*Math.cos(S))*Math.cos(h),u.y=(t+e*Math.cos(S))*Math.sin(h),u.z=e*Math.sin(S),l.push(u.x,u.y,u.z),d.x=t*Math.cos(h),d.y=t*Math.sin(h),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),f.push(g/i),f.push(y/n)}}for(let y=1;y<=n;y++)for(let S=1;S<=i;S++){let g=(i+1)*y+S-1,h=(i+1)*(y-1)+S-1,m=(i+1)*(y-1)+S,_=(i+1)*y+S;o.push(g,h,_),o.push(h,m,_)}this.setIndex(o),this.setAttribute("position",new an(l,3)),this.setAttribute("normal",new an(c,3)),this.setAttribute("uv",new an(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Kr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(d1(s))if(s.isRenderTargetTexture)zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(d1(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Jn(t){let e={};for(let n=0;n<t.length;n++){let i=Kr(t[n]);for(let s in i)e[s]=i[s]}return e}function d1(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function t2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Pv(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return fe.workingColorSpace}var ME={clone:Kr,merge:Jn},e2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends us{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e2,this.fragmentShader=n2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=t2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Fv extends hs{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ga extends us{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ld extends us{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bv extends us{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zv extends us{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function yl(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function nd(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Jr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Hv extends Jr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),y=p*p,S=y*p,g=-d*S+2*d*y-d*p,h=(1+d)*S+(-1.5-2*d)*y+(-0.5+d)*p+1,m=(-1-u)*S+(1.5+u)*y+0.5*p,_=u*S-u*y;for(let x=0;x!==r;++x)s[x]=g*a[c+x]+h*a[l+x]+m*a[o+x]+_*a[f+x];return s}}class Gv extends Jr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=(n-e)/(i-e),f=1-c;for(let d=0;d!==r;++d)s[d]=a[l+d]*f+a[o+d]*c;return s}}class kv extends Jr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Vv extends Jr{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(n-e)/(i-e),y=1-p;for(let S=0;S!==r;++S)s[S]=a[l+S]*y+a[o+S]*p;return s}let d=r*2,u=t-1;for(let p=0;p!==r;++p){let y=a[l+p],S=a[o+p],g=u*d+p*2,h=f[g],m=f[g+1],_=t*d+p*2,x=c[_],T=c[_+1],A=s2(n,e,h,x,i);s[p]=EE(A,y,m,T,S)}return s}}function EE(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function i2(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function s2(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=EE(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=i2(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class Ki{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yl(e,this.TimeBufferType),this.values=yl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yl(t.times,Array),values:yl(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(nd(t.settings))n.settings={inTangents:yl(t.settings.inTangents,Array),outTangents:yl(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vv(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(nd(this.settings))p1(this.settings.inTangents,t),p1(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(nd(this.settings))m1(this.settings.inTangents,t),m1(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Vt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Vt("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){Vt("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){Vt("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(_C(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],c=t[r+1];if(l!==c&&(r!==1||l!==t[0]))if(!i){let f=r*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[d+p]||y!==e[u+p]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let f=r*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,nd(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function p1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function m1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Ki.prototype.ValueTypeName="";Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=2301;class jr extends Ki{constructor(t,e,n){super(t,e,n)}}jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=2300;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;class Wv extends Ki{constructor(t,e,n,i){super(t,e,n,i)}}Wv.prototype.ValueTypeName="color";class Xv extends Ki{constructor(t,e,n,i){super(t,e,n,i)}}Xv.prototype.ValueTypeName="number";class qv extends Jr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let c=l+r;l!==c;l+=4)da.slerpFlat(s,0,a,l-r,a,l,o);return s}}class Ud extends Ki{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new qv(this.times,this.values,this.getValueSize(),t)}}Ud.prototype.ValueTypeName="quaternion";Ud.prototype.InterpolantFactoryMethodSmooth=void 0;class $r extends Ki{constructor(t,e,n){super(t,e,n)}}$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=2300;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;class Yv extends Ki{constructor(t,e,n,i){super(t,e,n,i)}}Yv.prototype.ValueTypeName="vector";class Zv{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(c,a,r)}s=!0},this.itemEnd=function(c){if(a++,i.onProgress!==void 0)i.onProgress(c,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);if(f!==-1)l.splice(f,2);return this},this.getHandler=function(c){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var TE=new Zv;class Qv{constructor(t){if(this.manager=t!==void 0?t:TE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Qv.DEFAULT_MATERIAL_NAME="__DEFAULT";class Cu extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var E0=new Te,g1=new F,v1=new F;class Od{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;g1.setFromMatrixPosition(t.matrixWorld),e.position.copy(g1),v1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(v1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){E0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(E0,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(E0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var id=new F,sd=new da,Ts=new F;class Id extends sn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(id,sd,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(id,sd,Ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){if(super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(id,sd,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(id,sd,Ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Ka=new F,y1=new Jt,_1=new Jt;class ii extends Id{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uu*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(uu*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ka.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ka.x,Ka.y).multiplyScalar(-t/Ka.z),Ka.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ka.x,Ka.y).multiplyScalar(-t/Ka.z)}getViewSize(t,e){return this.getViewBounds(t,y1,_1),e.subVectors(_1,y1)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uu*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class wE extends Od{constructor(){super(new ii(90,1,0.5,500));this.isPointLightShadow=!0}}class Ll extends Cu{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Pd extends Id{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class AE extends Od{constructor(){super(new Pd(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Nu extends Cu{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new AE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Fd extends Cu{constructor(t,e){super(t,e);this.isAmbientLight=!0,this.type="AmbientLight"}}var _l=-90,xl=1;class Du extends sn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ii(_l,xl,t,e);i.layers=this.layers,this.add(i);let s=new ii(_l,xl,t,e);s.layers=this.layers,this.add(s);let a=new ii(_l,xl,t,e);a.layers=this.layers,this.add(a);let r=new ii(_l,xl,t,e);r.layers=this.layers,this.add(r);let o=new ii(_l,xl,t,e);o.layers=this.layers,this.add(o);let l=new ii(_l,xl,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,c]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(t.isWebGLRenderer===!0)S=t.state.buffers.depth.getReversed();else S=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),S&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Kv extends ii{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Jv="\\[\\]\\.:\\/",a2=new RegExp("["+Jv+"]","g"),jv="[^"+Jv+"]",r2="[^"+Jv.replace("\\.","")+"]",o2=/((?:WC+[\/:])*)/.source.replace("WC",jv),l2=/(WCOD+)?/.source.replace("WCOD",r2),c2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jv),u2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jv),h2=new RegExp("^"+o2+l2+c2+u2+"$"),f2=["material","materials","bones","map"];class RE{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ne(t,e,n);else return new Ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a2,"")}static parseTrackName(t){let e=h2.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(f2.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=RE;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MP=new Float32Array(1);class CE{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function $v(t,e,n,i){let s=d2(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function d2(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function JE(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function p2(t){let e=new WeakMap;function n(o,l){let{array:c,usage:f}=o,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=t.HALF_FLOAT;else p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:f,updateRanges:d}=l;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,f);else{d.sort((p,y)=>p.start-y.start);let u=0;for(let p=1;p<d.length;p++){let y=d[u],S=d[p];if(S.start<=y.start+y.count+1)y.count=Math.max(y.count,S.start+S.count-y.start);else++u,d[u]=S}d.length=u+1;for(let p=0,y=d.length;p<y;p++){let S=d[p];t.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function a(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function r(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let f=e.get(o);if(!f||f.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var m2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g2=`#ifdef USE_ALPHAHASH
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
#endif`,v2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S2=`#ifdef USE_AOMAP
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
#endif`,b2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M2=`#ifdef USE_BATCHING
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
#endif`,E2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R2=`#ifdef USE_IRIDESCENCE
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
#endif`,C2=`#ifdef USE_BUMPMAP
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
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B2=`#define PI 3.141592653589793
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
} // validated`,z2=`vec3 transformedNormal = objectNormal;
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
#endif`,H2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W2="gl_FragColor = linearToOutputTexel( gl_FragColor );",X2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e3=`#ifdef USE_GRADIENTMAP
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
}`,n3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r3=`#ifdef USE_ENVMAP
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
#endif`,o3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h3=`PhysicalMaterial material;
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
#endif`,f3=`uniform sampler2D dfgLUT;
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
}`,d3=`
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
#endif`,p3=`#if defined( RE_IndirectDiffuse )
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
#endif`,m3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E3=`#if defined( USE_POINTS_UV )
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
#endif`,T3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R3=`#if defined( USE_MORPHCOLORS )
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
#endif`,C3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N3=`#ifdef USE_MORPHTARGETS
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
#endif`,D3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F3=`#ifdef USE_NORMALMAP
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
#endif`,B3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$3=`float getShadowMask() {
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
}`,tN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eN=`#ifdef USE_SKINNING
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
#endif`,nN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iN=`#ifdef USE_SKINNING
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
#endif`,sN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lN=`#ifdef USE_TRANSMISSION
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
#endif`,cN=`#ifdef USE_TRANSMISSION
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
#endif`,uN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var dN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mN=`uniform sampler2D t2D;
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
}`,gN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vN=`uniform float backgroundBlurriness;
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
}`,yN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_N=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xN=`#include <common>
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
}`,SN=`#if DEPTH_PACKING == 3200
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
}`,bN=`#define DISTANCE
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
}`,MN=`#define DISTANCE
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
}`,EN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wN=`uniform float scale;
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
}`,AN=`uniform vec3 diffuse;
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
}`,RN=`#include <common>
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
}`,CN=`uniform vec3 diffuse;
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
}`,NN=`#define LAMBERT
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
}`,DN=`#define LAMBERT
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
}`,LN=`#define MATCAP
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
}`,UN=`#define MATCAP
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
}`,ON=`#define NORMAL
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
}`,IN=`#define NORMAL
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
}`,PN=`#define PHONG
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
}`,FN=`#define PHONG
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
}`,BN=`#define STANDARD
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
}`,zN=`#define STANDARD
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
}`,HN=`#define TOON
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
}`,GN=`#define TOON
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
}`,kN=`uniform float size;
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
}`,VN=`uniform vec3 diffuse;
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
}`,WN=`#include <common>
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
}`,XN=`uniform vec3 color;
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
}`,qN=`uniform float rotation;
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
}`,YN=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:m2,alphahash_pars_fragment:g2,alphamap_fragment:v2,alphamap_pars_fragment:y2,alphatest_fragment:_2,alphatest_pars_fragment:x2,aomap_fragment:S2,aomap_pars_fragment:b2,batching_pars_vertex:M2,batching_vertex:E2,begin_vertex:T2,beginnormal_vertex:w2,bsdfs:A2,iridescence_fragment:R2,bumpmap_pars_fragment:C2,clipping_planes_fragment:N2,clipping_planes_pars_fragment:D2,clipping_planes_pars_vertex:L2,clipping_planes_vertex:U2,color_fragment:O2,color_pars_fragment:I2,color_pars_vertex:P2,color_vertex:F2,common:B2,defaultnormal_vertex:z2,displacementmap_pars_vertex:H2,displacementmap_vertex:G2,emissivemap_fragment:k2,emissivemap_pars_fragment:V2,colorspace_fragment:W2,colorspace_pars_fragment:X2,envmap_fragment:q2,envmap_common_pars_fragment:Y2,envmap_pars_fragment:Z2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:r3,envmap_vertex:K2,fog_vertex:J2,fog_pars_vertex:j2,fog_fragment:$2,fog_pars_fragment:t3,gradientmap_pars_fragment:e3,lightmap_pars_fragment:n3,lights_lambert_fragment:i3,lights_lambert_pars_fragment:s3,lights_pars_begin:a3,lights_toon_fragment:o3,lights_toon_pars_fragment:l3,lights_phong_fragment:c3,lights_phong_pars_fragment:u3,lights_physical_fragment:h3,lights_physical_pars_fragment:f3,lights_fragment_begin:d3,lights_fragment_maps:p3,lights_fragment_end:m3,lightprobes_pars_fragment:g3,logdepthbuf_fragment:v3,logdepthbuf_pars_fragment:y3,logdepthbuf_pars_vertex:_3,logdepthbuf_vertex:x3,map_fragment:S3,map_pars_fragment:b3,map_particle_fragment:M3,map_particle_pars_fragment:E3,metalnessmap_fragment:T3,metalnessmap_pars_fragment:w3,morphinstance_vertex:A3,morphcolor_vertex:R3,morphnormal_vertex:C3,morphtarget_pars_vertex:N3,morphtarget_vertex:D3,normal_fragment_begin:L3,normal_fragment_maps:U3,normal_pars_fragment:O3,normal_pars_vertex:I3,normal_vertex:P3,normalmap_pars_fragment:F3,clearcoat_normal_fragment_begin:B3,clearcoat_normal_fragment_maps:z3,clearcoat_pars_fragment:H3,iridescence_pars_fragment:G3,opaque_fragment:k3,packing:V3,premultiplied_alpha_fragment:W3,project_vertex:X3,dithering_fragment:q3,dithering_pars_fragment:Y3,roughnessmap_fragment:Z3,roughnessmap_pars_fragment:Q3,shadowmap_pars_fragment:K3,shadowmap_pars_vertex:J3,shadowmap_vertex:j3,shadowmask_pars_fragment:$3,skinbase_vertex:tN,skinning_pars_vertex:eN,skinning_vertex:nN,skinnormal_vertex:iN,specularmap_fragment:sN,specularmap_pars_fragment:aN,tonemapping_fragment:rN,tonemapping_pars_fragment:oN,transmission_fragment:lN,transmission_pars_fragment:cN,uv_pars_fragment:uN,uv_pars_vertex:hN,uv_vertex:fN,worldpos_vertex:dN,background_vert:pN,background_frag:mN,backgroundCube_vert:gN,backgroundCube_frag:vN,cube_vert:yN,cube_frag:_N,depth_vert:xN,depth_frag:SN,distance_vert:bN,distance_frag:MN,equirect_vert:EN,equirect_frag:TN,linedashed_vert:wN,linedashed_frag:AN,meshbasic_vert:RN,meshbasic_frag:CN,meshlambert_vert:NN,meshlambert_frag:DN,meshmatcap_vert:LN,meshmatcap_frag:UN,meshnormal_vert:ON,meshnormal_frag:IN,meshphong_vert:PN,meshphong_frag:FN,meshphysical_vert:BN,meshphysical_frag:zN,meshtoon_vert:HN,meshtoon_frag:GN,points_vert:kN,points_frag:VN,shadow_vert:WN,shadow_frag:XN,sprite_vert:qN,sprite_frag:YN},St={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Jt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Us={basic:{uniforms:Jn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Jn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Jn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Jn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Jn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Jn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Jn([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Jn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Jn([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Jn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Jn([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Jn([St.common,St.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Jn([St.lights,St.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Us.physical={uniforms:Jn([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Bd={r:0,b:0,g:0},ZN=new Te,jE=new Yt;jE.set(-1,0,0,0,1,0,0,0,1);function QN(t,e,n,i,s,a){let r=new Kt(0),o=s===!0?0:1,l,c,f=null,d=0,u=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let x=m.backgroundBlurriness>0;_=e.get(_,x)}return _}function y(m){let _=!1,x=p(m);if(x===null)g(r,o);else if(x&&x.isColor)g(x,1),_=!0;let T=t.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||_)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(m,_){let x=p(_);if(x&&x.isCubeTexture){if(c===void 0)c=new ne(new Gn(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:Kr(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ZN.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(jE);if(c.material.toneMapped=fe.getTransfer(x.colorSpace)!==Fe,f!==x||d!==x.version||u!==t.toneMapping)c.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new ne(new Qr(2,2),new hs({name:"BackgroundMaterial",uniforms:Kr(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:Tl,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(x.colorSpace)!==Fe,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),f!==x||d!==x.version||u!==t.toneMapping)l.material.needsUpdate=!0,f=x,d=x.version,u=t.toneMapping;l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)}}function g(m,_){m.getRGB(Bd,Pv(t)),n.buffers.color.setClear(Bd.r,Bd.g,Bd.b,_,a)}function h(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:y,addToRenderList:S,dispose:h}}function KN(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(R,H,j,D,Q){let tt=!1,z=d(R,D,j,H);if(a!==z)a=z,c(a.object);if(tt=p(R,D,j,Q),tt)y(R,D,j,Q);if(Q!==null)e.update(Q,t.ELEMENT_ARRAY_BUFFER);if(tt||r){if(r=!1,x(R,H,j,D),Q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer)}}function l(){return t.createVertexArray()}function c(R){return t.bindVertexArray(R)}function f(R){return t.deleteVertexArray(R)}function d(R,H,j,D){let Q=D.wireframe===!0,tt=i[H.id];if(tt===void 0)tt={},i[H.id]=tt;let z=R.isInstancedMesh===!0?R.id:0,ct=tt[z];if(ct===void 0)ct={},tt[z]=ct;let Z=ct[j.id];if(Z===void 0)Z={},ct[j.id]=Z;let q=Z[Q];if(q===void 0)q=u(l()),Z[Q]=q;return q}function u(R){let H=[],j=[],D=[];for(let Q=0;Q<n;Q++)H[Q]=0,j[Q]=0,D[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:D,object:R,attributes:{},index:null}}function p(R,H,j,D){let Q=a.attributes,tt=H.attributes,z=0,ct=j.getAttributes();for(let Z in ct)if(ct[Z].location>=0){let et=Q[Z],vt=tt[Z];if(vt===void 0){if(Z==="instanceMatrix"&&R.instanceMatrix)vt=R.instanceMatrix;if(Z==="instanceColor"&&R.instanceColor)vt=R.instanceColor}if(et===void 0)return!0;if(et.attribute!==vt)return!0;if(vt&&et.data!==vt.data)return!0;z++}if(a.attributesNum!==z)return!0;if(a.index!==D)return!0;return!1}function y(R,H,j,D){let Q={},tt=H.attributes,z=0,ct=j.getAttributes();for(let Z in ct)if(ct[Z].location>=0){let et=tt[Z];if(et===void 0){if(Z==="instanceMatrix"&&R.instanceMatrix)et=R.instanceMatrix;if(Z==="instanceColor"&&R.instanceColor)et=R.instanceColor}let vt={};if(vt.attribute=et,et&&et.data)vt.data=et.data;Q[Z]=vt,z++}a.attributes=Q,a.attributesNum=z,a.index=D}function S(){let R=a.newAttributes;for(let H=0,j=R.length;H<j;H++)R[H]=0}function g(R){h(R,0)}function h(R,H){let j=a.newAttributes,D=a.enabledAttributes,Q=a.attributeDivisors;if(j[R]=1,D[R]===0)t.enableVertexAttribArray(R),D[R]=1;if(Q[R]!==H)t.vertexAttribDivisor(R,H),Q[R]=H}function m(){let R=a.newAttributes,H=a.enabledAttributes;for(let j=0,D=H.length;j<D;j++)if(H[j]!==R[j])t.disableVertexAttribArray(j),H[j]=0}function _(R,H,j,D,Q,tt,z){if(z===!0)t.vertexAttribIPointer(R,H,j,Q,tt);else t.vertexAttribPointer(R,H,j,D,Q,tt)}function x(R,H,j,D){S();let Q=D.attributes,tt=j.getAttributes(),z=H.defaultAttributeValues;for(let ct in tt){let Z=tt[ct];if(Z.location>=0){let q=Q[ct];if(q===void 0){if(ct==="instanceMatrix"&&R.instanceMatrix)q=R.instanceMatrix;if(ct==="instanceColor"&&R.instanceColor)q=R.instanceColor}if(q!==void 0){let et=q.normalized,vt=q.itemSize,Y=e.get(q);if(Y===void 0)continue;let{buffer:ot,type:Rt,bytesPerElement:Ft}=Y,Dt=Rt===t.INT||Rt===t.UNSIGNED_INT||q.gpuType===P0;if(q.isInterleavedBufferAttribute){let bt=q.data,ye=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,$t=q.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Xt=0;Xt<Z.locationSize;Xt++)h(Z.location+Xt,bt.meshPerAttribute);if(R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=bt.meshPerAttribute*bt.count}else for(let Xt=0;Xt<Z.locationSize;Xt++)g(Z.location+Xt);t.bindBuffer(t.ARRAY_BUFFER,ot);for(let Xt=0;Xt<Z.locationSize;Xt++)_(Z.location+Xt,vt/Z.locationSize,Rt,et,ye*Ft,($t+vt/Z.locationSize*Xt)*Ft,Dt)}else{if(q.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)h(Z.location+bt,q.meshPerAttribute);if(R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=q.meshPerAttribute*q.count}else for(let bt=0;bt<Z.locationSize;bt++)g(Z.location+bt);t.bindBuffer(t.ARRAY_BUFFER,ot);for(let bt=0;bt<Z.locationSize;bt++)_(Z.location+bt,vt/Z.locationSize,Rt,et,vt*Ft,vt/Z.locationSize*bt*Ft,Dt)}}else if(z!==void 0){let et=z[ct];if(et!==void 0)switch(et.length){case 2:t.vertexAttrib2fv(Z.location,et);break;case 3:t.vertexAttrib3fv(Z.location,et);break;case 4:t.vertexAttrib4fv(Z.location,et);break;default:t.vertexAttrib1fv(Z.location,et)}}}}m()}function T(){C();for(let R in i){let H=i[R];for(let j in H){let D=H[j];for(let Q in D){let tt=D[Q];for(let z in tt)f(tt[z].object),delete tt[z];delete D[Q]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;let H=i[R.id];for(let j in H){let D=H[j];for(let Q in D){let tt=D[Q];for(let z in tt)f(tt[z].object),delete tt[z];delete D[Q]}}delete i[R.id]}function v(R){for(let H in i){let j=i[H];for(let D in j){let Q=j[D];if(Q[R.id]===void 0)continue;let tt=Q[R.id];for(let z in tt)f(tt[z].object),delete tt[z];delete Q[R.id]}}}function M(R){for(let H in i){let j=i[H],D=R.isInstancedMesh===!0?R.id:0,Q=j[D];if(Q===void 0)continue;for(let tt in Q){let z=Q[tt];for(let ct in z)f(z[ct].object),delete z[ct];delete Q[tt]}if(delete j[D],Object.keys(j).length===0)delete i[H]}}function C(){if(O(),r=!0,a===s)return;a=s,c(a.object)}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:O,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function JN(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){if(f===0)return;t.drawArraysInstanced(i,l,c,f),n.update(c,i,f)}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function jN(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){if(v!==ha&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(v){let M=v===Ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(v!==cs&&v!==ua&&!M&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}if(v==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);if(f!==c)zt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,maxSamples:T,samples:A}}function $N(t){let e=this,n=null,i=0,s=!1,a=!1,r=new ws,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:y,clipIntersection:S,clipShadows:g}=d,h=t.get(d);if(!s||y===null||y.length===0||a&&!g)if(a)f(null);else c();else{let m=a?0:i,_=m*4,x=h.clippingState||null;l.value=x,x=f(y,u,_,p);for(let T=0;T!==_;++T)x[T]=n[T];h.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function f(d,u,p,y){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,y!==!0||g===null){let h=p+S*4,m=u.matrixWorldInverse;if(o.getNormalMatrix(m),g===null||g.length<h)g=new Float32Array(h);for(let _=0,x=p;_!==S;++_,x+=4)r.copy(d[_]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}class Hd extends Qi{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gn(5,5,5),s=new hs({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:Vr});s.uniforms.tEquirect.value=e;let a=new ne(i,s),r=e.minFilter;if(e.minFilter===ja)e.minFilter=Zi;return new Du(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}var NE=256,tD=3,eD=20,$E=256,tT=16,nD=3,iD=new F,sD=new Kt;class Ul{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Du(1,10,null),this._boxMesh=new ne(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=iD}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:f,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,y=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null)t.background=o.getClearColor(sD);let S=new Du(n,i,c);if(S.position.copy(r),S.update(o,t),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=y,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=UE(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=LE(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(NE,Av(t))}_fromTexture(t,e){if(t.mapping===yu||t.mapping===Rl)this._setSize(t.image.length===0?NE:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=DE(t,!1,!1),n=Math.log2(t)-tD;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=DE(e,!0,t)}return this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;if(t.mapping===yu||t.mapping===Rl){if(this._cubemapMaterial===null)this._cubemapMaterial=UE();e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=LE();e=this._equirectMaterial}e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=aD(),this._integrationMaterial=rD();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/tT);for(let a=0;a<=n;a++){let r=Ul.lodToRoughness(a,n);if(a>n-nD)s.roughness.value=r,this._renderCube(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/($E*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=oD();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function DE(t,e,n){return new Hd(t,{minFilter:ja,generateMipmaps:e,type:Ns,colorSpace:_v,depthBuffer:n})}function Iu(t,e,n){return new hs({name:t,uniforms:e,vertexShader:ie.cube_vert,fragmentShader:n,side:Kn,blending:Vr,depthTest:!1,depthWrite:!1})}function aD(){return Iu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$E}u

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
	`)}function rD(){return Iu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tT}},`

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
	`)}function oD(){return Iu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eD}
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
	`)}function LE(){return Iu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function UE(){return Iu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lD(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return r(u);return a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===ld||p===cd)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let S=new Hd(y.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,y=p===ld||p===cd,S=p===yu||p===Rl;if(y||S){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h){if(i===null)i=new Ul(t);return g=y?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let m=u.image;if(y&&m&&m.height>0||S&&m&&l(m)){if(i===null)i=new Ul(t);return g=y?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture}else return null}}}return u}function o(u,p){if(p===ld)u.mapping=yu;else if(p===cd)u.mapping=Rl;return u}function l(u){let p=0,y=6;for(let S=0;S<y;S++)if(u[S]!==void 0)p++;return p===y}function c(u){let p=u.target;p.removeEventListener("dispose",c);let y=e.get(p);if(y!==void 0)e.delete(p),y.dispose()}function f(u){let p=u.target;p.removeEventListener("dispose",f);let y=n.get(p);if(y!==void 0)n.delete(p),y.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function cD(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)cu("WebGLRenderer: "+i+" extension not supported.");return s}}}function uD(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((y)=>delete s[y]);function o(y){l(y.target)}function l(y){if(y.index!==null)e.remove(y.index);for(let g in y.attributes)e.remove(y.attributes[g]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let S=a.get(y);if(S)e.remove(S),a.delete(y);if(i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0)delete y._maxInstanceCount;n.memory.geometries--}function c(y,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++,S}function f(y){let S=y.attributes;for(let g in S)e.update(S[g],t.ARRAY_BUFFER)}function d(y){let S=y.index,g=y.attributes.position,h=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,x=new(g.count>=65535?bd:Sd)(Math.ceil(m/3)*6,1),T=x.array;if(S!==null){let v=S.array;h=S.version;for(let M=0,C=0;M<m;M+=3){let O=v[M+0],R=v[M+1],H=v[M+2];T[C++]=O,T[C++]=R,T[C++]=R,T[C++]=H,T[C++]=H,T[C++]=O}}else{h=g.version;for(let v=0,M=0;v<m;v+=3){let C=v+0,O=v+1,R=v+2;T[M++]=C,T[M++]=O,T[M++]=O,T[M++]=R,T[M++]=R,T[M++]=C}}x.version=h;let A=a.get(y);if(A)e.remove(A);a.set(y,x)}function u(y){let S=a.get(y);if(S){let g=y.index;if(g!==null){if(S.version<g.version)d(y)}}else d(y);return a.get(y)}function p(){for(let y in s){let S=s[y].deref();if(S!==void 0)l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function hD(t,e,n){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){t.drawElements(i,u,a,d*r),n.update(u,i,1)}function c(d,u,p){if(p===0)return;t.drawElementsInstanced(i,u,a,d*r,p),n.update(u,i,p)}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,p);let S=0;for(let g=0;g<p;g++)S+=u[g];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function fD(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:Vt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function dD(t,e,n){let i=new WeakMap,s=new je;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};if(u!==void 0)u.texture.dispose();let p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;if(p===!0)_=1;if(y===!0)_=2;if(S===!0)_=3;let x=o.attributes.position.count*_,T=1;if(x>e.maxTextureSize)T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize;let A=new Float32Array(x*T*4*d),v=new _d(A,x,T,d);v.type=ua,v.needsUpdate=!0;let M=_*4;for(let O=0;O<d;O++){let R=g[O],H=h[O],j=m[O],D=x*T*4*O;for(let Q=0;Q<R.count;Q++){let tt=Q*M;if(p===!0)s.fromBufferAttribute(R,Q),A[D+tt+0]=s.x,A[D+tt+1]=s.y,A[D+tt+2]=s.z,A[D+tt+3]=0;if(y===!0)s.fromBufferAttribute(H,Q),A[D+tt+4]=s.x,A[D+tt+5]=s.y,A[D+tt+6]=s.z,A[D+tt+7]=0;if(S===!0)s.fromBufferAttribute(j,Q),A[D+tt+8]=s.x,A[D+tt+9]=s.y,A[D+tt+10]=s.z,A[D+tt+11]=j.itemSize===4?s.w:1}}u={count:d,texture:v,size:new Jt(x,T)},i.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:a}}function pD(t,e,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==f)e.update(u),a.set(u,f);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(a.get(c)!==f){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);a.set(c,f)}}if(c.isSkinnedMesh){let p=c.skeleton;if(a.get(p)!==f)p.update(),a.set(p,f)}return u}function o(){a=new WeakMap}function l(c){let f=c.target;if(f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null)n.remove(f.instanceColor)}return{update:r,dispose:o}}var mD={[N0]:"LINEAR_TONE_MAPPING",[D0]:"REINHARD_TONE_MAPPING",[L0]:"CINEON_TONE_MAPPING",[vu]:"ACES_FILMIC_TONE_MAPPING",[O0]:"AGX_TONE_MAPPING",[I0]:"NEUTRAL_TONE_MAPPING",[U0]:"CUSTOM_TONE_MAPPING"};function gD(t,e,n,i,s,a){let r=new Qi(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new _n;f.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new an([0,2,0,0,2,0],2));let d=new Fv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ne(f,d),p=new Pd(-1,1,1,-1,0,1),y=null,S=null,g=!1,h,m=null,_=[],x=!1;this.setSize=function(T,A){if(r.setSize(T,A),o!==null)o.setSize(T,A);if(l!==null)l.setSize(T,A);for(let v=0;v<_.length;v++){let M=_[v];if(M.setSize)M.setSize(T,A)}},this.setEffects=function(T){_=T,x=_.length>0&&_[0].isRenderPass===!0;let{width:A,height:v}=r;if(_.length>0&&o===null)o=new Qi(A,v,{type:Ns,depthBuffer:!1,stencilBuffer:!1}),l=new Qi(A,v,{type:Ns,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&_.some((C)=>C.needsDepthTexture===!0);if(M!==(r.depthTexture!==null)){if(M===!0&&c===null){if(c=new ir(A,v),a===!0)c.format=tr,c.type=Wr}r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M}for(let C=0;C<_.length;C++){let O=_[C];if(O.setSize)O.setSize(A,v);if(M&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(c)}},this.begin=function(T,A){if(g)return!1;if(T.toneMapping===Cs&&_.length===0)return!1;if(m=A,A!==null){let{width:v,height:M}=A;if(r.width!==v||r.height!==M)this.setSize(v,M)}if(x===!1)T.setRenderTarget(r);return h=T.toneMapping,T.toneMapping=Cs,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=h,g=!0;let v=r,M=o;for(let C=0;C<_.length;C++){let O=_[C];if(O.enabled===!1)continue;if(O.render(T,M,v,A),O.needsSwap!==!1)v=M,M=M===o?l:o}if(y!==T.outputColorSpace||S!==T.toneMapping){if(y=T.outputColorSpace,S=T.toneMapping,d.defines={},fe.getTransfer(y)===Fe)d.defines.SRGB_TRANSFER="";let C=mD[S];if(C)d.defines[C]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(u,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();f.dispose(),d.dispose()}}var eT=new Hn,nT=new ir(1,1),iT=new Nd(1),sT=new _d,aT=new Uv,rT=new Rd,OE=[],IE=[],PE=new Float32Array(16),FE=new Float32Array(9),BE=new Float32Array(4);function Ol(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=OE[s];if(a===void 0)a=new Float32Array(s),OE[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function xn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Gd(t,e){let n=IE[e];if(n===void 0)n=new Int32Array(e),IE[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function vD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function yD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(xn(n,e))return;t.uniform2fv(this.addr,e),Sn(n,e)}}function _D(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(xn(n,e))return;t.uniform3fv(this.addr,e),Sn(n,e)}}function xD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(xn(n,e))return;t.uniform4fv(this.addr,e),Sn(n,e)}}function SD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(xn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,i))return;BE.set(i),t.uniformMatrix2fv(this.addr,!1,BE),Sn(n,i)}}function bD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(xn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,i))return;FE.set(i),t.uniformMatrix3fv(this.addr,!1,FE),Sn(n,i)}}function MD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(xn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,i))return;PE.set(i),t.uniformMatrix4fv(this.addr,!1,PE),Sn(n,i)}}function ED(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function TD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(xn(n,e))return;t.uniform2iv(this.addr,e),Sn(n,e)}}function wD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(xn(n,e))return;t.uniform3iv(this.addr,e),Sn(n,e)}}function AD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(xn(n,e))return;t.uniform4iv(this.addr,e),Sn(n,e)}}function RD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function CD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(xn(n,e))return;t.uniform2uiv(this.addr,e),Sn(n,e)}}function ND(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(xn(n,e))return;t.uniform3uiv(this.addr,e),Sn(n,e)}}function DD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(xn(n,e))return;t.uniform4uiv(this.addr,e),Sn(n,e)}}function kd(t){if(t.version===0)t.compareFunction=Mv,t.needsUpdate=!0;return t}function LD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=kd(nT);else a=eT;n.setTexture2D(e||a,s)}function UD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||aT,s)}function OD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=kd(iT);else a=rT;n.setTextureCube(e||a,s)}function ID(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||sT,s)}function PD(t){switch(t){case 5126:return vD;case 35664:return yD;case 35665:return _D;case 35666:return xD;case 35674:return SD;case 35675:return bD;case 35676:return MD;case 5124:case 35670:return ED;case 35667:case 35671:return TD;case 35668:case 35672:return wD;case 35669:case 35673:return AD;case 5125:return RD;case 36294:return CD;case 36295:return ND;case 36296:return DD;case 35678:case 36198:case 36298:case 36306:case 35682:return LD;case 35679:case 36299:case 36307:return UD;case 35680:case 36300:case 36308:case 36293:return OD;case 36289:case 36303:case 36311:case 36292:return ID}}function FD(t,e){t.uniform1fv(this.addr,e)}function BD(t,e){let n=Ol(e,this.size,2);t.uniform2fv(this.addr,n)}function zD(t,e){let n=Ol(e,this.size,3);t.uniform3fv(this.addr,n)}function HD(t,e){let n=Ol(e,this.size,4);t.uniform4fv(this.addr,n)}function GD(t,e){let n=Ol(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function kD(t,e){let n=Ol(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function VD(t,e){let n=Ol(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function WD(t,e){t.uniform1iv(this.addr,e)}function XD(t,e){t.uniform2iv(this.addr,e)}function qD(t,e){t.uniform3iv(this.addr,e)}function YD(t,e){t.uniform4iv(this.addr,e)}function ZD(t,e){t.uniform1uiv(this.addr,e)}function QD(t,e){t.uniform2uiv(this.addr,e)}function KD(t,e){t.uniform3uiv(this.addr,e)}function JD(t,e){t.uniform4uiv(this.addr,e)}function jD(t,e,n){let i=this.cache,s=e.length,a=Gd(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),Sn(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=kd(nT);else r=eT;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function $D(t,e,n){let i=this.cache,s=e.length,a=Gd(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),Sn(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||aT,a[r])}function tL(t,e,n){let i=this.cache,s=e.length,a=Gd(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),Sn(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=kd(iT);else r=rT;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function eL(t,e,n){let i=this.cache,s=e.length,a=Gd(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),Sn(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||sT,a[r])}function nL(t){switch(t){case 5126:return FD;case 35664:return BD;case 35665:return zD;case 35666:return HD;case 35674:return GD;case 35675:return kD;case 35676:return VD;case 5124:case 35670:return WD;case 35667:case 35671:return XD;case 35668:case 35672:return qD;case 35669:case 35673:return YD;case 5125:return ZD;case 36294:return QD;case 36295:return KD;case 36296:return JD;case 35678:case 36198:case 36298:case 36306:case 35682:return jD;case 35679:case 36299:case 36307:return $D;case 35680:case 36300:case 36308:case 36293:return tL;case 36289:case 36303:case 36311:case 36292:return eL}}class oT{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=PD(e.type)}}class lT{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nL(e.type)}}class cT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var ty=/(\w+)(\])?(\[|\.)?/g;function zE(t,e){t.seq.push(e),t.map[e.id]=e}function iL(t,e,n){let i=t.name,s=i.length;ty.lastIndex=0;while(!0){let a=ty.exec(i),r=ty.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l)o=o|0;if(c===void 0||c==="["&&r+2===s){zE(n,c===void 0?new oT(o,t,e):new lT(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new cT(o),zE(n,d);n=d}}}class Ou{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);iL(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function HE(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var sL=37297,aL=0;function rL(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var GE=new Yt;function oL(t){fe._getMatrix(GE,fe.workingColorSpace,t);let e=`mat3( ${GE.elements.map((n)=>n.toFixed(4))} )`;switch(fe.getTransfer(t)){case xv:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function kE(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+rL(t.getShaderSource(e),o)}else return a}function lL(t,e){let n=oL(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cL={[N0]:"Linear",[D0]:"Reinhard",[L0]:"Cineon",[vu]:"ACESFilmic",[O0]:"AgX",[I0]:"Neutral",[U0]:"Custom"};function uL(t,e){let n=cL[e];if(n===void 0)return zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var zd=new F;function hL(){fe.getLuminanceCoefficients(zd);let t=zd.x.toFixed(4),e=zd.y.toFixed(4),n=zd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function fL(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uu).join(`
`)}function dL(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function pL(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function Uu(t){return t!==""}function VE(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function WE(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mL=/^[ \t]*#include +<([\w\d./]+)>/gm;function ny(t){return t.replace(mL,gL)}function gL(t,e){let n=ie[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ny(n)}var vL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function XE(t){return t.replace(vL,yL)}function yL(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function qE(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var _L={[mu]:"SHADOWMAP_TYPE_PCF",[El]:"SHADOWMAP_TYPE_VSM"};function xL(t){return _L[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SL={[Rl]:"ENVMAP_MODE_REFRACTION"};function bL(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return SL[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ML={[J1]:"ENVMAP_BLENDING_MULTIPLY",[j1]:"ENVMAP_BLENDING_MIX",[$1]:"ENVMAP_BLENDING_ADD"};function EL(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return ML[t.combine]||"ENVMAP_BLENDING_NONE"}function TL(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=xL(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=bL(n),d=EL(n),u=fL(n),p=dL(a),y=s.createProgram(),S,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Uu).join(`
`),S.length>0)S+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Uu).join(`
`),g.length>0)g+=`
`}else S=[qE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Uu).join(`
`),g=[qE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Cs?"#define TONE_MAPPING":"",n.toneMapping!==Cs?ie.tonemapping_pars_fragment:"",n.toneMapping!==Cs?uL("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,lL("linearToOutputTexel",n.outputColorSpace),hL(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Uu).join(`
`);if(r=ny(r),r=VE(r,n),r=WE(r,n),o=ny(o),o=VE(o,n),o=WE(o,n),r=XE(r),o=XE(o),n.isRawShaderMaterial!==!0)h=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===Ev?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ev?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let m=h+S+r,_=h+g+o,x=HE(s,s.VERTEX_SHADER,m),T=HE(s,s.FRAGMENT_SHADER,_);if(s.attachShader(y,x),s.attachShader(y,T),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function A(O){if(t.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",H=s.getShaderInfoLog(x)||"",j=s.getShaderInfoLog(T)||"",D=R.trim(),Q=H.trim(),tt=j.trim(),z=!0,ct=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,y,x,T);else{let Z=kE(s,x,"vertex"),q=kE(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+D+`
`+Z+`
`+q)}else if(D!=="")zt("WebGLProgram: Program Info Log:",D);else if(Q===""||tt==="")ct=!1;if(ct)O.diagnostics={runnable:z,programLog:D,vertexShader:{log:Q,prefix:S},fragmentShader:{log:tt,prefix:g}}}s.deleteShader(x),s.deleteShader(T),v=new Ou(s,y),M=pL(s,y)}let v;this.getUniforms=function(){if(v===void 0)A(this);return v};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(y,sL);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=aL++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=T,this}var wL=0;class uT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new hT(t),e.set(t,n);return n}}class hT{constructor(t){this.id=wL++,this.code=t,this.usedTimes=0}}function AL(t){return t===Xr||t===gd||t===vd}function RL(t,e,n,i,s,a){let r=new xd,o=new uT,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){if(l.add(v),v===0)return"uv";return`uv${v}`}function y(v,M,C,O,R,H){let j=O.fog,D=R.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||Q,tt),ct=u[v.type],Z=i.precision;if(v.precision!==null){if(Z=i.getMaxPrecision(v.precision),Z!==v.precision)zt("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead.")}let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,et=q!==void 0?q.length:0,vt=0;if(D.morphAttributes.position!==void 0)vt=1;if(D.morphAttributes.normal!==void 0)vt=2;if(D.morphAttributes.color!==void 0)vt=3;let Y,ot,Rt,Ft;if(ct){let ht=Us[ct];Y=ht.vertexShader,ot=ht.fragmentShader}else{Y=v.vertexShader,ot=v.fragmentShader;let ht=o.getVertexShaderStage(v),se=o.getFragmentShaderStage(v);o.update(v,ht,se),Rt=ht.id,Ft=se.id}let Dt=t.getRenderTarget(),bt=t.state.buffers.depth.getReversed(),ye=R.isInstancedMesh===!0,$t=R.isBatchedMesh===!0,Xt=!!v.map,De=!!v.matcap,Zt=!!z,Xe=Zt&&z.isPMREMTexture===!0,Ke=!!v.aoMap,On=!!v.lightMap,bn=!!v.bumpMap&&v.wireframe===!1,Ge=!!v.normalMap,Mn=!!v.displacementMap,Vn=!!v.emissiveMap,En=!!v.metalnessMap,ai=!!v.roughnessMap,U=v.anisotropy>0,Wn=v.clearcoat>0,ge=v.diffuseRoughness>0,Je=v.dispersion>0,pt=v.retroreflectivity>0,Se=v.iridescence>0,Bt=v.sheen>0,Wt=v.transmission>0,$e=U&&!!v.anisotropyMap,w=Wn&&!!v.clearcoatMap,b=Wn&&!!v.clearcoatNormalMap,B=Wn&&!!v.clearcoatRoughnessMap,st=ge&&!!v.diffuseRoughnessMap,nt=Se&&!!v.iridescenceMap,ut=Se&&!!v.iridescenceThicknessMap,mt=Bt&&!!v.sheenColorMap,W=Bt&&!!v.sheenRoughnessMap,K=!!v.specularMap,ft=!!v.specularColorMap,N=!!v.specularIntensityMap,J=Wt&&!!v.transmissionMap,X=Wt&&!!v.thicknessMap,at=!!v.gradientMap,rt=!!v.alphaMap,gt=v.alphaTest>0,It=!!v.alphaHash,Lt=!!v.extensions,yt=Cs;if(v.toneMapped){if(Dt===null||Dt.isXRRenderTarget===!0)yt=t.toneMapping}let Pt=Xe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Et={shaderID:ct,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:ot,defines:v.defines,customVertexShaderID:Rt,customFragmentShaderID:Ft,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:$t,batchingColor:$t&&R._colorsTexture!==null,instancing:ye,instancingColor:ye&&R.instanceColor!==null,instancingMorph:ye&&R.morphTexture!==null,outputColorSpace:Dt===null?t.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xt,matcap:De,envMap:Zt,envMapMode:Zt&&z.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Pt.length-1:null,envMapSize:Xe?Pt[0].width:null,aoMap:Ke,lightMap:On,bumpMap:bn,normalMap:Ge,displacementMap:Mn,emissiveMap:Vn,normalMapObjectSpace:Ge&&v.normalMapType===uE,normalMapTangentSpace:Ge&&v.normalMapType===yv,packedNormalMap:Ge&&v.normalMapType===yv&&AL(v.normalMap.format),metalnessMap:En,roughnessMap:ai,anisotropy:U,anisotropyMap:$e,clearcoat:Wn,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:ge,diffuseRoughnessMap:st,dispersion:Je,retroreflection:pt,iridescence:Se,iridescenceMap:nt,iridescenceThicknessMap:ut,sheen:Bt,sheenColorMap:mt,sheenRoughnessMap:W,specularMap:K,specularColorMap:ft,specularIntensityMap:N,transmission:Wt,transmissionMap:J,thicknessMap:X,gradientMap:at,opaque:v.transparent===!1&&v.blending===gu&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:gt,alphaHash:It,combine:v.combine,mapUv:Xt&&p(v.map.channel),aoMapUv:Ke&&p(v.aoMap.channel),lightMapUv:On&&p(v.lightMap.channel),bumpMapUv:bn&&p(v.bumpMap.channel),normalMapUv:Ge&&p(v.normalMap.channel),displacementMapUv:Mn&&p(v.displacementMap.channel),emissiveMapUv:Vn&&p(v.emissiveMap.channel),metalnessMapUv:En&&p(v.metalnessMap.channel),roughnessMapUv:ai&&p(v.roughnessMap.channel),anisotropyMapUv:$e&&p(v.anisotropyMap.channel),clearcoatMapUv:w&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(v.sheenRoughnessMap.channel),specularMapUv:K&&p(v.specularMap.channel),specularColorMapUv:ft&&p(v.specularColorMap.channel),specularIntensityMapUv:N&&p(v.specularIntensityMap.channel),transmissionMapUv:J&&p(v.transmissionMap.channel),thicknessMapUv:X&&p(v.thicknessMap.channel),alphaMapUv:rt&&p(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ge||U),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Xt||rt),fog:!!j,useFog:v.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:vt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:H.filter((ht)=>ht.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:yt,decodeVideoTexture:Xt&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===Fe,decodeVideoTextureEmissive:Vn&&v.emissiveMap.isVideoTexture===!0&&fe.getTransfer(v.emissiveMap.colorSpace)===Fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Rs,flipSided:v.side===Kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function S(v){let M=[];if(v.shaderID)M.push(v.shaderID);else M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID);if(v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);if(v.isRawShaderMaterial===!1)g(M,v),h(M,v),M.push(t.outputColorSpace);return M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function h(v,M){if(r.disableAll(),M.instancing)r.enable(0);if(M.instancingColor)r.enable(1);if(M.instancingMorph)r.enable(2);if(M.matcap)r.enable(3);if(M.envMap)r.enable(4);if(M.normalMapObjectSpace)r.enable(5);if(M.normalMapTangentSpace)r.enable(6);if(M.clearcoat)r.enable(7);if(M.iridescence)r.enable(8);if(M.alphaTest)r.enable(9);if(M.vertexColors)r.enable(10);if(M.vertexAlphas)r.enable(11);if(M.vertexUv1s)r.enable(12);if(M.vertexUv2s)r.enable(13);if(M.vertexUv3s)r.enable(14);if(M.vertexTangents)r.enable(15);if(M.anisotropy)r.enable(16);if(M.alphaHash)r.enable(17);if(M.batching)r.enable(18);if(M.dispersion)r.enable(19);if(M.retroreflection)r.enable(24);if(M.diffuseRoughness)r.enable(25);if(M.batchingColor)r.enable(20);if(M.gradientMap)r.enable(21);if(M.packedNormalMap)r.enable(22);if(M.vertexNormals)r.enable(23);if(v.push(r.mask),r.disableAll(),M.fog)r.enable(0);if(M.useFog)r.enable(1);if(M.flatShading)r.enable(2);if(M.logarithmicDepthBuffer)r.enable(3);if(M.reversedDepthBuffer)r.enable(4);if(M.skinning)r.enable(5);if(M.morphTargets)r.enable(6);if(M.morphNormals)r.enable(7);if(M.morphColors)r.enable(8);if(M.premultipliedAlpha)r.enable(9);if(M.shadowMapEnabled)r.enable(10);if(M.doubleSided)r.enable(11);if(M.flipSided)r.enable(12);if(M.useDepthPacking)r.enable(13);if(M.dithering)r.enable(14);if(M.transmission)r.enable(15);if(M.sheen)r.enable(16);if(M.opaque)r.enable(17);if(M.pointsUvs)r.enable(18);if(M.decodeVideoTexture)r.enable(19);if(M.decodeVideoTextureEmissive)r.enable(20);if(M.alphaToCoverage)r.enable(21);if(M.numLightProbeGrids>0)r.enable(22);if(M.hasPositionAttribute)r.enable(23);v.push(r.mask)}function m(v){let M=u[v.type],C;if(M){let O=Us[M];C=ME.clone(O.uniforms)}else C=v.uniforms;return C}function _(v,M){let C=f.get(M);if(C!==void 0)++C.usedTimes;else C=new TL(t,M,v,s),c.push(C),f.set(M,C);return C}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:m,acquireProgram:_,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:A}}function CL(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function NL(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function YE(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function ZE(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function o(u,p,y,S,g,h){let m=t[e];if(m===void 0)m={id:u.id,object:u,geometry:p,material:y,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:h},t[e]=m;else m.id=u.id,m.object=u,m.geometry=p,m.material=y,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=g,m.group=h;return e++,m}function l(u,p,y,S,g,h,m){if(m.reversedDepth===!0)g=-g;let _=o(u,p,y,S,g,h);if(y.transmission>0)i.push(_);else if(y.transparent===!0)s.push(_);else n.push(_)}function c(u,p,y,S,g,h){let m=o(u,p,y,S,g,h);if(y.transmission>0)i.unshift(m);else if(y.transparent===!0)s.unshift(m);else n.unshift(m)}function f(u,p){if(n.length>1)n.sort(u||NL);if(i.length>1)i.sort(p||YE);if(s.length>1)s.sort(p||YE)}function d(){for(let u=e,p=t.length;u<p;u++){let y=t[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:f}}function DL(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new ZE,t.set(i,[r]);else if(s>=a.length)r=new ZE,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function LL(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new Kt};break;case"SpotLight":n={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function UL(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var OL=0;function IL(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function PL(t){let e=new LL,n=UL(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,a=new Te,r=new Te;function o(c){let f=0,d=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,y=0,S=0,g=0,h=0,m=0,_=0,x=0,T=0,A=0,v=0,M=0,C=0,O=0;c.sort(IL);for(let H=0,j=c.length;H<j;H++){let D=c[H],{color:Q,intensity:tt,distance:z}=D,ct=null;if(D.shadow&&D.shadow.map)if(D.shadow.map.texture.format===Xr)ct=D.shadow.map.texture;else ct=D.shadow.map.depthTexture||D.shadow.map.texture;if(D.isAmbientLight)f+=Q.r*tt,d+=Q.g*tt,u+=Q.b*tt;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(D.sh.coefficients[Z],tt);O++}else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=n.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[y]=et,i.sunShadowMap[y]=ct;let vt=q.getViewportCount();for(let Y=0;Y<vt;Y++)i.sunShadowMatrix[S+Y]=q.getMatrix(Y),i.sunShadowCascade[S+Y]=q._cascadeData[Y];S+=vt,y++}i.sun[p]=Z,p++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=n.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=ct,i.directionalShadowMatrix[g]=D.shadow.matrix,T++}i.directional[g]=Z,g++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(Q).multiplyScalar(tt),Z.distance=z,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,i.spot[m]=Z;let q=D.shadow;if(D.map){if(i.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow)C++}if(i.spotLightMatrix[m]=q.matrix,D.castShadow){let et=n.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.spotShadow[m]=et,i.spotShadowMap[m]=ct,v++}m++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(Q).multiplyScalar(tt),Z.halfWidth.set(D.width*0.5,0,0),Z.halfHeight.set(0,D.height*0.5,0),i.rectArea[_]=Z,_++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let q=D.shadow,et=n.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,i.pointShadow[h]=et,i.pointShadowMap[h]=ct,i.pointShadowMatrix[h]=D.shadow.matrix,A++}i.point[h]=Z,h++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(tt),Z.groundColor.copy(D.groundColor).multiplyScalar(tt),i.hemi[x]=Z,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2;else i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2;i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;if(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==h||R.spotLength!==m||R.rectAreaLength!==_||R.hemiLength!==x||R.numSunShadows!==y||R.numDirectionalShadows!==T||R.numPointShadows!==A||R.numSpotShadows!==v||R.numSpotMaps!==M||R.numLightProbes!==O)i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=h,i.hemi.length=x,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=O,R.sunLength=p,R.directionalLength=g,R.pointLength=h,R.spotLength=m,R.rectAreaLength=_,R.hemiLength=x,R.numSunShadows=y,R.numDirectionalShadows=T,R.numPointShadows=A,R.numSpotShadows=v,R.numSpotMaps=M,R.numLightProbes=O,i.version=OL++}function l(c,f){let d=0,u=0,p=0,y=0,S=0,g=0,h=f.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),d++}else if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(x.isSpotLight){let T=i.spot[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),y++}else if(x.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function QE(t){let e=new PL(t),n=[],i=[],s=[];function a(d){f.camera=d,n.length=0,i.length=0,s.length=0}function r(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function FL(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new QE(t),e.set(s,[o]);else if(a>=r.length)o=new QE(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var BL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zL=`uniform sampler2D shadow_pass;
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
}`,HL=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],GL=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],KE=new Te,Lu=new F,ey=new F;function kL(t,e,n){let i=new kr,s=new Jt,a=new Jt,r=new je,o=new Bv,l=new zv,c={},f=n.maxTextureSize,d={[Tl]:Kn,[Kn]:Tl,[Rs]:Rs},u=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:BL,fragmentShader:zL}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let y=new _n;y.setAttribute("position",new Ln(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new ne(y,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let h=this.type;this.render=function(A,v,M){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===M1)zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mu;let C=t.getRenderTarget(),O=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),H=t.state;if(H.setBlending(Vr),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=h!==this.type;if(j)v.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((Q)=>Q.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,Q=A.length;D<Q;D++){let tt=A[D],z=tt.shadow;if(z===void 0){zt("WebGLShadowMap:",tt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ct=z.getFrameExtents();if(s.multiply(ct),a.copy(z.mapSize),s.x>f||s.y>f){if(s.x>f)a.x=Math.floor(f/ct.x),s.x=a.x*ct.x,z.mapSize.x=a.x;if(s.y>f)a.y=Math.floor(f/ct.y),s.y=a.y*ct.y,z.mapSize.y=a.y}let Z=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||j===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===El){if(tt.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Qi(s.x,s.y,{format:Xr,type:Ns,minFilter:Zi,magFilter:Zi,generateMipmaps:!1}),z.map.texture.name=tt.name+".shadowMap",z.map.depthTexture=new ir(s.x,s.y,ua),z.map.depthTexture.name=tt.name+".shadowMapDepth",z.map.depthTexture.format=Cl,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ja,z.map.depthTexture.magFilter=Ja}else{if(tt.isPointLight)z.map=new Hd(s.x),z.map.depthTexture=new Nd(s.x,$a);else z.map=new Qi(s.x,s.y),z.map.depthTexture=new ir(s.x,s.y,$a);if(z.map.depthTexture.name=tt.name+".shadowMap",z.map.depthTexture.format=Cl,this.type===mu)z.map.depthTexture.compareFunction=Z?bv:Sv,z.map.depthTexture.minFilter=Zi,z.map.depthTexture.magFilter=Zi;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ja,z.map.depthTexture.magFilter=Ja}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(tt.isPointLight!==!0)z.updateMatrices(tt,M);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let vt=0;vt<q;vt++){let Y=z.getCamera(vt);if(tt.isPointLight){let{camera:ot,matrix:Rt}=z,Ft=tt.distance||ot.far;if(Ft!==ot.far)ot.far=Ft,ot.updateProjectionMatrix();Lu.setFromMatrixPosition(tt.matrixWorld),ot.position.copy(Lu),ey.copy(ot.position),ey.add(HL[vt]),ot.up.copy(GL[vt]),ot.lookAt(ey),ot.updateMatrixWorld(),Rt.makeTranslation(-Lu.x,-Lu.y,-Lu.z),KE.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),z._frustum.setFromProjectionMatrix(KE,ot.coordinateSystem,ot.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,vt),t.clear();else{if(vt===0)t.setRenderTarget(z.map),t.clear();let ot=z.getViewport(vt);r.set(a.x*ot.x,a.y*ot.y,a.x*ot.z,a.y*ot.w),H.viewport(r)}i=z.getFrustum(vt),x(v,M,Y,tt,et,this.type)}if(z.isPointLightShadow!==!0&&this.type===El)m(z,M);z.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(C,O,R)};function m(A,v){let M=e.update(S);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Qi(s.x,s.y,{format:Xr,type:Ns});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,M,u,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,M,p,S,null)}function _(A,v,M,C){let O=null,R=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)O=R;else if(O=M.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let H=O.uuid,j=v.uuid,D=c[H];if(D===void 0)D={},c[H]=D;let Q=D[j];if(Q===void 0)Q=O.clone(),D[j]=Q,v.addEventListener("dispose",T);O=Q}if(O.visible=v.visible,O.wireframe=v.wireframe,C===El)O.side=v.shadowSide!==null?v.shadowSide:v.side;else O.side=v.shadowSide!==null?v.shadowSide:d[v.side];if(O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?0.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,M.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let H=t.properties.get(O);H.light=M}return O}function x(A,v,M,C,O,R){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&R===El)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let D=e.update(A),Q=A.material;if(Array.isArray(Q)){let tt=D.groups;for(let z=0,ct=tt.length;z<ct;z++){let Z=tt[z],q=Q[Z.materialIndex];if(q&&q.visible){let et=_(A,q,C,R);A.onBeforeShadow(t,A,v,M,D,et,Z),t.renderBufferDirect(M,null,D,et,A,Z),A.onAfterShadow(t,A,v,M,D,et,Z)}}}else if(Q.visible){let tt=_(A,Q,C,R);A.onBeforeShadow(t,A,v,M,D,tt,null),t.renderBufferDirect(M,null,D,tt,A,null),A.onAfterShadow(t,A,v,M,D,tt,null)}}}let j=A.children;for(let D=0,Q=j.length;D<Q;D++)x(j[D],v,M,C,O,R)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let C=c[M],O=A.target.uuid;if(O in C)C[O].dispose(),delete C[O]}}}function VL(t,e){function n(){let N=!1,J=new je,X=null,at=new je(0,0,0,0);return{setMask:function(rt){if(X!==rt&&!N)t.colorMask(rt,rt,rt,rt),X=rt},setLocked:function(rt){N=rt},setClear:function(rt,gt,It,Lt,yt){if(yt===!0)rt*=Lt,gt*=Lt,It*=Lt;if(J.set(rt,gt,It,Lt),at.equals(J)===!1)t.clearColor(rt,gt,It,Lt),at.copy(J)},reset:function(){N=!1,X=null,at.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,X=null,at=null,rt=null;return{setReversed:function(gt){if(J!==gt){let It=e.get("EXT_clip_control");if(gt)It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT);else It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);J=gt;let Lt=rt;rt=null,this.setClear(Lt)}},getReversed:function(){return J},setTest:function(gt){if(gt)bt(t.DEPTH_TEST);else ye(t.DEPTH_TEST)},setMask:function(gt){if(X!==gt&&!N)t.depthMask(gt),X=gt},setFunc:function(gt){if(J)gt=xE[gt];if(at!==gt){switch(gt){case W1:t.depthFunc(t.NEVER);break;case X1:t.depthFunc(t.ALWAYS);break;case q1:t.depthFunc(t.LESS);break;case C0:t.depthFunc(t.LEQUAL);break;case Y1:t.depthFunc(t.EQUAL);break;case Z1:t.depthFunc(t.GEQUAL);break;case Q1:t.depthFunc(t.GREATER);break;case K1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}at=gt}},setLocked:function(gt){N=gt},setClear:function(gt){if(rt!==gt){if(rt=gt,J)gt=1-gt;t.clearDepth(gt)}},reset:function(){N=!1,X=null,at=null,rt=null,J=!1}}}function s(){let N=!1,J=null,X=null,at=null,rt=null,gt=null,It=null,Lt=null,yt=null;return{setTest:function(Pt){if(!N)if(Pt)bt(t.STENCIL_TEST);else ye(t.STENCIL_TEST)},setMask:function(Pt){if(J!==Pt&&!N)t.stencilMask(Pt),J=Pt},setFunc:function(Pt,Et,ht){if(X!==Pt||at!==Et||rt!==ht)t.stencilFunc(Pt,Et,ht),X=Pt,at=Et,rt=ht},setOp:function(Pt,Et,ht){if(gt!==Pt||It!==Et||Lt!==ht)t.stencilOp(Pt,Et,ht),gt=Pt,It=Et,Lt=ht},setLocked:function(Pt){N=Pt},setClear:function(Pt){if(yt!==Pt)t.clearStencil(Pt),yt=Pt},reset:function(){N=!1,J=null,X=null,at=null,rt=null,gt=null,It=null,Lt=null,yt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,y=[],S=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new Kt(0,0,0),C=0,O=!1,R=null,H=null,j=null,D=null,Q=null,tt=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ct=0,Z=t.getParameter(t.VERSION);if(Z.indexOf("WebGL")!==-1)ct=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=ct>=1;else if(Z.indexOf("OpenGL ES")!==-1)ct=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=ct>=2;let q=null,et={},vt=t.getParameter(t.SCISSOR_BOX),Y=t.getParameter(t.VIEWPORT),ot=new je().fromArray(vt),Rt=new je().fromArray(Y);function Ft(N,J,X,at){let rt=new Uint8Array(4),gt=t.createTexture();t.bindTexture(N,gt),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let It=0;It<X;It++)if(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,at,0,t.RGBA,t.UNSIGNED_BYTE,rt);else t.texImage2D(J+It,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,rt);return gt}let Dt={};Dt[t.TEXTURE_2D]=Ft(t.TEXTURE_2D,t.TEXTURE_2D,1),Dt[t.TEXTURE_CUBE_MAP]=Ft(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[t.TEXTURE_2D_ARRAY]=Ft(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Dt[t.TEXTURE_3D]=Ft(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),bt(t.DEPTH_TEST),r.setFunc(C0),bn(!1),Ge(w0),bt(t.CULL_FACE),Ke(Vr);function bt(N){if(f[N]!==!0)t.enable(N),f[N]=!0}function ye(N){if(f[N]!==!1)t.disable(N),f[N]=!1}function $t(N,J){if(u[N]!==J){if(t.bindFramebuffer(N,J),u[N]=J,N===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=J;if(N===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=J;return!0}return!1}function Xt(N,J){let X=y,at=!1;if(N){if(X=p.get(J),X===void 0)X=[],p.set(J,X);let rt=N.textures;if(X.length!==rt.length||X[0]!==t.COLOR_ATTACHMENT0){for(let gt=0,It=rt.length;gt<It;gt++)X[gt]=t.COLOR_ATTACHMENT0+gt;X.length=rt.length,at=!0}}else if(X[0]!==t.BACK)X[0]=t.BACK,at=!0;if(at)t.drawBuffers(X)}function De(N){if(S!==N)return t.useProgram(N),S=N,!0;return!1}let Zt={[Al]:t.FUNC_ADD,[T1]:t.FUNC_SUBTRACT,[w1]:t.FUNC_REVERSE_SUBTRACT};Zt[A1]=t.MIN,Zt[R1]=t.MAX;let Xe={[C1]:t.ZERO,[N1]:t.ONE,[D1]:t.SRC_COLOR,[U1]:t.SRC_ALPHA,[z1]:t.SRC_ALPHA_SATURATE,[F1]:t.DST_COLOR,[I1]:t.DST_ALPHA,[L1]:t.ONE_MINUS_SRC_COLOR,[O1]:t.ONE_MINUS_SRC_ALPHA,[B1]:t.ONE_MINUS_DST_COLOR,[P1]:t.ONE_MINUS_DST_ALPHA,[H1]:t.CONSTANT_COLOR,[G1]:t.ONE_MINUS_CONSTANT_COLOR,[k1]:t.CONSTANT_ALPHA,[V1]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(N,J,X,at,rt,gt,It,Lt,yt,Pt){if(N===Vr){if(g===!0)ye(t.BLEND),g=!1;return}if(g===!1)bt(t.BLEND),g=!0;if(N!==E1){if(N!==h||Pt!==O){if(m!==Al||T!==Al)t.blendEquation(t.FUNC_ADD),m=Al,T=Al;if(Pt)switch(N){case gu:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wl:t.blendFunc(t.ONE,t.ONE);break;case A0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case R0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case gu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case A0:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case R0:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}_=null,x=null,A=null,v=null,M.set(0,0,0),C=0,h=N,O=Pt}return}if(rt=rt||J,gt=gt||X,It=It||at,J!==m||rt!==T)t.blendEquationSeparate(Zt[J],Zt[rt]),m=J,T=rt;if(X!==_||at!==x||gt!==A||It!==v)t.blendFuncSeparate(Xe[X],Xe[at],Xe[gt],Xe[It]),_=X,x=at,A=gt,v=It;if(Lt.equals(M)===!1||yt!==C)t.blendColor(Lt.r,Lt.g,Lt.b,yt),M.copy(Lt),C=yt;h=N,O=!1}function On(N,J){N.side===Rs?ye(t.CULL_FACE):bt(t.CULL_FACE);let X=N.side===Kn;if(J)X=!X;bn(X),N.blending===gu&&N.transparent===!1?Ke(Vr):Ke(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let at=N.stencilWrite;if(o.setTest(at),at)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Vn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?bt(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function bn(N){if(R!==N){if(N)t.frontFace(t.CW);else t.frontFace(t.CCW);R=N}}function Ge(N){if(N!==S1){if(bt(t.CULL_FACE),N!==H)if(N===w0)t.cullFace(t.BACK);else if(N===b1)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ye(t.CULL_FACE);H=N}function Mn(N){if(N!==j){if(z)t.lineWidth(N);j=N}}function Vn(N,J,X){if(N){if(bt(t.POLYGON_OFFSET_FILL),D!==J||Q!==X){if(D=J,Q=X,r.getReversed())J=-J,X=-X;t.polygonOffset(J,X)}}else ye(t.POLYGON_OFFSET_FILL)}function En(N){if(N)bt(t.SCISSOR_TEST);else ye(t.SCISSOR_TEST)}function ai(N){if(N===void 0)N=t.TEXTURE0+tt-1;if(q!==N)t.activeTexture(N),q=N}function U(N,J,X){if(X===void 0)if(q===null)X=t.TEXTURE0+tt-1;else X=q;let at=et[X];if(at===void 0)at={type:void 0,texture:void 0},et[X]=at;if(at.type!==N||at.texture!==J){if(q!==X)t.activeTexture(X),q=X;t.bindTexture(N,J||Dt[N]),at.type=N,at.texture=J}}function Wn(){let N=et[q];if(N!==void 0&&N.type!==void 0)t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function ge(){try{t.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Je(){try{t.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function pt(){try{t.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Se(){try{t.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Bt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Wt(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function $e(){try{t.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function w(){try{t.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function b(){try{t.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function B(){try{t.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function st(N){if(d[N]!==void 0)return d[N];else return t.getParameter(N)}function nt(N,J){if(d[N]!==J)t.pixelStorei(N,J),d[N]=J}function ut(N){if(ot.equals(N)===!1)t.scissor(N.x,N.y,N.z,N.w),ot.copy(N)}function mt(N){if(Rt.equals(N)===!1)t.viewport(N.x,N.y,N.z,N.w),Rt.copy(N)}function W(N,J){let X=c.get(J);if(X===void 0)X=new WeakMap,c.set(J,X);let at=X.get(N);if(at===void 0)at=t.getUniformBlockIndex(J,N.name),t.uniformBlockBinding(J,at,at),X.set(N,at)}function K(N,J,X){let rt=c.get(J).get(N);if(l[rt]!==X)t.bindBufferBase(t.UNIFORM_BUFFER,rt,X),l[rt]=X}function ft(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},q=null,et={},u={},l={},p=new WeakMap,y=[],S=null,g=!1,h=null,m=null,_=null,x=null,T=null,A=null,v=null,M=new Kt(0,0,0),C=0,O=!1,R=null,H=null,j=null,D=null,Q=null,ot.set(0,0,t.canvas.width,t.canvas.height),Rt.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:bt,disable:ye,bindFramebuffer:$t,drawBuffers:Xt,useProgram:De,setBlending:Ke,setMaterial:On,setFlipSided:bn,setCullFace:Ge,setLineWidth:Mn,setPolygonOffset:Vn,setScissorTest:En,activeTexture:ai,bindTexture:U,unbindTexture:Wn,compressedTexImage2D:ge,compressedTexImage3D:Je,texImage2D:b,texImage3D:B,pixelStorei:nt,getParameter:st,updateUBOMapping:W,uniformBlockBinding:K,texStorage2D:$e,texStorage3D:w,texSubImage2D:pt,texSubImage3D:Se,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:ut,viewport:mt,reset:ft}}function WL(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,d=new Set,u,p=new WeakMap,y=new Set,S=new FinalizationRegistry((w)=>y.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function h(w,b){return g?new OffscreenCanvas(w,b):fu("canvas")}function m(w,b,B){let st=1,nt=$e(w);if(nt.width>B||nt.height>B)st=B/Math.max(nt.width,nt.height);if(st<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ut=Math.floor(st*nt.width),mt=Math.floor(st*nt.height);if(u===void 0)u=h(ut,mt);let W=b?h(ut,mt):u;return W.width=ut,W.height=mt,W.getContext("2d").drawImage(w,0,0,ut,mt),zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ut+"x"+mt+")."),W}else{if("data"in w)zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+").");return w}return w}function _(w){return w.generateMipmaps}function x(w){t.generateMipmap(w)}function T(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(w,b,B,st,nt,ut=!1){if(w!==null){if(t[w]!==void 0)return t[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let mt;if(st){if(mt=e.get("EXT_texture_norm16"),!mt)zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W=b;if(b===t.RED){if(B===t.FLOAT)W=t.R32F;if(B===t.HALF_FLOAT)W=t.R16F;if(B===t.UNSIGNED_BYTE)W=t.R8;if(B===t.UNSIGNED_SHORT&&mt)W=mt.R16_EXT;if(B===t.SHORT&&mt)W=mt.R16_SNORM_EXT}if(b===t.RED_INTEGER){if(B===t.UNSIGNED_BYTE)W=t.R8UI;if(B===t.UNSIGNED_SHORT)W=t.R16UI;if(B===t.UNSIGNED_INT)W=t.R32UI;if(B===t.BYTE)W=t.R8I;if(B===t.SHORT)W=t.R16I;if(B===t.INT)W=t.R32I}if(b===t.RG){if(B===t.FLOAT)W=t.RG32F;if(B===t.HALF_FLOAT)W=t.RG16F;if(B===t.UNSIGNED_BYTE)W=t.RG8;if(B===t.UNSIGNED_SHORT&&mt)W=mt.RG16_EXT;if(B===t.SHORT&&mt)W=mt.RG16_SNORM_EXT}if(b===t.RG_INTEGER){if(B===t.UNSIGNED_BYTE)W=t.RG8UI;if(B===t.UNSIGNED_SHORT)W=t.RG16UI;if(B===t.UNSIGNED_INT)W=t.RG32UI;if(B===t.BYTE)W=t.RG8I;if(B===t.SHORT)W=t.RG16I;if(B===t.INT)W=t.RG32I}if(b===t.RGB_INTEGER){if(B===t.UNSIGNED_BYTE)W=t.RGB8UI;if(B===t.UNSIGNED_SHORT)W=t.RGB16UI;if(B===t.UNSIGNED_INT)W=t.RGB32UI;if(B===t.BYTE)W=t.RGB8I;if(B===t.SHORT)W=t.RGB16I;if(B===t.INT)W=t.RGB32I}if(b===t.RGBA_INTEGER){if(B===t.UNSIGNED_BYTE)W=t.RGBA8UI;if(B===t.UNSIGNED_SHORT)W=t.RGBA16UI;if(B===t.UNSIGNED_INT)W=t.RGBA32UI;if(B===t.BYTE)W=t.RGBA8I;if(B===t.SHORT)W=t.RGBA16I;if(B===t.INT)W=t.RGBA32I}if(b===t.RGB){if(B===t.UNSIGNED_SHORT&&mt)W=mt.RGB16_EXT;if(B===t.SHORT&&mt)W=mt.RGB16_SNORM_EXT;if(B===t.UNSIGNED_INT_5_9_9_9_REV)W=t.RGB9_E5;if(B===t.UNSIGNED_INT_10F_11F_11F_REV)W=t.R11F_G11F_B10F}if(b===t.RGBA){let K=ut?xv:fe.getTransfer(nt);if(B===t.FLOAT)W=t.RGBA32F;if(B===t.HALF_FLOAT)W=t.RGBA16F;if(B===t.UNSIGNED_BYTE)W=K===Fe?t.SRGB8_ALPHA8:t.RGBA8;if(B===t.UNSIGNED_SHORT&&mt)W=mt.RGBA16_EXT;if(B===t.SHORT&&mt)W=mt.RGBA16_SNORM_EXT;if(B===t.UNSIGNED_SHORT_4_4_4_4)W=t.RGBA4;if(B===t.UNSIGNED_SHORT_5_5_5_1)W=t.RGB5_A1}if(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)e.get("EXT_color_buffer_float");return W}function v(w,b){let B;if(w){if(b===null||b===$a||b===Wr)B=t.DEPTH24_STENCIL8;else if(b===ua)B=t.DEPTH32F_STENCIL8;else if(b===xu)B=t.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===$a||b===Wr)B=t.DEPTH_COMPONENT24;else if(b===ua)B=t.DEPTH_COMPONENT32F;else if(b===xu)B=t.DEPTH_COMPONENT16;return B}function M(w,b){if(_(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ja&&w.minFilter!==Zi)return Math.log2(Math.max(b.width,b.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return b.mipmaps.length;else return 1}function C(w){let b=new WeakRef(w);i.get(w).__ref=b,y.add(b),S.register(w,b,b)}function O(w){let b=i.get(w).__ref;if(b===void 0)return;y.delete(b),S.unregister(b)}function R(w){j(w.target)}function H(w){D(w.target)}function j(w){if(w.removeEventListener("dispose",R),O(w),tt(w),w.isVideoTexture)f.delete(w);if(w.isHTMLTexture)d.delete(w)}function D(w){w.removeEventListener("dispose",H),O(w),ct(w)}function Q(){for(let w of y){let b=w.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)D(b);else j(b)}y.clear(),d.clear()}function tt(w){let b=i.get(w);if(b.__webglInit===void 0)return;let B=w.source,st=p.get(B);if(st){let nt=st[b.__cacheKey];if(nt.usedTimes--,nt.usedTimes===0)z(w);if(Object.keys(st).length===0)p.delete(B)}i.remove(w)}function z(w){let b=i.get(w);t.deleteTexture(b.__webglTexture);let B=w.source,st=p.get(B);delete st[b.__cacheKey],r.memory.textures--}function ct(w){let b=i.get(w);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w)j(B);if(w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let ut=0;ut<b.__webglFramebuffer[nt].length;ut++)t.deleteFramebuffer(b.__webglFramebuffer[nt][ut]);else t.deleteFramebuffer(b.__webglFramebuffer[nt]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)t.deleteFramebuffer(b.__webglFramebuffer[nt]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)if(b.__webglColorRenderbuffer[nt])t.deleteRenderbuffer(b.__webglColorRenderbuffer[nt])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=w.textures;for(let nt=0,ut=st.length;nt<ut;nt++){let mt=i.get(st[nt]);if(mt.__webglTexture)t.deleteTexture(mt.__webglTexture),r.memory.textures--;i.remove(st[nt])}i.remove(w)}let Z=0;function q(){Z=0}function et(){return Z}function vt(w){Z=w}function Y(){let w=Z;if(w>=s.maxTextures)zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,w}function ot(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function Rt(w,b){let B=i.get(w);if(w.isVideoTexture)Bt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let st=w.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{On(B,w,b);return}}else if(w.isExternalTexture)B.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+b)}function Ft(w,b){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){On(B,w,b);return}else if(w.isExternalTexture)B.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+b)}function Dt(w,b){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){On(B,w,b);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+b)}function bt(w,b){let B=i.get(w);if(w.version>0&&B.__version!==w.version){bn(B,w,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+b)}let ye={[tE]:t.REPEAT,[ud]:t.CLAMP_TO_EDGE,[eE]:t.MIRRORED_REPEAT},$t={[Ja]:t.NEAREST,[nE]:t.NEAREST_MIPMAP_NEAREST,[_u]:t.NEAREST_MIPMAP_LINEAR,[Zi]:t.LINEAR,[hd]:t.LINEAR_MIPMAP_NEAREST,[ja]:t.LINEAR_MIPMAP_LINEAR},Xt={[fE]:t.NEVER,[Mv]:t.ALWAYS,[dE]:t.LESS,[Sv]:t.LEQUAL,[pE]:t.EQUAL,[bv]:t.GEQUAL,[mE]:t.GREATER,[gE]:t.NOTEQUAL};function De(w,b){if(b.type===ua&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Zi||b.magFilter===hd||b.magFilter===_u||b.magFilter===ja||b.minFilter===Zi||b.minFilter===hd||b.minFilter===_u||b.minFilter===ja))zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(w,t.TEXTURE_WRAP_S,ye[b.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,ye[b.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,ye[b.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,$t[b.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,$t[b.minFilter]),b.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,Xt[b.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ja)return;if(b.minFilter!==_u&&b.minFilter!==ja)return;if(b.type===ua&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Zt(w,b){let B=!1;if(w.__webglInit===void 0)w.__webglInit=!0,b.addEventListener("dispose",R),C(b);let st=b.source,nt=p.get(st);if(nt===void 0)nt={},p.set(st,nt);let ut=ot(b);if(ut!==w.__cacheKey){if(nt[ut]===void 0)nt[ut]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,B=!0;nt[ut].usedTimes++;let mt=nt[w.__cacheKey];if(mt!==void 0){if(nt[w.__cacheKey].usedTimes--,mt.usedTimes===0)z(b)}w.__cacheKey=ut,w.__webglTexture=nt[ut].texture}return B}function Xe(w,b,B){return Math.floor(Math.floor(w/B)/b)}function Ke(w,b,B,st){let ut=w.updateRanges;if(ut.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,B,st,b.data);else{ut.sort((N,J)=>N.start-J.start);let mt=0;for(let N=1;N<ut.length;N++){let J=ut[mt],X=ut[N],at=J.start+J.count,rt=Xe(X.start,b.width,4),gt=Xe(J.start,b.width,4);if(X.start<=at+1&&rt===gt&&Xe(X.start+X.count-1,b.width,4)===rt)J.count=Math.max(J.count,X.start+X.count-J.start);else++mt,ut[mt]=X}ut.length=mt+1;let W=n.getParameter(t.UNPACK_ROW_LENGTH),K=n.getParameter(t.UNPACK_SKIP_PIXELS),ft=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let N=0,J=ut.length;N<J;N++){let X=ut[N],at=Math.floor(X.start/4),rt=Math.ceil(X.count/4),gt=at%b.width,It=Math.floor(at/b.width),Lt=rt,yt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(t.UNPACK_SKIP_ROWS,It),n.texSubImage2D(t.TEXTURE_2D,0,gt,It,Lt,1,B,st,b.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,W),n.pixelStorei(t.UNPACK_SKIP_PIXELS,K),n.pixelStorei(t.UNPACK_SKIP_ROWS,ft)}}function On(w,b,B){let st=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)st=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)st=t.TEXTURE_3D;let nt=Zt(w,b),ut=b.source;n.bindTexture(st,w.__webglTexture,t.TEXTURE0+B);let mt=i.get(ut);if(ut.version!==mt.__version||nt===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let yt=fe.getPrimaries(fe.workingColorSpace),Pt=b.colorSpace===qr?null:fe.getPrimaries(b.colorSpace),Et=b.colorSpace===qr||yt===Pt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let K=m(b.image,!1,s.maxTextureSize);K=Wt(b,K);let ft=a.convert(b.format,b.colorSpace),N=a.convert(b.type),J=A(b.internalFormat,ft,N,b.normalized,b.colorSpace,b.isVideoTexture);De(st,b);let X,at=b.mipmaps,rt=b.isVideoTexture!==!0,gt=mt.__version===void 0||nt===!0,It=ut.dataReady,Lt=M(b,K);if(b.isDepthTexture){if(J=v(b.format===tr,b.type),gt)if(rt)n.texStorage2D(t.TEXTURE_2D,1,J,K.width,K.height);else n.texImage2D(t.TEXTURE_2D,0,J,K.width,K.height,0,ft,N,null)}else if(b.isDataTexture)if(at.length>0){if(rt&&gt)n.texStorage2D(t.TEXTURE_2D,Lt,J,at[0].width,at[0].height);for(let yt=0,Pt=at.length;yt<Pt;yt++)if(X=at[yt],rt){if(It)n.texSubImage2D(t.TEXTURE_2D,yt,0,0,X.width,X.height,ft,N,X.data)}else n.texImage2D(t.TEXTURE_2D,yt,J,X.width,X.height,0,ft,N,X.data);b.generateMipmaps=!1}else if(rt){if(gt)n.texStorage2D(t.TEXTURE_2D,Lt,J,K.width,K.height);if(It)Ke(b,K,ft,N)}else n.texImage2D(t.TEXTURE_2D,0,J,K.width,K.height,0,ft,N,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(rt&&gt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,J,at[0].width,at[0].height,K.depth);for(let yt=0,Pt=at.length;yt<Pt;yt++)if(X=at[yt],b.format!==ha)if(ft!==null)if(rt){if(It)if(b.layerUpdates.size>0){let Et=$v(X.width,X.height,b.format,b.type);for(let ht of b.layerUpdates){let se=X.data.subarray(ht*Et/X.data.BYTES_PER_ELEMENT,(ht+1)*Et/X.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,yt,0,0,ht,X.width,X.height,1,ft,se)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,yt,0,0,0,X.width,X.height,K.depth,ft,X.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,yt,J,X.width,X.height,K.depth,0,X.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(It)n.texSubImage3D(t.TEXTURE_2D_ARRAY,yt,0,0,0,X.width,X.height,K.depth,ft,N,X.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,yt,J,X.width,X.height,K.depth,0,ft,N,X.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(rt&&gt)n.texStorage2D(t.TEXTURE_2D,Lt,J,at[0].width,at[0].height);for(let yt=0,Pt=at.length;yt<Pt;yt++)if(X=at[yt],b.format!==ha)if(ft!==null)if(rt){if(It)n.compressedTexSubImage2D(t.TEXTURE_2D,yt,0,0,X.width,X.height,ft,X.data)}else n.compressedTexImage2D(t.TEXTURE_2D,yt,J,X.width,X.height,0,X.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(It)n.texSubImage2D(t.TEXTURE_2D,yt,0,0,X.width,X.height,ft,N,X.data)}else n.texImage2D(t.TEXTURE_2D,yt,J,X.width,X.height,0,ft,N,X.data)}else if(b.isDataArrayTexture)if(rt){if(gt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,J,K.width,K.height,K.depth);if(It)if(b.layerUpdates.size>0){let yt=$v(K.width,K.height,b.format,b.type);for(let Pt of b.layerUpdates){let Et=K.data.subarray(Pt*yt/K.data.BYTES_PER_ELEMENT,(Pt+1)*yt/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Pt,K.width,K.height,1,ft,N,Et)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,N,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,ft,N,K.data);else if(b.isData3DTexture)if(rt){if(gt)n.texStorage3D(t.TEXTURE_3D,Lt,J,K.width,K.height,K.depth);if(It)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,N,K.data)}else n.texImage3D(t.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,ft,N,K.data);else if(b.isFramebufferTexture){if(gt)if(rt)n.texStorage2D(t.TEXTURE_2D,Lt,J,K.width,K.height);else{let yt=K.width,Pt=K.height;for(let Et=0;Et<Lt;Et++)n.texImage2D(t.TEXTURE_2D,Et,J,yt,Pt,0,ft,N,null),yt>>=1,Pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){let yt=t.canvas;if(!yt.hasAttribute("layoutsubtree"))yt.setAttribute("layoutsubtree","true");if(K.parentNode!==yt){yt.appendChild(K),d.add(b),yt.onpaint=(Pt)=>{let Et=Pt.changedElements;for(let ht of d)if(Et.includes(ht.image))ht.needsUpdate=!0},yt.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,K);else{let{RGBA:Et,RGBA:ht,UNSIGNED_BYTE:se}=t;t.texElementImage2D(t.TEXTURE_2D,0,Et,ht,se,K)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(at.length>0){if(rt&&gt){let yt=$e(at[0]);n.texStorage2D(t.TEXTURE_2D,Lt,J,yt.width,yt.height)}for(let yt=0,Pt=at.length;yt<Pt;yt++)if(X=at[yt],rt){if(It)n.texSubImage2D(t.TEXTURE_2D,yt,0,0,ft,N,X)}else n.texImage2D(t.TEXTURE_2D,yt,J,ft,N,X);b.generateMipmaps=!1}else if(rt){if(gt){let yt=$e(K);n.texStorage2D(t.TEXTURE_2D,Lt,J,yt.width,yt.height)}if(It)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ft,N,K)}else n.texImage2D(t.TEXTURE_2D,0,J,ft,N,K);if(_(b)&&b.mipmapsAutoUpdate===!0)x(st);if(mt.__version=ut.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function bn(w,b,B){if(b.image.length!==6)return;let st=Zt(w,b),nt=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+B);let ut=i.get(nt);if(nt.version!==ut.__version||st===!0){n.activeTexture(t.TEXTURE0+B);let mt=fe.getPrimaries(fe.workingColorSpace),W=b.colorSpace===qr?null:fe.getPrimaries(b.colorSpace),K=b.colorSpace===qr||mt===W?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,J=[];for(let ht=0;ht<6;ht++){if(!ft&&!N)J[ht]=m(b.image[ht],!0,s.maxCubemapSize);else J[ht]=N?b.image[ht].image:b.image[ht];J[ht]=Wt(b,J[ht])}let X=J[0],at=a.convert(b.format,b.colorSpace),rt=a.convert(b.type),gt=A(b.internalFormat,at,rt,b.normalized,b.colorSpace),It=b.isVideoTexture!==!0,Lt=ut.__version===void 0||st===!0,yt=nt.dataReady,Pt=M(b,X);De(t.TEXTURE_CUBE_MAP,b);let Et;if(b.isDepthTexture){if(gt=v(b.format===tr,b.type),Lt)if(It)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,gt,X.width,X.height);else for(let ht=0;ht<6;ht++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,gt,X.width,X.height,0,at,rt,null)}else if(ft){if(It&&Lt)n.texStorage2D(t.TEXTURE_CUBE_MAP,Pt,gt,X.width,X.height);for(let ht=0;ht<6;ht++){Et=J[ht].mipmaps;for(let se=0;se<Et.length;se++){let Be=Et[se];if(b.format!==ha)if(at!==null)if(It){if(yt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se,0,0,Be.width,Be.height,at,Be.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se,gt,Be.width,Be.height,0,Be.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(It){if(yt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se,0,0,Be.width,Be.height,at,rt,Be.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se,gt,Be.width,Be.height,0,at,rt,Be.data)}}}else{if(Et=b.mipmaps,It&&Lt){if(Et.length>0)Pt++;let ht=$e(J[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Pt,gt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(N){if(It){if(yt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,J[ht].width,J[ht].height,at,rt,J[ht].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,gt,J[ht].width,J[ht].height,0,at,rt,J[ht].data);for(let se=0;se<Et.length;se++){let ri=Et[se].image[ht].image;if(It){if(yt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se+1,0,0,ri.width,ri.height,at,rt,ri.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se+1,gt,ri.width,ri.height,0,at,rt,ri.data)}}else{if(It){if(yt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,at,rt,J[ht])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,gt,at,rt,J[ht]);for(let se=0;se<Et.length;se++){let Be=Et[se];if(It){if(yt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se+1,0,0,at,rt,Be.image[ht])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se+1,gt,at,rt,Be.image[ht])}}}if(_(b)&&b.mipmapsAutoUpdate===!0)x(t.TEXTURE_CUBE_MAP);if(ut.__version=nt.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function Ge(w,b,B,st,nt,ut){let mt=a.convert(B.format,B.colorSpace),W=a.convert(B.type),K=A(B.internalFormat,mt,W,B.normalized,B.colorSpace),ft=i.get(b),N=i.get(B);if(N.__renderTarget=b,!ft.__hasExternalTextures){let J=Math.max(1,b.width>>ut),X=Math.max(1,b.height>>ut);if(nt===t.TEXTURE_3D||nt===t.TEXTURE_2D_ARRAY)n.texImage3D(nt,ut,K,J,X,b.depth,0,mt,W,null);else n.texImage2D(nt,ut,K,J,X,0,mt,W,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,w),Se(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,st,nt,N.__webglTexture,0,pt(b));else if(nt===t.TEXTURE_2D||nt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,st,nt,N.__webglTexture,ut);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Mn(w,b,B){if(t.bindRenderbuffer(t.RENDERBUFFER,w),b.depthBuffer){let st=b.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ut=v(b.stencilBuffer,nt),mt=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Se(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(b),ut,b.width,b.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(b),ut,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ut,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,mt,t.RENDERBUFFER,w)}else{let st=b.textures;for(let nt=0;nt<st.length;nt++){let ut=st[nt],mt=a.convert(ut.format,ut.colorSpace),W=a.convert(ut.type),K=A(ut.internalFormat,mt,W,ut.normalized,ut.colorSpace);if(Se(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(b),K,b.width,b.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(b),K,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,K,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Vn(w,b,B){let st=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(b.depthTexture);nt.__renderTarget=b;let ut=st?b.depthTexture.image[0]:b.depthTexture.image;if(!nt.__webglTexture||ut.width!==b.width||ut.height!==b.height)ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0;if(st)bt(b.depthTexture,0);else Rt(b.depthTexture,0);let mt=nt.__webglTexture,W=pt(b),K=st?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,ft=b.depthTexture.format===tr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Cl)if(Se(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ft,K,mt,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,ft,K,mt,0);else if(b.depthTexture.format===tr)if(Se(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ft,K,mt,0,W);else t.framebufferTexture2D(t.FRAMEBUFFER,ft,K,mt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(w){let b=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(st){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=st}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)Vn(b.__webglFramebuffer[st],w,st);else if(w.texture.mipmaps.length>0)Vn(b.__webglFramebuffer[0],w,0);else Vn(b.__webglFramebuffer,w,0);else if(B){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=t.createRenderbuffer(),Mn(b.__webglDepthbuffer[st],w,!1);else{let nt=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[st];t.bindRenderbuffer(t.RENDERBUFFER,ut),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,ut)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),Mn(b.__webglDepthbuffer,w,!1);else{let nt=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ut),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,ut)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ai(w,b,B){let st=i.get(w);if(b!==void 0)Ge(st.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(B!==void 0)En(w)}function U(w){let b=w.texture,B=i.get(w),st=i.get(b);w.addEventListener("dispose",H),C(w);let nt=w.textures,ut=w.isWebGLCubeRenderTarget===!0,mt=nt.length>1;if(!mt){if(st.__webglTexture===void 0)st.__webglTexture=t.createTexture();st.__version=b.version,r.memory.textures++}if(ut){B.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps.length>0){B.__webglFramebuffer[W]=[];for(let K=0;K<b.mipmaps.length;K++)B.__webglFramebuffer[W][K]=t.createFramebuffer()}else B.__webglFramebuffer[W]=t.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)B.__webglFramebuffer[W]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(mt)for(let W=0,K=nt.length;W<K;W++){let ft=i.get(nt[W]);if(ft.__webglTexture===void 0)ft.__webglTexture=t.createTexture(),r.memory.textures++}if(w.samples>0&&Se(w)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let W=0;W<nt.length;W++){let K=nt[W];B.__webglColorRenderbuffer[W]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[W]);let ft=a.convert(K.format,K.colorSpace),N=a.convert(K.type),J=A(K.internalFormat,ft,N,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),X=pt(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,X,J,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.RENDERBUFFER,B.__webglColorRenderbuffer[W])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)B.__webglDepthRenderbuffer=t.createRenderbuffer(),Mn(B.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ut){n.bindTexture(t.TEXTURE_CUBE_MAP,st.__webglTexture),De(t.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Ge(B.__webglFramebuffer[W][K],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,K);else Ge(B.__webglFramebuffer[W],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);if(_(b))x(t.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(mt){for(let W=0,K=nt.length;W<K;W++){let ft=nt[W],N=i.get(ft),J=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)J=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(J,N.__webglTexture),De(J,ft),Ge(B.__webglFramebuffer,w,ft,t.COLOR_ATTACHMENT0+W,J,0),_(ft))x(J)}n.unbindTexture()}else{let W=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)W=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(W,st.__webglTexture),De(W,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Ge(B.__webglFramebuffer[K],w,b,t.COLOR_ATTACHMENT0,W,K);else Ge(B.__webglFramebuffer,w,b,t.COLOR_ATTACHMENT0,W,0);if(_(b))x(W);else if(b.mipmaps.length>0)t.texParameteri(W,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)En(w)}function Wn(w){let b=w.textures;for(let B=0,st=b.length;B<st;B++){let nt=b[B];if(_(nt)&&nt.mipmapsAutoUpdate===!0){let ut=T(w),mt=i.get(nt).__webglTexture;n.bindTexture(ut,mt),x(ut),n.unbindTexture()}}}let ge=[];function Je(w){if(w.samples>0){if(Se(w)===!1){let{textures:b,width:B,height:st}=w,nt=t.COLOR_BUFFER_BIT,ut=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=i.get(w),W=b.length>1;if(W)for(let ft=0;ft<b.length;ft++)n.bindFramebuffer(t.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ft,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ft,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(w.resolveDepthBuffer){if(w.depthBuffer)nt|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)nt|=t.STENCIL_BUFFER_BIT}if(W){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let N=i.get(b[ft]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}if(t.blitFramebuffer(0,0,B,st,0,0,B,st,nt,t.NEAREST),l===!0){if(ge.length=0,ge.push(t.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)ge.push(ut);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ge)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),W)for(let ft=0;ft<b.length;ft++){n.bindFramebuffer(t.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ft,t.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let N=i.get(b[ft]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ft,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function pt(w){return Math.min(s.maxSamples,w.samples)}function Se(w){let b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(w){let b=r.render.frame;if(f.get(w)!==b)f.set(w,b),w.update()}function Wt(w,b){let{colorSpace:B,format:st,type:nt}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return b;if(B!==_v&&B!==qr)if(fe.getTransfer(B)===Fe){if(st!==ha||nt!==cs)zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Vt("WebGLTextures: Unsupported texture color space:",B);return b}function $e(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=Y,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=vt,this.setTexture2D=Rt,this.setTexture2DArray=Ft,this.setTexture3D=Dt,this.setTextureCube=bt,this.rebindTextures=ai,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Wn,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=Se,this.dispose=Q}function XL(t,e){function n(i,s=qr){let a,r=fe.getTransfer(s);if(i===cs)return t.UNSIGNED_BYTE;if(i===F0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===B0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===aE)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===rE)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===iE)return t.BYTE;if(i===sE)return t.SHORT;if(i===xu)return t.UNSIGNED_SHORT;if(i===P0)return t.INT;if(i===$a)return t.UNSIGNED_INT;if(i===ua)return t.FLOAT;if(i===Ns)return t.HALF_FLOAT;if(i===oE)return t.ALPHA;if(i===lE)return t.RGB;if(i===ha)return t.RGBA;if(i===Cl)return t.DEPTH_COMPONENT;if(i===tr)return t.DEPTH_STENCIL;if(i===cE)return t.RED;if(i===z0)return t.RED_INTEGER;if(i===Xr)return t.RG;if(i===H0)return t.RG_INTEGER;if(i===G0)return t.RGBA_INTEGER;if(i===fd||i===dd||i===pd||i===md)if(r===Fe)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===fd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===md)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===fd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dd)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===md)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===k0||i===V0||i===W0||i===X0)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===k0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===V0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===W0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===X0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===q0||i===Y0||i===Z0||i===Q0||i===K0||i===gd||i===J0)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===q0||i===Y0)return r===Fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Z0)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Q0)return a.COMPRESSED_R11_EAC;if(i===K0)return a.COMPRESSED_SIGNED_R11_EAC;if(i===gd)return a.COMPRESSED_RG11_EAC;if(i===J0)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===j0||i===$0||i===tv||i===ev||i===nv||i===iv||i===sv||i===av||i===rv||i===ov||i===lv||i===cv||i===uv||i===hv)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===j0)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$0)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ev)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===iv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===av)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ov)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hv)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fv||i===dv||i===pv)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===fv)return r===Fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pv)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mv||i===gv||i===vd||i===vv)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===mv)return a.COMPRESSED_RED_RGTC1_EXT;if(i===gv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vv)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Wr)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var qL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YL=`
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

}`;class fT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dd(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new hs({vertexShader:qL,fragmentShader:YL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Qr(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dT extends fa{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,c=null,f=null,d=null,u=null,p=null,y=typeof XRWebGLBinding<"u",S=new fT,g={},h=e.getContextAttributes(),m=null,_=null,x=[],T=[],A=new Jt,v=null,M=null,C=new ii;C.viewport=new je;let O=new ii;O.viewport=new je;let R=[C,O],H=new Kv,j=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=x[Y];if(ot===void 0)ot=new bu,x[Y]=ot;return ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=x[Y];if(ot===void 0)ot=new bu,x[Y]=ot;return ot.getGripSpace()},this.getHand=function(Y){let ot=x[Y];if(ot===void 0)ot=new bu,x[Y]=ot;return ot.getHandSpace()};function Q(Y){let ot=T.indexOf(Y.inputSource);if(ot===-1)return;let Rt=x[ot];if(Rt!==void 0)Rt.update(Y.inputSource,Y.frame,l||a),Rt.dispatchEvent({type:Y.type,data:Y.inputSource})}function tt(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",tt),i.removeEventListener("inputsourceschange",z);for(let Y=0;Y<x.length;Y++){let ot=T[Y];if(ot===null)continue;T[Y]=null,x[Y].disconnect(ot)}j=null,D=null,S.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(m),u=null,d=null,f=null,i=null,_=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),M!==null){let Y=M.camera;Y.fov=M.fov,Y.zoom=M.zoom,Y.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){if(s=Y,n.isPresenting===!0)zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){if(r=Y,n.isPresenting===!0)zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(f===null&&y)f=new XRWebGLBinding(i,e);return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",tt),i.addEventListener("inputsourceschange",z),h.xrCompatible!==!0)await e.makeXRCompatible();if(v=t.getPixelRatio(),t.getSize(A),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Rt={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Qi(u.framebufferWidth,u.framebufferHeight,{format:ha,type:cs,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt=null,Ft=null,Dt=null;if(h.depth)Dt=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=h.stencil?tr:Cl,Ft=h.stencil?Wr:$a;let bt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(bt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Qi(d.textureWidth,d.textureHeight,{format:ha,type:cs,depthTexture:new ir(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),vt.setContext(i),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(Y){for(let ot=0;ot<Y.removed.length;ot++){let Rt=Y.removed[ot],Ft=T.indexOf(Rt);if(Ft>=0)T[Ft]=null,x[Ft].disconnect(Rt)}for(let ot=0;ot<Y.added.length;ot++){let Rt=Y.added[ot],Ft=T.indexOf(Rt);if(Ft===-1){for(let bt=0;bt<x.length;bt++)if(bt>=T.length){T.push(Rt),Ft=bt;break}else if(T[bt]===null){T[bt]=Rt,Ft=bt;break}if(Ft===-1)break}let Dt=x[Ft];if(Dt)Dt.connect(Rt)}}function ct(Y,ot){if(ot===null)Y.matrixWorld.copy(Y.matrix);else Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix);Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let{near:ot,far:Rt}=Y;if(S.texture!==null){if(S.depthNear>0)ot=S.depthNear;if(S.depthFar>0)Rt=S.depthFar}if(H.near=O.near=C.near=ot,H.far=O.far=C.far=Rt,j!==H.near||D!==H.far)i.updateRenderState({depthNear:H.near,depthFar:H.far}),j=H.near,D=H.far;H.layers.mask=Y.layers.mask|6,C.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let Ft=Y.parent,Dt=H.cameras;ct(H,Ft);for(let bt=0;bt<Dt.length;bt++)ct(Dt[bt],Ft);if(H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&Y.isPerspectiveCamera)M={camera:Y,fov:Y.fov,zoom:Y.zoom};Z(Y,H,Ft)};function Z(Y,ot,Rt){if(Rt===null)Y.matrix.copy(ot.matrixWorld);else Y.matrix.copy(Rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld);if(Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera)Y.fov=Ml*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1}this.getCamera=function(){return H},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(Y){if(o=Y,d!==null)d.fixedFoveation=Y;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Y},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(H)},this.getCameraTexture=function(Y){return g[Y]};let q=null;function et(Y,ot){if(c=ot.getViewerPose(l||a),p=ot,c!==null){let Rt=c.views;if(u!==null)t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_);let Ft=!1;if(Rt.length!==H.cameras.length)H.cameras.length=0,Ft=!0;for(let $t=0;$t<Rt.length;$t++){let Xt=Rt[$t],De=null;if(u!==null)De=u.getViewport(Xt);else{let Xe=f.getViewSubImage(d,Xt);if(De=Xe.viewport,$t===0)t.setRenderTargetTextures(_,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(_)}let Zt=R[$t];if(Zt===void 0)Zt=new ii,Zt.layers.enable($t),Zt.viewport=new je,R[$t]=Zt;if(Zt.matrix.fromArray(Xt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Xt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(De.x,De.y,De.width,De.height),$t===0)H.matrix.copy(Zt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);if(Ft===!0)H.cameras.push(Zt)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let $t=f.getDepthInformation(Rt[0]);if($t&&$t.isValid&&$t.texture)S.init($t,i.renderState)}if(Dt&&Dt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let $t=0;$t<Rt.length;$t++){let Xt=Rt[$t].camera;if(Xt){let De=g[Xt];if(!De)De=new Dd,g[Xt]=De;let Zt=f.getCameraImage(Xt);De.sourceTexture=Zt}}}}for(let Rt=0;Rt<x.length;Rt++){let Ft=T[Rt],Dt=x[Rt];if(Ft!==null&&Dt!==void 0)Dt.update(Ft,ot,l||a)}if(q)q(Y,ot);if(ot.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ot});p=null}let vt=new JE;vt.setAnimationLoop(et),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}}var ZL=new Te,pT=new Yt;pT.set(-1,0,0,0,1,0,0,0,1);function QL(t,e){function n(g,h){if(g.matrixAutoUpdate===!0)g.updateMatrix();h.value.copy(g.matrix)}function i(g,h){if(h.color.getRGB(g.fogColor.value,Pv(t)),h.isFog)g.fogNear.value=h.near,g.fogFar.value=h.far;else if(h.isFogExp2)g.fogDensity.value=h.density}function s(g,h,m,_,x){if(h.isNodeMaterial)h.uniformsNeedUpdate=!1;else if(h.isMeshBasicMaterial)a(g,h);else if(h.isMeshLambertMaterial){if(a(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshToonMaterial)a(g,h),d(g,h);else if(h.isMeshPhongMaterial){if(a(g,h),f(g,h),h.envMap)g.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshStandardMaterial){if(a(g,h),u(g,h),h.isMeshPhysicalMaterial)p(g,h,x)}else if(h.isMeshMatcapMaterial)a(g,h),y(g,h);else if(h.isMeshDepthMaterial)a(g,h);else if(h.isMeshDistanceMaterial)a(g,h),S(g,h);else if(h.isMeshNormalMaterial)a(g,h);else if(h.isLineBasicMaterial){if(r(g,h),h.isLineDashedMaterial)o(g,h)}else if(h.isPointsMaterial)l(g,h,m,_);else if(h.isSpriteMaterial)c(g,h);else if(h.isShadowMaterial)g.color.value.copy(h.color),g.opacity.value=h.opacity;else if(h.isShaderMaterial)h.uniformsNeedUpdate=!1}function a(g,h){if(g.opacity.value=h.opacity,h.color)g.diffuse.value.copy(h.color);if(h.emissive)g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity);if(h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.bumpMap){if(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Kn)g.bumpScale.value*=-1}if(h.normalMap){if(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Kn)g.normalScale.value.negate()}if(h.displacementMap)g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias;if(h.emissiveMap)g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform);if(h.specularMap)g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest;let m=e.get(h),{envMap:_,envMapRotation:x}=m;if(_){if(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(ZL.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(pT);g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio}if(h.lightMap)g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform);if(h.aoMap)g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform)}function r(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map)g.map.value=h.map,n(h.map,g.mapTransform)}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,_){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=_*0.5,h.map)g.map.value=h.map,n(h.map,g.uvTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function c(g,h){if(g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map)g.map.value=h.map,n(h.map,g.mapTransform);if(h.alphaMap)g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform);if(h.alphaTest>0)g.alphaTest.value=h.alphaTest}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,0.0001)}function d(g,h){if(h.gradientMap)g.gradientMap.value=h.gradientMap}function u(g,h){if(g.metalness.value=h.metalness,h.metalnessMap)g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=h.roughness,h.roughnessMap)g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform);if(h.envMap)g.envMapIntensity.value=h.envMapIntensity}function p(g,h,m){if(g.ior.value=h.ior,h.diffuseRoughness>0){if(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap)g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(h.sheen>0){if(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap)g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform);if(h.sheenRoughnessMap)g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(h.clearcoat>0){if(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap)g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform);if(h.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(h.clearcoatNormalMap){if(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kn)g.clearcoatNormalScale.value.negate()}}if(h.dispersion>0)g.dispersion.value=h.dispersion;if(h.retroreflectivity>0)g.retroreflectivity.value=h.retroreflectivity;if(h.iridescence>0){if(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap)g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform);if(h.iridescenceThicknessMap)g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(h.transmission>0){if(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap)g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=h.thickness,h.thicknessMap)g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)}if(h.anisotropy>0){if(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap)g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap)g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform);if(h.specularIntensityMap)g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform)}function y(g,h){if(h.matcap)g.matcap.value=h.matcap}function S(g,h){let m=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function KL(t,e,n,i){let s={},a={};function r(m,_){let x=_.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,_){let x=s[m.id];if(x===void 0)y(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g);let T=_.program;i.updateUBOMapping(m,T);let A=e.render.frame;if(a[m.id]!==A)c(m),a[m.id]=A}function l(m){let _=t.createBuffer(),{__size:x,usage:T}=m;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,x,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],{uniforms:x,__cache:T}=m;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,v=x.length;A<v;A++){let M=x[A];if(Array.isArray(M))for(let C=0,O=M.length;C<O;C++)f(M[C],A,C,T);else f(M,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,_,x,T){if(u(m,_,x,T)===!0){let{__offset:A,value:v}=m;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){let O=v[C],R=S(O,!0);d(O,m.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function d(m,_,x){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(m.isMatrix3)_[x]=m.elements[0],_[x+1]=m.elements[1],_[x+2]=m.elements[2],_[x+3]=0,_[x+4]=m.elements[3],_[x+5]=m.elements[4],_[x+6]=m.elements[5],_[x+7]=0,_[x+8]=m.elements[6],_[x+9]=m.elements[7],_[x+10]=m.elements[8],_[x+11]=0;else if(ArrayBuffer.isView(m))_.set(m.subarray(0,_.length-x),x);else m.toArray(_,x)}function u(m,_,x,T){let A=m.value,v=_+"_"+x;if(Array.isArray(A)){if(T[v]===void 0)T[v]=[];let M=T[v],C=!1;for(let O=0;O<A.length;O++)if(p(A[O],M,O)===!0)C=!0;return C}return p(A,T,v)}function p(m,_,x){if(_[x]===void 0){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(ArrayBuffer.isView(m))_[x]=m.slice();else _[x]=m.clone();return!0}else{let T=_[x];if(typeof m==="number"||typeof m==="boolean"){if(T!==m)return _[x]=m,!0}else if(ArrayBuffer.isView(m))return!0;else if(T.equals(m)===!1)return T.copy(m),!0}return!1}function y(m){let _=m.uniforms,x=0,T=16;for(let v=0,M=_.length;v<M;v++){let C=Array.isArray(_[v])?_[v]:[_[v]];for(let O=0,R=C.length;O<R;O++){let H=C[O],j=Array.isArray(H.value)?H.value:[H.value],D=Array.isArray(_[v])||Array.isArray(H.value),Q=x;for(let z=0,ct=j.length;z<ct;z++){let Z=j[z],q=S(Z,D),et=x%T,vt=et%q.boundary,Y=et+vt;if(x+=vt,Y!==0&&T-Y<q.storage)x+=T-Y;if(z===0)Q=x;x+=q.storage}let tt=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new tt((x-Q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Q}}let A=x%T;if(A>0)x+=T-A;return m.__size=x,m.__cache={},this}function S(m,_){let x={boundary:0,storage:0};if(typeof m==="number"||typeof m==="boolean")x.boundary=4,x.storage=4;else if(m.isVector2)x.boundary=8,x.storage=8;else if(m.isVector3||m.isColor)x.boundary=16,x.storage=12;else if(m.isVector4)x.boundary=16,x.storage=16;else if(m.isMatrix3)x.boundary=16,x.storage=48;else if(m.isMatrix4)x.boundary=16,x.storage=64;else if(m.isTexture)zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(m))x.boundary=16,x.storage=m.byteLength;else zt("WebGLRenderer: Unsupported uniform value type.",m);if(_===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function g(m){let _=m.target;_.removeEventListener("dispose",g),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function h(){for(let m in s)t.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var JL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ls=null;function jL(){if(Ls===null)Ls=new Ed(JL,16,16,Xr,Ns),Ls.name="DFG_LUT",Ls.minFilter=Zi,Ls.magFilter=Zi,Ls.wrapS=ud,Ls.wrapT=ud,Ls.generateMipmaps=!1,Ls.needsUpdate=!0;return Ls}class iy{constructor(t={}){let{canvas:e=vE(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=cs}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=u,S=new Set([G0,H0,z0]),g=new Set([cs,$a,xu,Wr,F0,B0]),h=new Uint32Array(4),m=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},x=null,T=null,A=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,R=null,H=null,j=null,D=null;this._outputColorSpace=hE;let Q=0,tt=0,z=null,ct=-1,Z=null,q=new je,et=new je,vt=null,Y=new Kt(0),ot=0,{width:Rt,height:Ft}=e,Dt=1,bt=null,ye=null,$t=new je(0,0,Rt,Ft),Xt=new je(0,0,Rt,Ft),De=!1,Zt=new kr,Xe=new wd,Ke=!1,On=!1,bn=new Te,Ge=new F,Mn=new je,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function ai(){return z===null?Dt:1}let U=n;function Wn(E,L){return e.getContext(E,L)}let ge,Je,pt,Se,Bt,Wt,$e,w,b,B,st,nt,ut,mt,W,K,ft,N,J,X,at,rt,gt;try{let E={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${x1}`);if(e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){if(U=Wn("webgl2",E),U===null)if(Wn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(E){throw e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Vt("WebGLRenderer: "+E.message),E}function It(){if(ge=new cD(U),ge.init(),at=new XL(U,ge),Je=new jN(U,ge,t,at),pt=new VL(U,ge),Je.reversedDepthBuffer&&d)pt.buffers.depth.setReversed(!0);H=U.createFramebuffer(),j=U.createFramebuffer(),D=U.createFramebuffer(),Se=new fD(U),Bt=new CL,Wt=new WL(U,ge,pt,Bt,Je,at,Se),$e=new lD(C),w=new p2(U),rt=new KN(U,w),b=new uD(U,w,Se,rt),B=new pD(U,b,w,rt,Se),N=new dD(U,Je,Wt),W=new $N(Bt),st=new RL(C,$e,ge,Je,rt,W),nt=new QL(C,Bt),ut=new DL,mt=new FL(ge),ft=new QN(C,$e,pt,B,p,o),K=new kL(C,B,Je),gt=new KL(U,Se,Je,pt),J=new JN(U,ge,Se),X=new hD(U,ge,Se),Se.programs=st.programs,C.capabilities=Je,C.extensions=ge,C.properties=Bt,C.renderLists=ut,C.shadowMap=K,C.state=pt,C.info=Se}if(y!==cs)M=new gD(y,e.width,e.height,r,i,s);let Lt=new dT(C,U);this.xr=Lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(E){if(E===void 0)return;Dt=E,this.setSize(Rt,Ft,!1)},this.getSize=function(E){return E.set(Rt,Ft)},this.setSize=function(E,L,G=!0){if(Lt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Rt=E,Ft=L,e.width=Math.floor(E*Dt),e.height=Math.floor(L*Dt),G===!0)e.style.width=E+"px",e.style.height=L+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(Rt*Dt,Ft*Dt).floor()},this.setDrawingBufferSize=function(E,L,G){Rt=E,Ft=L,Dt=G,e.width=Math.floor(E*G),e.height=Math.floor(L*G),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(y===cs){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy($t)},this.setViewport=function(E,L,G,I){if(E.isVector4)$t.set(E.x,E.y,E.z,E.w);else $t.set(E,L,G,I);pt.viewport(q.copy($t).multiplyScalar(ai()).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,L,G,I){if(E.isVector4)Xt.set(E.x,E.y,E.z,E.w);else Xt.set(E,L,G,I);pt.scissor(et.copy(Xt).multiplyScalar(ai()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(E){pt.setScissorTest(De=E)},this.setOpaqueSort=function(E){bt=E},this.setTransparentSort=function(E){ye=E},this.getClearColor=function(E){return E.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,G=!0){let I=0;if(E){let P=!1;if(z!==null){let lt=z.texture.format;P=S.has(lt)}if(P){let lt=z.texture.type,wt=g.has(lt),dt=ft.getClearColor(),_t=ft.getClearAlpha(),{r:Ct,g:Ht,b:te}=dt;if(wt)h[0]=Ct,h[1]=Ht,h[2]=te,h[3]=_t,U.clearBufferuiv(U.COLOR,0,h);else m[0]=Ct,m[1]=Ht,m[2]=te,m[3]=_t,U.clearBufferiv(U.COLOR,0,m)}else I|=U.COLOR_BUFFER_BIT}if(L)I|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(G)I|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(I!==0)U.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ft.dispose(),ut.dispose(),mt.dispose(),Wt.dispose(),Bt.dispose(),$e.dispose(),B.dispose(),b.dispose(),rt.dispose(),gt.dispose(),st.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",no),Lt.removeEventListener("sessionend",Fl),Os.stop()};function yt(E){E.preventDefault(),du("WebGLRenderer: Context Lost."),O=!0}function Pt(){du("WebGLRenderer: Context Restored."),O=!1;let E=Se.autoReset,L=K.enabled,G=K.autoUpdate,I=K.needsUpdate,P=K.type;It(),Se.autoReset=E,K.enabled=L,K.autoUpdate=G,K.needsUpdate=I,K.type=P}function Et(E){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){let L=E.target;L.removeEventListener("dispose",ht),se(L)}function se(E){Be(E),Bt.remove(E)}function Be(E){let L=Bt.get(E).programs;if(L!==void 0){if(L.forEach(function(G){st.releaseProgram(G)}),E.isShaderMaterial)st.releaseShaderCache(E)}}this.renderBufferDirect=function(E,L,G,I,P,lt){if(L===null)L=Vn;let wt=P.isMesh&&P.matrixWorld.determinantAffine()<0,dt=ds(E,L,G,I,P);pt.setMaterial(I,wt);let _t=G.index,Ct=1;if(I.wireframe===!0){if(_t=b.getWireframeAttribute(G),_t===void 0)return;Ct=2}let Ht=G.drawRange,te=G.attributes.position,At=Ht.start*Ct,ae=(Ht.start+Ht.count)*Ct;if(lt!==null)At=Math.max(At,lt.start*Ct),ae=Math.min(ae,(lt.start+lt.count)*Ct);if(_t!==null)At=Math.max(At,0),ae=Math.min(ae,_t.count);else if(te!==void 0&&te!==null)At=Math.max(At,0),ae=Math.min(ae,te.count);let qe=ae-At;if(qe<0||qe===1/0)return;rt.setup(P,I,dt,G,_t);let we,Ee=J;if(_t!==null)we=w.get(_t),Ee=X,Ee.setIndex(we);if(P.isMesh)if(I.wireframe===!0)pt.setLineWidth(I.wireframeLinewidth*ai()),Ee.setMode(U.LINES);else Ee.setMode(U.TRIANGLES);else if(P.isLine){let Tn=I.linewidth;if(Tn===void 0)Tn=1;if(pt.setLineWidth(Tn*ai()),P.isLineSegments)Ee.setMode(U.LINES);else if(P.isLineLoop)Ee.setMode(U.LINE_LOOP);else Ee.setMode(U.LINE_STRIP)}else if(P.isPoints)Ee.setMode(U.POINTS);else if(P.isSprite)Ee.setMode(U.TRIANGLES);if(P.isBatchedMesh)if(!ge.get("WEBGL_multi_draw")){let{_multiDrawStarts:Tn,_multiDrawCounts:Nt,_multiDrawCount:wn}=P,ve=_t?w.get(_t).bytesPerElement:1,ps=Bt.get(I).currentProgram.getUniforms();for(let vn=0;vn<wn;vn++)ps.setValue(U,"_gl_DrawID",vn),Ee.render(Tn[vn]/ve,Nt[vn])}else Ee.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else if(P.isInstancedMesh)Ee.renderInstances(At,qe,P.count);else if(G.isInstancedBufferGeometry){let Tn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Nt=Math.min(G.instanceCount,Tn);Ee.renderInstances(At,qe,Nt)}else Ee.render(At,qe)};function ri(E,L,G,I){if(R!==null&&E.isNodeMaterial)R.setObject(I,E);if(Ke===!0)W.setState(E,G,!1);if(E.transparent===!0&&E.side===Rs&&E.forceSinglePass===!1)E.side=Kn,E.needsUpdate=!0,Ji(E,L,I),E.side=Tl,E.needsUpdate=!0,Ji(E,L,I),E.side=Rs;else Ji(E,L,I)}this.compile=function(E,L,G=null){if(G===null)G=E;if(R!==null)R.renderStart(E,L,G);if(T=mt.get(G),T.init(L),v.push(T),G.traverseVisible(function(P){if(P.isLight&&P.layers.test(L.layers)){if(T.pushLight(P),P.castShadow)T.pushShadow(P)}}),E!==G)E.traverseVisible(function(P){if(P.isLight&&P.layers.test(L.layers)){if(T.pushLight(P),P.castShadow)T.pushShadow(P)}});if(T.setupLights(),R!==null)R.updateLights(T.state.lightsArray);if(On=this.localClippingEnabled,Ke=W.init(this.clippingPlanes,On),Ke===!0)W.setGlobalState(this.clippingPlanes,L);if(R!==null)K.render(T.state.shadowsArray,G,L);let I=new Set;if(E.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let lt=P.material;if(lt)if(Array.isArray(lt))for(let wt=0;wt<lt.length;wt++){let dt=lt[wt];ri(dt,G,L,P),I.add(dt)}else ri(lt,G,L,P),I.add(lt)}),T=v.pop(),R!==null)R.renderEnd();return I},this.compileAsync=function(E,L,G=null){let I=this.compile(E,L,G);return new Promise((P)=>{function lt(){if(I.forEach(function(wt){let _t=Bt.get(wt).currentProgram;if(_t===void 0||_t.isReady())I.delete(wt)}),I.size===0){P(E);return}setTimeout(lt,10)}if(ge.get("KHR_parallel_shader_compile")!==null)lt();else setTimeout(lt,10)})};let eo=null;function Pl(E){if(eo)eo(E)}function no(){Os.stop()}function Fl(){Os.start()}let Os=new JE;if(Os.setAnimationLoop(Pl),typeof self<"u")Os.setContext(self);this.setAnimationLoop=function(E){eo=E,Lt.setAnimationLoop(E),E===null?Os.stop():Os.start()},Lt.addEventListener("sessionstart",no),Lt.addEventListener("sessionend",Fl),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(R!==null)R.renderStart(E,L);let G=Lt.enabled===!0&&Lt.isPresenting===!0,I=M!==null&&(z===null||G)&&M.begin(C,z);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Lt.enabled===!0&&Lt.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Lt.cameraAutoUpdate===!0)Lt.updateCamera(L);L=Lt.getCamera()}if(E.isScene===!0)E.onBeforeRender(C,E,L,z);if(T=mt.get(E,v.length),T.init(L),T.state.textureUnits=Wt.getTextureUnits(),v.push(T),bn.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)Xe.setFromArrayCamera(L);else Zt.setFromProjectionMatrix(bn,Tv,L.reversedDepth);if(On=this.localClippingEnabled,Ke=W.init(this.clippingPlanes,On),x=ut.get(E,A.length),x.init(),A.push(x),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();if(wt!==null)Bl(wt,L,-1/0,C.sortObjects)}if(Bl(E,L,0,C.sortObjects),x.finish(),R!==null)R.updateLights(T.state.lightsArray);if(C.sortObjects===!0)x.sort(bt,ye);if(En=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,En)ft.addToRenderList(x,E);if(this.info.autoReset===!0)this.info.reset();if(Ke===!0)W.beginShadows();let P=T.state.shadowsArray;if(K.render(P,E,L),Ke===!0)W.endShadows();if((I&&M.hasRenderPass())===!1){let wt=x.opaque,dt=x.transmissive;if(T.setupLights(),L.isArrayCamera){let _t=L.cameras;if(dt.length>0)for(let Ct=0,Ht=_t.length;Ct<Ht;Ct++){let te=_t[Ct];fs(wt,dt,E,te)}if(En)ft.render(E);for(let Ct=0,Ht=_t.length;Ct<Ht;Ct++){let te=_t[Ct];Pu(x,E,te,te.viewport)}}else{if(dt.length>0)fs(wt,dt,E,L);if(En)ft.render(E);Pu(x,E,L)}}if(z!==null&&tt===0)Wt.updateMultisampleRenderTarget(z),Wt.updateRenderTargetMipmap(z);if(I)M.end(C);if(E.isScene===!0)E.onAfterRender(C,E,L);if(rt.resetDefaultState(),ct=-1,Z=null,v.pop(),v.length>0){if(T=v[v.length-1],Wt.setTextureUnits(T.state.textureUnits),Ke===!0)W.setGlobalState(C.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)x=A[A.length-1];else x=null;if(R!==null)R.renderEnd()};function Bl(E,L,G,I){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(L)}else if(E.isLight){if(T.pushLight(E),E.castShadow)T.pushShadow(E)}else if(E.isSprite){let wt=L.isArrayCamera?Xe:Zt;if(!E.frustumCulled||E.intersectsFrustum(wt)){if(I)Mn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bn);let dt=B.update(E),_t=E.material;if(_t.visible)x.push(E,dt,_t,G,Mn.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let wt=L.isArrayCamera?Xe:Zt;if(!E.frustumCulled||E.intersectsFrustum(wt)){let dt=B.update(E),_t=E.material;if(I){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();Mn.copy(E.boundingSphere.center)}else{if(dt.boundingSphere===null)dt.computeBoundingSphere();Mn.copy(dt.boundingSphere.center)}Mn.applyMatrix4(E.matrixWorld).applyMatrix4(bn)}if(Array.isArray(_t)){let Ct=dt.groups;for(let Ht=0,te=Ct.length;Ht<te;Ht++){let At=Ct[Ht],ae=_t[At.materialIndex];if(ae&&ae.visible)x.push(E,dt,ae,G,Mn.z,At,L)}}else if(_t.visible)x.push(E,dt,_t,G,Mn.z,null,L)}}}let lt=E.children;for(let wt=0,dt=lt.length;wt<dt;wt++)Bl(lt[wt],L,G,I)}function Pu(E,L,G,I){let{opaque:P,transmissive:lt,transparent:wt}=E;if(T.setupLightsView(G),Ke===!0)W.setGlobalState(C.clippingPlanes,G);if(I)pt.viewport(q.copy(I));if(P.length>0)xt(P,L,G);if(lt.length>0)xt(lt,L,G);if(wt.length>0)xt(wt,L,G);pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function fs(E,L,G,I){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[I.id]===void 0){let At=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[I.id]=new Qi(1,1,{generateMipmaps:!0,type:At?Ns:cs,minFilter:ja,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let lt=T.state.transmissionRenderTarget[I.id],wt=I.viewport||q;lt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let dt=C.getRenderTarget(),_t=C.getActiveCubeFace(),Ct=C.getActiveMipmapLevel();if(C.setRenderTarget(lt),C.getClearColor(Y),ot=C.getClearAlpha(),ot<1)C.setClearColor(16777215,0.5);if(C.clear(),En)ft.render(G);let Ht=C.toneMapping;C.toneMapping=Cs;let te=I.viewport;if(I.viewport!==void 0)I.viewport=void 0;if(T.setupLightsView(I),Ke===!0)W.setGlobalState(C.clippingPlanes,I);if(xt(E,G,I),Wt.updateMultisampleRenderTarget(lt),Wt.updateRenderTargetMipmap(lt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let ae=0,qe=L.length;ae<qe;ae++){let we=L[ae],{object:Ee,geometry:Tn,material:Nt,group:wn}=we;if(Nt.side===Rs&&Ee.layers.test(I.layers)){let ve=Nt.side;Nt.side=Kn,Nt.needsUpdate=!0,oi(Ee,G,I,Tn,Nt,wn),Nt.side=ve,Nt.needsUpdate=!0,At=!0}}if(At===!0)Wt.updateMultisampleRenderTarget(lt),Wt.updateRenderTargetMipmap(lt)}if(C.setRenderTarget(dt,_t,Ct),C.setClearColor(Y,ot),te!==void 0)I.viewport=te;C.toneMapping=Ht}function xt(E,L,G){let I=L.isScene===!0?L.overrideMaterial:null;for(let P=0,lt=E.length;P<lt;P++){let wt=E[P],{object:dt,geometry:_t,group:Ct}=wt,Ht=wt.material;if(Ht.allowOverride===!0&&I!==null)Ht=I;if(dt.layers.test(G.layers))oi(dt,L,G,_t,Ht,Ct)}}function oi(E,L,G,I,P,lt){if(R!==null&&P.isNodeMaterial)R.setObject(E,P);if(E.onBeforeRender(C,L,G,I,P,lt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),P.onBeforeRender(C,L,G,I,E,lt),P.transparent===!0&&P.side===Rs&&P.forceSinglePass===!1)P.side=Kn,P.needsUpdate=!0,C.renderBufferDirect(G,L,I,P,E,lt),P.side=Tl,P.needsUpdate=!0,C.renderBufferDirect(G,L,I,P,E,lt),P.side=Rs;else C.renderBufferDirect(G,L,I,P,E,lt);E.onAfterRender(C,L,G,I,P,lt)}function li(E){let L=0;for(let G of E)if(G.texture!==null)L++;return L}function Ji(E,L,G){if(L.isScene!==!0)L=Vn;let I=Bt.get(E),P=T.state.lights,lt=T.state.shadowsArray,wt=P.state.version,dt=st.getParameters(E,P.state,lt,L,G,T.state.lightProbeGridArray),_t=st.getProgramCacheKey(dt),Ct=I.programs;I.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,I.fog=L.fog;let Ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(I.envMap=$e.get(E.envMap||I.environment,Ht),I.envMapRotation=I.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ct===void 0)E.addEventListener("dispose",ht),Ct=new Map,I.programs=Ct,I.programVariants=new Map;let te=Ct.get(_t);if(te!==void 0){if(I.currentProgram===te&&I.lightsStateVersion===wt)return rr(E,dt),te}else{if(dt.uniforms=st.getUniforms(E),R!==null&&E.isNodeMaterial)R.build(E,G,dt);E.onBeforeCompile(dt,C),te=st.acquireProgram(dt,_t),Ct.set(_t,te),I.uniforms=dt.uniforms}let At=I.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)At.clippingPlanes=W.uniform;if(rr(E,dt),I.needsLights=zl(E),I.lightsStateVersion=wt,I.needsLights)At.ambientLightColor.value=P.state.ambient,At.lightProbe.value=P.state.probe,At.sunLights.value=P.state.sun,At.sunLightShadows.value=P.state.sunShadow,At.directionalLights.value=P.state.directional,At.directionalLightShadows.value=P.state.directionalShadow,At.spotLights.value=P.state.spot,At.spotLightShadows.value=P.state.spotShadow,At.rectAreaLights.value=P.state.rectArea,At.ltc_1.value=P.state.rectAreaLTC1,At.ltc_2.value=P.state.rectAreaLTC2,At.pointLights.value=P.state.point,At.pointLightShadows.value=P.state.pointShadow,At.hemisphereLights.value=P.state.hemi,At.sunShadowMatrix.value=P.state.sunShadowMatrix,At.sunShadowCascade.value=P.state.sunShadowCascade,At.directionalShadowMatrix.value=P.state.directionalShadowMatrix,At.spotLightMatrix.value=P.state.spotLightMatrix,At.spotLightMap.value=P.state.spotLightMap,At.pointShadowMatrix.value=P.state.pointShadowMatrix;return I.numLightProbeGrids=li(T.state.lightProbeGridArray),I.currentProgram=te,I.uniformsList=null,te}function Xn(E,L,G,I,P){let lt=Bt.get(E),wt=lt.currentProgram.id+","+I+","+P,dt=lt.programVariants.get(wt);if(dt===void 0)dt=Ji(E,L,G),lt.programVariants.set(wt,dt);else lt.currentProgram=dt,lt.uniformsList=null,lt.outputColorSpace=I,lt.toneMapping=P;return dt}function ar(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=Ou.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function rr(E,L){let G=Bt.get(E);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function ds(E,L,G,I,P){if(L.isScene!==!0)L=Vn;Wt.resetTextureUnits();let lt=L.fog,wt=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?L.environment:null,dt=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fe.workingColorSpace,_t=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Ct=$e.get(I.envMap||wt,_t),Ht=I.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,te=!!G.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),At=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,qe=!!G.morphAttributes.color,we=Cs;if(I.toneMapped){if(z===null||z.isXRRenderTarget===!0)we=C.toneMapping}let Ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Tn=Ee!==void 0?Ee.length:0,Nt=Bt.get(I),wn=T.state.lights;if(Ke===!0){if(On===!0||E!==Z){let ze=E===Z&&I.id===ct;W.setState(I,E,ze)}}let ve=!1,ps=!1;if(I.version===Nt.__version){if(Nt.needsLights&&Nt.lightsStateVersion!==wn.state.version)ve=!0;else if(P.isBatchedMesh&&Nt.batching===!1)ve=!0;else if(!P.isBatchedMesh&&Nt.batching===!0)ve=!0;else if(P.isBatchedMesh&&Nt.batchingColor===!0&&P._colorsTexture===null)ve=!0;else if(P.isBatchedMesh&&Nt.batchingColor===!1&&P._colorsTexture!==null)ve=!0;else if(P.isInstancedMesh&&Nt.instancing===!1)ve=!0;else if(!P.isInstancedMesh&&Nt.instancing===!0)ve=!0;else if(P.isSkinnedMesh&&Nt.skinning===!1)ve=!0;else if(!P.isSkinnedMesh&&Nt.skinning===!0)ve=!0;else if(P.isInstancedMesh&&Nt.instancingColor===!0&&P.instanceColor===null)ve=!0;else if(P.isInstancedMesh&&Nt.instancingColor===!1&&P.instanceColor!==null)ve=!0;else if(P.isInstancedMesh&&Nt.instancingMorph===!0&&P.morphTexture===null)ve=!0;else if(P.isInstancedMesh&&Nt.instancingMorph===!1&&P.morphTexture!==null)ve=!0;else if(Nt.envMap!==Ct)ve=!0;else if(I.fog===!0&&Nt.fog!==lt)ve=!0;else if(Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==W.numPlanes||Nt.numIntersection!==W.numIntersection))ve=!0;else if(Nt.vertexAlphas!==Ht)ve=!0;else if(Nt.vertexTangents!==te)ve=!0;else if(Nt.morphTargets!==At)ve=!0;else if(Nt.morphNormals!==ae)ve=!0;else if(Nt.morphColors!==qe)ve=!0;else if(Nt.morphTargetsCount!==Tn)ve=!0;else if(Nt.numLightProbeGrids!==li(T.state.lightProbeGridArray))ve=!0;else if(Nt.outputColorSpace!==dt||Nt.toneMapping!==we)ps=!0}else ve=!0,Nt.__version=I.version;let vn=Nt.currentProgram;if(ve===!0||ps===!0){if(vn=ps===!0?Xn(I,L,P,dt,we):Ji(I,L,P),R&&I.isNodeMaterial)R.onUpdateProgram(I,vn,Nt)}let so=!1,$i=!1,ms=!1,qt=vn.getUniforms(),Ye=Nt.uniforms;if(pt.useProgram(vn.program))so=!0,$i=!0,ms=!0;if(I.id!==ct)ct=I.id,$i=!0;if(so||Z!==E){if(pt.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();qt.setValue(U,"projectionMatrix",E.projectionMatrix),qt.setValue(U,"viewMatrix",E.matrixWorldInverse);let rn=qt.map.cameraPosition;if(rn!==void 0)rn.setValue(U,Ge.setFromMatrixPosition(E.matrixWorld));if(Je.logarithmicDepthBuffer)qt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)qt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0);if(Z!==E)Z=E,$i=!0,ms=!0}if(Nt.needsLights){if(wn.state.sunShadowMap.length>0)qt.setValue(U,"sunShadowMap",wn.state.sunShadowMap,Wt);if(wn.state.directionalShadowMap.length>0)qt.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,Wt);if(wn.state.spotShadowMap.length>0)qt.setValue(U,"spotShadowMap",wn.state.spotShadowMap,Wt);if(wn.state.pointShadowMap.length>0)qt.setValue(U,"pointShadowMap",wn.state.pointShadowMap,Wt)}if(P.isSkinnedMesh){qt.setOptional(U,P,"bindMatrix"),qt.setOptional(U,P,"bindMatrixInverse");let ze=P.skeleton;if(ze){if(ze.boneTexture===null)ze.computeBoneTexture();qt.setValue(U,"boneTexture",ze.boneTexture,Wt)}}if(P.isBatchedMesh){if(qt.setOptional(U,P,"batchingTexture"),qt.setValue(U,"batchingTexture",P._matricesTexture,Wt),qt.setOptional(U,P,"batchingIdTexture"),qt.setValue(U,"batchingIdTexture",P._indirectTexture,Wt),qt.setOptional(U,P,"batchingColorTexture"),P._colorsTexture!==null)qt.setValue(U,"batchingColorTexture",P._colorsTexture,Wt)}let An=G.morphAttributes;if(An.position!==void 0||An.normal!==void 0||An.color!==void 0)N.update(P,G,vn);if($i||Nt.receiveShadow!==P.receiveShadow)Nt.receiveShadow=P.receiveShadow,qt.setValue(U,"receiveShadow",P.receiveShadow);if((I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&L.environment!==null)Ye.envMapIntensity.value=L.environmentIntensity;if(Ye.dfgLUT!==void 0)Ye.dfgLUT.value=jL();if($i){if(qt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights)ji(Ye,ms);if(lt&&I.fog===!0)nt.refreshFogUniforms(Ye,lt);if(nt.refreshMaterialUniforms(Ye,I,Dt,Ft,T.state.transmissionRenderTarget[E.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ze=_,rn=0;for(let ci of T.state.lightProbeGridArray){if(ci.texture===null)continue;ze.textures[rn]=ci.texture,ze.min[rn]=ci.boundingBox.min,ze.max[rn]=ci.boundingBox.max,ze.resolution[rn]=ci.resolution,rn++}for(let ci in ze)ze[ci].length=rn;Ye.probesSH.value=ze.textures,Ye.probesMin.value=ze.min,Ye.probesMax.value=ze.max,Ye.probesResolution.value=ze.resolution}Ou.upload(U,ar(Nt),Ye,Wt)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0)Ou.upload(U,ar(Nt),Ye,Wt),I.uniformsNeedUpdate=!1;if(I.isSpriteMaterial)qt.setValue(U,"center",P.center);if(qt.setValue(U,"modelViewMatrix",P.modelViewMatrix),qt.setValue(U,"normalMatrix",P.normalMatrix),qt.setValue(U,"modelMatrix",P.matrixWorld),I.uniformsGroups!==void 0){let ze=I.uniformsGroups;for(let rn=0,ci=ze.length;rn<ci;rn++){let ya=ze[rn];gt.update(ya,vn),gt.bind(ya,vn)}}return vn}function ji(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function zl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,L,G){let I=Bt.get(E);if(I.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1)I.__useRenderToTexture=!1;Bt.get(E.texture).__webglTexture=L,Bt.get(E.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:G,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let G=Bt.get(E);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,G=0){z=E,Q=L,tt=G;let I=null,P=!1,lt=!1;if(E){let dt=Bt.get(E);if(dt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),q.copy(E.viewport),et.copy(E.scissor),vt=E.scissorTest,pt.viewport(q),pt.scissor(et),pt.setScissorTest(vt),ct=-1;return}else if(dt.__webglFramebuffer===void 0)Wt.setupRenderTarget(E);else if(dt.__hasExternalTextures)Wt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ht=E.depthTexture;if(dt.__boundDepthTexture!==Ht){if(Ht!==null&&Bt.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(E)}}let _t=E.texture;if(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)lt=!0;let Ct=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Ct[L]))I=Ct[L][G];else I=Ct[L];P=!0}else if(E.samples>0&&Wt.useMultisampledRTT(E)===!1)I=Bt.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Ct))I=Ct[G];else I=Ct;q.copy(E.viewport),et.copy(E.scissor),vt=E.scissorTest}else q.copy($t).multiplyScalar(Dt).floor(),et.copy(Xt).multiplyScalar(Dt).floor(),vt=De;if(G!==0)I=H;if(pt.bindFramebuffer(U.FRAMEBUFFER,I))pt.drawBuffers(E,I);if(pt.viewport(q),pt.scissor(et),pt.setScissorTest(vt),P){let dt=Bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,dt.__webglTexture,G)}else if(lt){let dt=L;for(let _t=0;_t<E.textures.length;_t++){let Ct=Bt.get(E.textures[_t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,G,dt)}}else if(E!==null&&G!==0){let dt=Bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,G)}ct=-1};function io(E){let L=Bt.get(E);if(L.__readFormat!==E.format||L.__readType!==E.type)L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=Je.textureFormatReadable(E.format),L.__typeReadable=Je.textureTypeReadable(E.type);return L}if(this.readRenderTargetPixels=function(E,L,G,I,P,lt,wt,dt=0){if(!(E&&E.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0){if(_t=_t[wt],Array.isArray(_t))_t=_t[0]}if(_t){pt.bindFramebuffer(U.FRAMEBUFFER,_t);try{let Ct=E.textures[dt],{format:Ht,type:te}=Ct;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+dt);let At=io(Ct);if(At.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=E.width-I&&(G>=0&&G<=E.height-P))U.readPixels(L,G,I,P,at.convert(Ht),at.convert(te),lt)}finally{let Ct=z!==null?Bt.get(z).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,L,G,I,P,lt,wt,dt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0){if(_t=_t[wt],Array.isArray(_t))_t=_t[0]}if(_t)if(L>=0&&L<=E.width-I&&(G>=0&&G<=E.height-P)){pt.bindFramebuffer(U.FRAMEBUFFER,_t);let Ct=E.textures[dt],{format:Ht,type:te}=Ct;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+dt);let At=io(Ct);if(At.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),U.readPixels(L,G,I,P,at.convert(Ht),at.convert(te),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let qe=z!==null?Bt.get(z).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,qe);let we=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _E(U,we,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ae),U.deleteSync(we),lt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,G=0){let I=Math.pow(2,-G),P=Math.floor(E.image.width*I),lt=Math.floor(E.image.height*I),wt=L!==null?L.x:0,dt=L!==null?L.y:0;Wt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,wt,dt,P,lt),pt.unbindTexture()},this.copyTextureToTexture=function(E,L,G=null,I=null,P=0,lt=0){let wt,dt,_t,Ct,Ht,te,At,ae,qe,we=E.isCompressedTexture?E.mipmaps[lt]:E.image;if(G!==null)wt=G.max.x-G.min.x,dt=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,Ct=G.min.x,Ht=G.min.y,te=G.isBox3?G.min.z:0;else{let qt=Math.pow(2,-P);if(wt=Math.floor(we.width*qt),dt=Math.floor(we.height*qt),E.isDataArrayTexture)_t=we.depth;else if(E.isData3DTexture)_t=Math.floor(we.depth*qt);else _t=1;Ct=0,Ht=0,te=0}if(I!==null)At=I.x,ae=I.y,qe=I.z;else At=0,ae=0,qe=0;let Ee=at.convert(L.format),Tn=at.convert(L.type),Nt;if(L.isData3DTexture)Wt.setTexture3D(L,0),Nt=U.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)Wt.setTexture2DArray(L,0),Nt=U.TEXTURE_2D_ARRAY;else Wt.setTexture2D(L,0),Nt=U.TEXTURE_2D;pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let wn=pt.getParameter(U.UNPACK_ROW_LENGTH),ve=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=pt.getParameter(U.UNPACK_SKIP_PIXELS),vn=pt.getParameter(U.UNPACK_SKIP_ROWS),so=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,te);let $i=E.isDataArrayTexture||E.isData3DTexture,ms=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let qt=Bt.get(E),Ye=Bt.get(L),An=Bt.get(qt.__renderTarget),ze=Bt.get(Ye.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,An.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let rn=0;rn<_t;rn++){if($i)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,P,te+rn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(L).__webglTexture,lt,qe+rn);U.blitFramebuffer(Ct,Ht,Ct+wt,Ht+dt,At,ae,At+wt,ae+dt,U.DEPTH_BUFFER_BIT,U.NEAREST)}pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(P!==0||E.isRenderTargetTexture||Bt.has(E)){let qt=Bt.get(E),Ye=Bt.get(L);pt.bindFramebuffer(U.READ_FRAMEBUFFER,j),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let An=0;An<_t;An++){if($i)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,P,te+An);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qt.__webglTexture,P);if(ms)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,lt,qe+An);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,lt);if(P!==0)U.blitFramebuffer(Ct,Ht,Ct+wt,Ht+dt,At,ae,At+wt,ae+dt,U.COLOR_BUFFER_BIT,U.NEAREST);else if(ms)U.copyTexSubImage3D(Nt,lt,At,ae,qe+An,Ct,Ht,wt,dt);else U.copyTexSubImage2D(Nt,lt,At,ae,Ct,Ht,wt,dt)}pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ms)if(E.isDataTexture||E.isData3DTexture)U.texSubImage3D(Nt,lt,At,ae,qe,wt,dt,_t,Ee,Tn,we.data);else if(L.isCompressedArrayTexture)U.compressedTexSubImage3D(Nt,lt,At,ae,qe,wt,dt,_t,Ee,we.data);else U.texSubImage3D(Nt,lt,At,ae,qe,wt,dt,_t,Ee,Tn,we);else if(E.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,lt,At,ae,wt,dt,Ee,Tn,we.data);else if(E.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,lt,At,ae,we.width,we.height,Ee,we.data);else U.texSubImage2D(U.TEXTURE_2D,lt,At,ae,wt,dt,Ee,Tn,we);if(pt.pixelStorei(U.UNPACK_ROW_LENGTH,wn),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),pt.pixelStorei(U.UNPACK_SKIP_ROWS,vn),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,so),lt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)U.generateMipmap(Nt);pt.unbindTexture()},this.initRenderTarget=function(E){if(Bt.get(E).__webglFramebuffer===void 0)Wt.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)Wt.setTextureCube(E,0);else if(E.isData3DTexture)Wt.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)Wt.setTexture2DArray(E,0);else Wt.setTexture2D(E,0);pt.unbindTexture()},this.resetState=function(){Q=0,tt=0,z=null,pt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tv}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}class sy extends Nl{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Gn;t.deleteAttribute("uv");let e=new ga({side:Kn}),n=new ga,i=new Ll(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new ne(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Td(t,n,6),r=new sn;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-0.754,-0.758),r.rotation.set(0,0.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,0.857,7.803),r.rotation.set(0,0.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,0.018,6.124),r.rotation.set(0,0.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-0.756,-2.621),r.rotation.set(0,-0.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-0.369,-5.547),r.rotation.set(0,0.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);let o=new ne(t,Il(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let l=new ne(t,Il(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new ne(t,Il(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let f=new ne(t,Il(43));f.position.set(-0.462,8.89,14.52),f.scale.set(4.38,5.441,0.088),this.add(f);let d=new ne(t,Il(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new ne(t,Il(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Il(t){return new Ld({color:0,emissive:16777215,emissiveIntensity:t})}var ay=x_();function ce(t,e=0.65,n=0.05,i=0,s=0){return new ga({color:t,roughness:e,metalness:n,emissive:i,emissiveIntensity:s})}function gn(t,e,n,i,s=0,a=0,r=0){let o=new ne(new Gn(t,e,n),i);return o.position.set(s,a,r),o}function jn(t,e,n,i,s=0,a=0,r=0,o=14){let l=new ne(new Zr(t,e,n,o),i);return l.position.set(s,a,r),l}function kn(t,e,n=0,i=0,s=0,a=20,r=16){let o=new ne(new Ru(t,a,r),e);return o.position.set(n,i,s),o}function to(t,e,n,i=0,s=0,a=0,r=16){let o=new ne(new Au(t,e,r),n);return o.position.set(i,s,a),o}function $L(){let t=new cn,e=ce(10117668,0.75,0),n=ce(7291669,0.8,0),i=ce(16722541,0.55,0);t.add(gn(3.4,0.35,3.1,e,0,0,0)),t.add(gn(3,0.28,2.7,i,0,0.3,0)),t.add(gn(3.4,3.6,0.35,e,0,1.95,-1.45)),t.add(gn(2.7,0.5,0.2,n,0,2.9,-1.28)),t.add(gn(2.7,0.5,0.2,n,0,1.9,-1.28));for(let s of[-1.45,1.45])for(let a of[-1.3,1.3])t.add(jn(0.14,0.11,2.4,n,s,-1.35,a,10));return t.position.y=0.4,t}function tU(){let t=new cn,e=ce(16054267,0.95,0),n=ce(13358822,0.95,0),i=ce(9418457,0.6,0),s=ce(1053468,0.4,0),a=kn(1.85,e,0,0,0);a.scale.set(1,1.2,0.92),t.add(a);let r=kn(1.25,n,0,-0.35,0.95);r.scale.set(1,1.15,0.55),t.add(r),t.add(kn(1.12,e,0,2.55,0));let o=kn(0.55,i,0,2.3,0.85);o.scale.set(1.15,0.75,0.8),t.add(o),t.add(kn(0.13,s,-0.38,2.78,0.98)),t.add(kn(0.13,s,0.38,2.78,0.98)),t.add(gn(0.34,0.1,0.1,s,0,2.18,1.32));for(let l of[-1,1]){let c=to(0.22,0.85,ce(14272931,0.7,0),l*0.82,3.55,0);c.rotation.z=-l*0.5,t.add(c);let f=jn(0.42,0.34,2.7,e,l*2.05,0.35,0.1);f.rotation.z=l*0.5,t.add(f),t.add(kn(0.48,i,l*2.75,-0.75,0.15));let d=jn(0.5,0.42,1.5,e,l*0.85,-2.35,0);t.add(d),t.add(gn(0.95,0.42,1.5,i,l*0.85,-3.05,0.3))}return t}function eU(){let t=new cn,e=ce(1317422,0.35,0.55),n=ce(1976906,0.3,0.6),i=ce(16756768,0.3,0.9),s=ce(731955,0.4,0.2,58879,1.4);t.add(gn(4.6,0.55,4.6,e,0,0,0)),t.add(gn(3.7,0.22,3.7,n,0,0.38,0)),t.add(gn(2.2,0.1,0.7,s,0,0.52,0.6)),t.add(gn(1.4,0.1,0.45,s,0,0.52,-0.55)),t.add(kn(0.16,i,-1.85,0.52,-1.85,10,8));for(let a=0;a<6;a++){let r=-2+a*0.8;t.add(gn(0.34,0.3,0.9,i,r,-0.05,2.65)),t.add(gn(0.34,0.3,0.9,i,r,-0.05,-2.65)),t.add(gn(0.9,0.3,0.34,i,2.65,-0.05,r)),t.add(gn(0.9,0.3,0.34,i,-2.65,-0.05,r))}return t.rotation.x=0.5,t}function nU(){let t=new cn,e=ce(16765471,0.5,0),n=ce(16103424,0.55,0),i=new ne(new Ds(2.3,0.62,14,28,Math.PI*0.95),e);i.rotation.z=Math.PI*0.78,t.add(i);let s=new ne(new Ds(2.3,0.4,12,24,Math.PI*0.9),n);s.rotation.z=Math.PI*0.8,s.position.z=0.35,s.scale.setScalar(0.92),t.add(s);let a=to(0.3,0.8,ce(5978650,0.8,0),2.55,1.15,0);a.rotation.z=-0.9,t.add(a);let r=jn(0.16,0.22,0.8,ce(8034862,0.8,0),-2.3,1.35,0,8);return r.rotation.z=0.7,t.add(r),t}function iU(){let t=new cn,e=ce(15922681,0.35,0.25),n=ce(15086377,0.45,0.1),i=ce(731955,0.15,0.4,58879,1.2),s=jn(0.95,0.95,3.6,e,0,0,0,22);t.add(s),t.add(to(0.95,1.7,n,0,2.65,0,22));let a=kn(0.42,i,0,1.05,0.82,16,12);a.scale.set(1,1,0.45),t.add(a),t.add(jn(0.97,0.97,0.5,n,0,-1.55,0,22));for(let o=0;o<3;o++){let l=o/3*Math.PI*2,c=gn(0.18,1.5,1,n,Math.sin(l)*1.15,-1.7,Math.cos(l)*1.15);c.rotation.y=l,t.add(c)}let r=to(0.55,1.5,ce(16742912,0.5,0,16734720,1.6),0,-2.9,0);return r.rotation.x=Math.PI,t.add(r),t.rotation.z=0.7,t.rotation.x=0.25,t}function sU(){let t=new cn,e=ce(2071893,0.8,0),n=ce(1540678,0.8,0);t.add(jn(0.85,0.95,4.6,e,0,0.4,0,16)),t.add(kn(0.85,e,0,2.7,0,16,12));for(let i of[-1,1]){let s=jn(0.36,0.36,1.9,n,i*1.65,1.15,0,12);t.add(s);let a=jn(0.36,0.36,1,n,i*1.2,0.35,0,12);a.rotation.z=Math.PI/2,t.add(a),t.add(kn(0.36,n,i*1.65,2.1,0,12,10))}return t.add(kn(0.3,ce(16740261,0.6,0),0,3.35,0,12,10)),t.add(gn(1.7,0.5,1.7,ce(11818285,0.85,0),0,-2.05,0)),t}function aU(){let t=new cn,e=ce(3817810,0.5,0.4),n=ce(404019,0.2,0.2,58879,1.1);t.add(gn(4.4,3.3,2.4,e,0,0,0)),t.add(gn(3.1,2.3,0.15,n,-0.35,0.1,1.25));for(let i of[0.75,0.05]){let s=jn(0.2,0.2,0.25,ce(14147305,0.4,0.5),1.65,i,1.2,14);s.rotation.x=Math.PI/2,t.add(s)}for(let i of[-1,1]){let s=jn(0.045,0.045,3,ce(12174548,0.3,0.9),i*0.8,2.9,0,8);s.rotation.z=-i*0.55,t.add(s),t.add(jn(0.09,0.09,1,e,i*1.5,-2.05,0,8))}return t}function rU(){let t=new cn,e=ce(43205,0.3,0.1),n=ce(3809552,0.35,0),i=new ne(new Zr(1.45,1.15,2.9,24,1,!0),e);t.add(i),t.add(jn(1.15,1.15,0.2,e,0,-1.4,0,24));let s=jn(1.38,1.38,0.08,n,0,1.32,0,24);t.add(s);let a=new ne(new Ds(0.95,0.22,12,24,Math.PI),e);a.position.set(1.55,0,0),a.rotation.z=-Math.PI/2,t.add(a);let r=new ne(new Ds(0.4,0.07,8,20,Math.PI*1.3),ce(16777215,0.5,0,16777215,0.5));return r.position.set(-0.3,2.1,0),r.rotation.z=0.6,t.add(r),t}function oU(){let t=new cn,e=ce(16764703,0.55,0),n=ce(16742912,0.55,0),i=ce(1053468,0.4,0),s=kn(1.6,e,0,0,0);s.scale.set(1.15,0.9,1.3),t.add(s),t.add(kn(0.95,e,0,1.45,0.95));let a=to(0.42,0.85,n,0,1.3,1.95);a.rotation.x=Math.PI/2,a.scale.set(1.35,1,0.55),t.add(a),t.add(kn(0.11,i,-0.36,1.72,1.68,10,8)),t.add(kn(0.11,i,0.36,1.72,1.68,10,8));let r=to(0.55,1.1,e,0,0.55,-1.85);r.rotation.x=-Math.PI/2.6,t.add(r);let o=kn(0.8,ce(16103424,0.6,0),-1.55,0.15,-0.1);o.scale.set(0.35,0.7,1.1),t.add(o);let l=o.clone();return l.position.x=1.55,t.add(l),t}function lU(){let t=new cn,e=ce(16734751,0.6,0),n=ce(16119802,0.5,0);return t.add(gn(2.6,0.3,2.6,e,0,-1.85,0)),t.add(to(1.15,3.9,e,0,0.25,0,22)),t.add(jn(0.62,0.78,0.7,n,0,0.35,0,22)),t.add(jn(0.88,1,0.55,n,0,-0.95,0,22)),t}var Vd=[{label:"Giant Chair",radius:2.5,build:$L},{label:"Yeti",radius:2.7,build:tU},{label:"Mega Semiconductor",radius:2.9,build:eU},{label:"Giant Banana",radius:2.6,build:nU},{label:"Rocket",radius:2.4,build:iU},{label:"Saguaro Cactus",radius:2.4,build:sU},{label:"Retro TV",radius:2.8,build:aU},{label:"Coffee Mug",radius:2.3,build:rU},{label:"Rubber Duck",radius:2.5,build:oU},{label:"Traffic Cone",radius:2.2,build:lU}];var Li={x:12.5,yMin:0.4,yMax:12.2},si=6.3,cU=500,gT=-235,Un=(t,e,n)=>Math.min(n,Math.max(e,t)),va=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),sr=()=>Math.random()+Math.random()-1,vT="minefield-flyer:best-score";function Xd(){try{let t=window.localStorage.getItem(vT),e=t==null?0:Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function ry(t){let e=Math.max(Xd(),Math.floor(t));try{if(e>0)window.localStorage.setItem(vT,String(e))}catch{}return e}class oy{value;vel=0;constructor(t){this.value=t}snap(t){this.value=t,this.vel=0}update(t,e,n){let i=2/Math.max(e,0.0001),s=i*n,a=1/(1+s+0.48*s*s+0.235*s*s*s),r=this.value-t,o=(this.vel+i*r)*n;return this.vel=(this.vel-i*o)*a,this.value=t+(r+o)*a,this.value}}function Wd({label:t,glyph:e,onPress:n,onRelease:i}){let s=Is(!1),a=()=>{if(s.current)return;s.current=!0,n()},r=()=>{if(!s.current)return;s.current=!1,i()};return Ut("button",{type:"button","aria-label":t,className:"flex h-14 items-center justify-center border border-[#00e5ff]/40 bg-[#0e1226]/70 text-lg text-[#00e5ff] [touch-action:none] active:bg-[#00e5ff]/30",onPointerDown:(o)=>{o.preventDefault();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}a()},onPointerUp:r,onPointerCancel:r,onLostPointerCapture:r,onTouchStart:a,onTouchEnd:r,onTouchCancel:r,onContextMenu:(o)=>o.preventDefault(),children:e})}function uU(){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");if(e){let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(0.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new Cd(t)}function yT(){let[t,e]=qn("ready"),[n,i]=qn({score:0,section:1,speed:0,distance:0}),[s,a]=qn(""),[r,o]=qn(0),[l,c]=qn(!1),[f,d]=qn(!1),[u,p]=qn(""),[y,S]=qn(null),g=Is(null),h=Is("ready");h.current=t;let m=Is(!1);m.current=f;let[_,x]=qn(()=>Xd()),T=hp({queryKey:["scores"],queryFn:()=>ay.getScores({}),retry:!1}),A=Math.max(T.data?.best??0,_),v=T.data?.top??[],M=T.data?.best??0;_i(()=>{if(M>_)x(ry(M))},[M,_]);let C=fp({mutationFn:async(q)=>await ay.submitScore(q),onSuccess:(q,et)=>{let vt=Math.max(_,Xd());x(ry(Math.max(et.score,q.best))),S({score:et.score,distance:et.distance,section:et.section,isBest:q.isBest&&et.score>vt})},onError:(q,et)=>{let vt=Math.max(Xd(),_,T.data?.best??0);x(ry(et.score)),S({score:et.score,distance:et.distance,section:et.section,isBest:et.score>vt})}}),O=Is(C.mutate);O.current=C.mutate;let R=Is({keys:new Set,btn:{left:!1,right:!1,up:!1,down:!1},nudgeX:0,nudgeY:0,dragVX:0,dragVY:0,mouseTarget:null,mode:"keys"}),H=Is(null),j=()=>H.current?.start(),D=()=>H.current?.togglePause(),Q=(q,et)=>{R.current.btn[q]=et},tt=(q,et)=>{R.current.nudgeX+=q,R.current.nudgeY+=et},z=(q)=>{if(R.current.mode="keys",Q(q,!0),q==="left")tt(-1.1,0),R.current.dragVX-=3;if(q==="right")tt(1.1,0),R.current.dragVX+=3;if(q==="up")tt(0,1.1),R.current.dragVY+=3;if(q==="down")tt(0,-1.1),R.current.dragVY-=3};_i(()=>{let q=g.current;if(!q)return;let et=q,vt;try{vt=new iy({antialias:!0,powerPreference:"high-performance"})}catch(V){p("WebGL could not start on this device.");return}vt.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),vt.toneMapping=vu,vt.toneMappingExposure=1.05,vt.shadowMap.enabled=!1,et.appendChild(vt.domElement),vt.domElement.style.display="block",vt.domElement.style.width="100%",vt.domElement.style.height="100%",vt.domElement.style.touchAction="none";let Y=new Nl,ot=new Kt(460058);Y.background=ot;let Rt=new Mu(656928,0.0078);Y.fog=Rt;let Ft=new Ul(vt);Y.environment=Ft.fromScene(new sy,0.04).texture;let Dt=new ii(72,1,0.1,700);Dt.rotation.order="YXZ";let bt=new cn;bt.add(Dt),Y.add(bt);let ye=0;bt.position.set(0,5.5,ye),Y.add(new Fd(8952251,0.85));let $t=new Nu(16777215,1.7);$t.position.set(6,12,8),Y.add($t);let Xt=new Nu(58879,0.7);Xt.position.set(-8,4,-10),Y.add(Xt);let De=new Ll(12577279,22,55,1.6);De.position.set(0,0.6,-4),bt.add(De);let Zt=new cn;Zt.position.set(0,si,0),Y.add(Zt);let Xe={uTime:{value:0}},Ke=new ne(new Qr(1600,900),new hs({uniforms:Xe,depthWrite:!1,fog:!1,vertexShader:`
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
          }`}));Ke.position.set(0,si,-398),Y.add(Ke);function On(V,k){let Mt=[];for(let Ot=-18;Ot<=18;Ot+=3)Mt.push(Ot,0,8,Ot,0,-384);for(let Ot=8;Ot>=-384;Ot-=3)Mt.push(-18,0,Ot,18,0,Ot);let Gt=new _n;return Gt.setAttribute("position",new Ln(new Float32Array(Mt),3)),new Ad(Gt,new wu({color:V,transparent:!0,opacity:k}))}let bn=On(1788531,0.34);bn.position.y=-2.6-si,Zt.add(bn);let Ge=On(5709629,0.24);Ge.position.y=15.4-si,Zt.add(Ge);let Mn=bn.material,Vn=Ge.material,En=new nr({color:949657});for(let V of[-1,1]){let k=new ne(new Gn(0.28,0.28,400),En);k.position.set(V*14.6,-2.4-si,-192),Zt.add(k);let Mt=new ne(new Gn(0.22,0.22,400),En);Mt.position.set(V*14.6,15.2-si,-192),Zt.add(Mt)}let ai=[];for(let V=0;V<8;V++){let k=new nr({color:58879,transparent:!0,opacity:0.26,depthWrite:!1}),Mt=new ne(new Ds(9.5,0.07,8,72),k);Mt.scale.set(1.38,0.82,1),Mt.position.set(0,0.1,-36-V*48),Zt.add(Mt),ai.push({mesh:Mt,mat:k,phase:V*0.9})}let U=uU(),Wn=420,ge=new Float32Array(Wn*3),Je=new Float32Array(Wn*3),pt=new Kt;for(let V=0;V<Wn;V++)ge[V*3]=(Math.random()-0.5)*240,ge[V*3+1]=Math.random()*100-20,ge[V*3+2]=-Math.random()*380+6,pt.setHSL(0.52+Math.random()*0.42,0.65,0.72+Math.random()*0.22),Je[V*3]=pt.r,Je[V*3+1]=pt.g,Je[V*3+2]=pt.b;let Se=new _n;Se.setAttribute("position",new Ln(ge,3)),Se.setAttribute("color",new Ln(Je,3));let Bt=new Yr({size:1.15,map:U,transparent:!0,opacity:0.75,depthWrite:!1,vertexColors:!0}),Wt=new Dl(Se,Bt);Y.add(Wt);let $e=300,w=new Float32Array($e*3),b=new Float32Array($e*3),B=new Float32Array($e);for(let V=0;V<$e;V++)w[V*3]=(Math.random()-0.5)*34,w[V*3+1]=-2+Math.random()*18,w[V*3+2]=-Math.random()*270+6,pt.setHSL(Math.random(),0.8,0.68),b[V*3]=pt.r,b[V*3+1]=pt.g,b[V*3+2]=pt.b,B[V]=0.75+Math.random()*0.5;let st=new _n;st.setAttribute("position",new Ln(w,3)),st.setAttribute("color",new Ln(b,3));let nt=new Yr({size:0.5,map:U,transparent:!0,opacity:0.5,depthWrite:!1,vertexColors:!0,blending:wl}),ut=new Dl(st,nt);Y.add(ut);let mt=[],W=new nr({color:58879}),K=new nr({color:16756768});function ft(V,k){let Mt=new cn,Gt=k?K:W,Ot=k?0.55:0.3,re=new ne(new Gn(29.6,Ot,Ot),Gt);re.position.y=8.55;let _e=new ne(new Gn(29.6,Ot,Ot),Gt);_e.position.y=-8.55;let ee=new ne(new Gn(Ot,17.4,Ot),Gt);ee.position.x=-14.8;let Oe=new ne(new Gn(Ot,17.4,Ot),Gt);return Oe.position.x=14.8,Mt.add(re,_e,ee,Oe),Mt.position.set(0,6.4-si,V),Zt.add(Mt),{group:Mt,passed:!1}}for(let V=0;V<6;V++)mt.push(ft(-48-V*72,V===3));let N=[];function J(V,k,Mt){let Gt=Math.abs(Mt)/Math.max(oi,1),Ot=P*Math.sin(I+lt*Gt),re=V,_e=k-si,ee=Math.cos(-Ot),Oe=Math.sin(-Ot);return{ax:re*ee-_e*Oe,ay:re*Oe+_e*ee}}function X(V,k){let Mt=Math.floor(Math.random()*Vd.length),Gt=Vd[Mt]??Vd[0];if(!Gt)return;let Ot=Gt.build(),re=[];Ot.traverse((Ze)=>{if(Ze instanceof ne)(Array.isArray(Ze.material)?Ze.material:[Ze.material]).forEach((ue)=>{if(ue instanceof ga)ue.transparent=!0,ue.opacity=0,re.push(ue)})});let _e=0.72+Math.random()*0.32,ee,Oe;if(k?.targetX!==void 0&&k?.targetY!==void 0){let Ze=J(Un(k.targetX,-10.5,10.5),Un(k.targetY,1.2,11),V);ee=Ze.ax,Oe=Ze.ay}else{ee=(Math.random()*2-1)*10.5,Oe=1.2+Math.random()*9.8-si;let Ze=N[N.length-1];if(Ze&&Math.abs(Ze.ax-ee)<4.5&&Math.abs(Ze.ay-Oe)<4.5)ee=ee>0?ee-7:ee+7}Ot.position.set(ee,si+Oe,V),Ot.rotation.y=Math.random()*Math.PI*2,Ot.scale.setScalar(0.15),Y.add(Ot);let un=new Md(new Eu({map:U,color:Math.random()<0.5?58879:10316799,transparent:!0,opacity:0,depthWrite:!1,blending:wl}));un.scale.setScalar(Gt.radius*_e*4.6),un.position.copy(Ot.position),Y.add(un),N.push({group:Ot,glow:un,mats:re,t:0,radius:Gt.radius*_e,label:Gt.label,passed:!1,spin:(Math.random()-0.5)*0.26,baseScale:_e,wobbleSeed:Math.random()*100,ax:ee,ay:Oe})}let at=0,rt=5.5,gt=0;function It(V){gt++;let k=Math.random();if(k<0.24){let pe=Un(xt.x,-7.5,7.5),ue=Un(xt.y,2.6,10),ui=[[pe,ue],[pe-7.5,ue],[pe+7.5,ue],[pe,ue-4.4],[pe,ue+4.4]];if(Xn>=3){let ts=ue<=si?4.4:-4.4;ui.push([pe-7.5,ue+ts],[pe+7.5,ue-ts])}ui.forEach(([ts,or],Qt)=>{X(V-Qt%3*8,{targetX:ts+sr()*1.3,targetY:or+sr()*1.1})}),at=pe+(pe<=0?7.5:-7.5),rt=ue+(ue<=si?4.4:-4.4);return}if(k<0.44){let pe=Math.random()*Math.PI*2,ue=5+Math.min(3,Xn-1);X(V,{targetX:xt.x+sr()*2,targetY:xt.y+sr()*2});for(let ui=0;ui<ue;ui++){let ts=pe+(ui+1)/(ue+1)*Math.PI*2;X(V-Math.random()*16,{targetX:xt.x+Math.cos(ts)*7.2,targetY:xt.y+Math.sin(ts)*4.6})}at=xt.x+Math.cos(pe)*7.2,rt=xt.y+Math.sin(pe)*4.6;return}let Mt=[-10,-5,0,5,10],Gt=[1.9,6.1,10.3],Ot=0,re=6.1,_e=-1/0;for(let pe of Mt)for(let ue of Gt){let ui=Math.hypot(pe-xt.x,ue-xt.y)*0.9+Math.hypot(pe-at,ue-rt)*0.55+Math.random()*9;if(ui>_e)_e=ui,Ot=pe,re=ue}let ee=[];for(let pe of Mt)for(let ue of Gt){if(pe===Ot&&ue===re)continue;ee.push([pe,ue])}ee.sort((pe,ue)=>Math.hypot(pe[0]-xt.x,pe[1]-xt.y)-Math.hypot(ue[0]-xt.x,ue[1]-xt.y));let Oe=Un(4+Math.floor((Xn-1)*0.7)+Math.min(2,Math.floor(li/2500))+(Math.random()<0.5?1:0),4,10),un=ee.slice(0,2),Ze=ee.slice(2);for(let pe=Ze.length-1;pe>0;pe--){let ue=Math.floor(Math.random()*(pe+1)),ui=Ze[pe];Ze[pe]=Ze[ue],Ze[ue]=ui}un.push(...Ze.slice(0,Math.max(0,Oe-2)));for(let[pe,ue]of un)X(V-Math.random()*15,{targetX:pe+sr()*1.2,targetY:ue+sr()*1});at=Ot,rt=re}function Lt(V){Y.remove(V.group),Y.remove(V.glow),V.group.traverse((k)=>{if(k instanceof ne)k.geometry.dispose(),(Array.isArray(k.material)?k.material:[k.material]).forEach((Gt)=>Gt.dispose())}),V.glow.material.dispose()}let yt=[];function Pt(V,k){let Gt=new Float32Array(270),Ot=new Float32Array(270);for(let ee=0;ee<90;ee++){Gt[ee*3]=V.x,Gt[ee*3+1]=V.y,Gt[ee*3+2]=V.z;let Oe=Math.random()*Math.PI*2,un=Math.acos(2*Math.random()-1),Ze=4+Math.random()*10;Ot[ee*3]=Math.sin(un)*Math.cos(Oe)*Ze,Ot[ee*3+1]=Math.sin(un)*Math.sin(Oe)*Ze,Ot[ee*3+2]=Math.cos(un)*Ze}let re=new _n;re.setAttribute("position",new Ln(Gt,3));let _e=new Dl(re,new Yr({size:0.55,map:U,transparent:!0,opacity:1,depthWrite:!1,color:k}));Y.add(_e),yt.push({points:_e,vel:Ot,life:1})}let Et=null,ht=null,se=null,Be=null;function ri(){try{if(!Et){let V=window.AudioContext||window.webkitAudioContext;if(!V)return;Et=new V,ht=Et.createGain(),ht.gain.value=m.current?0:0.9,ht.connect(Et.destination)}if(Et.state==="suspended")Et.resume()}catch{}}function eo(){if(!Et||!ht||se)return;try{se=Et.createOscillator(),se.type="sine",se.frequency.value=46;let V=Et.createBiquadFilter();V.type="lowpass",V.frequency.value=180,Be=Et.createGain(),Be.gain.value=0.022,se.connect(V),V.connect(Be),Be.connect(ht),se.start()}catch{}}function Pl(){try{se?.stop()}catch{}se=null,Be=null}function no(V,k,Mt,Gt,Ot){if(!Et||!ht)return;try{let re=Et.createOscillator(),_e=Et.createGain();re.type=Gt,re.frequency.setValueAtTime(V,Et.currentTime),re.frequency.exponentialRampToValueAtTime(Math.max(k,1),Et.currentTime+Mt),_e.gain.setValueAtTime(Ot,Et.currentTime),_e.gain.exponentialRampToValueAtTime(0.001,Et.currentTime+Mt),re.connect(_e),_e.connect(ht),re.start(),re.stop(Et.currentTime+Mt)}catch{}}function Fl(V,k,Mt){if(!Et||!ht)return;try{let Gt=Math.floor(Et.sampleRate*V),Ot=Et.createBuffer(1,Gt,Et.sampleRate),re=Ot.getChannelData(0);for(let un=0;un<Gt;un++)re[un]=(Math.random()*2-1)*(1-un/Gt);let _e=Et.createBufferSource();_e.buffer=Ot;let ee=Et.createBiquadFilter();ee.type="bandpass",ee.frequency.value=Mt;let Oe=Et.createGain();Oe.gain.value=k,_e.connect(ee),ee.connect(Oe),Oe.connect(ht),_e.start()}catch{}}function Os(){Fl(0.3,0.08,700)}function Bl(){no(523,523,0.16,"sine",0.04),setTimeout(()=>no(784,784,0.24,"sine",0.04),140)}function Pu(){Fl(0.6,0.32,200),no(140,40,0.6,"sine",0.22)}let fs=window.matchMedia("(prefers-reduced-motion: reduce)").matches,xt={x:0,y:5.5,vx:0,vy:0},oi=0,li=0,Ji=0,Xn=1,ar=0,rr=0,ds=0,ji=0,zl=0,io=!1,E=null,L=0,G=0,I=0,P=0,lt=0.26,wt=new oy(0),dt=new oy(5.5),_t=0,Ct=window.innerWidth<window.innerHeight?94:72,Ht=0,te=0;function At(V,k=1600){if(a(V),E)clearTimeout(E);E=setTimeout(()=>a(""),k)}function ae(){for(let V of[...N])Lt(V);N.length=0,xt.x=0,xt.y=5.5,xt.vx=0,xt.vy=0,oi=30,li=0,Ji=0,Xn=1,ar=0,rr=0,ds=0,io=!1,L=0,G=0,I=0,P=0,lt=0.26,at=0,rt=5.5,gt=0,wt.snap(0),dt.snap(5.5),_t=0,Ht=0,te=0,R.current.mouseTarget=null,R.current.mode="keys",R.current.keys.clear(),R.current.btn={left:!1,right:!1,up:!1,down:!1},R.current.nudgeX=0,R.current.nudgeY=0,R.current.dragVX=0,R.current.dragVY=0;for(let V=0;V<4;V++)It(-88-V*42);i({score:0,section:1,speed:Math.round(oi*3.6),distance:0}),S(null)}function qe(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(ri(),ht&&Et)ht.gain.value=m.current?0:0.9;ae(),h.current="playing",e("playing"),eo(),At("SECTION 1 — KEEP MOVING",1400)}function we(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(h.current==="playing")h.current="paused",e("paused"),Pl();else if(h.current==="paused")ri(),h.current="playing",e("playing"),eo()}H.current={start:qe,togglePause:we};function Ee(V){let k=R.current;if(k.mode==="mouse"&&k.mouseTarget){let _e=Un((k.mouseTarget.x-xt.x)*4.2,-24,24),ee=Un((k.mouseTarget.y-xt.y)*4.2,-24,24);xt.vx=va(xt.vx,_e,6.5,V),xt.vy=va(xt.vy,ee,6.5,V)}else{if(k.keys.has("a")||k.keys.has("arrowleft")||k.btn.left)xt.vx-=82*V;if(k.keys.has("d")||k.keys.has("arrowright")||k.btn.right)xt.vx+=82*V;if(k.keys.has("w")||k.keys.has("arrowup")||k.btn.up)xt.vy+=82*V;if(k.keys.has("s")||k.keys.has("arrowdown")||k.btn.down)xt.vy-=82*V;xt.vx*=Math.exp(-2.9*V),xt.vy*=Math.exp(-2.9*V)}xt.vx+=Un(k.dragVX,-26,26),xt.vy+=Un(k.dragVY,-26,26),k.dragVX=0,k.dragVY=0;let Mt=1-Math.exp(-16*V);if(xt.x+=k.nudgeX*Mt,xt.y+=k.nudgeY*Mt,k.nudgeX*=1-Mt,k.nudgeY*=1-Mt,Math.abs(k.nudgeX)<0.001)k.nudgeX=0;if(Math.abs(k.nudgeY)<0.001)k.nudgeY=0;let Gt=xt.x,Ot=xt.y-si,re=Math.hypot(Gt,Ot);if(re>0.01&&h.current==="playing"){let _e=Un((Math.abs(Gt)-6.5)/6,0,1),ee=Un((Math.abs(Ot)-2.8)/3.1,0,1),Oe=Math.max(_e,ee),un=G*re*Oe*Oe;xt.x+=-Ot/re*un*V,xt.y+=Gt/re*un*V}if(xt.x+=xt.vx*V,xt.y+=xt.vy*V,xt.x<-Li.x)xt.x=-Li.x,xt.vx=Math.abs(xt.vx)*0.18;if(xt.x>Li.x)xt.x=Li.x,xt.vx=-Math.abs(xt.vx)*0.18;if(xt.y<Li.yMin)xt.y=Li.yMin,xt.vy=Math.abs(xt.vy)*0.18;if(xt.y>Li.yMax)xt.y=Li.yMax,xt.vy=-Math.abs(xt.vy)*0.18}function Tn(V){Pt(V.group.position.clone(),16734762),Pt(Nt(),58879),Pu(),Pl(),ds=fs?0.08:0.32,c(!0),setTimeout(()=>c(!1),160),h.current="over",e("over");let k=Math.floor(li)+Ji;if(i({score:k,section:Xn,speed:0,distance:Math.floor(li)}),!io&&k>0)io=!0,O.current({score:k,distance:Math.floor(li),section:Xn});else if(k<=0)S({score:0,distance:0,section:1,isBest:!1})}function Nt(){return new F(xt.x,xt.y,0)}let wn=(V)=>{let Mt={ArrowLeft:"arrowleft",ArrowRight:"arrowright",ArrowUp:"arrowup",ArrowDown:"arrowdown",KeyA:"a",KeyD:"d",KeyW:"w",KeyS:"s",Space:" ",Enter:"enter",KeyP:"p"}[V.code];if(Mt)return Mt;let Gt=V.key.toLowerCase();return{left:"arrowleft",right:"arrowright",up:"arrowup",down:"arrowdown",spacebar:" "}[Gt]??Gt},ve=["a","d","w","s","arrowup","arrowdown","arrowleft","arrowright"],ps=(V)=>{let k=wn(V);if(k.startsWith("arrow")||k===" ")V.preventDefault(),V.stopPropagation();if(R.current.keys.add(k),ve.includes(k)){if(R.current.mode="keys",!V.repeat&&h.current!=="paused"&&h.current!=="over"){let Mt=R.current;if(k==="a"||k==="arrowleft")Mt.nudgeX-=0.55,Mt.dragVX-=2.6;if(k==="d"||k==="arrowright")Mt.nudgeX+=0.55,Mt.dragVX+=2.6;if(k==="w"||k==="arrowup")Mt.nudgeY+=0.55,Mt.dragVY+=2.6;if(k==="s"||k==="arrowdown")Mt.nudgeY-=0.55,Mt.dragVY-=2.6}}if(k===" "&&h.current!=="playing")qe();if(k==="p")we();if(k==="enter"&&h.current!=="playing")qe()},vn=(V)=>{R.current.keys.delete(wn(V))};window.addEventListener("keydown",ps,!0),window.addEventListener("keyup",vn,!0);function so(){let V=et.clientHeight||window.innerHeight;return 30*Math.tan(Nv.degToRad(Dt.fov)/2)/Math.max(V,1)*1.25}function $i(V,k){let Mt=so();R.current.mode="drag",R.current.nudgeX+=V*Mt,R.current.nudgeY+=-k*Mt,R.current.dragVX+=V*Mt*3,R.current.dragVY+=-k*Mt*3}let ms=(V)=>V instanceof Element&&V.closest("button")!=null,qt=null,Ye=0,An=0,ze=(V)=>{if(ri(),ms(V.target)||qt==="touch")return;qt="pointer",Ye=V.clientX,An=V.clientY},rn=(V)=>{if(qt==="pointer"){let k=V.clientX-Ye,Mt=V.clientY-An;Ye=V.clientX,An=V.clientY,$i(k,Mt);return}if(V.pointerType==="mouse"&&V.buttons===0&&h.current==="playing"){let k=et.clientWidth||window.innerWidth,Mt=et.clientHeight||window.innerHeight,Gt=V.clientX/Math.max(k,1)*2-1,Ot=-(V.clientY/Math.max(Mt,1)*2-1);R.current.mouseTarget={x:Un(Gt*Li.x*1.05,-Li.x,Li.x),y:Un(si+Ot*5.6,Li.yMin,Li.yMax)},R.current.mode="mouse"}},ci=()=>{if(qt==="pointer")qt=null};window.addEventListener("pointerdown",ze),window.addEventListener("pointermove",rn),window.addEventListener("pointerup",ci),window.addEventListener("pointercancel",ci);let ya=null,ly=(V)=>{if(ri(),qt!==null||ms(V.target))return;let k=V.changedTouches[0];if(!k)return;qt="touch",ya=k.identifier,Ye=k.clientX,An=k.clientY},cy=(V)=>{if(qt!=="touch")return;for(let k=0;k<V.changedTouches.length;k++){let Mt=V.changedTouches[k];if(!Mt||Mt.identifier!==ya)continue;if(h.current==="playing")V.preventDefault();$i(Mt.clientX-Ye,Mt.clientY-An),Ye=Mt.clientX,An=Mt.clientY}},Fu=(V)=>{if(qt!=="touch")return;for(let k=0;k<V.changedTouches.length;k++)if(V.changedTouches[k]?.identifier===ya)qt=null,ya=null};window.addEventListener("touchstart",ly,{passive:!0}),window.addEventListener("touchmove",cy,{passive:!1}),window.addEventListener("touchend",Fu),window.addEventListener("touchcancel",Fu);let uy=()=>{qt=null,ya=null,R.current.keys.clear(),R.current.btn={left:!1,right:!1,up:!1,down:!1}};window.addEventListener("blur",uy);let hy=(V)=>{p(V.message||"Something glitched in the render loop.")};window.addEventListener("error",hy);function fy(){let V=et.clientWidth||window.innerWidth,k=et.clientHeight||window.innerHeight;vt.setSize(V,k),Dt.aspect=V/k,Dt.updateProjectionMatrix()}fy();let dy=new ResizeObserver(fy);if(dy.observe(et),document.fonts)document.fonts.load("700 20px Orbitron").catch(()=>{return});X(-110),X(-190);let qd=0,py=performance.now();function my(V){try{let k=Math.min((V-py)/1000,0.05);py=V,ji+=k;let Mt=h.current,Gt=Mt==="playing",Ot=Gt?oi:Mt==="ready"?11:Mt==="over"?oi*0.1:0,re=fs?0.72:0.72+Math.sin(ji*0.055)*0.13;if(Xe.uTime.value=fs?0:ji,ot.setHSL(re,0.7,0.032),Rt.color.setHSL(re,0.65,0.045),Mn.color.setHSL((re-0.18+1)%1,0.75,0.32),Vn.color.setHSL((re+0.12)%1,0.7,0.3),En.color.setHSL((re-0.2+1)%1,0.85,0.42),W.color.setHSL((re-0.2+1)%1,0.9,0.55),K.color.setHSL(0.09+Math.sin(ji*0.055)*0.03,0.95,0.55),Xt.color.setHSL((re-0.1+1)%1,0.85,0.6),Bt.opacity=0.62+Math.sin(ji*0.7)*0.14,nt.opacity=0.42+Math.sin(ji*0.9+1.7)*0.12,Gt){let Qt=Math.min(0.13+li*0.000055+(Xn-1)*0.028,0.33)*(fs?0.4:1);P=va(P,Qt,0.2,k),lt=Math.min(0.26+(Xn-1)*0.02,0.42),I+=lt*k}else if(Mt==="ready")P=va(P,fs?0:0.045,0.4,k),lt=0.22,I+=lt*k;L=P*Math.sin(I),G=P*Math.cos(I)*lt,Zt.rotation.z=L;let _e=Math.cos(L),ee=Math.sin(L);if(Gt){oi=Math.min(30+li*0.009+(Xn-1)*1.6,78),li+=Ot*k*1.7,rr+=Ot*k,ar+=Ot*k;let Qt=Math.floor(li/cU)+1;if(Qt!==Xn)Xn=Qt,At(`SECTION ${Xn} — FASTER`),Bl(),Ji+=100;let Tt=Math.max(0.95,1.45-Xn*0.04);if(ar>oi*Tt){if(ar=0,It(gT),Math.random()<0.4)X(gT-30,{targetX:xt.x+sr()*5,targetY:xt.y+sr()*5})}if(Ee(k),se&&Be&&Et)se.frequency.value=42+oi*0.45,Be.gain.value=0.018+oi/78*0.016;if(zl+=k,zl>0.12)zl=0,i({score:Math.floor(li)+Ji,section:Xn,speed:Math.round(oi*3.6),distance:Math.floor(li)})}else if(Mt==="ready")Ee(k);let Oe=Dt.aspect||1,Ze=(Oe>=1.2?72:Oe<=0.6?94:72+(1.2-Oe)*36.7)+(Gt?Un((oi-30)/48,0,1)*7:0);if(Ct=va(Ct,Ze,1.6,k),Math.abs(Dt.fov-Ct)>0.01)Dt.fov=Ct,Dt.updateProjectionMatrix();bt.position.x=wt.update(xt.x,0.09,k),bt.position.y=dt.update(xt.y,0.09,k),bt.position.z=ye,Ht=va(Ht,Un(-xt.vx*0.0075,-0.22,0.22),5,k),te=va(te,Un(xt.vy*0.005,-0.16,0.16),5,k),_t=va(_t,Gt||Mt==="ready"?Un(-xt.vx*0.011-G*0.2,-0.38,0.38):0,4.5,k);let pe=0,ue=0,ui=0;if(ds>0)ds=Math.max(0,ds-k*1.1),pe=(Math.random()-0.5)*ds*0.5,ue=(Math.random()-0.5)*ds*0.5,ui=(Math.random()-0.5)*ds*0.08;bt.position.x+=pe,bt.position.y+=ue,Dt.rotation.set(te,Ht,_t+ui),bn.position.z=rr%3,Ge.position.z=rr%3;let ts=Se.getAttribute("position");for(let Qt=0;Qt<Wn;Qt++){let Tt=ts.getZ(Qt)+Ot*k*0.32;if(Tt>6)Tt-=386;ts.setZ(Qt,Tt)}ts.needsUpdate=!0;let or=st.getAttribute("position");for(let Qt=0;Qt<$e;Qt++){let Tt=or.getZ(Qt)+Ot*k*(B[Qt]??1);if(Tt>6)Tt-=276,or.setX(Qt,(Math.random()-0.5)*34),or.setY(Qt,-2+Math.random()*18);or.setZ(Qt,Tt)}or.needsUpdate=!0;for(let Qt of ai){if(Qt.mesh.position.z+=Ot*k,Qt.mesh.position.z>10)Qt.mesh.position.z-=384;let Tt=fs?1:1+Math.sin(ji*1.5+Qt.phase)*0.035;Qt.mesh.scale.set(1.38*Tt,0.82*Tt,1),Qt.mat.color.setHSL((re-0.08+Qt.phase*0.03+1)%1,0.9,0.58),Qt.mat.opacity=0.2+(fs?0:Math.sin(ji*1.5+Qt.phase)*0.08)}for(let Qt of mt)if(Qt.group.position.z+=Ot*k,Qt.group.position.z>12.5)Qt.group.position.z-=432,Qt.passed=!1;for(let Qt=N.length-1;Qt>=0;Qt--){let Tt=N[Qt];if(!Tt)continue;Tt.group.position.z+=Ot*k,Tt.group.rotation.y+=Tt.spin*k;{let Ie=Math.sin(ji*0.85+Tt.wobbleSeed)*0.18;Tt.group.position.x=Tt.ax*_e-(Tt.ay+Ie*0.2)*ee,Tt.group.position.y=si+Tt.ax*ee+(Tt.ay+Ie*0.2)*_e}if(Tt.glow.position.copy(Tt.group.position),Tt.t<1){Tt.t=Math.min(1,Tt.t+k/2.4);let Ie=Tt.t,Ui=1-Math.pow(1-Ie,3);Tt.group.scale.setScalar(Tt.baseScale*(0.22+0.78*Ui)),Tt.mats.forEach((Bu)=>{Bu.opacity=Ui});let Yd=Tt.glow.material;if(Yd.opacity=0.4*Math.sin(Math.min(Ie*1.1,1)*Math.PI),Tt.glow.scale.setScalar(Tt.radius*(5.2-1.6*Ui)),Tt.t>=1)Tt.mats.forEach((Bu)=>{Bu.opacity=1,Bu.transparent=!1})}else{let Ie=Tt.glow.material;Ie.opacity=va(Ie.opacity,0.05,2,k),Tt.glow.scale.setScalar(Tt.radius*3.6)}let yi=Tt.group.position.z;if(yi>-1.8){let Ie=Un(1-(yi+1.8)/2.2,0,1);Tt.mats.forEach((Ui)=>{Ui.transparent=!0,Ui.opacity=Ie}),Tt.glow.material.opacity*=Ie}if(Gt&&!Tt.passed&&yi>1.4){Tt.passed=!0;let Ie=Tt.group.position.x-xt.x,Ui=Tt.group.position.y-xt.y;if(Math.sqrt(Ie*Ie+Ui*Ui)<Tt.radius+2.4)Ji+=50,o(Date.now()),Os()}if(Gt&&yi>-2.6&&yi<2.6&&Tt.t>0.55){let Ie=Tt.group.position.x-xt.x,Ui=Tt.group.position.y-xt.y;if(Math.sqrt(Ie*Ie+Ui*Ui)<Tt.radius*0.86+0.65)Tn(Tt)}if(yi>2.6)Lt(Tt),N.splice(Qt,1)}for(let Qt=yt.length-1;Qt>=0;Qt--){let Tt=yt[Qt];if(!Tt)continue;Tt.life-=k*1.1;let yi=Tt.points.geometry.getAttribute("position");for(let Ie=0;Ie<yi.count;Ie++)yi.setXYZ(Ie,yi.getX(Ie)+(Tt.vel[Ie*3]??0)*k,yi.getY(Ie)+(Tt.vel[Ie*3+1]??0)*k,yi.getZ(Ie)+(Tt.vel[Ie*3+2]??0)*k+Ot*k);if(yi.needsUpdate=!0,Tt.points.material.opacity=Math.max(Tt.life,0),Tt.life<=0)Y.remove(Tt.points),Tt.points.geometry.dispose(),Tt.points.material.dispose(),yt.splice(Qt,1)}vt.render(Y,Dt)}catch(k){p(k instanceof Error?k.message:"Render loop error.")}finally{qd=requestAnimationFrame(my)}}return qd=requestAnimationFrame(my),()=>{if(cancelAnimationFrame(qd),dy.disconnect(),window.removeEventListener("keydown",ps,!0),window.removeEventListener("keyup",vn,!0),window.removeEventListener("error",hy),window.removeEventListener("pointerdown",ze),window.removeEventListener("pointermove",rn),window.removeEventListener("pointerup",ci),window.removeEventListener("pointercancel",ci),window.removeEventListener("touchstart",ly),window.removeEventListener("touchmove",cy),window.removeEventListener("touchend",Fu),window.removeEventListener("touchcancel",Fu),window.removeEventListener("blur",uy),Pl(),E)clearTimeout(E);for(let V of[...N])Lt(V);if(vt.dispose(),vt.domElement.parentElement===et)et.removeChild(vt.domElement)}},[]),_i(()=>{},[f]);let ct=Math.max(A,y?.isBest?y.score:0),Z=r>0&&Date.now()-r<900;return xe("div",{className:"game-no-select fixed inset-0 overflow-hidden bg-[#05060f] text-[#eef6ff]",style:{height:"100dvh"},children:[Ut("div",{ref:g,className:"absolute inset-0 cursor-crosshair","aria-label":"Flight view — move mouse, drag, or use WASD to steer",role:"img"}),Ut("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse at center, transparent 52%, rgba(2,4,16,0.55) 100%)"}}),l&&Ut("div",{className:"pointer-events-none absolute inset-0 bg-[#ff2a2a]/20"}),t==="playing"&&xe("div",{className:"pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2","aria-hidden":"true",children:[Ut("div",{className:"h-5 w-5 rounded-full border border-white/35"}),Ut("div",{className:"absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70"})]}),Z&&Ut("div",{className:"pointer-events-none absolute inset-0 border-2 border-[#ffb020]/35"}),xe("div",{className:"pointer-events-none absolute inset-x-0 top-0 pt-safe",children:[xe("div",{className:"flex items-start justify-between gap-2 px-3 pt-2 sm:px-5",children:[xe("div",{className:"min-w-[92px] bg-[#0e1226]/80 px-3 py-1.5 backdrop-blur-sm border border-[#1e2a4a]",children:[Ut("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SCORE"}),Ut("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:n.score.toLocaleString()}),xe("div",{className:"mt-0.5 text-[10px] text-[#8b9bb4] tabular-nums",children:["BEST ",ct.toLocaleString()]})]}),Ut("div",{className:"flex flex-col items-center",children:xe("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-center backdrop-blur-sm border border-[#1e2a4a]",children:[Ut("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SECTION"}),Ut("div",{className:"font-display text-xl font-bold leading-none text-[#00e5ff] tabular-nums",children:n.section})]})}),xe("div",{className:"flex min-w-[92px] flex-col items-end gap-1.5",children:[xe("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-right backdrop-blur-sm border border-[#1e2a4a]",children:[Ut("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"VELOCITY"}),xe("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:[t==="playing"?n.speed:0,Ut("span",{className:"ml-1 text-[10px] text-[#8b9bb4]",children:"KM/H"})]})]}),xe("div",{className:"flex gap-1.5",children:[Ut("button",{type:"button","aria-label":f?"Unmute sound":"Mute sound",onClick:()=>d((q)=>!q),className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:f?"\uD83D\uDD07":"\uD83D\uDD0A"}),(t==="playing"||t==="paused")&&Ut("button",{type:"button","aria-label":t==="paused"?"Resume game":"Pause game",onClick:D,className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:t==="paused"?"▶":"❚❚"})]})]})]}),s&&Ut("div",{className:"mt-2 text-center",children:Ut("span",{className:"font-display inline-block bg-[#05060f]/70 px-4 py-1.5 text-sm font-bold tracking-[0.22em] text-[#ffb020]",children:s})})]}),t==="playing"&&Ut("div",{className:"absolute bottom-0 left-0 z-30 pb-safe",children:xe("div",{className:"grid grid-cols-3 gap-1.5 p-3",style:{width:184},children:[Ut("div",{}),Ut(Wd,{label:"Move up",glyph:"▲",onPress:()=>z("up"),onRelease:()=>Q("up",!1)}),Ut("div",{}),Ut(Wd,{label:"Move left",glyph:"◀",onPress:()=>z("left"),onRelease:()=>Q("left",!1)}),Ut(Wd,{label:"Move down",glyph:"▼",onPress:()=>z("down"),onRelease:()=>Q("down",!1)}),Ut(Wd,{label:"Move right",glyph:"▶",onPress:()=>z("right"),onRelease:()=>Q("right",!1)})]})}),t==="playing"&&Ut("div",{className:"pointer-events-none absolute bottom-0 right-0 hidden pb-safe sm:block",children:Ut("p",{className:"p-4 text-[11px] tracking-wider text-[#8b9bb4]",children:"MOUSE · DRAG · WASD / ARROWS TO STEER"})}),t==="ready"&&Ut("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:xe("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#00e5ff]/35 bg-[#05060f]/88 px-5 py-4 backdrop-blur-md",children:[xe("h1",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-white",children:["MINEFIELD ",Ut("span",{className:"text-[#00e5ff]",children:"FLYER"})]}),Ut("p",{className:"mt-2 text-center text-[13px] leading-snug text-[#b8c7de]",children:"A fast psychedelic flight through an endless field of materializing junk — giant chairs, yetis, mega semiconductors. Waves of objects fade in around your lane with one way through, and the speed keeps climbing. Keep moving — one hit ends the run."}),Ut("button",{type:"button","aria-label":"Start flight",onClick:j,className:"font-display mt-3.5 w-full bg-[#00e5ff] py-3 text-base font-bold tracking-[0.2em] text-[#04121a] active:bg-[#7df3ff]",children:"▶ START FLIGHT"}),Ut("p",{className:"mt-2.5 text-center text-[11px] text-[#8b9bb4]",children:"Move your mouse, drag, WASD / arrow keys, or the on-screen pad to steer · Near misses +50 · Section clear +100"}),A>0&&xe("p",{className:"font-display mt-1.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",A.toLocaleString()]}),v.length>0&&xe("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Ut("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Ut("ul",{className:"mt-1 space-y-0.5",children:v.slice(0,3).map((q,et)=>xe("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[xe("span",{children:["#",et+1," · Section ",q.section]}),Ut("span",{className:"font-display font-bold",children:q.score.toLocaleString()})]},q.id))})]})]})}),t==="paused"&&Ut("div",{className:"absolute inset-0 flex items-center justify-center bg-[#05060f]/60",children:xe("div",{className:"w-[min(88vw,320px)] border border-[#1e2a4a] bg-[#05060f]/92 px-5 py-5 text-center backdrop-blur-md",children:[Ut("p",{className:"font-display text-xl font-bold tracking-[0.2em]",children:"PAUSED"}),Ut("button",{type:"button","aria-label":"Resume flight",onClick:D,className:"font-display mt-4 w-full bg-[#00e5ff] py-3 font-bold tracking-[0.18em] text-[#04121a]",children:"▶ RESUME"}),Ut("button",{type:"button","aria-label":"Restart run",onClick:j,className:"font-display mt-2 w-full border border-[#1e2a4a] py-3 font-bold tracking-[0.18em] text-[#cfe6ff]",children:"RESTART RUN"})]})}),t==="over"&&Ut("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:xe("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#ff2a6d]/45 bg-[#05060f]/90 px-5 py-4 backdrop-blur-md",children:[Ut("h2",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-[#ff2a6d]",children:"WRECKED"}),y?.isBest&&Ut("p",{className:"font-display mt-1 text-center text-sm font-bold tracking-[0.2em] text-[#ffb020]",children:"★ NEW HIGH SCORE ★"}),xe("div",{className:"mt-3 grid grid-cols-3 gap-2 text-center",children:[xe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ut("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SCORE"}),Ut("div",{className:"font-display text-lg font-bold tabular-nums",children:(y?.score??n.score).toLocaleString()})]}),xe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ut("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"DISTANCE"}),xe("div",{className:"font-display text-lg font-bold tabular-nums",children:[(y?.distance??n.distance).toLocaleString(),"m"]})]}),xe("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ut("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SECTION"}),Ut("div",{className:"font-display text-lg font-bold tabular-nums",children:y?.section??n.section})]})]}),ct>0&&xe("p",{className:"font-display mt-2.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",ct.toLocaleString()]}),Ut("button",{type:"button","aria-label":"Fly again",onClick:j,className:"font-display mt-3.5 w-full bg-[#ff2a6d] py-3 text-base font-bold tracking-[0.2em] text-white active:bg-[#ff5c8f]",children:"↻ FLY AGAIN"}),v.length>0&&xe("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Ut("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Ut("ul",{className:"mt-1 space-y-0.5",children:v.slice(0,5).map((q,et)=>xe("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[xe("span",{children:["#",et+1," · Section ",q.section," · ",q.distance.toLocaleString(),"m"]}),Ut("span",{className:"font-display font-bold",children:q.score.toLocaleString()})]},q.id))})]})]})}),u&&xe("div",{className:"absolute inset-x-3 top-20 border border-[#ff2a6d] bg-[#2a0a18]/95 px-4 py-3 text-sm text-white",role:"alert",children:[u,Ut("button",{type:"button","aria-label":"Dismiss error",onClick:()=>p(""),className:"ml-3 underline",children:"Dismiss"})]})]})}var _T=document.querySelector("[data-generated-space-root]");if(!_T)throw Error("missing generated space root element");n0(_T).render(Ut(rp,{children:Ut(cp,{client:ti,children:Ut("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:Ut(yT,{})})})}));
