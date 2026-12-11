var lT=Object.defineProperty;var cT=(t,e,n)=>{for(var i in e)lT(t,i,{get:e[i],set:n[i],enumerable:!0,configurable:!0})};var dr={};cT(dr,{unstable_now:()=>es,unstable_IdlePriority:()=>qu,unstable_ImmediatePriority:()=>Yu,unstable_LowPriority:()=>Zu,unstable_NormalPriority:()=>pr,unstable_Profiling:()=>v_,unstable_UserBlockingPriority:()=>Qu,unstable_cancelCallback:()=>Ku,unstable_forceFrameRate:()=>__,unstable_getCurrentPriorityLevel:()=>Ju,unstable_next:()=>x_,unstable_requestPaint:()=>ju,unstable_runWithPriority:()=>S_,unstable_scheduleCallback:()=>mr,unstable_shouldYield:()=>$u,unstable_wrapCallback:()=>b_},{unstable_now:(aP)=>es=aP,unstable_IdlePriority:(aP)=>qu=aP,unstable_ImmediatePriority:(aP)=>Yu=aP,unstable_LowPriority:(aP)=>Zu=aP,unstable_NormalPriority:(aP)=>pr=aP,unstable_Profiling:(aP)=>v_=aP,unstable_UserBlockingPriority:(aP)=>Qu=aP,unstable_cancelCallback:(aP)=>Ku=aP,unstable_forceFrameRate:(aP)=>__=aP,unstable_getCurrentPriorityLevel:(aP)=>Ju=aP,unstable_next:(aP)=>x_=aP,unstable_requestPaint:(aP)=>ju=aP,unstable_runWithPriority:(aP)=>S_=aP,unstable_scheduleCallback:(aP)=>mr=aP,unstable_shouldYield:(aP)=>$u=aP,unstable_wrapCallback:(aP)=>b_=aP});var Ni=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var uT=class extends Ni{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},no=new uT;var hT={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},fT=class{#t=hT;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},hs=new fT;function av(t){setTimeout(t,0)}var Bd=typeof window>"u"||"Deno"in globalThis;function Je(){}function lv(t,e){return typeof t==="function"?t(e):t}function Il(t){return typeof t==="number"&&t>=0&&t!==1/0}function Nu(t,e){return Math.max(t+(e||0)-Date.now(),0)}function ts(t,e){return typeof t==="function"?t(e):t}function ni(t,e){return typeof t==="function"?t(e):t}function Du(t,e){let{type:n="all",exact:i,fetchStatus:s,predicate:a,queryKey:r,stale:o}=t;if(r){if(i){if(e.queryHash!==Pl(r,e.options))return!1}else if(!cr(e.queryKey,r))return!1}if(n!=="all"){let l=e.isActive();if(n==="active"&&!l)return!1;if(n==="inactive"&&l)return!1}if(typeof o==="boolean"&&e.isStale()!==o)return!1;if(s&&s!==e.state.fetchStatus)return!1;if(a&&!a(e))return!1;return!0}function Lu(t,e){let{exact:n,status:i,predicate:s,mutationKey:a}=t;if(a){if(!e.options.mutationKey)return!1;if(n){if(fs(e.options.mutationKey)!==fs(a))return!1}else if(!cr(e.options.mutationKey,a))return!1}if(i&&e.state.status!==i)return!1;if(s&&!s(e))return!1;return!0}function Pl(t,e){return(e?.queryKeyHashFn||fs)(t)}function fs(t){return JSON.stringify(t,(e,n)=>Fd(n)?Object.keys(n).sort().reduce((i,s)=>(i[s]=n[s],i),{}):n)}function cr(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>cr(t[n],e[n]));return!1}var dT=Object.prototype.hasOwnProperty;function zd(t,e,n=0){if(t===e)return t;if(n>500)return e;let i=rv(t)&&rv(e);if(!i&&!(Fd(t)&&Fd(e)))return e;let a=(i?t:Object.keys(t)).length,r=i?e:Object.keys(e),o=r.length,l=i?Array(o):{},c=0;for(let h=0;h<o;h++){let d=i?h:r[h],u=t[d],p=e[d];if(u===p){if(l[d]=u,i?h<a:dT.call(t,d))c++;continue}if(u===null||p===null||typeof u!=="object"||typeof p!=="object"){l[d]=p;continue}let v=zd(u,p,n+1);if(l[d]=v,v===u)c++}return a===o&&c===a?t:l}function io(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(let n in t)if(t[n]!==e[n])return!1;return!0}function rv(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Fd(t){if(!ov(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!ov(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function ov(t){return Object.prototype.toString.call(t)==="[object Object]"}function cv(t){return new Promise((e)=>{hs.setTimeout(e,t)})}function Fl(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return zd(t,e);return e}function uv(t,e,n=0){let i=[...t,e];return n&&i.length>n?i.slice(1):i}function hv(t,e,n=0){let i=[e,...t];return n&&i.length>n?i.slice(0,-1):i}var so=Symbol();function Uu(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===so)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function ao(t,e){if(typeof t==="function")return t(...e);return!!t}function fv(t,e,n){let i=!1,s;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(s??=e(),i)return s;if(i=!0,s.aborted)n();else s.addEventListener("abort",n,{once:!0});return s}}),t}var ds=(()=>{let t=()=>Bd;return{isServer(){return t()},setIsServer(e){t=e}}})();function Bl(){let t,e,n=new Promise((s,a)=>{t=s,e=a});n.status="pending",n.catch(()=>{});function i(s){Object.assign(n,s),delete n.resolve,delete n.reject}return n.resolve=(s)=>{i({status:"fulfilled",value:s}),t(s)},n.reject=(s)=>{i({status:"rejected",reason:s}),e(s)},n}var dv=av;function pT(){let t=[],e=0,n=(o)=>{o()},i=(o)=>{o()},s=dv,a=(o)=>{if(e)t.push(o);else s(()=>{n(o)})},r=()=>{let o=t;if(t=[],o.length)s(()=>{i(()=>{o.forEach((l)=>{n(l)})})})};return{batch:(o)=>{let l;e++;try{l=o()}finally{if(e--,!e)r()}return l},batchCalls:(o)=>(...l)=>{a(()=>{o(...l)})},schedule:a,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{i=o},setScheduler:(o)=>{s=o}}}var Te=pT();var mT=class extends Ni{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},ro=new mT;function gT(t){return Math.min(1000*2**t,30000)}function Hd(t){return(t??"online")==="online"?ro.isOnline():!0}var Ou=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function Iu(t){let e=!1,n=0,i,s=Bl(),a=()=>s.status!=="pending",r=(S)=>{if(!a()){let g=new Ou(S);u(g),t.onCancel?.(g)}},o=()=>{e=!0},l=()=>{e=!1},c=()=>no.isFocused()&&(t.networkMode==="always"||ro.isOnline())&&t.canRun(),h=()=>Hd(t.networkMode)&&t.canRun(),d=(S)=>{if(!a())i?.(),s.resolve(S)},u=(S)=>{if(!a())i?.(),s.reject(S)},p=()=>new Promise((S)=>{i=(g)=>{if(a()||c())S(g)},t.onPause?.()}).then(()=>{if(i=void 0,!a())t.onContinue?.()}),v=()=>{if(a())return;let S,g=n===0?t.initialPromise:void 0;try{S=g??t.fn()}catch(f){S=Promise.reject(f)}Promise.resolve(S).then(d).catch((f)=>{if(a())return;let m=t.retry??(ds.isServer()?0:3),_=t.retryDelay??gT,x=typeof _==="function"?_(n,f):_,T=m===!0||typeof m==="number"&&n<m||typeof m==="function"&&m(n,f);if(e||!T){u(f);return}n++,t.onFail?.(n,f),cv(x).then(()=>c()?void 0:p()).then(()=>{if(e)u(f);else v()})})};return{promise:s,status:()=>s.status,cancel:r,continue:()=>(i?.(),s),cancelRetry:o,continueRetry:l,canStart:h,start:()=>{if(h())v();else p().then(v);return s}}}var Pu=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Il(this.gcTime))this.#t=hs.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(ds.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)hs.clearTimeout(this.#t),this.#t=void 0}};function mv(t){return{onFetch:(e,n)=>{let i=e.options,s=e.fetchOptions?.meta?.fetchMore?.direction,a=e.state.data?.pages||[],r=e.state.data?.pageParams||[],o={pages:[],pageParams:[]},l=0,c=async()=>{let h=!1,d=(v)=>{fv(v,()=>e.signal,()=>h=!0)},u=Uu(e.options,e.fetchOptions),p=async(v,S,g)=>{if(h)return Promise.reject(e.signal.reason);if(S==null&&v.pages.length)return Promise.resolve(v);let m=(()=>{let A={client:e.client,queryKey:e.queryKey,pageParam:S,direction:g?"backward":"forward",meta:e.options.meta};return d(A),A})(),_=await u(m),{maxPages:x}=e.options,T=g?hv:uv;return{pages:T(v.pages,_,x),pageParams:T(v.pageParams,S,x)}};if(s&&a.length){let v=s==="backward",S=v?yT:pv,g={pages:a,pageParams:r},f=S(i,g);o=await p(g,f,v)}else{let v=t??a.length;do{let S=l===0?r[0]??i.initialPageParam:pv(i,o);if(l>0&&S==null)break;o=await p(o,S),l++}while(l<v)}return o};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function pv(t,{pages:e,pageParams:n}){let i=e.length-1;return e.length>0?t.getNextPageParam(e[i],e,n[i],n):void 0}function yT(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var vv=class extends Pu{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t){super();this.#r=!1,this.#o=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#a=t.client,this.#i=this.#a.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=yv(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#s?.promise}setOptions(t){if(this.options={...this.#o,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=yv(this.options);if(e.data!==void 0)this.setState(gv(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#i.remove(this)}setData(t,e){let n=Fl(this.state.data,t,this.options);return this.#l({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#l({type:"setState",state:t})}cancel(t){let e=this.#s?.promise;return this.#s?.cancel(t),e?e.then(Je).catch(Je):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>ni(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===so||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>ts(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!Nu(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#s?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#s?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#i.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#s)if(this.#r||this.#u())this.#s.cancel({revert:!0});else this.#s.cancelRetry();this.scheduleGc()}this.#i.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#u(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#l({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#s?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#s)return this.#s.continueRetry(),this.#s.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let l=this.observers.find((c)=>c.options.queryFn);if(l)this.setOptions(l.options)}let n=new AbortController,i=(l)=>{Object.defineProperty(l,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},s=()=>{let l=Uu(this.options,e),h=(()=>{let d={client:this.#a,queryKey:this.queryKey,meta:this.meta};return i(d),d})();if(this.#r=!1,this.options.persister)return this.options.persister(l,h,this);return l(h)},r=(()=>{let l={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#a,state:this.state,fetchFn:s};return i(l),l})();if((this.#t==="infinite"?mv(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#l({type:"fetch",meta:r.fetchOptions?.meta});this.#s=Iu({initialPromise:e?.initialPromise,fn:r.fetchFn,onCancel:(l)=>{if(l instanceof Ou&&l.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(l,c)=>{this.#l({type:"failed",failureCount:l,error:c})},onPause:()=>{this.#l({type:"pause"})},onContinue:()=>{this.#l({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let l=await this.#s.start();if(l===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(l),this.#i.config.onSuccess?.(l,this),this.#i.config.onSettled?.(l,this.state.error,this),l}catch(l){if(l instanceof Ou){if(l.silent)return this.#s.promise;else if(l.revert){if(this.state.data===void 0)throw l;return this.state.data}}throw this.#l({type:"error",error:l}),this.#i.config.onError?.(l,this),this.#i.config.onSettled?.(this.state.data,l,this),l}finally{this.scheduleGc()}}#l(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...Gd(n.data,this.options),fetchMeta:t.meta??null};case"success":let i={...n,...gv(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?i:void 0,i;case"error":let s=t.error;return{...n,error:s,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),Te.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#i.notify({query:this,type:"updated",action:t})})}};function Gd(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Hd(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function gv(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function yv(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,i=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?i??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var Vd=class extends Ni{constructor(t,e){super();this.options=e,this.#t=t,this.#r=null,this.#o=Bl(),this.bindMethods(),this.setOptions(e)}#t;#e=void 0;#n=void 0;#i=void 0;#a;#s;#o;#r;#u;#l;#p;#h;#f;#c;#m=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#e.addObserver(this),_v(this.#e,this.options))this.#d();else this.updateResult();this.#_()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return kd(this.#e,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return kd(this.#e,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#x(),this.#S(),this.#e.removeObserver(this)}setOptions(t){let e=this.options,n=this.#e;if(this.options=this.#t.defaultQueryOptions(t),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof ni(this.options.enabled,this.#e)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#b(),this.#e.setOptions(this.options),e._defaulted&&!io(this.options,e))this.#t.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#e,observer:this});let i=this.hasListeners();if(i&&xv(this.#e,n,this.options,e))this.#d();if(this.updateResult(),i&&(this.#e!==n||ni(this.options.enabled,this.#e)!==ni(e.enabled,this.#e)||ts(this.options.staleTime,this.#e)!==ts(e.staleTime,this.#e)))this.#g();let s=this.#y();if(i&&(this.#e!==n||ni(this.options.enabled,this.#e)!==ni(e.enabled,this.#e)||s!==this.#c))this.#v(s)}getOptimisticResult(t){let e=this.#t.getQueryCache().build(this.#t,t),n=this.createResult(e,t);if(_T(this,n))this.#i=n,this.#s=this.options,this.#a=this.#e.state;return n}getCurrentResult(){return this.#i}trackResult(t,e){return new Proxy(t,{get:(n,i)=>{if(this.trackProp(i),e?.(i),i==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(n,i)}})}trackProp(t){this.#m.add(t)}getCurrentQuery(){return this.#e}refetch({...t}={}){return this.fetch({...t})}fetchOptimistic(t){let e=this.#t.defaultQueryOptions(t),n=this.#t.getQueryCache().build(this.#t,e);return n.fetch().then(()=>this.createResult(n,e))}fetch(t){return this.#d({...t,cancelRefetch:t.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#i))}#d(t){this.#b();let e=this.#e.fetch(this.options,t);if(!t?.throwOnError)e=e.catch(Je);return e}#g(){this.#x();let t=ts(this.options.staleTime,this.#e);if(ds.isServer()||this.#i.isStale||!Il(t))return;let n=Nu(this.#i.dataUpdatedAt,t)+1;this.#h=hs.setTimeout(()=>{if(!this.#i.isStale)this.updateResult()},n)}#y(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#e):this.options.refetchInterval)??!1}#v(t){if(this.#S(),this.#c=t,ds.isServer()||ni(this.options.enabled,this.#e)===!1||!Il(this.#c)||this.#c===0)return;this.#f=hs.setInterval(()=>{if(this.options.refetchIntervalInBackground||no.isFocused())this.#d()},this.#c)}#_(){this.#g(),this.#v(this.#y())}#x(){if(this.#h!==void 0)hs.clearTimeout(this.#h),this.#h=void 0}#S(){if(this.#f!==void 0)hs.clearInterval(this.#f),this.#f=void 0}createResult(t,e){let n=this.#e,i=this.options,s=this.#i,a=this.#a,r=this.#s,l=t!==n?t.state:this.#n,{state:c}=t,h={...c},d=!1,u;if(e._optimisticResults){let M=this.hasListeners(),R=!M&&_v(t,e),O=M&&xv(t,n,e,i);if(R||O)h={...h,...Gd(c.data,t.options)};if(e._optimisticResults==="isRestoring")h.fetchStatus="idle"}let{error:p,errorUpdatedAt:v,status:S}=h;u=h.data;let g=!1;if(e.placeholderData!==void 0&&u===void 0&&S==="pending"){let M;if(s?.isPlaceholderData&&e.placeholderData===r?.placeholderData)M=s.data,g=!0;else M=typeof e.placeholderData==="function"?e.placeholderData(this.#p?.state.data,this.#p):e.placeholderData;if(M!==void 0)S="success",u=Fl(s?.data,M,e),d=!0}if(e.select&&u!==void 0&&!g)if(s&&u===a?.data&&e.select===this.#u)u=this.#l;else try{this.#u=e.select,u=e.select(u),u=Fl(s?.data,u,e),this.#l=u,this.#r=null}catch(M){this.#r=M}if(this.#r)p=this.#r,u=this.#l,v=Date.now(),S="error";let f=h.fetchStatus==="fetching",m=S==="pending",_=S==="error",x=m&&f,T=u!==void 0,y={status:S,fetchStatus:h.fetchStatus,isPending:m,isSuccess:S==="success",isError:_,isInitialLoading:x,isLoading:x,data:u,dataUpdatedAt:h.dataUpdatedAt,error:p,errorUpdatedAt:v,failureCount:h.fetchFailureCount,failureReason:h.fetchFailureReason,errorUpdateCount:h.errorUpdateCount,isFetched:t.isFetched(),isFetchedAfterMount:h.dataUpdateCount>l.dataUpdateCount||h.errorUpdateCount>l.errorUpdateCount,isFetching:f,isRefetching:f&&!m,isLoadingError:_&&!T,isPaused:h.fetchStatus==="paused",isPlaceholderData:d,isRefetchError:_&&T,isStale:Wd(t,e),refetch:this.refetch,promise:this.#o,isEnabled:ni(e.enabled,t)!==!1};if(this.options.experimental_prefetchInRender){let M=y.data!==void 0,R=y.status==="error"&&!M,O=(G)=>{if(R)G.reject(y.error);else if(M)G.resolve(y.data)},C=()=>{let G=this.#o=y.promise=Bl();O(G)},H=this.#o;switch(H.status){case"pending":if(t.queryHash===n.queryHash)O(H);break;case"fulfilled":if(R||y.data!==H.value)C();break;case"rejected":if(!R||y.error!==H.reason)C();break}}return y}updateResult(){let t=this.#i,e=this.createResult(this.#e,this.options);if(this.#a=this.#e.state,this.#s=this.options,this.#a.data!==void 0)this.#p=this.#e;if(io(e,t))return;this.#i=e;let n=()=>{if(!t)return!0;let{notifyOnChangeProps:i}=this.options,s=typeof i==="function"?i():i;if(s==="all"||!s&&!this.#m.size)return!0;let a=new Set(s??this.#m);if(this.options.throwOnError)a.add("error");return Object.keys(this.#i).some((r)=>{let o=r;return this.#i[o]!==t[o]&&a.has(o)})};this.#M({listeners:n()})}#b(){let t=this.#t.getQueryCache().build(this.#t,this.options);if(t===this.#e)return;let e=this.#e;if(this.#e=t,this.#n=t.state,this.hasListeners())e?.removeObserver(this),t.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#_()}#M(t){Te.batch(()=>{if(t.listeners)this.listeners.forEach((e)=>{e(this.#i)});this.#t.getQueryCache().notify({query:this.#e,type:"observerResultsUpdated"})})}};function vT(t,e){return ni(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&ni(e.retryOnMount,t)===!1)}function _v(t,e){return vT(t,e)||t.state.data!==void 0&&kd(t,e,e.refetchOnMount)}function kd(t,e,n){if(ni(e.enabled,t)!==!1&&ts(e.staleTime,t)!=="static"){let i=typeof n==="function"?n(t):n;return i==="always"||i!==!1&&Wd(t,e)}return!1}function xv(t,e,n,i){return(t!==e||ni(i.enabled,t)===!1)&&(!n.suspense||t.state.status!=="error")&&Wd(t,n)}function Wd(t,e){return ni(e.enabled,t)!==!1&&t.isStaleByTime(ts(e.staleTime,t))}function _T(t,e){if(!io(t.getCurrentResult(),e))return!0;return!1}var Sv=class extends Pu{#t;#e;#n;#i;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||Xd(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#i?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#a({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#i=Iu({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(a,r)=>{this.#a({type:"failed",failureCount:a,error:r})},onPause:()=>{this.#a({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let i=this.state.status==="pending",s=!this.#i.canStart();try{if(i)e();else{if(this.#a({type:"pending",variables:t,isPaused:s}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let r=await this.options.onMutate?.(t,n);if(r!==this.state.context)this.#a({type:"pending",context:r,variables:t,isPaused:s})}let a=await this.#i.start();return await this.#n.config.onSuccess?.(a,t,this.state.context,this,n),await this.options.onSuccess?.(a,t,this.state.context,n),await this.#n.config.onSettled?.(a,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(a,null,t,this.state.context,n),this.#a({type:"success",data:a}),a}catch(a){try{await this.#n.config.onError?.(a,t,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(a,t,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,a,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,a,t,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#a({type:"error",error:a}),a}finally{this.#n.runNext(this)}}#a(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),Te.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function Xd(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var zl=class extends Ni{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let i=new Sv({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(i),i}add(t){this.#t.add(t);let e=Fu(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=Fu(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let i=n.indexOf(t);if(i!==-1)n.splice(i,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=Fu(t);if(typeof e==="string"){let i=this.#e.get(e)?.find((s)=>s.state.status==="pending");return!i||i===t}else return!0}runNext(t){let e=Fu(t);if(typeof e==="string")return this.#e.get(e)?.find((i)=>i!==t&&i.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){Te.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Lu(e,n))}findAll(t={}){return this.getAll().filter((e)=>Lu(t,e))}notify(t){Te.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return Te.batch(()=>Promise.all(t.map((e)=>e.continue().catch(Je))))}};function Fu(t){return t.options.scope?.id}var qd=class extends Ni{#t;#e=void 0;#n;#i;constructor(t,e){super();this.#t=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;if(this.options=this.#t.defaultMutationOptions(t),!io(this.options,e))this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#n,observer:this});if(e?.mutationKey&&this.options.mutationKey&&fs(e.mutationKey)!==fs(this.options.mutationKey))this.reset();else if(this.#n?.state.status==="pending")this.#n.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#n?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#s(t)}getCurrentResult(){return this.#e}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#a(),this.#s()}mutate(t,e){return this.#i=e,this.#n?.removeObserver(this),this.#n=this.#t.getMutationCache().build(this.#t,this.options),this.#n.addObserver(this),this.#n.execute(t)}#a(){let t=this.#n?.state??Xd();this.#e={...t,isPending:t.status==="pending",isSuccess:t.status==="success",isError:t.status==="error",isIdle:t.status==="idle",mutate:this.mutate,reset:this.reset}}#s(t){Te.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,n=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};if(t?.type==="success"){try{this.#i.onSuccess?.(t.data,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(t.data,null,e,n,i)}catch(s){Promise.reject(s)}}else if(t?.type==="error"){try{this.#i.onError?.(t.error,e,n,i)}catch(s){Promise.reject(s)}try{this.#i.onSettled?.(void 0,t.error,e,n,i)}catch(s){Promise.reject(s)}}}this.listeners.forEach((e)=>{e(this.#e)})})}};var bv=class extends Ni{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let i=e.queryKey,s=e.queryHash??Pl(i,e),a=this.get(s);if(!a)a=new vv({client:t,queryKey:i,queryHash:s,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(i)}),this.add(a);return a}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){Te.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Du(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>Du(t,n)):e}notify(t){Te.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){Te.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){Te.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var Yd=class{#t;#e;#n;#i;#a;#s;#o;#r;constructor(t={}){this.#t=t.queryCache||new bv,this.#e=t.mutationCache||new zl,this.#n=t.defaultOptions||{},this.#i=new Map,this.#a=new Map,this.#s=0}mount(){if(this.#s++,this.#s!==1)return;this.#o=no.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#r=ro.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#s--,this.#s!==0)return;this.#o?.(),this.#o=void 0,this.#r?.(),this.#r=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),i=n.state.data;if(i===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(ts(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(i)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let i=n.data;return[e,i]})}setQueryData(t,e,n){let i=this.defaultQueryOptions({queryKey:t}),a=this.#t.get(i.queryHash)?.state.data,r=lv(e,a);if(r===void 0)return;return this.#t.build(this,i).setData(r,{...n,manual:!0})}setQueriesData(t,e,n){return Te.batch(()=>this.#t.findAll(t).map(({queryKey:i})=>[i,this.setQueryData(i,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;Te.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return Te.batch(()=>(n.findAll(t).forEach((i)=>{i.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},i=Te.batch(()=>this.#t.findAll(t).map((s)=>s.cancel(n)));return Promise.all(i).then(Je).catch(Je)}invalidateQueries(t,e={}){return Te.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},i=Te.batch(()=>this.#t.findAll(t).filter((s)=>!s.isDisabled()&&!s.isStatic()).map((s)=>{let a=s.fetch(void 0,n);if(!n.throwOnError)a=a.catch(Je);return s.state.fetchStatus==="paused"?Promise.resolve():a}));return Promise.all(i).then(Je)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(ts(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(Je).catch(Je)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(Je).catch(Je)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(ro.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#i.set(fs(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((i)=>{if(cr(t,i.queryKey))Object.assign(n,i.defaultOptions)}),n}setMutationDefaults(t,e){this.#a.set(fs(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#a.values()],n={};return e.forEach((i)=>{if(cr(t,i.mutationKey))Object.assign(n,i.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Pl(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===so)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var xT=Symbol.for("react.strict_mode");var ST=Symbol.for("react.consumer"),bT=Symbol.for("react.context");var Mv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},MT=Object.assign,Ev={};function Hl(t,e,n){this.props=t,this.context=e,this.refs=Ev,this.updater=n||Mv}Hl.prototype.isReactComponent={};Hl.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Hl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Tv(){}Tv.prototype=Hl.prototype;function wv(t,e,n){this.props=t,this.context=e,this.refs=Ev,this.updater=n||Mv}var Zd=wv.prototype=new Tv;Zd.constructor=wv;MT(Zd,Hl.prototype);Zd.isPureReactComponent=!0;var ur={H:null,A:null,T:null,S:null};var Qd=xT;var Bu=ur;var hr=function(t){return t={$$typeof:bT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:ST,_context:t},t};var oo=function(t,e){return ur.H.useCallback(t,e)},fr=function(t){return ur.H.useContext(t)};var mi=function(t,e){return ur.H.useEffect(t,e)};var Ds=function(t){return ur.H.useRef(t)},Fn=function(t){return ur.H.useState(t)},lo=function(t,e,n){return ur.H.useSyncExternalStore(t,e,n)};var Kd="19.2.5";var ET=Symbol.for("react.transitional.element");function Av(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var s in e)s!=="key"&&(n[s]=e[s])}else n=e;return e=n.ref,{$$typeof:ET,type:t,key:i,ref:e!==void 0?e:null,props:n}}var Ot=Av,de=Av;var Jd=hr(void 0),Gl=(t)=>{let e=fr(Jd);if(t)return t;if(!e)throw Error("No QueryClient set, use QueryClientProvider to set one");return e},jd=({client:t,children:e})=>(mi(()=>(t.mount(),()=>{t.unmount()}),[t]),Ot(Jd.Provider,{value:t,children:e}));function TT(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}var wT=hr(TT()),Rv=()=>fr(wT);var Cv=(t,e,n)=>{let i=n?.state.error&&typeof t.throwOnError==="function"?ao(t.throwOnError,[n.state.error,n]):t.throwOnError;if(t.suspense||t.experimental_prefetchInRender||i){if(!e.isReset())t.retryOnMount=!1}},Nv=(t)=>{mi(()=>{t.clearReset()},[t])},Dv=({result:t,errorResetBoundary:e,throwOnError:n,query:i,suspense:s})=>t.isError&&!e.isReset()&&!t.isFetching&&i&&(s&&t.data===void 0||ao(n,[t.error,i]));var Lv=hr(!1),Uv=()=>fr(Lv),WO=Lv.Provider;var Ov=(t)=>{if(t.suspense){let n=(s)=>s==="static"?s:Math.max(s??1000,1000),i=t.staleTime;if(t.staleTime=typeof i==="function"?(...s)=>n(i(...s)):n(i),typeof t.gcTime==="number")t.gcTime=Math.max(t.gcTime,1000)}},Iv=(t,e)=>t.isLoading&&t.isFetching&&!e,Pv=(t,e)=>t?.suspense&&e.isPending,$d=(t,e,n)=>e.fetchOptimistic(t).catch(()=>{n.clearReset()});function Fv(t,e,n){let i=Uv(),s=Rv(),a=Gl(n),r=a.defaultQueryOptions(t);a.getDefaultOptions().queries?._experimental_beforeQuery?.(r);let o=a.getQueryCache().get(r.queryHash);r._optimisticResults=i?"isRestoring":"optimistic",Ov(r),Cv(r,s,o),Nv(s);let l=!a.getQueryCache().get(r.queryHash),[c]=Fn(()=>new e(a,r)),h=c.getOptimisticResult(r),d=!i&&t.subscribed!==!1;if(lo(oo((u)=>{let p=d?c.subscribe(Te.batchCalls(u)):Je;return c.updateResult(),p},[c,d]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),mi(()=>{c.setOptions(r)},[r,c]),Pv(r,h))throw $d(r,c,s);if(Dv({result:h,errorResetBoundary:s,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw h.error;if(a.getDefaultOptions().queries?._experimental_afterQuery?.(r,h),r.experimental_prefetchInRender&&!ds.isServer()&&Iv(h,i))(l?$d(r,c,s):o?.promise)?.catch(Je).finally(()=>{c.updateResult()});return!r.notifyOnChangeProps?c.trackResult(h):h}function tp(t,e){return Fv(t,Vd,e)}function ep(t,e){let n=Gl(e),[i]=Fn(()=>new qd(n,t));mi(()=>{i.setOptions(t)},[i,t]);let s=lo(oo((r)=>i.subscribe(Te.batchCalls(r)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),a=oo((r,o)=>{i.mutate(r,o).catch(Je)},[i]);if(s.error&&ao(i.options.throwOnError,[s.error]))throw s.error;return{...s,mutate:a,mutateAsync:s.mutate}}var Bv,AT;function RT(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function zv(t){if(typeof document>"u"||document.body===null)return;let e=RT(t),n;try{n=AT?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let i=document.getElementById("hatch-space-failure-notice");if(i===null)i=document.createElement("div"),i.id="hatch-space-failure-notice",i.setAttribute("role","alert"),Object.assign(i.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(i);i.textContent=n??e,i.hidden=!1,clearTimeout(Bv),Bv=setTimeout(()=>{if(i!==null)i.hidden=!0},6000)}var Gv=["light","dark"],CT=["blue","green","red","purple","pink","orange","monochrome"];function np(t,e){return typeof e==="string"&&t.includes(e)}function NT(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!np(Gv,e.colorScheme)||!np(CT,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function ip(t){let e=t.dataset.hatchColorScheme,n=np(Gv,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function DT(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,ip(e)}var Hv=!1;function kv(){if(Hv||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(Hv=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>ip(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=NT(e.data);if(n==null)return;DT(n,t)});ip(t)}function Vv(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((i)=>i!==null&&typeof i==="object").map((i)=>({path:Array.isArray(i.path)?i.path.map(String):[],message:LT(i)}))}function Wv(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function LT(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var Xv=15000,UT=300000,OT=new Set([401,403,404]);function qv(t){let e=null,n=!1,i=null,s=null,a=!1,r=!1,o=null,l=null,c=new Set,h=(m)=>{for(let _ of[...c])_(m)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",u=()=>{if(l!=null)clearTimeout(l),l=null;if(n||c.size===0||!d())return;l=setTimeout(()=>{l=null,f().finally(u)},i??Xv)},p=(m)=>{i=null,a=!0;let _=m.present.map(({since_ms:R,...O})=>({...O,sinceMs:R})),x={you:m.you,host:m.host,present:_},T=e,A=T!=null&&JSON.stringify(T)===JSON.stringify(x);if(!A)e=x;s=m.cursor;let y=[];if(T!=null){let R=new Map(T.present.map((C)=>[C.id,C])),O=new Map(_.map((C)=>[C.id,C]));for(let C of _)if(!R.has(C.id))y.push({type:"join",person:C});for(let C of T.present)if(!O.has(C.id))y.push({type:"leave",person:C})}let M=m.resync===!0||r;r=!1;for(let R of m.changes){if(R.call_id!=null&&t.isKnownCall(R.call_id))continue;M=!0,y.push({type:"change",by:R.by,atMs:R.at_ms})}if(M)t.refresh();if(y.length===0&&!A)h();for(let R of y)h(R)},v=()=>(n=!0,e=null,h(),null),S=()=>{if(i=Math.min((i??Xv)*2,UT),s=null,r=a,e!=null)e=null,h();return null},g=async()=>{let m=new URL(globalThis.location?.href??"https://hatch.invalid/");m.hash="",m.search="";let _=new URL(s==null?"./_viewer":`./_viewer/${encodeURIComponent(s)}`,m),x;try{x=await globalThis.fetch(_.toString(),{headers:{accept:"application/json"}})}catch{return e}let T=await x.json().catch(()=>null);if(x.ok&&T?.ok!==!0)return v();if(!x.ok){let A=T?.error?.code;if(typeof A!=="string")return e;if(OT.has(x.status))return a?S():v();if(A==="peer_operation_unavailable")return S();return e}return p(T?.result),e},f=()=>{if(n)return Promise.resolve(null);return o??=g().catch(()=>e).finally(()=>{o=null}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(c.size>0&&d())f().finally(u);else u()});return{get:f,current:()=>e,subscribe(m){if(c.add(m),c.size===1)f().finally(u);return()=>{c.delete(m),u()}}}}class Ls extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,i=!1,s,a=[],r=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=i,this.code=s,this.issues=a,this.detail=r,this.name="SpaceActionError"}}var IT=new Set([400,401,403,404,409,413,415,422]),PT=3,FT=1000,Yv=30000,op=!0;function BT(t,e){if(e instanceof Ls&&IT.has(e.status))return!1;return e instanceof Ls&&e.retrySafe&&t<PT}function zT(t,e){let n=Math.min(Yv,FT*2**t);return(e instanceof Ls&&e.retryAfterMs!=null?Math.min(Yv,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var ii=new Yd({mutationCache:new zl({onSuccess:(t,e,n,i)=>{if(i.meta?.skipAutoInvalidate===!0)return;if(i.options.onSuccess===void 0&&i.options.onSettled===void 0)l_("all"),Vl();else Vl({refetchType:"none"})},onError:(t,e,n,i)=>{if(op&&i.options.onError===void 0&&i.options.onSettled===void 0)zv(t)}}),defaultOptions:{queries:{retry:BT,retryDelay:zT,staleTime:30000,refetchOnWindowFocus:!1}}});ii.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)ii.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});ii.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)ii.getQueryCache().remove(t.query)});var Zv="__hatchAuditSettle";function HT(t=ii){if(typeof window>"u")return;let e=window;if(typeof e[Zv]==="function")return;e[Zv]=()=>t.isFetching()+t.isMutating()}HT();kv();var GT="hatch:space:query-invalidated",kT="hatch:space-action-auth-refresh-required",VT="hatch:space-action-auth-refresh-result",WT="hatch:space-unavailable",a_="space_unavailable",XT=["notary_missing","notary_expired","notary_invalid","credential_stale"],qT=1e4,r_=1000,o_=30000,YT=30000;function ZT(t){return typeof t==="object"&&t!=null&&t.type===GT}function QT(t){return XT.includes(t)}function KT(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return QT(e.code)}function Qv(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===a_}function Kv(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:kT,reason:t,requestId:e},"*"),!0}function JT(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:WT,reason:a_,actionCallId:t},"*"),!0}function jT(t,e){return typeof t==="object"&&t!=null&&t.type===VT&&t.requestId===e}function $T(){return`refresh-${h_()}`}function tw(t){let e=$T(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return Kv(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((i,s)=>{let a=n.setTimeout(()=>{r(),s(Error("space action auth refresh timed out"))},qT),r=()=>{n.clearTimeout(a),n.removeEventListener("message",o)},o=(l)=>{if(l.source!==n.parent)return;if(!jT(l.data,e))return;if(r(),l.data.ok===!0){i(l.data);return}let c=typeof l.data.error==="string"&&l.data.error.length>0?l.data.error:"space action auth refresh failed";s(Error(c))};if(n.addEventListener("message",o),!Kv(t,e))r(),s(Error("space action auth refresh is unavailable"))})}function ew(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",i=null;try{i=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(i==null||i.length===0)return null;try{let s=new URL(t,n);return s.searchParams.set("viewer_assertion",i),s.toString()}catch{return null}}function nw(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var co=new Map,Hu=new Map,sp=!1,kl=[];function Wl(){return Date.now()}function lp(t){let e=t-YT;while(!0){let n=kl[0];if(n==null||n.tsMs>=e)break;kl.shift()}}function iw(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function Jv(t,e){if(e.length>t.length)return!1;return e.every((n,i)=>iw(n,t[i]))}function sw(t,e){return Jv(t,e)||Jv(e,t)}function aw(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function l_(t){let e=Wl();lp(e),kl.push({target:t,tsMs:e})}function jv(t,e){let n=Wl();return lp(n),kl.some((i)=>i.tsMs>=e&&(i.target==="all"||sw(t,i.target)))}function $v(t){let e=Wl();return lp(e),kl.some((n)=>n.tsMs>=t)}function rw(t){let e=Wl();if(co.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(co.get(t)===e)co.delete(t)},o_)}function ow(t){let e=Wl();for(let[n,i]of Hu)if(e-i>o_*2)Hu.delete(n);Hu.set(t,e)}function t_(t){if(sp)return;sp=!0,ii.cancelQueries(),JT(t)}function zu(){if(!sp)return;throw new Ls("Space is no longer available",404)}function lw(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function cw(t,e,n){let i=n==null?void 0:co.get(n);if(i==null){e_(t,e);return}if(jv(e,i))return;window.setTimeout(()=>{if(jv(e,i))return;e_(t,e)},r_)}function uw(t,e){let n=e==null?void 0:co.get(e);if(n==null){ap(t);return}if($v(n))return;window.setTimeout(()=>{if($v(n))return;ap(t)},r_)}var Vl=ii.invalidateQueries.bind(ii);ii.invalidateQueries=(...t)=>{let e=aw(t);if(e!=null)l_(e);return Vl(...t)};function e_(t,e){if(t===ii)return Vl({queryKey:e});return t.invalidateQueries({queryKey:e})}function ap(t){if(t===ii)return Vl();return t.invalidateQueries()}var n_=!1;function hw(t=ii){if(n_||typeof window>"u")return;n_=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!ZT(e.data))return;let n=lw(e.data);if(n!=null)ow(n);let i=nw(e.data);if(i==null)return;if(i.length===0){uw(t,n);return}for(let s of i)cw(t,s,n)})}hw();var fw="./actions";function dw(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function c_(t={}){let e=t.endpoint??dw(fw),n=t.fetch??globalThis.fetch,i=(a,r,o,l)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":l},body:JSON.stringify({action:a,args:r??{},actionCallId:l})}),s=async(a,r)=>{let o=await a.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${r} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(a,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let o=async(l)=>{zu();let c=h_();rw(c);let h=await i(r,l,e,c);if(!h.ok){let d=await s_(h);if(h.status===404&&Qv(d))t_(c),zu();if(KT(d)){let u=await tw(d.error.code);if(!("retrySafe"in d)||d.retrySafe!==!0)throw new Ls("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=ew(e,u.iframeSrc);if(p==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);zu();let v=await i(r,l,p,c);if(!v.ok){let S=await s_(v);if(v.status===404&&Qv(S))t_(c),zu();throw i_(r,"failed after auth refresh",v,S)}return s(v,r)}throw i_(r,"failed",h,d)}return s(h,r)};return(l)=>o(l).catch((c)=>{if(!op||c instanceof Ls)throw c;throw new Ls(rp,0,void 0,!1,void 0,[],String(c))})}})}function i_(t,e,n,i){let s=Vv(i),a=_w(t,e,n.status,i);return new Ls(!op?yw(i,a):s.length>0?Wv(s):vw(n.status,i),n.status,bw(n),pw(i),up(i),s,a)}function pw(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var mw="Something went wrong. Please try again.",gw="The app is busy right now. Please try again in a moment.",rp="The app could not confirm the result. Reload to check your changes before trying again.",cp=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function yw(t,e){let n=u_(t),i=up(t);return i!==void 0&&cp.has(i)&&n!==void 0&&n.length>0?n:e}function vw(t,e){let n=u_(e),i=up(e);if(i!==void 0&&cp.has(i)&&n!==void 0&&n.length>0)return n;if(i==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(i==="action_outcome_unknown")return rp;if(n!==void 0&&/^response validation failed\b/.test(n))return rp;if(t<502&&n!==void 0&&Sw(n))return n;return t===429||t>=502?gw:mw}function _w(t,e,n,i){let s=typeof i==="string"?i:JSON.stringify(i??null);return`action ${t} ${e}: ${n} ${s}`}function u_(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var xw=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function Sw(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!xw.test(t)}function up(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&cp.has(n)?n:void 0}function bw(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let i=Date.parse(e);if(Number.isFinite(i))return Math.max(0,i-Date.now());return}async function s_(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function h_(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var iP=qv({isKnownCall:(t)=>co.has(t)||Hu.has(t),refresh:()=>{ap(ii)}});function AM(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(AM)}catch(t){console.error(t)}}function fp(t,e){var n=t.length;t.push(e);t:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<Gu(s,e))t[i]=e,t[n]=s,n=i;else break t}}function ps(t){return t.length===0?null:t[0]}function Xu(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>Gu(o,n))l<s&&0>Gu(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>Gu(c,n))t[i]=c,t[l]=n,i=l;else break t}}return e}function Gu(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var es=void 0;if(typeof performance==="object"&&typeof performance.now==="function")dp=performance,es=function(){return dp.now()};else ku=Date,pp=ku.now(),es=function(){return ku.now()-pp};var dp,ku,pp,Us=[],xa=[],Mw=1,Di=null,Zn=3,mp=!1,Xl=!1,ql=!1,yp=!1,d_=typeof setTimeout==="function"?setTimeout:null,p_=typeof clearTimeout==="function"?clearTimeout:null,f_=typeof setImmediate<"u"?setImmediate:null;function Vu(t){for(var e=ps(xa);e!==null;){if(e.callback===null)Xu(xa);else if(e.startTime<=t)Xu(xa),e.sortIndex=e.expirationTime,fp(Us,e);else break;e=ps(xa)}}function vp(t){if(ql=!1,Vu(t),!Xl)if(ps(Us)!==null)Xl=!0,ho||(ho=!0,uo());else{var e=ps(xa);e!==null&&_p(vp,e.startTime-t)}}var ho=!1,Yl=-1,m_=5,g_=-1;function y_(){return yp?!0:dr.unstable_now()-g_<m_?!1:!0}function hp(){if(yp=!1,ho){var t=dr.unstable_now();g_=t;var e=!0;try{t:{Xl=!1,ql&&(ql=!1,p_(Yl),Yl=-1),mp=!0;var n=Zn;try{e:{Vu(t);for(Di=ps(Us);Di!==null&&!(Di.expirationTime>t&&y_());){var i=Di.callback;if(typeof i==="function"){Di.callback=null,Zn=Di.priorityLevel;var s=i(Di.expirationTime<=t);if(t=dr.unstable_now(),typeof s==="function"){Di.callback=s,Vu(t),e=!0;break e}Di===ps(Us)&&Xu(Us),Vu(t)}else Xu(Us);Di=ps(Us)}if(Di!==null)e=!0;else{var a=ps(xa);a!==null&&_p(vp,a.startTime-t),e=!1}}break t}finally{Di=null,Zn=n,mp=!1}e=void 0}}finally{e?uo():ho=!1}}}var uo;if(typeof f_==="function")uo=function(){f_(hp)};else if(typeof MessageChannel<"u")Wu=new MessageChannel,gp=Wu.port2,Wu.port1.onmessage=hp,uo=function(){gp.postMessage(null)};else uo=function(){d_(hp,0)};var Wu,gp;function _p(t,e){Yl=d_(function(){t(dr.unstable_now())},e)}var qu=5,Yu=1,Zu=4,pr=3,v_=null,Qu=2,Ku=function(t){t.callback=null},__=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):m_=0<t?Math.floor(1000/t):5},Ju=function(){return Zn},x_=function(t){switch(Zn){case 1:case 2:case 3:var e=3;break;default:e=Zn}var n=Zn;Zn=e;try{return t()}finally{Zn=n}},ju=function(){yp=!0},S_=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Zn;Zn=t;try{return e()}finally{Zn=n}},mr=function(t,e,n){var i=dr.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5000}return s=n+s,t={id:Mw++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,fp(xa,t),ps(Us)===null&&t===ps(xa)&&(ql?(p_(Yl),Yl=-1):ql=!0,_p(vp,n-i))):(t.sortIndex=s,fp(Us,t),Xl||mp||(Xl=!0,ho||(ho=!0,uo()))),t},$u=y_,b_=function(t){var e=Zn;return function(){var n=Zn;Zn=e;try{return t.apply(this,arguments)}finally{Zn=n}}};function M_(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(M_)}catch(t){console.error(t)}}function Ew(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Sa(){}var Tw={d:{f:Sa,r:function(){throw Error(Ew(522))},D:Sa,C:Sa,L:Sa,m:Sa,X:Sa,S:Sa,M:Sa},p:0,findDOMNode:null};var xp=Tw;M_();function nt(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Aw(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Pc(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Yx(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Zx(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function E_(t){if(Pc(t)!==t)throw Error(nt(188))}function Rw(t){var e=t.alternate;if(!e){if(e=Pc(t),e===null)throw Error(nt(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return E_(s),t;if(a===i)return E_(s),e;a=a.sibling}throw Error(nt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(nt(189))}}if(n.alternate!==i)throw Error(nt(190))}if(n.tag!==3)throw Error(nt(188));return n.stateNode.current===n?t:e}function Qx(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Qx(t),e!==null)return e;t=t.sibling}return null}var Ge=Object.assign,Cw=Symbol.for("react.element"),th=Symbol.for("react.transitional.element"),tc=Symbol.for("react.portal"),vo=Symbol.for("react.fragment"),Kx=Symbol.for("react.strict_mode"),$p=Symbol.for("react.profiler"),Jx=Symbol.for("react.consumer"),Gs=Symbol.for("react.context"),Km=Symbol.for("react.forward_ref"),tm=Symbol.for("react.suspense"),em=Symbol.for("react.suspense_list"),Jm=Symbol.for("react.memo"),ba=Symbol.for("react.lazy"),nm=Symbol.for("react.activity"),Nw=Symbol.for("react.memo_cache_sentinel"),T_=Symbol.iterator;function Zl(t){if(t===null||typeof t!=="object")return null;return t=T_&&t[T_]||t["@@iterator"],typeof t==="function"?t:null}var Dw=Symbol.for("react.client.reference");function im(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===Dw?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case vo:return"Fragment";case $p:return"Profiler";case Kx:return"StrictMode";case tm:return"Suspense";case em:return"SuspenseList";case nm:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case tc:return"Portal";case Gs:return t.displayName||"Context";case Jx:return(t._context.displayName||"Context")+".Consumer";case Km:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Jm:return e=t.displayName||null,e!==null?e:im(t.type)||"Memo";case ba:e=t._payload,t=t._init;try{return im(t(e))}catch(n){}}return null}var ec=Array.isArray,Xt=Bu,ye=xp,br={pending:!1,data:null,method:null,action:null},sm=[],_o=-1;function _s(t){return{current:t}}function Dn(t){0>_o||(t.current=sm[_o],sm[_o]=null,_o--)}function Fe(t,e){_o++,sm[_o]=t.current,t.current=e}var vs=_s(null),bc=_s(null),Ua=_s(null),Nh=_s(null);function Dh(t,e){switch(Fe(Ua,e),Fe(bc,t),Fe(vs,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?Nx(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Nx(e),t=gM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Dn(vs),Fe(vs,t)}function Fo(){Dn(vs),Dn(bc),Dn(Ua)}function am(t){t.memoizedState!==null&&Fe(Nh,t);var e=vs.current,n=gM(e,t.type);e!==n&&(Fe(bc,t),Fe(vs,n))}function Lh(t){bc.current===t&&(Dn(vs),Dn(bc)),Nh.current===t&&(Dn(Nh),Uc._currentValue=br)}var Sp,w_;function yr(t){if(Sp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Sp=e&&e[1]||"",w_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Sp+t+w_}var bp=!1;function Mp(t,e){if(!t||bp)return"";bp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var u=p}Reflect.construct(t,[],d)}else{try{d.call()}catch(p){u=p}t.call(d.prototype)}}else{try{throw Error()}catch(p){u=p}(d=t())&&typeof d.catch==="function"&&d.catch(function(){})}}catch(p){if(p&&u&&typeof p.stack==="string")return[p.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var h=`
`+l[i].replace(" at new "," at ");return t.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",t.displayName)),h}while(1<=i&&0<=s);break}}}finally{bp=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?yr(n):""}function Lw(t,e){switch(t.tag){case 26:case 27:case 5:return yr(t.type);case 16:return yr("Lazy");case 13:return t.child!==e&&e!==null?yr("Suspense Fallback"):yr("Suspense");case 19:return yr("SuspenseList");case 0:case 15:return Mp(t.type,!1);case 11:return Mp(t.type.render,!1);case 1:return Mp(t.type,!0);case 31:return yr("Activity");default:return""}}function A_(t){try{var e="",n=null;do e+=Lw(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var rm=Object.prototype.hasOwnProperty,jm=mr,Ep=Ku,Uw=$u,Ow=ju,xi=es,Iw=Ju,jx=Yu,$x=Qu,Uh=pr,Pw=Zu,tS=qu,Fw=void 0,Bw=void 0,Fc=null,Si=null;function Ra(t){if(typeof Fw==="function"&&Bw(t),Si&&typeof Si.setStrictMode==="function")try{Si.setStrictMode(Fc,t)}catch(e){}}var bi=Math.clz32?Math.clz32:Gw,{log:zw,LN2:Hw}=Math;function Gw(t){return t>>>=0,t===0?32:31-(zw(t)/Hw|0)|0}var eh=256,nh=262144,ih=4194304;function vr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function rf(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var s=0,a=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=vr(i):(r&=o,r!==0?s=vr(r):n||(n=o&~t,n!==0&&(s=vr(n))))):(o=i&~a,o!==0?s=vr(o):r!==0?s=vr(r):n||(n=i&~t,n!==0&&(s=vr(n)))),s===0?0:e!==0&&e!==s&&(e&a)===0&&(a=s&-s,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:s}function Bc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function kw(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eS(){var t=ih;return ih<<=1,(ih&62914560)===0&&(ih=4194304),t}function Tp(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function of(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Vw(t,e,n,i,s,a){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:o,expirationTimes:l,hiddenUpdates:c}=t;for(n=r&~n;0<n;){var h=31-bi(n),d=1<<h;o[h]=0,l[h]=-1;var u=c[h];if(u!==null)for(c[h]=null,h=0;h<u.length;h++){var p=u[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&nS(t,i,0),a!==0&&s===0&&t.tag!==0&&(t.suspendedLanes|=a&~(r&~e))}function nS(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-bi(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function iS(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-bi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}function sS(t,e){var n=e&-e;return n=(n&42)!==0?1:aS(n),(n&(t.suspendedLanes|e))!==0?0:n}function aS(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $m(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function rS(){var t=ye.p;if(t!==0)return t;return t=window.event,t===void 0?32:TM(t.type)}function R_(t,e){var n=ye.p;try{return ye.p=t,e()}finally{ye.p=n}}var Wa=Math.random().toString(36).slice(2),zn="__reactFiber$"+Wa,fi="__reactProps$"+Wa,zc="__reactContainer$"+Wa,om="__reactEvents$"+Wa,Ww="__reactListeners$"+Wa,Xw="__reactHandles$"+Wa,C_="__reactResources$"+Wa,Hc="__reactMarker$"+Wa;function tg(t){delete t[zn],delete t[fi],delete t[om],delete t[Ww],delete t[Xw]}function xo(t){var e=t[zn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[zc]||n[zn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Ix(t);t!==null;){if(n=t[zn])return n;t=Ix(t)}return e}t=n,n=t.parentNode}return null}function Zo(t){if(t=t[zn]||t[zc]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function nc(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(nt(33))}function No(t){var e=t[C_];return e||(e=t[C_]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Nn(t){t[Hc]=!0}var oS=new Set,lS={};function Or(t,e){Bo(t,e),Bo(t+"Capture",e)}function Bo(t,e){lS[t]=e;for(t=0;t<e.length;t++)oS.add(e[t])}var qw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),N_={},D_={};function Yw(t){if(rm.call(D_,t))return!0;if(rm.call(N_,t))return!1;if(qw.test(t))return D_[t]=!0;return N_[t]=!0,!1}function ph(t,e,n){if(Yw(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function sh(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Os(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Ui(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function cS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Zw(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get==="function"&&typeof i.set==="function"){var{get:s,set:a}=i;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function lm(t){if(!t._valueTracker){var e=cS(t)?"checked":"value";t._valueTracker=Zw(t,e,""+t[e])}}function uS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=cS(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Oh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var Qw=/[\n"\\]/g;function Pi(t){return t.replace(Qw,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function cm(t,e,n,i,s,a,r,o){if(t.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.type=r:t.removeAttribute("type"),e!=null)if(r==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Ui(e)}else t.value!==""+Ui(e)&&(t.value=""+Ui(e));else r!=="submit"&&r!=="reset"||t.removeAttribute("value");e!=null?um(t,r,Ui(e)):n!=null?um(t,r,Ui(n)):i!=null&&t.removeAttribute("value"),s==null&&a!=null&&(t.defaultChecked=!!a),s!=null&&(t.checked=s&&typeof s!=="function"&&typeof s!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.name=""+Ui(o):t.removeAttribute("name")}function hS(t,e,n,i,s,a,r,o){if(a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&typeof a!=="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!==void 0&&e!==null)){lm(t);return}n=n!=null?""+Ui(n):"",e=e!=null?""+Ui(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:s,i=typeof i!=="function"&&typeof i!=="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(t.name=r),lm(t)}function um(t,e,n){e==="number"&&Oh(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Do(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{n=""+Ui(n),e=null;for(s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function fS(t,e,n){if(e!=null&&(e=""+Ui(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Ui(n):""}function dS(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(nt(92));if(ec(i)){if(1<i.length)throw Error(nt(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Ui(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),lm(t)}function zo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Kw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function L_(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!=="number"||n===0||Kw.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function pS(t,e,n){if(e!=null&&typeof e!=="object")throw Error(nt(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var s in e)i=e[s],e.hasOwnProperty(s)&&n[s]!==i&&L_(t,s,i)}else for(var a in e)e.hasOwnProperty(a)&&L_(t,a,e[a])}function eg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mh(t){return jw.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ks(){}var hm=null;function ng(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var So=null,Lo=null;function U_(t){var e=Zo(t);if(e&&(t=e.stateNode)){var n=t[fi]||null;t:switch(t=e.stateNode,e.type){case"input":if(cm(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Pi(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=i[fi]||null;if(!s)throw Error(nt(90));cm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&uS(i)}break t;case"textarea":fS(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Do(t,!!n.multiple,e,!1)}}}var wp=!1;function mS(t,e,n){if(wp)return t(e,n);wp=!0;try{var i=t(e);return i}finally{if(wp=!1,So!==null||Lo!==null){if(_f(),So&&(e=So,t=Lo,Lo=So=null,U_(e),t))for(e=0;e<t.length;e++)U_(t[e])}}}function Mc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[fi]||null;if(i===null)return null;n=i[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(nt(231,e,typeof n));return n}var Ys=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fm=!1;if(Ys)try{_r={},Object.defineProperty(_r,"passive",{get:function(){fm=!0}}),window.addEventListener("test",_r,_r),window.removeEventListener("test",_r,_r)}catch(t){fm=!1}var _r,Ca=null,ig=null,gh=null;function gS(){if(gh)return gh;var t,e=ig,n=e.length,i,s="value"in Ca?Ca.value:Ca.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return gh=s.slice(t,1<i?1-i:void 0)}function yh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ah(){return!0}function O_(){return!1}function di(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ah:O_,this.isPropagationStopped=O_,this}return Ge(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ah)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ah)},persist:function(){},isPersistent:ah}),e}var Ir={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lf=di(Ir),Gc=Ge({},Ir,{view:0,detail:0}),$w=di(Gc),Ap,Rp,Ql,cf=Ge({},Gc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==Ql&&(Ql&&t.type==="mousemove"?(Ap=t.screenX-Ql.screenX,Rp=t.screenY-Ql.screenY):Rp=Ap=0,Ql=t),Ap},movementY:function(t){return"movementY"in t?t.movementY:Rp}}),I_=di(cf),tA=Ge({},cf,{dataTransfer:0}),eA=di(tA),nA=Ge({},Gc,{relatedTarget:0}),Cp=di(nA),iA=Ge({},Ir,{animationName:0,elapsedTime:0,pseudoElement:0}),sA=di(iA),aA=Ge({},Ir,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rA=di(aA),oA=Ge({},Ir,{data:0}),P_=di(oA),lA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=uA[t])?!!e[t]:!1}function sg(){return hA}var fA=Ge({},Gc,{key:function(t){if(t.key){var e=lA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=yh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sg,charCode:function(t){return t.type==="keypress"?yh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),dA=di(fA),pA=Ge({},cf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),F_=di(pA),mA=Ge({},Gc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sg}),gA=di(mA),yA=Ge({},Ir,{propertyName:0,elapsedTime:0,pseudoElement:0}),vA=di(yA),_A=Ge({},cf,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xA=di(_A),SA=Ge({},Ir,{newState:0,oldState:0}),bA=di(SA),MA=[9,13,27,32],ag=Ys&&"CompositionEvent"in window,cc=null;Ys&&"documentMode"in document&&(cc=document.documentMode);var EA=Ys&&"TextEvent"in window&&!cc,yS=Ys&&(!ag||cc&&8<cc&&11>=cc),B_=String.fromCharCode(32),z_=!1;function vS(t,e){switch(t){case"keyup":return MA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _S(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var bo=!1;function TA(t,e){switch(t){case"compositionend":return _S(e);case"keypress":if(e.which!==32)return null;return z_=!0,B_;case"textInput":return t=e.data,t===B_&&z_?null:t;default:return null}}function wA(t,e){if(bo)return t==="compositionend"||!ag&&vS(t,e)?(t=gS(),gh=ig=Ca=null,bo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return yS&&e.locale!=="ko"?null:e.data;default:return null}}var AA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function H_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!AA[t.type]:e==="textarea"?!0:!1}function xS(t,e,n,i){So?Lo?Lo.push(i):Lo=[i]:So=i,e=jh(e,"onChange"),0<e.length&&(n=new lf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var uc=null,Ec=null;function RA(t){fM(t,0)}function uf(t){var e=nc(t);if(uS(e))return t}function G_(t,e){if(t==="change")return e}var SS=!1;if(Ys){if(Ys){if(sc="oninput"in document,!sc)vh=document.createElement("div"),vh.setAttribute("oninput","return;"),sc=typeof vh.oninput==="function";ic=sc}else ic=!1;SS=ic&&(!document.documentMode||9<document.documentMode)}var ic,sc,vh;function k_(){uc&&(uc.detachEvent("onpropertychange",bS),Ec=uc=null)}function bS(t){if(t.propertyName==="value"&&uf(Ec)){var e=[];xS(e,Ec,t,ng(t)),mS(RA,e)}}function CA(t,e,n){t==="focusin"?(k_(),uc=e,Ec=n,uc.attachEvent("onpropertychange",bS)):t==="focusout"&&k_()}function NA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return uf(Ec)}function DA(t,e){if(t==="click")return uf(e)}function LA(t,e){if(t==="input"||t==="change")return uf(e)}function UA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mi=typeof Object.is==="function"?Object.is:UA;function Tc(t,e){if(Mi(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!rm.call(e,s)||!Mi(t[s],e[s]))return!1}return!0}function V_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function W_(t,e){var n=V_(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=V_(n)}}function MS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?MS(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ES(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Oh(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(i){n=!1}if(n)t=e.contentWindow;else break;e=Oh(t.document)}return e}function rg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var OA=Ys&&"documentMode"in document&&11>=document.documentMode,Mo=null,dm=null,hc=null,pm=!1;function X_(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;pm||Mo==null||Mo!==Oh(i)||(i=Mo,("selectionStart"in i)&&rg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),hc&&Tc(hc,i)||(hc=i,i=jh(dm,"onSelect"),0<i.length&&(e=new lf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Mo)))}function gr(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Eo={animationend:gr("Animation","AnimationEnd"),animationiteration:gr("Animation","AnimationIteration"),animationstart:gr("Animation","AnimationStart"),transitionrun:gr("Transition","TransitionRun"),transitionstart:gr("Transition","TransitionStart"),transitioncancel:gr("Transition","TransitionCancel"),transitionend:gr("Transition","TransitionEnd")},Np={},TS={};Ys&&(TS=document.createElement("div").style,("AnimationEvent"in window)||(delete Eo.animationend.animation,delete Eo.animationiteration.animation,delete Eo.animationstart.animation),("TransitionEvent"in window)||delete Eo.transitionend.transition);function Pr(t){if(Np[t])return Np[t];if(!Eo[t])return t;var e=Eo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in TS)return Np[t]=e[n];return t}var wS=Pr("animationend"),AS=Pr("animationiteration"),RS=Pr("animationstart"),IA=Pr("transitionrun"),PA=Pr("transitionstart"),FA=Pr("transitioncancel"),CS=Pr("transitionend"),NS=new Map,mm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mm.push("scrollEnd");function ss(t,e){NS.set(t,e),Or(e,[t])}var Ih=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},Li=[],To=0,og=0;function hf(){for(var t=To,e=og=To=0;e<t;){var n=Li[e];Li[e++]=null;var i=Li[e];Li[e++]=null;var s=Li[e];Li[e++]=null;var a=Li[e];if(Li[e++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&DS(n,s,a)}}function ff(t,e,n,i){Li[To++]=t,Li[To++]=e,Li[To++]=n,Li[To++]=i,og|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function lg(t,e,n,i){return ff(t,e,n,i),Ph(t)}function Fr(t,e){return ff(t,null,null,e),Ph(t)}function DS(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=t.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(s=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,s&&e!==null&&(s=31-bi(n),t=a.hiddenUpdates,i=t[s],i===null?t[s]=[e]:i.push(e),e.lane=n|536870912),a):null}function Ph(t){if(50<xc)throw xc=0,Pm=null,Error(nt(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var wo={};function BA(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(t,e,n,i){return new BA(t,e,n,i)}function cg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ws(t,e){var n=t.alternate;return n===null?(n=vi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function LS(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function _h(t,e,n,i,s,a){var r=0;if(i=t,typeof t==="function")cg(t)&&(r=1);else if(typeof t==="string")r=WR(t,n,vs.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case nm:return t=vi(31,n,e,s),t.elementType=nm,t.lanes=a,t;case vo:return Mr(n.children,s,a,e);case Kx:r=8,s|=24;break;case $p:return t=vi(12,n,e,s|2),t.elementType=$p,t.lanes=a,t;case tm:return t=vi(13,n,e,s),t.elementType=tm,t.lanes=a,t;case em:return t=vi(19,n,e,s),t.elementType=em,t.lanes=a,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case Gs:r=10;break t;case Jx:r=9;break t;case Km:r=11;break t;case Jm:r=14;break t;case ba:r=16,i=null;break t}r=29,n=Error(nt(130,t===null?"null":typeof t,"")),i=null}return e=vi(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function Mr(t,e,n,i){return t=vi(7,t,i,e),t.lanes=n,t}function Dp(t,e,n){return t=vi(6,t,null,e),t.lanes=n,t}function US(t){var e=vi(18,null,null,0);return e.stateNode=t,e}function Lp(t,e,n){return e=vi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var q_=new WeakMap;function Fi(t,e){if(typeof t==="object"&&t!==null){var n=q_.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:A_(e)},q_.set(t,e),e}return{value:t,source:e,stack:A_(e)}}var Ao=[],Ro=0,Fh=null,wc=0,Oi=[],Ii=0,Ha=null,ms=1,gs="";function zs(t,e){Ao[Ro++]=wc,Ao[Ro++]=Fh,Fh=t,wc=e}function OS(t,e,n){Oi[Ii++]=ms,Oi[Ii++]=gs,Oi[Ii++]=Ha,Ha=t;var i=ms;t=gs;var s=32-bi(i)-1;i&=~(1<<s),n+=1;var a=32-bi(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ms=1<<32-bi(e)+s|n<<s|i,gs=a+t}else ms=1<<a|n<<s|i,gs=t}function ug(t){t.return!==null&&(zs(t,1),OS(t,1,0))}function hg(t){for(;t===Fh;)Fh=Ao[--Ro],Ao[Ro]=null,wc=Ao[--Ro],Ao[Ro]=null;for(;t===Ha;)Ha=Oi[--Ii],Oi[Ii]=null,gs=Oi[--Ii],Oi[Ii]=null,ms=Oi[--Ii],Oi[Ii]=null}function IS(t,e){Oi[Ii++]=ms,Oi[Ii++]=gs,Oi[Ii++]=Ha,ms=e.id,gs=e.overflow,Ha=t}var Hn=null,He=null,ue=!1,Oa=null,Bi=!1,gm=Error(nt(519));function Ga(t){var e=Error(nt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ac(Fi(e,t)),gm}function Y_(t){var{stateNode:e,type:n,memoizedProps:i}=t;switch(e[zn]=t,e[fi]=i,n){case"dialog":ne("cancel",e),ne("close",e);break;case"iframe":case"object":case"embed":ne("load",e);break;case"video":case"audio":for(n=0;n<Dc.length;n++)ne(Dc[n],e);break;case"source":ne("error",e);break;case"img":case"image":case"link":ne("error",e),ne("load",e);break;case"details":ne("toggle",e);break;case"input":ne("invalid",e),hS(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ne("invalid",e);break;case"textarea":ne("invalid",e),dS(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||mM(e.textContent,n)?(i.popover!=null&&(ne("beforetoggle",e),ne("toggle",e)),i.onScroll!=null&&ne("scroll",e),i.onScrollEnd!=null&&ne("scrollend",e),i.onClick!=null&&(e.onclick=ks),e=!0):e=!1,e||Ga(t,!0)}function Z_(t){for(Hn=t.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:Bi=!1;return;case 27:case 3:Bi=!0;return;default:Hn=Hn.return}}function fo(t){if(t!==Hn)return!1;if(!ue)return Z_(t),ue=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||Vm(t.type,t.memoizedProps);n=!n}if(n&&He&&Ga(t),Z_(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(nt(317));He=Ox(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(nt(317));He=Ox(t)}else e===27?(e=He,Xa(t.type)?(t=Ym,Ym=null,He=t):He=e):He=Hn?Gi(t.stateNode.nextSibling):null;return!0}function Cr(){He=Hn=null,ue=!1}function Up(){var t=Oa;return t!==null&&(ui===null?ui=t:ui.push.apply(ui,t),Oa=null),t}function Ac(t){Oa===null?Oa=[t]:Oa.push(t)}var ym=_s(null),Br=null,Vs=null;function Ea(t,e,n){Fe(ym,e._currentValue),e._currentValue=n}function Xs(t){t._currentValue=ym.current,Dn(ym)}function vm(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function _m(t,e,n,i){var s=t.child;s!==null&&(s.return=t);for(;s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<e.length;l++)if(o.context===e[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),vm(a.return,n,t),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(nt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),vm(r,n,t),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Qo(t,e,n,i){t=null;for(var s=e,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(nt(387));if(r=r.memoizedProps,r!==null){var o=s.type;Mi(s.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(s===Nh.current){if(r=s.alternate,r===null)throw Error(nt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(t!==null?t.push(Uc):t=[Uc])}s=s.return}t!==null&&_m(e,t,n,i),e.flags|=262144}function Bh(t){for(t=t.firstContext;t!==null;){if(!Mi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Nr(t){Br=t,Vs=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Gn(t){return PS(Br,t)}function rh(t,e){return Br===null&&Nr(t),PS(t,e)}function PS(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Vs===null){if(t===null)throw Error(nt(308));Vs=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Vs=Vs.next=e;return n}var zA=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},HA=mr,GA=pr,pn={$$typeof:Gs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fg(){return{controller:new zA,data:new Map,refCount:0}}function kc(t){t.refCount--,t.refCount===0&&HA(GA,function(){t.controller.abort()})}var fc=null,xm=0,Ho=0,Uo=null;function kA(t,e){if(fc===null){var n=fc=[];xm=0,Ho=Fg(),Uo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return xm++,e.then(Q_,Q_),e}function Q_(){if(--xm===0&&fc!==null){Uo!==null&&(Uo.status="fulfilled");var t=fc;fc=null,Ho=0,Uo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function VA(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var s=0;s<n.length;s++)(0,n[s])(e)},function(s){i.status="rejected",i.reason=s;for(s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var K_=Xt.S;Xt.S=function(t,e){Yb=xi(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&kA(t,e),K_!==null&&K_(t,e)};var Er=_s(null);function dg(){var t=Er.current;return t!==null?t:Ie.pooledCache}function xh(t,e){e===null?Fe(Er,Er.current):Fe(Er,e.pool)}function FS(){var t=dg();return t===null?null:{parent:pn._currentValue,pool:t}}var Ko=Error(nt(460)),pg=Error(nt(474)),df=Error(nt(542)),zh={then:function(){}};function J_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function BS(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(ks,ks),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,$_(t),t;default:if(typeof e.status==="string")e.then(ks,ks);else{if(t=Ie,t!==null&&100<t.shellSuspendCounter)throw Error(nt(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=i}},function(i){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,$_(t),t}throw Tr=e,Ko}}function xr(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw Tr=n,Ko;throw n}}var Tr=null;function j_(){if(Tr===null)throw Error(nt(459));var t=Tr;return Tr=null,t}function $_(t){if(t===Ko||t===df)throw Error(nt(483))}var Oo=null,Rc=0;function oh(t){var e=Rc;return Rc+=1,Oo===null&&(Oo=[]),BS(Oo,t,e)}function Kl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function lh(t,e){if(e.$$typeof===Cw)throw Error(nt(525));throw t=Object.prototype.toString.call(e),Error(nt(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function zS(t){function e(f,m){if(t){var _=f.deletions;_===null?(f.deletions=[m],f.flags|=16):_.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function s(f,m){return f=Ws(f,m),f.index=0,f.sibling=null,f}function a(f,m,_){if(f.index=_,!t)return f.flags|=1048576,m;if(_=f.alternate,_!==null)return _=_.index,_<m?(f.flags|=67108866,m):_;return f.flags|=67108866,m}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function o(f,m,_,x){if(m===null||m.tag!==6)return m=Dp(_,f.mode,x),m.return=f,m;return m=s(m,_),m.return=f,m}function l(f,m,_,x){var T=_.type;if(T===vo)return h(f,m,_.props.children,x,_.key);if(m!==null&&(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===ba&&xr(T)===m.type))return m=s(m,_.props),Kl(m,_),m.return=f,m;return m=_h(_.type,_.key,_.props,null,f.mode,x),Kl(m,_),m.return=f,m}function c(f,m,_,x){if(m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation)return m=Lp(_,f.mode,x),m.return=f,m;return m=s(m,_.children||[]),m.return=f,m}function h(f,m,_,x,T){if(m===null||m.tag!==7)return m=Mr(_,f.mode,x,T),m.return=f,m;return m=s(m,_),m.return=f,m}function d(f,m,_){if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return m=Dp(""+m,f.mode,_),m.return=f,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case th:return _=_h(m.type,m.key,m.props,null,f.mode,_),Kl(_,m),_.return=f,_;case tc:return m=Lp(m,f.mode,_),m.return=f,m;case ba:return m=xr(m),d(f,m,_)}if(ec(m)||Zl(m))return m=Mr(m,f.mode,_,null),m.return=f,m;if(typeof m.then==="function")return d(f,oh(m),_);if(m.$$typeof===Gs)return d(f,rh(f,m),_);lh(f,m)}return null}function u(f,m,_,x){var T=m!==null?m.key:null;if(typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint")return T!==null?null:o(f,m,""+_,x);if(typeof _==="object"&&_!==null){switch(_.$$typeof){case th:return _.key===T?l(f,m,_,x):null;case tc:return _.key===T?c(f,m,_,x):null;case ba:return _=xr(_),u(f,m,_,x)}if(ec(_)||Zl(_))return T!==null?null:h(f,m,_,x,null);if(typeof _.then==="function")return u(f,m,oh(_),x);if(_.$$typeof===Gs)return u(f,m,rh(f,_),x);lh(f,_)}return null}function p(f,m,_,x,T){if(typeof x==="string"&&x!==""||typeof x==="number"||typeof x==="bigint")return f=f.get(_)||null,o(m,f,""+x,T);if(typeof x==="object"&&x!==null){switch(x.$$typeof){case th:return f=f.get(x.key===null?_:x.key)||null,l(m,f,x,T);case tc:return f=f.get(x.key===null?_:x.key)||null,c(m,f,x,T);case ba:return x=xr(x),p(f,m,_,x,T)}if(ec(x)||Zl(x))return f=f.get(_)||null,h(m,f,x,T,null);if(typeof x.then==="function")return p(f,m,_,oh(x),T);if(x.$$typeof===Gs)return p(f,m,_,rh(m,x),T);lh(m,x)}return null}function v(f,m,_,x){for(var T=null,A=null,y=m,M=m=0,R=null;y!==null&&M<_.length;M++){y.index>M?(R=y,y=null):R=y.sibling;var O=u(f,y,_[M],x);if(O===null){y===null&&(y=R);break}t&&y&&O.alternate===null&&e(f,y),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O,y=R}if(M===_.length)return n(f,y),ue&&zs(f,M),T;if(y===null){for(;M<_.length;M++)y=d(f,_[M],x),y!==null&&(m=a(y,m,M),A===null?T=y:A.sibling=y,A=y);return ue&&zs(f,M),T}for(y=i(y);M<_.length;M++)R=p(y,f,M,_[M],x),R!==null&&(t&&R.alternate!==null&&y.delete(R.key===null?M:R.key),m=a(R,m,M),A===null?T=R:A.sibling=R,A=R);return t&&y.forEach(function(C){return e(f,C)}),ue&&zs(f,M),T}function S(f,m,_,x){if(_==null)throw Error(nt(151));for(var T=null,A=null,y=m,M=m=0,R=null,O=_.next();y!==null&&!O.done;M++,O=_.next()){y.index>M?(R=y,y=null):R=y.sibling;var C=u(f,y,O.value,x);if(C===null){y===null&&(y=R);break}t&&y&&C.alternate===null&&e(f,y),m=a(C,m,M),A===null?T=C:A.sibling=C,A=C,y=R}if(O.done)return n(f,y),ue&&zs(f,M),T;if(y===null){for(;!O.done;M++,O=_.next())O=d(f,O.value,x),O!==null&&(m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return ue&&zs(f,M),T}for(y=i(y);!O.done;M++,O=_.next())O=p(y,f,M,O.value,x),O!==null&&(t&&O.alternate!==null&&y.delete(O.key===null?M:O.key),m=a(O,m,M),A===null?T=O:A.sibling=O,A=O);return t&&y.forEach(function(H){return e(f,H)}),ue&&zs(f,M),T}function g(f,m,_,x){if(typeof _==="object"&&_!==null&&_.type===vo&&_.key===null&&(_=_.props.children),typeof _==="object"&&_!==null){switch(_.$$typeof){case th:t:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===vo){if(m.tag===7){n(f,m.sibling),x=s(m,_.props.children),x.return=f,f=x;break t}}else if(m.elementType===T||typeof T==="object"&&T!==null&&T.$$typeof===ba&&xr(T)===m.type){n(f,m.sibling),x=s(m,_.props),Kl(x,_),x.return=f,f=x;break t}n(f,m);break}else e(f,m);m=m.sibling}_.type===vo?(x=Mr(_.props.children,f.mode,x,_.key),x.return=f,f=x):(x=_h(_.type,_.key,_.props,null,f.mode,x),Kl(x,_),x.return=f,f=x)}return r(f);case tc:t:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(f,m.sibling),x=s(m,_.children||[]),x.return=f,f=x;break t}else{n(f,m);break}else e(f,m);m=m.sibling}x=Lp(_,f.mode,x),x.return=f,f=x}return r(f);case ba:return _=xr(_),g(f,m,_,x)}if(ec(_))return v(f,m,_,x);if(Zl(_)){if(T=Zl(_),typeof T!=="function")throw Error(nt(150));return _=T.call(_),S(f,m,_,x)}if(typeof _.then==="function")return g(f,m,oh(_),x);if(_.$$typeof===Gs)return g(f,m,rh(f,_),x);lh(f,_)}return typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint"?(_=""+_,m!==null&&m.tag===6?(n(f,m.sibling),x=s(m,_),x.return=f,f=x):(n(f,m),x=Dp(_,f.mode,x),x.return=f,f=x),r(f)):n(f,m)}return function(f,m,_,x){try{Rc=0;var T=g(f,m,_,x);return Oo=null,T}catch(y){if(y===Ko||y===df)throw y;var A=vi(29,y,null,f.mode);return A.lanes=x,A.return=f,A}finally{}}}var Dr=zS(!0),HS=zS(!1),Ma=!1;function mg(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function wr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ar(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(ge&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,e=Ph(t),DS(t,null,n),e}return ff(t,i,e,n),Ph(t)}function dc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,iS(t,n)}}function Op(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var bm=!1;function pc(){if(bm){var t=Uo;if(t!==null)throw t}}function mc(t,e,n,i){bm=!1;var s=t.updateQueue;Ma=!1;var{firstBaseUpdate:a,lastBaseUpdate:r}=s,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,h=c=l=null,o=a;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?(oe&u)===u:(i&u)===u){u!==0&&u===Ho&&(bm=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=t,S=o;u=e;var g=n;switch(S.tag){case 1:if(v=S.payload,typeof v==="function"){d=v.call(g,d,u);break t}d=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,u=typeof v==="function"?v.call(g,d,u):v,u===null||u===void 0)break t;d=Ge({},d,u);break t;case 2:Ma=!0}}u=o.callback,u!==null&&(t.flags|=64,p&&(t.flags|=8192),p=s.callbacks,p===null?s.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,r|=u;if(o=o.next,o===null)if(o=s.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}while(1);h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,a===null&&(s.shared.lanes=0),Va|=r,t.lanes=r,t.memoizedState=d}}function GS(t,e){if(typeof t!=="function")throw Error(nt(191,t));t.call(e)}function kS(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)GS(n[t],e)}var Go=_s(null),Hh=_s(0);function tx(t,e){t=Js,Fe(Hh,t),Fe(Go,e),Js=t|e.baseLanes}function Mm(){Fe(Hh,Js),Fe(Go,Go.current)}function gg(){Js=Hh.current,Dn(Go),Dn(Hh)}var Ei=_s(null),zi=null;function Ta(t){var e=t.alternate;Fe(an,an.current&1),Fe(Ei,t),zi===null&&(e===null||Go.current!==null?zi=t:e.memoizedState!==null&&(zi=t))}function Em(t){Fe(an,an.current),Fe(Ei,t),zi===null&&(zi=t)}function VS(t){t.tag===22?(Fe(an,an.current),Fe(Ei,t),zi===null&&(zi=t)):wa(t)}function wa(){Fe(an,an.current),Fe(Ei,Ei.current)}function yi(t){Dn(Ei),zi===t&&(zi=null),Dn(an)}var an=_s(0);function Gh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Xm(n)||qm(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Zs=0,Qt=null,Le=null,fn=null,kh=!1,Io=!1,Lr=!1,Vh=0,Cc=0,Po=null,WA=0;function je(){throw Error(nt(321))}function yg(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Mi(t[n],e[n]))return!1;return!0}function vg(t,e,n,i,s,a){return Zs=a,Qt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xt.H=t===null||t.memoizedState===null?xb:Cg,Lr=!1,a=n(i,s),Lr=!1,Io&&(a=XS(e,n,i,s)),WS(t),a}function WS(t){Xt.H=Nc;var e=Le!==null&&Le.next!==null;if(Zs=0,fn=Le=Qt=null,kh=!1,Cc=0,Po=null,e)throw Error(nt(300));t===null||mn||(t=t.dependencies,t!==null&&Bh(t)&&(mn=!0))}function XS(t,e,n,i){Qt=t;var s=0;do{if(Io&&(Po=null),Cc=0,Io=!1,25<=s)throw Error(nt(301));if(s+=1,fn=Le=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Xt.H=Sb,a=e(n,i)}while(Io);return a}function XA(){var t=Xt.H,e=t.useState()[0];return e=typeof e.then==="function"?Vc(e):e,t=t.useState()[0],(Le!==null?Le.memoizedState:null)!==t&&(Qt.flags|=1024),e}function _g(){var t=Vh!==0;return Vh=0,t}function xg(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Sg(t){if(kh){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}kh=!1}Zs=0,fn=Le=Qt=null,Io=!1,Cc=Vh=0,Po=null}function si(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?Qt.memoizedState=fn=t:fn=fn.next=t,fn}function rn(){if(Le===null){var t=Qt.alternate;t=t!==null?t.memoizedState:null}else t=Le.next;var e=fn===null?Qt.memoizedState:fn.next;if(e!==null)fn=e,Le=t;else{if(t===null){if(Qt.alternate===null)throw Error(nt(467));throw Error(nt(310))}Le=t,t={memoizedState:Le.memoizedState,baseState:Le.baseState,baseQueue:Le.baseQueue,queue:Le.queue,next:null},fn===null?Qt.memoizedState=fn=t:fn=fn.next=t}return fn}function pf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vc(t){var e=Cc;return Cc+=1,Po===null&&(Po=[]),t=BS(Po,t,e),e=Qt,(fn===null?e.memoizedState:fn.next)===null&&(e=e.alternate,Xt.H=e===null||e.memoizedState===null?xb:Cg),t}function mf(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return Vc(t);if(t.$$typeof===Gs)return Gn(t)}throw Error(nt(438,String(t)))}function bg(t){var e=null,n=Qt.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=Qt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=pf(),Qt.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=Nw;return e.index++,n}function Qs(t,e){return typeof e==="function"?e(t):e}function Sh(t){var e=rn();return Mg(e,Le,t)}function Mg(t,e,n){var i=t.queue;if(i===null)throw Error(nt(311));i.lastRenderedReducer=n;var s=t.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}e.baseQueue=s=a,i.pending=null}if(a=t.baseState,s===null)t.memoizedState=a;else{e=s.next;var o=r=null,l=null,c=e,h=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(oe&d)===d:(Zs&d)===d){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Ho&&(h=!0);else if((Zs&u)===u){c=c.next,u===Ho&&(h=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,Qt.lanes|=u,Va|=u;d=c.action,Lr&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else u={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Qt.lanes|=d,Va|=d;c=c.next}while(c!==null&&c!==e);if(l===null?r=a:l.next=o,!Mi(a,t.memoizedState)&&(mn=!0,h&&(n=Uo,n!==null)))throw n;t.memoizedState=a,t.baseState=r,t.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Ip(t){var e=rn(),n=e.queue;if(n===null)throw Error(nt(311));n.lastRenderedReducer=t;var{dispatch:i,pending:s}=n,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);Mi(a,e.memoizedState)||(mn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function qS(t,e,n){var i=Qt,s=rn(),a=ue;if(a){if(n===void 0)throw Error(nt(407));n=n()}else n=e();var r=!Mi((Le||s).memoizedState,n);if(r&&(s.memoizedState=n,mn=!0),s=s.queue,Eg(QS.bind(null,i,s,t),[t]),s.getSnapshot!==e||r||fn!==null&&fn.memoizedState.tag&1){if(i.flags|=2048,ko(9,{destroy:void 0},ZS.bind(null,i,s,n,e),null),Ie===null)throw Error(nt(349));a||(Zs&127)!==0||YS(i,e,n)}return n}function YS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Qt.updateQueue,e===null?(e=pf(),Qt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ZS(t,e,n,i){e.value=n,e.getSnapshot=i,KS(e)&&JS(t)}function QS(t,e,n){return n(function(){KS(e)&&JS(t)})}function KS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Mi(t,n)}catch(i){return!0}}function JS(t){var e=Fr(t,2);e!==null&&hi(e,t,2)}function Tm(t){var e=si();if(typeof t==="function"){var n=t;if(t=n(),Lr){Ra(!0);try{n()}finally{Ra(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qs,lastRenderedState:t},e}function jS(t,e,n,i){return t.baseState=n,Mg(t,Le,typeof i==="function"?i:Qs)}function qA(t,e,n,i,s){if(yf(t))throw Error(nt(485));if(t=e.action,t!==null){var a={payload:s,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Xt.T!==null?n(!0):a.isTransition=!1,i(a),n=e.pending,n===null?(a.next=e.pending=a,$S(e,a)):(a.next=n.next,e.pending=n.next=a)}}function $S(t,e){var{action:n,payload:i}=e,s=t.state;if(e.isTransition){var a=Xt.T,r={};Xt.T=r;try{var o=n(s,i),l=Xt.S;l!==null&&l(r,o),ex(t,e,o)}catch(c){wm(t,e,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Xt.T=a}}else try{a=n(s,i),ex(t,e,a)}catch(c){wm(t,e,c)}}function ex(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(i){nx(t,e,i)},function(i){return wm(t,e,i)}):nx(t,e,n)}function nx(t,e,n){e.status="fulfilled",e.value=n,tb(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,$S(t,n)))}function wm(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,tb(e),e=e.next;while(e!==i)}t.action=null}function tb(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function eb(t,e){return e}function ix(t,e){if(ue){var n=Ie.formState;if(n!==null){t:{var i=Qt;if(ue){if(He){e:{var s=He;for(var a=Bi;s.nodeType!==8;){if(!a){s=null;break e}if(s=Gi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){He=Gi(s.nextSibling),i=s.data==="F!";break t}}Ga(i)}i=!1}i&&(e=n[0])}}return n=si(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:eb,lastRenderedState:e},n.queue=i,n=yb.bind(null,Qt,i),i.dispatch=n,i=Tm(!1),a=Rg.bind(null,Qt,!1,i.queue),i=si(),s={state:e,dispatch:null,action:t,pending:null},i.queue=s,n=qA.bind(null,Qt,s,a,n),s.dispatch=n,i.memoizedState=t,[e,n,!1]}function sx(t){var e=rn();return nb(e,Le,t)}function nb(t,e,n){if(e=Mg(t,e,eb)[0],t=Sh(Qs)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var i=Vc(e)}catch(r){if(r===Ko)throw df;throw r}else i=e;e=rn();var s=e.queue,a=s.dispatch;return n!==e.memoizedState&&(Qt.flags|=2048,ko(9,{destroy:void 0},YA.bind(null,s,n),null)),[i,a,t]}function YA(t,e){t.action=e}function ax(t){var e=rn(),n=Le;if(n!==null)return nb(e,n,t);rn(),e=e.memoizedState,n=rn();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function ko(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=Qt.updateQueue,e===null&&(e=pf(),Qt.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function ib(){return rn().memoizedState}function bh(t,e,n,i){var s=si();Qt.flags|=t,s.memoizedState=ko(1|e,{destroy:void 0},n,i===void 0?null:i)}function gf(t,e,n,i){var s=rn();i=i===void 0?null:i;var a=s.memoizedState.inst;Le!==null&&i!==null&&yg(i,Le.memoizedState.deps)?s.memoizedState=ko(e,a,n,i):(Qt.flags|=t,s.memoizedState=ko(1|e,a,n,i))}function rx(t,e){bh(8390656,8,t,e)}function Eg(t,e){gf(2048,8,t,e)}function ZA(t){Qt.flags|=4;var e=Qt.updateQueue;if(e===null)e=pf(),Qt.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function sb(t){var e=rn().memoizedState;return ZA({ref:e,nextImpl:t}),function(){if((ge&2)!==0)throw Error(nt(440));return e.impl.apply(void 0,arguments)}}function ab(t,e){return gf(4,2,t,e)}function rb(t,e){return gf(4,4,t,e)}function ob(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function lb(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,gf(4,4,ob.bind(null,e,t),n)}function Tg(){}function cb(t,e){var n=rn();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&yg(e,i[1]))return i[0];return n.memoizedState=[t,e],t}function ub(t,e){var n=rn();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&yg(e,i[1]))return i[0];if(i=t(),Lr){Ra(!0);try{t()}finally{Ra(!1)}}return n.memoizedState=[i,e],i}function wg(t,e,n){if(n===void 0||(Zs&1073741824)!==0&&(oe&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=Qb(),Qt.lanes|=t,Va|=t,n}function hb(t,e,n,i){if(Mi(n,e))return n;if(Go.current!==null)return t=wg(t,n,i),Mi(t,e)||(mn=!0),t;if((Zs&42)===0||(Zs&1073741824)!==0&&(oe&261930)===0)return mn=!0,t.memoizedState=n;return t=Qb(),Qt.lanes|=t,Va|=t,e}function fb(t,e,n,i,s){var a=ye.p;ye.p=a!==0&&8>a?a:8;var r=Xt.T,o={};Xt.T=o,Rg(t,!1,e,n);try{var l=s(),c=Xt.S;if(c!==null&&c(o,l),l!==null&&typeof l==="object"&&typeof l.then==="function"){var h=VA(l,i);gc(t,e,h,Hi(t))}else gc(t,e,i,Hi(t))}catch(d){gc(t,e,{then:function(){},status:"rejected",reason:d},Hi())}finally{ye.p=a,r!==null&&o.types!==null&&(r.types=o.types),Xt.T=r}}function QA(){}function Am(t,e,n,i){if(t.tag!==5)throw Error(nt(476));var s=db(t).queue;fb(t,s,e,br,n===null?QA:function(){return pb(t),n(i)})}function db(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:br,baseState:br,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qs,lastRenderedState:br},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qs,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function pb(t){var e=db(t);e.next===null&&(e=t.alternate.memoizedState),gc(t,e.next.queue,{},Hi())}function Ag(){return Gn(Uc)}function mb(){return rn().memoizedState}function gb(){return rn().memoizedState}function KA(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Hi();t=wr(n);var i=Ar(e,t,n);i!==null&&(hi(i,e,n),dc(i,e,n)),e={cache:fg()},t.payload=e;return}e=e.return}}function JA(t,e,n){var i=Hi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},yf(t)?vb(e,n):(n=lg(t,e,n,i),n!==null&&(hi(n,t,i),_b(n,e,i)))}function yb(t,e,n){var i=Hi();gc(t,e,n,i)}function gc(t,e,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(yf(t))vb(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Mi(o,r))return ff(t,e,s,0),Ie===null&&hf(),!1}catch(l){}finally{}if(n=lg(t,e,s,i),n!==null)return hi(n,t,i),_b(n,e,i),!0}return!1}function Rg(t,e,n,i){if(i={lane:2,revertLane:Fg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},yf(t)){if(e)throw Error(nt(479))}else e=lg(t,n,i,2),e!==null&&hi(e,t,2)}function yf(t){var e=t.alternate;return t===Qt||e!==null&&e===Qt}function vb(t,e){Io=kh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function _b(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,iS(t,n)}}var Nc={readContext:Gn,use:mf,useCallback:je,useContext:je,useEffect:je,useImperativeHandle:je,useLayoutEffect:je,useInsertionEffect:je,useMemo:je,useReducer:je,useRef:je,useState:je,useDebugValue:je,useDeferredValue:je,useTransition:je,useSyncExternalStore:je,useId:je,useHostTransitionStatus:je,useFormState:je,useActionState:je,useOptimistic:je,useMemoCache:je,useCacheRefresh:je};Nc.useEffectEvent=je;var xb={readContext:Gn,use:mf,useCallback:function(t,e){return si().memoizedState=[t,e===void 0?null:e],t},useContext:Gn,useEffect:rx,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,bh(4194308,4,ob.bind(null,e,t),n)},useLayoutEffect:function(t,e){return bh(4194308,4,t,e)},useInsertionEffect:function(t,e){bh(4,2,t,e)},useMemo:function(t,e){var n=si();e=e===void 0?null:e;var i=t();if(Lr){Ra(!0);try{t()}finally{Ra(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=si();if(n!==void 0){var s=n(e);if(Lr){Ra(!0);try{n(e)}finally{Ra(!1)}}}else s=e;return i.memoizedState=i.baseState=s,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},i.queue=t,t=t.dispatch=JA.bind(null,Qt,t),[i.memoizedState,t]},useRef:function(t){var e=si();return t={current:t},e.memoizedState=t},useState:function(t){t=Tm(t);var e=t.queue,n=yb.bind(null,Qt,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:Tg,useDeferredValue:function(t,e){var n=si();return wg(n,t,e)},useTransition:function(){var t=Tm(!1);return t=fb.bind(null,Qt,t.queue,!0,!1),si().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=Qt,s=si();if(ue){if(n===void 0)throw Error(nt(407));n=n()}else{if(n=e(),Ie===null)throw Error(nt(349));(oe&127)!==0||YS(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,rx(QS.bind(null,i,a,t),[t]),i.flags|=2048,ko(9,{destroy:void 0},ZS.bind(null,i,a,n,e),null),n},useId:function(){var t=si(),e=Ie.identifierPrefix;if(ue){var n=gs,i=ms;n=(i&~(1<<32-bi(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Vh++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=WA++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Ag,useFormState:ix,useActionState:ix,useOptimistic:function(t){var e=si();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=Rg.bind(null,Qt,!0,n),n.dispatch=e,[t,e]},useMemoCache:bg,useCacheRefresh:function(){return si().memoizedState=KA.bind(null,Qt)},useEffectEvent:function(t){var e=si(),n={impl:t};return e.memoizedState=n,function(){if((ge&2)!==0)throw Error(nt(440));return n.impl.apply(void 0,arguments)}}},Cg={readContext:Gn,use:mf,useCallback:cb,useContext:Gn,useEffect:Eg,useImperativeHandle:lb,useInsertionEffect:ab,useLayoutEffect:rb,useMemo:ub,useReducer:Sh,useRef:ib,useState:function(){return Sh(Qs)},useDebugValue:Tg,useDeferredValue:function(t,e){var n=rn();return hb(n,Le.memoizedState,t,e)},useTransition:function(){var t=Sh(Qs)[0],e=rn().memoizedState;return[typeof t==="boolean"?t:Vc(t),e]},useSyncExternalStore:qS,useId:mb,useHostTransitionStatus:Ag,useFormState:sx,useActionState:sx,useOptimistic:function(t,e){var n=rn();return jS(n,Le,t,e)},useMemoCache:bg,useCacheRefresh:gb};Cg.useEffectEvent=sb;var Sb={readContext:Gn,use:mf,useCallback:cb,useContext:Gn,useEffect:Eg,useImperativeHandle:lb,useInsertionEffect:ab,useLayoutEffect:rb,useMemo:ub,useReducer:Ip,useRef:ib,useState:function(){return Ip(Qs)},useDebugValue:Tg,useDeferredValue:function(t,e){var n=rn();return Le===null?wg(n,t,e):hb(n,Le.memoizedState,t,e)},useTransition:function(){var t=Ip(Qs)[0],e=rn().memoizedState;return[typeof t==="boolean"?t:Vc(t),e]},useSyncExternalStore:qS,useId:mb,useHostTransitionStatus:Ag,useFormState:ax,useActionState:ax,useOptimistic:function(t,e){var n=rn();if(Le!==null)return jS(n,Le,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:bg,useCacheRefresh:gb};Sb.useEffectEvent=sb;function Pp(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n===null||n===void 0?e:Ge({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Rm={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Hi(),s=wr(i);s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=Ar(t,s,i),e!==null&&(hi(e,t,i),dc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Hi(),s=wr(i);s.tag=1,s.payload=e,n!==void 0&&n!==null&&(s.callback=n),e=Ar(t,s,i),e!==null&&(hi(e,t,i),dc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Hi(),i=wr(n);i.tag=2,e!==void 0&&e!==null&&(i.callback=e),e=Ar(t,i,n),e!==null&&(hi(e,t,n),dc(e,t,n))}};function ox(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!Tc(n,i)||!Tc(s,a):!0}function lx(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Rm.enqueueReplaceState(e,e.state,null)}function Ur(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Ge({},n));for(var s in t)n[s]===void 0&&(n[s]=t[s])}return n}function jA(t){Ih(t)}function $A(t){console.error(t)}function tR(t){Ih(t)}function Wh(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function cx(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Cm(t,e,n){return n=wr(n),n.tag=3,n.payload={element:null},n.callback=function(){Wh(t,e)},n}function bb(t){return t=wr(t),t.tag=3,t}function Mb(t,e,n,i){var s=n.type.getDerivedStateFromError;if(typeof s==="function"){var a=i.value;t.payload=function(){return s(a)},t.callback=function(){cx(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(t.callback=function(){cx(e,n,i),typeof s!=="function"&&(Ia===null?Ia=new Set([this]):Ia.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function eR(t,e,n,i,s){if(n.flags|=32768,i!==null&&typeof i==="object"&&typeof i.then==="function"){if(e=n.alternate,e!==null&&Qo(e,n,s,!0),n=Ei.current,n!==null){switch(n.tag){case 31:case 13:return zi===null?Qh():n.alternate===null&&$e===0&&($e=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===zh?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),Yp(t,i,s)),!1;case 22:return n.flags|=65536,i===zh?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),Yp(t,i,s)),!1}throw Error(nt(435,n.tag))}return Yp(t,i,s),Qh(),!1}if(ue)return e=Ei.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,i!==gm&&(t=Error(nt(422),{cause:i}),Ac(Fi(t,n)))):(i!==gm&&(e=Error(nt(423),{cause:i}),Ac(Fi(e,n))),t=t.current.alternate,t.flags|=65536,s&=-s,t.lanes|=s,i=Fi(i,n),s=Cm(t.stateNode,i,s),Op(t,s),$e!==4&&($e=2)),!1;var a=Error(nt(520),{cause:i});if(a=Fi(a,n),_c===null?_c=[a]:_c.push(a),$e!==4&&($e=2),e===null)return!0;i=Fi(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=s&-s,n.lanes|=t,t=Cm(n.stateNode,i,t),Op(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||a!==null&&typeof a.componentDidCatch==="function"&&(Ia===null||!Ia.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=bb(s),Mb(s,t,n,i),Op(n,s),!1}n=n.return}while(n!==null);return!1}var Ng=Error(nt(461)),mn=!1;function Bn(t,e,n,i){e.child=t===null?HS(e,null,n,i):Dr(e,t.child,n,i)}function ux(t,e,n,i,s){n=n.render;var a=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;if(Nr(e),i=vg(t,e,n,r,a,s),o=_g(),t!==null&&!mn)return xg(t,e,s),Ks(t,e,s);return ue&&o&&ug(e),e.flags|=1,Bn(t,e,i,s),e.child}function hx(t,e,n,i,s){if(t===null){var a=n.type;if(typeof a==="function"&&!cg(a)&&a.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=a,Eb(t,e,a,i,s);return t=_h(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t}if(a=t.child,!Dg(t,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Tc,n(r,i)&&t.ref===e.ref)return Ks(t,e,s)}return e.flags|=1,t=Ws(a,i),t.ref=e.ref,t.return=e,e.child=t}function Eb(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(Tc(a,i)&&t.ref===e.ref)if(mn=!1,e.pendingProps=i=a,Dg(t,s))(t.flags&131072)!==0&&(mn=!0);else return e.lanes=t.lanes,Ks(t,e,s)}return Nm(t,e,n,i,s)}function Tb(t,e,n,i){var s=i.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){i=e.child=t.child;for(s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,e.child=null;return fx(t,e,a,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&xh(e,a!==null?a.cachePool:null),a!==null?tx(e,a):Mm(),VS(e);else return i=e.lanes=536870912,fx(t,e,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(xh(e,a.cachePool),tx(e,a),wa(e),e.memoizedState=null):(t!==null&&xh(e,null),Mm(),wa(e));return Bn(t,e,s,n),e.child}function ac(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function fx(t,e,n,i,s){var a=dg();return a=a===null?null:{parent:pn._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&xh(e,null),Mm(),VS(e),t!==null&&Qo(t,e,i,!0),e.childLanes=s,null}function Mh(t,e){return e=Xh({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function dx(t,e,n){return Dr(e,t.child,null,n),t=Mh(e,e.pendingProps),t.flags|=2,yi(e),e.memoizedState=null,t}function nR(t,e,n){var i=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ue){if(i.mode==="hidden")return t=Mh(e,i),e.lanes=536870912,ac(null,t);if(Em(e),(t=He)?(t=vM(t,Bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:ms,overflow:gs}:null,retryLane:536870912,hydrationErrors:null},n=US(t),n.return=e,e.child=n,Hn=e,He=null)):t=null,t===null)throw Ga(e);return e.lanes=536870912,null}return Mh(e,i)}var a=t.memoizedState;if(a!==null){var r=a.dehydrated;if(Em(e),s)if(e.flags&256)e.flags&=-257,e=dx(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(nt(558));else if(mn||Qo(t,e,n,!1),s=(n&t.childLanes)!==0,mn||s){if(i=Ie,i!==null&&(r=sS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Fr(t,r),hi(i,t,r),Ng;Qh(),e=dx(t,e,n)}else t=a.treeContext,He=Gi(r.nextSibling),Hn=e,ue=!0,Oa=null,Bi=!1,t!==null&&IS(e,t),e=Mh(e,i),e.flags|=4096;return e}return t=Ws(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Eh(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(nt(284));if(t===null||t.ref!==n)e.flags|=4194816}}function Nm(t,e,n,i,s){if(Nr(e),n=vg(t,e,n,i,void 0,s),i=_g(),t!==null&&!mn)return xg(t,e,s),Ks(t,e,s);return ue&&i&&ug(e),e.flags|=1,Bn(t,e,n,s),e.child}function px(t,e,n,i,s,a){if(Nr(e),e.updateQueue=null,n=XS(e,i,n,s),WS(t),i=_g(),t!==null&&!mn)return xg(t,e,a),Ks(t,e,a);return ue&&i&&ug(e),e.flags|=1,Bn(t,e,n,a),e.child}function mx(t,e,n,i,s){if(Nr(e),e.stateNode===null){var a=wo,r=n.contextType;typeof r==="object"&&r!==null&&(a=Gn(r)),a=new n(i,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Rm,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=i,a.state=e.memoizedState,a.refs={},mg(e),r=n.contextType,a.context=typeof r==="object"&&r!==null?Gn(r):wo,a.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(Pp(e,n,r,i),a.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof a.getSnapshotBeforeUpdate==="function"||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(r=a.state,typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Rm.enqueueReplaceState(a,a.state,null),mc(e,i,a,s),pc(),a.state=e.memoizedState),typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!0}else if(t===null){a=e.stateNode;var o=e.memoizedProps,l=Ur(n,o);a.props=l;var c=a.context,h=n.contextType;r=wo,typeof h==="object"&&h!==null&&(r=Gn(h));var d=n.getDerivedStateFromProps;h=typeof d==="function"||typeof a.getSnapshotBeforeUpdate==="function",o=e.pendingProps!==o,h||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(o||c!==r)&&lx(e,a,i,r),Ma=!1;var u=e.memoizedState;a.state=u,mc(e,i,a,s),pc(),c=e.memoizedState,o||u!==c||Ma?(typeof d==="function"&&(Pp(e,n,d,i),c=e.memoizedState),(l=Ma||ox(e,n,l,i,u,c,r))?(h||typeof a.UNSAFE_componentWillMount!=="function"&&typeof a.componentWillMount!=="function"||(typeof a.componentWillMount==="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==="function"&&(e.flags|=4194308)):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount==="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Sm(t,e),r=e.memoizedProps,h=Ur(n,r),a.props=h,d=e.pendingProps,u=a.context,c=n.contextType,l=wo,typeof c==="object"&&c!==null&&(l=Gn(c)),o=n.getDerivedStateFromProps,(c=typeof o==="function"||typeof a.getSnapshotBeforeUpdate==="function")||typeof a.UNSAFE_componentWillReceiveProps!=="function"&&typeof a.componentWillReceiveProps!=="function"||(r!==d||u!==l)&&lx(e,a,i,l),Ma=!1,u=e.memoizedState,a.state=u,mc(e,i,a,s),pc();var p=e.memoizedState;r!==d||u!==p||Ma||t!==null&&t.dependencies!==null&&Bh(t.dependencies)?(typeof o==="function"&&(Pp(e,n,o,i),p=e.memoizedState),(h=Ma||ox(e,n,h,i,u,p,l)||t!==null&&t.dependencies!==null&&Bh(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!=="function"&&typeof a.componentWillUpdate!=="function"||(typeof a.componentWillUpdate==="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate==="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate==="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),a.props=i,a.state=p,a.context=l,i=h):(typeof a.componentDidUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return a=i,Eh(t,e),i=(e.flags&128)!==0,a||i?(a=e.stateNode,n=i&&typeof n.getDerivedStateFromError!=="function"?null:a.render(),e.flags|=1,t!==null&&i?(e.child=Dr(e,t.child,null,s),e.child=Dr(e,null,n,s)):Bn(t,e,n,s),e.memoizedState=a.state,t=e.child):t=Ks(t,e,s),t}function gx(t,e,n,i){return Cr(),e.flags|=256,Bn(t,e,n,i),e.child}var Fp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Bp(t){return{baseLanes:t,cachePool:FS()}}function zp(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=_i),t}function wb(t,e,n){var i=e.pendingProps,s=!1,a=(e.flags&128)!==0,r;if((r=a)||(r=t!==null&&t.memoizedState===null?!1:(an.current&2)!==0),r&&(s=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(ue){if(s?Ta(e):wa(e),(t=He)?(t=vM(t,Bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:ms,overflow:gs}:null,retryLane:536870912,hydrationErrors:null},n=US(t),n.return=e,e.child=n,Hn=e,He=null)):t=null,t===null)throw Ga(e);return qm(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;if(i=i.fallback,s)return wa(e),s=e.mode,o=Xh({mode:"hidden",children:o},s),i=Mr(i,s,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Bp(n),i.childLanes=zp(t,r,n),e.memoizedState=Fp,ac(null,i);return Ta(e),Dm(e,o)}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)e.flags&256?(Ta(e),e.flags&=-257,e=Hp(t,e,n)):e.memoizedState!==null?(wa(e),e.child=t.child,e.flags|=128,e=null):(wa(e),o=i.fallback,s=e.mode,i=Xh({mode:"visible",children:i.children},s),o=Mr(o,s,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,Dr(e,t.child,null,n),i=e.child,i.memoizedState=Bp(n),i.childLanes=zp(t,r,n),e.memoizedState=Fp,e=ac(null,i));else if(Ta(e),qm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(nt(419)),i.stack="",i.digest=r,Ac({value:i,source:null,stack:null}),e=Hp(t,e,n)}else if(mn||Qo(t,e,n,!1),r=(n&t.childLanes)!==0,mn||r){if(r=Ie,r!==null&&(i=sS(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Fr(t,i),hi(r,t,i),Ng;Xm(o)||Qh(),e=Hp(t,e,n)}else Xm(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,He=Gi(o.nextSibling),Hn=e,ue=!0,Oa=null,Bi=!1,t!==null&&IS(e,t),e=Dm(e,i.children),e.flags|=4096);return e}if(s)return wa(e),o=i.fallback,s=e.mode,l=t.child,c=l.sibling,i=Ws(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Ws(c,o):(o=Mr(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,ac(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Bp(n):(s=o.cachePool,s!==null?(l=pn._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=FS(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=zp(t,r,n),e.memoizedState=Fp,ac(t.child,i);return Ta(e),n=t.child,t=n.sibling,n=Ws(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function Dm(t,e){return e=Xh({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Xh(t,e){return t=vi(22,t,null,e),t.lanes=0,t}function Hp(t,e,n){return Dr(e,t.child,null,n),t=Dm(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function yx(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),vm(t.return,e,n)}function Gp(t,e,n,i,s,a){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Ab(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=an.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Fe(an,r),Bn(t,e,i,n),i=ue?wc:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&yx(t,n,e);else if(t.tag===19)yx(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(s){case"forwards":n=e.child;for(s=null;n!==null;)t=n.alternate,t!==null&&Gh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Gp(e,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":n=null,s=e.child;for(e.child=null;s!==null;){if(t=s.alternate,t!==null&&Gh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Gp(e,!0,n,null,a,i);break;case"together":Gp(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function Ks(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Va|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Qo(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(nt(153));if(e.child!==null){t=e.child,n=Ws(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ws(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Dg(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Bh(t)?!0:!1}function iR(t,e,n){switch(e.tag){case 3:Dh(e,e.stateNode.containerInfo),Ea(e,pn,t.memoizedState.cache),Cr();break;case 27:case 5:am(e);break;case 4:Dh(e,e.stateNode.containerInfo);break;case 10:Ea(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Em(e),null;break;case 13:var i=e.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ta(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return wb(t,e,n);return Ta(e),t=Ks(t,e,n),t!==null?t.sibling:null}Ta(e);break;case 19:var s=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Qo(t,e,n,!1),i=(n&e.childLanes)!==0),s){if(i)return Ab(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Fe(an,an.current),i)break;else return null;case 22:return e.lanes=0,Tb(t,e,n,e.pendingProps);case 24:Ea(e,pn,t.memoizedState.cache)}return Ks(t,e,n)}function Rb(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)mn=!0;else{if(!Dg(t,n)&&(e.flags&128)===0)return mn=!1,iR(t,e,n);mn=(t.flags&131072)!==0?!0:!1}else mn=!1,ue&&(e.flags&1048576)!==0&&OS(e,wc,e.index);switch(e.lanes=0,e.tag){case 16:t:{var i=e.pendingProps;if(t=xr(e.elementType),e.type=t,typeof t==="function")cg(t)?(i=Ur(t,i),e.tag=1,e=mx(null,e,t,i,n)):(e.tag=0,e=Nm(null,e,t,i,n));else{if(t!==void 0&&t!==null){var s=t.$$typeof;if(s===Km){e.tag=11,e=ux(null,e,t,i,n);break t}else if(s===Jm){e.tag=14,e=hx(null,e,t,i,n);break t}}throw e=im(t)||t,Error(nt(306,e,""))}}return e;case 0:return Nm(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,s=Ur(i,e.pendingProps),mx(t,e,i,s,n);case 3:t:{if(Dh(e,e.stateNode.containerInfo),t===null)throw Error(nt(387));i=e.pendingProps;var a=e.memoizedState;s=a.element,Sm(t,e),mc(e,i,null,n);var r=e.memoizedState;if(i=r.cache,Ea(e,pn,i),i!==a.cache&&_m(e,[pn],n,!0),pc(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=gx(t,e,i,n);break t}else if(i!==s){s=Fi(Error(nt(424)),e),Ac(s),e=gx(t,e,i,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}He=Gi(t.firstChild),Hn=e,ue=!0,Oa=null,Bi=!0,n=HS(e,null,i,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Cr(),i===s){e=Ks(t,e,n);break t}Bn(t,e,i,n)}e=e.child}return e;case 26:return Eh(t,e),t===null?(n=Fx(e.type,null,e.pendingProps,null))?e.memoizedState=n:ue||(n=e.type,t=e.pendingProps,i=$h(Ua.current).createElement(n),i[zn]=e,i[fi]=t,kn(i,n,t),Nn(i),e.stateNode=i):e.memoizedState=Fx(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return am(e),t===null&&ue&&(i=e.stateNode=_M(e.type,e.pendingProps,Ua.current),Hn=e,Bi=!0,s=He,Xa(e.type)?(Ym=s,He=Gi(i.firstChild)):He=s),Bn(t,e,e.pendingProps.children,n),Eh(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&ue){if(s=i=He)i=DR(i,e.type,e.pendingProps,Bi),i!==null?(e.stateNode=i,Hn=e,He=Gi(i.firstChild),Bi=!1,s=!0):s=!1;s||Ga(e)}return am(e),s=e.type,a=e.pendingProps,r=t!==null?t.memoizedProps:null,i=a.children,Vm(s,a)?i=null:r!==null&&Vm(s,r)&&(e.flags|=32),e.memoizedState!==null&&(s=vg(t,e,XA,null,null,n),Uc._currentValue=s),Eh(t,e),Bn(t,e,i,n),e.child;case 6:if(t===null&&ue){if(t=n=He)n=LR(n,e.pendingProps,Bi),n!==null?(e.stateNode=n,Hn=e,He=null,t=!0):t=!1;t||Ga(e)}return null;case 13:return wb(t,e,n);case 4:return Dh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Dr(e,null,i,n):Bn(t,e,i,n),e.child;case 11:return ux(t,e,e.type,e.pendingProps,n);case 7:return Bn(t,e,e.pendingProps,n),e.child;case 8:return Bn(t,e,e.pendingProps.children,n),e.child;case 12:return Bn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,Ea(e,e.type,i.value),Bn(t,e,i.children,n),e.child;case 9:return s=e.type._context,i=e.pendingProps.children,Nr(e),s=Gn(s),i=i(s),e.flags|=1,Bn(t,e,i,n),e.child;case 14:return hx(t,e,e.type,e.pendingProps,n);case 15:return Eb(t,e,e.type,e.pendingProps,n);case 19:return Ab(t,e,n);case 31:return nR(t,e,n);case 22:return Tb(t,e,n,e.pendingProps);case 24:return Nr(e),i=Gn(pn),t===null?(s=dg(),s===null&&(s=Ie,a=fg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),e.memoizedState={parent:i,cache:s},mg(e),Ea(e,pn,s)):((t.lanes&n)!==0&&(Sm(t,e),mc(e,null,null,n),pc()),s=t.memoizedState,a=e.memoizedState,s.parent!==i?(s={parent:i,cache:i},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),Ea(e,pn,i)):(i=a.cache,Ea(e,pn,i),i!==s.cache&&_m(e,[pn],n,!0))),Bn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(nt(156,e.tag))}function Is(t){t.flags|=4}function kp(t,e,n,i,s){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(s&335544128)===s)if(t.stateNode.complete)t.flags|=8192;else if(jb())t.flags|=8192;else throw Tr=zh,pg}else t.flags&=-16777217}function vx(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!bM(e))if(jb())t.flags|=8192;else throw Tr=zh,pg}function ch(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?eS():536870912,t.lanes|=e,Vo|=e)}function Jl(t,e){if(!ue)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ze(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function sR(t,e,n){var i=e.pendingProps;switch(hg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ze(e),null;case 1:return ze(e),null;case 3:if(n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Xs(pn),Fo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)fo(e)?Is(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Up());return ze(e),null;case 26:var{type:s,memoizedState:a}=e;return t===null?(Is(e),a!==null?(ze(e),vx(e,a)):(ze(e),kp(e,s,null,i,n))):a?a!==t.memoizedState?(Is(e),ze(e),vx(e,a)):(ze(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Is(e),ze(e),kp(e,s,t,i,n)),null;case 27:if(Lh(e),n=Ua.current,s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Is(e);else{if(!i){if(e.stateNode===null)throw Error(nt(166));return ze(e),null}t=vs.current,fo(e)?Y_(e,t):(t=_M(s,i,n),e.stateNode=t,Is(e))}return ze(e),null;case 5:if(Lh(e),s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Is(e);else{if(!i){if(e.stateNode===null)throw Error(nt(166));return ze(e),null}if(a=vs.current,fo(e))Y_(e,a);else{var r=$h(Ua.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script></script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is==="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is==="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[zn]=e,a[fi]=i;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=a;t:switch(kn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Is(e)}}return ze(e),kp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Is(e);else{if(typeof i!=="string"&&e.stateNode===null)throw Error(nt(166));if(t=Ua.current,fo(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,s=Hn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}t[zn]=e,t=t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||mM(t.nodeValue,n)?!0:!1,t||Ga(e,!0)}else t=$h(t).createTextNode(i),t[zn]=e,e.stateNode=t}return ze(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=fo(e),n!==null){if(t===null){if(!i)throw Error(nt(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(nt(557));t[zn]=e}else Cr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ze(e),t=!1}else n=Up(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return yi(e),e;return yi(e),null}if((e.flags&128)!==0)throw Error(nt(558))}return ze(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(s=fo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(nt(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(nt(317));s[zn]=e}else Cr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ze(e),s=!1}else s=Up(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),s=!0;if(!s){if(e.flags&256)return yi(e),e;return yi(e),null}}if(yi(e),(e.flags&128)!==0)return e.lanes=n,e;return n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),ch(e,e.updateQueue),ze(e),null;case 4:return Fo(),t===null&&dM(e.stateNode.containerInfo),ze(e),null;case 10:return Xs(e.type),ze(e),null;case 19:if(Dn(an),i=e.memoizedState,i===null)return ze(e),null;if(s=(e.flags&128)!==0,a=i.rendering,a===null)if(s)Jl(i,!1);else{if($e!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=Gh(t),a!==null){e.flags|=128,Jl(i,!1),t=a.updateQueue,e.updateQueue=t,ch(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)LS(n,t),n=n.sibling;return Fe(an,an.current&1|2),ue&&zs(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&xi()>Yh&&(e.flags|=128,s=!0,Jl(i,!1),e.lanes=4194304)}else{if(!s)if(t=Gh(a),t!==null){if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,ch(e,t),Jl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!ue)return ze(e),null}else 2*xi()-i.renderingStartTime>Yh&&n!==536870912&&(e.flags|=128,s=!0,Jl(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(t=i.last,t!==null?t.sibling=a:e.child=a,i.last=a)}if(i.tail!==null)return t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=xi(),t.sibling=null,n=an.current,Fe(an,s?n&1|2:n&1),ue&&zs(e,i.treeForkCount),t;return ze(e),null;case 22:case 23:return yi(e),gg(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(ze(e),e.subtreeFlags&6&&(e.flags|=8192)):ze(e),n=e.updateQueue,n!==null&&ch(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Dn(Er),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Xs(pn),ze(e),null;case 25:return null;case 30:return null}throw Error(nt(156,e.tag))}function aR(t,e){switch(hg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Xs(pn),Fo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Lh(e),null;case 31:if(e.memoizedState!==null){if(yi(e),e.alternate===null)throw Error(nt(340));Cr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(yi(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(nt(340));Cr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Dn(an),null;case 4:return Fo(),null;case 10:return Xs(e.type),null;case 22:case 23:return yi(e),gg(),t!==null&&Dn(Er),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Xs(pn),null;case 25:return null;default:return null}}function Cb(t,e){switch(hg(e),e.tag){case 3:Xs(pn),Fo();break;case 26:case 27:case 5:Lh(e);break;case 4:Fo();break;case 31:e.memoizedState!==null&&yi(e);break;case 13:yi(e);break;case 19:Dn(an);break;case 10:Xs(e.type);break;case 22:case 23:yi(e),gg(),t!==null&&Dn(Er);break;case 24:Xs(pn)}}function Wc(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ae(e,e.return,o)}}function ka(t,e,n){try{var i=e.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=e;var l=n,c=o;try{c()}catch(h){Ae(s,l,h)}}}i=i.next}while(i!==a)}}catch(h){Ae(e,e.return,h)}}function Nb(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{kS(e,n)}catch(i){Ae(t,t.return,i)}}}function Db(t,e,n){n.props=Ur(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Ae(t,e,i)}}function yc(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n==="function"?t.refCleanup=n(i):n.current=i}}catch(s){Ae(t,e,s)}}function ys(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i==="function")try{i()}catch(s){Ae(t,e,s)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(s){Ae(t,e,s)}else n.current=null}function Lb(t){var{type:e,memoizedProps:n,stateNode:i}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ae(t,t.return,s)}}function Vp(t,e,n){try{var i=t.stateNode;TR(i,t.type,n,e),i[fi]=e}catch(s){Ae(t,t.return,s)}}function Ub(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Xa(t.type)||t.tag===4}function Wp(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ub(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Xa(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Lm(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=ks));else if(i!==4&&(i===27&&Xa(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Lm(t,e,n),t=t.sibling;t!==null;)Lm(t,e,n),t=t.sibling}function qh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&Xa(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(qh(t,e,n),t=t.sibling;t!==null;)qh(t,e,n),t=t.sibling}function Ob(t){var{stateNode:e,memoizedProps:n}=t;try{for(var i=t.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);kn(e,i,n),e[zn]=t,e[fi]=n}catch(a){Ae(t,t.return,a)}}var Hs=!1,dn=!1,Xp=!1,_x=typeof WeakSet==="function"?WeakSet:Set,Cn=null;function rR(t,e){if(t=t.containerInfo,Gm=sf,t=ES(t),rg(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch(S){n=null;break t}var r=0,o=-1,l=-1,c=0,h=0,d=t,u=null;e:for(;;){for(var p;;){if(d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)===null)break;u=d,d=p}for(;;){if(d===t)break e;if(u===n&&++c===s&&(o=r),u===a&&++h===i&&(l=r),(p=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;km={focusedElem:t,selectionRange:n},sf=!1;for(Cn=e;Cn!==null;)if(e=Cn,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Cn=t;else for(;Cn!==null;){switch(e=Cn,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)s=t[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,n=e,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var v=Ur(n.type,s);t=i.getSnapshotBeforeUpdate(v,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(S){Ae(n,n.return,S)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Wm(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Wm(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(nt(163))}if(t=e.sibling,t!==null){t.return=e.return,Cn=t;break}Cn=e.return}}function Ib(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Fs(t,n),i&4&&Wc(5,n);break;case 1:if(Fs(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Ae(n,n.return,r)}else{var s=Ur(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(s,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Ae(n,n.return,r)}}i&64&&Nb(n),i&512&&yc(n,n.return);break;case 3:if(Fs(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{kS(t,e)}catch(r){Ae(n,n.return,r)}}break;case 27:e===null&&i&4&&Ob(n);case 26:case 5:Fs(t,n),e===null&&i&4&&Lb(n),i&512&&yc(n,n.return);break;case 12:Fs(t,n);break;case 31:Fs(t,n),i&4&&Bb(t,n);break;case 13:Fs(t,n),i&4&&zb(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=mR.bind(null,n),UR(t,n))));break;case 22:if(i=n.memoizedState!==null||Hs,!i){e=e!==null&&e.memoizedState!==null||dn,s=Hs;var a=dn;Hs=i,(dn=e)&&!a?Bs(t,n,(n.subtreeFlags&8772)!==0):Fs(t,n),Hs=s,dn=a}break;case 30:break;default:Fs(t,n)}}function Pb(t){var e=t.alternate;e!==null&&(t.alternate=null,Pb(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&tg(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var qe=null,ci=!1;function Ps(t,e,n){for(n=n.child;n!==null;)Fb(t,e,n),n=n.sibling}function Fb(t,e,n){if(Si&&typeof Si.onCommitFiberUnmount==="function")try{Si.onCommitFiberUnmount(Fc,n)}catch(a){}switch(n.tag){case 26:dn||ys(n,e),Ps(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:dn||ys(n,e);var i=qe,s=ci;Xa(n.type)&&(qe=n.stateNode,ci=!1),Ps(t,e,n),Sc(n.stateNode),qe=i,ci=s;break;case 5:dn||ys(n,e);case 6:if(i=qe,s=ci,qe=null,Ps(t,e,n),qe=i,ci=s,qe!==null)if(ci)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(n.stateNode)}catch(a){Ae(n,e,a)}else try{qe.removeChild(n.stateNode)}catch(a){Ae(n,e,a)}break;case 18:qe!==null&&(ci?(t=qe,Lx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Yo(t)):Lx(qe,n.stateNode));break;case 4:i=qe,s=ci,qe=n.stateNode.containerInfo,ci=!0,Ps(t,e,n),qe=i,ci=s;break;case 0:case 11:case 14:case 15:ka(2,n,e),dn||ka(4,n,e),Ps(t,e,n);break;case 1:dn||(ys(n,e),i=n.stateNode,typeof i.componentWillUnmount==="function"&&Db(n,e,i)),Ps(t,e,n);break;case 21:Ps(t,e,n);break;case 22:dn=(i=dn)||n.memoizedState!==null,Ps(t,e,n),dn=i;break;default:Ps(t,e,n)}}function Bb(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Yo(t)}catch(n){Ae(e,e.return,n)}}}function zb(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Yo(t)}catch(n){Ae(e,e.return,n)}}function oR(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new _x),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new _x),e;default:throw Error(nt(435,t.tag))}}function uh(t,e){var n=oR(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var s=gR.bind(null,t,i);i.then(s,s)}})}function oi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Xa(o.type)){qe=o.stateNode,ci=!1;break t}break;case 5:qe=o.stateNode,ci=!1;break t;case 3:case 4:qe=o.stateNode.containerInfo,ci=!0;break t}o=o.return}if(qe===null)throw Error(nt(160));Fb(a,r,s),qe=null,ci=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Hb(e,t),e=e.sibling}var is=null;function Hb(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:oi(e,t),li(t),i&4&&(ka(3,t,t.return),Wc(3,t),ka(5,t,t.return));break;case 1:oi(e,t),li(t),i&512&&(dn||n===null||ys(n,n.return)),i&64&&Hs&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=is;if(oi(e,t),li(t),i&512&&(dn||n===null||ys(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){t:{i=t.type,n=t.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":if(a=s.getElementsByTagName("title")[0],!a||a[Hc]||a[zn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"));kn(a,i,n),a[zn]=t,Nn(a),i=a;break t;case"link":var r=zx("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),kn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=zx("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),kn(a,i,n),s.head.appendChild(a);break;default:throw Error(nt(468,i))}a[zn]=t,Nn(a),i=a}t.stateNode=i}else Hx(s,t.type,t.stateNode);else t.stateNode=Bx(s,i,t.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Hx(s,t.type,t.stateNode):Bx(s,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Vp(t,t.memoizedProps,n.memoizedProps)}break;case 27:oi(e,t),li(t),i&512&&(dn||n===null||ys(n,n.return)),n!==null&&i&4&&Vp(t,t.memoizedProps,n.memoizedProps);break;case 5:if(oi(e,t),li(t),i&512&&(dn||n===null||ys(n,n.return)),t.flags&32){s=t.stateNode;try{zo(s,"")}catch(v){Ae(t,t.return,v)}}i&4&&t.stateNode!=null&&(s=t.memoizedProps,Vp(t,s,n!==null?n.memoizedProps:s)),i&1024&&(Xp=!0);break;case 6:if(oi(e,t),li(t),i&4){if(t.stateNode===null)throw Error(nt(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(v){Ae(t,t.return,v)}}break;case 3:if(Ah=null,s=is,is=tf(e.containerInfo),oi(e,t),is=s,li(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Yo(e.containerInfo)}catch(v){Ae(t,t.return,v)}Xp&&(Xp=!1,Gb(t));break;case 4:i=is,is=tf(t.stateNode.containerInfo),oi(e,t),li(t),is=i;break;case 12:oi(e,t),li(t);break;case 31:oi(e,t),li(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,uh(t,i)));break;case 13:oi(e,t),li(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(vf=xi()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,uh(t,i)));break;case 22:s=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Hs,h=dn;if(Hs=c||s,dn=h||l,oi(e,t),dn=h,Hs=c,li(t),i&8192)t:for(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,s&&(n===null||l||Hs||dn||Sr(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,u=d!==void 0&&d!==null&&d.hasOwnProperty("display")?d.display:null;o.style.display=u==null||typeof u==="boolean"?"":(""+u).trim()}}catch(v){Ae(l,l.return,v)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(v){Ae(l,l.return,v)}}}else if(e.tag===18){if(n===null){l=e;try{var p=l.stateNode;s?Ux(p,!0):Ux(l.stateNode,!1)}catch(v){Ae(l,l.return,v)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,uh(t,n))));break;case 19:oi(e,t),li(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,uh(t,i)));break;case 30:break;case 21:break;default:oi(e,t),li(t)}}function li(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(Ub(i)){n=i;break}i=i.return}if(n==null)throw Error(nt(160));switch(n.tag){case 27:var s=n.stateNode,a=Wp(t);qh(t,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(zo(r,""),n.flags&=-33);var o=Wp(t);qh(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Wp(t);Lm(t,c,l);break;default:throw Error(nt(161))}}catch(h){Ae(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Gb(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Gb(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Fs(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Ib(t,e.alternate,e),e=e.sibling}function Sr(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ka(4,e,e.return),Sr(e);break;case 1:ys(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&Db(e,e.return,n),Sr(e);break;case 27:Sc(e.stateNode);case 26:case 5:ys(e,e.return),Sr(e);break;case 22:e.memoizedState===null&&Sr(e);break;case 30:Sr(e);break;default:Sr(e)}t=t.sibling}}function Bs(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var i=e.alternate,s=t,a=e,r=a.flags;switch(a.tag){case 0:case 11:case 15:Bs(s,a,n),Wc(4,a);break;case 1:if(Bs(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount==="function")try{s.componentDidMount()}catch(c){Ae(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)GS(l[s],o)}catch(c){Ae(i,i.return,c)}}n&&r&64&&Nb(a),yc(a,a.return);break;case 27:Ob(a);case 26:case 5:Bs(s,a,n),n&&i===null&&r&4&&Lb(a),yc(a,a.return);break;case 12:Bs(s,a,n);break;case 31:Bs(s,a,n),n&&r&4&&Bb(s,a);break;case 13:Bs(s,a,n),n&&r&4&&zb(s,a);break;case 22:a.memoizedState===null&&Bs(s,a,n),yc(a,a.return);break;case 30:break;default:Bs(s,a,n)}e=e.sibling}}function Lg(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&kc(n))}function Ug(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&kc(t))}function ns(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)kb(t,e,n,i),e=e.sibling}function kb(t,e,n,i){var s=e.flags;switch(e.tag){case 0:case 11:case 15:ns(t,e,n,i),s&2048&&Wc(9,e);break;case 1:ns(t,e,n,i);break;case 3:ns(t,e,n,i),s&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&kc(t)));break;case 12:if(s&2048){ns(t,e,n,i),t=e.stateNode;try{var a=e.memoizedProps,r=a.id,o=a.onPostCommit;typeof o==="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Ae(e,e.return,l)}}else ns(t,e,n,i);break;case 31:ns(t,e,n,i);break;case 13:ns(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,r=e.alternate,e.memoizedState!==null?a._visibility&2?ns(t,e,n,i):vc(t,e):a._visibility&2?ns(t,e,n,i):(a._visibility|=2,mo(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),s&2048&&Lg(r,e);break;case 24:ns(t,e,n,i),s&2048&&Ug(e.alternate,e);break;default:ns(t,e,n,i)}}function mo(t,e,n,i,s){s=s&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var a=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:mo(a,r,o,l,s),Wc(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?mo(a,r,o,l,s):vc(a,r):(h._visibility|=2,mo(a,r,o,l,s)),s&&c&2048&&Lg(r.alternate,r);break;case 24:mo(a,r,o,l,s),s&&c&2048&&Ug(r.alternate,r);break;default:mo(a,r,o,l,s)}e=e.sibling}}function vc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,s=i.flags;switch(i.tag){case 22:vc(n,i),s&2048&&Lg(i.alternate,i);break;case 24:vc(n,i),s&2048&&Ug(i.alternate,i);break;default:vc(n,i)}e=e.sibling}}var rc=8192;function po(t,e,n){if(t.subtreeFlags&rc)for(t=t.child;t!==null;)Vb(t,e,n),t=t.sibling}function Vb(t,e,n){switch(t.tag){case 26:po(t,e,n),t.flags&rc&&t.memoizedState!==null&&XR(n,is,t.memoizedState,t.memoizedProps);break;case 5:po(t,e,n);break;case 3:case 4:var i=is;is=tf(t.stateNode.containerInfo),po(t,e,n),is=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=rc,rc=16777216,po(t,e,n),rc=i):po(t,e,n));break;default:po(t,e,n)}}function Wb(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function jl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Cn=i,qb(i,t)}Wb(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Xb(t),t=t.sibling}function Xb(t){switch(t.tag){case 0:case 11:case 15:jl(t),t.flags&2048&&ka(9,t,t.return);break;case 3:jl(t);break;case 12:jl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Th(t)):jl(t);break;default:jl(t)}}function Th(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Cn=i,qb(i,t)}Wb(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ka(8,e,e.return),Th(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Th(e));break;default:Th(e)}t=t.sibling}}function qb(t,e){for(;Cn!==null;){var n=Cn;switch(n.tag){case 0:case 11:case 15:ka(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:kc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Cn=i;else t:for(n=t;Cn!==null;){i=Cn;var s=i.sibling,a=i.return;if(Pb(i),i===n){Cn=null;break t}if(s!==null){s.return=a,Cn=s;break t}Cn=a}}}var lR={getCacheForType:function(t){var e=Gn(pn),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Gn(pn).controller.signal}},cR=typeof WeakMap==="function"?WeakMap:Map,ge=0,Ie=null,ie=null,oe=0,we=0,gi=null,Na=!1,Jo=!1,Og=!1,Js=0,$e=0,Va=0,Rr=0,Ig=0,_i=0,Vo=0,_c=null,ui=null,Um=!1,vf=0,Yb=0,Yh=1/0,Zh=null,Ia=null,Mn=0,Pa=null,Wo=null,qs=0,Om=0,Im=null,Zb=null,xc=0,Pm=null;function Hi(){return(ge&2)!==0&&oe!==0?oe&-oe:Xt.T!==null?Fg():rS()}function Qb(){if(_i===0)if((oe&536870912)===0||ue){var t=nh;nh<<=1,(nh&3932160)===0&&(nh=262144),_i=t}else _i=536870912;return t=Ei.current,t!==null&&(t.flags|=32),_i}function hi(t,e,n){if(t===Ie&&(we===2||we===9)||t.cancelPendingCommit!==null)Xo(t,0),Da(t,oe,_i,!1);if(of(t,n),(ge&2)===0||t!==Ie)t===Ie&&((ge&2)===0&&(Rr|=n),$e===4&&Da(t,oe,_i,!1)),js(t)}function Kb(t,e,n){if((ge&6)!==0)throw Error(nt(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Bc(t,e),s=i?fR(t,e):qp(t,e,!0),a=i;do{if(s===0){Jo&&!i&&Da(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!uR(n)){s=qp(t,e,!1),a=!1;continue}if(s===2){if(a=e,t.errorRecoveryDisabledLanes&a)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var o=t;s=_c;var l=o.current.memoizedState.isDehydrated;if(l&&(Xo(o,r).flags|=256),r=qp(o,r,!1),r!==2){if(Og&&!l){o.errorRecoveryDisabledLanes|=a,Rr|=a,s=4;break t}a=ui,ui=s,a!==null&&(ui===null?ui=a:ui.push.apply(ui,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Xo(t,0),Da(t,e,0,!0);break}t:{switch(i=t,a=s,a){case 0:case 1:throw Error(nt(345));case 4:if((e&4194048)!==e)break;case 6:Da(i,e,_i,!Na);break t;case 2:ui=null;break;case 3:case 5:break;default:throw Error(nt(329))}if((e&62914560)===e&&(s=vf+300-xi(),10<s)){if(Da(i,e,_i,!Na),rf(i,0,!0)!==0)break t;qs=e,i.timeoutHandle=yM(xx.bind(null,i,n,ui,Zh,Um,e,_i,Rr,Vo,Na,a,"Throttled",-0,0),s);break t}xx(i,n,ui,Zh,Um,e,_i,Rr,Vo,Na,a,null,-0,0)}}break}while(1);js(t)}function xx(t,e,n,i,s,a,r,o,l,c,h,d,u,p){if(t.timeoutHandle=-1,d=e.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ks},Vb(e,a,d);var v=(a&62914560)===a?vf-xi():(a&4194048)===a?Yb-xi():0;if(v=qR(d,v),v!==null){qs=a,t.cancelPendingCommit=v(bx.bind(null,t,e,a,n,i,s,r,o,l,h,d,null,u,p)),Da(t,a,r,!c);return}}bx(t,e,a,n,i,s,r,o,l)}function uR(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Mi(a(),s))return!1}catch(r){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Da(t,e,n,i){e&=~Ig,e&=~Rr,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var s=e;0<s;){var a=31-bi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&nS(t,n,e)}function _f(){return(ge&6)===0?(Xc(0,!1),!1):!0}function Pg(){if(ie!==null){if(we===0)var t=ie.return;else t=ie,Vs=Br=null,Sg(t),Oo=null,Rc=0,t=ie;for(;t!==null;)Cb(t.alternate,t),t=t.return;ie=null}}function Xo(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,RR(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),qs=0,Pg(),Ie=t,ie=n=Ws(t.current,null),oe=e,we=0,gi=null,Na=!1,Jo=Bc(t,e),Og=!1,Vo=_i=Ig=Rr=Va=$e=0,ui=_c=null,Um=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var s=31-bi(i),a=1<<s;e|=t[s],i&=~a}return Js=e,hf(),n}function Jb(t,e){Qt=null,Xt.H=Nc,e===Ko||e===df?(e=j_(),we=3):e===pg?(e=j_(),we=4):we=e===Ng?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,gi=e,ie===null&&($e=1,Wh(t,Fi(e,t.current)))}function jb(){var t=Ei.current;return t===null?!0:(oe&4194048)===oe?zi===null?!0:!1:(oe&62914560)===oe||(oe&536870912)!==0?t===zi:!1}function $b(){var t=Xt.H;return Xt.H=Nc,t===null?Nc:t}function tM(){var t=Xt.A;return Xt.A=lR,t}function Qh(){$e=4,Na||(oe&4194048)!==oe&&Ei.current!==null||(Jo=!0),(Va&134217727)===0&&(Rr&134217727)===0||Ie===null||Da(Ie,oe,_i,!1)}function qp(t,e,n){var i=ge;ge|=2;var s=$b(),a=tM();if(Ie!==t||oe!==e)Zh=null,Xo(t,e);e=!1;var r=$e;t:do try{if(we!==0&&ie!==null){var o=ie,l=gi;switch(we){case 8:Pg(),r=6;break t;case 3:case 2:case 9:case 6:Ei.current===null&&(e=!0);var c=we;if(we=0,gi=null,Co(t,o,l,c),n&&Jo){r=0;break t}break;default:c=we,we=0,gi=null,Co(t,o,l,c)}}hR(),r=$e;break}catch(h){Jb(t,h)}while(1);return e&&t.shellSuspendCounter++,Vs=Br=null,ge=i,Xt.H=s,Xt.A=a,ie===null&&(Ie=null,oe=0,hf()),r}function hR(){for(;ie!==null;)eM(ie)}function fR(t,e){var n=ge;ge|=2;var i=$b(),s=tM();Ie!==t||oe!==e?(Zh=null,Yh=xi()+500,Xo(t,e)):Jo=Bc(t,e);t:do try{if(we!==0&&ie!==null){e=ie;var a=gi;e:switch(we){case 1:we=0,gi=null,Co(t,e,a,1);break;case 2:case 9:if(J_(a)){we=0,gi=null,Sx(e);break}e=function(){we!==2&&we!==9||Ie!==t||(we=7),js(t)},a.then(e,e);break t;case 3:we=7;break t;case 4:we=5;break t;case 7:J_(a)?(we=0,gi=null,Sx(e)):(we=0,gi=null,Co(t,e,a,7));break;case 5:var r=null;switch(ie.tag){case 26:r=ie.memoizedState;case 5:case 27:var o=ie;if(r?bM(r):o.stateNode.complete){we=0,gi=null;var l=o.sibling;if(l!==null)ie=l;else{var c=o.return;c!==null?(ie=c,xf(c)):ie=null}break e}}we=0,gi=null,Co(t,e,a,5);break;case 6:we=0,gi=null,Co(t,e,a,6);break;case 8:Pg(),$e=6;break t;default:throw Error(nt(462))}}dR();break}catch(h){Jb(t,h)}while(1);if(Vs=Br=null,Xt.H=i,Xt.A=s,ge=n,ie!==null)return 0;return Ie=null,oe=0,hf(),$e}function dR(){for(;ie!==null&&!Uw();)eM(ie)}function eM(t){var e=Rb(t.alternate,t,Js);t.memoizedProps=t.pendingProps,e===null?xf(t):ie=e}function Sx(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=px(n,e,e.pendingProps,e.type,void 0,oe);break;case 11:e=px(n,e,e.pendingProps,e.type.render,e.ref,oe);break;case 5:Sg(e);default:Cb(n,e),e=ie=LS(e,Js),e=Rb(n,e,Js)}t.memoizedProps=t.pendingProps,e===null?xf(t):ie=e}function Co(t,e,n,i){Vs=Br=null,Sg(e),Oo=null,Rc=0;var s=e.return;try{if(eR(t,s,e,n,oe)){$e=1,Wh(t,Fi(n,t.current)),ie=null;return}}catch(a){if(s!==null)throw ie=s,a;$e=1,Wh(t,Fi(n,t.current)),ie=null;return}if(e.flags&32768){if(ue||i===1)t=!0;else if(Jo||(oe&536870912)!==0)t=!1;else if(Na=t=!0,i===2||i===9||i===3||i===6)i=Ei.current,i!==null&&i.tag===13&&(i.flags|=16384);nM(e,t)}else xf(e)}function xf(t){var e=t;do{if((e.flags&32768)!==0){nM(e,Na);return}t=e.return;var n=sR(e.alternate,e,Js);if(n!==null){ie=n;return}if(e=e.sibling,e!==null){ie=e;return}ie=e=t}while(e!==null);$e===0&&($e=5)}function nM(t,e){do{var n=aR(t.alternate,t);if(n!==null){n.flags&=32767,ie=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ie=t;return}ie=t=n}while(t!==null);$e=6,ie=null}function bx(t,e,n,i,s,a,r,o,l){t.cancelPendingCommit=null;do Sf();while(Mn!==0);if((ge&6)!==0)throw Error(nt(327));if(e!==null){if(e===t.current)throw Error(nt(177));if(a=e.lanes|e.childLanes,a|=og,Vw(t,n,a,r,o,l),t===Ie&&(ie=Ie=null,oe=0),Wo=e,Pa=t,qs=n,Om=a,Im=s,Zb=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,yR(Uh,function(){return oM(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=Xt.T,Xt.T=null,s=ye.p,ye.p=2,r=ge,ge|=4;try{rR(t,e,n)}finally{ge=r,ye.p=s,Xt.T=i}}Mn=1,iM(),sM(),aM()}}function iM(){if(Mn===1){Mn=0;var t=Pa,e=Wo,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Xt.T,Xt.T=null;var i=ye.p;ye.p=2;var s=ge;ge|=4;try{Hb(e,t);var a=km,r=ES(t.containerInfo),{focusedElem:o,selectionRange:l}=a;if(r!==o&&o&&o.ownerDocument&&MS(o.ownerDocument.documentElement,o)){if(l!==null&&rg(o)){var{start:c,end:h}=l;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,u=d&&d.defaultView||window;if(u.getSelection){var p=u.getSelection(),v=o.textContent.length,S=Math.min(l.start,v),g=l.end===void 0?S:Math.min(l.end,v);!p.extend&&S>g&&(r=g,g=S,S=r);var f=W_(o,S),m=W_(o,g);if(f&&m&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var _=d.createRange();_.setStart(f.node,f.offset),p.removeAllRanges(),S>g?(p.addRange(_),p.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),p.addRange(_))}}}}d=[];for(p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}sf=!!Gm,km=Gm=null}finally{ge=s,ye.p=i,Xt.T=n}}t.current=e,Mn=2}}function sM(){if(Mn===2){Mn=0;var t=Pa,e=Wo,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Xt.T,Xt.T=null;var i=ye.p;ye.p=2;var s=ge;ge|=4;try{Ib(t,e.alternate,e)}finally{ge=s,ye.p=i,Xt.T=n}}Mn=3}}function aM(){if(Mn===4||Mn===3){Mn=0,Ow();var t=Pa,e=Wo,n=qs,i=Zb;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Mn=5:(Mn=0,Wo=Pa=null,rM(t,t.pendingLanes));var s=t.pendingLanes;if(s===0&&(Ia=null),$m(n),e=e.stateNode,Si&&typeof Si.onCommitFiberRoot==="function")try{Si.onCommitFiberRoot(Fc,e,void 0,(e.current.flags&128)===128)}catch(l){}if(i!==null){e=Xt.T,s=ye.p,ye.p=2,Xt.T=null;try{for(var a=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Xt.T=e,ye.p=s}}(qs&3)!==0&&Sf(),js(t),s=t.pendingLanes,(n&261930)!==0&&(s&42)!==0?t===Pm?xc++:(xc=0,Pm=t):xc=0,Xc(0,!1)}}function rM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,kc(e)))}function Sf(){return iM(),sM(),aM(),oM()}function oM(){if(Mn!==5)return!1;var t=Pa,e=Om;Om=0;var n=$m(qs),i=Xt.T,s=ye.p;try{ye.p=32>n?32:n,Xt.T=null,n=Im,Im=null;var a=Pa,r=qs;if(Mn=0,Wo=Pa=null,qs=0,(ge&6)!==0)throw Error(nt(331));var o=ge;if(ge|=4,Xb(a.current),kb(a,a.current,r,n),ge=o,Xc(0,!1),Si&&typeof Si.onPostCommitFiberRoot==="function")try{Si.onPostCommitFiberRoot(Fc,a)}catch(l){}return!0}finally{ye.p=s,Xt.T=i,rM(t,e)}}function Mx(t,e,n){e=Fi(n,e),e=Cm(t.stateNode,e,2),t=Ar(t,e,2),t!==null&&(of(t,2),js(t))}function Ae(t,e,n){if(t.tag===3)Mx(t,t,n);else for(;e!==null;){if(e.tag===3){Mx(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof i.componentDidCatch==="function"&&(Ia===null||!Ia.has(i))){t=Fi(n,t),n=bb(2),i=Ar(e,n,2),i!==null&&(Mb(n,i,e,t),of(i,2),js(i));break}}e=e.return}}function Yp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new cR;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(Og=!0,s.add(n),t=pR.bind(null,t,e,n),e.then(t,t))}function pR(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Ie===t&&(oe&n)===n&&($e===4||$e===3&&(oe&62914560)===oe&&300>xi()-vf?(ge&2)===0&&Xo(t,0):Ig|=n,Vo===oe&&(Vo=0)),js(t)}function lM(t,e){e===0&&(e=eS()),t=Fr(t,e),t!==null&&(of(t,e),js(t))}function mR(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),lM(t,n)}function gR(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:i,memoizedState:s}=t;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(nt(314))}i!==null&&i.delete(e),lM(t,n)}function yR(t,e){return jm(t,e)}var Kh=null,go=null,Fm=!1,Jh=!1,Zp=!1,La=0;function js(t){t!==go&&t.next===null&&(go===null?Kh=go=t:go=go.next=t),Jh=!0,Fm||(Fm=!0,_R())}function Xc(t,e){if(!Zp&&Jh){Zp=!0;do{var n=!1;for(var i=Kh;i!==null;){if(!e)if(t!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-bi(42|t)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Ex(i,a))}else a=oe,a=rf(i,i===Ie?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Bc(i,a)||(n=!0,Ex(i,a));i=i.next}}while(n);Zp=!1}}function vR(){cM()}function cM(){Jh=Fm=!1;var t=0;La!==0&&AR()&&(t=La);for(var e=xi(),n=null,i=Kh;i!==null;){var s=i.next,a=uM(i,e);if(a===0)i.next=null,n===null?Kh=s:n.next=s,s===null&&(go=n);else if(n=i,t!==0||(a&3)!==0)Jh=!0;i=s}Mn!==0&&Mn!==5||Xc(t,!1),La!==0&&(La=0)}function uM(t,e){for(var{suspendedLanes:n,pingedLanes:i,expirationTimes:s}=t,a=t.pendingLanes&-62914561;0<a;){var r=31-bi(a),o=1<<r,l=s[r];if(l===-1){if((o&n)===0||(o&i)!==0)s[r]=kw(o,e)}else l<=e&&(t.expiredLanes|=o);a&=~o}if(e=Ie,n=oe,n=rf(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(we===2||we===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Ep(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Bc(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Ep(i),$m(n)){case 2:case 8:n=$x;break;case 32:n=Uh;break;case 268435456:n=tS;break;default:n=Uh}return i=hM.bind(null,t),n=jm(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Ep(i),t.callbackPriority=2,t.callbackNode=null,2}function hM(t,e){if(Mn!==0&&Mn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Sf()&&t.callbackNode!==n)return null;var i=oe;if(i=rf(t,t===Ie?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0)return null;return Kb(t,i,e),uM(t,xi()),t.callbackNode!=null&&t.callbackNode===n?hM.bind(null,t):null}function Ex(t,e){if(Sf())return null;Kb(t,e,!0)}function _R(){CR(function(){(ge&6)!==0?jm(jx,vR):cM()})}function Fg(){if(La===0){var t=Ho;t===0&&(t=eh,eh<<=1,(eh&261888)===0&&(eh=256)),La=t}return La}function Tx(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:mh(""+t)}function wx(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function xR(t,e,n,i,s){if(e==="submit"&&n&&n.stateNode===s){var a=Tx((s[fi]||null).action),r=i.submitter;r&&(e=(e=r[fi]||null)?Tx(e.formAction):r.getAttribute("formAction"),e!==null&&(a=e,r=null));var o=new lf("action","action",null,i,s);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(La!==0){var l=r?wx(s,r):new FormData(s);Am(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a==="function"&&(o.preventDefault(),l=r?wx(s,r):new FormData(s),Am(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(oc=0;oc<mm.length;oc++)lc=mm[oc],Bm=lc.toLowerCase(),zm=lc[0].toUpperCase()+lc.slice(1),ss(Bm,"on"+zm);var lc,Bm,zm,oc;ss(wS,"onAnimationEnd");ss(AS,"onAnimationIteration");ss(RS,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(IA,"onTransitionRun");ss(PA,"onTransitionStart");ss(FA,"onTransitionCancel");ss(CS,"onTransitionEnd");Bo("onMouseEnter",["mouseout","mouseover"]);Bo("onMouseLeave",["mouseout","mouseover"]);Bo("onPointerEnter",["pointerout","pointerover"]);Bo("onPointerLeave",["pointerout","pointerover"]);Or("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Or("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Or("onBeforeInput",["compositionend","keypress","textInput","paste"]);Or("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Or("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Or("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Dc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),SR=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Dc));function fM(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;t:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){Ih(h)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){Ih(h)}s.currentTarget=null,a=l}}}}function ne(t,e){var n=e[om];n===void 0&&(n=e[om]=new Set);var i=t+"__bubble";n.has(i)||(pM(e,t,2,!1),n.add(i))}function Qp(t,e,n){var i=0;e&&(i|=4),pM(n,t,i,e)}var hh="_reactListening"+Math.random().toString(36).slice(2);function dM(t){if(!t[hh]){t[hh]=!0,oS.forEach(function(n){n!=="selectionchange"&&(SR.has(n)||Qp(n,!1,t),Qp(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[hh]||(e[hh]=!0,Qp("selectionchange",!1,e))}}function pM(t,e,n,i){switch(TM(e)){case 2:var s=JR;break;case 8:s=jR;break;default:s=Gg}n=s.bind(null,e,n,t),s=void 0,!fm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Kp(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=xo(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}mS(function(){var c=a,h=ng(n),d=[];t:{var u=NS.get(t);if(u!==void 0){var p=lf,v=t;switch(t){case"keypress":if(yh(n)===0)break t;case"keydown":case"keyup":p=dA;break;case"focusin":v="focus",p=Cp;break;case"focusout":v="blur",p=Cp;break;case"beforeblur":case"afterblur":p=Cp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=I_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=eA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=gA;break;case wS:case AS:case RS:p=sA;break;case CS:p=vA;break;case"scroll":case"scrollend":p=$w;break;case"wheel":p=xA;break;case"copy":case"cut":case"paste":p=rA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=F_;break;case"toggle":case"beforetoggle":p=bA}var S=(e&4)!==0,g=!S&&(t==="scroll"||t==="scrollend"),f=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,_;m!==null;){var x=m;if(_=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||_===null||f===null||(x=Mc(m,f),x!=null&&S.push(Lc(m,x,_))),g)break;m=m.return}0<S.length&&(u=new p(u,v,null,n,h),d.push({event:u,listeners:S}))}}if((e&7)===0){t:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==hm&&(v=n.relatedTarget||n.fromElement)&&(xo(v)||v[zc]))break t;if(p||u){if(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,p){if(v=n.relatedTarget||n.toElement,p=c,v=v?xo(v):null,v!==null&&(g=Pc(v),S=v.tag,v!==g||S!==5&&S!==27&&S!==6))v=null}else p=null,v=c;if(p!==v){if(S=I_,x="onMouseLeave",f="onMouseEnter",m="mouse",t==="pointerout"||t==="pointerover")S=F_,x="onPointerLeave",f="onPointerEnter",m="pointer";if(g=p==null?u:nc(p),_=v==null?u:nc(v),u=new S(x,m+"leave",p,n,h),u.target=g,u.relatedTarget=_,x=null,xo(h)===c&&(S=new S(f,m+"enter",v,n,h),S.target=_,S.relatedTarget=g,x=S),g=x,p&&v)e:{S=bR,f=p,m=v,_=0;for(x=f;x;x=S(x))_++;x=0;for(var T=m;T;T=S(T))x++;for(;0<_-x;)f=S(f),_--;for(;0<x-_;)m=S(m),x--;for(;_--;){if(f===m||m!==null&&f===m.alternate){S=f;break e}f=S(f),m=S(m)}S=null}else S=null;p!==null&&Ax(d,u,p,S,!1),v!==null&&g!==null&&Ax(d,g,v,S,!0)}}}t:{if(u=c?nc(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=G_;else if(H_(u))if(SS)A=LA;else{A=NA;var y=CA}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&eg(c.elementType)&&(A=G_):A=DA;if(A&&(A=A(t,c))){xS(d,A,n,h);break t}y&&y(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&um(u,"number",u.value)}switch(y=c?nc(c):window,t){case"focusin":if(H_(y)||y.contentEditable==="true")Mo=y,dm=c,hc=null;break;case"focusout":hc=dm=Mo=null;break;case"mousedown":pm=!0;break;case"contextmenu":case"mouseup":case"dragend":pm=!1,X_(d,n,h);break;case"selectionchange":if(OA)break;case"keydown":case"keyup":X_(d,n,h)}var M;if(ag)t:{switch(t){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else bo?vS(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");if(R&&(yS&&n.locale!=="ko"&&(bo||R!=="onCompositionStart"?R==="onCompositionEnd"&&bo&&(M=gS()):(Ca=h,ig=("value"in Ca)?Ca.value:Ca.textContent,bo=!0)),y=jh(c,R),0<y.length&&(R=new P_(R,t,null,n,h),d.push({event:R,listeners:y}),M?R.data=M:(M=_S(n),M!==null&&(R.data=M)))),M=EA?TA(t,n):wA(t,n))R=jh(c,"onBeforeInput"),0<R.length&&(y=new P_("onBeforeInput","beforeinput",null,n,h),d.push({event:y,listeners:R}),y.data=M);xR(d,t,c,n,h)}fM(d,e)})}function Lc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function jh(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Mc(t,n),s!=null&&i.unshift(Lc(t,s,a)),s=Mc(t,e),s!=null&&i.push(Lc(t,s,a))),t.tag===3)return i;t=t.return}return[]}function bR(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function Ax(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Mc(n,a),c!=null&&r.unshift(Lc(n,c,l))):s||(c=Mc(n,a),c!=null&&r.push(Lc(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var MR=/\r\n?/g,ER=/\u0000|\uFFFD/g;function Rx(t){return(typeof t==="string"?t:""+t).replace(MR,`
`).replace(ER,"")}function mM(t,e){return e=Rx(e),Rx(t)===e?!0:!1}function De(t,e,n,i,s,a){switch(n){case"children":typeof i==="string"?e==="body"||e==="textarea"&&i===""||zo(t,i):(typeof i==="number"||typeof i==="bigint")&&e!=="body"&&zo(t,""+i);break;case"className":sh(t,"class",i);break;case"tabIndex":sh(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":sh(t,n,i);break;case"style":pS(t,i,a);break;case"data":if(e!=="object"){sh(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i==="function"||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=mh(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a==="function"&&(n==="formAction"?(e!=="input"&&De(t,e,"name",s.name,s,null),De(t,e,"formEncType",s.formEncType,s,null),De(t,e,"formMethod",s.formMethod,s,null),De(t,e,"formTarget",s.formTarget,s,null)):(De(t,e,"encType",s.encType,s,null),De(t,e,"method",s.method,s,null),De(t,e,"target",s.target,s,null)));if(i==null||typeof i==="symbol"||typeof i==="boolean"){t.removeAttribute(n);break}i=mh(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=ks);break;case"onScroll":i!=null&&ne("scroll",t);break;case"onScrollEnd":i!=null&&ne("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(nt(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"muted":t.muted=i&&typeof i!=="function"&&typeof i!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i==="function"||typeof i==="boolean"||typeof i==="symbol"){t.removeAttribute("xlink:href");break}n=mh(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!=="function"&&typeof i!=="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i==="function"||typeof i==="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":ne("beforetoggle",t),ne("toggle",t),ph(t,"popover",i);break;case"xlinkActuate":Os(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Os(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Os(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Os(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Os(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Os(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Os(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Os(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Os(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ph(t,"is",i);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Jw.get(n)||n,ph(t,n,i)}}function Hm(t,e,n,i,s,a){switch(n){case"style":pS(t,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!=="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(nt(60));t.innerHTML=n}}break;case"children":typeof i==="string"?zo(t,i):(typeof i==="number"||typeof i==="bigint")&&zo(t,""+i);break;case"onScroll":i!=null&&ne("scroll",t);break;case"onScrollEnd":i!=null&&ne("scrollend",t);break;case"onClick":i!=null&&(t.onclick=ks);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!lS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),e=n.slice(2,s?n.length-7:void 0),a=t[fi]||null,a=a!=null?a[n]:null,typeof a==="function"&&t.removeEventListener(e,a,s),typeof i==="function")){typeof a!=="function"&&a!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,s);break t}n in t?t[n]=i:i===!0?t.setAttribute(n,""):ph(t,n,i)}}}function kn(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ne("error",t),ne("load",t);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,e));default:De(t,e,a,r,n,null)}}s&&De(t,e,"srcSet",n.srcSet,n,null),i&&De(t,e,"src",n.src,n,null);return;case"input":ne("invalid",t);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":s=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":a=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(nt(137,e));break;default:De(t,e,i,h,n,null)}}hS(t,a,o,l,c,r,s,!1);return;case"select":ne("invalid",t),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:De(t,e,s,o,n,null)}e=a,n=r,t.multiple=!!i,e!=null?Do(t,!!i,e,!1):n!=null&&Do(t,!!i,n,!0);return;case"textarea":ne("invalid",t),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(nt(91));break;default:De(t,e,r,o,n,null)}dS(t,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!=="function"&&typeof i!=="symbol";break;default:De(t,e,l,i,n,null)}return;case"dialog":ne("beforetoggle",t),ne("toggle",t),ne("cancel",t),ne("close",t);break;case"iframe":case"object":ne("load",t);break;case"video":case"audio":for(i=0;i<Dc.length;i++)ne(Dc[i],t);break;case"image":ne("error",t),ne("load",t);break;case"details":ne("toggle",t);break;case"embed":case"source":case"link":ne("error",t),ne("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,e));default:De(t,e,c,i,n,null)}return;default:if(eg(e)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&Hm(t,e,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&De(t,e,o,i,n,null))}function TR(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||De(t,e,p,null,i,d)}}for(var u in i){var p=i[u];if(d=n[u],i.hasOwnProperty(u)&&(p!=null||d!=null))switch(u){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":h=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(nt(137,e));break;default:p!==d&&De(t,e,u,p,i,d)}}cm(t,r,o,l,c,h,a,s);return;case"select":p=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||De(t,e,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&De(t,e,s,a,i,l)}e=o,n=r,i=p,u!=null?Do(t,!!n,u,!1):!!i!==!!n&&(e!=null?Do(t,!!n,e,!0):Do(t,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:De(t,e,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(nt(91));break;default:s!==a&&De(t,e,r,s,i,a)}fS(t,u,p);return;case"option":for(var v in n)if(u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v))switch(v){case"selected":t.selected=!1;break;default:De(t,e,v,null,i,u)}for(l in i)if(u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null))switch(l){case"selected":t.selected=u&&typeof u!=="function"&&typeof u!=="symbol";break;default:De(t,e,l,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&De(t,e,S,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(nt(137,e));break;default:De(t,e,c,u,i,p)}return;default:if(eg(e)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&Hm(t,e,g,void 0,i,u);for(h in i)u=i[h],p=n[h],!i.hasOwnProperty(h)||u===p||u===void 0&&p===void 0||Hm(t,e,h,u,i,p);return}}for(var f in n)u=n[f],n.hasOwnProperty(f)&&u!=null&&!i.hasOwnProperty(f)&&De(t,e,f,null,i,u);for(d in i)u=i[d],p=n[d],!i.hasOwnProperty(d)||u===p||u==null&&p==null||De(t,e,d,u,i,p)}function Cx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function wR(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],{transferSize:a,initiatorType:r,duration:o}=s;if(a&&o&&Cx(r)){r=0,o=s.responseEnd;for(i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var h=l.transferSize,d=l.initiatorType;h&&Cx(d)&&(l=l.responseEnd,r+=h*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(a+r)/(s.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var Gm=null,km=null;function $h(t){return t.nodeType===9?t:t.ownerDocument}function Nx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Vm(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Jp=null;function AR(){var t=window.event;if(t&&t.type==="popstate"){if(t===Jp)return!1;return Jp=t,!0}return Jp=null,!1}var yM=typeof setTimeout==="function"?setTimeout:void 0,RR=typeof clearTimeout==="function"?clearTimeout:void 0,Dx=typeof Promise==="function"?Promise:void 0,CR=typeof queueMicrotask==="function"?queueMicrotask:typeof Dx<"u"?function(t){return Dx.resolve(null).then(t).catch(NR)}:yM;function NR(t){setTimeout(function(){throw t})}function Xa(t){return t==="head"}function Lx(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(s),Yo(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Sc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Sc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Hc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Sc(t.ownerDocument.body);n=s}while(n);Yo(e)}function Ux(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function Wm(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Wm(n),tg(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function DR(t,e,n,i){for(;t.nodeType===1;){var s=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!i)if(e==="input"&&t.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;else if(!t[Hc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(a!==s.rel||t.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||t.getAttribute("title")!==(s.title==null?null:s.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(s.src==null?null:s.src)||t.getAttribute("type")!==(s.type==null?null:s.type)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=Gi(t.nextSibling),t===null)break}return null}function LR(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=Gi(t.nextSibling),t===null)return null}return t}function vM(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=Gi(t.nextSibling),t===null)return null}return t}function Xm(t){return t.data==="$?"||t.data==="$~"}function qm(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function UR(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Gi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Ym=null;function Ox(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Gi(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Ix(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function _M(t,e,n){switch(e=$h(n),t){case"html":if(t=e.documentElement,!t)throw Error(nt(452));return t;case"head":if(t=e.head,!t)throw Error(nt(453));return t;case"body":if(t=e.body,!t)throw Error(nt(454));return t;default:throw Error(nt(451))}}function Sc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);tg(t)}var ki=new Map,Px=new Set;function tf(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var $s=ye.d;ye.d={f:OR,r:IR,D:PR,C:FR,L:BR,m:zR,X:GR,S:HR,M:kR};function OR(){var t=$s.f(),e=_f();return t||e}function IR(t){var e=Zo(t);e!==null&&e.tag===5&&e.type==="form"?pb(e):$s.r(t)}var jo=typeof document>"u"?null:document;function xM(t,e,n){var i=jo;if(i&&typeof e==="string"&&e){var s=Pi(e);s='link[rel="'+t+'"][href="'+s+'"]',typeof n==="string"&&(s+='[crossorigin="'+n+'"]'),Px.has(s)||(Px.add(s),t={rel:t,crossOrigin:n,href:e},i.querySelector(s)===null&&(e=i.createElement("link"),kn(e,"link",t),Nn(e),i.head.appendChild(e)))}}function PR(t){$s.D(t),xM("dns-prefetch",t,null)}function FR(t,e){$s.C(t,e),xM("preconnect",t,e)}function BR(t,e,n){$s.L(t,e,n);var i=jo;if(i&&t&&e){var s='link[rel="preload"][as="'+Pi(e)+'"]';e==="image"?n&&n.imageSrcSet?(s+='[imagesrcset="'+Pi(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(s+='[imagesizes="'+Pi(n.imageSizes)+'"]')):s+='[href="'+Pi(t)+'"]':s+='[href="'+Pi(t)+'"]';var a=s;switch(e){case"style":a=qo(t);break;case"script":a=$o(t)}ki.has(a)||(t=Ge({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),ki.set(a,t),i.querySelector(s)!==null||e==="style"&&i.querySelector(qc(a))||e==="script"&&i.querySelector(Yc(a))||(e=i.createElement("link"),kn(e,"link",t),Nn(e),i.head.appendChild(e)))}}function zR(t,e){$s.m(t,e);var n=jo;if(n&&t){var i=e&&typeof e.as==="string"?e.as:"script",s='link[rel="modulepreload"][as="'+Pi(i)+'"][href="'+Pi(t)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=$o(t)}if(!ki.has(a)&&(t=Ge({rel:"modulepreload",href:t},e),ki.set(a,t),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Yc(a)))return}i=n.createElement("link"),kn(i,"link",t),Nn(i),n.head.appendChild(i)}}}function HR(t,e,n){$s.S(t,e,n);var i=jo;if(i&&t){var s=No(i).hoistableStyles,a=qo(t);e=e||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(qc(a)))o.loading=5;else{t=Ge({rel:"stylesheet",href:t,"data-precedence":e},n),(n=ki.get(a))&&Bg(t,n);var l=r=i.createElement("link");Nn(l),kn(l,"link",t),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,wh(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function GR(t,e){$s.X(t,e);var n=jo;if(n&&t){var i=No(n).hoistableScripts,s=$o(t),a=i.get(s);a||(a=n.querySelector(Yc(s)),a||(t=Ge({src:t,async:!0},e),(e=ki.get(s))&&zg(t,e),a=n.createElement("script"),Nn(a),kn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function kR(t,e){$s.M(t,e);var n=jo;if(n&&t){var i=No(n).hoistableScripts,s=$o(t),a=i.get(s);a||(a=n.querySelector(Yc(s)),a||(t=Ge({src:t,async:!0,type:"module"},e),(e=ki.get(s))&&zg(t,e),a=n.createElement("script"),Nn(a),kn(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Fx(t,e,n,i){var s=(s=Ua.current)?tf(s):null;if(!s)throw Error(nt(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=qo(n.href),n=No(s).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=qo(n.href);var a=No(s).hoistableStyles,r=a.get(t);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,r),(a=s.querySelector(qc(t)))&&!a._p&&(r.instance=a,r.state.loading=5),ki.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ki.set(t,n),a||VR(s,t,n,r.state))),e&&i===null)throw Error(nt(528,""));return r}if(e&&i!==null)throw Error(nt(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=$o(n),n=No(s).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(nt(444,t))}}function qo(t){return'href="'+Pi(t)+'"'}function qc(t){return'link[rel="stylesheet"]['+t+"]"}function SM(t){return Ge({},t,{"data-precedence":t.precedence,precedence:null})}function VR(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),kn(e,"link",n),Nn(e),t.head.appendChild(e))}function $o(t){return'[src="'+Pi(t)+'"]'}function Yc(t){return"script[async]"+t}function Bx(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Pi(n.href)+'"]');if(i)return e.instance=i,Nn(i),i;var s=Ge({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Nn(i),kn(i,"style",s),wh(i,n.precedence,t),e.instance=i;case"stylesheet":s=qo(n.href);var a=t.querySelector(qc(s));if(a)return e.state.loading|=4,e.instance=a,Nn(a),a;i=SM(n),(s=ki.get(s))&&Bg(i,s),a=(t.ownerDocument||t).createElement("link"),Nn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),kn(a,"link",i),e.state.loading|=4,wh(a,n.precedence,t),e.instance=a;case"script":if(a=$o(n.src),s=t.querySelector(Yc(a)))return e.instance=s,Nn(s),s;if(i=n,s=ki.get(a))i=Ge({},n),zg(i,s);return t=t.ownerDocument||t,s=t.createElement("script"),Nn(s),kn(s,"link",i),t.head.appendChild(s),e.instance=s;case"void":return null;default:throw Error(nt(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,wh(i,n.precedence,t));return e.instance}function wh(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Bg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function zg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ah=null;function zx(t,e,n){if(Ah===null){var i=new Map,s=Ah=new Map;s.set(n,i)}else s=Ah,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(t))return i;i.set(t,null),n=n.getElementsByTagName(t);for(s=0;s<n.length;s++){var a=n[s];if(!(a[Hc]||a[zn]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Hx(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function WR(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function bM(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function XR(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!=="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=qo(i.href),a=e.querySelector(qc(s));if(a){e=a._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=ef.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,Nn(a);return}a=e.ownerDocument||e,i=SM(i),(s=ki.get(s))&&Bg(i,s),a=a.createElement("link"),Nn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),kn(a,"link",i),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=ef.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var jp=0;function qR(t,e){return t.stylesheets&&t.count===0&&Rh(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&Rh(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},60000+e);0<t.imgBytes&&jp===0&&(jp=62500*wR());var s=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Rh(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>jp?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function ef(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Rh(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var nf=null;function Rh(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nf=new Map,e.forEach(YR,t),nf=null,ef.call(t))}function YR(t,e){if(!(e.state.loading&4)){var n=nf.get(t);if(n)var i=n.get(null);else{n=new Map,nf.set(t,n);for(var s=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),i=r}i&&n.set(null,i)}s=e.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=ef.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(s,t.firstChild)),e.state.loading|=4}}var Uc={$$typeof:Gs,Provider:null,Consumer:null,_currentValue:br,_currentValue2:br,_threadCount:0};function ZR(t,e,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Tp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tp(0),this.hiddenUpdates=Tp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function QR(t,e,n,i,s,a,r,o,l,c,h,d){return t=new ZR(t,e,n,r,l,c,h,d,o),e=1,a===!0&&(e|=24),a=vi(3,null,null,e),t.current=a,a.stateNode=t,e=fg(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:e},mg(a),t}function KR(t){if(!t)return wo;return t=wo,t}function MM(t,e,n,i,s,a){s=KR(s),i.context===null?i.context=s:i.pendingContext=s,i=wr(e),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ar(t,i,e),n!==null&&(hi(n,t,e),dc(n,t,e))}function Gx(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Hg(t,e){Gx(t,e),(t=t.alternate)&&Gx(t,e)}function EM(t){if(t.tag===13||t.tag===31){var e=Fr(t,67108864);e!==null&&hi(e,t,67108864),Hg(t,67108864)}}function kx(t){if(t.tag===13||t.tag===31){var e=Hi();e=aS(e);var n=Fr(t,e);n!==null&&hi(n,t,e),Hg(t,e)}}var sf=!0;function JR(t,e,n,i){var s=Xt.T;Xt.T=null;var a=ye.p;try{ye.p=2,Gg(t,e,n,i)}finally{ye.p=a,Xt.T=s}}function jR(t,e,n,i){var s=Xt.T;Xt.T=null;var a=ye.p;try{ye.p=8,Gg(t,e,n,i)}finally{ye.p=a,Xt.T=s}}function Gg(t,e,n,i){if(sf){var s=Zm(i);if(s===null)Kp(t,e,i,af,n),Vx(t,i);else if(tC(s,t,e,n,i))i.stopPropagation();else if(Vx(t,i),e&4&&-1<$R.indexOf(t)){for(;s!==null;){var a=Zo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=vr(a.pendingLanes);if(r!==0){var o=a;o.pendingLanes|=2;for(o.entangledLanes|=2;r;){var l=1<<31-bi(r);o.entanglements[1]|=l,r&=~l}js(a),(ge&6)===0&&(Yh=xi()+500,Xc(0,!1))}}break;case 31:case 13:o=Fr(a,2),o!==null&&hi(o,a,2),_f(),Hg(a,2)}if(a=Zm(i),a===null&&Kp(t,e,i,af,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Kp(t,e,i,null,n)}}function Zm(t){return t=ng(t),kg(t)}var af=null;function kg(t){if(af=null,t=xo(t),t!==null){var e=Pc(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=Yx(e),t!==null)return t;t=null}else if(n===31){if(t=Zx(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return af=t,null}function TM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Iw()){case jx:return 2;case $x:return 8;case Uh:case Pw:return 32;case tS:return 268435456;default:return 32}default:return 32}}var Qm=!1,Fa=null,Ba=null,za=null,Oc=new Map,Ic=new Map,Aa=[],$R="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Vx(t,e){switch(t){case"focusin":case"focusout":Fa=null;break;case"dragenter":case"dragleave":Ba=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":Oc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ic.delete(e.pointerId)}}function $l(t,e,n,i,s,a){if(t===null||t.nativeEvent!==a)return t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=Zo(e),e!==null&&EM(e)),t;return t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t}function tC(t,e,n,i,s){switch(e){case"focusin":return Fa=$l(Fa,t,e,n,i,s),!0;case"dragenter":return Ba=$l(Ba,t,e,n,i,s),!0;case"mouseover":return za=$l(za,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return Oc.set(a,$l(Oc.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Ic.set(a,$l(Ic.get(a)||null,t,e,n,i,s)),!0}return!1}function wM(t){var e=xo(t.target);if(e!==null){var n=Pc(e);if(n!==null){if(e=n.tag,e===13){if(e=Yx(n),e!==null){t.blockedOn=e,R_(t.priority,function(){kx(n)});return}}else if(e===31){if(e=Zx(n),e!==null){t.blockedOn=e,R_(t.priority,function(){kx(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ch(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Zm(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);hm=i,n.target.dispatchEvent(i),hm=null}else return e=Zo(n),e!==null&&EM(e),t.blockedOn=n,!1;e.shift()}return!0}function Wx(t,e,n){Ch(t)&&n.delete(e)}function eC(){Qm=!1,Fa!==null&&Ch(Fa)&&(Fa=null),Ba!==null&&Ch(Ba)&&(Ba=null),za!==null&&Ch(za)&&(za=null),Oc.forEach(Wx),Ic.forEach(Wx)}function fh(t,e){t.blockedOn===e&&(t.blockedOn=null,Qm||(Qm=!0,mr(pr,eC)))}var dh=null;function Xx(t){dh!==t&&(dh=t,mr(pr,function(){dh===t&&(dh=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],s=t[e+2];if(typeof i!=="function")if(kg(i||n)===null)continue;else break;var a=Zo(n);a!==null&&(t.splice(e,3),e-=3,Am(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Yo(t){function e(l){return fh(l,t)}Fa!==null&&fh(Fa,t),Ba!==null&&fh(Ba,t),za!==null&&fh(za,t),Oc.forEach(e),Ic.forEach(e);for(var n=0;n<Aa.length;n++){var i=Aa[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<Aa.length&&(n=Aa[0],n.blockedOn===null);)wM(n),n.blockedOn===null&&Aa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[fi]||null;if(typeof a==="function")r||Xx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[fi]||null)o=r.formAction;else if(kg(s)!==null)continue}else o=r.action;typeof o==="function"?n[i+1]=o:(n.splice(i,3),i-=3),Xx(n)}}}function nC(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var i=!1,s=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function Vg(t){this._internalRoot=t}Wg.prototype.render=Vg.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(nt(409));var n=e.current,i=Hi();MM(n,i,t,e,null,null)};Wg.prototype.unmount=Vg.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;MM(t.current,2,null,t,null,null),_f(),e[zc]=null}};function Wg(t){this._internalRoot=t}Wg.prototype.unstable_scheduleHydration=function(t){if(t){var e=rS();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Aa.length&&e!==0&&e<Aa[n].priority;n++);Aa.splice(n,0,t),n===0&&wM(t)}};var qx=Kd;if(qx!=="19.2.5")throw Error(nt(527,qx,"19.2.5"));ye.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(nt(188));throw t=Object.keys(t).join(","),Error(nt(268,t))}return t=Rw(e),t=t!==null?Qx(t):null,t=t===null?null:t.stateNode,t};var iC={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:Xt,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(yo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!yo.isDisabled&&yo.supportsFiber)try{Fc=yo.inject(iC),Si=yo}catch(t){}}var yo;var Xg=function(t,e){if(!Aw(t))throw Error(nt(299));var n=!1,i="",s=jA,a=$A,r=tR;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=QR(t,1,!1,null,null,n,i,null,s,a,r,nC),t[zc]=e.current,dM(t),new Vg(e)};AM();var r1="187";var o1=0,p0=1,l1=2;var au=1,c1=2,yl=3,vl=0,Jn=1,Xi=2,Wr=0,ru=1,ou=2,m0=3,g0=4,u1=5;var _l=100,h1=101,f1=102,d1=103,p1=104,m1=200,g1=201,y1=202,v1=203,_1=204,x1=205,S1=206,b1=207,M1=208,E1=209,T1=210,w1=211,A1=212,R1=213,C1=214,N1=0,D1=1,L1=2,y0=3,U1=4,O1=5,I1=6,P1=7,F1=0,B1=1,z1=2,Ms=0,v0=1,_0=2,x0=3,lu=4,S0=5,b0=6,M0=7;var cu=301,xl=302,Kf=303,Jf=304,H1=1000,jf=1001,G1=1002,Ja=1003,k1=1004;var uu=1005;var qi=1006,$f=1007;var ja=1008;var ls=1009,V1=1010,W1=1011,hu=1012,E0=1013,$a=1014,ra=1015,Es=1016,T0=1017,w0=1018,Xr=1020,X1=35902,q1=35899,Y1=1021,Z1=1022,oa=1023,Sl=1026,tr=1027,Q1=1028,A0=1029,qr=1030,R0=1031;var C0=1033,td=33776,ed=33777,nd=33778,id=33779,N0=35840,D0=35841,L0=35842,U0=35843,O0=36196,I0=37492,P0=37496,F0=37488,B0=37489,sd=37490,z0=37491,H0=37808,G0=37809,k0=37810,V0=37811,W0=37812,X0=37813,q0=37814,Y0=37815,Z0=37816,Q0=37817,K0=37818,J0=37819,j0=37820,$0=37821,ty=36492,ey=36494,ny=36495,iy=36283,sy=36284,ad=36285,ay=36286;var ry=0,K1=1,Yr="",J1="srgb",oy="srgb-linear",ly="linear",Pe="srgb";var j1=512,$1=513,tE=514,cy=515,eE=516,nE=517,uy=518,hy=519;var fy="300 es",dy=2000;function rC(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function oC(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function su(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function iE(){let t=su("canvas");return t.style.display="block",t}var RM={},ml=null;function py(...t){let e="THREE."+t.shift();if(ml)ml("log",e,...t);else console.log(e,...t)}function sE(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function zt(...t){t=sE(t);let e="THREE."+t.shift();if(ml)ml("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function qt(...t){t=sE(t);let e="THREE."+t.shift();if(ml)ml("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function eu(...t){let e=t.join(" ");if(e in RM)return;RM[e]=!0,zt(...t)}function aE(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var rE={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class la{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],CM=1234567,nu=Math.PI/180,gl=180/Math.PI;function bl(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[t&255]+Qn[t>>8&255]+Qn[t>>16&255]+Qn[t>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[n&63|128]+Qn[n>>8&255]+"-"+Qn[n>>16&255]+Qn[n>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function ce(t,e,n){return Math.max(e,Math.min(n,t))}function my(t,e){return(t%e+e)%e}function lC(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function cC(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function iu(t,e,n){return(1-n)*t+n*e}function uC(t,e,n,i){return iu(t,e,1-Math.exp(-n*i))}function hC(t,e=1){return e-Math.abs(my(t,e*2)-e)}function fC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function dC(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function pC(t,e){return t+Math.floor(Math.random()*(e-t+1))}function mC(t,e){return t+Math.random()*(e-t)}function gC(t){return t*(0.5-Math.random())}function yC(t){if(t!==void 0)CM=t;let e=CM+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vC(t){return t*nu}function _C(t){return t*gl}function xC(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function SC(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function gy(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function bC(t,e,n,i,s){let{cos:a,sin:r}=Math,o=a(n/2),l=r(n/2),c=a((e+i)/2),h=r((e+i)/2),d=a((e-i)/2),u=r((e-i)/2),p=a((i-e)/2),v=r((i-e)/2);switch(s){case"XYX":t.set(o*h,l*d,l*u,o*c);break;case"YZY":t.set(l*u,o*h,l*d,o*c);break;case"ZXZ":t.set(l*d,l*u,o*h,o*c);break;case"XZX":t.set(o*h,l*v,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*v,o*c);break;case"ZYZ":t.set(l*v,l*p,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yy(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oE(t,e){if(e.constructor===Float32Array)return t;let n=yy(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function lE(t,e){if(e.constructor===Float32Array)return t;let n=yy(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var rd={DEG2RAD:nu,RAD2DEG:gl,generateUUID:bl,clamp:ce,euclideanModulo:my,mapLinear:lC,inverseLerp:cC,lerp:iu,damp:uC,pingpong:hC,smoothstep:fC,smootherstep:dC,randInt:pC,randFloat:mC,randFloatSpread:gC,seededRandom:yC,degToRad:vC,radToDeg:_C,isPowerOfTwo:xC,ceilPowerOfTwo:SC,floorPowerOfTwo:gy,setQuaternionFromProperEuler:bC,normalize:lE,denormalize:oE};class se{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ca{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a+0],u=s[a+1],p=s[a+2],v=s[a+3];if(h!==v||o!==d||l!==u||c!==p){let S=o*d+l*u+c*p+h*v;if(S<0)d=-d,u=-u,p=-p,v=-v,S=-S;let g=1-r;if(S<0.9995){let f=Math.acos(S),m=Math.sin(f);g=Math.sin(g*f)/m,r=Math.sin(r*f)/m,o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,h=h*g+v*r}else{o=o*g+d*r,l=l*g+u*r,c=c*g+p*r,h=h*g+v*r;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[a],d=s[a+1],u=s[a+2],p=s[a+3];return t[e]=r*p+c*h+o*u-l*d,t[e+1]=o*p+c*d+l*h-r*u,t[e+2]=l*p+c*u+r*d-o*h,t[e+3]=c*p-r*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),c=r(i/2),h=r(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=n+r+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(a-i)*u}else if(n>r&&n>h){let u=2*Math.sqrt(1+n-r-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(s+l)/u}else if(r>h){let u=2*Math.sqrt(1+r-n-h);this._w=(s-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-r);this._w=(a-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:c}=e;return this._x=n*c+a*r+i*l-s*o,this._y=i*c+a*o+s*r-n*l,this._z=s*c+a*l+n*o-i*r,this._w=a*c-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(NM.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(NM.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),c=2*(r*e-s*i),h=2*(s*n-a*e);return this.x=e+o*l+a*h-r*c,this.y=n+o*c+r*l-s*h,this.z=i+o*h+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qg.copy(this).projectOnVector(t),this.sub(qg)}reflect(t){return this.sub(qg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var qg=new z,NM=new ca;class Yt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],p=n[8],v=i[0],S=i[3],g=i[6],f=i[1],m=i[4],_=i[7],x=i[2],T=i[5],A=i[8];return s[0]=a*v+r*f+o*x,s[3]=a*S+r*m+o*T,s[6]=a*g+r*_+o*A,s[1]=l*v+c*f+h*x,s[4]=l*S+c*m+h*T,s[7]=l*g+c*_+h*A,s[2]=d*v+u*f+p*x,s[5]=d*S+u*m+p*T,s[8]=d*g+u*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8];return e*a*c-e*r*l-n*s*c+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],h=c*a-r*l,d=r*o-c*s,u=l*s-a*o,p=e*h+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(i*l-c*n)*v,t[2]=(r*n-i*a)*v,t[3]=d*v,t[4]=(c*e-i*o)*v,t[5]=(i*s-r*e)*v,t[6]=u*v,t[7]=(n*o-l*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yg.makeScale(t,e)),this}rotate(t){return eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yg.makeRotation(-t)),this}translate(t,e){return eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yg.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Yg=new Yt,DM=new Yt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),LM=new Yt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function MC(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=pl(s.r),s.g=pl(s.g),s.b=pl(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:DM,fromXYZ:LM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:DM,fromXYZ:LM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var le=MC();function aa(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function pl(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var tl;class vy{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(tl===void 0)tl=su("canvas");tl.width=t.width,tl.height=t.height;let i=tl.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=tl}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=su("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=aa(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(aa(e[n]/255)*255);else e[n]=aa(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var EC=0;class fu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:EC++}),this.uuid=bl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(Zg(i[a].image));else s.push(Zg(i[a]))}else s=Zg(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Zg(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return vy.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return zt("Texture: Unable to serialize Texture."),{}}var TC=0,Qg=new z;class Vn extends la{constructor(t=Vn.DEFAULT_IMAGE,e=Vn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=Vn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:TC++}),this.uuid=bl(),this.name="",this.source=new fu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qg).x}get height(){return this.source.getSize(Qg).y}get depth(){return this.source.getSize(Qg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=300;Vn.DEFAULT_ANISOTROPY=1;class Ze{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],p=o[9],v=o[2],S=o[6],g=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-v)<0.01&&Math.abs(p-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+v)<0.1&&Math.abs(p+S)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,_=(u+1)/2,x=(g+1)/2,T=(c+d)/4,A=(h+v)/4,y=(p+S)/4;if(m>_&&m>x)if(m<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(m),i=T/n,s=A/n;else if(_>x)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=T/i,s=y/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=A/s,i=y/s;return this.set(n,i,s,e),this}let f=Math.sqrt((S-p)*(S-p)+(h-v)*(h-v)+(d-c)*(d-c));if(Math.abs(f)<0.001)f=1;return this.x=(S-p)/f,this.y=(h-v)/f,this.z=(d-c)/f,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _y extends la{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Vn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new fu(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends _y{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class od extends Vn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xy extends Vn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ce{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,c,h,d,u,p,v,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,c,h,d,u,p,v,S)}set(t,e,n,i,s,a,r,o,l,c,h,d,u,p,v,S){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=r,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=d,g[3]=u,g[7]=p,g[11]=v,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/el.setFromMatrixColumn(t,0).length(),s=1/el.setFromMatrixColumn(t,1).length(),a=1/el.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=a*c,u=a*h,p=r*c,v=r*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=u+p*l,e[5]=d-v*l,e[9]=-r*o,e[2]=v-d*l,e[6]=p+u*l,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,u=o*h,p=l*c,v=l*h;e[0]=d+v*r,e[4]=p*r-u,e[8]=a*l,e[1]=a*h,e[5]=a*c,e[9]=-r,e[2]=u*r-p,e[6]=v+d*r,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,u=o*h,p=l*c,v=l*h;e[0]=d-v*r,e[4]=-a*h,e[8]=p+u*r,e[1]=u+p*r,e[5]=a*c,e[9]=v-d*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,u=a*h,p=r*c,v=r*h;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+v,e[1]=o*h,e[5]=v*l+d,e[9]=u*l-p,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,u=a*l,p=r*o,v=r*l;e[0]=o*c,e[4]=v-d*h,e[8]=p*h+u,e[1]=h,e[5]=a*c,e[9]=-r*c,e[2]=-l*c,e[6]=u*h+p,e[10]=d-v*h}else if(t.order==="XZY"){let d=a*o,u=a*l,p=r*o,v=r*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=d*h+v,e[5]=a*c,e[9]=u*h-p,e[2]=p*h-u,e[6]=r*c,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wC,t,AC)}lookAt(t,e,n){let i=this.elements;if(Ti.subVectors(t,e),Ti.lengthSq()===0)Ti.z=1;if(Ti.normalize(),qa.crossVectors(n,Ti),qa.lengthSq()===0){if(Math.abs(n.z)===1)Ti.x+=0.0001;else Ti.z+=0.0001;Ti.normalize(),qa.crossVectors(n,Ti)}return qa.normalize(),bf.crossVectors(Ti,qa),i[0]=qa.x,i[4]=bf.x,i[8]=Ti.x,i[1]=qa.y,i[5]=bf.y,i[9]=Ti.y,i[2]=qa.z,i[6]=bf.z,i[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],p=n[2],v=n[6],S=n[10],g=n[14],f=n[3],m=n[7],_=n[11],x=n[15],T=i[0],A=i[4],y=i[8],M=i[12],R=i[1],O=i[5],C=i[9],H=i[13],G=i[2],N=i[6],K=i[10],tt=i[14],B=i[3],ft=i[7],Y=i[11],et=i[15];return s[0]=a*T+r*R+o*G+l*B,s[4]=a*A+r*O+o*N+l*ft,s[8]=a*y+r*C+o*K+l*Y,s[12]=a*M+r*H+o*tt+l*et,s[1]=c*T+h*R+d*G+u*B,s[5]=c*A+h*O+d*N+u*ft,s[9]=c*y+h*C+d*K+u*Y,s[13]=c*M+h*H+d*tt+u*et,s[2]=p*T+v*R+S*G+g*B,s[6]=p*A+v*O+S*N+g*ft,s[10]=p*y+v*C+S*K+g*Y,s[14]=p*M+v*H+S*tt+g*et,s[3]=f*T+m*R+_*G+x*B,s[7]=f*A+m*O+_*N+x*ft,s[11]=f*y+m*C+_*K+x*Y,s[15]=f*M+m*H+_*tt+x*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],p=t[3],v=t[7],S=t[11],g=t[15],f=o*u-l*d,m=r*u-l*h,_=r*d-o*h,x=a*u-l*c,T=a*d-o*c,A=a*h-r*c;return e*(v*f-S*m+g*_)-n*(p*f-S*x+g*T)+i*(p*m-v*x+g*A)-s*(p*_-v*T+S*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],c=t[10];return e*(a*c-r*l)-n*(s*c-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],p=t[12],v=t[13],S=t[14],g=t[15],f=e*r-n*a,m=e*o-i*a,_=e*l-s*a,x=n*o-i*r,T=n*l-s*r,A=i*l-s*o,y=c*v-h*p,M=c*S-d*p,R=c*g-u*p,O=h*S-d*v,C=h*g-u*v,H=d*g-u*S,G=f*H-m*C+_*O+x*R-T*M+A*y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/G;return t[0]=(r*H-o*C+l*O)*N,t[1]=(i*C-n*H-s*O)*N,t[2]=(v*A-S*T+g*x)*N,t[3]=(d*T-h*A-u*x)*N,t[4]=(o*R-a*H-l*M)*N,t[5]=(e*H-i*R+s*M)*N,t[6]=(S*_-p*A-g*m)*N,t[7]=(c*A-d*_+u*m)*N,t[8]=(a*C-r*R+l*y)*N,t[9]=(n*R-e*C-s*y)*N,t[10]=(p*T-v*_+g*f)*N,t[11]=(h*_-c*T-u*f)*N,t[12]=(r*M-a*O-o*y)*N,t[13]=(e*O-n*M+i*y)*N,t[14]=(v*m-p*x-S*f)*N,t[15]=(c*x-h*m+d*f)*N,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,c=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,c*r+n,c*o-i*a,0,l*o-i*r,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,c=a+a,h=r+r,d=s*l,u=s*c,p=s*h,v=a*c,S=a*h,g=r*h,f=o*l,m=o*c,_=o*h,{x,y:T,z:A}=n;return i[0]=(1-(v+g))*x,i[1]=(u+_)*x,i[2]=(p-m)*x,i[3]=0,i[4]=(u-_)*T,i[5]=(1-(d+g))*T,i[6]=(S+f)*T,i[7]=0,i[8]=(p+m)*A,i[9]=(S-f)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=el.set(i[0],i[1],i[2]).length(),r=el.set(i[4],i[5],i[6]).length(),o=el.set(i[8],i[9],i[10]).length();if(s<0)a=-a;as.copy(this);let l=1/a,c=1/r,h=1/o;return as.elements[0]*=l,as.elements[1]*=l,as.elements[2]*=l,as.elements[4]*=c,as.elements[5]*=c,as.elements[6]*=c,as.elements[8]*=h,as.elements[9]*=h,as.elements[10]*=h,e.setFromRotationMatrix(as),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,v;if(o)p=s/(a-s),v=a*s/(a-s);else if(r===2000)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(r===2001)p=-a/(a-s),v=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,v;if(o)p=1/(a-s),v=a/(a-s);else if(r===2000)p=-2/(a-s),v=-(a+s)/(a-s);else if(r===2001)p=-1/(a-s),v=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var el=new z,as=new Ce,wC=new z(0,0,0),AC=new z(1,1,1),qa=new z,bf=new z,Ti=new z,UM=new Ce,OM=new ca;class bs{constructor(t=0,e=0,n=0,i=bs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ce(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ce(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(r,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(ce(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(r,u);break;case"XZY":if(this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return UM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(UM,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return OM.setFromEuler(this),this.setFromQuaternion(OM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bs.DEFAULT_ORDER="XYZ";class ld{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var RC=0,IM=new z,nl=new ca,ta=new Ce,Mf=new z,Zc=new z,CC=new z,NC=new ca,PM=new z(1,0,0),FM=new z(0,1,0),BM=new z(0,0,1),zM={type:"added"},DC={type:"removed"},il={type:"childadded",child:null},Kg={type:"childremoved",child:null};class on extends la{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:RC++}),this.uuid=bl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();let t=new z,e=new bs,n=new ca,i=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Yt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ld,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nl.setFromAxisAngle(t,e),this.quaternion.multiply(nl),this}rotateOnWorldAxis(t,e){return nl.setFromAxisAngle(t,e),this.quaternion.premultiply(nl),this}rotateX(t){return this.rotateOnAxis(PM,t)}rotateY(t){return this.rotateOnAxis(FM,t)}rotateZ(t){return this.rotateOnAxis(BM,t)}translateOnAxis(t,e){return IM.copy(t).applyQuaternion(this.quaternion),this.position.add(IM.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(PM,t)}translateY(t){return this.translateOnAxis(FM,t)}translateZ(t){return this.translateOnAxis(BM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Mf.copy(t);else Mf.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Zc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ta.lookAt(Zc,Mf,this.up);else ta.lookAt(Mf,Zc,this.up);if(this.quaternion.setFromRotationMatrix(ta),i)ta.extractRotation(i.matrixWorld),nl.setFromRotationMatrix(ta),this.quaternion.premultiply(nl.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zM),il.child=t,this.dispatchEvent(il),il.child=null;else qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(DC),Kg.child=t,this.dispatchEvent(Kg),Kg.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ta.multiply(t.parent.matrixWorld);return t.applyMatrix4(ta),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zM),il.child=t,this.dispatchEvent(il),il.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zc,t,CC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zc,NC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),c=a(t.images),h=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function a(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new z(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tn extends on{constructor(){super();this.isGroup=!0,this.type="Group"}}var LC={type:"move"};class du{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let S=e.getJointPose(v,n),g=this._getHandJoint(l,v);if(S!==null)g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius;g.visible=S!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,p=0.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(LC)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var cE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ya={h:0,s:0,l:0},Ef={h:0,s:0,l:0};function Jg(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=my(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Jg(a,s,t+0.3333333333333333),this.g=Jg(a,s,t),this.b=Jg(a,s,t-0.3333333333333333)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=cE[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else zt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=aa(t.r),this.g=aa(t.g),this.b=aa(t.b),this}copyLinearToSRGB(t){return this.r=pl(t.r),this.g=pl(t.g),this.b=pl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return le.workingToColorSpace(Kn.copy(this),t),Math.round(ce(Kn.r*255,0,255))*65536+Math.round(ce(Kn.g*255,0,255))*256+Math.round(ce(Kn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Kn.copy(this),e);let{r:n,g:i,b:s}=Kn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,c=(r+a)/2;if(r===a)o=0,l=0;else{let h=a-r;switch(l=c<=0.5?h/(a+r):h/(2-a-r),a){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t="srgb"){le.workingToColorSpace(Kn.copy(this),t);let{r:e,g:n,b:i}=Kn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ya),this.setHSL(Ya.h+t,Ya.s+e,Ya.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ya),t.getHSL(Ef);let n=iu(Ya.h,Ef.h,e),i=iu(Ya.s,Ef.s,e),s=iu(Ya.l,Ef.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Kn=new Kt;Kt.NAMES=cE;class pu{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new pu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ml extends on{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var rs=new z,ea=new z,jg=new z,na=new z,sl=new z,al=new z,HM=new z,$g=new z,t0=new z,e0=new z,n0=new Ze,i0=new Ze,s0=new Ze;class Wi{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),rs.subVectors(t,e),i.cross(rs);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){rs.subVectors(i,e),ea.subVectors(n,e),jg.subVectors(t,e);let a=rs.dot(rs),r=rs.dot(ea),o=rs.dot(jg),l=ea.dot(ea),c=ea.dot(jg),h=a*l-r*r;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-r*c)*d,p=(a*c-r*o)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,na)===null)return!1;return na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,na)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,na.x),o.addScaledVector(a,na.y),o.addScaledVector(r,na.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return n0.setScalar(0),i0.setScalar(0),s0.setScalar(0),n0.fromBufferAttribute(t,e),i0.fromBufferAttribute(t,n),s0.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(n0,s.x),a.addScaledVector(i0,s.y),a.addScaledVector(s0,s.z),a}static isFrontFacing(t,e,n,i){return rs.subVectors(n,e),ea.subVectors(t,e),rs.cross(ea).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rs.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),rs.cross(ea).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Wi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;sl.subVectors(i,n),al.subVectors(s,n),$g.subVectors(t,n);let o=sl.dot($g),l=al.dot($g);if(o<=0&&l<=0)return e.copy(n);t0.subVectors(t,i);let c=sl.dot(t0),h=al.dot(t0);if(c>=0&&h<=c)return e.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(sl,a);e0.subVectors(t,s);let u=sl.dot(e0),p=al.dot(e0);if(p>=0&&u<=p)return e.copy(s);let v=u*l-o*p;if(v<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(n).addScaledVector(al,r);let S=c*p-u*h;if(S<=0&&h-c>=0&&u-p>=0)return HM.subVectors(s,i),r=(h-c)/(h-c+(u-p)),e.copy(i).addScaledVector(HM,r);let g=1/(S+v+d);return a=v*g,r=d*g,e.copy(n).addScaledVector(sl,a).addScaledVector(al,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ua{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(os.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(os.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=os.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,os);else os.fromBufferAttribute(s,a);os.applyMatrix4(t.matrixWorld),this.expandByPoint(os)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Tf.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Tf.copy(n.boundingBox)}Tf.applyMatrix4(t.matrixWorld),this.union(Tf)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,os),os.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qc),wf.subVectors(this.max,Qc),rl.subVectors(t.a,Qc),ol.subVectors(t.b,Qc),ll.subVectors(t.c,Qc),Za.subVectors(ol,rl),Qa.subVectors(ll,ol),zr.subVectors(rl,ll);let e=[0,-Za.z,Za.y,0,-Qa.z,Qa.y,0,-zr.z,zr.y,Za.z,0,-Za.x,Qa.z,0,-Qa.x,zr.z,0,-zr.x,-Za.y,Za.x,0,-Qa.y,Qa.x,0,-zr.y,zr.x,0];if(!a0(e,rl,ol,ll,wf))return!1;if(e=[1,0,0,0,1,0,0,0,1],!a0(e,rl,ol,ll,wf))return!1;return Af.crossVectors(Za,Qa),e=[Af.x,Af.y,Af.z],a0(e,rl,ol,ll,wf)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,os).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(os).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ia),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var ia=[new z,new z,new z,new z,new z,new z,new z,new z],os=new z,Tf=new ua,rl=new z,ol=new z,ll=new z,Za=new z,Qa=new z,zr=new z,Qc=new z,wf=new z,Af=new z,Hr=new z;function a0(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){Hr.fromArray(t,a);let o=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),l=e.dot(Hr),c=n.dot(Hr),h=i.dot(Hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gn=new z,Rf=new se,UC=0;class pi extends la{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?yy(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rf.fromBufferAttribute(this,e),Rf.applyMatrix3(t),this.setXY(e,Rf.x,Rf.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oE(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lE(t,this.array)}}class cd extends pi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ud extends pi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ke extends pi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var OC=new ua,Kc=new z,r0=new z;class ha{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else OC.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kc.subVectors(t,this.center);let e=Kc.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Kc,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else r0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kc.copy(t.center).add(r0)),this.expandByPoint(Kc.copy(t.center).sub(r0));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var IC=0,Vi=new Ce,o0=new on,cl=new z,wi=new ua,Jc=new ua,Ln=new z;class Un extends la{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IC++}),this.uuid=bl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((rC(t))?ud:cd)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return o0.lookAt(t),o0.updateMatrix(),this.applyMatrix4(o0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cl).negate(),this.translate(cl.x,cl.y,cl.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ua;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(wi.setFromBufferAttribute(s),this.morphTargetsRelative)Ln.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Ln);else this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ha;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(Jc.setFromBufferAttribute(r),this.morphTargetsRelative)Ln.addVectors(wi.min,Jc.min),wi.expandByPoint(Ln),Ln.addVectors(wi.max,Jc.max),wi.expandByPoint(Ln);else wi.expandByPoint(Jc.min),wi.expandByPoint(Jc.max)}wi.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ln.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ln));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,c=r.count;l<c;l++){if(Ln.fromBufferAttribute(r,l),o)cl.fromBufferAttribute(t,l),Ln.add(cl);i=Math.max(i,n.distanceToSquared(Ln))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new pi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)r[M]=new z,o[M]=new z;let c=new z,h=new z,d=new z,u=new se,p=new se,v=new se,S=new z,g=new z;function f(M,R,O){l[M]=l[R]=l[O]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,O),u.fromBufferAttribute(s,M),p.fromBufferAttribute(s,R),v.fromBufferAttribute(s,O),h.sub(c),d.sub(c),p.sub(u),v.sub(u);let C=1/(p.x*v.y-v.x*p.y);if(!isFinite(C))return;S.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(C),r[M].add(S),r[R].add(S),r[O].add(S),o[M].add(g),o[R].add(g),o[O].add(g)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let M=0,R=m.length;M<R;++M){let O=m[M],{start:C,count:H}=O;for(let G=C,N=C+H;G<N;G+=3)f(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let _=new z,x=new z,T=new z,A=new z;function y(M){T.fromBufferAttribute(i,M),A.copy(T);let R=r[M];_.copy(R),_.sub(T.multiplyScalar(T.dot(R))).normalize(),x.crossVectors(A,R);let C=x.dot(o[M])<0?-1:1;a.setXYZW(M,_.x,_.y,_.z,C)}for(let M=0,R=n.count;M<R;++M)if(l[M])y(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new z,s=new z,a=new z,r=new z,o=new z,l=new z,c=new z,h=new z;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),v=t.getX(d+1),S=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,S),c.subVectors(a,s),h.subVectors(i,s),c.cross(h),r.fromBufferAttribute(n,p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,S),r.add(c),o.add(c),l.add(c),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:c,normalized:h}=r,d=new l.constructor(o.length*c),u=0,p=0;for(let v=0,S=o.length;v<S;v++){if(r.isInterleavedBufferAttribute)u=o[v]*r.data.stride+r.offset;else u=o[v]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new pi(d,c,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Un,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var l0=new z,PC=new z,FC=new Yt;class Ss{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=l0.subVectors(n,e).cross(PC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(l0),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||FC.getNormalMatrix(t),i=this.coplanarPoint(l0).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var BC=0;class Ts extends la{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:BC++}),this.uuid=bl(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Kt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Ss().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new se().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var sa=new z,c0=new z,Cf=new z,Nf=new z;class mu{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sa)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sa.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return sa.copy(this.origin).addScaledVector(this.direction,e),sa.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){c0.copy(t).add(e).multiplyScalar(0.5),Cf.copy(e).sub(t).normalize(),Nf.copy(this.origin).sub(c0);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(Cf),r=Nf.dot(this.direction),o=-Nf.dot(Cf),l=Nf.lengthSq(),c=Math.abs(1-a*a),h,d,u,p;if(c>0)if(h=a*o-r,d=a*r-o,p=s*c,h>=0)if(d>=-p)if(d<=p){let v=1/c;h*=v,d*=v,u=h*(h+a*d+2*r)+d*(a*h+d+2*o)+l}else d=s,h=Math.max(0,-(a*d+r)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(a*d+r)),u=-h*h+d*(d+2*o)+l;else if(d<=-p)h=Math.max(0,-(-a*s+r)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=p)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(a*s+r)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=a>0?-s:s,h=Math.max(0,-(a*d+r)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(c0).addScaledVector(Cf,d);return u}intersectSphere(t,e){if(t.radius<0)return null;sa.subVectors(t.center,this.origin);let n=sa.dot(this.direction),i=sa.dot(sa)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(h>=0)r=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h;else r=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,sa)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:c}=r,h=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,v=e.y-a.y,S=e.z-a.z,g=n.x-a.x,f=n.y-a.y,m=n.z-a.z,_=Math.abs(o),x=Math.abs(l),T=Math.abs(c),A,y,M,R,O,C,H,G,N,K,tt,B;if(_>=x&&_>=T)if(M=o,C=h,N=p,B=g,o>=0)A=l,y=c,R=d,O=u,H=v,G=S,K=f,tt=m;else A=c,y=l,R=u,O=d,H=S,G=v,K=m,tt=f;else if(x>=T)if(M=l,C=d,N=v,B=f,l>=0)A=c,y=o,R=u,O=h,H=S,G=p,K=m,tt=g;else A=o,y=c,R=h,O=u,H=p,G=S,K=g,tt=m;else if(M=c,C=u,N=S,B=m,c>=0)A=o,y=l,R=h,O=d,H=p,G=v,K=g,tt=f;else A=l,y=o,R=d,O=h,H=v,G=p,K=f,tt=g;if(M===0)return null;let ft=A/M,Y=y/M,et=1/M,ut=R-ft*C,ht=O-Y*C,W=H-ft*N,st=G-Y*N,yt=K-ft*B,Pt=tt-Y*B,Nt=yt*st-Pt*W,Et=ut*Pt-ht*yt,he=W*ht-st*ut;if(i){if(Nt<0||Et<0||he<0)return null}else if((Nt<0||Et<0||he<0)&&(Nt>0||Et>0||he>0))return null;let Jt=Nt+Et+he;if(Jt===0)return null;let Zt=et*(Nt*C+Et*N+he*B);if(Jt>0?Zt<0:Zt>0)return null;return this.at(Zt/Jt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ai extends Ts{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var GM=new Ce,Gr=new mu,Df=new ha,kM=new z,Lf=new z,Uf=new z,Of=new z,u0=new z,If=new z,VM=new z,Pf=new z;class Gt extends on{constructor(t=new Un,e=new Ai){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let r=this.morphTargetInfluences;if(s&&r){If.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=r[o],h=s[o];if(c===0)continue;if(u0.fromBufferAttribute(h,t),a)If.addScaledVector(u0,c);else If.addScaledVector(u0.sub(e),c)}e.add(If)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Df.copy(n.boundingSphere),Df.applyMatrix4(s),Gr.copy(t.ray).recast(t.near),Df.containsPoint(Gr.origin)===!1){if(Gr.intersectSphere(Df,kM)===null)return;if(Gr.origin.distanceToSquared(kM)>(t.far-t.near)**2)return}if(GM.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(GM),n.boundingBox!==null){if(Gr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Gr)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(r!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let S=d[p],g=a[S.materialIndex],f=Math.max(S.start,u.start),m=Math.min(r.count,Math.min(S.start+S.count,u.start+u.count));for(let _=f,x=m;_<x;_+=3){let T=r.getX(_),A=r.getX(_+1),y=r.getX(_+2);if(i=Ff(this,g,t,n,l,c,h,T,A,y),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),v=Math.min(r.count,u.start+u.count);for(let S=p,g=v;S<g;S+=3){let f=r.getX(S),m=r.getX(S+1),_=r.getX(S+2);if(i=Ff(this,a,t,n,l,c,h,f,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let S=d[p],g=a[S.materialIndex],f=Math.max(S.start,u.start),m=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let _=f,x=m;_<x;_+=3){let T=_,A=_+1,y=_+2;if(i=Ff(this,g,t,n,l,c,h,T,A,y),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let S=p,g=v;S<g;S+=3){let f=S,m=S+1,_=S+2;if(i=Ff(this,a,t,n,l,c,h,f,m,_),i)i.faceIndex=Math.floor(S/3),e.push(i)}}}}function zC(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;Pf.copy(o),Pf.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Pf);if(c<n.near||c>n.far)return null;return{distance:c,point:Pf.clone(),object:t}}function Ff(t,e,n,i,s,a,r,o,l,c){t.getVertexPosition(o,Lf),t.getVertexPosition(l,Uf),t.getVertexPosition(c,Of);let h=zC(t,e,n,i,Lf,Uf,Of,VM);if(h){let d=new z;if(Wi.getBarycoord(VM,Lf,Uf,Of,d),s)h.uv=Wi.getInterpolatedAttribute(s,o,l,c,d,new se);if(a)h.uv1=Wi.getInterpolatedAttribute(a,o,l,c,d,new se);if(r){if(h.normal=Wi.getInterpolatedAttribute(r,o,l,c,d,new z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new z,materialIndex:0};Wi.getNormal(Lf,Uf,Of,u.normal),h.face=u,h.barycoord=d}return h}class hd extends Vn{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,c=1003,h,d){super(null,a,r,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yf extends pi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ul=new Ce,WM=new Ce,Bf=[],XM=new ua,HC=new Ce,jc=new Gt,$c=new ha;class fd extends Gt{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Yf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,HC)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new ua;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ul),XM.copy(t.boundingBox).applyMatrix4(ul),this.boundingBox.union(XM)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new ha;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ul),$c.copy(t.boundingSphere).applyMatrix4(ul),this.boundingSphere.union($c)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(jc.geometry=this.geometry,jc.material=this.material,jc.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if($c.copy(this.boundingSphere),$c.applyMatrix4(n),t.ray.intersectsSphere($c)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ul),WM.multiplyMatrices(n,ul),jc.matrixWorld=WM,jc.raycast(t,Bf);for(let a=0,r=Bf.length;a<r;a++){let o=Bf[a];o.instanceId=s,o.object=this,e.push(o)}Bf.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Yf(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new hd(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var kr=new ha,GC=new se(0.5,0.5),zf=new z;class Vr{constructor(t=new Ss,e=new Ss,n=new Ss,i=new Ss,s=new Ss,a=new Ss){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],v=s[9],S=s[10],g=s[11],f=s[12],m=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-a,u-c,g-p,x-f).normalize(),i[1].setComponents(l+a,u+c,g+p,x+f).normalize(),i[2].setComponents(l+r,u+h,g+v,x+m).normalize(),i[3].setComponents(l-r,u-h,g-v,x-m).normalize(),n)i[4].setComponents(o,d,S,_).normalize(),i[5].setComponents(l-o,u-d,g-S,x-_).normalize();else if(i[4].setComponents(l-o,u-d,g-S,x-_).normalize(),e===2000)i[5].setComponents(l+o,u+d,g+S,x+_).normalize();else if(e===2001)i[5].setComponents(o,d,S,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){kr.center.set(0,0,0);let e=GC.distanceTo(t.center);return kr.radius=0.7071067811865476+e,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(zf.x=i.normal.x>0?t.max.x:t.min.x,zf.y=i.normal.y>0?t.max.y:t.min.y,zf.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var qM=new Ce;class dd{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(qM.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Vr;n[i].setFromProjectionMatrix(qM,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Vr;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new dd().copy(this)}}class gu extends Ts{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Zf=new z,Qf=new z,YM=new Ce,tu=new mu,Hf=new ha,h0=new z,ZM=new z;class Sy extends on{constructor(t=new Un,e=new gu){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Zf.fromBufferAttribute(e,i-1),Qf.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Zf.distanceTo(Qf);t.setAttribute("lineDistance",new ke(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Hf.copy(n.boundingSphere),Hf.applyMatrix4(i),Hf.radius+=s,t.ray.intersectsSphere(Hf)===!1)return;YM.copy(i).invert(),tu.copy(t.ray).applyMatrix4(YM);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=u,S=p-1;v<S;v+=l){let g=c.getX(v),f=c.getX(v+1),m=Gf(this,t,tu,o,g,f,v);if(m)e.push(m)}if(this.isLineLoop){let v=c.getX(p-1),S=c.getX(u),g=Gf(this,t,tu,o,v,S,p-1);if(g)e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=u,S=p-1;v<S;v+=l){let g=Gf(this,t,tu,o,v,v+1,v);if(g)e.push(g)}if(this.isLineLoop){let v=Gf(this,t,tu,o,p-1,u,p-1);if(v)e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Gf(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(Zf.fromBufferAttribute(o,s),Qf.fromBufferAttribute(o,a),n.distanceSqToSegment(Zf,Qf,h0,ZM)>i)return;h0.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(h0);if(c<e.near||c>e.far)return;return{distance:c,point:ZM.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var QM=new z,KM=new z;class pd extends Sy{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)QM.fromBufferAttribute(e,i),KM.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+QM.distanceTo(KM);t.setAttribute("lineDistance",new ke(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class El extends Ts{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var JM=new Ce,d0=new mu,kf=new ha,Vf=new z;class yu extends on{constructor(t=new Un,e=new El){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(kf.copy(n.boundingSphere),kf.applyMatrix4(i),kf.radius+=s,t.ray.intersectsSphere(kf)===!1)return;JM.copy(i).invert(),d0.copy(t.ray).applyMatrix4(JM);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,v=u;p<v;p++){let S=l.getX(p);Vf.fromBufferAttribute(h,S),jM(Vf,S,o,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=d,v=u;p<v;p++)Vf.fromBufferAttribute(h,p),jM(Vf,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function jM(t,e,n,i,s,a,r){let o=d0.distanceSqToPoint(t);if(o<n){let l=new z;d0.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class md extends Vn{constructor(t=[],e=301,n,i,s,a,r,o,l,c){super(t,e,n,i,s,a,r,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gd extends Vn{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class er extends Vn{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,a,r,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class yd extends er{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,r,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class vd extends Vn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class en extends Un{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],c=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2));function p(v,S,g,f,m,_,x,T,A,y,M){let R=_/A,O=x/y,C=_/2,H=x/2,G=T/2,N=A+1,K=y+1,tt=0,B=0,ft=new z;for(let Y=0;Y<K;Y++){let et=Y*O-H;for(let ut=0;ut<N;ut++){let ht=ut*R-C;ft[v]=ht*f,ft[S]=et*m,ft[g]=G,l.push(ft.x,ft.y,ft.z),ft[v]=0,ft[S]=0,ft[g]=T>0?1:-1,c.push(ft.x,ft.y,ft.z),h.push(ut/A),h.push(1-Y/y),tt+=1}}for(let Y=0;Y<y;Y++)for(let et=0;et<A;et++){let ut=d+et+N*Y,ht=d+et+N*(Y+1),W=d+(et+1)+N*(Y+1),st=d+(et+1)+N*Y;o.push(ut,ht,st),o.push(ht,W,st),B+=6}r.addGroup(u,B,M),u+=B,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class vu extends Un{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],r=[],o=[],l=new z,c=new se;a.push(0,0,0),r.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=n+h/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),r.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,o.push(c.x,c.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Zr extends Un{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],p=0,v=[],S=n/2,g=0;if(f(),a===!1){if(t>0)m(!0);if(e>0)m(!1)}this.setIndex(c),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(u,2));function f(){let _=new z,x=new z,T=0,A=(e-t)/n;for(let y=0;y<=s;y++){let M=[],R=y/s,O=R*(e-t)+t;for(let C=0;C<=i;C++){let H=C/i,G=H*o+r,N=Math.sin(G),K=Math.cos(G);x.x=O*N,x.y=-R*n+S,x.z=O*K,h.push(x.x,x.y,x.z),_.set(N,A,K).normalize(),d.push(_.x,_.y,_.z),u.push(H,1-R),M.push(p++)}v.push(M)}for(let y=0;y<i;y++)for(let M=0;M<s;M++){let R=v[M][y],O=v[M+1][y],C=v[M+1][y+1],H=v[M][y+1];if(t>0||M!==0)c.push(R,O,H),T+=3;if(e>0||M!==s-1)c.push(O,C,H),T+=3}l.addGroup(g,T,0),g+=T}function m(_){let x=p,T=new se,A=new z,y=0,M=_===!0?t:e,R=_===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,S*R,0),d.push(0,R,0),u.push(0.5,0.5),p++;let O=p;for(let C=0;C<=i;C++){let G=C/i*o+r,N=Math.cos(G),K=Math.sin(G);A.x=M*K,A.y=S*R,A.z=M*N,h.push(A.x,A.y,A.z),d.push(0,R,0),T.x=N*0.5+0.5,T.y=K*0.5*R+0.5,u.push(T.x,T.y),p++}for(let C=0;C<i;C++){let H=x+C,G=O+C;if(_===!0)c.push(G,G+1,H);else c.push(G+1,G,H);y+=3}l.addGroup(g,y,_===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nr extends Zr{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,s,a,r);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new nr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _u extends Un{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,c=o+1,h=t/r,d=e/o,u=[],p=[],v=[],S=[];for(let g=0;g<c;g++){let f=g*d-a;for(let m=0;m<l;m++){let _=m*h-s;p.push(_,-f,0),v.push(0,0,1),S.push(m/r),S.push(1-g/o)}}for(let g=0;g<o;g++)for(let f=0;f<r;f++){let m=f+l*g,_=f+l*(g+1),x=f+1+l*(g+1),T=f+1+l*g;u.push(m,_,T),u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _u(t.width,t.height,t.widthSegments,t.heightSegments)}}class fa extends Un{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,c=[],h=new z,d=new z,u=[],p=[],v=[],S=[];for(let g=0;g<=n;g++){let f=[],m=g/n,_=a+m*r,x=t*Math.cos(_),T=Math.sqrt(t*t-x*x),A=0;if(g===0&&a===0)A=0.5/e;else if(g===n&&o===Math.PI)A=-0.5/e;for(let y=0;y<=e;y++){let M=y/e,R=i+M*s;h.x=-T*Math.cos(R),h.y=x,h.z=T*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),S.push(M+A,1-m),f.push(l++)}c.push(f)}for(let g=0;g<n;g++)for(let f=0;f<e;f++){let m=c[g][f+1],_=c[g][f],x=c[g+1][f],T=c[g+1][f+1];if(g!==0||a>0)u.push(m,_,T);if(g!==n-1||o<Math.PI)u.push(_,x,T)}this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ws extends Un{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,a=0,r=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new z,u=new z,p=new z;for(let v=0;v<=n;v++){let S=a+v/n*r;for(let g=0;g<=i;g++){let f=g/i*s;u.x=(t+e*Math.cos(S))*Math.cos(f),u.y=(t+e*Math.cos(S))*Math.sin(f),u.z=e*Math.sin(S),l.push(u.x,u.y,u.z),d.x=t*Math.cos(f),d.y=t*Math.sin(f),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(g/i),h.push(v/n)}}for(let v=1;v<=n;v++)for(let S=1;S<=i;S++){let g=(i+1)*v+S-1,f=(i+1)*(v-1)+S-1,m=(i+1)*(v-1)+S,_=(i+1)*v+S;o.push(g,f,_),o.push(f,m,_)}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Qr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if($M(s))if(s.isRenderTargetTexture)zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if($M(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function jn(t){let e={};for(let n=0;n<t.length;n++){let i=Qr(t[n]);for(let s in i)e[s]=i[s]}return e}function $M(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function kC(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function by(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return le.workingColorSpace}var uE={clone:Qr,merge:jn},VC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class da extends Ts{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VC,this.fragmentShader=WC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qr(t.uniforms),this.uniformsGroups=kC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class My extends da{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zi extends Ts{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _d extends Ts{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ey extends Ts{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ty extends Ts{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function hl(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Wf(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Kr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class wy extends Kr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),v=p*p,S=v*p,g=-d*S+2*d*v-d*p,f=(1+d)*S+(-1.5-2*d)*v+(-0.5+d)*p+1,m=(-1-u)*S+(1.5+u)*v+0.5*p,_=u*S-u*v;for(let x=0;x!==r;++x)s[x]=g*a[c+x]+f*a[l+x]+m*a[o+x]+_*a[h+x];return s}}class Ay extends Kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==r;++d)s[d]=a[l+d]*h+a[o+d]*c;return s}}class Ry extends Kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Cy extends Kr{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),v=1-p;for(let S=0;S!==r;++S)s[S]=a[l+S]*v+a[o+S]*p;return s}let d=r*2,u=t-1;for(let p=0;p!==r;++p){let v=a[l+p],S=a[o+p],g=u*d+p*2,f=h[g],m=h[g+1],_=t*d+p*2,x=c[_],T=c[_+1],A=qC(n,e,f,x,i);s[p]=hE(A,v,m,T,S)}return s}}function hE(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function XC(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function qC(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=hE(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=XC(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class Qi{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hl(e,this.TimeBufferType),this.values=hl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hl(t.times,Array),values:hl(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Wf(t.settings))n.settings={inTangents:hl(t.settings.inTangents,Array),outTangents:hl(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ry(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ay(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cy(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Wf(this.settings))t1(this.settings.inTangents,t),t1(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Wf(this.settings))e1(this.settings.inTangents,t),e1(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)qt("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){qt("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){qt("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(oC(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],c=t[r+1];if(l!==c&&(r!==1||l!==t[0]))if(!i){let h=r*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[d+p]||v!==e[u+p]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let h=r*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Wf(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function t1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function e1(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=2301;class Jr extends Qi{constructor(t,e,n){super(t,e,n)}}Jr.prototype.ValueTypeName="bool";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=2300;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ny extends Qi{constructor(t,e,n,i){super(t,e,n,i)}}Ny.prototype.ValueTypeName="color";class Dy extends Qi{constructor(t,e,n,i){super(t,e,n,i)}}Dy.prototype.ValueTypeName="number";class Ly extends Kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let c=l+r;l!==c;l+=4)ca.slerpFlat(s,0,a,l-r,a,l,o);return s}}class xd extends Qi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ly(this.times,this.values,this.getValueSize(),t)}}xd.prototype.ValueTypeName="quaternion";xd.prototype.InterpolantFactoryMethodSmooth=void 0;class jr extends Qi{constructor(t,e,n){super(t,e,n)}}jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=2300;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;class Uy extends Qi{constructor(t,e,n,i){super(t,e,n,i)}}Uy.prototype.ValueTypeName="vector";class Oy{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(c,a,r)}s=!0},this.itemEnd=function(c){if(a++,i.onProgress!==void 0)i.onProgress(c,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var fE=new Oy;class Iy{constructor(t){if(this.manager=t!==void 0?t:fE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Iy.DEFAULT_MATERIAL_NAME="__DEFAULT";class xu extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var f0=new Ce,n1=new z,i1=new z;class Sd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;n1.setFromMatrixPosition(t.matrixWorld),e.position.copy(n1),i1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(i1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){f0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(f0,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(f0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Xf=new z,qf=new ca,xs=new z;class bd extends on{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Xf,qf,xs),xs.x===1&&xs.y===1&&xs.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Xf,qf,xs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){if(super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xf,qf,xs),xs.x===1&&xs.y===1&&xs.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Xf,qf,xs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Ka=new z,s1=new se,a1=new se;class ai extends bd{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(nu*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ka.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ka.x,Ka.y).multiplyScalar(-t/Ka.z),Ka.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ka.x,Ka.y).multiplyScalar(-t/Ka.z)}getViewSize(t,e){return this.getViewBounds(t,s1,a1),e.subVectors(a1,s1)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class dE extends Sd{constructor(){super(new ai(90,1,0.5,500));this.isPointLightShadow=!0}}class Tl extends xu{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Md extends bd{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class pE extends Sd{constructor(){super(new Md(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Su extends xu{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new pE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Ed extends xu{constructor(t,e){super(t,e);this.isAmbientLight=!0,this.type="AmbientLight"}}var fl=-90,dl=1;class bu extends on{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ai(fl,dl,t,e);i.layers=this.layers,this.add(i);let s=new ai(fl,dl,t,e);s.layers=this.layers,this.add(s);let a=new ai(fl,dl,t,e);a.layers=this.layers,this.add(a);let r=new ai(fl,dl,t,e);r.layers=this.layers,this.add(r);let o=new ai(fl,dl,t,e);o.layers=this.layers,this.add(o);let l=new ai(fl,dl,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(t.isWebGLRenderer===!0)S=t.state.buffers.depth.getReversed();else S=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),S&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Py extends ai{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Fy="\\[\\]\\.:\\/",YC=new RegExp("["+Fy+"]","g"),By="[^"+Fy+"]",ZC="[^"+Fy.replace("\\.","")+"]",QC=/((?:WC+[\/:])*)/.source.replace("WC",By),KC=/(WCOD+)?/.source.replace("WCOD",ZC),JC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",By),jC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",By),$C=new RegExp("^"+QC+KC+JC+jC+"$"),t2=["material","materials","bones","map"];class mE{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Re{constructor(t,e,n){this.path=e,this.parsedPath=n||Re.parseTrackName(e),this.node=Re.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Re(t,e,n);else return new Re.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(YC,"")}static parseTrackName(t){let e=$C.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(t2.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Re.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Re.Composite=mE;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hP=new Float32Array(1);class gE{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function zy(t,e,n,i){let s=e2(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function e2(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function BE(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function n2(t){let e=new WeakMap;function n(o,l){let{array:c,usage:h}=o,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=t.HALF_FLOAT;else p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:h,updateRanges:d}=l;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<d.length;p++){let v=d[u],S=d[p];if(S.start<=v.start+v.count+1)v.count=Math.max(v.count,S.start+S.count-v.start);else++u,d[u]=S}d.length=u+1;for(let p=0,v=d.length;p<v;p++){let S=d[p];t.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function a(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function r(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let h=e.get(o);if(!h||h.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var i2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s2=`#ifdef USE_ALPHAHASH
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
#endif`,a2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c2=`#ifdef USE_AOMAP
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
#endif`,u2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h2=`#ifdef USE_BATCHING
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
#endif`,f2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g2=`#ifdef USE_IRIDESCENCE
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
#endif`,y2=`#ifdef USE_BUMPMAP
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
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w2=`#define PI 3.141592653589793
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
} // validated`,A2=`vec3 transformedNormal = objectNormal;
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
#endif`,R2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L2="gl_FragColor = linearToOutputTexel( gl_FragColor );",U2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O2=`#ifdef USE_ENVMAP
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
#endif`,I2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V2=`#ifdef USE_GRADIENTMAP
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
}`,W2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$2=`PhysicalMaterial material;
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
#endif`,t3=`uniform sampler2D dfgLUT;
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
}`,e3=`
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
#endif`,n3=`#if defined( RE_IndirectDiffuse )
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
#endif`,i3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f3=`#if defined( USE_POINTS_UV )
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
#endif`,d3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g3=`#if defined( USE_MORPHCOLORS )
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
#endif`,y3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v3=`#ifdef USE_MORPHTARGETS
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
#endif`,_3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T3=`#ifdef USE_NORMALMAP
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
#endif`,w3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G3=`float getShadowMask() {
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
}`,k3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V3=`#ifdef USE_SKINNING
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
#endif`,W3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X3=`#ifdef USE_SKINNING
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
#endif`,q3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K3=`#ifdef USE_TRANSMISSION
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
#endif`,J3=`#ifdef USE_TRANSMISSION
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
#endif`,j3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var eN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iN=`uniform sampler2D t2D;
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
}`,sN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aN=`uniform float backgroundBlurriness;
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
}`,rN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lN=`#include <common>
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
}`,cN=`#if DEPTH_PACKING == 3200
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
}`,uN=`#define DISTANCE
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
}`,hN=`#define DISTANCE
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
}`,fN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pN=`uniform float scale;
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
}`,mN=`uniform vec3 diffuse;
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
}`,gN=`#include <common>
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
}`,yN=`uniform vec3 diffuse;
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
}`,vN=`#define LAMBERT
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
}`,_N=`#define LAMBERT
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
}`,xN=`#define MATCAP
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
}`,SN=`#define MATCAP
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
}`,bN=`#define NORMAL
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
}`,MN=`#define NORMAL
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
}`,EN=`#define PHONG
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
}`,TN=`#define PHONG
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
}`,wN=`#define STANDARD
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
}`,AN=`#define STANDARD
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
}`,RN=`#define TOON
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
}`,CN=`#define TOON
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
}`,NN=`uniform float size;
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
}`,DN=`uniform vec3 diffuse;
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
}`,LN=`#include <common>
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
}`,UN=`uniform vec3 color;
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
}`,ON=`uniform float rotation;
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
}`,IN=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:i2,alphahash_pars_fragment:s2,alphamap_fragment:a2,alphamap_pars_fragment:r2,alphatest_fragment:o2,alphatest_pars_fragment:l2,aomap_fragment:c2,aomap_pars_fragment:u2,batching_pars_vertex:h2,batching_vertex:f2,begin_vertex:d2,beginnormal_vertex:p2,bsdfs:m2,iridescence_fragment:g2,bumpmap_pars_fragment:y2,clipping_planes_fragment:v2,clipping_planes_pars_fragment:_2,clipping_planes_pars_vertex:x2,clipping_planes_vertex:S2,color_fragment:b2,color_pars_fragment:M2,color_pars_vertex:E2,color_vertex:T2,common:w2,defaultnormal_vertex:A2,displacementmap_pars_vertex:R2,displacementmap_vertex:C2,emissivemap_fragment:N2,emissivemap_pars_fragment:D2,colorspace_fragment:L2,colorspace_pars_fragment:U2,envmap_fragment:O2,envmap_common_pars_fragment:I2,envmap_pars_fragment:P2,envmap_pars_vertex:F2,envmap_physical_pars_fragment:Z2,envmap_vertex:B2,fog_vertex:z2,fog_pars_vertex:H2,fog_fragment:G2,fog_pars_fragment:k2,gradientmap_pars_fragment:V2,lightmap_pars_fragment:W2,lights_lambert_fragment:X2,lights_lambert_pars_fragment:q2,lights_pars_begin:Y2,lights_toon_fragment:Q2,lights_toon_pars_fragment:K2,lights_phong_fragment:J2,lights_phong_pars_fragment:j2,lights_physical_fragment:$2,lights_physical_pars_fragment:t3,lights_fragment_begin:e3,lights_fragment_maps:n3,lights_fragment_end:i3,lightprobes_pars_fragment:s3,logdepthbuf_fragment:a3,logdepthbuf_pars_fragment:r3,logdepthbuf_pars_vertex:o3,logdepthbuf_vertex:l3,map_fragment:c3,map_pars_fragment:u3,map_particle_fragment:h3,map_particle_pars_fragment:f3,metalnessmap_fragment:d3,metalnessmap_pars_fragment:p3,morphinstance_vertex:m3,morphcolor_vertex:g3,morphnormal_vertex:y3,morphtarget_pars_vertex:v3,morphtarget_vertex:_3,normal_fragment_begin:x3,normal_fragment_maps:S3,normal_pars_fragment:b3,normal_pars_vertex:M3,normal_vertex:E3,normalmap_pars_fragment:T3,clearcoat_normal_fragment_begin:w3,clearcoat_normal_fragment_maps:A3,clearcoat_pars_fragment:R3,iridescence_pars_fragment:C3,opaque_fragment:N3,packing:D3,premultiplied_alpha_fragment:L3,project_vertex:U3,dithering_fragment:O3,dithering_pars_fragment:I3,roughnessmap_fragment:P3,roughnessmap_pars_fragment:F3,shadowmap_pars_fragment:B3,shadowmap_pars_vertex:z3,shadowmap_vertex:H3,shadowmask_pars_fragment:G3,skinbase_vertex:k3,skinning_pars_vertex:V3,skinning_vertex:W3,skinnormal_vertex:X3,specularmap_fragment:q3,specularmap_pars_fragment:Y3,tonemapping_fragment:Z3,tonemapping_pars_fragment:Q3,transmission_fragment:K3,transmission_pars_fragment:J3,uv_pars_fragment:j3,uv_pars_vertex:$3,uv_vertex:tN,worldpos_vertex:eN,background_vert:nN,background_frag:iN,backgroundCube_vert:sN,backgroundCube_frag:aN,cube_vert:rN,cube_frag:oN,depth_vert:lN,depth_frag:cN,distance_vert:uN,distance_frag:hN,equirect_vert:fN,equirect_frag:dN,linedashed_vert:pN,linedashed_frag:mN,meshbasic_vert:gN,meshbasic_frag:yN,meshlambert_vert:vN,meshlambert_frag:_N,meshmatcap_vert:xN,meshmatcap_frag:SN,meshnormal_vert:bN,meshnormal_frag:MN,meshphong_vert:EN,meshphong_frag:TN,meshphysical_vert:wN,meshphysical_frag:AN,meshtoon_vert:RN,meshtoon_frag:CN,points_vert:NN,points_frag:DN,shadow_vert:LN,shadow_frag:UN,sprite_vert:ON,sprite_frag:IN},Tt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new se(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Rs={basic:{uniforms:jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:jn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:jn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:jn([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:jn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:jn([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:jn([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:jn([Tt.common,Tt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:jn([Tt.lights,Tt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Rs.physical={uniforms:jn([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Td={r:0,b:0,g:0},PN=new Ce,zE=new Yt;zE.set(-1,0,0,0,1,0,0,0,1);function FN(t,e,n,i,s,a){let r=new Kt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let x=m.backgroundBlurriness>0;_=e.get(_,x)}return _}function v(m){let _=!1,x=p(m);if(x===null)g(r,o);else if(x&&x.isColor)g(x,1),_=!0;let T=t.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||_)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(m,_){let x=p(_);if(x&&x.isCubeTexture){if(c===void 0)c=new Gt(new en(1,1,1),new da({name:"BackgroundCubeMaterial",uniforms:Qr(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PN.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(zE);if(c.material.toneMapped=le.getTransfer(x.colorSpace)!==Pe,h!==x||d!==x.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=x,d=x.version,u=t.toneMapping;c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new Gt(new _u(2,2),new da({name:"BackgroundMaterial",uniforms:Qr(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:vl,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=le.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||d!==x.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=x,d=x.version,u=t.toneMapping;l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)}}function g(m,_){m.getRGB(Td,by(t)),n.buffers.color.setClear(Td.r,Td.g,Td.b,_,a)}function f(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:S,dispose:f}}function BN(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(C,H,G,N,K){let tt=!1,B=d(C,N,G,H);if(a!==B)a=B,c(a.object);if(tt=p(C,N,G,K),tt)v(C,N,G,K);if(K!==null)e.update(K,t.ELEMENT_ARRAY_BUFFER);if(tt||r){if(r=!1,x(C,H,G,N),K!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(K).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function d(C,H,G,N){let K=N.wireframe===!0,tt=i[H.id];if(tt===void 0)tt={},i[H.id]=tt;let B=C.isInstancedMesh===!0?C.id:0,ft=tt[B];if(ft===void 0)ft={},tt[B]=ft;let Y=ft[G.id];if(Y===void 0)Y={},ft[G.id]=Y;let et=Y[K];if(et===void 0)et=u(l()),Y[K]=et;return et}function u(C){let H=[],G=[],N=[];for(let K=0;K<n;K++)H[K]=0,G[K]=0,N[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:G,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,H,G,N){let K=a.attributes,tt=H.attributes,B=0,ft=G.getAttributes();for(let Y in ft)if(ft[Y].location>=0){let ut=K[Y],ht=tt[Y];if(ht===void 0){if(Y==="instanceMatrix"&&C.instanceMatrix)ht=C.instanceMatrix;if(Y==="instanceColor"&&C.instanceColor)ht=C.instanceColor}if(ut===void 0)return!0;if(ut.attribute!==ht)return!0;if(ht&&ut.data!==ht.data)return!0;B++}if(a.attributesNum!==B)return!0;if(a.index!==N)return!0;return!1}function v(C,H,G,N){let K={},tt=H.attributes,B=0,ft=G.getAttributes();for(let Y in ft)if(ft[Y].location>=0){let ut=tt[Y];if(ut===void 0){if(Y==="instanceMatrix"&&C.instanceMatrix)ut=C.instanceMatrix;if(Y==="instanceColor"&&C.instanceColor)ut=C.instanceColor}let ht={};if(ht.attribute=ut,ut&&ut.data)ht.data=ut.data;K[Y]=ht,B++}a.attributes=K,a.attributesNum=B,a.index=N}function S(){let C=a.newAttributes;for(let H=0,G=C.length;H<G;H++)C[H]=0}function g(C){f(C,0)}function f(C,H){let G=a.newAttributes,N=a.enabledAttributes,K=a.attributeDivisors;if(G[C]=1,N[C]===0)t.enableVertexAttribArray(C),N[C]=1;if(K[C]!==H)t.vertexAttribDivisor(C,H),K[C]=H}function m(){let C=a.newAttributes,H=a.enabledAttributes;for(let G=0,N=H.length;G<N;G++)if(H[G]!==C[G])t.disableVertexAttribArray(G),H[G]=0}function _(C,H,G,N,K,tt,B){if(B===!0)t.vertexAttribIPointer(C,H,G,K,tt);else t.vertexAttribPointer(C,H,G,N,K,tt)}function x(C,H,G,N){S();let K=N.attributes,tt=G.getAttributes(),B=H.defaultAttributeValues;for(let ft in tt){let Y=tt[ft];if(Y.location>=0){let et=K[ft];if(et===void 0){if(ft==="instanceMatrix"&&C.instanceMatrix)et=C.instanceMatrix;if(ft==="instanceColor"&&C.instanceColor)et=C.instanceColor}if(et!==void 0){let ut=et.normalized,ht=et.itemSize,W=e.get(et);if(W===void 0)continue;let{buffer:st,type:yt,bytesPerElement:Pt}=W,Nt=yt===t.INT||yt===t.UNSIGNED_INT||et.gpuType===E0;if(et.isInterleavedBufferAttribute){let Et=et.data,he=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Jt=et.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Zt=0;Zt<Y.locationSize;Zt++)f(Y.location+Zt,Et.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=Et.meshPerAttribute*Et.count}else for(let Zt=0;Zt<Y.locationSize;Zt++)g(Y.location+Zt);t.bindBuffer(t.ARRAY_BUFFER,st);for(let Zt=0;Zt<Y.locationSize;Zt++)_(Y.location+Zt,ht/Y.locationSize,yt,ut,he*Pt,(Jt+ht/Y.locationSize*Zt)*Pt,Nt)}else{if(et.isInstancedBufferAttribute){for(let Et=0;Et<Y.locationSize;Et++)f(Y.location+Et,et.meshPerAttribute);if(C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=et.meshPerAttribute*et.count}else for(let Et=0;Et<Y.locationSize;Et++)g(Y.location+Et);t.bindBuffer(t.ARRAY_BUFFER,st);for(let Et=0;Et<Y.locationSize;Et++)_(Y.location+Et,ht/Y.locationSize,yt,ut,ht*Pt,ht/Y.locationSize*Et*Pt,Nt)}}else if(B!==void 0){let ut=B[ft];if(ut!==void 0)switch(ut.length){case 2:t.vertexAttrib2fv(Y.location,ut);break;case 3:t.vertexAttrib3fv(Y.location,ut);break;case 4:t.vertexAttrib4fv(Y.location,ut);break;default:t.vertexAttrib1fv(Y.location,ut)}}}}m()}function T(){R();for(let C in i){let H=i[C];for(let G in H){let N=H[G];for(let K in N){let tt=N[K];for(let B in tt)h(tt[B].object),delete tt[B];delete N[K]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;let H=i[C.id];for(let G in H){let N=H[G];for(let K in N){let tt=N[K];for(let B in tt)h(tt[B].object),delete tt[B];delete N[K]}}delete i[C.id]}function y(C){for(let H in i){let G=i[H];for(let N in G){let K=G[N];if(K[C.id]===void 0)continue;let tt=K[C.id];for(let B in tt)h(tt[B].object),delete tt[B];delete K[C.id]}}}function M(C){for(let H in i){let G=i[H],N=C.isInstancedMesh===!0?C.id:0,K=G[N];if(K===void 0)continue;for(let tt in K){let B=K[tt];for(let ft in B)h(B[ft].object),delete B[ft];delete K[tt]}if(delete G[N],Object.keys(G).length===0)delete i[H]}}function R(){if(O(),r=!0,a===s)return;a=s,c(a.object)}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:O,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function zN(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function HN(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){if(y!==oa&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(y){let M=y===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(y!==ls&&y!==ra&&!M&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}if(y==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,maxSamples:T,samples:A}}function GN(t){let e=this,n=null,i=0,s=!1,a=!1,r=new Ss,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:v,clipIntersection:S,clipShadows:g}=d,f=t.get(d);if(!s||v===null||v.length===0||a&&!g)if(a)h(null);else c();else{let m=a?0:i,_=m*4,x=f.clippingState||null;l.value=x,x=h(v,u,_,p);for(let T=0;T!==_;++T)x[T]=n[T];f.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,p,v){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,v!==!0||g===null){let f=p+S*4,m=u.matrixWorldInverse;if(o.getNormalMatrix(m),g===null||g.length<f)g=new Float32Array(f);for(let _=0,x=p;_!==S;++_,x+=4)r.copy(d[_]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}class Ad extends Yi{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new md(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new en(5,5,5),s=new da({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Wr});s.uniforms.tEquirect.value=e;let a=new Gt(i,s),r=e.minFilter;if(e.minFilter===ja)e.minFilter=qi;return new bu(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}var yE=256,kN=3,VN=20,HE=256,GE=16,WN=3,XN=new z,qN=new Kt;class wl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bu(1,10,null),this._boxMesh=new Gt(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=XN}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,v=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null)t.background=o.getClearColor(qN);let S=new bu(n,i,c);if(S.position.copy(r),S.update(o,t),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=v,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xE(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=_E(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yE,gy(t))}_fromTexture(t,e){if(t.mapping===cu||t.mapping===xl)this._setSize(t.image.length===0?yE:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vE(t,!1,!1),n=Math.log2(t)-kN;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=vE(e,!0,t)}return this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;if(t.mapping===cu||t.mapping===xl){if(this._cubemapMaterial===null)this._cubemapMaterial=xE();e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=_E();e=this._equirectMaterial}e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=YN(),this._integrationMaterial=ZN();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/GE);for(let a=0;a<=n;a++){let r=wl.lodToRoughness(a,n);if(a>n-WN)s.roughness.value=r,this._renderCube(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(HE*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=QN();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function vE(t,e,n){return new Ad(t,{minFilter:ja,generateMipmaps:e,type:Es,colorSpace:oy,depthBuffer:n})}function wu(t,e,n){return new da({name:t,uniforms:e,vertexShader:te.cube_vert,fragmentShader:n,side:Jn,blending:Wr,depthTest:!1,depthWrite:!1})}function YN(){return wu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${HE}u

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
	`)}function ZN(){return wu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:GE}},`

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
	`)}function QN(){return wu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VN}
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
	`)}function _E(){return wu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xE(){return wu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function KN(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return r(u);return a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===Kf||p===Jf)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new Ad(v.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===Kf||p===Jf,S=p===cu||p===xl;if(v||S){let g=n.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f){if(i===null)i=new wl(t);return g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let m=u.image;if(v&&m&&m.height>0||S&&m&&l(m)){if(i===null)i=new wl(t);return g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture}else return null}}}return u}function o(u,p){if(p===Kf)u.mapping=cu;else if(p===Jf)u.mapping=xl;return u}function l(u){let p=0,v=6;for(let S=0;S<v;S++)if(u[S]!==void 0)p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=e.get(p);if(v!==void 0)e.delete(p),v.dispose()}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=n.get(p);if(v!==void 0)n.delete(p),v.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function JN(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)eu("WebGLRenderer: "+i+" extension not supported.");return s}}}function jN(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((v)=>delete s[v]);function o(v){l(v.target)}function l(v){if(v.index!==null)e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let S=a.get(v);if(S)e.remove(S),a.delete(v);if(i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0)delete v._maxInstanceCount;n.memory.geometries--}function c(v,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++,S}function h(v){let S=v.attributes;for(let g in S)e.update(S[g],t.ARRAY_BUFFER)}function d(v){let S=v.index,g=v.attributes.position,f=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,x=new(g.count>=65535?ud:cd)(Math.ceil(m/3)*6,1),T=x.array;if(S!==null){let y=S.array;f=S.version;for(let M=0,R=0;M<m;M+=3){let O=y[M+0],C=y[M+1],H=y[M+2];T[R++]=O,T[R++]=C,T[R++]=C,T[R++]=H,T[R++]=H,T[R++]=O}}else{f=g.version;for(let y=0,M=0;y<m;y+=3){let R=y+0,O=y+1,C=y+2;T[M++]=R,T[M++]=O,T[M++]=O,T[M++]=C,T[M++]=C,T[M++]=R}}x.version=f;let A=a.get(v);if(A)e.remove(A);a.set(v,x)}function u(v){let S=a.get(v);if(S){let g=v.index;if(g!==null){if(S.version<g.version)d(v)}}else d(v);return a.get(v)}function p(){for(let v in s){let S=s[v].deref();if(S!==void 0)l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function $N(t,e,n){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){t.drawElements(i,u,a,d*r),n.update(u,i,1)}function c(d,u,p){if(p===0)return;t.drawElementsInstanced(i,u,a,d*r,p),n.update(u,i,p)}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,p);let S=0;for(let g=0;g<p;g++)S+=u[g];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tD(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:qt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function eD(t,e,n){let i=new WeakMap,s=new Ze;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;if(p===!0)_=1;if(v===!0)_=2;if(S===!0)_=3;let x=o.attributes.position.count*_,T=1;if(x>e.maxTextureSize)T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize;let A=new Float32Array(x*T*4*d),y=new od(A,x,T,d);y.type=ra,y.needsUpdate=!0;let M=_*4;for(let O=0;O<d;O++){let C=g[O],H=f[O],G=m[O],N=x*T*4*O;for(let K=0;K<C.count;K++){let tt=K*M;if(p===!0)s.fromBufferAttribute(C,K),A[N+tt+0]=s.x,A[N+tt+1]=s.y,A[N+tt+2]=s.z,A[N+tt+3]=0;if(v===!0)s.fromBufferAttribute(H,K),A[N+tt+4]=s.x,A[N+tt+5]=s.y,A[N+tt+6]=s.z,A[N+tt+7]=0;if(S===!0)s.fromBufferAttribute(G,K),A[N+tt+8]=s.x,A[N+tt+9]=s.y,A[N+tt+10]=s.z,A[N+tt+11]=G.itemSize===4?s.w:1}}u={count:d,texture:y,size:new se(x,T)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:a}}function nD(t,e,n,i,s){let a=new WeakMap;function r(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h)e.update(u),a.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(a.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);a.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(a.get(p)!==h)p.update(),a.set(p,h)}return u}function o(){a=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:o}}var iD={[v0]:"LINEAR_TONE_MAPPING",[_0]:"REINHARD_TONE_MAPPING",[x0]:"CINEON_TONE_MAPPING",[lu]:"ACES_FILMIC_TONE_MAPPING",[b0]:"AGX_TONE_MAPPING",[M0]:"NEUTRAL_TONE_MAPPING",[S0]:"CUSTOM_TONE_MAPPING"};function sD(t,e,n,i,s,a){let r=new Yi(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Un;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let d=new My({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Gt(h,d),p=new Md(-1,1,1,-1,0,1),v=null,S=null,g=!1,f,m=null,_=[],x=!1;this.setSize=function(T,A){if(r.setSize(T,A),o!==null)o.setSize(T,A);if(l!==null)l.setSize(T,A);for(let y=0;y<_.length;y++){let M=_[y];if(M.setSize)M.setSize(T,A)}},this.setEffects=function(T){_=T,x=_.length>0&&_[0].isRenderPass===!0;let{width:A,height:y}=r;if(_.length>0&&o===null)o=new Yi(A,y,{type:Es,depthBuffer:!1,stencilBuffer:!1}),l=new Yi(A,y,{type:Es,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&_.some((R)=>R.needsDepthTexture===!0);if(M!==(r.depthTexture!==null)){if(M===!0&&c===null){if(c=new er(A,y),a===!0)c.format=tr,c.type=Xr}r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M}for(let R=0;R<_.length;R++){let O=_[R];if(O.setSize)O.setSize(A,y);if(M&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(c)}},this.begin=function(T,A){if(g)return!1;if(T.toneMapping===Ms&&_.length===0)return!1;if(m=A,A!==null){let{width:y,height:M}=A;if(r.width!==y||r.height!==M)this.setSize(y,M)}if(x===!1)T.setRenderTarget(r);return f=T.toneMapping,T.toneMapping=Ms,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=f,g=!0;let y=r,M=o;for(let R=0;R<_.length;R++){let O=_[R];if(O.enabled===!1)continue;if(O.render(T,M,y,A),O.needsSwap!==!1)y=M,M=M===o?l:o}if(v!==T.outputColorSpace||S!==T.toneMapping){if(v=T.outputColorSpace,S=T.toneMapping,d.defines={},le.getTransfer(v)===Pe)d.defines.SRGB_TRANSFER="";let R=iD[S];if(R)d.defines[R]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(m),T.render(u,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();h.dispose(),d.dispose()}}var kE=new Vn,VE=new er(1,1),WE=new yd(1),XE=new od,qE=new xy,YE=new md,SE=[],bE=[],ME=new Float32Array(16),EE=new Float32Array(9),TE=new Float32Array(4);function Al(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=SE[s];if(a===void 0)a=new Float32Array(s),SE[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function En(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Rd(t,e){let n=bE[e];if(n===void 0)n=new Int32Array(e),bE[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function aD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function rD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(En(n,e))return;t.uniform2fv(this.addr,e),Tn(n,e)}}function oD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(En(n,e))return;t.uniform3fv(this.addr,e),Tn(n,e)}}function lD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(En(n,e))return;t.uniform4fv(this.addr,e),Tn(n,e)}}function cD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(En(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Tn(n,e)}else{if(En(n,i))return;TE.set(i),t.uniformMatrix2fv(this.addr,!1,TE),Tn(n,i)}}function uD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(En(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Tn(n,e)}else{if(En(n,i))return;EE.set(i),t.uniformMatrix3fv(this.addr,!1,EE),Tn(n,i)}}function hD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(En(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Tn(n,e)}else{if(En(n,i))return;ME.set(i),t.uniformMatrix4fv(this.addr,!1,ME),Tn(n,i)}}function fD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function dD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(En(n,e))return;t.uniform2iv(this.addr,e),Tn(n,e)}}function pD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(En(n,e))return;t.uniform3iv(this.addr,e),Tn(n,e)}}function mD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(En(n,e))return;t.uniform4iv(this.addr,e),Tn(n,e)}}function gD(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function yD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(En(n,e))return;t.uniform2uiv(this.addr,e),Tn(n,e)}}function vD(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(En(n,e))return;t.uniform3uiv(this.addr,e),Tn(n,e)}}function _D(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(En(n,e))return;t.uniform4uiv(this.addr,e),Tn(n,e)}}function Cd(t){if(t.version===0)t.compareFunction=hy,t.needsUpdate=!0;return t}function xD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=Cd(VE);else a=kE;n.setTexture2D(e||a,s)}function SD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||qE,s)}function bD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=Cd(WE);else a=YE;n.setTextureCube(e||a,s)}function MD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||XE,s)}function ED(t){switch(t){case 5126:return aD;case 35664:return rD;case 35665:return oD;case 35666:return lD;case 35674:return cD;case 35675:return uD;case 35676:return hD;case 5124:case 35670:return fD;case 35667:case 35671:return dD;case 35668:case 35672:return pD;case 35669:case 35673:return mD;case 5125:return gD;case 36294:return yD;case 36295:return vD;case 36296:return _D;case 35678:case 36198:case 36298:case 36306:case 35682:return xD;case 35679:case 36299:case 36307:return SD;case 35680:case 36300:case 36308:case 36293:return bD;case 36289:case 36303:case 36311:case 36292:return MD}}function TD(t,e){t.uniform1fv(this.addr,e)}function wD(t,e){let n=Al(e,this.size,2);t.uniform2fv(this.addr,n)}function AD(t,e){let n=Al(e,this.size,3);t.uniform3fv(this.addr,n)}function RD(t,e){let n=Al(e,this.size,4);t.uniform4fv(this.addr,n)}function CD(t,e){let n=Al(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ND(t,e){let n=Al(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function DD(t,e){let n=Al(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function LD(t,e){t.uniform1iv(this.addr,e)}function UD(t,e){t.uniform2iv(this.addr,e)}function OD(t,e){t.uniform3iv(this.addr,e)}function ID(t,e){t.uniform4iv(this.addr,e)}function PD(t,e){t.uniform1uiv(this.addr,e)}function FD(t,e){t.uniform2uiv(this.addr,e)}function BD(t,e){t.uniform3uiv(this.addr,e)}function zD(t,e){t.uniform4uiv(this.addr,e)}function HD(t,e,n){let i=this.cache,s=e.length,a=Rd(n,s);if(!En(i,a))t.uniform1iv(this.addr,a),Tn(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Cd(VE);else r=kE;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function GD(t,e,n){let i=this.cache,s=e.length,a=Rd(n,s);if(!En(i,a))t.uniform1iv(this.addr,a),Tn(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||qE,a[r])}function kD(t,e,n){let i=this.cache,s=e.length,a=Rd(n,s);if(!En(i,a))t.uniform1iv(this.addr,a),Tn(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Cd(WE);else r=YE;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function VD(t,e,n){let i=this.cache,s=e.length,a=Rd(n,s);if(!En(i,a))t.uniform1iv(this.addr,a),Tn(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||XE,a[r])}function WD(t){switch(t){case 5126:return TD;case 35664:return wD;case 35665:return AD;case 35666:return RD;case 35674:return CD;case 35675:return ND;case 35676:return DD;case 5124:case 35670:return LD;case 35667:case 35671:return UD;case 35668:case 35672:return OD;case 35669:case 35673:return ID;case 5125:return PD;case 36294:return FD;case 36295:return BD;case 36296:return zD;case 35678:case 36198:case 36298:case 36306:case 35682:return HD;case 35679:case 36299:case 36307:return GD;case 35680:case 36300:case 36308:case 36293:return kD;case 36289:case 36303:case 36311:case 36292:return VD}}class ZE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ED(e.type)}}class QE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=WD(e.type)}}class KE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var Hy=/(\w+)(\])?(\[|\.)?/g;function wE(t,e){t.seq.push(e),t.map[e.id]=e}function XD(t,e,n){let i=t.name,s=i.length;Hy.lastIndex=0;while(!0){let a=Hy.exec(i),r=Hy.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l)o=o|0;if(c===void 0||c==="["&&r+2===s){wE(n,c===void 0?new ZE(o,t,e):new QE(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new KE(o),wE(n,d);n=d}}}class Tu{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);XD(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function AE(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var qD=37297,YD=0;function ZD(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var RE=new Yt;function QD(t){le._getMatrix(RE,le.workingColorSpace,t);let e=`mat3( ${RE.elements.map((n)=>n.toFixed(4))} )`;switch(le.getTransfer(t)){case ly:return[e,"LinearTransferOETF"];case Pe:return[e,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function CE(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+ZD(t.getShaderSource(e),o)}else return a}function KD(t,e){let n=QD(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var JD={[v0]:"Linear",[_0]:"Reinhard",[x0]:"Cineon",[lu]:"ACESFilmic",[b0]:"AgX",[M0]:"Neutral",[S0]:"Custom"};function jD(t,e){let n=JD[e];if(n===void 0)return zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var wd=new z;function $D(){le.getLuminanceCoefficients(wd);let t=wd.x.toFixed(4),e=wd.y.toFixed(4),n=wd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function tL(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eu).join(`
`)}function eL(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function nL(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function Eu(t){return t!==""}function NE(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function DE(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iL=/^[ \t]*#include +<([\w\d./]+)>/gm;function ky(t){return t.replace(iL,sL)}function sL(t,e){let n=te[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ky(n)}var aL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function LE(t){return t.replace(aL,rL)}function rL(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function UE(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var oL={[au]:"SHADOWMAP_TYPE_PCF",[yl]:"SHADOWMAP_TYPE_VSM"};function lL(t){return oL[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cL={[xl]:"ENVMAP_MODE_REFRACTION"};function uL(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return cL[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hL={[F1]:"ENVMAP_BLENDING_MULTIPLY",[B1]:"ENVMAP_BLENDING_MIX",[z1]:"ENVMAP_BLENDING_ADD"};function fL(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return hL[t.combine]||"ENVMAP_BLENDING_NONE"}function dL(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=lL(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uL(n),d=fL(n),u=tL(n),p=eL(a),v=s.createProgram(),S,g,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Eu).join(`
`),S.length>0)S+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Eu).join(`
`),g.length>0)g+=`
`}else S=[UE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Eu).join(`
`),g=[UE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ms?"#define TONE_MAPPING":"",n.toneMapping!==Ms?te.tonemapping_pars_fragment:"",n.toneMapping!==Ms?jD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,KD("linearToOutputTexel",n.outputColorSpace),$D(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Eu).join(`
`);if(r=ky(r),r=NE(r,n),r=DE(r,n),o=ky(o),o=NE(o,n),o=DE(o,n),r=LE(r),o=LE(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===fy?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===fy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let m=f+S+r,_=f+g+o,x=AE(s,s.VERTEX_SHADER,m),T=AE(s,s.FRAGMENT_SHADER,_);if(s.attachShader(v,x),s.attachShader(v,T),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function A(O){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(x)||"",G=s.getShaderInfoLog(T)||"",N=C.trim(),K=H.trim(),tt=G.trim(),B=!0,ft=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,v,x,T);else{let Y=CE(s,x,"vertex"),et=CE(s,T,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+N+`
`+Y+`
`+et)}else if(N!=="")zt("WebGLProgram: Program Info Log:",N);else if(K===""||tt==="")ft=!1;if(ft)O.diagnostics={runnable:B,programLog:N,vertexShader:{log:K,prefix:S},fragmentShader:{log:tt,prefix:g}}}s.deleteShader(x),s.deleteShader(T),y=new Tu(s,v),M=nL(s,v)}let y;this.getUniforms=function(){if(y===void 0)A(this);return y};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(v,qD);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=YD++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=T,this}var pL=0;class JE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new jE(t),e.set(t,n);return n}}class jE{constructor(t){this.id=pL++,this.code=t,this.usedTimes=0}}function mL(t){return t===qr||t===sd||t===ad}function gL(t,e,n,i,s,a){let r=new ld,o=new JE,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){if(l.add(y),y===0)return"uv";return`uv${y}`}function v(y,M,R,O,C,H){let G=O.fog,N=C.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,tt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||K,tt),ft=u[y.type],Y=i.precision;if(y.precision!==null){if(Y=i.getMaxPrecision(y.precision),Y!==y.precision)zt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead.")}let et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=et!==void 0?et.length:0,ht=0;if(N.morphAttributes.position!==void 0)ht=1;if(N.morphAttributes.normal!==void 0)ht=2;if(N.morphAttributes.color!==void 0)ht=3;let W,st,yt,Pt;if(ft){let bt=Rs[ft];W=bt.vertexShader,st=bt.fragmentShader}else{W=y.vertexShader,st=y.fragmentShader;let bt=o.getVertexShaderStage(y),ve=o.getFragmentShaderStage(y);o.update(y,bt,ve),yt=bt.id,Pt=ve.id}let Nt=t.getRenderTarget(),Et=t.state.buffers.depth.getReversed(),he=C.isInstancedMesh===!0,Jt=C.isBatchedMesh===!0,Zt=!!y.map,Ne=!!y.matcap,Ft=!!B,Ve=Ft&&B.isPMREMTexture===!0,Ye=!!y.aoMap,On=!!y.lightMap,wn=!!y.bumpMap&&y.wireframe===!1,We=!!y.normalMap,_n=!!y.displacementMap,In=!!y.emissiveMap,An=!!y.metalnessMap,Xn=!!y.roughnessMap,U=y.anisotropy>0,ri=y.clearcoat>0,pe=y.diffuseRoughness>0,Qe=y.dispersion>0,_t=y.retroreflectivity>0,be=y.iridescence>0,Bt=y.sheen>0,kt=y.transmission>0,ln=U&&!!y.anisotropyMap,w=ri&&!!y.clearcoatMap,b=ri&&!!y.clearcoatNormalMap,P=ri&&!!y.clearcoatRoughnessMap,at=pe&&!!y.diffuseRoughnessMap,it=be&&!!y.iridescenceMap,ot=be&&!!y.iridescenceThicknessMap,gt=Bt&&!!y.sheenColorMap,X=Bt&&!!y.sheenRoughnessMap,Q=!!y.specularMap,pt=!!y.specularColorMap,D=!!y.specularIntensityMap,J=kt&&!!y.transmissionMap,q=kt&&!!y.thicknessMap,j=!!y.gradientMap,rt=!!y.alphaMap,ct=y.alphaTest>0,Dt=!!y.alphaHash,Lt=!!y.extensions,St=Ms;if(y.toneMapped){if(Nt===null||Nt.isXRRenderTarget===!0)St=t.toneMapping}let It=Ve?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Wt={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:W,fragmentShader:st,defines:y.defines,customVertexShaderID:yt,customFragmentShaderID:Pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:Jt,batchingColor:Jt&&C._colorsTexture!==null,instancing:he,instancingColor:he&&C.instanceColor!==null,instancingMorph:he&&C.morphTexture!==null,outputColorSpace:Nt===null?t.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:Ne,envMap:Ft,envMapMode:Ft&&B.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?It.length-1:null,envMapSize:Ve?It[0].width:null,aoMap:Ye,lightMap:On,bumpMap:wn,normalMap:We,displacementMap:_n,emissiveMap:In,normalMapObjectSpace:We&&y.normalMapType===K1,normalMapTangentSpace:We&&y.normalMapType===ry,packedNormalMap:We&&y.normalMapType===ry&&mL(y.normalMap.format),metalnessMap:An,roughnessMap:Xn,anisotropy:U,anisotropyMap:ln,clearcoat:ri,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:P,diffuseRoughness:pe,diffuseRoughnessMap:at,dispersion:Qe,retroreflection:_t,iridescence:be,iridescenceMap:it,iridescenceThicknessMap:ot,sheen:Bt,sheenColorMap:gt,sheenRoughnessMap:X,specularMap:Q,specularColorMap:pt,specularIntensityMap:D,transmission:kt,transmissionMap:J,thicknessMap:q,gradientMap:j,opaque:y.transparent===!1&&y.blending===ru&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:ct,alphaHash:Dt,combine:y.combine,mapUv:Zt&&p(y.map.channel),aoMapUv:Ye&&p(y.aoMap.channel),lightMapUv:On&&p(y.lightMap.channel),bumpMapUv:wn&&p(y.bumpMap.channel),normalMapUv:We&&p(y.normalMap.channel),displacementMapUv:_n&&p(y.displacementMap.channel),emissiveMapUv:In&&p(y.emissiveMap.channel),metalnessMapUv:An&&p(y.metalnessMap.channel),roughnessMapUv:Xn&&p(y.roughnessMap.channel),anisotropyMapUv:ln&&p(y.anisotropyMap.channel),clearcoatMapUv:w&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(y.sheenRoughnessMap.channel),specularMapUv:Q&&p(y.specularMap.channel),specularColorMapUv:pt&&p(y.specularColorMap.channel),specularIntensityMapUv:D&&p(y.specularIntensityMap.channel),transmissionMapUv:J&&p(y.transmissionMap.channel),thicknessMapUv:q&&p(y.thicknessMap.channel),alphaMapUv:rt&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(We||U),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Zt||rt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&We===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ht,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:H.filter((bt)=>bt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:St,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:In&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xi,flipSided:y.side===Jn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Lt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&y.extensions.multiDraw===!0||Jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function S(y){let M=[];if(y.shaderID)M.push(y.shaderID);else M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID);if(y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);if(y.isRawShaderMaterial===!1)g(M,y),f(M,y),M.push(t.outputColorSpace);return M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function f(y,M){if(r.disableAll(),M.instancing)r.enable(0);if(M.instancingColor)r.enable(1);if(M.instancingMorph)r.enable(2);if(M.matcap)r.enable(3);if(M.envMap)r.enable(4);if(M.normalMapObjectSpace)r.enable(5);if(M.normalMapTangentSpace)r.enable(6);if(M.clearcoat)r.enable(7);if(M.iridescence)r.enable(8);if(M.alphaTest)r.enable(9);if(M.vertexColors)r.enable(10);if(M.vertexAlphas)r.enable(11);if(M.vertexUv1s)r.enable(12);if(M.vertexUv2s)r.enable(13);if(M.vertexUv3s)r.enable(14);if(M.vertexTangents)r.enable(15);if(M.anisotropy)r.enable(16);if(M.alphaHash)r.enable(17);if(M.batching)r.enable(18);if(M.dispersion)r.enable(19);if(M.retroreflection)r.enable(24);if(M.diffuseRoughness)r.enable(25);if(M.batchingColor)r.enable(20);if(M.gradientMap)r.enable(21);if(M.packedNormalMap)r.enable(22);if(M.vertexNormals)r.enable(23);if(y.push(r.mask),r.disableAll(),M.fog)r.enable(0);if(M.useFog)r.enable(1);if(M.flatShading)r.enable(2);if(M.logarithmicDepthBuffer)r.enable(3);if(M.reversedDepthBuffer)r.enable(4);if(M.skinning)r.enable(5);if(M.morphTargets)r.enable(6);if(M.morphNormals)r.enable(7);if(M.morphColors)r.enable(8);if(M.premultipliedAlpha)r.enable(9);if(M.shadowMapEnabled)r.enable(10);if(M.doubleSided)r.enable(11);if(M.flipSided)r.enable(12);if(M.useDepthPacking)r.enable(13);if(M.dithering)r.enable(14);if(M.transmission)r.enable(15);if(M.sheen)r.enable(16);if(M.opaque)r.enable(17);if(M.pointsUvs)r.enable(18);if(M.decodeVideoTexture)r.enable(19);if(M.decodeVideoTextureEmissive)r.enable(20);if(M.alphaToCoverage)r.enable(21);if(M.numLightProbeGrids>0)r.enable(22);if(M.hasPositionAttribute)r.enable(23);y.push(r.mask)}function m(y){let M=u[y.type],R;if(M){let O=Rs[M];R=uE.clone(O.uniforms)}else R=y.uniforms;return R}function _(y,M){let R=h.get(M);if(R!==void 0)++R.usedTimes;else R=new dL(t,M,y,s),c.push(R),h.set(M,R);return R}function x(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:m,acquireProgram:_,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:A}}function yL(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function vL(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function OE(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function IE(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function o(u,p,v,S,g,f){let m=t[e];if(m===void 0)m={id:u.id,object:u,geometry:p,material:v,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:f},t[e]=m;else m.id=u.id,m.object=u,m.geometry=p,m.material=v,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=g,m.group=f;return e++,m}function l(u,p,v,S,g,f,m){if(m.reversedDepth===!0)g=-g;let _=o(u,p,v,S,g,f);if(v.transmission>0)i.push(_);else if(v.transparent===!0)s.push(_);else n.push(_)}function c(u,p,v,S,g,f){let m=o(u,p,v,S,g,f);if(v.transmission>0)i.unshift(m);else if(v.transparent===!0)s.unshift(m);else n.unshift(m)}function h(u,p){if(n.length>1)n.sort(u||vL);if(i.length>1)i.sort(p||OE);if(s.length>1)s.sort(p||OE)}function d(){for(let u=e,p=t.length;u<p;u++){let v=t[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function _L(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new IE,t.set(i,[r]);else if(s>=a.length)r=new IE,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function xL(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Kt};break;case"SpotLight":n={position:new z,direction:new z,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function SL(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var bL=0;function ML(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function EL(t){let e=new xL,n=SL(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,a=new Ce,r=new Ce;function o(c){let h=0,d=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,v=0,S=0,g=0,f=0,m=0,_=0,x=0,T=0,A=0,y=0,M=0,R=0,O=0;c.sort(ML);for(let H=0,G=c.length;H<G;H++){let N=c[H],{color:K,intensity:tt,distance:B}=N,ft=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===qr)ft=N.shadow.map.texture;else ft=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)h+=K.r*tt,d+=K.g*tt,u+=K.b*tt;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(N.sh.coefficients[Y],tt);O++}else if(N.isSunLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let et=N.shadow,ut=n.get(N);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[v]=ut,i.sunShadowMap[v]=ft;let ht=et.getViewportCount();for(let W=0;W<ht;W++)i.sunShadowMatrix[S+W]=et.getMatrix(W),i.sunShadowCascade[S+W]=et._cascadeData[W];S+=ht,v++}i.sun[p]=Y,p++}else if(N.isDirectionalLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let et=N.shadow,ut=n.get(N);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize=et.mapSize,i.directionalShadow[g]=ut,i.directionalShadowMap[g]=ft,i.directionalShadowMatrix[g]=N.shadow.matrix,T++}i.directional[g]=Y,g++}else if(N.isSpotLight){let Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(K).multiplyScalar(tt),Y.distance=B,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,i.spot[m]=Y;let et=N.shadow;if(N.map){if(i.spotLightMap[M]=N.map,M++,et.updateMatrices(N),N.castShadow)R++}if(i.spotLightMatrix[m]=et.matrix,N.castShadow){let ut=n.get(N);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize=et.mapSize,i.spotShadow[m]=ut,i.spotShadowMap[m]=ft,y++}m++}else if(N.isRectAreaLight){let Y=e.get(N);Y.color.copy(K).multiplyScalar(tt),Y.halfWidth.set(N.width*0.5,0,0),Y.halfHeight.set(0,N.height*0.5,0),i.rectArea[_]=Y,_++}else if(N.isPointLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let et=N.shadow,ut=n.get(N);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize=et.mapSize,ut.shadowCameraNear=et.camera.near,ut.shadowCameraFar=et.camera.far,i.pointShadow[f]=ut,i.pointShadowMap[f]=ft,i.pointShadowMatrix[f]=N.shadow.matrix,A++}i.point[f]=Y,f++}else if(N.isHemisphereLight){let Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(tt),Y.groundColor.copy(N.groundColor).multiplyScalar(tt),i.hemi[x]=Y,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2;else i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;if(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==f||C.spotLength!==m||C.rectAreaLength!==_||C.hemiLength!==x||C.numSunShadows!==v||C.numDirectionalShadows!==T||C.numPointShadows!==A||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==O)i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=f,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=O,C.sunLength=p,C.directionalLength=g,C.pointLength=f,C.spotLength=m,C.rectAreaLength=_,C.hemiLength=x,C.numSunShadows=v,C.numDirectionalShadows=T,C.numPointShadows=A,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=O,i.version=bL++}function l(c,h){let d=0,u=0,p=0,v=0,S=0,g=0,f=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(f),d++}else if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(x.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),v++}else if(x.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),r.identity(),a.copy(x.matrixWorld),a.premultiply(f),r.extractRotation(a),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function PE(t){let e=new EL(t),n=[],i=[],s=[];function a(d){h.camera=d,n.length=0,i.length=0,s.length=0}function r(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function TL(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new PE(t),e.set(s,[o]);else if(a>=r.length)o=new PE(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var wL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AL=`uniform sampler2D shadow_pass;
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
}`,RL=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],CL=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],FE=new Ce,Mu=new z,Gy=new z;function NL(t,e,n){let i=new Vr,s=new se,a=new se,r=new Ze,o=new Ey,l=new Ty,c={},h=n.maxTextureSize,d={[vl]:Jn,[Jn]:vl,[Xi]:Xi},u=new da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:wL,fragmentShader:AL}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Un;v.setAttribute("position",new pi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Gt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let f=this.type;this.render=function(A,y,M){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===c1)zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=au;let R=t.getRenderTarget(),O=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),H=t.state;if(H.setBlending(Wr),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let G=f!==this.type;if(G)y.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((K)=>K.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,K=A.length;N<K;N++){let tt=A[N],B=tt.shadow;if(B===void 0){zt("WebGLShadowMap:",tt,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ft=B.getFrameExtents();if(s.multiply(ft),a.copy(B.mapSize),s.x>h||s.y>h){if(s.x>h)a.x=Math.floor(h/ft.x),s.x=a.x*ft.x,B.mapSize.x=a.x;if(s.y>h)a.y=Math.floor(h/ft.y),s.y=a.y*ft.y,B.mapSize.y=a.y}let Y=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||G===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===yl){if(tt.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Yi(s.x,s.y,{format:qr,type:Es,minFilter:qi,magFilter:qi,generateMipmaps:!1}),B.map.texture.name=tt.name+".shadowMap",B.map.depthTexture=new er(s.x,s.y,ra),B.map.depthTexture.name=tt.name+".shadowMapDepth",B.map.depthTexture.format=Sl,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ja,B.map.depthTexture.magFilter=Ja}else{if(tt.isPointLight)B.map=new Ad(s.x),B.map.depthTexture=new yd(s.x,$a);else B.map=new Yi(s.x,s.y),B.map.depthTexture=new er(s.x,s.y,$a);if(B.map.depthTexture.name=tt.name+".shadowMap",B.map.depthTexture.format=Sl,this.type===au)B.map.depthTexture.compareFunction=Y?uy:cy,B.map.depthTexture.minFilter=qi,B.map.depthTexture.magFilter=qi;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ja,B.map.depthTexture.magFilter=Ja}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let et=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(tt.isPointLight!==!0)B.updateMatrices(tt,M);let ut=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ht=0;ht<et;ht++){let W=B.getCamera(ht);if(tt.isPointLight){let{camera:st,matrix:yt}=B,Pt=tt.distance||st.far;if(Pt!==st.far)st.far=Pt,st.updateProjectionMatrix();Mu.setFromMatrixPosition(tt.matrixWorld),st.position.copy(Mu),Gy.copy(st.position),Gy.add(RL[ht]),st.up.copy(CL[ht]),st.lookAt(Gy),st.updateMatrixWorld(),yt.makeTranslation(-Mu.x,-Mu.y,-Mu.z),FE.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),B._frustum.setFromProjectionMatrix(FE,st.coordinateSystem,st.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,ht),t.clear();else{if(ht===0)t.setRenderTarget(B.map),t.clear();let st=B.getViewport(ht);r.set(a.x*st.x,a.y*st.y,a.x*st.z,a.y*st.w),H.viewport(r)}i=B.getFrustum(ht),x(y,M,W,tt,ut,this.type)}if(B.isPointLightShadow!==!0&&this.type===yl)m(B,M);B.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(R,O,C)};function m(A,y){let M=e.update(S);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Yi(s.x,s.y,{format:qr,type:Es});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(y,null,M,u,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(y,null,M,p,S,null)}function _(A,y,M,R){let O=null,C=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)O=C;else if(O=M.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let H=O.uuid,G=y.uuid,N=c[H];if(N===void 0)N={},c[H]=N;let K=N[G];if(K===void 0)K=O.clone(),N[G]=K,y.addEventListener("dispose",T);O=K}if(O.visible=y.visible,O.wireframe=y.wireframe,R===yl)O.side=y.shadowSide!==null?y.shadowSide:y.side;else O.side=y.shadowSide!==null?y.shadowSide:d[y.side];if(O.alphaMap=y.alphaMap,O.alphaTest=y.alphaToCoverage===!0?0.5:y.alphaTest,O.map=y.map,O.clipShadows=y.clipShadows,O.clippingPlanes=y.clippingPlanes,O.clipIntersection=y.clipIntersection,O.displacementMap=y.displacementMap,O.displacementScale=y.displacementScale,O.displacementBias=y.displacementBias,O.wireframeLinewidth=y.wireframeLinewidth,O.linewidth=y.linewidth,M.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let H=t.properties.get(O);H.light=M}return O}function x(A,y,M,R,O,C){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&C===yl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let N=e.update(A),K=A.material;if(Array.isArray(K)){let tt=N.groups;for(let B=0,ft=tt.length;B<ft;B++){let Y=tt[B],et=K[Y.materialIndex];if(et&&et.visible){let ut=_(A,et,R,C);A.onBeforeShadow(t,A,y,M,N,ut,Y),t.renderBufferDirect(M,null,N,ut,A,Y),A.onAfterShadow(t,A,y,M,N,ut,Y)}}}else if(K.visible){let tt=_(A,K,R,C);A.onBeforeShadow(t,A,y,M,N,tt,null),t.renderBufferDirect(M,null,N,tt,A,null),A.onAfterShadow(t,A,y,M,N,tt,null)}}}let G=A.children;for(let N=0,K=G.length;N<K;N++)x(G[N],y,M,R,O,C)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],O=A.target.uuid;if(O in R)R[O].dispose(),delete R[O]}}}function DL(t,e){function n(){let D=!1,J=new Ze,q=null,j=new Ze(0,0,0,0);return{setMask:function(rt){if(q!==rt&&!D)t.colorMask(rt,rt,rt,rt),q=rt},setLocked:function(rt){D=rt},setClear:function(rt,ct,Dt,Lt,St){if(St===!0)rt*=Lt,ct*=Lt,Dt*=Lt;if(J.set(rt,ct,Dt,Lt),j.equals(J)===!1)t.clearColor(rt,ct,Dt,Lt),j.copy(J)},reset:function(){D=!1,q=null,j.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,q=null,j=null,rt=null;return{setReversed:function(ct){if(J!==ct){let Dt=e.get("EXT_clip_control");if(ct)Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT);else Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);J=ct;let Lt=rt;rt=null,this.setClear(Lt)}},getReversed:function(){return J},setTest:function(ct){if(ct)Et(t.DEPTH_TEST);else he(t.DEPTH_TEST)},setMask:function(ct){if(q!==ct&&!D)t.depthMask(ct),q=ct},setFunc:function(ct){if(J)ct=rE[ct];if(j!==ct){switch(ct){case N1:t.depthFunc(t.NEVER);break;case D1:t.depthFunc(t.ALWAYS);break;case L1:t.depthFunc(t.LESS);break;case y0:t.depthFunc(t.LEQUAL);break;case U1:t.depthFunc(t.EQUAL);break;case O1:t.depthFunc(t.GEQUAL);break;case I1:t.depthFunc(t.GREATER);break;case P1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}j=ct}},setLocked:function(ct){D=ct},setClear:function(ct){if(rt!==ct){if(rt=ct,J)ct=1-ct;t.clearDepth(ct)}},reset:function(){D=!1,q=null,j=null,rt=null,J=!1}}}function s(){let D=!1,J=null,q=null,j=null,rt=null,ct=null,Dt=null,Lt=null,St=null;return{setTest:function(It){if(!D)if(It)Et(t.STENCIL_TEST);else he(t.STENCIL_TEST)},setMask:function(It){if(J!==It&&!D)t.stencilMask(It),J=It},setFunc:function(It,Wt,bt){if(q!==It||j!==Wt||rt!==bt)t.stencilFunc(It,Wt,bt),q=It,j=Wt,rt=bt},setOp:function(It,Wt,bt){if(ct!==It||Dt!==Wt||Lt!==bt)t.stencilOp(It,Wt,bt),ct=It,Dt=Wt,Lt=bt},setLocked:function(It){D=It},setClear:function(It){if(St!==It)t.clearStencil(It),St=It},reset:function(){D=!1,J=null,q=null,j=null,rt=null,ct=null,Dt=null,Lt=null,St=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,v=[],S=null,g=!1,f=null,m=null,_=null,x=null,T=null,A=null,y=null,M=new Kt(0,0,0),R=0,O=!1,C=null,H=null,G=null,N=null,K=null,tt=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ft=0,Y=t.getParameter(t.VERSION);if(Y.indexOf("WebGL")!==-1)ft=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=ft>=1;else if(Y.indexOf("OpenGL ES")!==-1)ft=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=ft>=2;let et=null,ut={},ht=t.getParameter(t.SCISSOR_BOX),W=t.getParameter(t.VIEWPORT),st=new Ze().fromArray(ht),yt=new Ze().fromArray(W);function Pt(D,J,q,j){let rt=new Uint8Array(4),ct=t.createTexture();t.bindTexture(D,ct),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Dt=0;Dt<q;Dt++)if(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,j,0,t.RGBA,t.UNSIGNED_BYTE,rt);else t.texImage2D(J+Dt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,rt);return ct}let Nt={};Nt[t.TEXTURE_2D]=Pt(t.TEXTURE_2D,t.TEXTURE_2D,1),Nt[t.TEXTURE_CUBE_MAP]=Pt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[t.TEXTURE_2D_ARRAY]=Pt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Nt[t.TEXTURE_3D]=Pt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Et(t.DEPTH_TEST),r.setFunc(y0),wn(!1),We(p0),Et(t.CULL_FACE),Ye(Wr);function Et(D){if(h[D]!==!0)t.enable(D),h[D]=!0}function he(D){if(h[D]!==!1)t.disable(D),h[D]=!1}function Jt(D,J){if(u[D]!==J){if(t.bindFramebuffer(D,J),u[D]=J,D===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=J;if(D===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=J;return!0}return!1}function Zt(D,J){let q=v,j=!1;if(D){if(q=p.get(J),q===void 0)q=[],p.set(J,q);let rt=D.textures;if(q.length!==rt.length||q[0]!==t.COLOR_ATTACHMENT0){for(let ct=0,Dt=rt.length;ct<Dt;ct++)q[ct]=t.COLOR_ATTACHMENT0+ct;q.length=rt.length,j=!0}}else if(q[0]!==t.BACK)q[0]=t.BACK,j=!0;if(j)t.drawBuffers(q)}function Ne(D){if(S!==D)return t.useProgram(D),S=D,!0;return!1}let Ft={[_l]:t.FUNC_ADD,[h1]:t.FUNC_SUBTRACT,[f1]:t.FUNC_REVERSE_SUBTRACT};Ft[d1]=t.MIN,Ft[p1]=t.MAX;let Ve={[m1]:t.ZERO,[g1]:t.ONE,[y1]:t.SRC_COLOR,[_1]:t.SRC_ALPHA,[T1]:t.SRC_ALPHA_SATURATE,[M1]:t.DST_COLOR,[S1]:t.DST_ALPHA,[v1]:t.ONE_MINUS_SRC_COLOR,[x1]:t.ONE_MINUS_SRC_ALPHA,[E1]:t.ONE_MINUS_DST_COLOR,[b1]:t.ONE_MINUS_DST_ALPHA,[w1]:t.CONSTANT_COLOR,[A1]:t.ONE_MINUS_CONSTANT_COLOR,[R1]:t.CONSTANT_ALPHA,[C1]:t.ONE_MINUS_CONSTANT_ALPHA};function Ye(D,J,q,j,rt,ct,Dt,Lt,St,It){if(D===Wr){if(g===!0)he(t.BLEND),g=!1;return}if(g===!1)Et(t.BLEND),g=!0;if(D!==u1){if(D!==f||It!==O){if(m!==_l||T!==_l)t.blendEquation(t.FUNC_ADD),m=_l,T=_l;if(It)switch(D){case ru:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ou:t.blendFunc(t.ONE,t.ONE);break;case m0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case g0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:qt("WebGLState: Invalid blending: ",D);break}else switch(D){case ru:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ou:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case m0:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case g0:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",D);break}_=null,x=null,A=null,y=null,M.set(0,0,0),R=0,f=D,O=It}return}if(rt=rt||J,ct=ct||q,Dt=Dt||j,J!==m||rt!==T)t.blendEquationSeparate(Ft[J],Ft[rt]),m=J,T=rt;if(q!==_||j!==x||ct!==A||Dt!==y)t.blendFuncSeparate(Ve[q],Ve[j],Ve[ct],Ve[Dt]),_=q,x=j,A=ct,y=Dt;if(Lt.equals(M)===!1||St!==R)t.blendColor(Lt.r,Lt.g,Lt.b,St),M.copy(Lt),R=St;f=D,O=!1}function On(D,J){D.side===Xi?he(t.CULL_FACE):Et(t.CULL_FACE);let q=D.side===Jn;if(J)q=!q;wn(q),D.blending===ru&&D.transparent===!1?Ye(Wr):Ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let j=D.stencilWrite;if(o.setTest(j),j)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);In(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Et(t.SAMPLE_ALPHA_TO_COVERAGE):he(t.SAMPLE_ALPHA_TO_COVERAGE)}function wn(D){if(C!==D){if(D)t.frontFace(t.CW);else t.frontFace(t.CCW);C=D}}function We(D){if(D!==o1){if(Et(t.CULL_FACE),D!==H)if(D===p0)t.cullFace(t.BACK);else if(D===l1)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else he(t.CULL_FACE);H=D}function _n(D){if(D!==G){if(B)t.lineWidth(D);G=D}}function In(D,J,q){if(D){if(Et(t.POLYGON_OFFSET_FILL),N!==J||K!==q){if(N=J,K=q,r.getReversed())J=-J,q=-q;t.polygonOffset(J,q)}}else he(t.POLYGON_OFFSET_FILL)}function An(D){if(D)Et(t.SCISSOR_TEST);else he(t.SCISSOR_TEST)}function Xn(D){if(D===void 0)D=t.TEXTURE0+tt-1;if(et!==D)t.activeTexture(D),et=D}function U(D,J,q){if(q===void 0)if(et===null)q=t.TEXTURE0+tt-1;else q=et;let j=ut[q];if(j===void 0)j={type:void 0,texture:void 0},ut[q]=j;if(j.type!==D||j.texture!==J){if(et!==q)t.activeTexture(q),et=q;t.bindTexture(D,J||Nt[D]),j.type=D,j.texture=J}}function ri(){let D=ut[et];if(D!==void 0&&D.type!==void 0)t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function pe(){try{t.compressedTexImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function Qe(){try{t.compressedTexImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function _t(){try{t.texSubImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function be(){try{t.texSubImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function Bt(){try{t.compressedTexSubImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function kt(){try{t.compressedTexSubImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function ln(){try{t.texStorage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function w(){try{t.texStorage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function b(){try{t.texImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function P(){try{t.texImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function at(D){if(d[D]!==void 0)return d[D];else return t.getParameter(D)}function it(D,J){if(d[D]!==J)t.pixelStorei(D,J),d[D]=J}function ot(D){if(st.equals(D)===!1)t.scissor(D.x,D.y,D.z,D.w),st.copy(D)}function gt(D){if(yt.equals(D)===!1)t.viewport(D.x,D.y,D.z,D.w),yt.copy(D)}function X(D,J){let q=c.get(J);if(q===void 0)q=new WeakMap,c.set(J,q);let j=q.get(D);if(j===void 0)j=t.getUniformBlockIndex(J,D.name),t.uniformBlockBinding(J,j,j),q.set(D,j)}function Q(D,J,q){let rt=c.get(J).get(D);if(l[rt]!==q)t.bindBufferBase(t.UNIFORM_BUFFER,rt,q),l[rt]=q}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,ut={},u={},l={},p=new WeakMap,v=[],S=null,g=!1,f=null,m=null,_=null,x=null,T=null,A=null,y=null,M=new Kt(0,0,0),R=0,O=!1,C=null,H=null,G=null,N=null,K=null,st.set(0,0,t.canvas.width,t.canvas.height),yt.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Et,disable:he,bindFramebuffer:Jt,drawBuffers:Zt,useProgram:Ne,setBlending:Ye,setMaterial:On,setFlipSided:wn,setCullFace:We,setLineWidth:_n,setPolygonOffset:In,setScissorTest:An,activeTexture:Xn,bindTexture:U,unbindTexture:ri,compressedTexImage2D:pe,compressedTexImage3D:Qe,texImage2D:b,texImage3D:P,pixelStorei:it,getParameter:at,updateUBOMapping:X,uniformBlockBinding:Q,texStorage2D:ln,texStorage3D:w,texSubImage2D:_t,texSubImage3D:be,compressedTexSubImage2D:Bt,compressedTexSubImage3D:kt,scissor:ot,viewport:gt,reset:pt}}function LL(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,S=new FinalizationRegistry((w)=>v.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function f(w,b){return g?new OffscreenCanvas(w,b):su("canvas")}function m(w,b,P){let at=1,it=ln(w);if(it.width>P||it.height>P)at=P/Math.max(it.width,it.height);if(at<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ot=Math.floor(at*it.width),gt=Math.floor(at*it.height);if(u===void 0)u=f(ot,gt);let X=b?f(ot,gt):u;return X.width=ot,X.height=gt,X.getContext("2d").drawImage(w,0,0,ot,gt),zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ot+"x"+gt+")."),X}else{if("data"in w)zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+").");return w}return w}function _(w){return w.generateMipmaps}function x(w){t.generateMipmap(w)}function T(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(w,b,P,at,it,ot=!1){if(w!==null){if(t[w]!==void 0)return t[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let gt;if(at){if(gt=e.get("EXT_texture_norm16"),!gt)zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let X=b;if(b===t.RED){if(P===t.FLOAT)X=t.R32F;if(P===t.HALF_FLOAT)X=t.R16F;if(P===t.UNSIGNED_BYTE)X=t.R8;if(P===t.UNSIGNED_SHORT&&gt)X=gt.R16_EXT;if(P===t.SHORT&&gt)X=gt.R16_SNORM_EXT}if(b===t.RED_INTEGER){if(P===t.UNSIGNED_BYTE)X=t.R8UI;if(P===t.UNSIGNED_SHORT)X=t.R16UI;if(P===t.UNSIGNED_INT)X=t.R32UI;if(P===t.BYTE)X=t.R8I;if(P===t.SHORT)X=t.R16I;if(P===t.INT)X=t.R32I}if(b===t.RG){if(P===t.FLOAT)X=t.RG32F;if(P===t.HALF_FLOAT)X=t.RG16F;if(P===t.UNSIGNED_BYTE)X=t.RG8;if(P===t.UNSIGNED_SHORT&&gt)X=gt.RG16_EXT;if(P===t.SHORT&&gt)X=gt.RG16_SNORM_EXT}if(b===t.RG_INTEGER){if(P===t.UNSIGNED_BYTE)X=t.RG8UI;if(P===t.UNSIGNED_SHORT)X=t.RG16UI;if(P===t.UNSIGNED_INT)X=t.RG32UI;if(P===t.BYTE)X=t.RG8I;if(P===t.SHORT)X=t.RG16I;if(P===t.INT)X=t.RG32I}if(b===t.RGB_INTEGER){if(P===t.UNSIGNED_BYTE)X=t.RGB8UI;if(P===t.UNSIGNED_SHORT)X=t.RGB16UI;if(P===t.UNSIGNED_INT)X=t.RGB32UI;if(P===t.BYTE)X=t.RGB8I;if(P===t.SHORT)X=t.RGB16I;if(P===t.INT)X=t.RGB32I}if(b===t.RGBA_INTEGER){if(P===t.UNSIGNED_BYTE)X=t.RGBA8UI;if(P===t.UNSIGNED_SHORT)X=t.RGBA16UI;if(P===t.UNSIGNED_INT)X=t.RGBA32UI;if(P===t.BYTE)X=t.RGBA8I;if(P===t.SHORT)X=t.RGBA16I;if(P===t.INT)X=t.RGBA32I}if(b===t.RGB){if(P===t.UNSIGNED_SHORT&&gt)X=gt.RGB16_EXT;if(P===t.SHORT&&gt)X=gt.RGB16_SNORM_EXT;if(P===t.UNSIGNED_INT_5_9_9_9_REV)X=t.RGB9_E5;if(P===t.UNSIGNED_INT_10F_11F_11F_REV)X=t.R11F_G11F_B10F}if(b===t.RGBA){let Q=ot?ly:le.getTransfer(it);if(P===t.FLOAT)X=t.RGBA32F;if(P===t.HALF_FLOAT)X=t.RGBA16F;if(P===t.UNSIGNED_BYTE)X=Q===Pe?t.SRGB8_ALPHA8:t.RGBA8;if(P===t.UNSIGNED_SHORT&&gt)X=gt.RGBA16_EXT;if(P===t.SHORT&&gt)X=gt.RGBA16_SNORM_EXT;if(P===t.UNSIGNED_SHORT_4_4_4_4)X=t.RGBA4;if(P===t.UNSIGNED_SHORT_5_5_5_1)X=t.RGB5_A1}if(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)e.get("EXT_color_buffer_float");return X}function y(w,b){let P;if(w){if(b===null||b===$a||b===Xr)P=t.DEPTH24_STENCIL8;else if(b===ra)P=t.DEPTH32F_STENCIL8;else if(b===hu)P=t.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===$a||b===Xr)P=t.DEPTH_COMPONENT24;else if(b===ra)P=t.DEPTH_COMPONENT32F;else if(b===hu)P=t.DEPTH_COMPONENT16;return P}function M(w,b){if(_(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ja&&w.minFilter!==qi)return Math.log2(Math.max(b.width,b.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return b.mipmaps.length;else return 1}function R(w){let b=new WeakRef(w);i.get(w).__ref=b,v.add(b),S.register(w,b,b)}function O(w){let b=i.get(w).__ref;if(b===void 0)return;v.delete(b),S.unregister(b)}function C(w){G(w.target)}function H(w){N(w.target)}function G(w){if(w.removeEventListener("dispose",C),O(w),tt(w),w.isVideoTexture)h.delete(w);if(w.isHTMLTexture)d.delete(w)}function N(w){w.removeEventListener("dispose",H),O(w),ft(w)}function K(){for(let w of v){let b=w.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)N(b);else G(b)}v.clear(),d.clear()}function tt(w){let b=i.get(w);if(b.__webglInit===void 0)return;let P=w.source,at=p.get(P);if(at){let it=at[b.__cacheKey];if(it.usedTimes--,it.usedTimes===0)B(w);if(Object.keys(at).length===0)p.delete(P)}i.remove(w)}function B(w){let b=i.get(w);t.deleteTexture(b.__webglTexture);let P=w.source,at=p.get(P);delete at[b.__cacheKey],r.memory.textures--}function ft(w){let b=i.get(w);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let P=w.depthTexture;if(P&&P.renderTarget===w)G(P);if(w.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let ot=0;ot<b.__webglFramebuffer[it].length;ot++)t.deleteFramebuffer(b.__webglFramebuffer[it][ot]);else t.deleteFramebuffer(b.__webglFramebuffer[it]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)t.deleteFramebuffer(b.__webglFramebuffer[it]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let it=0;it<b.__webglColorRenderbuffer.length;it++)if(b.__webglColorRenderbuffer[it])t.deleteRenderbuffer(b.__webglColorRenderbuffer[it])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let at=w.textures;for(let it=0,ot=at.length;it<ot;it++){let gt=i.get(at[it]);if(gt.__webglTexture)t.deleteTexture(gt.__webglTexture),r.memory.textures--;i.remove(at[it])}i.remove(w)}let Y=0;function et(){Y=0}function ut(){return Y}function ht(w){Y=w}function W(){let w=Y;if(w>=s.maxTextures)zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return Y+=1,w}function st(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function yt(w,b){let P=i.get(w);if(w.isVideoTexture)Bt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&P.__version!==w.version){let at=w.image;if(at===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{On(P,w,b);return}}else if(w.isExternalTexture)P.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,P.__webglTexture,t.TEXTURE0+b)}function Pt(w,b){let P=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){On(P,w,b);return}else if(w.isExternalTexture)P.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,P.__webglTexture,t.TEXTURE0+b)}function Nt(w,b){let P=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){On(P,w,b);return}n.bindTexture(t.TEXTURE_3D,P.__webglTexture,t.TEXTURE0+b)}function Et(w,b){let P=i.get(w);if(w.version>0&&P.__version!==w.version){wn(P,w,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+b)}let he={[H1]:t.REPEAT,[jf]:t.CLAMP_TO_EDGE,[G1]:t.MIRRORED_REPEAT},Jt={[Ja]:t.NEAREST,[k1]:t.NEAREST_MIPMAP_NEAREST,[uu]:t.NEAREST_MIPMAP_LINEAR,[qi]:t.LINEAR,[$f]:t.LINEAR_MIPMAP_NEAREST,[ja]:t.LINEAR_MIPMAP_LINEAR},Zt={[j1]:t.NEVER,[hy]:t.ALWAYS,[$1]:t.LESS,[cy]:t.LEQUAL,[tE]:t.EQUAL,[uy]:t.GEQUAL,[eE]:t.GREATER,[nE]:t.NOTEQUAL};function Ne(w,b){if(b.type===ra&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===qi||b.magFilter===$f||b.magFilter===uu||b.magFilter===ja||b.minFilter===qi||b.minFilter===$f||b.minFilter===uu||b.minFilter===ja))zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(w,t.TEXTURE_WRAP_S,he[b.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,he[b.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,he[b.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,Jt[b.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,Jt[b.minFilter]),b.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,Zt[b.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ja)return;if(b.minFilter!==uu&&b.minFilter!==ja)return;if(b.type===ra&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ft(w,b){let P=!1;if(w.__webglInit===void 0)w.__webglInit=!0,b.addEventListener("dispose",C),R(b);let at=b.source,it=p.get(at);if(it===void 0)it={},p.set(at,it);let ot=st(b);if(ot!==w.__cacheKey){if(it[ot]===void 0)it[ot]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,P=!0;it[ot].usedTimes++;let gt=it[w.__cacheKey];if(gt!==void 0){if(it[w.__cacheKey].usedTimes--,gt.usedTimes===0)B(b)}w.__cacheKey=ot,w.__webglTexture=it[ot].texture}return P}function Ve(w,b,P){return Math.floor(Math.floor(w/P)/b)}function Ye(w,b,P,at){let ot=w.updateRanges;if(ot.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,P,at,b.data);else{ot.sort((D,J)=>D.start-J.start);let gt=0;for(let D=1;D<ot.length;D++){let J=ot[gt],q=ot[D],j=J.start+J.count,rt=Ve(q.start,b.width,4),ct=Ve(J.start,b.width,4);if(q.start<=j+1&&rt===ct&&Ve(q.start+q.count-1,b.width,4)===rt)J.count=Math.max(J.count,q.start+q.count-J.start);else++gt,ot[gt]=q}ot.length=gt+1;let X=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),pt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let D=0,J=ot.length;D<J;D++){let q=ot[D],j=Math.floor(q.start/4),rt=Math.ceil(q.count/4),ct=j%b.width,Dt=Math.floor(j/b.width),Lt=rt,St=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(t.UNPACK_SKIP_ROWS,Dt),n.texSubImage2D(t.TEXTURE_2D,0,ct,Dt,Lt,1,P,at,b.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,X),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,pt)}}function On(w,b,P){let at=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)at=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)at=t.TEXTURE_3D;let it=Ft(w,b),ot=b.source;n.bindTexture(at,w.__webglTexture,t.TEXTURE0+P);let gt=i.get(ot);if(ot.version!==gt.__version||it===!0){if(n.activeTexture(t.TEXTURE0+P),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let St=le.getPrimaries(le.workingColorSpace),It=b.colorSpace===Yr?null:le.getPrimaries(b.colorSpace),Wt=b.colorSpace===Yr||St===It?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=m(b.image,!1,s.maxTextureSize);Q=kt(b,Q);let pt=a.convert(b.format,b.colorSpace),D=a.convert(b.type),J=A(b.internalFormat,pt,D,b.normalized,b.colorSpace,b.isVideoTexture);Ne(at,b);let q,j=b.mipmaps,rt=b.isVideoTexture!==!0,ct=gt.__version===void 0||it===!0,Dt=ot.dataReady,Lt=M(b,Q);if(b.isDepthTexture){if(J=y(b.format===tr,b.type),ct)if(rt)n.texStorage2D(t.TEXTURE_2D,1,J,Q.width,Q.height);else n.texImage2D(t.TEXTURE_2D,0,J,Q.width,Q.height,0,pt,D,null)}else if(b.isDataTexture)if(j.length>0){if(rt&&ct)n.texStorage2D(t.TEXTURE_2D,Lt,J,j[0].width,j[0].height);for(let St=0,It=j.length;St<It;St++)if(q=j[St],rt){if(Dt)n.texSubImage2D(t.TEXTURE_2D,St,0,0,q.width,q.height,pt,D,q.data)}else n.texImage2D(t.TEXTURE_2D,St,J,q.width,q.height,0,pt,D,q.data);b.generateMipmaps=!1}else if(rt){if(ct)n.texStorage2D(t.TEXTURE_2D,Lt,J,Q.width,Q.height);if(Dt)Ye(b,Q,pt,D)}else n.texImage2D(t.TEXTURE_2D,0,J,Q.width,Q.height,0,pt,D,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(rt&&ct)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,J,j[0].width,j[0].height,Q.depth);for(let St=0,It=j.length;St<It;St++)if(q=j[St],b.format!==oa)if(pt!==null)if(rt){if(Dt)if(b.layerUpdates.size>0){let Wt=zy(q.width,q.height,b.format,b.type);for(let bt of b.layerUpdates){let ve=q.data.subarray(bt*Wt/q.data.BYTES_PER_ELEMENT,(bt+1)*Wt/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,bt,q.width,q.height,1,pt,ve)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,0,q.width,q.height,Q.depth,pt,q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,St,J,q.width,q.height,Q.depth,0,q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(Dt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,0,q.width,q.height,Q.depth,pt,D,q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,St,J,q.width,q.height,Q.depth,0,pt,D,q.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(rt&&ct)n.texStorage2D(t.TEXTURE_2D,Lt,J,j[0].width,j[0].height);for(let St=0,It=j.length;St<It;St++)if(q=j[St],b.format!==oa)if(pt!==null)if(rt){if(Dt)n.compressedTexSubImage2D(t.TEXTURE_2D,St,0,0,q.width,q.height,pt,q.data)}else n.compressedTexImage2D(t.TEXTURE_2D,St,J,q.width,q.height,0,q.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(Dt)n.texSubImage2D(t.TEXTURE_2D,St,0,0,q.width,q.height,pt,D,q.data)}else n.texImage2D(t.TEXTURE_2D,St,J,q.width,q.height,0,pt,D,q.data)}else if(b.isDataArrayTexture)if(rt){if(ct)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,J,Q.width,Q.height,Q.depth);if(Dt)if(b.layerUpdates.size>0){let St=zy(Q.width,Q.height,b.format,b.type);for(let It of b.layerUpdates){let Wt=Q.data.subarray(It*St/Q.data.BYTES_PER_ELEMENT,(It+1)*St/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,It,Q.width,Q.height,1,pt,D,Wt)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,D,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,J,Q.width,Q.height,Q.depth,0,pt,D,Q.data);else if(b.isData3DTexture)if(rt){if(ct)n.texStorage3D(t.TEXTURE_3D,Lt,J,Q.width,Q.height,Q.depth);if(Dt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,D,Q.data)}else n.texImage3D(t.TEXTURE_3D,0,J,Q.width,Q.height,Q.depth,0,pt,D,Q.data);else if(b.isFramebufferTexture){if(ct)if(rt)n.texStorage2D(t.TEXTURE_2D,Lt,J,Q.width,Q.height);else{let St=Q.width,It=Q.height;for(let Wt=0;Wt<Lt;Wt++)n.texImage2D(t.TEXTURE_2D,Wt,J,St,It,0,pt,D,null),St>>=1,It>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){let St=t.canvas;if(!St.hasAttribute("layoutsubtree"))St.setAttribute("layoutsubtree","true");if(Q.parentNode!==St){St.appendChild(Q),d.add(b),St.onpaint=(It)=>{let Wt=It.changedElements;for(let bt of d)if(Wt.includes(bt.image))bt.needsUpdate=!0},St.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Q);else{let{RGBA:Wt,RGBA:bt,UNSIGNED_BYTE:ve}=t;t.texElementImage2D(t.TEXTURE_2D,0,Wt,bt,ve,Q)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(j.length>0){if(rt&&ct){let St=ln(j[0]);n.texStorage2D(t.TEXTURE_2D,Lt,J,St.width,St.height)}for(let St=0,It=j.length;St<It;St++)if(q=j[St],rt){if(Dt)n.texSubImage2D(t.TEXTURE_2D,St,0,0,pt,D,q)}else n.texImage2D(t.TEXTURE_2D,St,J,pt,D,q);b.generateMipmaps=!1}else if(rt){if(ct){let St=ln(Q);n.texStorage2D(t.TEXTURE_2D,Lt,J,St.width,St.height)}if(Dt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,pt,D,Q)}else n.texImage2D(t.TEXTURE_2D,0,J,pt,D,Q);if(_(b)&&b.mipmapsAutoUpdate===!0)x(at);if(gt.__version=ot.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function wn(w,b,P){if(b.image.length!==6)return;let at=Ft(w,b),it=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+P);let ot=i.get(it);if(it.version!==ot.__version||at===!0){n.activeTexture(t.TEXTURE0+P);let gt=le.getPrimaries(le.workingColorSpace),X=b.colorSpace===Yr?null:le.getPrimaries(b.colorSpace),Q=b.colorSpace===Yr||gt===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,J=[];for(let bt=0;bt<6;bt++){if(!pt&&!D)J[bt]=m(b.image[bt],!0,s.maxCubemapSize);else J[bt]=D?b.image[bt].image:b.image[bt];J[bt]=kt(b,J[bt])}let q=J[0],j=a.convert(b.format,b.colorSpace),rt=a.convert(b.type),ct=A(b.internalFormat,j,rt,b.normalized,b.colorSpace),Dt=b.isVideoTexture!==!0,Lt=ot.__version===void 0||at===!0,St=it.dataReady,It=M(b,q);Ne(t.TEXTURE_CUBE_MAP,b);let Wt;if(b.isDepthTexture){if(ct=y(b.format===tr,b.type),Lt)if(Dt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ct,q.width,q.height);else for(let bt=0;bt<6;bt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ct,q.width,q.height,0,j,rt,null)}else if(pt){if(Dt&&Lt)n.texStorage2D(t.TEXTURE_CUBE_MAP,It,ct,q.width,q.height);for(let bt=0;bt<6;bt++){Wt=J[bt].mipmaps;for(let ve=0;ve<Wt.length;ve++){let cn=Wt[ve];if(b.format!==oa)if(j!==null)if(Dt){if(St)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,cn.width,cn.height,j,cn.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,ct,cn.width,cn.height,0,cn.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Dt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,cn.width,cn.height,j,rt,cn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,ct,cn.width,cn.height,0,j,rt,cn.data)}}}else{if(Wt=b.mipmaps,Dt&&Lt){if(Wt.length>0)It++;let bt=ln(J[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,It,ct,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(D){if(Dt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,J[bt].width,J[bt].height,j,rt,J[bt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ct,J[bt].width,J[bt].height,0,j,rt,J[bt].data);for(let ve=0;ve<Wt.length;ve++){let Ji=Wt[ve].image[bt].image;if(Dt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,Ji.width,Ji.height,j,rt,Ji.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,ct,Ji.width,Ji.height,0,j,rt,Ji.data)}}else{if(Dt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,j,rt,J[bt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ct,j,rt,J[bt]);for(let ve=0;ve<Wt.length;ve++){let cn=Wt[ve];if(Dt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,j,rt,cn.image[bt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,ct,j,rt,cn.image[bt])}}}if(_(b)&&b.mipmapsAutoUpdate===!0)x(t.TEXTURE_CUBE_MAP);if(ot.__version=it.version,b.onUpdate)b.onUpdate(b)}w.__version=b.version}function We(w,b,P,at,it,ot){let gt=a.convert(P.format,P.colorSpace),X=a.convert(P.type),Q=A(P.internalFormat,gt,X,P.normalized,P.colorSpace),pt=i.get(b),D=i.get(P);if(D.__renderTarget=b,!pt.__hasExternalTextures){let J=Math.max(1,b.width>>ot),q=Math.max(1,b.height>>ot);if(it===t.TEXTURE_3D||it===t.TEXTURE_2D_ARRAY)n.texImage3D(it,ot,Q,J,q,b.depth,0,gt,X,null);else n.texImage2D(it,ot,Q,J,q,0,gt,X,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,w),be(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,at,it,D.__webglTexture,0,_t(b));else if(it===t.TEXTURE_2D||it>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,at,it,D.__webglTexture,ot);n.bindFramebuffer(t.FRAMEBUFFER,null)}function _n(w,b,P){if(t.bindRenderbuffer(t.RENDERBUFFER,w),b.depthBuffer){let at=b.depthTexture,it=at&&at.isDepthTexture?at.type:null,ot=y(b.stencilBuffer,it),gt=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(be(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(b),ot,b.width,b.height);else if(P)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(b),ot,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ot,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,gt,t.RENDERBUFFER,w)}else{let at=b.textures;for(let it=0;it<at.length;it++){let ot=at[it],gt=a.convert(ot.format,ot.colorSpace),X=a.convert(ot.type),Q=A(ot.internalFormat,gt,X,ot.normalized,ot.colorSpace);if(be(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(b),Q,b.width,b.height);else if(P)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(b),Q,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,Q,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function In(w,b,P){let at=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(b.depthTexture);it.__renderTarget=b;let ot=at?b.depthTexture.image[0]:b.depthTexture.image;if(!it.__webglTexture||ot.width!==b.width||ot.height!==b.height)ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0;if(at)Et(b.depthTexture,0);else yt(b.depthTexture,0);let gt=it.__webglTexture,X=_t(b),Q=at?t.TEXTURE_CUBE_MAP_POSITIVE_X+P:t.TEXTURE_2D,pt=b.depthTexture.format===tr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Sl)if(be(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,Q,gt,0,X);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,Q,gt,0);else if(b.depthTexture.format===tr)if(be(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,Q,gt,0,X);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,Q,gt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(w){let b=i.get(w),P=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let at=w.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(at){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=at}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(P)for(let at=0;at<6;at++)In(b.__webglFramebuffer[at],w,at);else if(w.texture.mipmaps.length>0)In(b.__webglFramebuffer[0],w,0);else In(b.__webglFramebuffer,w,0);else if(P){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=t.createRenderbuffer(),_n(b.__webglDepthbuffer[at],w,!1);else{let it=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[at];t.bindRenderbuffer(t.RENDERBUFFER,ot),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,ot)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),_n(b.__webglDepthbuffer,w,!1);else{let it=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ot),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,ot)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xn(w,b,P){let at=i.get(w);if(b!==void 0)We(at.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(P!==void 0)An(w)}function U(w){let b=w.texture,P=i.get(w),at=i.get(b);w.addEventListener("dispose",H),R(w);let it=w.textures,ot=w.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(!gt){if(at.__webglTexture===void 0)at.__webglTexture=t.createTexture();at.__version=b.version,r.memory.textures++}if(ot){P.__webglFramebuffer=[];for(let X=0;X<6;X++)if(b.mipmaps.length>0){P.__webglFramebuffer[X]=[];for(let Q=0;Q<b.mipmaps.length;Q++)P.__webglFramebuffer[X][Q]=t.createFramebuffer()}else P.__webglFramebuffer[X]=t.createFramebuffer()}else{if(b.mipmaps.length>0){P.__webglFramebuffer=[];for(let X=0;X<b.mipmaps.length;X++)P.__webglFramebuffer[X]=t.createFramebuffer()}else P.__webglFramebuffer=t.createFramebuffer();if(gt)for(let X=0,Q=it.length;X<Q;X++){let pt=i.get(it[X]);if(pt.__webglTexture===void 0)pt.__webglTexture=t.createTexture(),r.memory.textures++}if(w.samples>0&&be(w)===!1){P.__webglMultisampledFramebuffer=t.createFramebuffer(),P.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let X=0;X<it.length;X++){let Q=it[X];P.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,P.__webglColorRenderbuffer[X]);let pt=a.convert(Q.format,Q.colorSpace),D=a.convert(Q.type),J=A(Q.internalFormat,pt,D,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),q=_t(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,J,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,P.__webglColorRenderbuffer[X])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)P.__webglDepthRenderbuffer=t.createRenderbuffer(),_n(P.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ot){n.bindTexture(t.TEXTURE_CUBE_MAP,at.__webglTexture),Ne(t.TEXTURE_CUBE_MAP,b);for(let X=0;X<6;X++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)We(P.__webglFramebuffer[X][Q],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,Q);else We(P.__webglFramebuffer[X],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);if(_(b))x(t.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(gt){for(let X=0,Q=it.length;X<Q;X++){let pt=it[X],D=i.get(pt),J=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)J=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(J,D.__webglTexture),Ne(J,pt),We(P.__webglFramebuffer,w,pt,t.COLOR_ATTACHMENT0+X,J,0),_(pt))x(J)}n.unbindTexture()}else{let X=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)X=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(X,at.__webglTexture),Ne(X,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)We(P.__webglFramebuffer[Q],w,b,t.COLOR_ATTACHMENT0,X,Q);else We(P.__webglFramebuffer,w,b,t.COLOR_ATTACHMENT0,X,0);if(_(b))x(X);else if(b.mipmaps.length>0)t.texParameteri(X,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)An(w)}function ri(w){let b=w.textures;for(let P=0,at=b.length;P<at;P++){let it=b[P];if(_(it)&&it.mipmapsAutoUpdate===!0){let ot=T(w),gt=i.get(it).__webglTexture;n.bindTexture(ot,gt),x(ot),n.unbindTexture()}}}let pe=[];function Qe(w){if(w.samples>0){if(be(w)===!1){let{textures:b,width:P,height:at}=w,it=t.COLOR_BUFFER_BIT,ot=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=i.get(w),X=b.length>1;if(X)for(let pt=0;pt<b.length;pt++)n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(w.resolveDepthBuffer){if(w.depthBuffer)it|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)it|=t.STENCIL_BUFFER_BIT}if(X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let D=i.get(b[pt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}if(t.blitFramebuffer(0,0,P,at,0,0,P,at,it,t.NEAREST),l===!0){if(pe.length=0,pe.push(t.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)pe.push(ot);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,pe)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let pt=0;pt<b.length;pt++){n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let D=i.get(b[pt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function _t(w){return Math.min(s.maxSamples,w.samples)}function be(w){let b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(w){let b=r.render.frame;if(h.get(w)!==b)h.set(w,b),w.update()}function kt(w,b){let{colorSpace:P,format:at,type:it}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return b;if(P!==oy&&P!==Yr)if(le.getTransfer(P)===Pe){if(at!==oa||it!==ls)zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else qt("WebGLTextures: Unsupported texture color space:",P);return b}function ln(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=W,this.resetTextureUnits=et,this.getTextureUnits=ut,this.setTextureUnits=ht,this.setTexture2D=yt,this.setTexture2DArray=Pt,this.setTexture3D=Nt,this.setTextureCube=Et,this.rebindTextures=Xn,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ri,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=We,this.useMultisampledRTT=be,this.dispose=K}function UL(t,e){function n(i,s=Yr){let a,r=le.getTransfer(s);if(i===ls)return t.UNSIGNED_BYTE;if(i===T0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===w0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===X1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===q1)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===V1)return t.BYTE;if(i===W1)return t.SHORT;if(i===hu)return t.UNSIGNED_SHORT;if(i===E0)return t.INT;if(i===$a)return t.UNSIGNED_INT;if(i===ra)return t.FLOAT;if(i===Es)return t.HALF_FLOAT;if(i===Y1)return t.ALPHA;if(i===Z1)return t.RGB;if(i===oa)return t.RGBA;if(i===Sl)return t.DEPTH_COMPONENT;if(i===tr)return t.DEPTH_STENCIL;if(i===Q1)return t.RED;if(i===A0)return t.RED_INTEGER;if(i===qr)return t.RG;if(i===R0)return t.RG_INTEGER;if(i===C0)return t.RGBA_INTEGER;if(i===td||i===ed||i===nd||i===id)if(r===Pe)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===td)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ed)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===id)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===td)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ed)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===id)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===N0||i===D0||i===L0||i===U0)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===N0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===D0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===L0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===U0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===O0||i===I0||i===P0||i===F0||i===B0||i===sd||i===z0)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===O0||i===I0)return r===Pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===P0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===F0)return a.COMPRESSED_R11_EAC;if(i===B0)return a.COMPRESSED_SIGNED_R11_EAC;if(i===sd)return a.COMPRESSED_RG11_EAC;if(i===z0)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===H0||i===G0||i===k0||i===V0||i===W0||i===X0||i===q0||i===Y0||i===Z0||i===Q0||i===K0||i===J0||i===j0||i===$0)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===H0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===G0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===k0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===V0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===W0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===X0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===q0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Y0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Z0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Q0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===K0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===J0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===j0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$0)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ty||i===ey||i===ny)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ty)return r===Pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ey)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ny)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iy||i===sy||i===ad||i===ay)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===iy)return a.COMPRESSED_RED_RGTC1_EXT;if(i===sy)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ad)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ay)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Xr)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var OL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IL=`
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

}`;class $E{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vd(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new da({vertexShader:OL,fragmentShader:IL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new _u(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tT extends la{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,v=typeof XRWebGLBinding<"u",S=new $E,g={},f=e.getContextAttributes(),m=null,_=null,x=[],T=[],A=new se,y=null,M=null,R=new ai;R.viewport=new Ze;let O=new ai;O.viewport=new Ze;let C=[R,O],H=new Py,G=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=x[W];if(st===void 0)st=new du,x[W]=st;return st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=x[W];if(st===void 0)st=new du,x[W]=st;return st.getGripSpace()},this.getHand=function(W){let st=x[W];if(st===void 0)st=new du,x[W]=st;return st.getHandSpace()};function K(W){let st=T.indexOf(W.inputSource);if(st===-1)return;let yt=x[st];if(yt!==void 0)yt.update(W.inputSource,W.frame,l||a),yt.dispatchEvent({type:W.type,data:W.inputSource})}function tt(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",tt),i.removeEventListener("inputsourceschange",B);for(let W=0;W<x.length;W++){let st=T[W];if(st===null)continue;T[W]=null,x[W].disconnect(st)}G=null,N=null,S.reset();for(let W in g)delete g[W];if(t.setRenderTarget(m),u=null,d=null,h=null,i=null,_=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),M!==null){let W=M.camera;W.fov=M.fov,W.zoom=M.zoom,W.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){if(s=W,n.isPresenting===!0)zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){if(r=W,n.isPresenting===!0)zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&v)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",tt),i.addEventListener("inputsourceschange",B),f.xrCompatible!==!0)await e.makeXRCompatible();if(y=t.getPixelRatio(),t.getSize(A),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let yt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Yi(u.framebufferWidth,u.framebufferHeight,{format:oa,type:ls,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt=null,Pt=null,Nt=null;if(f.depth)Nt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=f.stencil?tr:Sl,Pt=f.stencil?Xr:$a;let Et={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Yi(d.textureWidth,d.textureHeight,{format:oa,type:ls,depthTexture:new er(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function B(W){for(let st=0;st<W.removed.length;st++){let yt=W.removed[st],Pt=T.indexOf(yt);if(Pt>=0)T[Pt]=null,x[Pt].disconnect(yt)}for(let st=0;st<W.added.length;st++){let yt=W.added[st],Pt=T.indexOf(yt);if(Pt===-1){for(let Et=0;Et<x.length;Et++)if(Et>=T.length){T.push(yt),Pt=Et;break}else if(T[Et]===null){T[Et]=yt,Pt=Et;break}if(Pt===-1)break}let Nt=x[Pt];if(Nt)Nt.connect(yt)}}function ft(W,st){if(st===null)W.matrixWorld.copy(W.matrix);else W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix);W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let{near:st,far:yt}=W;if(S.texture!==null){if(S.depthNear>0)st=S.depthNear;if(S.depthFar>0)yt=S.depthFar}if(H.near=O.near=R.near=st,H.far=O.far=R.far=yt,G!==H.near||N!==H.far)i.updateRenderState({depthNear:H.near,depthFar:H.far}),G=H.near,N=H.far;H.layers.mask=W.layers.mask|6,R.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let Pt=W.parent,Nt=H.cameras;ft(H,Pt);for(let Et=0;Et<Nt.length;Et++)ft(Nt[Et],Pt);if(H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&W.isPerspectiveCamera)M={camera:W,fov:W.fov,zoom:W.zoom};Y(W,H,Pt)};function Y(W,st,yt){if(yt===null)W.matrix.copy(st.matrixWorld);else W.matrix.copy(yt.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld);if(W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera)W.fov=gl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1}this.getCamera=function(){return H},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(W){if(o=W,d!==null)d.fixedFoveation=W;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=W},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(H)},this.getCameraTexture=function(W){return g[W]};let et=null;function ut(W,st){if(c=st.getViewerPose(l||a),p=st,c!==null){let yt=c.views;if(u!==null)t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_);let Pt=!1;if(yt.length!==H.cameras.length)H.cameras.length=0,Pt=!0;for(let Jt=0;Jt<yt.length;Jt++){let Zt=yt[Jt],Ne=null;if(u!==null)Ne=u.getViewport(Zt);else{let Ve=h.getViewSubImage(d,Zt);if(Ne=Ve.viewport,Jt===0)t.setRenderTargetTextures(_,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(_)}let Ft=C[Jt];if(Ft===void 0)Ft=new ai,Ft.layers.enable(Jt),Ft.viewport=new Ze,C[Jt]=Ft;if(Ft.matrix.fromArray(Zt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Zt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Jt===0)H.matrix.copy(Ft.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);if(Pt===!0)H.cameras.push(Ft)}let Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Jt=h.getDepthInformation(yt[0]);if(Jt&&Jt.isValid&&Jt.texture)S.init(Jt,i.renderState)}if(Nt&&Nt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let Jt=0;Jt<yt.length;Jt++){let Zt=yt[Jt].camera;if(Zt){let Ne=g[Zt];if(!Ne)Ne=new vd,g[Zt]=Ne;let Ft=h.getCameraImage(Zt);Ne.sourceTexture=Ft}}}}for(let yt=0;yt<x.length;yt++){let Pt=T[yt],Nt=x[yt];if(Pt!==null&&Nt!==void 0)Nt.update(Pt,st,l||a)}if(et)et(W,st);if(st.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:st});p=null}let ht=new BE;ht.setAnimationLoop(ut),this.setAnimationLoop=function(W){et=W},this.dispose=function(){}}}var PL=new Ce,eT=new Yt;eT.set(-1,0,0,0,1,0,0,0,1);function FL(t,e){function n(g,f){if(g.matrixAutoUpdate===!0)g.updateMatrix();f.value.copy(g.matrix)}function i(g,f){if(f.color.getRGB(g.fogColor.value,by(t)),f.isFog)g.fogNear.value=f.near,g.fogFar.value=f.far;else if(f.isFogExp2)g.fogDensity.value=f.density}function s(g,f,m,_,x){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)a(g,f);else if(f.isMeshLambertMaterial){if(a(g,f),f.envMap)g.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)a(g,f),d(g,f);else if(f.isMeshPhongMaterial){if(a(g,f),h(g,f),f.envMap)g.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(a(g,f),u(g,f),f.isMeshPhysicalMaterial)p(g,f,x)}else if(f.isMeshMatcapMaterial)a(g,f),v(g,f);else if(f.isMeshDepthMaterial)a(g,f);else if(f.isMeshDistanceMaterial)a(g,f),S(g,f);else if(f.isMeshNormalMaterial)a(g,f);else if(f.isLineBasicMaterial){if(r(g,f),f.isLineDashedMaterial)o(g,f)}else if(f.isPointsMaterial)l(g,f,m,_);else if(f.isSpriteMaterial)c(g,f);else if(f.isShadowMaterial)g.color.value.copy(f.color),g.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function a(g,f){if(g.opacity.value=f.opacity,f.color)g.diffuse.value.copy(f.color);if(f.emissive)g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.bumpMap){if(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Jn)g.bumpScale.value*=-1}if(f.normalMap){if(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Jn)g.normalScale.value.negate()}if(f.displacementMap)g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias;if(f.emissiveMap)g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform);if(f.specularMap)g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest;let m=e.get(f),{envMap:_,envMapRotation:x}=m;if(_){if(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(PL.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(eT);g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio}if(f.lightMap)g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform);if(f.aoMap)g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform)}function r(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map)g.map.value=f.map,n(f.map,g.mapTransform)}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,_){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=_*0.5,f.map)g.map.value=f.map,n(f.map,g.uvTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function c(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,0.0001)}function d(g,f){if(f.gradientMap)g.gradientMap.value=f.gradientMap}function u(g,f){if(g.metalness.value=f.metalness,f.metalnessMap)g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=f.roughness,f.roughnessMap)g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform);if(f.envMap)g.envMapIntensity.value=f.envMapIntensity}function p(g,f,m){if(g.ior.value=f.ior,f.diffuseRoughness>0){if(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(f.sheen>0){if(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform);if(f.sheenRoughnessMap)g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform);if(f.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Jn)g.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)g.dispersion.value=f.dispersion;if(f.retroreflectivity>0)g.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform);if(f.iridescenceThicknessMap)g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(f.transmission>0){if(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap)g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=f.thickness,f.thicknessMap)g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap)g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform);if(f.specularIntensityMap)g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform)}function v(g,f){if(f.matcap)g.matcap.value=f.matcap}function S(g,f){let m=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function BL(t,e,n,i){let s={},a={};function r(m,_){let x=_.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,_){let x=s[m.id];if(x===void 0)v(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g);let T=_.program;i.updateUBOMapping(m,T);let A=e.render.frame;if(a[m.id]!==A)c(m),a[m.id]=A}function l(m){let _=t.createBuffer(),{__size:x,usage:T}=m;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,x,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],{uniforms:x,__cache:T}=m;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,y=x.length;A<y;A++){let M=x[A];if(Array.isArray(M))for(let R=0,O=M.length;R<O;R++)h(M[R],A,R,T);else h(M,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(m,_,x,T){if(u(m,_,x,T)===!0){let{__offset:A,value:y}=m;if(Array.isArray(y)){let M=0;for(let R=0;R<y.length;R++){let O=y[R],C=S(O,!0);d(O,m.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function d(m,_,x){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(m.isMatrix3)_[x]=m.elements[0],_[x+1]=m.elements[1],_[x+2]=m.elements[2],_[x+3]=0,_[x+4]=m.elements[3],_[x+5]=m.elements[4],_[x+6]=m.elements[5],_[x+7]=0,_[x+8]=m.elements[6],_[x+9]=m.elements[7],_[x+10]=m.elements[8],_[x+11]=0;else if(ArrayBuffer.isView(m))_.set(m.subarray(0,_.length-x),x);else m.toArray(_,x)}function u(m,_,x,T){let A=m.value,y=_+"_"+x;if(Array.isArray(A)){if(T[y]===void 0)T[y]=[];let M=T[y],R=!1;for(let O=0;O<A.length;O++)if(p(A[O],M,O)===!0)R=!0;return R}return p(A,T,y)}function p(m,_,x){if(_[x]===void 0){if(typeof m==="number"||typeof m==="boolean")_[x]=m;else if(ArrayBuffer.isView(m))_[x]=m.slice();else _[x]=m.clone();return!0}else{let T=_[x];if(typeof m==="number"||typeof m==="boolean"){if(T!==m)return _[x]=m,!0}else if(ArrayBuffer.isView(m))return!0;else if(T.equals(m)===!1)return T.copy(m),!0}return!1}function v(m){let _=m.uniforms,x=0,T=16;for(let y=0,M=_.length;y<M;y++){let R=Array.isArray(_[y])?_[y]:[_[y]];for(let O=0,C=R.length;O<C;O++){let H=R[O],G=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(_[y])||Array.isArray(H.value),K=x;for(let B=0,ft=G.length;B<ft;B++){let Y=G[B],et=S(Y,N),ut=x%T,ht=ut%et.boundary,W=ut+ht;if(x+=ht,W!==0&&T-W<et.storage)x+=T-W;if(B===0)K=x;x+=et.storage}let tt=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new tt((x-K)/Float32Array.BYTES_PER_ELEMENT),H.__offset=K}}let A=x%T;if(A>0)x+=T-A;return m.__size=x,m.__cache={},this}function S(m,_){let x={boundary:0,storage:0};if(typeof m==="number"||typeof m==="boolean")x.boundary=4,x.storage=4;else if(m.isVector2)x.boundary=8,x.storage=8;else if(m.isVector3||m.isColor)x.boundary=16,x.storage=12;else if(m.isVector4)x.boundary=16,x.storage=16;else if(m.isMatrix3)x.boundary=16,x.storage=48;else if(m.isMatrix4)x.boundary=16,x.storage=64;else if(m.isTexture)zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(m))x.boundary=16,x.storage=m.byteLength;else zt("WebGLRenderer: Unsupported uniform value type.",m);if(_===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function g(m){let _=m.target;_.removeEventListener("dispose",g),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function f(){for(let m in s)t.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:f}}var zL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function HL(){if(As===null)As=new hd(zL,16,16,qr,Es),As.name="DFG_LUT",As.minFilter=qi,As.magFilter=qi,As.wrapS=jf,As.wrapT=jf,As.generateMipmaps=!1,As.needsUpdate=!0;return As}class Vy{constructor(t={}){let{canvas:e=iE(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ls}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=u,S=new Set([C0,R0,A0]),g=new Set([ls,$a,hu,Xr,T0,w0]),f=new Uint32Array(4),m=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},x=null,T=null,A=[],y=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,C=null,H=null,G=null,N=null;this._outputColorSpace=J1;let K=0,tt=0,B=null,ft=-1,Y=null,et=new Ze,ut=new Ze,ht=null,W=new Kt(0),st=0,{width:yt,height:Pt}=e,Nt=1,Et=null,he=null,Jt=new Ze(0,0,yt,Pt),Zt=new Ze(0,0,yt,Pt),Ne=!1,Ft=new Vr,Ve=new dd,Ye=!1,On=!1,wn=new Ce,We=new z,_n=new Ze,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function Xn(){return B===null?Nt:1}let U=n;function ri(E,L){return e.getContext(E,L)}let pe,Qe,_t,be,Bt,kt,ln,w,b,P,at,it,ot,gt,X,Q,pt,D,J,q,j,rt,ct;try{let E={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${r1}`);if(e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),U===null){if(U=ri("webgl2",E),U===null)if(ri("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(E){throw e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),qt("WebGLRenderer: "+E.message),E}function Dt(){if(pe=new JN(U),pe.init(),j=new UL(U,pe),Qe=new HN(U,pe,t,j),_t=new DL(U,pe),Qe.reversedDepthBuffer&&d)_t.buffers.depth.setReversed(!0);H=U.createFramebuffer(),G=U.createFramebuffer(),N=U.createFramebuffer(),be=new tD(U),Bt=new yL,kt=new LL(U,pe,_t,Bt,Qe,j,be),ln=new KN(R),w=new n2(U),rt=new BN(U,w),b=new jN(U,w,be,rt),P=new nD(U,b,w,rt,be),D=new eD(U,Qe,kt),X=new GN(Bt),at=new gL(R,ln,pe,Qe,rt,X),it=new FL(R,Bt),ot=new _L,gt=new TL(pe),pt=new FN(R,ln,_t,P,p,o),Q=new NL(R,P,Qe),ct=new BL(U,be,Qe,_t),J=new zN(U,pe,be),q=new $N(U,pe,be),be.programs=at.programs,R.capabilities=Qe,R.extensions=pe,R.properties=Bt,R.renderLists=ot,R.shadowMap=Q,R.state=_t,R.info=be}if(v!==ls)M=new sD(v,e.width,e.height,r,i,s);let Lt=new tT(R,U);this.xr=Lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(E){if(E===void 0)return;Nt=E,this.setSize(yt,Pt,!1)},this.getSize=function(E){return E.set(yt,Pt)},this.setSize=function(E,L,k=!0){if(Lt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(yt=E,Pt=L,e.width=Math.floor(E*Nt),e.height=Math.floor(L*Nt),k===!0)e.style.width=E+"px",e.style.height=L+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(yt*Nt,Pt*Nt).floor()},this.setDrawingBufferSize=function(E,L,k){yt=E,Pt=L,Nt=k,e.width=Math.floor(E*k),e.height=Math.floor(L*k),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(v===ls){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(et)},this.getViewport=function(E){return E.copy(Jt)},this.setViewport=function(E,L,k,I){if(E.isVector4)Jt.set(E.x,E.y,E.z,E.w);else Jt.set(E,L,k,I);_t.viewport(et.copy(Jt).multiplyScalar(Xn()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,L,k,I){if(E.isVector4)Zt.set(E.x,E.y,E.z,E.w);else Zt.set(E,L,k,I);_t.scissor(ut.copy(Zt).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){_t.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){Et=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,k=!0){let I=0;if(E){let F=!1;if(B!==null){let mt=B.texture.format;F=S.has(mt)}if(F){let mt=B.texture.type,At=g.has(mt),dt=pt.getClearColor(),vt=pt.getClearAlpha(),{r:Rt,g:Vt,b:jt}=dt;if(At)f[0]=Rt,f[1]=Vt,f[2]=jt,f[3]=vt,U.clearBufferuiv(U.COLOR,0,f);else m[0]=Rt,m[1]=Vt,m[2]=jt,m[3]=vt,U.clearBufferiv(U.COLOR,0,m)}else I|=U.COLOR_BUFFER_BIT}if(L)I|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(k)I|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(I!==0)U.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),pt.dispose(),ot.dispose(),gt.dispose(),kt.dispose(),Bt.dispose(),ln.dispose(),P.dispose(),b.dispose(),rt.dispose(),ct.dispose(),at.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",pa),Lt.removeEventListener("sessionend",Mt),xn.stop()};function St(E){E.preventDefault(),py("WebGLRenderer: Context Lost."),O=!0}function It(){py("WebGLRenderer: Context Restored."),O=!1;let E=be.autoReset,L=Q.enabled,k=Q.autoUpdate,I=Q.needsUpdate,F=Q.type;Dt(),be.autoReset=E,Q.enabled=L,Q.autoUpdate=k,Q.needsUpdate=I,Q.type=F}function Wt(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bt(E){let L=E.target;L.removeEventListener("dispose",bt),ve(L)}function ve(E){cn(E),Bt.remove(E)}function cn(E){let L=Bt.get(E).programs;if(L!==void 0){if(L.forEach(function(k){at.releaseProgram(k)}),E.isShaderMaterial)at.releaseShaderCache(E)}}this.renderBufferDirect=function(E,L,k,I,F,mt){if(L===null)L=In;let At=F.isMesh&&F.matrixWorld.determinantAffine()<0,dt=sr(E,L,k,I,F);_t.setMaterial(I,At);let vt=k.index,Rt=1;if(I.wireframe===!0){if(vt=b.getWireframeAttribute(k),vt===void 0)return;Rt=2}let Vt=k.drawRange,jt=k.attributes.position,wt=Vt.start*Rt,$t=(Vt.start+Vt.count)*Rt;if(mt!==null)wt=Math.max(wt,mt.start*Rt),$t=Math.min($t,(mt.start+mt.count)*Rt);if(vt!==null)wt=Math.max(wt,0),$t=Math.min($t,vt.count);else if(jt!==void 0&&jt!==null)wt=Math.max(wt,0),$t=Math.min($t,jt.count);let Ke=$t-wt;if(Ke<0||Ke===1/0)return;rt.setup(F,I,dt,k,vt);let _e,xe=J;if(vt!==null)_e=w.get(vt),xe=q,xe.setIndex(_e);if(F.isMesh)if(I.wireframe===!0)_t.setLineWidth(I.wireframeLinewidth*Xn()),xe.setMode(U.LINES);else xe.setMode(U.TRIANGLES);else if(F.isLine){let Sn=I.linewidth;if(Sn===void 0)Sn=1;if(_t.setLineWidth(Sn*Xn()),F.isLineSegments)xe.setMode(U.LINES);else if(F.isLineLoop)xe.setMode(U.LINE_LOOP);else xe.setMode(U.LINE_STRIP)}else if(F.isPoints)xe.setMode(U.POINTS);else if(F.isSprite)xe.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(!pe.get("WEBGL_multi_draw")){let{_multiDrawStarts:Sn,_multiDrawCounts:Ct,_multiDrawCount:Pn}=F,fe=vt?w.get(vt).bytesPerElement:1,Ns=Bt.get(I).currentProgram.getUniforms();for(let bn=0;bn<Pn;bn++)Ns.setValue(U,"_gl_DrawID",bn),xe.render(Sn[bn]/fe,Ct[bn])}else xe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)xe.renderInstances(wt,Ke,F.count);else if(k.isInstancedBufferGeometry){let Sn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ct=Math.min(k.instanceCount,Sn);xe.renderInstances(wt,Ke,Ct)}else xe.render(wt,Ke)};function Ji(E,L,k,I){if(C!==null&&E.isNodeMaterial)C.setObject(I,E);if(Ye===!0)X.setState(E,k,!1);if(E.transparent===!0&&E.side===Xi&&E.forceSinglePass===!1)E.side=Jn,E.needsUpdate=!0,Ri(E,L,I),E.side=vl,E.needsUpdate=!0,Ri(E,L,I),E.side=Xi;else Ri(E,L,I)}this.compile=function(E,L,k=null){if(k===null)k=E;if(C!==null)C.renderStart(E,L,k);if(T=gt.get(k),T.init(L),y.push(T),k.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}}),E!==k)E.traverseVisible(function(F){if(F.isLight&&F.layers.test(L.layers)){if(T.pushLight(F),F.castShadow)T.pushShadow(F)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(On=this.localClippingEnabled,Ye=X.init(this.clippingPlanes,On),Ye===!0)X.setGlobalState(this.clippingPlanes,L);if(C!==null)Q.render(T.state.shadowsArray,k,L);let I=new Set;if(E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let mt=F.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let dt=mt[At];Ji(dt,k,L,F),I.add(dt)}else Ji(mt,k,L,F),I.add(mt)}),T=y.pop(),C!==null)C.renderEnd();return I},this.compileAsync=function(E,L,k=null){let I=this.compile(E,L,k);return new Promise((F)=>{function mt(){if(I.forEach(function(At){let vt=Bt.get(At).currentProgram;if(vt===void 0||vt.isReady())I.delete(At)}),I.size===0){F(E);return}setTimeout(mt,10)}if(pe.get("KHR_parallel_shader_compile")!==null)mt();else setTimeout(mt,10)})};let Cl=null;function Ud(E){if(Cl)Cl(E)}function pa(){xn.stop()}function Mt(){xn.start()}let xn=new BE;if(xn.setAnimationLoop(Ud),typeof self<"u")xn.setContext(self);this.setAnimationLoop=function(E){Cl=E,Lt.setAnimationLoop(E),E===null?xn.stop():xn.start()},Lt.addEventListener("sessionstart",pa),Lt.addEventListener("sessionend",Mt),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(C!==null)C.renderStart(E,L);let k=Lt.enabled===!0&&Lt.isPresenting===!0,I=M!==null&&(B===null||k)&&M.begin(R,B);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Lt.enabled===!0&&Lt.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Lt.cameraAutoUpdate===!0)Lt.updateCamera(L);L=Lt.getCamera()}if(E.isScene===!0)E.onBeforeRender(R,E,L,B);if(T=gt.get(E,y.length),T.init(L),T.state.textureUnits=kt.getTextureUnits(),y.push(T),wn.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)Ve.setFromArrayCamera(L);else Ft.setFromProjectionMatrix(wn,dy,L.reversedDepth);if(On=this.localClippingEnabled,Ye=X.init(this.clippingPlanes,On),x=ot.get(E,A.length),x.init(),A.push(x),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();if(At!==null)qn(At,L,-1/0,R.sortObjects)}if(qn(E,L,0,R.sortObjects),x.finish(),C!==null)C.updateLights(T.state.lightsArray);if(R.sortObjects===!0)x.sort(Et,he);if(An=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,An)pt.addToRenderList(x,E);if(this.info.autoReset===!0)this.info.reset();if(Ye===!0)X.beginShadows();let F=T.state.shadowsArray;if(Q.render(F,E,L),Ye===!0)X.endShadows();if((I&&M.hasRenderPass())===!1){let At=x.opaque,dt=x.transmissive;if(T.setupLights(),L.isArrayCamera){let vt=L.cameras;if(dt.length>0)for(let Rt=0,Vt=vt.length;Rt<Vt;Rt++){let jt=vt[Rt];un(At,dt,E,jt)}if(An)pt.render(E);for(let Rt=0,Vt=vt.length;Rt<Vt;Rt++){let jt=vt[Rt];ma(x,E,jt,jt.viewport)}}else{if(dt.length>0)un(At,dt,E,L);if(An)pt.render(E);ma(x,E,L)}}if(B!==null&&tt===0)kt.updateMultisampleRenderTarget(B),kt.updateRenderTargetMipmap(B);if(I)M.end(R);if(E.isScene===!0)E.onAfterRender(R,E,L);if(rt.resetDefaultState(),ft=-1,Y=null,y.pop(),y.length>0){if(T=y[y.length-1],kt.setTextureUnits(T.state.textureUnits),Ye===!0)X.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)x=A[A.length-1];else x=null;if(C!==null)C.renderEnd()};function qn(E,L,k,I){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(L)}else if(E.isLight){if(T.pushLight(E),E.castShadow)T.pushShadow(E)}else if(E.isSprite){let At=L.isArrayCamera?Ve:Ft;if(!E.frustumCulled||E.intersectsFrustum(At)){if(I)_n.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wn);let dt=P.update(E),vt=E.material;if(vt.visible)x.push(E,dt,vt,k,_n.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let At=L.isArrayCamera?Ve:Ft;if(!E.frustumCulled||E.intersectsFrustum(At)){let dt=P.update(E),vt=E.material;if(I){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();_n.copy(E.boundingSphere.center)}else{if(dt.boundingSphere===null)dt.computeBoundingSphere();_n.copy(dt.boundingSphere.center)}_n.applyMatrix4(E.matrixWorld).applyMatrix4(wn)}if(Array.isArray(vt)){let Rt=dt.groups;for(let Vt=0,jt=Rt.length;Vt<jt;Vt++){let wt=Rt[Vt],$t=vt[wt.materialIndex];if($t&&$t.visible)x.push(E,dt,$t,k,_n.z,wt,L)}}else if(vt.visible)x.push(E,dt,vt,k,_n.z,null,L)}}}let mt=E.children;for(let At=0,dt=mt.length;At<dt;At++)qn(mt[At],L,k,I)}function ma(E,L,k,I){let{opaque:F,transmissive:mt,transparent:At}=E;if(T.setupLightsView(k),Ye===!0)X.setGlobalState(R.clippingPlanes,k);if(I)_t.viewport(et.copy(I));if(F.length>0)Cs(F,L,k);if(mt.length>0)Cs(mt,L,k);if(At.length>0)Cs(At,L,k);_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function un(E,L,k,I){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[I.id]===void 0){let wt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[I.id]=new Yi(1,1,{generateMipmaps:!0,type:wt?Es:ls,minFilter:ja,samples:Math.max(4,Qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=T.state.transmissionRenderTarget[I.id],At=I.viewport||et;mt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),vt=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();if(R.setRenderTarget(mt),R.getClearColor(W),st=R.getClearAlpha(),st<1)R.setClearColor(16777215,0.5);if(R.clear(),An)pt.render(k);let Vt=R.toneMapping;R.toneMapping=Ms;let jt=I.viewport;if(I.viewport!==void 0)I.viewport=void 0;if(T.setupLightsView(I),Ye===!0)X.setGlobalState(R.clippingPlanes,I);if(Cs(E,k,I),kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let $t=0,Ke=L.length;$t<Ke;$t++){let _e=L[$t],{object:xe,geometry:Sn,material:Ct,group:Pn}=_e;if(Ct.side===Xi&&xe.layers.test(I.layers)){let fe=Ct.side;Ct.side=Jn,Ct.needsUpdate=!0,ir(xe,k,I,Sn,Ct,Pn),Ct.side=fe,Ct.needsUpdate=!0,wt=!0}}if(wt===!0)kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt)}if(R.setRenderTarget(dt,vt,Rt),R.setClearColor(W,st),jt!==void 0)I.viewport=jt;R.toneMapping=Vt}function Cs(E,L,k){let I=L.isScene===!0?L.overrideMaterial:null;for(let F=0,mt=E.length;F<mt;F++){let At=E[F],{object:dt,geometry:vt,group:Rt}=At,Vt=At.material;if(Vt.allowOverride===!0&&I!==null)Vt=I;if(dt.layers.test(k.layers))ir(dt,L,k,vt,Vt,Rt)}}function ir(E,L,k,I,F,mt){if(C!==null&&F.isNodeMaterial)C.setObject(E,F);if(E.onBeforeRender(R,L,k,I,F,mt),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(R,L,k,I,E,mt),F.transparent===!0&&F.side===Xi&&F.forceSinglePass===!1)F.side=Jn,F.needsUpdate=!0,R.renderBufferDirect(k,L,I,F,E,mt),F.side=vl,F.needsUpdate=!0,R.renderBufferDirect(k,L,I,F,E,mt),F.side=Xi;else R.renderBufferDirect(k,L,I,F,E,mt);E.onAfterRender(R,L,k,I,F,mt)}function ji(E){let L=0;for(let k of E)if(k.texture!==null)L++;return L}function Ri(E,L,k){if(L.isScene!==!0)L=In;let I=Bt.get(E),F=T.state.lights,mt=T.state.shadowsArray,At=F.state.version,dt=at.getParameters(E,F.state,mt,L,k,T.state.lightProbeGridArray),vt=at.getProgramCacheKey(dt),Rt=I.programs;I.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,I.fog=L.fog;let Vt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(I.envMap=ln.get(E.envMap||I.environment,Vt),I.envMapRotation=I.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Rt===void 0)E.addEventListener("dispose",bt),Rt=new Map,I.programs=Rt,I.programVariants=new Map;let jt=Rt.get(vt);if(jt!==void 0){if(I.currentProgram===jt&&I.lightsStateVersion===At)return ga(E,dt),jt}else{if(dt.uniforms=at.getUniforms(E),C!==null&&E.isNodeMaterial)C.build(E,k,dt);E.onBeforeCompile(dt,R),jt=at.acquireProgram(dt,vt),Rt.set(vt,jt),I.uniforms=dt.uniforms}let wt=I.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)wt.clippingPlanes=X.uniform;if(ga(E,dt),I.needsLights=ya(E),I.lightsStateVersion=At,I.needsLights)wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.sunLights.value=F.state.sun,wt.sunLightShadows.value=F.state.sunShadow,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.sunShadowMatrix.value=F.state.sunShadowMatrix,wt.sunShadowCascade.value=F.state.sunShadowCascade,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix;return I.numLightProbeGrids=ji(T.state.lightProbeGridArray),I.currentProgram=jt,I.uniformsList=null,jt}function Nl(E,L,k,I,F){let mt=Bt.get(E),At=mt.currentProgram.id+","+I+","+F,dt=mt.programVariants.get(At);if(dt===void 0)dt=Ri(E,L,k),mt.programVariants.set(At,dt);else mt.currentProgram=dt,mt.uniformsList=null,mt.outputColorSpace=I,mt.toneMapping=F;return dt}function to(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=Tu.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function ga(E,L){let k=Bt.get(E);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function sr(E,L,k,I,F){if(L.isScene!==!0)L=In;kt.resetTextureUnits();let mt=L.fog,At=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?L.environment:null,dt=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:le.workingColorSpace,vt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Rt=ln.get(I.envMap||At,vt),Vt=I.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,jt=!!k.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),wt=!!k.morphAttributes.position,$t=!!k.morphAttributes.normal,Ke=!!k.morphAttributes.color,_e=Ms;if(I.toneMapped){if(B===null||B.isXRRenderTarget===!0)_e=R.toneMapping}let xe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Sn=xe!==void 0?xe.length:0,Ct=Bt.get(I),Pn=T.state.lights;if(Ye===!0){if(On===!0||E!==Y){let Se=E===Y&&I.id===ft;X.setState(I,E,Se)}}let fe=!1,Ns=!1;if(I.version===Ct.__version){if(Ct.needsLights&&Ct.lightsStateVersion!==Pn.state.version)fe=!0;else if(F.isBatchedMesh&&Ct.batching===!1)fe=!0;else if(!F.isBatchedMesh&&Ct.batching===!0)fe=!0;else if(F.isBatchedMesh&&Ct.batchingColor===!0&&F._colorsTexture===null)fe=!0;else if(F.isBatchedMesh&&Ct.batchingColor===!1&&F._colorsTexture!==null)fe=!0;else if(F.isInstancedMesh&&Ct.instancing===!1)fe=!0;else if(!F.isInstancedMesh&&Ct.instancing===!0)fe=!0;else if(F.isSkinnedMesh&&Ct.skinning===!1)fe=!0;else if(!F.isSkinnedMesh&&Ct.skinning===!0)fe=!0;else if(F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null)fe=!0;else if(F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null)fe=!0;else if(F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null)fe=!0;else if(F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null)fe=!0;else if(Ct.envMap!==Rt)fe=!0;else if(I.fog===!0&&Ct.fog!==mt)fe=!0;else if(Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==X.numPlanes||Ct.numIntersection!==X.numIntersection))fe=!0;else if(Ct.vertexAlphas!==Vt)fe=!0;else if(Ct.vertexTangents!==jt)fe=!0;else if(Ct.morphTargets!==wt)fe=!0;else if(Ct.morphNormals!==$t)fe=!0;else if(Ct.morphColors!==Ke)fe=!0;else if(Ct.morphTargetsCount!==Sn)fe=!0;else if(Ct.numLightProbeGrids!==ji(T.state.lightProbeGridArray))fe=!0;else if(Ct.outputColorSpace!==dt||Ct.toneMapping!==_e)Ns=!0}else fe=!0,Ct.__version=I.version;let bn=Ct.currentProgram;if(fe===!0||Ns===!0){if(bn=Ns===!0?Nl(I,L,F,dt,_e):Ri(I,L,F),C&&I.isNodeMaterial)C.onUpdateProgram(I,bn,Ct)}let ar=!1,cs=!1,us=!1,re=bn.getUniforms(),Me=Ct.uniforms;if(_t.useProgram(bn.program))ar=!0,cs=!0,us=!0;if(I.id!==ft)ft=I.id,cs=!0;if(ar||Y!==E){if(_t.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();re.setValue(U,"projectionMatrix",E.projectionMatrix),re.setValue(U,"viewMatrix",E.matrixWorldInverse);let sn=re.map.cameraPosition;if(sn!==void 0)sn.setValue(U,We.setFromMatrixPosition(E.matrixWorld));if(Qe.logarithmicDepthBuffer)re.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)re.setValue(U,"isOrthographic",E.isOrthographicCamera===!0);if(Y!==E)Y=E,cs=!0,us=!0}if(Ct.needsLights){if(Pn.state.sunShadowMap.length>0)re.setValue(U,"sunShadowMap",Pn.state.sunShadowMap,kt);if(Pn.state.directionalShadowMap.length>0)re.setValue(U,"directionalShadowMap",Pn.state.directionalShadowMap,kt);if(Pn.state.spotShadowMap.length>0)re.setValue(U,"spotShadowMap",Pn.state.spotShadowMap,kt);if(Pn.state.pointShadowMap.length>0)re.setValue(U,"pointShadowMap",Pn.state.pointShadowMap,kt)}if(F.isSkinnedMesh){re.setOptional(U,F,"bindMatrix"),re.setOptional(U,F,"bindMatrixInverse");let Se=F.skeleton;if(Se){if(Se.boneTexture===null)Se.computeBoneTexture();re.setValue(U,"boneTexture",Se.boneTexture,kt)}}if(F.isBatchedMesh){if(re.setOptional(U,F,"batchingTexture"),re.setValue(U,"batchingTexture",F._matricesTexture,kt),re.setOptional(U,F,"batchingIdTexture"),re.setValue(U,"batchingIdTexture",F._indirectTexture,kt),re.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null)re.setValue(U,"batchingColorTexture",F._colorsTexture,kt)}let Rn=k.morphAttributes;if(Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)D.update(F,k,bn);if(cs||Ct.receiveShadow!==F.receiveShadow)Ct.receiveShadow=F.receiveShadow,re.setValue(U,"receiveShadow",F.receiveShadow);if((I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&L.environment!==null)Me.envMapIntensity.value=L.environmentIntensity;if(Me.dfgLUT!==void 0)Me.dfgLUT.value=HL();if(cs){if(re.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights)eo(Me,us);if(mt&&I.fog===!0)it.refreshFogUniforms(Me,mt);if(it.refreshMaterialUniforms(Me,I,Nt,Pt,T.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Se=_,sn=0;for(let Ci of T.state.lightProbeGridArray){if(Ci.texture===null)continue;Se.textures[sn]=Ci.texture,Se.min[sn]=Ci.boundingBox.min,Se.max[sn]=Ci.boundingBox.max,Se.resolution[sn]=Ci.resolution,sn++}for(let Ci in Se)Se[Ci].length=sn;Me.probesSH.value=Se.textures,Me.probesMin.value=Se.min,Me.probesMax.value=Se.max,Me.probesResolution.value=Se.resolution}Tu.upload(U,to(Ct),Me,kt)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0)Tu.upload(U,to(Ct),Me,kt),I.uniformsNeedUpdate=!1;if(I.isSpriteMaterial)re.setValue(U,"center",F.center);if(re.setValue(U,"modelViewMatrix",F.modelViewMatrix),re.setValue(U,"normalMatrix",F.normalMatrix),re.setValue(U,"modelMatrix",F.matrixWorld),I.uniformsGroups!==void 0){let Se=I.uniformsGroups;for(let sn=0,Ci=Se.length;sn<Ci;sn++){let rr=Se[sn];ct.update(rr,bn),ct.bind(rr,bn)}}return bn}function eo(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function ya(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,L,k){let I=Bt.get(E);if(I.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1)I.__useRenderToTexture=!1;Bt.get(E.texture).__webglTexture=L,Bt.get(E.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:k,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let k=Bt.get(E);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,k=0){B=E,K=L,tt=k;let I=null,F=!1,mt=!1;if(E){let dt=Bt.get(E);if(dt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(E.viewport),ut.copy(E.scissor),ht=E.scissorTest,_t.viewport(et),_t.scissor(ut),_t.setScissorTest(ht),ft=-1;return}else if(dt.__webglFramebuffer===void 0)kt.setupRenderTarget(E);else if(dt.__hasExternalTextures)kt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Vt=E.depthTexture;if(dt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(E)}}let vt=E.texture;if(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)mt=!0;let Rt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Rt[L]))I=Rt[L][k];else I=Rt[L];F=!0}else if(E.samples>0&&kt.useMultisampledRTT(E)===!1)I=Bt.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Rt))I=Rt[k];else I=Rt;et.copy(E.viewport),ut.copy(E.scissor),ht=E.scissorTest}else et.copy(Jt).multiplyScalar(Nt).floor(),ut.copy(Zt).multiplyScalar(Nt).floor(),ht=Ne;if(k!==0)I=H;if(_t.bindFramebuffer(U.FRAMEBUFFER,I))_t.drawBuffers(E,I);if(_t.viewport(et),_t.scissor(ut),_t.setScissorTest(ht),F){let dt=Bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,dt.__webglTexture,k)}else if(mt){let dt=L;for(let vt=0;vt<E.textures.length;vt++){let Rt=Bt.get(E.textures[vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+vt,Rt.__webglTexture,k,dt)}}else if(E!==null&&k!==0){let dt=Bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,k)}ft=-1};function $i(E){let L=Bt.get(E);if(L.__readFormat!==E.format||L.__readType!==E.type)L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=Qe.textureFormatReadable(E.format),L.__typeReadable=Qe.textureTypeReadable(E.type);return L}if(this.readRenderTargetPixels=function(E,L,k,I,F,mt,At,dt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0){if(vt=vt[At],Array.isArray(vt))vt=vt[0]}if(vt){_t.bindFramebuffer(U.FRAMEBUFFER,vt);try{let Rt=E.textures[dt],{format:Vt,type:jt}=Rt;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+dt);let wt=$i(Rt);if(wt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=E.width-I&&(k>=0&&k<=E.height-F))U.readPixels(L,k,I,F,j.convert(Vt),j.convert(jt),mt)}finally{let Rt=B!==null?Bt.get(B).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,L,k,I,F,mt,At,dt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0){if(vt=vt[At],Array.isArray(vt))vt=vt[0]}if(vt)if(L>=0&&L<=E.width-I&&(k>=0&&k<=E.height-F)){_t.bindFramebuffer(U.FRAMEBUFFER,vt);let Rt=E.textures[dt],{format:Vt,type:jt}=Rt;if(E.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+dt);let wt=$i(Rt);if(wt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(L,k,I,F,j.convert(Vt),j.convert(jt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ke=B!==null?Bt.get(B).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Ke);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await aE(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($t),U.deleteSync(_e),mt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,k=0){let I=Math.pow(2,-k),F=Math.floor(E.image.width*I),mt=Math.floor(E.image.height*I),At=L!==null?L.x:0,dt=L!==null?L.y:0;kt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,k,0,0,At,dt,F,mt),_t.unbindTexture()},this.copyTextureToTexture=function(E,L,k=null,I=null,F=0,mt=0){let At,dt,vt,Rt,Vt,jt,wt,$t,Ke,_e=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(k!==null)At=k.max.x-k.min.x,dt=k.max.y-k.min.y,vt=k.isBox3?k.max.z-k.min.z:1,Rt=k.min.x,Vt=k.min.y,jt=k.isBox3?k.min.z:0;else{let re=Math.pow(2,-F);if(At=Math.floor(_e.width*re),dt=Math.floor(_e.height*re),E.isDataArrayTexture)vt=_e.depth;else if(E.isData3DTexture)vt=Math.floor(_e.depth*re);else vt=1;Rt=0,Vt=0,jt=0}if(I!==null)wt=I.x,$t=I.y,Ke=I.z;else wt=0,$t=0,Ke=0;let xe=j.convert(L.format),Sn=j.convert(L.type),Ct;if(L.isData3DTexture)kt.setTexture3D(L,0),Ct=U.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)kt.setTexture2DArray(L,0),Ct=U.TEXTURE_2D_ARRAY;else kt.setTexture2D(L,0),Ct=U.TEXTURE_2D;_t.activeTexture(U.TEXTURE0),_t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),_t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_t.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Pn=_t.getParameter(U.UNPACK_ROW_LENGTH),fe=_t.getParameter(U.UNPACK_IMAGE_HEIGHT),Ns=_t.getParameter(U.UNPACK_SKIP_PIXELS),bn=_t.getParameter(U.UNPACK_SKIP_ROWS),ar=_t.getParameter(U.UNPACK_SKIP_IMAGES);_t.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),_t.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let cs=E.isDataArrayTexture||E.isData3DTexture,us=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let re=Bt.get(E),Me=Bt.get(L),Rn=Bt.get(re.__renderTarget),Se=Bt.get(Me.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let sn=0;sn<vt;sn++){if(cs)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,F,jt+sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(L).__webglTexture,mt,Ke+sn);U.blitFramebuffer(Rt,Vt,Rt+At,Vt+dt,wt,$t,wt+At,$t+dt,U.DEPTH_BUFFER_BIT,U.NEAREST)}_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||Bt.has(E)){let re=Bt.get(E),Me=Bt.get(L);_t.bindFramebuffer(U.READ_FRAMEBUFFER,G),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let Rn=0;Rn<vt;Rn++){if(cs)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,re.__webglTexture,F,jt+Rn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,re.__webglTexture,F);if(us)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,mt,Ke+Rn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,mt);if(F!==0)U.blitFramebuffer(Rt,Vt,Rt+At,Vt+dt,wt,$t,wt+At,$t+dt,U.COLOR_BUFFER_BIT,U.NEAREST);else if(us)U.copyTexSubImage3D(Ct,mt,wt,$t,Ke+Rn,Rt,Vt,At,dt);else U.copyTexSubImage2D(Ct,mt,wt,$t,Rt,Vt,At,dt)}_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(us)if(E.isDataTexture||E.isData3DTexture)U.texSubImage3D(Ct,mt,wt,$t,Ke,At,dt,vt,xe,Sn,_e.data);else if(L.isCompressedArrayTexture)U.compressedTexSubImage3D(Ct,mt,wt,$t,Ke,At,dt,vt,xe,_e.data);else U.texSubImage3D(Ct,mt,wt,$t,Ke,At,dt,vt,xe,Sn,_e);else if(E.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,mt,wt,$t,At,dt,xe,Sn,_e.data);else if(E.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,mt,wt,$t,_e.width,_e.height,xe,_e.data);else U.texSubImage2D(U.TEXTURE_2D,mt,wt,$t,At,dt,xe,Sn,_e);if(_t.pixelStorei(U.UNPACK_ROW_LENGTH,Pn),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Ns),_t.pixelStorei(U.UNPACK_SKIP_ROWS,bn),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,ar),mt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)U.generateMipmap(Ct);_t.unbindTexture()},this.initRenderTarget=function(E){if(Bt.get(E).__webglFramebuffer===void 0)kt.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)kt.setTextureCube(E,0);else if(E.isData3DTexture)kt.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)kt.setTexture2DArray(E,0);else kt.setTexture2D(E,0);_t.unbindTexture()},this.resetState=function(){K=0,tt=0,B=null,_t.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dy}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class Wy extends Ml{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new en;t.deleteAttribute("uv");let e=new Zi({side:Jn}),n=new Zi,i=new Tl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Gt(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new fd(t,n,6),r=new on;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-0.754,-0.758),r.rotation.set(0,0.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,0.857,7.803),r.rotation.set(0,0.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,0.018,6.124),r.rotation.set(0,0.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-0.756,-2.621),r.rotation.set(0,-0.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-0.369,-5.547),r.rotation.set(0,0.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);let o=new Gt(t,Rl(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let l=new Gt(t,Rl(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Gt(t,Rl(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new Gt(t,Rl(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new Gt(t,Rl(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new Gt(t,Rl(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Rl(t){return new _d({color:0,emissive:16777215,emissiveIntensity:t})}var Xy=c_();function ae(t,e=0.65,n=0.05,i=0,s=0){return new Zi({color:t,roughness:e,metalness:n,emissive:i,emissiveIntensity:s})}function yn(t,e,n,i,s=0,a=0,r=0){let o=new Gt(new en(t,e,n),i);return o.position.set(s,a,r),o}function $n(t,e,n,i,s=0,a=0,r=0,o=14){let l=new Gt(new Zr(t,e,n,o),i);return l.position.set(s,a,r),l}function Wn(t,e,n=0,i=0,s=0,a=20,r=16){let o=new Gt(new fa(t,a,r),e);return o.position.set(n,i,s),o}function $r(t,e,n,i=0,s=0,a=0,r=16){let o=new Gt(new nr(t,e,r),n);return o.position.set(i,s,a),o}function GL(){let t=new tn,e=ae(10117668,0.75,0),n=ae(7291669,0.8,0),i=ae(16722541,0.55,0);t.add(yn(3.4,0.35,3.1,e,0,0,0)),t.add(yn(3,0.28,2.7,i,0,0.3,0)),t.add(yn(3.4,3.6,0.35,e,0,1.95,-1.45)),t.add(yn(2.7,0.5,0.2,n,0,2.9,-1.28)),t.add(yn(2.7,0.5,0.2,n,0,1.9,-1.28));for(let s of[-1.45,1.45])for(let a of[-1.3,1.3])t.add($n(0.14,0.11,2.4,n,s,-1.35,a,10));return t.position.y=0.4,t}function kL(){let t=new tn,e=ae(16054267,0.95,0),n=ae(13358822,0.95,0),i=ae(9418457,0.6,0),s=ae(1053468,0.4,0),a=Wn(1.85,e,0,0,0);a.scale.set(1,1.2,0.92),t.add(a);let r=Wn(1.25,n,0,-0.35,0.95);r.scale.set(1,1.15,0.55),t.add(r),t.add(Wn(1.12,e,0,2.55,0));let o=Wn(0.55,i,0,2.3,0.85);o.scale.set(1.15,0.75,0.8),t.add(o),t.add(Wn(0.13,s,-0.38,2.78,0.98)),t.add(Wn(0.13,s,0.38,2.78,0.98)),t.add(yn(0.34,0.1,0.1,s,0,2.18,1.32));for(let l of[-1,1]){let c=$r(0.22,0.85,ae(14272931,0.7,0),l*0.82,3.55,0);c.rotation.z=-l*0.5,t.add(c);let h=$n(0.42,0.34,2.7,e,l*2.05,0.35,0.1);h.rotation.z=l*0.5,t.add(h),t.add(Wn(0.48,i,l*2.75,-0.75,0.15));let d=$n(0.5,0.42,1.5,e,l*0.85,-2.35,0);t.add(d),t.add(yn(0.95,0.42,1.5,i,l*0.85,-3.05,0.3))}return t}function VL(){let t=new tn,e=ae(1317422,0.35,0.55),n=ae(1976906,0.3,0.6),i=ae(16756768,0.3,0.9),s=ae(731955,0.4,0.2,58879,1.4);t.add(yn(4.6,0.55,4.6,e,0,0,0)),t.add(yn(3.7,0.22,3.7,n,0,0.38,0)),t.add(yn(2.2,0.1,0.7,s,0,0.52,0.6)),t.add(yn(1.4,0.1,0.45,s,0,0.52,-0.55)),t.add(Wn(0.16,i,-1.85,0.52,-1.85,10,8));for(let a=0;a<6;a++){let r=-2+a*0.8;t.add(yn(0.34,0.3,0.9,i,r,-0.05,2.65)),t.add(yn(0.34,0.3,0.9,i,r,-0.05,-2.65)),t.add(yn(0.9,0.3,0.34,i,2.65,-0.05,r)),t.add(yn(0.9,0.3,0.34,i,-2.65,-0.05,r))}return t.rotation.x=0.5,t}function WL(){let t=new tn,e=ae(16765471,0.5,0),n=ae(16103424,0.55,0),i=new Gt(new ws(2.3,0.62,14,28,Math.PI*0.95),e);i.rotation.z=Math.PI*0.78,t.add(i);let s=new Gt(new ws(2.3,0.4,12,24,Math.PI*0.9),n);s.rotation.z=Math.PI*0.8,s.position.z=0.35,s.scale.setScalar(0.92),t.add(s);let a=$r(0.3,0.8,ae(5978650,0.8,0),2.55,1.15,0);a.rotation.z=-0.9,t.add(a);let r=$n(0.16,0.22,0.8,ae(8034862,0.8,0),-2.3,1.35,0,8);return r.rotation.z=0.7,t.add(r),t}function XL(){let t=new tn,e=ae(15922681,0.35,0.25),n=ae(15086377,0.45,0.1),i=ae(731955,0.15,0.4,58879,1.2),s=$n(0.95,0.95,3.6,e,0,0,0,22);t.add(s),t.add($r(0.95,1.7,n,0,2.65,0,22));let a=Wn(0.42,i,0,1.05,0.82,16,12);a.scale.set(1,1,0.45),t.add(a),t.add($n(0.97,0.97,0.5,n,0,-1.55,0,22));for(let o=0;o<3;o++){let l=o/3*Math.PI*2,c=yn(0.18,1.5,1,n,Math.sin(l)*1.15,-1.7,Math.cos(l)*1.15);c.rotation.y=l,t.add(c)}let r=$r(0.55,1.5,ae(16742912,0.5,0,16734720,1.6),0,-2.9,0);return r.rotation.x=Math.PI,t.add(r),t.rotation.z=0.7,t.rotation.x=0.25,t}function qL(){let t=new tn,e=ae(2071893,0.8,0),n=ae(1540678,0.8,0);t.add($n(0.85,0.95,4.6,e,0,0.4,0,16)),t.add(Wn(0.85,e,0,2.7,0,16,12));for(let i of[-1,1]){let s=$n(0.36,0.36,1.9,n,i*1.65,1.15,0,12);t.add(s);let a=$n(0.36,0.36,1,n,i*1.2,0.35,0,12);a.rotation.z=Math.PI/2,t.add(a),t.add(Wn(0.36,n,i*1.65,2.1,0,12,10))}return t.add(Wn(0.3,ae(16740261,0.6,0),0,3.35,0,12,10)),t.add(yn(1.7,0.5,1.7,ae(11818285,0.85,0),0,-2.05,0)),t}function YL(){let t=new tn,e=ae(3817810,0.5,0.4),n=ae(404019,0.2,0.2,58879,1.1);t.add(yn(4.4,3.3,2.4,e,0,0,0)),t.add(yn(3.1,2.3,0.15,n,-0.35,0.1,1.25));for(let i of[0.75,0.05]){let s=$n(0.2,0.2,0.25,ae(14147305,0.4,0.5),1.65,i,1.2,14);s.rotation.x=Math.PI/2,t.add(s)}for(let i of[-1,1]){let s=$n(0.045,0.045,3,ae(12174548,0.3,0.9),i*0.8,2.9,0,8);s.rotation.z=-i*0.55,t.add(s),t.add($n(0.09,0.09,1,e,i*1.5,-2.05,0,8))}return t}function ZL(){let t=new tn,e=ae(43205,0.3,0.1),n=ae(3809552,0.35,0),i=new Gt(new Zr(1.45,1.15,2.9,24,1,!0),e);t.add(i),t.add($n(1.15,1.15,0.2,e,0,-1.4,0,24));let s=$n(1.38,1.38,0.08,n,0,1.32,0,24);t.add(s);let a=new Gt(new ws(0.95,0.22,12,24,Math.PI),e);a.position.set(1.55,0,0),a.rotation.z=-Math.PI/2,t.add(a);let r=new Gt(new ws(0.4,0.07,8,20,Math.PI*1.3),ae(16777215,0.5,0,16777215,0.5));return r.position.set(-0.3,2.1,0),r.rotation.z=0.6,t.add(r),t}function QL(){let t=new tn,e=ae(16764703,0.55,0),n=ae(16742912,0.55,0),i=ae(1053468,0.4,0),s=Wn(1.6,e,0,0,0);s.scale.set(1.15,0.9,1.3),t.add(s),t.add(Wn(0.95,e,0,1.45,0.95));let a=$r(0.42,0.85,n,0,1.3,1.95);a.rotation.x=Math.PI/2,a.scale.set(1.35,1,0.55),t.add(a),t.add(Wn(0.11,i,-0.36,1.72,1.68,10,8)),t.add(Wn(0.11,i,0.36,1.72,1.68,10,8));let r=$r(0.55,1.1,e,0,0.55,-1.85);r.rotation.x=-Math.PI/2.6,t.add(r);let o=Wn(0.8,ae(16103424,0.6,0),-1.55,0.15,-0.1);o.scale.set(0.35,0.7,1.1),t.add(o);let l=o.clone();return l.position.x=1.55,t.add(l),t}function KL(){let t=new tn,e=ae(16734751,0.6,0),n=ae(16119802,0.5,0);return t.add(yn(2.6,0.3,2.6,e,0,-1.85,0)),t.add($r(1.15,3.9,e,0,0.25,0,22)),t.add($n(0.62,0.78,0.7,n,0,0.35,0,22)),t.add($n(0.88,1,0.55,n,0,-0.95,0,22)),t}var Nd=[{label:"Giant Chair",radius:2.5,build:GL},{label:"Yeti",radius:2.7,build:kL},{label:"Mega Semiconductor",radius:2.9,build:VL},{label:"Giant Banana",radius:2.6,build:WL},{label:"Rocket",radius:2.4,build:XL},{label:"Saguaro Cactus",radius:2.4,build:qL},{label:"Retro TV",radius:2.8,build:YL},{label:"Coffee Mug",radius:2.3,build:ZL},{label:"Rubber Duck",radius:2.5,build:QL},{label:"Traffic Cone",radius:2.2,build:KL}];var nn={x:12.5,yMin:0.4,yMax:12.2},vn=6.3,JL=500,Au=-215,Be=(t,e,n)=>Math.min(n,Math.max(e,t)),Ki=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),iT=()=>Math.random()+Math.random()-1,sT="minefield-flyer:best-score";function Ld(){try{let t=window.localStorage.getItem(sT),e=t==null?0:Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function qy(t){let e=Math.max(Ld(),Math.floor(t));try{if(e>0)window.localStorage.setItem(sT,String(e))}catch{}return e}class Yy{value;vel=0;constructor(t){this.value=t}snap(t){this.value=t,this.vel=0}update(t,e,n){let i=2/Math.max(e,0.0001),s=i*n,a=1/(1+s+0.48*s*s+0.235*s*s*s),r=this.value-t,o=(this.vel+i*r)*n;return this.vel=(this.vel-i*o)*a,this.value=t+(r+o)*a,this.value}}function Dd({label:t,glyph:e,onPress:n,onRelease:i}){let s=Ds(!1),a=()=>{if(s.current)return;s.current=!0,n()},r=()=>{if(!s.current)return;s.current=!1,i()};return Ot("button",{type:"button","aria-label":t,className:"flex h-14 items-center justify-center border border-[#00e5ff]/40 bg-[#0e1226]/70 text-lg text-[#00e5ff] [touch-action:none] active:bg-[#00e5ff]/30",onPointerDown:(o)=>{o.preventDefault();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}a()},onPointerUp:r,onPointerCancel:r,onLostPointerCapture:r,onTouchStart:a,onTouchEnd:r,onTouchCancel:r,onContextMenu:(o)=>o.preventDefault(),children:e})}function jL(){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");if(e){let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(0.4,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new gd(t)}function aT(){let[t,e]=Fn("ready"),[n,i]=Fn({score:0,section:1,speed:0,distance:0}),[s,a]=Fn(""),[r,o]=Fn(null),[l,c]=Fn(0),[h,d]=Fn(!1),[u,p]=Fn(!1),[v,S]=Fn(""),[g,f]=Fn(null),m=Ds(null),_=Ds("ready");_.current=t;let x=Ds(!1);x.current=u;let[T,A]=Fn(()=>Ld()),y=tp({queryKey:["scores"],queryFn:()=>Xy.getScores({}),retry:!1}),M=Math.max(y.data?.best??0,T),R=y.data?.top??[],O=y.data?.best??0;mi(()=>{if(O>T)A(qy(O))},[O,T]);let C=ep({mutationFn:async(ht)=>await Xy.submitScore(ht),onSuccess:(ht,W)=>{let st=Math.max(T,Ld());A(qy(Math.max(W.score,ht.best))),f({score:W.score,distance:W.distance,section:W.section,isBest:ht.isBest&&W.score>st})},onError:(ht,W)=>{let st=Math.max(Ld(),T,y.data?.best??0);A(qy(W.score)),f({score:W.score,distance:W.distance,section:W.section,isBest:W.score>st})}}),H=Ds(C.mutate);H.current=C.mutate;let G=Ds({keys:new Set,btn:{left:!1,right:!1,up:!1,down:!1},nudgeX:0,nudgeY:0,dragVX:0,dragVY:0,mouseTarget:null,mode:"keys"}),N=Ds(null),K=()=>N.current?.start(),tt=()=>N.current?.togglePause(),B=(ht,W)=>{G.current.btn[ht]=W},ft=(ht,W)=>{G.current.nudgeX+=ht,G.current.nudgeY+=W},Y=(ht)=>{if(G.current.mode="keys",B(ht,!0),ht==="left")ft(-1.8,0),G.current.dragVX-=6;if(ht==="right")ft(1.8,0),G.current.dragVX+=6;if(ht==="up")ft(0,1.8),G.current.dragVY+=6;if(ht==="down")ft(0,-1.8),G.current.dragVY-=6};mi(()=>{let ht=m.current;if(!ht)return;let W=ht,st;try{st=new Vy({antialias:!0,powerPreference:"high-performance"})}catch(Z){S("WebGL could not start on this device.");return}st.setPixelRatio(Math.min(window.devicePixelRatio,2)),st.toneMapping=lu,st.toneMappingExposure=1.12,st.shadowMap.enabled=!1,W.appendChild(st.domElement),st.domElement.style.display="block",st.domElement.style.width="100%",st.domElement.style.height="100%",st.domElement.style.touchAction="none";let yt=new Ml;yt.background=new Kt(329231),yt.fog=new pu(329231,0.0105);let Pt=new wl(st);yt.environment=Pt.fromScene(new Wy,0.04).texture;let Nt=new ai(72,1,0.1,700),Et=new tn;Et.add(Nt),yt.add(Et);let he=15;Et.position.set(0,vn+1.6,he),yt.add(new Ed(8952251,0.85));let Jt=new Su(16777215,1.7);Jt.position.set(6,12,8),yt.add(Jt);let Zt=new Su(58879,0.7);Zt.position.set(-8,4,-10),yt.add(Zt);let Ne=new Tl(12577279,26,55,1.6);Ne.position.set(0,1.5,-6),Et.add(Ne);let Ft=new tn,Ve=new Zi({color:4876456,roughness:0.38,metalness:0.65,emissive:1715277,emissiveIntensity:0.85}),Ye=new Zi({color:3032176,roughness:0.45,metalness:0.65,emissive:1056570,emissiveIntensity:0.8}),On=new Ai({color:58879}),wn=new Gt(new nr(0.52,3.6,8),Ve);wn.rotation.x=-Math.PI/2,wn.scale.y=1,wn.scale.x=1,Ft.add(wn);let We=new Gt(new fa(0.34,16,12),new Zi({color:928317,roughness:0.15,metalness:0.4,emissive:22635,emissiveIntensity:0.7}));We.scale.set(0.85,0.62,1.7),We.position.set(0,0.3,0.35),Ft.add(We);let _n=new Gt(new en(0.09,0.05,1.9),On);_n.position.set(0,0.34,-0.55),Ft.add(_n);for(let Z of[-1,1]){let V=new Gt(new en(1.95,0.09,1.2),Ve);V.position.set(Z*1.12,-0.06,0.72),V.rotation.y=-Z*0.38,V.rotation.z=Z*0.08,Ft.add(V);let xt=new Gt(new en(1.75,0.06,0.2),On);xt.position.set(Z*1.12,0.02,0.95),xt.rotation.y=-Z*0.38,Ft.add(xt);let Ht=new Gt(new en(0.34,0.11,0.24),new Ai({color:Z<0?16722541:58879}));Ht.position.set(Z*1.98,0.06,1.32),Ft.add(Ht);let Ut=new Gt(new en(0.07,0.55,0.6),Ye);Ut.position.set(Z*0.32,0.32,1.35),Ut.rotation.z=-Z*0.35,Ft.add(Ut)}let In=new Gt(new vu(0.44,8),Ye);In.position.set(0,0,1.81),Ft.add(In);let An=new Gt(new fa(0.24,14,10),new Ai({color:10219263,transparent:!0,opacity:0.95}));An.position.set(0,0,1.86),Ft.add(An);let Xn=new Gt(new nr(0.27,1.7,12,1,!0),new Ai({color:47321,transparent:!0,opacity:0.34,blending:ou,depthWrite:!1,side:Xi}));Xn.rotation.x=Math.PI/2,Xn.position.set(0,0,2.55),Ft.add(Xn),Ft.position.set(0,5.5,0),Ft.scale.setScalar(1.05),yt.add(Ft);let U=new tn;U.position.set(0,vn,0),yt.add(U);function ri(Z,V){let xt=[];for(let Ut=-18;Ut<=18;Ut+=2)xt.push(Ut,0,8,Ut,0,-420);for(let Ut=8;Ut>=-420;Ut-=2)xt.push(-18,0,Ut,18,0,Ut);let Ht=new Un;return Ht.setAttribute("position",new pi(new Float32Array(xt),3)),new pd(Ht,new gu({color:Z,transparent:!0,opacity:V}))}let pe=ri(1788531,0.55);pe.position.y=-2.6-vn,U.add(pe);let Qe=ri(5709629,0.4);Qe.position.y=15.4-vn,U.add(Qe);let _t=new Ai({color:949657});for(let Z of[-1,1]){let V=new Gt(new en(0.28,0.28,450),_t);V.position.set(Z*14.6,-2.4-vn,-217),U.add(V);let xt=new Gt(new en(0.22,0.22,450),_t);xt.position.set(Z*14.6,15.2-vn,-217),U.add(xt)}let be=jL(),Bt=700,kt=new Float32Array(Bt*3);for(let Z=0;Z<Bt;Z++)kt[Z*3]=(Math.random()-0.5)*220,kt[Z*3+1]=Math.random()*90-15,kt[Z*3+2]=-Math.random()*420+6;let ln=new Un;ln.setAttribute("position",new pi(kt,3));let w=new yu(ln,new El({size:0.85,map:be,transparent:!0,opacity:0.9,depthWrite:!1,color:14677247}));yt.add(w);let b=[],P=new Ai({color:58879}),at=new Ai({color:16756768});function it(Z,V){let xt=new tn,Ht=V?at:P,Ut=V?0.55:0.3,ee=new Gt(new en(29.6,Ut,Ut),Ht);ee.position.y=8.55;let Ue=new Gt(new en(29.6,Ut,Ut),Ht);Ue.position.y=-8.55;let Oe=new Gt(new en(Ut,17.4,Ut),Ht);Oe.position.x=-14.8;let Ee=new Gt(new en(Ut,17.4,Ut),Ht);return Ee.position.x=14.8,xt.add(ee,Ue,Oe,Ee),xt.position.set(0,6.4-vn,Z),U.add(xt),{group:xt,passed:!1}}for(let Z=0;Z<7;Z++)b.push(it(-40-Z*55,Z===3));let ot=[],gt=new fa(1,10,8);function X(Z,V,xt){let Ht=Math.abs(xt)/Math.max(xn,1),Ut=$i*Math.sin(ya+E*Ht),ee=Z,Ue=V-vn,Oe=Math.cos(-Ut),Ee=Math.sin(-Ut);return{ax:ee*Oe-Ue*Ee,ay:ee*Ee+Ue*Oe}}function Q(Z,V){let xt=V?.hunter??!1,Ht=Math.floor(Math.random()*Nd.length),Ut=Nd[Ht]??Nd[0];if(!Ut)return;let ee=Ut.build(),Ue=[];ee.traverse((Yn)=>{if(Yn instanceof Gt)(Array.isArray(Yn.material)?Yn.material:[Yn.material]).forEach((lr)=>{if(lr instanceof Zi)lr.transparent=!0,lr.opacity=0,Ue.push(lr)})});let Oe=xt?1:0.85+Math.random()*0.45,Ee,hn,va=0,Ll=0;if(xt){let Yn=Math.random()*Math.PI*2;va=Be(Mt.x+Math.cos(Yn)*7,-nn.x,nn.x),Ll=Be(Mt.y+Math.sin(Yn)*7,nn.yMin,nn.yMax),Ee=va,hn=Ll-vn}else if(V?.targetX!==void 0&&V?.targetY!==void 0){let Yn=X(Be(V.targetX,-10.5,10.5),Be(V.targetY,1.2,11),Z);Ee=Yn.ax,hn=Yn.ay}else{Ee=(Math.random()*2-1)*10.5,hn=1.2+Math.random()*9.8-vn;let Yn=ot[ot.length-1];if(Yn&&Math.abs(Yn.ax-Ee)<4.5&&Math.abs(Yn.ay-hn)<4.5)Ee=Ee>0?Ee-7:Ee+7}ee.position.set(Ee,vn+hn,Z),ee.rotation.y=Math.random()*Math.PI*2,ee.scale.setScalar(0.15),yt.add(ee);let or=new Gt(gt,new Ai({color:xt?16722474:58879,wireframe:!0,transparent:!0,opacity:0.85}));or.scale.setScalar(Ut.radius*1.25),or.position.copy(ee.position),yt.add(or);let Ul=new Gt(new ws(Ut.radius*1.45,xt?0.11:0.06,8,40),new Ai({color:xt?16722474:16722541,transparent:!0,opacity:0.8}));if(Ul.position.copy(ee.position),yt.add(Ul),ot.push({group:ee,wire:or,ring:Ul,mats:Ue,t:0,radius:Ut.radius*Oe,label:xt?"HUNTER":Ut.label,passed:!1,spin:(Math.random()-0.5)*0.5,baseScale:Oe,wobbleSeed:Math.random()*100,ax:Ee,ay:hn,hunter:xt,hx:va,hy:Ll,hvx:0,hvy:0}),o({label:xt?"HUNTER — MOVE!":Ut.label.toUpperCase(),key:Date.now()+Math.random(),hunter:xt}),xt)cn();else ve()}function pt(Z){let V=Math.max(3.2,7.5-un*0.55),xt=Mt.x+iT()*V,Ht=Mt.y+iT()*V;if(Q(Z,{targetX:xt,targetY:Ht}),un>=2&&Math.random()<0.3+un*0.02){let Ut=Math.random()*Math.PI*2,ee=6.5+Math.random()*2.5;Q(Z-6,{targetX:xt+Math.cos(Ut)*ee,targetY:Ht+Math.sin(Ut)*ee})}}function D(Z){yt.remove(Z.group),yt.remove(Z.wire),yt.remove(Z.ring),Z.group.traverse((V)=>{if(V instanceof Gt)V.geometry.dispose(),(Array.isArray(V.material)?V.material:[V.material]).forEach((Ht)=>Ht.dispose())}),Z.wire.material.dispose(),Z.ring.material.dispose(),Z.ring.geometry.dispose()}let J=[];function q(Z,V){let Ht=new Float32Array(390),Ut=new Float32Array(390);for(let Oe=0;Oe<130;Oe++){Ht[Oe*3]=Z.x,Ht[Oe*3+1]=Z.y,Ht[Oe*3+2]=Z.z;let Ee=Math.random()*Math.PI*2,hn=Math.acos(2*Math.random()-1),va=6+Math.random()*16;Ut[Oe*3]=Math.sin(hn)*Math.cos(Ee)*va,Ut[Oe*3+1]=Math.sin(hn)*Math.sin(Ee)*va,Ut[Oe*3+2]=Math.cos(hn)*va}let ee=new Un;ee.setAttribute("position",new pi(Ht,3));let Ue=new yu(ee,new El({size:0.55,map:be,transparent:!0,opacity:1,depthWrite:!1,color:V}));yt.add(Ue),J.push({points:Ue,vel:Ut,life:1})}let j=null,rt=null,ct=null,Dt=null;function Lt(){try{if(!j){let Z=window.AudioContext||window.webkitAudioContext;if(!Z)return;j=new Z,rt=j.createGain(),rt.gain.value=x.current?0:0.9,rt.connect(j.destination)}if(j.state==="suspended")j.resume()}catch{}}function St(){if(!j||!rt||ct)return;try{ct=j.createOscillator(),ct.type="sawtooth",ct.frequency.value=52;let Z=j.createBiquadFilter();Z.type="lowpass",Z.frequency.value=240,Dt=j.createGain(),Dt.gain.value=0.035,ct.connect(Z),Z.connect(Dt),Dt.connect(rt),ct.start()}catch{}}function It(){try{ct?.stop()}catch{}ct=null,Dt=null}function Wt(Z,V,xt,Ht,Ut){if(!j||!rt)return;try{let ee=j.createOscillator(),Ue=j.createGain();ee.type=Ht,ee.frequency.setValueAtTime(Z,j.currentTime),ee.frequency.exponentialRampToValueAtTime(Math.max(V,1),j.currentTime+xt),Ue.gain.setValueAtTime(Ut,j.currentTime),Ue.gain.exponentialRampToValueAtTime(0.001,j.currentTime+xt),ee.connect(Ue),Ue.connect(rt),ee.start(),ee.stop(j.currentTime+xt)}catch{}}function bt(Z,V,xt){if(!j||!rt)return;try{let Ht=Math.floor(j.sampleRate*Z),Ut=j.createBuffer(1,Ht,j.sampleRate),ee=Ut.getChannelData(0);for(let hn=0;hn<Ht;hn++)ee[hn]=(Math.random()*2-1)*(1-hn/Ht);let Ue=j.createBufferSource();Ue.buffer=Ut;let Oe=j.createBiquadFilter();Oe.type="bandpass",Oe.frequency.value=xt;let Ee=j.createGain();Ee.gain.value=V,Ue.connect(Oe),Oe.connect(Ee),Ee.connect(rt),Ue.start()}catch{}}function ve(){Wt(1400,220,0.22,"sine",0.06)}function cn(){Wt(880,880,0.14,"square",0.07),setTimeout(()=>Wt(880,880,0.14,"square",0.07),170)}function Ji(){bt(0.25,0.16,900)}function Cl(){Wt(660,660,0.12,"square",0.05),setTimeout(()=>Wt(990,990,0.18,"square",0.05),110)}function Ud(){bt(0.7,0.5,220),Wt(160,38,0.7,"sawtooth",0.3)}let pa=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Mt={x:0,y:5.5,vx:0,vy:0},xn=0,qn=0,ma=0,un=1,Cs=0,ir=0,ji=0,Ri=0,Nl=0,to=!1,ga=null,sr=0,eo=0,ya=0,$i=0,E=0.34,L=0,k=5.5,I=0,F=0,mt=new Yy(0),At=new Yy(vn+1.6),dt=0,vt=window.innerWidth<window.innerHeight?96:72,Rt=0,Vt=0,jt=0,wt=2.4;function $t(Z,V=1600){if(a(Z),ga)clearTimeout(ga);ga=setTimeout(()=>a(""),V)}function Ke(){for(let Z of[...ot])D(Z);ot.length=0,Mt.x=0,Mt.y=5.5,Mt.vx=0,Mt.vy=0,xn=30,qn=0,ma=0,un=1,Cs=0,ir=0,ji=0,to=!1,sr=0,eo=0,ya=0,$i=0,E=0.34,L=0,k=5.5,I=0,F=6,mt.snap(0),At.snap(vn+1.6),dt=0,Rt=0,Vt=0,jt=0,wt=0,Ft.visible=!0,Ft.position.set(0,5.5,0),Ft.rotation.set(0,0,0),G.current.mouseTarget=null,G.current.mode="keys",G.current.keys.clear(),G.current.btn={left:!1,right:!1,up:!1,down:!1},G.current.nudgeX=0,G.current.nudgeY=0,G.current.dragVX=0,G.current.dragVY=0;for(let Z=0;Z<5;Z++)Q(-70-Z*42);i({score:0,section:1,speed:Math.round(xn*3.6),distance:0}),f(null)}function _e(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(Lt(),rt&&j)rt.gain.value=x.current?0:0.9;Ke(),_.current="playing",e("playing"),St(),$t("SECTION 1 — MATERIALIZING",1400)}function xe(){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();if(_.current==="playing")_.current="paused",e("paused"),It();else if(_.current==="paused")Lt(),_.current="playing",e("playing"),St()}N.current={start:_e,togglePause:xe};function Sn(Z){let V=G.current;if(V.mode==="mouse"&&V.mouseTarget){let ee=Be((V.mouseTarget.x-Mt.x)*7,-38,38),Ue=Be((V.mouseTarget.y-Mt.y)*7,-38,38);Mt.vx=Ki(Mt.vx,ee,14,Z),Mt.vy=Ki(Mt.vy,Ue,14,Z)}else{if(V.keys.has("a")||V.keys.has("arrowleft")||V.btn.left)Mt.vx-=140*Z;if(V.keys.has("d")||V.keys.has("arrowright")||V.btn.right)Mt.vx+=140*Z;if(V.keys.has("w")||V.keys.has("arrowup")||V.btn.up)Mt.vy+=140*Z;if(V.keys.has("s")||V.keys.has("arrowdown")||V.btn.down)Mt.vy-=140*Z;Mt.vx*=Math.exp(-4.2*Z),Mt.vy*=Math.exp(-4.2*Z)}Mt.vx+=Be(V.dragVX,-40,40),Mt.vy+=Be(V.dragVY,-40,40),V.dragVX=0,V.dragVY=0,Mt.x+=V.nudgeX,Mt.y+=V.nudgeY,V.nudgeX=0,V.nudgeY=0;let xt=Mt.x,Ht=Mt.y-vn,Ut=Math.hypot(xt,Ht);if(Ut>0.01&&_.current==="playing"){let ee=Be((Math.abs(xt)-6.5)/6,0,1),Ue=Be((Math.abs(Ht)-2.8)/3.1,0,1),Oe=Math.max(ee,Ue),Ee=eo*Ut*Oe*Oe;Mt.x+=-Ht/Ut*Ee*Z,Mt.y+=xt/Ut*Ee*Z}if(Mt.x+=Mt.vx*Z,Mt.y+=Mt.vy*Z,Mt.x<-nn.x)Mt.x=-nn.x,Mt.vx=Math.abs(Mt.vx)*0.35;if(Mt.x>nn.x)Mt.x=nn.x,Mt.vx=-Math.abs(Mt.vx)*0.35;if(Mt.y<nn.yMin)Mt.y=nn.yMin,Mt.vy=Math.abs(Mt.vy)*0.35;if(Mt.y>nn.yMax)Mt.y=nn.yMax,Mt.vy=-Math.abs(Mt.vy)*0.35}function Ct(Z){q(Z.group.position.clone(),16734762),q(Pn(),58879),Ft.visible=!1,Ud(),It(),ji=pa?0.15:0.7,d(!0),setTimeout(()=>d(!1),180),_.current="over",e("over");let V=Math.floor(qn)+ma;if(i({score:V,section:un,speed:0,distance:Math.floor(qn)}),!to&&V>0)to=!0,H.current({score:V,distance:Math.floor(qn),section:un});else if(V<=0)f({score:0,distance:0,section:1,isBest:!1})}function Pn(){return new z(Mt.x,Mt.y,0)}let fe=(Z)=>{let xt={ArrowLeft:"arrowleft",ArrowRight:"arrowright",ArrowUp:"arrowup",ArrowDown:"arrowdown",KeyA:"a",KeyD:"d",KeyW:"w",KeyS:"s",Space:" ",Enter:"enter",KeyP:"p"}[Z.code];if(xt)return xt;let Ht=Z.key.toLowerCase();return{left:"arrowleft",right:"arrowright",up:"arrowup",down:"arrowdown",spacebar:" "}[Ht]??Ht},Ns=["a","d","w","s","arrowup","arrowdown","arrowleft","arrowright"],bn=(Z)=>{let V=fe(Z);if(V.startsWith("arrow")||V===" ")Z.preventDefault(),Z.stopPropagation();if(G.current.keys.add(V),Ns.includes(V)){if(G.current.mode="keys",!Z.repeat&&_.current!=="paused"&&_.current!=="over"){let xt=G.current;if(V==="a"||V==="arrowleft")xt.nudgeX-=0.9,xt.dragVX-=5;if(V==="d"||V==="arrowright")xt.nudgeX+=0.9,xt.dragVX+=5;if(V==="w"||V==="arrowup")xt.nudgeY+=0.9,xt.dragVY+=5;if(V==="s"||V==="arrowdown")xt.nudgeY-=0.9,xt.dragVY-=5}}if(V===" "&&_.current!=="playing")_e();if(V==="p")xe();if(V==="enter"&&_.current!=="playing")_e()},ar=(Z)=>{G.current.keys.delete(fe(Z))};window.addEventListener("keydown",bn,!0),window.addEventListener("keyup",ar,!0);function cs(){let Z=W.clientHeight||window.innerHeight;return 2*he*Math.tan(rd.degToRad(Nt.fov)/2)/Math.max(Z,1)*1.25}function us(Z,V){let xt=cs();G.current.mode="drag",G.current.nudgeX+=Z*xt,G.current.nudgeY+=-V*xt,G.current.dragVX+=Z*xt*6,G.current.dragVY+=-V*xt*6}let re=(Z)=>Z instanceof Element&&Z.closest("button")!=null,Me=null,Rn=0,Se=0,sn=(Z)=>{if(Lt(),re(Z.target)||Me==="touch")return;Me="pointer",Rn=Z.clientX,Se=Z.clientY},Ci=(Z)=>{if(Me==="pointer"){let V=Z.clientX-Rn,xt=Z.clientY-Se;Rn=Z.clientX,Se=Z.clientY,us(V,xt);return}if(Z.pointerType==="mouse"&&Z.buttons===0&&_.current==="playing"){let V=W.clientWidth||window.innerWidth,xt=W.clientHeight||window.innerHeight,Ht=Z.clientX/Math.max(V,1)*2-1,Ut=-(Z.clientY/Math.max(xt,1)*2-1);G.current.mouseTarget={x:Be(Ht*nn.x*1.05,-nn.x,nn.x),y:Be(vn+Ut*5.6,nn.yMin,nn.yMax)},G.current.mode="mouse"}},rr=()=>{if(Me==="pointer")Me=null};window.addEventListener("pointerdown",sn),window.addEventListener("pointermove",Ci),window.addEventListener("pointerup",rr),window.addEventListener("pointercancel",rr);let Dl=null,Zy=(Z)=>{if(Lt(),Me!==null||re(Z.target))return;let V=Z.changedTouches[0];if(!V)return;Me="touch",Dl=V.identifier,Rn=V.clientX,Se=V.clientY},Qy=(Z)=>{if(Me!=="touch")return;for(let V=0;V<Z.changedTouches.length;V++){let xt=Z.changedTouches[V];if(!xt||xt.identifier!==Dl)continue;if(_.current==="playing")Z.preventDefault();us(xt.clientX-Rn,xt.clientY-Se),Rn=xt.clientX,Se=xt.clientY}},Ru=(Z)=>{if(Me!=="touch")return;for(let V=0;V<Z.changedTouches.length;V++)if(Z.changedTouches[V]?.identifier===Dl)Me=null,Dl=null};window.addEventListener("touchstart",Zy,{passive:!0}),window.addEventListener("touchmove",Qy,{passive:!1}),window.addEventListener("touchend",Ru),window.addEventListener("touchcancel",Ru);let Ky=()=>{Me=null,Dl=null,G.current.keys.clear(),G.current.btn={left:!1,right:!1,up:!1,down:!1}};window.addEventListener("blur",Ky);let Jy=(Z)=>{S(Z.message||"Something glitched in the render loop.")};window.addEventListener("error",Jy);function jy(){let Z=W.clientWidth||window.innerWidth,V=W.clientHeight||window.innerHeight;st.setSize(Z,V),Nt.aspect=Z/V,Nt.updateProjectionMatrix()}jy();let $y=new ResizeObserver(jy);if($y.observe(W),document.fonts)document.fonts.load("700 20px Orbitron").catch(()=>{return});Q(-80),Q(-130),Q(-180);let Od=0,tv=performance.now();function ev(Z){try{let V=Math.min((Z-tv)/1000,0.05);tv=Z,Ri+=V;let xt=_.current,Ht=xt==="playing",Ut=Ht?xn:xt==="ready"?11:xt==="over"?xn*0.12:0;if(Ht){let Xe=Math.min(0.22+qn*0.0001+(un-1)*0.045,0.5)*(pa?0.4:1);$i=Ki($i,Xe,0.25,V),E=Math.min(0.34+(un-1)*0.035,0.58),ya+=E*V}else if(xt==="ready")$i=Ki($i,pa?0:0.06,0.5,V),E=0.3,ya+=E*V;sr=$i*Math.sin(ya),eo=$i*Math.cos(ya)*E,U.rotation.z=sr;let ee=Math.cos(sr),Ue=Math.sin(sr);if(Ht){xn=Math.min(30+qn*0.012+(un-1)*2.2,88),qn+=Ut*V*1.7,ir+=Ut*V,Cs+=Ut*V,F=Math.max(0,F-V);let Xe=Math.floor(qn/JL)+1;if(Xe!==un)un=Xe,$t(`SECTION ${un} CLEARED — NEXT WAVE MATERIALIZING`),Cl(),ma+=100,pt(Au),Q(Au-30);let lt=Math.max(20,42-un*1.8-qn*0.0012);if(Cs>lt){Cs=0;let ti=Math.min(0.38+un*0.06,0.76);if(Math.random()<ti)pt(Au);else Q(Au);if(un>=3&&Math.random()<0.45)Q(Au-37)}if(Sn(V),Math.hypot(Mt.x-L,Mt.y-k)>2.4)L=Mt.x,k=Mt.y,I=0;else if(I+=V,I>2&&F<=0&&qn>120)I=0,F=5,L=Mt.x,k=Mt.y,Q(-150,{hunter:!0}),$t("⚠ HUNTER INBOUND — KEEP MOVING",1400);if(ct&&Dt&&j)ct.frequency.value=48+xn*0.55,Dt.gain.value=0.03+xn/88*0.03;if(Nl+=V,Nl>0.12)Nl=0,i({score:Math.floor(qn)+ma,section:un,speed:Math.round(xn*3.6),distance:Math.floor(qn)})}else if(xt==="ready")Sn(V);wt=Ki(wt,xt==="ready"?2.4:0,3.5,V);let Oe=pa?0:Math.sin(Ri*2.1)*(Ht?0.05:0.14);Ft.position.set(Mt.x,Mt.y+wt+Oe,0),Rt=Ki(Rt,Be(-Mt.vx*0.022,-0.75,0.75),9,V),Vt=Ki(Vt,Be(Mt.vy*0.015,-0.38,0.38),9,V),jt=Ki(jt,Be(-Mt.vx*0.011,-0.42,0.42),9,V),Ft.rotation.set(Vt,jt,Rt);let Ee=(Ht?0.75+Be((xn-30)/58,0,1)*0.9:0.55)*(pa?1:1+Math.sin(Ri*31)*0.12);Xn.scale.set(1,Ee,1),An.scale.setScalar(0.9+Ee*0.35);let hn=Nt.aspect||1,Ll=(hn>=1.2?72:hn<=0.6?96:72+(1.2-hn)*40)+(Ht?Be((xn-30)/58,0,1)*7:0);if(vt=Ki(vt,Ll,2.6,V),Math.abs(Nt.fov-vt)>0.01)Nt.fov=vt,Nt.updateProjectionMatrix();let or=he*Math.tan(rd.degToRad(vt)/2),Ul=or*hn,Yn=Be(1-0.5*Ul/nn.x,0.3,0.82),nv=Be(1-0.45*or/5.9,0.22,0.65);Et.position.x=mt.update(Mt.x*Yn,0.11,V),Et.position.y=At.update(vn+2.6+(Mt.y-vn)*nv,0.11,V),Et.position.z=he,dt=Ki(dt,Ht?Be(-Mt.vx*0.006-eo*0.22,-0.3,0.3):0,7,V);let lr=0,iv=0,sv=0;if(ji>0)ji=Math.max(0,ji-V*1.4),lr=(Math.random()-0.5)*ji*0.7,iv=(Math.random()-0.5)*ji*0.7,sv=(Math.random()-0.5)*ji*0.12;Et.position.x+=lr,Et.position.y+=iv,Nt.lookAt(Et.position.x*0.35+Mt.x*0.1,vn-0.8+(Mt.y-vn)*0.2,-40),Nt.rotateZ(dt+sv),pe.position.z=ir%2,Qe.position.z=ir%2;let Id=ln.getAttribute("position");for(let Xe=0;Xe<Bt;Xe++){let lt=Id.getZ(Xe)+Ut*V*0.55;if(lt>6)lt-=426;Id.setZ(Xe,lt)}Id.needsUpdate=!0;for(let Xe of b)if(Xe.group.position.z+=Ut*V,Xe.group.position.z>12.5)Xe.group.position.z-=385,Xe.passed=!1;for(let Xe=ot.length-1;Xe>=0;Xe--){let lt=ot[Xe];if(!lt)continue;if(lt.group.position.z+=Ut*V,lt.group.rotation.y+=lt.spin*V,lt.hunter){if(Ht&&lt.group.position.z<0){let me=Be(-lt.group.position.z/70,0.15,1),ei=Math.min(5.5+un*0.35,9),Ol=Mt.x+Mt.vx*0.35,Pd=Mt.y+Mt.vy*0.35;lt.hvx=Ki(lt.hvx,Be((Ol-lt.hx)*1.6,-ei,ei),2.2*me,V),lt.hvy=Ki(lt.hvy,Be((Pd-lt.hy)*1.6,-ei,ei),2.2*me,V),lt.hx=Be(lt.hx+lt.hvx*V,-nn.x,nn.x),lt.hy=Be(lt.hy+lt.hvy*V,nn.yMin,nn.yMax)}lt.group.position.x=lt.hx,lt.group.position.y=lt.hy}else{let me=Math.sin(Ri*1.4+lt.wobbleSeed)*0.35;lt.group.position.x=lt.ax*ee-(lt.ay+me*0.2)*Ue,lt.group.position.y=vn+lt.ax*Ue+(lt.ay+me*0.2)*ee}if(lt.t<1){lt.t=Math.min(1,lt.t+V/1.15);let me=lt.t,ei=1+2.2*Math.pow(me-1,3)+1.2*Math.pow(me-1,2),Ol=lt.baseScale*(0.2+0.8*Math.max(ei,0.05));lt.group.scale.setScalar(Ol),lt.mats.forEach((Cu)=>{Cu.opacity=me}),lt.wire.position.copy(lt.group.position),lt.wire.rotation.x+=V*2.2,lt.wire.rotation.y+=V*1.7;let Pd=lt.wire.material;Pd.opacity=0.85*(1-me),lt.wire.scale.setScalar(lt.radius*(1.6-0.35*me)),lt.ring.position.copy(lt.group.position),lt.ring.lookAt(Et.position);let oT=lt.ring.material;if(oT.opacity=0.8*(1-me),lt.ring.scale.setScalar(0.5+me*0.9),lt.t>=1){if(lt.mats.forEach((Cu)=>{Cu.opacity=1,Cu.transparent=!1}),lt.wire.visible=!1,!lt.hunter)lt.ring.visible=!1}}else if(lt.wire.position.copy(lt.group.position),lt.ring.position.copy(lt.group.position),lt.hunter)lt.ring.lookAt(Et.position),lt.ring.material.opacity=0.65+Math.sin(Ri*9)*0.35,lt.ring.scale.setScalar(1+Math.sin(Ri*9)*0.08);let ti=lt.group.position.z;if(ti>0.8){let me=Be(1-(ti-0.8)/1.6,0,1);lt.mats.forEach((ei)=>{ei.transparent=!0,ei.opacity=me}),lt.ring.material.opacity*=me}if(Ht&&!lt.passed&&ti>1.4){lt.passed=!0;let me=lt.group.position.x-Mt.x,ei=lt.group.position.y-Mt.y;if(Math.sqrt(me*me+ei*ei)<lt.radius+2.4)ma+=50,c(Date.now()),Ji(),$t("NEAR MISS +50",700)}if(Ht&&ti>-2.6&&ti<2.6&&lt.t>0.55){let me=lt.group.position.x-Mt.x,ei=lt.group.position.y-Mt.y;if(Math.sqrt(me*me+ei*ei)<lt.radius*0.86+0.65)Ct(lt)}if(ti>2.6)D(lt),ot.splice(Xe,1)}for(let Xe=J.length-1;Xe>=0;Xe--){let lt=J[Xe];if(!lt)continue;lt.life-=V*1.1;let ti=lt.points.geometry.getAttribute("position");for(let me=0;me<ti.count;me++)ti.setXYZ(me,ti.getX(me)+(lt.vel[me*3]??0)*V,ti.getY(me)+(lt.vel[me*3+1]??0)*V,ti.getZ(me)+(lt.vel[me*3+2]??0)*V+Ut*V);if(ti.needsUpdate=!0,lt.points.material.opacity=Math.max(lt.life,0),lt.life<=0)yt.remove(lt.points),lt.points.geometry.dispose(),lt.points.material.dispose(),J.splice(Xe,1)}st.render(yt,Nt)}catch(V){S(V instanceof Error?V.message:"Render loop error.")}finally{Od=requestAnimationFrame(ev)}}return Od=requestAnimationFrame(ev),()=>{if(cancelAnimationFrame(Od),$y.disconnect(),window.removeEventListener("keydown",bn,!0),window.removeEventListener("keyup",ar,!0),window.removeEventListener("error",Jy),window.removeEventListener("pointerdown",sn),window.removeEventListener("pointermove",Ci),window.removeEventListener("pointerup",rr),window.removeEventListener("pointercancel",rr),window.removeEventListener("touchstart",Zy),window.removeEventListener("touchmove",Qy),window.removeEventListener("touchend",Ru),window.removeEventListener("touchcancel",Ru),window.removeEventListener("blur",Ky),It(),ga)clearTimeout(ga);for(let Z of[...ot])D(Z);if(st.dispose(),st.domElement.parentElement===W)W.removeChild(st.domElement)}},[]),mi(()=>{},[u]);let et=Math.max(M,g?.isBest?g.score:0),ut=l>0&&Date.now()-l<900;return de("div",{className:"game-no-select fixed inset-0 overflow-hidden bg-[#05060f] text-[#eef6ff]",style:{height:"100dvh"},children:[Ot("div",{ref:m,className:"absolute inset-0 cursor-crosshair","aria-label":"Flight view — move mouse, drag, or use WASD to steer",role:"img"}),Ot("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse at center, transparent 52%, rgba(2,4,16,0.55) 100%)"}}),h&&Ot("div",{className:"pointer-events-none absolute inset-0 bg-[#ff2a2a]/35"}),ut&&Ot("div",{className:"pointer-events-none absolute inset-0 border-4 border-[#ffb020]/50"}),de("div",{className:"pointer-events-none absolute inset-x-0 top-0 pt-safe",children:[de("div",{className:"flex items-start justify-between gap-2 px-3 pt-2 sm:px-5",children:[de("div",{className:"min-w-[92px] bg-[#0e1226]/80 px-3 py-1.5 backdrop-blur-sm border border-[#1e2a4a]",children:[Ot("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SCORE"}),Ot("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:n.score.toLocaleString()}),de("div",{className:"mt-0.5 text-[10px] text-[#8b9bb4] tabular-nums",children:["BEST ",et.toLocaleString()]})]}),de("div",{className:"flex flex-col items-center",children:[de("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-center backdrop-blur-sm border border-[#1e2a4a]",children:[Ot("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"SECTION"}),Ot("div",{className:"font-display text-xl font-bold leading-none text-[#00e5ff] tabular-nums",children:n.section})]}),r&&t==="playing"&&de("div",{className:`mt-1.5 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white ${r.hunter?"bg-[#c40f0f]/90":"bg-[#ff2a6d]/85"}`,children:["⚠ MATERIALIZING: ",r.label]},r.key)]}),de("div",{className:"flex min-w-[92px] flex-col items-end gap-1.5",children:[de("div",{className:"bg-[#0e1226]/80 px-3 py-1.5 text-right backdrop-blur-sm border border-[#1e2a4a]",children:[Ot("div",{className:"text-[10px] tracking-[0.2em] text-[#8b9bb4]",children:"VELOCITY"}),de("div",{className:"font-display text-xl font-bold leading-none text-white tabular-nums",children:[t==="playing"?n.speed:0,Ot("span",{className:"ml-1 text-[10px] text-[#8b9bb4]",children:"KM/H"})]})]}),de("div",{className:"flex gap-1.5",children:[Ot("button",{type:"button","aria-label":u?"Unmute sound":"Mute sound",onClick:()=>p((ht)=>!ht),className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:u?"\uD83D\uDD07":"\uD83D\uDD0A"}),(t==="playing"||t==="paused")&&Ot("button",{type:"button","aria-label":t==="paused"?"Resume game":"Pause game",onClick:tt,className:"pointer-events-auto flex h-9 w-9 items-center justify-center border border-[#1e2a4a] bg-[#0e1226]/85 text-sm text-[#cfe6ff] active:bg-[#1e2a4a]",children:t==="paused"?"▶":"❚❚"})]})]})]}),s&&Ot("div",{className:"mt-2 text-center",children:Ot("span",{className:"font-display inline-block bg-[#05060f]/70 px-4 py-1.5 text-sm font-bold tracking-[0.22em] text-[#ffb020]",children:s})})]}),t==="playing"&&Ot("div",{className:"absolute bottom-0 left-0 z-30 pb-safe",children:de("div",{className:"grid grid-cols-3 gap-1.5 p-3",style:{width:184},children:[Ot("div",{}),Ot(Dd,{label:"Move up",glyph:"▲",onPress:()=>Y("up"),onRelease:()=>B("up",!1)}),Ot("div",{}),Ot(Dd,{label:"Move left",glyph:"◀",onPress:()=>Y("left"),onRelease:()=>B("left",!1)}),Ot(Dd,{label:"Move down",glyph:"▼",onPress:()=>Y("down"),onRelease:()=>B("down",!1)}),Ot(Dd,{label:"Move right",glyph:"▶",onPress:()=>Y("right"),onRelease:()=>B("right",!1)})]})}),t==="playing"&&Ot("div",{className:"pointer-events-none absolute bottom-0 right-0 hidden pb-safe sm:block",children:Ot("p",{className:"p-4 text-[11px] tracking-wider text-[#8b9bb4]",children:"MOUSE · DRAG · WASD TO STEER"})}),t==="ready"&&Ot("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:de("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#00e5ff]/35 bg-[#05060f]/88 px-5 py-4 backdrop-blur-md",children:[de("h1",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-white",children:["MINEFIELD ",Ot("span",{className:"text-[#00e5ff]",children:"FLYER"})]}),Ot("p",{className:"mt-2 text-center text-[13px] leading-snug text-[#b8c7de]",children:"Flight through an endless field of materializing junk — giant chairs, yetis, mega semiconductors. Dodge everything. The corridor slowly tilts, spawns hunt your lane, and sitting still summons a hunter. Clear a section, the next one spawns. One hit ends the run."}),Ot("button",{type:"button","aria-label":"Start flight",onClick:K,className:"font-display mt-3.5 w-full bg-[#00e5ff] py-3 text-base font-bold tracking-[0.2em] text-[#04121a] active:bg-[#7df3ff]",children:"▶ START FLIGHT"}),Ot("p",{className:"mt-2.5 text-center text-[11px] text-[#8b9bb4]",children:"Move your mouse, drag, WASD / arrow keys, or the on-screen pad to steer · Near misses +50 · Section clear +100"}),M>0&&de("p",{className:"font-display mt-1.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",M.toLocaleString()]}),R.length>0&&de("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Ot("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Ot("ul",{className:"mt-1 space-y-0.5",children:R.slice(0,3).map((ht,W)=>de("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[de("span",{children:["#",W+1," · Section ",ht.section]}),Ot("span",{className:"font-display font-bold",children:ht.score.toLocaleString()})]},ht.id))})]})]})}),t==="paused"&&Ot("div",{className:"absolute inset-0 flex items-center justify-center bg-[#05060f]/60",children:de("div",{className:"w-[min(88vw,320px)] border border-[#1e2a4a] bg-[#05060f]/92 px-5 py-5 text-center backdrop-blur-md",children:[Ot("p",{className:"font-display text-xl font-bold tracking-[0.2em]",children:"PAUSED"}),Ot("button",{type:"button","aria-label":"Resume flight",onClick:tt,className:"font-display mt-4 w-full bg-[#00e5ff] py-3 font-bold tracking-[0.18em] text-[#04121a]",children:"▶ RESUME"}),Ot("button",{type:"button","aria-label":"Restart run",onClick:K,className:"font-display mt-2 w-full border border-[#1e2a4a] py-3 font-bold tracking-[0.18em] text-[#cfe6ff]",children:"RESTART RUN"})]})}),t==="over"&&Ot("div",{className:"absolute inset-x-0 bottom-0 pb-safe",children:de("div",{className:"mx-auto mb-3 w-[min(94vw,430px)] border border-[#ff2a6d]/45 bg-[#05060f]/90 px-5 py-4 backdrop-blur-md",children:[Ot("h2",{className:"font-display text-center text-2xl font-black tracking-[0.14em] text-[#ff2a6d]",children:"WRECKED"}),g?.isBest&&Ot("p",{className:"font-display mt-1 text-center text-sm font-bold tracking-[0.2em] text-[#ffb020]",children:"★ NEW HIGH SCORE ★"}),de("div",{className:"mt-3 grid grid-cols-3 gap-2 text-center",children:[de("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ot("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SCORE"}),Ot("div",{className:"font-display text-lg font-bold tabular-nums",children:(g?.score??n.score).toLocaleString()})]}),de("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ot("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"DISTANCE"}),de("div",{className:"font-display text-lg font-bold tabular-nums",children:[(g?.distance??n.distance).toLocaleString(),"m"]})]}),de("div",{className:"border border-[#1e2a4a] bg-[#0e1226]/70 px-2 py-2",children:[Ot("div",{className:"text-[9px] tracking-[0.18em] text-[#8b9bb4]",children:"SECTION"}),Ot("div",{className:"font-display text-lg font-bold tabular-nums",children:g?.section??n.section})]})]}),et>0&&de("p",{className:"font-display mt-2.5 text-center text-xs tracking-[0.18em] text-[#ffb020]",children:["BEST: ",et.toLocaleString()]}),Ot("button",{type:"button","aria-label":"Fly again",onClick:K,className:"font-display mt-3.5 w-full bg-[#ff2a6d] py-3 text-base font-bold tracking-[0.2em] text-white active:bg-[#ff5c8f]",children:"↻ FLY AGAIN"}),R.length>0&&de("div",{className:"mt-3 border-t border-[#1e2a4a] pt-2.5",children:[Ot("p",{className:"text-[10px] tracking-[0.22em] text-[#8b9bb4]",children:"TOP RUNS"}),Ot("ul",{className:"mt-1 space-y-0.5",children:R.slice(0,5).map((ht,W)=>de("li",{className:"flex justify-between text-xs text-[#cfe6ff] tabular-nums",children:[de("span",{children:["#",W+1," · Section ",ht.section," · ",ht.distance.toLocaleString(),"m"]}),Ot("span",{className:"font-display font-bold",children:ht.score.toLocaleString()})]},ht.id))})]})]})}),v&&de("div",{className:"absolute inset-x-3 top-20 border border-[#ff2a6d] bg-[#2a0a18]/95 px-4 py-3 text-sm text-white",role:"alert",children:[v,Ot("button",{type:"button","aria-label":"Dismiss error",onClick:()=>S(""),className:"ml-3 underline",children:"Dismiss"})]})]})}var rT=document.querySelector("[data-generated-space-root]");if(!rT)throw Error("missing generated space root element");Xg(rT).render(Ot(Qd,{children:Ot(jd,{client:ii,children:Ot("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:Ot(aT,{})})})}));
