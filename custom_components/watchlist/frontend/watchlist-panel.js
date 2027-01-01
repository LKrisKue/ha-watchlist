/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var U2=Object.defineProperty;var G2=Object.getOwnPropertyDescriptor;var n=(M,H,C,V)=>{for(var L=V>1?void 0:V?G2(H,C):H,r=M.length-1,e;r>=0;r--)(e=M[r])&&(L=(V?e(H,C,L):e(L))||L);return V&&L&&U2(H,C,L),L};var K=(M,H)=>{customElements.get(M)||customElements.define(M,H)};var o1=globalThis,A1=o1.ShadowRoot&&(o1.ShadyCSS===void 0||o1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,f1=Symbol(),X1=new WeakMap,C1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==f1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(A1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=X1.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&X1.set(C,H))}return H}toString(){return this.cssText}},J1=M=>new C1(typeof M=="string"?M:M+"",void 0,f1),S=(M,...H)=>{let C=M.length===1?M[0]:H.reduce((V,L,r)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[r+1],M[0]);return new C1(C,M,f1)},C2=(M,H)=>{if(A1)M.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),L=o1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=C.cssText,M.appendChild(V)}},k1=A1?M=>M:M=>M instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return J1(C)})(M):M;var{is:Q2,defineProperty:z2,getOwnPropertyDescriptor:K2,getOwnPropertyNames:q2,getOwnPropertySymbols:j2,getPrototypeOf:Y2}=Object,a1=globalThis,H2=a1.trustedTypes,X2=H2?H2.emptyScript:"",J2=a1.reactiveElementPolyfillSupport,H1=(M,H)=>M,V1={toAttribute(M,H){switch(H){case Boolean:M=M?X2:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,H){let C=M;switch(H){case Boolean:C=M!==null;break;case Number:C=M===null?null:Number(M);break;case Object:case Array:try{C=JSON.parse(M)}catch{C=null}}return C}},d1=(M,H)=>!Q2(M,H),V2={attribute:!0,type:String,converter:V1,reflect:!1,useDefault:!1,hasChanged:d1};Symbol.metadata??=Symbol("metadata"),a1.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=V2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(H,V,C);L!==void 0&&z2(this.prototype,H,L)}}static getPropertyDescriptor(H,C,V){let{get:L,set:r}=K2(this.prototype,H)??{get(){return this[C]},set(e){this[C]=e}};return{get:L,set(e){let i=L?.call(this);r?.call(this,e),this.requestUpdate(H,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??V2}static _$Ei(){if(this.hasOwnProperty(H1("elementProperties")))return;let H=Y2(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(H1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(H1("properties"))){let C=this.properties,V=[...q2(C),...j2(C)];for(let L of V)this.createProperty(L,C[L])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,L]of C)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let L=this._$Eu(C,V);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let L of V)C.unshift(k1(L))}else H!==void 0&&C.push(k1(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return C2(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),L=this.constructor._$Eu(H,V);if(L!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:V1).toAttribute(C,V.type);this._$Em=H,r==null?this.removeAttribute(L):this.setAttribute(L,r),this._$Em=null}}_$AK(H,C){let V=this.constructor,L=V._$Eh.get(H);if(L!==void 0&&this._$Em!==L){let r=V.getPropertyOptions(L),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:V1;this._$Em=L;let i=e.fromAttribute(C,r.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(H,C,V,L=!1,r){if(H!==void 0){let e=this.constructor;if(L===!1&&(r=this[H]),V??=e.getPropertyOptions(H),!((V.hasChanged??d1)(r,C)||V.useDefault&&V.reflect&&r===this._$Ej?.get(H)&&!this.hasAttribute(e._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:L,wrapped:r},e){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,e??C??this[H]),r!==!0||e!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),L===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,r]of this._$Ep)this[L]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,r]of V){let{wrapped:e}=r,i=this[L];e!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,r,i)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[H1("elementProperties")]=new Map,y[H1("finalized")]=new Map,J2?.({ReactiveElement:y}),(a1.reactiveElementVersions??=[]).push("2.1.2");var y1=globalThis,L2=M=>M,p1=y1.trustedTypes,M2=p1?p1.createPolicy("lit-html",{createHTML:M=>M}):void 0,w1="$lit$",w=`lit$${Math.random().toFixed(9).slice(2)}$`,B1="?"+w,C5=`<${B1}>`,U=document,M1=()=>U.createComment(""),r1=M=>M===null||typeof M!="object"&&typeof M!="function",P1=Array.isArray,A2=M=>P1(M)||typeof M?.[Symbol.iterator]=="function",b1=`[ 	
\f\r]`,L1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,r2=/-->/g,e2=/>/g,I=RegExp(`>|${b1}(?:([^\\s"'>=/]+)(${b1}*=${b1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),t2=/'/g,i2=/"/g,a2=/^(?:script|style|textarea|title)$/i,T1=M=>(H,...C)=>({_$litType$:M,strings:H,values:C}),a=T1(1),R=T1(2),S5=T1(3),B=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),o2=new WeakMap,_=U.createTreeWalker(U,129);function d2(M,H){if(!P1(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return M2!==void 0?M2.createHTML(H):H}var p2=(M,H)=>{let C=M.length-1,V=[],L,r=H===2?"<svg>":H===3?"<math>":"",e=L1;for(let i=0;i<C;i++){let t=M[i],m,v,o=-1,A=0;for(;A<t.length&&(e.lastIndex=A,v=e.exec(t),v!==null);)A=e.lastIndex,e===L1?v[1]==="!--"?e=r2:v[1]!==void 0?e=e2:v[2]!==void 0?(a2.test(v[2])&&(L=RegExp("</"+v[2],"g")),e=I):v[3]!==void 0&&(e=I):e===I?v[0]===">"?(e=L??L1,o=-1):v[1]===void 0?o=-2:(o=e.lastIndex-v[2].length,m=v[1],e=v[3]===void 0?I:v[3]==='"'?i2:t2):e===i2||e===t2?e=I:e===r2||e===e2?e=L1:(e=I,L=void 0);let d=e===I&&M[i+1].startsWith("/>")?" ":"";r+=e===L1?t+C5:o>=0?(V.push(m),t.slice(0,o)+w1+t.slice(o)+w+d):t+w+(o===-2?i:d)}return[d2(M,r+(M[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},e1=class M{constructor({strings:H,_$litType$:C},V){let L;this.parts=[];let r=0,e=0,i=H.length-1,t=this.parts,[m,v]=p2(H,C);if(this.el=M.createElement(m,V),_.currentNode=this.el.content,C===2||C===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(L=_.nextNode())!==null&&t.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let o of L.getAttributeNames())if(o.endsWith(w1)){let A=v[e++],d=L.getAttribute(o).split(w),l=/([.?@])?(.*)/.exec(A);t.push({type:1,index:r,name:l[2],strings:d,ctor:l[1]==="."?n1:l[1]==="?"?v1:l[1]==="@"?l1:Q}),L.removeAttribute(o)}else o.startsWith(w)&&(t.push({type:6,index:r}),L.removeAttribute(o));if(a2.test(L.tagName)){let o=L.textContent.split(w),A=o.length-1;if(A>0){L.textContent=p1?p1.emptyScript:"";for(let d=0;d<A;d++)L.append(o[d],M1()),_.nextNode(),t.push({type:2,index:++r});L.append(o[A],M1())}}}else if(L.nodeType===8)if(L.data===B1)t.push({type:2,index:r});else{let o=-1;for(;(o=L.data.indexOf(w,o+1))!==-1;)t.push({type:7,index:r}),o+=w.length-1}r++}}static createElement(H,C){let V=U.createElement("template");return V.innerHTML=H,V}};function G(M,H,C=M,V){if(H===B)return H;let L=V!==void 0?C._$Co?.[V]:C._$Cl,r=r1(H)?void 0:H._$litDirective$;return L?.constructor!==r&&(L?._$AO?.(!1),r===void 0?L=void 0:(L=new r(M),L._$AT(M,C,V)),V!==void 0?(C._$Co??=[])[V]=L:C._$Cl=L),L!==void 0&&(H=G(M,L._$AS(M,H.values),L,V)),H}var m1=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,L=(H?.creationScope??U).importNode(C,!0);_.currentNode=L;let r=_.nextNode(),e=0,i=0,t=V[0];for(;t!==void 0;){if(e===t.index){let m;t.type===2?m=new q(r,r.nextSibling,this,H):t.type===1?m=new t.ctor(r,t.name,t.strings,this,H):t.type===6&&(m=new x1(r,this,H)),this._$AV.push(m),t=V[++i]}e!==t?.index&&(r=_.nextNode(),e++)}return _.currentNode=U,L}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},q=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,L){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=G(this,H,C),r1(H)?H===p||H==null||H===""?(this._$AH!==p&&this._$AR(),this._$AH=p):H!==this._$AH&&H!==B&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):A2(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==p&&r1(this._$AH)?this._$AA.nextSibling.data=H:this.T(U.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,L=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=e1.createElement(d2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(C);else{let r=new m1(L,this),e=r.u(this.options);r.p(C),this.T(e),this._$AH=r}}_$AC(H){let C=o2.get(H.strings);return C===void 0&&o2.set(H.strings,C=new e1(H)),C}k(H){P1(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,L=0;for(let r of H)L===C.length?C.push(V=new M(this.O(M1()),this.O(M1()),this,this.options)):V=C[L],V._$AI(r),L++;L<C.length&&(this._$AR(V&&V._$AB.nextSibling,L),C.length=L)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=L2(H).nextSibling;L2(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},Q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,L,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=H,this.name=C,this._$AM=L,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=p}_$AI(H,C=this,V,L){let r=this.strings,e=!1;if(r===void 0)H=G(this,H,C,0),e=!r1(H)||H!==this._$AH&&H!==B,e&&(this._$AH=H);else{let i=H,t,m;for(H=r[0],t=0;t<r.length-1;t++)m=G(this,i[V+t],C,t),m===B&&(m=this._$AH[t]),e||=!r1(m)||m!==this._$AH[t],m===p?H=p:H!==p&&(H+=(m??"")+r[t+1]),this._$AH[t]=m}e&&!L&&this.j(H)}j(H){H===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},n1=class extends Q{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===p?void 0:H}},v1=class extends Q{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==p)}},l1=class extends Q{constructor(H,C,V,L,r){super(H,C,V,L,r),this.type=5}_$AI(H,C=this){if((H=G(this,H,C,0)??p)===B)return;let V=this._$AH,L=H===p&&V!==p||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,r=H!==p&&(V===p||L);L&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},x1=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){G(this,H)}},m2={M:w1,P:w,A:B1,C:1,L:p2,R:m1,D:A2,V:G,I:q,H:Q,N:v1,U:l1,B:n1,F:x1},H5=y1.litHtmlPolyfillSupport;H5?.(e1,q),(y1.litHtmlVersions??=[]).push("3.3.3");var n2=(M,H,C)=>{let V=C?.renderBefore??H,L=V._$litPart$;if(L===void 0){let r=C?.renderBefore??null;V._$litPart$=L=new q(H.insertBefore(M1(),r),r,void 0,C??{})}return L._$AI(M),L};var F1=globalThis,c=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=n2(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};c._$litElement$=!0,c.finalized=!0,F1.litElementHydrateSupport?.({LitElement:c});var V5=F1.litElementPolyfillSupport;V5?.({LitElement:c});(F1.litElementVersions??=[]).push("4.2.2");var L5={attribute:!0,type:String,converter:V1,reflect:!1,hasChanged:d1},M5=(M=L5,H,C)=>{let{kind:V,metadata:L}=C,r=globalThis.litPropertyMetadata.get(L);if(r===void 0&&globalThis.litPropertyMetadata.set(L,r=new Map),V==="setter"&&((M=Object.create(M)).wrapped=!0),r.set(C.name,M),V==="accessor"){let{name:e}=C;return{set(i){let t=H.get.call(this);H.set.call(this,i),this.requestUpdate(e,t,M,!0,i)},init(i){return i!==void 0&&this.C(e,void 0,M,i),i}}}if(V==="setter"){let{name:e}=C;return function(i){let t=this[e];H.call(this,i),this.requestUpdate(e,t,M,!0,i)}}throw Error("Unsupported decorator location: "+V)};function x(M){return(H,C)=>typeof C=="object"?M5(M,H,C):((V,L,r)=>{let e=L.hasOwnProperty(r);return L.constructor.createProperty(r,V),e?Object.getOwnPropertyDescriptor(L,r):void 0})(M,H,C)}function u(M){return x({...M,state:!0,attribute:!1})}var z=(M,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(M,H,C),C);function v2(M,H){return(C,V,L)=>{let r=e=>e.renderRoot?.querySelector(M)??null;if(H){let{get:e,set:i}=typeof V=="object"?C:L??(()=>{let t=Symbol();return{get(){return this[t]},set(m){this[t]=m}}})();return z(C,V,{get(){let t=e.call(this);return t===void 0&&(t=r(this),(t!==null||this.hasUpdated)&&i.call(this,t)),t}})}return z(C,V,{get(){return r(this)}})}}function l2(M,H,C=4){let V=H-M;if(!(V>0))return{values:[M],step:Math.abs(M)||1};let L=V/C,r=10**Math.floor(Math.log10(L)),e=[1,2,2.5,5,10].map(t=>t*r).find(t=>t>=L*.999),i=[];for(let t=Math.ceil(M/e-1e-9);t*e<=H*(1+1e-12);t++)i.push(Number((t*e).toPrecision(12)));return{values:i,step:e}}function x2(M){let H=1/0,C=-1/0;for(let L of M)L<H&&(H=L),L>C&&(C=L);let V=(C-H)*.06||Math.abs(C)*.01||1;return[H-V,C+V]}function R1(M,H){let C=-1/0,V=1/0,L=0;for(let[,e]of M)C=Math.max(C,e),V=Math.min(V,e),L=Math.min(L,(e/C-1)*100);let r=M.at(-1)?.[1];return{high:C,low:V,drawdown:L,change:H&&r!==void 0?(r/H-1)*100:null}}function Z2(M,H,C){let V=[];for(let L=0;L<H;L++){let r=Math.round((L+.5)/H*(M.length-1)),e=C(M[r][0]);V.at(-1)?.text!==e&&V.push({index:r,text:e})}return V}function s2(M,H){if(H!=="ytd")return H;let C=(M.at(-1)[0]-M[0][0])/86400;return C<=1.5?"1d":C<=10?"1w":C<=45?"1m":H}var b=S`
  :host { font: 400 var(--fs-body)/1.5 var(--font-text); color: var(--ink); -webkit-font-smoothing: antialiased; }
  *, *::before, *::after { box-sizing: border-box; }
  p, h1, h2, h3, ul, dl, dd { margin: 0; padding: 0; }
  ul { list-style: none; }
  h1, h2, h3 { font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; }
  h1 { font-size: var(--fs-hero); }
  h2 { font-size: var(--fs-large); }
  h3 { font-size: var(--fs-body); }
  button, input, select { font: inherit; color: inherit; }
  .stack { display: flex; flex-direction: column; gap: var(--sp-4); }
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--sp-4);
    min-width: 0;
    padding: var(--sp-5);
    border-radius: var(--r-card);
    background: var(--surface);
    box-shadow: var(--shadow-sm);
  }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--sp-2);
    min-height: var(--target);
    padding: 0 var(--sp-5);
    border: 1px solid var(--border);
    border-radius: var(--r-field);
    background: var(--surface);
    font-weight: 600;
    cursor: pointer;
  }
  .btn svg, .icon-btn svg { width: 22px; height: 22px; flex: none; }
  .btn--primary { background: var(--ink); border-color: var(--ink); color: var(--surface); }
  .btn--danger { background: var(--danger); border-color: var(--danger); color: #fff; }
  .btn--small { min-height: 40px; padding: 0 var(--sp-4); font-size: 0.9375rem; }
  .btn--quiet { border-color: transparent; background: none; color: var(--ink-soft); }
  .icon-btn--quiet { border-color: transparent; background: none; color: var(--ink-soft); }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-row { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
  .icon-btn {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border: 1px solid var(--border);
    border-radius: 50%;
    background: var(--surface);
    cursor: pointer;
  }
  .field { display: flex; flex-direction: column; gap: var(--sp-1); font-weight: 600; }
  .input {
    width: 100%;
    min-height: var(--target);
    padding: 0 var(--sp-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--r-field);
    background: var(--surface);
    /* Not smaller: iPhones zoom in on fields below 16px */
    font-size: 1rem;
    font-weight: 400;
  }
  button:focus-visible, .input:focus-visible, .file:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--sp-4); }
  .fields > .wide { grid-column: 1 / -1; }
  .input--amount { text-align: right; font-variant-numeric: tabular-nums; }
  select.input { appearance: auto; }
  .chips { display: flex; flex-wrap: wrap; gap: var(--sp-2); }
  .chip {
    min-height: 40px;
    padding: 0 var(--sp-3);
    border: 1px solid var(--border);
    border-radius: var(--r-pill);
    background: var(--surface);
    cursor: pointer;
  }
  .chip[aria-pressed="true"] { border-color: var(--ink); background: var(--ink); color: var(--surface); }
  .segments { display: flex; gap: var(--sp-1); padding: var(--sp-1); border-radius: 12px; background: var(--surface-2); }
  .segments button { flex: 1; min-height: 40px; padding: 0 var(--sp-3); border: 0; border-radius: 9px; background: none; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
  .segments button[aria-pressed="true"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); }
  .group { display: flex; flex-direction: column; gap: var(--sp-2); }
  .group > .label { font-weight: 600; }
  .total { display: flex; justify-content: space-between; gap: var(--sp-3); font-weight: 600; }
  .person { display: inline-flex; align-items: center; gap: 6px; }
  .person::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: var(--person); }
  .soft { color: var(--ink-soft); }
  .small { font-size: var(--fs-small); }
  .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
  .error-text { color: var(--danger); font-weight: 600; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
  @keyframes sheet-in { from { transform: translateY(40px); opacity: 0; } }
`;var r5=8,e5=24,O=class extends c{constructor(){super(...arguments);this.range="1m";this.name="";this.height=260;this.mini=!1;this.active=-1;this.width=0;this.left=0;this.resize=new ResizeObserver(([C])=>this.width=C.contentRect.width);this.onPointer=C=>{let V=C.currentTarget.getBoundingClientRect(),L=this.data.points.length-1;this.active=Math.min(L,Math.max(0,Math.round((C.clientX-V.left-this.left)/(V.width-this.left)*L)))};this.onKey=C=>{let V=this.data.points.length-1,L=Math.max(1,Math.round(V/60)),r=this.active<0?V:this.active,e={ArrowLeft:r-L,ArrowRight:r+L,Home:0,End:V,Escape:-1}[C.key];e!==void 0&&(C.preventDefault(),this.active=C.key==="Escape"?-1:Math.min(V,Math.max(0,e)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}willUpdate(C){(C.has("data")||C.has("range"))&&(this.active=-1)}render(){let{data:C,width:V,height:L,mini:r,format:e,range:i,t}=this;if(!C||!V)return a`<div style="height:${L}px"></div>`;let{points:m,base:v,currency:o}=C,A=m.at(-1)[1],d=A>v?"up":A<v?"down":"flat",l=i==="1d",Z=m.map(s=>s[1]),[N,X]=x2(l?[...Z,v]:Z),O1=r?void 0:l2(N,X),K1=O1?.values.map(s=>e.axis(s,O1.step))??[],T=this.left=r?0:Math.max(...K1.map(s=>s.length),0)*7+10,J=r?3:r5,W2=r?3:e5,g1=L-J-W2,t1=V-(r?2:6),F=s=>T+(t1-T)*s/(m.length-1),W=s=>J+g1*(1-(s-N)/(X-N)),q1=Z.map((s,i1)=>`${i1?"L":"M"}${F(i1).toFixed(1)} ${W(s).toFixed(1)}`).join(""),I2=`${q1}V${J+g1}H${T}Z`,j1=R`<g class=${d}>
      <path class="area" d=${I2}></path>
      ${l?R`<line class="base" x1=${T} x2=${t1} y1=${W(v)} y2=${W(v)}></line>`:p}
      <path class="line" d=${q1}></path>
    </g>`;if(r)return a`<svg viewBox="0 0 ${V} ${L}" height=${L} aria-hidden="true">${j1}</svg>`;let{active:f}=this,Y1=s2(m,i),_2=Math.max(2,Math.min(6,Math.floor((t1-T)/90)));return a`
      <svg class="full" viewBox="0 0 ${V} ${L}" height=${L} tabindex="0" role="img"
        aria-label=${t("chart.label",{name:this.name,range:t(`long.${i}`)})}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${()=>this.active=-1} @blur=${()=>this.active=-1}>
        ${O1.values.map((s,i1)=>R`<line class="rule" x1=${T} x2=${V} y1=${W(s)} y2=${W(s)}></line>
          <text x=${T-8} y=${W(s)+4} text-anchor="end">${K1[i1]}</text>`)}
        ${j1}
        ${Z2(m,_2,s=>e.tick(s,Y1)).map(s=>R`<text x=${F(s.index)} y=${L-6} text-anchor="middle">${s.text}</text>`)}
        ${f>=0?R`<line class="cross" x1=${F(f)} x2=${F(f)} y1=${J} y2=${J+g1}></line>
              <g class=${d}><circle class="dot" cx=${F(f)} cy=${W(Z[f])} r="5"></circle></g>`:p}
      </svg>
      ${f>=0?a`<div class="tip" role="status" style=${F(f)>(T+t1)/2?`right:${V-F(f)+12}px`:`left:${F(f)+12}px`}>
            <span class="soft">${e.at(m[f][0],Y1)}</span>
            <strong class="num">${e.price(Z[f],o)}</strong>
            <span class="num">${e.change((Z[f]/v-1)*100)}</span>
          </div>`:p}
    `}};O.styles=[b,S`
      :host { display: block; position: relative; min-width: 0; }
      svg { display: block; width: 100%; }
      svg.full { touch-action: pan-y; cursor: crosshair; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      .up { color: var(--up); }
      .down { color: var(--down); }
      .flat { color: var(--flat); }
      .rule { stroke: var(--border); stroke-width: 1; }
      .base { stroke: var(--ink-soft); stroke-width: 1; stroke-dasharray: 2 4; }
      .line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
      .area { fill: currentColor; opacity: 0.1; }
      .cross { stroke: var(--ink-soft); stroke-width: 1; }
      .dot { fill: currentColor; stroke: var(--surface); stroke-width: 2; }
      .tip {
        position: absolute;
        top: 0;
        display: grid;
        padding: var(--sp-1) var(--sp-3);
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface);
        font-size: var(--fs-small);
        line-height: 1.4;
        white-space: nowrap;
        pointer-events: none;
      }
      .tip strong { font-size: var(--fs-body); }
    `],n([x({attribute:!1})],O.prototype,"data",2),n([x({attribute:!1})],O.prototype,"range",2),n([x({attribute:!1})],O.prototype,"t",2),n([x({attribute:!1})],O.prototype,"format",2),n([x()],O.prototype,"name",2),n([x({type:Number})],O.prototype,"height",2),n([x({type:Boolean})],O.prototype,"mini",2),n([u()],O.prototype,"active",2),n([u()],O.prototype,"width",2);var S2={"common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.back":"Zurück zur Liste","common.retry":"Nochmal versuchen","filter.label":"Art","filter.all":"Alle","filter.crypto":"Krypto","filter.etf":"ETFs","range.label":"Zeitraum","range.1d":"1T","range.1w":"1W","range.1m":"1M","range.3m":"3M","range.6m":"6M","range.ytd":"YTD","range.1y":"1J","range.5y":"5J","range.max":"Max","long.1d":"1 Tag","long.1w":"1 Woche","long.1m":"1 Monat","long.3m":"3 Monate","long.6m":"6 Monate","long.ytd":"seit Jahresanfang","long.1y":"1 Jahr","long.5y":"5 Jahre","long.max":"gesamter Zeitraum","empty.title":"Noch nichts auf der Liste","empty.text":"Füge Kryptowährungen und ETFs hinzu, um ihre Kurse hier zu sehen.","empty.admin":"Hinzufügen kann sie ein Administrator.","add.title":"Hinzufügen","add.search":"Suchen","add.hint_crypto":"Name oder Kürzel, z. B. Bitcoin oder ETH","add.hint_etf":"Name, ISIN oder Kürzel, z. B. MSCI World","add.none":"Nichts gefunden. Bei ETFs klappt es am sichersten mit der ISIN.","add.add":"Hinzufügen: {name}","add.added":"Schon auf der Liste","add.exchange":"Denselben ETF gibt es an mehreren Börsen, teils in anderer Währung. XETRA und andere deutsche Börsen handeln in Euro.","edit.remove":"Von der Liste entfernen","edit.remove_title":"„{name}“ entfernen?","edit.remove_text":"Die beiden Sensoren werden mit entfernt. Automationen, die sie nutzen, laufen dann nicht mehr.","edit.remove_ok":"Entfernen","chart.label":"Kursverlauf {name}, {range}. Mit den Pfeiltasten einzelne Werte ansehen.","quote.at":"Stand {time}","quote.stale":"Seit {time} keine neuen Kurse","quote.none":"Noch kein Kurs","info.range":"Im Zeitraum: {range}","info.high":"Höchster Kurs","info.low":"Tiefster Kurs","info.drawdown":"Größter Rückgang","info.performance":"Entwicklung","info.figures":"Kennzahlen","info.day":"Tagesspanne","info.day_crypto":"Spanne 24 Stunden","info.year":"Spanne 52 Wochen","info.volume_crypto":"Handelsvolumen 24 Stunden","info.volume_etf":"Gehandelte Anteile heute","info.market_cap":"Marktkapitalisierung","info.rank":"Rang nach Marktkapitalisierung","info.supply":"Im Umlauf","info.max_supply":"Höchstmenge","info.ath":"Allzeithoch","info.ath_change":"Abstand zum Allzeithoch","info.exchange":"Börse","info.since":"Kurse seit","info.dividends":"Ausschüttungen, 12 Monate","info.yield":"Ausschüttungsrendite","info.last_dividend":"Letzte Ausschüttung","info.change_day":"Heute","info.change_day_crypto":"24 Stunden","info.change_1w":"1 Woche","info.change_1m":"1 Monat","info.change_ytd":"Seit Jahresanfang","info.change_1y":"1 Jahr","info.price_only":"Reine Kursentwicklung, Ausschüttungen sind nicht eingerechnet.","source.crypto":"Quelle: CoinGecko, Kursverlauf teils Yahoo Finance","source.etf":"Quelle: Yahoo Finance, Kurse können verzögert sein","error.rate_limit":"Die Kursquelle nimmt gerade keine weiteren Anfragen an. In ein paar Minuten geht es wieder.","error.one_year_only":"Für diese Kryptowährung gibt es nur Kurse aus dem letzten Jahr.","error.no_data":"Für diesen Zeitraum gibt es keine Kurse.","error.not_found":"Dazu gibt es keine Kurse.","error.no_answer":"Die Kursquelle ist gerade nicht erreichbar.","error.refused":"Die Kursquelle hat die Anfrage abgelehnt.","error.exists":"Steht schon auf der Liste.","error.too_many":"Die Liste ist voll.","error.changed":"Die Liste hat sich inzwischen geändert.","error.other":"Das hat nicht geklappt: {message}","settings.title":"Einstellungen","settings.overview":"Charts in der Übersicht","settings.detail":"Chart in der Detailansicht","settings.order":"Reihenfolge","settings.manual":"Eigene","settings.name":"Alphabetisch","settings.drag":"{name}, Platz {place} von {count}. Ziehen oder mit den Pfeiltasten verschieben.","settings.note":"Gilt für alle, die die Watchlist öffnen. Bei Dashboard-Karten stellst du die Größe im Karten-Editor ein.","size.s":"Klein","size.m":"Mittel","size.l":"Groß","size.xl":"Sehr groß","card.size":"Größe des Charts","card.name":"Watchlist","card.description":"Kurse von Kryptowährungen und ETFs mit Chart, Zeitraum und Kennzahlen.","card.title":"Titel","card.assets":"Werte (leer = alle)","card.range":"Zeitraum beim Öffnen","card.show_ranges":"Zeiträume zur Auswahl anzeigen","card.show_info":"Kennzahlen anzeigen","card.choose":"Wert","card.open":"In der Watchlist öffnen"},t5={"common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.back":"Back to the list","common.retry":"Try again","filter.label":"Type","filter.all":"All","filter.crypto":"Crypto","filter.etf":"ETFs","range.label":"Range","range.1d":"1D","range.1w":"1W","range.1m":"1M","range.3m":"3M","range.6m":"6M","range.ytd":"YTD","range.1y":"1Y","range.5y":"5Y","range.max":"Max","long.1d":"1 day","long.1w":"1 week","long.1m":"1 month","long.3m":"3 months","long.6m":"6 months","long.ytd":"year to date","long.1y":"1 year","long.5y":"5 years","long.max":"all time","empty.title":"Nothing on the list yet","empty.text":"Add coins and ETFs to see their prices here.","empty.admin":"An administrator can add them.","add.title":"Add","add.search":"Search","add.hint_crypto":"Name or symbol, e.g. Bitcoin or ETH","add.hint_etf":"Name, ISIN or symbol, e.g. MSCI World","add.none":"Nothing found. For ETFs, the ISIN works best.","add.add":"Add {name}","add.added":"Already on the list","add.exchange":"The same ETF trades on several exchanges, partly in different currencies.","edit.remove":"Remove from the list","edit.remove_title":"Remove “{name}”?","edit.remove_text":"Its two sensors are removed as well. Automations using them will stop working.","edit.remove_ok":"Remove","chart.label":"Price of {name}, {range}. Use the arrow keys to read single values.","quote.at":"As of {time}","quote.stale":"No new prices since {time}","quote.none":"No price yet","info.range":"In this range: {range}","info.high":"Highest price","info.low":"Lowest price","info.drawdown":"Largest decline","info.performance":"Performance","info.figures":"Key figures","info.day":"Day range","info.day_crypto":"24-hour range","info.year":"52-week range","info.volume_crypto":"24-hour volume","info.volume_etf":"Shares traded today","info.market_cap":"Market cap","info.rank":"Rank by market cap","info.supply":"In circulation","info.max_supply":"Maximum supply","info.ath":"All-time high","info.ath_change":"From all-time high","info.exchange":"Exchange","info.since":"Prices since","info.dividends":"Distributions, 12 months","info.yield":"Distribution yield","info.last_dividend":"Last distribution","info.change_day":"Today","info.change_day_crypto":"24 hours","info.change_1w":"1 week","info.change_1m":"1 month","info.change_ytd":"Year to date","info.change_1y":"1 year","info.price_only":"Price only, distributions are not included.","source.crypto":"Source: CoinGecko, charts partly from Yahoo Finance","source.etf":"Source: Yahoo Finance, prices may be delayed","error.rate_limit":"The price source accepts no more requests right now. It will work again in a few minutes.","error.one_year_only":"Only the last year is available for this coin.","error.no_data":"There are no prices for this range.","error.not_found":"There are no prices for this.","error.no_answer":"The price source cannot be reached right now.","error.refused":"The price source refused the request.","error.exists":"Already on the list.","error.too_many":"The list is full.","error.changed":"The list has changed in the meantime.","error.other":"That didn’t work: {message}","settings.title":"Settings","settings.overview":"Charts in the overview","settings.detail":"Chart in the detail view","settings.order":"Order","settings.manual":"Custom","settings.name":"Alphabetical","settings.drag":"{name}, place {place} of {count}. Drag, or move with the arrow keys.","settings.note":"Applies to everybody who opens the watchlist. For dashboard cards, set the size in the card editor.","size.s":"Small","size.m":"Medium","size.l":"Large","size.xl":"Very large","card.size":"Chart size","card.name":"Watchlist","card.description":"Prices of coins and ETFs with chart, range and key figures.","card.title":"Title","card.assets":"Assets (empty = all)","card.range":"Range when opened","card.show_ranges":"Offer the ranges to choose from","card.show_info":"Show key figures","card.choose":"Asset","card.open":"Open in the watchlist"};function D1(M){let H=M.startsWith("de")?S2:t5;return(C,V)=>{let L=H[C];return V?L.replace(/\{(\w+)\}/g,(r,e)=>String(V[e]??"")):L}}var u2=(M,H)=>!!M&&typeof M=="object"&&H in M,D=(M,H)=>{let C=u2(M,"code")?`error.${String(M.code)}`:"";return C in S2?H(C):H("error.other",{message:u2(M,"message")&&M.message?String(M.message):String(M)})};var E1="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var $1="M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z";var N1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var W1="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var I1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var _1="M21 11H3V9H21V11M21 13H3V15H21V13Z";var j="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var g=M=>R`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var k=class extends c{constructor(){super(...arguments);this.kind="crypto";this.busy=!1;this.error="";this.query="";this.search=0}connectedCallback(){super.connectedCallback(),this.store.attach(this)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}async run(){let C=this.query.trim();if(C.length<2)return;let V=++this.search;this.busy=!0,this.error="";try{let L=await this.store.search(this.kind,C);V===this.search&&(this.results=L)}catch(L){V===this.search&&(this.error=D(L,this.t))}V===this.search&&(this.busy=!1)}choose(C){C!==this.kind&&(this.kind=C,this.search++,this.busy=!1,this.results=void 0,this.error="",this.run())}async add(C){this.adding=C.ref,this.error="";try{await this.store.add(this.kind,C)}catch(V){this.error=D(V,this.t)}this.adding=void 0}row(C){let V=this.store.data?.assets.some(L=>L.kind===this.kind&&L.ref===C.ref);return a`<li>
      <div><p>${C.name}</p><p class="soft small">${[C.symbol,C.detail].filter(Boolean).join(" · ")}</p></div>
      ${V?a`<span class="soft small">${this.t("add.added")}</span>`:a`<button type="button" class="icon-btn" ?disabled=${!!this.adding} aria-label=${this.t("add.add",{name:`${C.name} ${C.detail}`})} @click=${()=>this.add(C)}>${g(j)}</button>`}
    </li>`}render(){let{t:C,kind:V,results:L}=this;return a`
      <div class="segments" role="group" aria-label=${C("filter.label")}>
        ${["crypto","etf"].map(r=>a`<button type="button" aria-pressed=${r===V} @click=${()=>this.choose(r)}>${C(`filter.${r}`)}</button>`)}
      </div>
      <form @submit=${r=>{r.preventDefault(),this.run()}}>
        <input class="input" type="search" enterkeyhint="search" autocomplete="off" autofocus maxlength="120" aria-label=${C(`add.hint_${V}`)} placeholder=${C(`add.hint_${V}`)}
          @input=${r=>this.query=r.target.value}>
        <button class="btn btn--primary" ?disabled=${this.busy}>${C("add.search")}</button>
      </form>
      ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:p}
      <div role="status">${this.busy?C("common.loading"):L&&!L.length?C("add.none"):p}</div>
      ${L?.length&&!this.busy?a`<ul>${L.map(r=>this.row(r))}</ul>${V==="etf"?a`<p class="soft small">${C("add.exchange")}</p>`:p}`:p}
    `}};k.styles=[b,S`
      :host { display: flex; flex-direction: column; gap: var(--sp-4); }
      form { display: flex; gap: var(--sp-2); }
      li { display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-2) 0; border-top: 1px solid var(--border); }
      li > div { flex: 1; min-width: 0; }
      li p { overflow-wrap: anywhere; }
    `],n([x({attribute:!1})],k.prototype,"store",2),n([x({attribute:!1})],k.prototype,"t",2),n([u()],k.prototype,"kind",2),n([u()],k.prototype,"results",2),n([u()],k.prototype,"busy",2),n([u()],k.prototype,"adding",2),n([u()],k.prototype,"error",2);var E=class extends c{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=C=>{C.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return a`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${g(N1)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};E.styles=[b,S`
      .sheet {
        width: min(100%, 560px);
        max-width: 100%;
        max-height: 92dvh;
        margin: auto auto 0;
        padding: 0;
        border: var(--stroke) solid var(--border);
        border-bottom: 0;
        border-radius: 24px 24px 0 0;
        background: var(--surface);
        color: var(--ink);
      }
      .sheet::backdrop { background: rgb(0 0 0 / 0.4); }
      .sheet[open] { animation: sheet-in 220ms cubic-bezier(0.2, 0.9, 0.3, 1.1); }
      .body {
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
        padding: var(--sp-5) var(--sp-4) calc(env(safe-area-inset-bottom) + var(--sp-5));
      }
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .head h2 { font-size: var(--fs-title); font-weight: 600; }
      @media (min-width: 600px) {
        .sheet { margin: auto; border-bottom: var(--stroke) solid var(--border); border-radius: 24px; }
      }
    `],n([x()],E.prototype,"heading",2),n([x({attribute:"close-label"})],E.prototype,"closeLabel",2),n([v2("dialog")],E.prototype,"dialog",2);var c2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},h2=M=>(...H)=>({_$litDirective$:M,values:H}),Z1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,V){this._$Ct=H,this._$AM=C,this._$Ci=V}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var{I:i5}=m2,O2=M=>M;var g2=()=>document.createComment(""),Y=(M,H,C)=>{let V=M._$AA.parentNode,L=H===void 0?M._$AB:H._$AA;if(C===void 0){let r=V.insertBefore(g2(),L),e=V.insertBefore(g2(),L);C=new i5(r,e,M,M.options)}else{let r=C._$AB.nextSibling,e=C._$AM,i=e!==M;if(i){let t;C._$AQ?.(M),C._$AM=M,C._$AP!==void 0&&(t=M._$AU)!==e._$AU&&C._$AP(t)}if(r!==L||i){let t=C._$AA;for(;t!==r;){let m=O2(t).nextSibling;O2(V).insertBefore(t,L),t=m}}}return C},$=(M,H,C=M)=>(M._$AI(H,C),M),o5={},f2=(M,H=o5)=>M._$AH=H,k2=M=>M._$AH,s1=M=>{M._$AR(),M._$AA.remove()};var b2=(M,H,C)=>{let V=new Map;for(let L=H;L<=C;L++)V.set(M[L],L);return V},y2=h2(class extends Z1{constructor(M){if(super(M),M.type!==c2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(M,H,C){let V;C===void 0?C=H:H!==void 0&&(V=H);let L=[],r=[],e=0;for(let i of M)L[e]=V?V(i,e):e,r[e]=C(i,e),e++;return{values:r,keys:L}}render(M,H,C){return this.dt(M,H,C).values}update(M,[H,C,V]){let L=k2(M),{values:r,keys:e}=this.dt(H,C,V);if(!Array.isArray(L))return this.ut=e,r;let i=this.ut??=[],t=[],m,v,o=0,A=L.length-1,d=0,l=r.length-1;for(;o<=A&&d<=l;)if(L[o]===null)o++;else if(L[A]===null)A--;else if(i[o]===e[d])t[d]=$(L[o],r[d]),o++,d++;else if(i[A]===e[l])t[l]=$(L[A],r[l]),A--,l--;else if(i[o]===e[l])t[l]=$(L[o],r[l]),Y(M,t[l+1],L[o]),o++,l--;else if(i[A]===e[d])t[d]=$(L[A],r[d]),Y(M,L[o],L[A]),A--,d++;else if(m===void 0&&(m=b2(e,d,l),v=b2(i,o,A)),m.has(i[o]))if(m.has(i[A])){let Z=v.get(e[d]),N=Z!==void 0?L[Z]:null;if(N===null){let X=Y(M,L[o]);$(X,r[d]),t[d]=X}else t[d]=$(N,r[d]),Y(M,L[o],N),L[Z]=null;d++}else s1(L[A]),A--;else s1(L[o]),o++;for(;d<=l;){let Z=Y(M,t[l+1]);$(Z,r[d]),t[d++]=Z}for(;o<=A;){let Z=L[o++];Z!==null&&s1(Z)}return this.ut=e,f2(M,t),B}});var w2=(M,H,C)=>{let V=[...M];return V.splice(C,0,...V.splice(H,1)),V},B2=(M,H,C)=>{let V=H;for(;V>0&&C<M[V-1].top+M[V-1].height/2;)V--;for(;V<M.length-1&&C>M[V+1].top+M[V+1].height/2;)V++;return V};var u1=56,P2=8,P=class extends c{constructor(){super(...arguments);this.assets=[]}willUpdate(C){C.has("assets")&&(this.pending=void 0)}disconnectedCallback(){super.disconnectedCallback(),this.stop()}reset(){this.pending=void 0}get list(){return this.pending??this.assets}get scroller(){return this.closest("wl-sheet")?.shadowRoot?.querySelector("dialog")}stop(){clearInterval(this.timer),this.drag=void 0}start(C,V){if(C.button!==0||this.drag)return;C.currentTarget.setPointerCapture(C.pointerId);let L=[...this.renderRoot.querySelectorAll("li")].map(r=>{let{top:e,height:i}=r.getBoundingClientRect();return{top:e,height:i}});this.drag={id:this.list[V].id,from:V,to:V,startY:C.clientY,y:C.clientY,startScroll:this.scroller?.scrollTop??0,rows:L},this.timer=setInterval(()=>this.scrollAtEdge(),16)}get offset(){let C=this.drag;return C.y-C.startY+(this.scroller?.scrollTop??0)-C.startScroll}follow(C){let V=this.drag;if(!V)return;V.y=C;let L=V.rows[V.from];this.drag={...V,to:B2(V.rows,V.from,L.top+L.height/2+this.offset)}}scrollAtEdge(){let{scroller:C,drag:V}=this;if(!C||!V)return;let{top:L,bottom:r}=C.getBoundingClientRect(),e=V.y<L+u1?-P2:V.y>r-u1?P2:0,i=C.scrollTop,t=this.getBoundingClientRect();!e||(e<0?t.top>=L+u1:t.bottom<=r-u1)||(C.scrollTop+=e,C.scrollTop!==i&&this.follow(V.y))}drop(){let C=this.drag;this.stop(),C&&C.from!==C.to&&this.commit(C.from,C.to)}commit(C,V){this.pending=w2(this.list,C,V),this.dispatchEvent(new CustomEvent("sorted",{detail:this.pending.map(L=>L.id)}))}async onKey(C,V){if(C.key==="Escape"&&this.drag){C.preventDefault(),this.stop();return}let L=V+({ArrowUp:-1,ArrowDown:1}[C.key]??0);L!==V&&(C.preventDefault(),!(this.drag||L<0||L>=this.list.length)&&(this.commit(V,L),await this.updateComplete,this.renderRoot.querySelectorAll(".handle")[L]?.focus()))}shift(C){let V=this.drag;if(!V)return"";if(C===V.from)return`transform:translateY(${this.offset}px)`;let L=V.rows[V.from].height;return C>V.from&&C<=V.to?`transform:translateY(${-L}px)`:C<V.from&&C>=V.to?`transform:translateY(${L}px)`:""}render(){let{list:C,drag:V,t:L}=this;return a`<ul class=${V?"dragging":""}>
      ${y2(C,r=>r.id,(r,e)=>a`<li class=${r.id===V?.id?"held":""} style=${this.shift(e)}>
          <button type="button" class="handle" aria-label=${L("settings.drag",{name:r.name,place:e+1,count:C.length})}
            @pointerdown=${i=>this.start(i,e)} @pointermove=${i=>this.follow(i.clientY)}
            @pointerup=${this.drop} @pointercancel=${this.stop} @keydown=${i=>this.onKey(i,e)}>${g(_1)}</button>
          <span class="name">${r.name}</span><span class="soft small">${r.symbol}</span>
        </li>`)}
    </ul>`}};P.styles=[b,S`
      :host { display: block; user-select: none; -webkit-user-select: none; }
      li { position: relative; display: flex; align-items: center; gap: var(--sp-2); min-height: 48px; border-bottom: 1px solid var(--border); background: var(--surface); }
      li:last-child { border-bottom: 0; }
      .dragging li { transition: transform 150ms; }
      .dragging li.held { z-index: 1; border-color: transparent; border-radius: 8px; box-shadow: 0 4px 16px rgb(0 0 0 / 0.25); transition: none; }
      .handle { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: none; color: var(--ink-soft); cursor: grab; touch-action: none; }
      .held .handle { cursor: grabbing; }
      .handle svg { width: 24px; height: 24px; }
      .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    `],n([x({attribute:!1})],P.prototype,"assets",2),n([x({attribute:!1})],P.prototype,"t",2),n([u()],P.prototype,"drag",2),n([u()],P.prototype,"pending",2);var A5=M=>{let H=Math.abs(M);return H>=1||H===0?2:Math.min(10,3-Math.floor(Math.log10(H)))},a5=["1d","1w","1m"];function U1(M){let H=new Map,C=o=>{let A=JSON.stringify(o),d=H.get(A);return d||H.set(A,d=new Intl.NumberFormat(M,o)),d},V=o=>{let A=new Intl.DateTimeFormat(M,o);return d=>A.format(d*1e3)},L=V({hour:"2-digit",minute:"2-digit"}),r=V({weekday:"short",day:"numeric"}),e=V({day:"numeric",month:"short"}),i=V({month:"short",year:"2-digit"}),t=V({year:"numeric"}),m=V({day:"2-digit",month:"2-digit",year:"numeric"}),v=V({day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return{price:(o,A)=>{let d=A5(o),l={minimumFractionDigits:d,maximumFractionDigits:d};return A?C({style:"currency",currency:A,...l}).format(o):C(l).format(o)},change:o=>C({style:"percent",minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:"exceptZero"}).format(o/100),percent:o=>C({style:"percent",maximumFractionDigits:2}).format(o/100),big:(o,A)=>C({notation:"compact",maximumFractionDigits:1,...A?{style:"currency",currency:A}:{}}).format(o),axis:(o,A)=>{let d=0;for(;d<10&&Math.abs(A*10**d-Math.round(A*10**d))>1e-6;)d++;return C({minimumFractionDigits:d,maximumFractionDigits:d}).format(o)},day:m,moment:v,tick:(o,A)=>A==="1d"?L(o):A==="1w"?r(o):A==="max"?t(o):A==="5y"||A==="1y"?i(o):e(o),at:(o,A)=>a5.includes(A)?v(o):m(o)}}var S1=["1d","1w","1m","3m","6m","ytd","1y","5y","max"],T2=["s","m","l","xl"];var d5=2*3600,F2=S`
  .change { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .change::before { content: ""; border: 5px solid transparent; }
  .change.up { color: var(--up); }
  .change.up::before { border-bottom: 7px solid; border-top: 0; }
  .change.down { color: var(--down); }
  .change.down::before { border-top: 7px solid; border-bottom: 0; }
  .change.flat { color: var(--flat); }
  .change.flat::before { display: none; }
  /* All nine fit side by side on a phone */
  .ranges { gap: 0; }
  .ranges button { flex: 1 1 0; min-width: 0; padding: 0; font-size: 0.875rem; }
  .figures { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: var(--sp-5); }
  .figures h3 { margin-bottom: var(--sp-2); }
  .figures dl > div { display: flex; justify-content: space-between; gap: var(--sp-3); padding: 6px 0; border-top: 1px solid var(--border); }
  .figures dt { color: var(--ink-soft); }
  .figures dd { text-align: right; font-variant-numeric: tabular-nums; }
  .figures dl > .span { display: block; }
  .span dl { display: contents; }
  .span .ends { display: flex; justify-content: space-between; gap: var(--sp-3); font-variant-numeric: tabular-nums; }
  .track { position: relative; height: 4px; margin: 8px 6px; border-radius: 2px; background: var(--surface-2); }
  .track i { position: absolute; top: -4px; width: 12px; height: 12px; margin-left: -6px; border: 2px solid var(--surface); border-radius: 50%; background: var(--ink); }
  .wait { display: grid; place-content: center; justify-items: center; gap: var(--sp-3); padding: 0 var(--sp-4); color: var(--ink-soft); text-align: center; }
`,c1=(M,H)=>{if(M==null)return a`<span class="soft">–</span>`;let C=M>=.005?"up":M<=-.005?"down":"flat";return a`<span class="change ${C}">${H.change(C==="flat"?0:M)}</span>`},G1=(M,H,C)=>a`<div class="segments ranges" role="group" aria-label=${H("range.label")}>
    ${S1.map(V=>a`<button type="button" aria-pressed=${V===M} title=${H(`long.${V}`)} @click=${()=>C(V)}>${H(`range.${V}`)}</button>`)}
  </div>`,Q1=(M,H,{data:C})=>C?R1(C.points,C.base).change:H==="1d"?M.quote?.change_day:null,R2=(M,H,C)=>{let{quote:V,fetched:L}=M;return V?L&&Date.now()/1e3-L>d5?a`<span class="error-text">${H("quote.stale",{time:C.moment(L)})}</span>`:V.time?a`${H("quote.at",{time:C.moment(V.time)})}`:p:p},z1=(M,H,C,V,L,r,e=!1)=>{let{data:i,error:t,loading:m}=M.chart(H.id,C);return i?a`<wl-price-chart .data=${i} .range=${C} .t=${V} .format=${L} .name=${H.name} .height=${r} .mini=${e}></wl-price-chart>`:a`<div class="wait ${e?"small":""}" style="height:${r}px" role="status">
    <p>${m?V("common.loading"):D(t,V)}</p>
    ${m||e?p:a`<button type="button" class="btn btn--small" @click=${()=>M.retryChart(H.id,C)}>${V("common.retry")}</button>`}
  </div>`},p5=["change_day","change_1w","change_1m","change_ytd","change_1y"],D2=(M,H,C,V,L)=>{let r=H.quote;if(!r)return p;let e=H.kind==="crypto",i=(A,d,l=Z=>Z)=>d==null||d===""?p:a`<div><dt>${V(A)}</dt><dd>${l(d)}</dd></div>`,t=A=>L.price(A,r.currency),m=(A,d,l)=>{if(typeof d!="number"||typeof l!="number"||l<=d)return p;let Z=Math.min(100,Math.max(0,(r.price-d)/(l-d)*100));return a`<div class="span"><dt>${V(A)}</dt><dd><div class="track"><i style="left:${Z}%"></i></div>
      <div class="ends"><span>${t(d)}</span><span>${t(l)}</span></div></dd></div>`},v=M.chart(H.id,C).data,o=v&&R1(v.points,v.base);return a`<div class="figures">
    <section>
      <h3>${V("info.figures")}</h3>
      <dl>
        ${m(e?"info.day_crypto":"info.day",r.day_low,r.day_high)}
        ${m("info.year",r.year_low,r.year_high)}
        ${i("info.market_cap",r.market_cap,A=>L.big(A,r.currency))}
        ${i("info.rank",r.rank,A=>`#${A}`)}
        ${i(e?"info.volume_crypto":"info.volume_etf",r.volume,A=>L.big(A,e?r.currency:void 0))}
        ${i("info.supply",r.supply,A=>`${L.big(A)} ${H.symbol}`)}
        ${i("info.max_supply",r.max_supply,A=>`${L.big(A)} ${H.symbol}`)}
        ${i("info.ath",r.ath,A=>a`${t(A)}${r.ath_date?a` <span class="soft">(${L.day(r.ath_date)})</span>`:p}`)}
        ${i("info.ath_change",r.ath_change,A=>L.change(A))}
        ${i("info.dividends",r.dividends,t)}
        ${i("info.yield",r.dividend_yield,L.percent)}
        ${i("info.last_dividend",r.last_dividend,L.day)}
        ${i("info.exchange",r.exchange)}
        ${i("info.since",r.since,L.day)}
      </dl>
    </section>
    <section>
      <h3>${V("info.performance")}</h3>
      <dl>${p5.map(A=>i(e&&A==="change_day"?"info.change_day_crypto":`info.${A}`,r[A],d=>c1(d,L)))}</dl>
      ${r.dividends?a`<p class="soft small">${V("info.price_only")}</p>`:p}
    </section>
    ${o?a`<section>
          <h3>${V("info.range",{range:V(`long.${C}`)})}</h3>
          <dl>${i("info.high",o.high,t)}${i("info.low",o.low,t)}${i("info.drawdown",o.drawdown,A=>L.change(A))}</dl>
        </section>`:p}
  </div>`};var h1=class{constructor(){this.version=0;this.charts=new Map;this.hosts=new Set}attach(H){this.hosts.add(H)}detach(H){this.hosts.delete(H)}notify(){for(let H of this.hosts)H.requestUpdate()}connect(H){if(this.hass=H,this.unsubscribe)return;let C=H.connection.subscribeMessage(V=>this.handle(V),{type:"watchlist/subscribe"});this.unsubscribe=C,C.catch(V=>{this.unsubscribe===C&&(V?.code==="not_loaded"?this.reconnect():this.fatal=V,this.notify())})}disconnect(){clearTimeout(this.retry);let H=this.unsubscribe;this.unsubscribe=void 0,H?.then(C=>C()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),1500)}handle(H){"closed"in H?this.reconnect():(this.data=H,this.fatal=void 0,this.version++),this.notify()}asset(H){return this.data?.assets.find(C=>C.id===H)}chart(H,C){let V=`${H}|${C}`,L=this.charts.get(V);if(L&&(L.loading||L.version===this.version))return L;let r={data:L?.data,loading:!0,version:this.version};return this.charts.set(V,r),this.call("chart",{asset_id:H,range:C}).then(e=>Object.assign(r,{data:e,error:void 0,loading:!1}),e=>Object.assign(r,{error:e,loading:!1})).then(()=>this.notify()),r}retryChart(H,C){this.charts.delete(`${H}|${C}`),this.notify()}call(H,C){return this.hass.callWS({type:`watchlist/${H}`,...C})}search(H,C){return this.call("search",{kind:H,query:C})}add(H,{ref:C,name:V,symbol:L}){return this.call("add",{kind:H,ref:C,name:V,symbol:L})}setView(H){return this.call("view",H)}remove(H){return this.call("remove",{asset_id:H})}sort(H){return this.call("sort",{order:H})}};var E2=S`
  :host {
    --bg: var(--primary-background-color, #f4f5f7);
    --surface: var(--card-background-color, #ffffff);
    --surface-2: var(--secondary-background-color, #e9ebef);
    --ink: var(--primary-text-color, #1e2228);
    --ink-soft: var(--secondary-text-color, #5d6470);
    --border: var(--divider-color, #e6e8ec);
    --border-strong: var(--disabled-text-color, #a9aeb6);
    --accent: var(--primary-color, #03a9f4);
    --accent-soft: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
    --on-accent: var(--text-primary-color, #ffffff);
    --danger: var(--error-color, #d93f3f);
    /* Cards get a hairline instead of depth, like the rest of Home Assistant */
    --shadow-sm: 0 0 0 1px var(--divider-color, #e6e8ec);
    --shadow-md: 0 0 0 1px var(--divider-color, #e6e8ec);

    /* Gains and losses; readable as text on light and dark cards, never without a sign */
    --up: #0b7a4b;
    --down: #c62f2f;
    --flat: #5d6470;

    --font-display: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --font-text: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --fs-small: 0.8125rem;
    --fs-body: 1rem;
    --fs-large: 1.125rem;
    --fs-title: 1.375rem;
    --fs-hero: 1.75rem;

    --sp-1: 4px;
    --sp-2: 8px;
    --sp-3: 12px;
    --sp-4: 16px;
    --sp-5: 24px;
    --sp-6: 32px;
    --sp-7: 48px;

    --r-card: var(--ha-card-border-radius, 16px);
    --r-field: 12px;
    --r-pill: 999px;
    --stroke: 1px;
    --target: 48px;
  }
  :host([dark]) {
    --up: #3fbf86;
    --down: #f27d78;
    --flat: #a2a9b4;
  }
`;var $2={s:[56,240],m:[88,320],l:[160,440],xl:[260,640]},m5={s:[220,180],m:[340,260],l:[480,360],xl:[640,460]},N2="watchlist-range",n5=()=>{try{let M=localStorage.getItem(N2);if(S1.includes(M))return M}catch{}return"1m"},h=class extends c{constructor(){super(...arguments);this.narrow=!1;this.localId="";this.range=n5();this.filter="all";this.adding=!1;this.removing=!1;this.settings=!1;this.error="";this.store=new h1;this.language="";this.t=D1("de");this.format=U1("de");this.setRange=C=>{this.range=C;try{localStorage.setItem(N2,C)}catch{}}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.store.disconnect()}willUpdate(C){if(!C.has("hass")||!this.hass)return;let V=this.hass.locale?.language??this.hass.language??"de";V!==this.language&&(this.language=V,this.t=D1(V),this.format=U1(V)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}get selected(){return this.route?this.route.path.split("/").filter(Boolean)[0]??"":this.localId}open(C=""){this.localId=C,this.error="",this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}${C&&`/${C}`}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}async attempt(C){this.error="";try{return await C(),!0}catch(V){return this.error=D(V,this.t),!1}}tile(C){let{store:V,t:L,format:r,range:e}=this;return a`<li><button type="button" class="card tile" @click=${()=>this.open(C.id)}>
      <span class="top">
        <span><span class="name">${C.name}</span><span class="soft small">${C.symbol}</span></span>
        <span class="right">
          <span class="price num">${C.quote?r.price(C.quote.price,C.quote.currency):L("quote.none")}</span>
          ${c1(Q1(C,e,V.chart(C.id,e)),r)}
        </span>
      </span>
      ${z1(V,C,e,L,r,$2[V.data.view.overview][0],!0)}
    </button></li>`}overview(C){let{t:V}=this,L=new Set(C.map(e=>e.kind)).size>1,r=L?this.filter:"all";return a`<div class="stack">
      <div class="controls">
        ${G1(this.range,V,this.setRange)}
        ${L?a`<div class="segments" role="group" aria-label=${V("filter.label")}>
              ${["all","crypto","etf"].map(e=>a`<button type="button" aria-pressed=${e===r} @click=${()=>this.filter=e}>${V(`filter.${e}`)}</button>`)}
            </div>`:p}
      </div>
      <ul class="grid" style="--tile:${$2[this.store.data.view.overview][1]}px">${C.filter(e=>r==="all"||e.kind===r).map(e=>this.tile(e))}</ul>
    </div>`}detail(C){let{store:V,t:L,format:r,range:e}=this;return a`<div class="stack">
      <section class="card">
        <div class="now">
          <span class="price num">${C.quote?r.price(C.quote.price,C.quote.currency):L("quote.none")}</span>
          ${c1(Q1(C,e,V.chart(C.id,e)),r)}
          <span class="soft">${L(`long.${e}`)}</span>
          <span class="soft small age">${C.symbol} · ${R2(C,L,r)}</span>
        </div>
        ${z1(V,C,e,L,r,m5[V.data.view.detail][this.narrow?1:0])}
        ${G1(e,L,this.setRange)}
      </section>
      <section class="card">${D2(V,C,e,L,r)}<p class="soft small">${L(`source.${C.kind}`)}</p></section>
      ${V.data.can_edit?a`<div class="edit">
            <button type="button" class="btn btn--small" @click=${()=>this.removing=!0}>${g(I1)}${L("edit.remove")}</button>
          </div>`:p}
      ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:p}
    </div>`}empty(){let{t:C}=this;return a`<div class="message">${g($1)}<h1>${C("empty.title")}</h1>
      <p class="soft">${this.store.data.can_edit?C("empty.text"):C("empty.admin")}</p>
      ${this.store.data.can_edit?a`<button type="button" class="btn btn--primary" @click=${()=>this.adding=!0}>${g(j)}${C("add.title")}</button>`:p}
    </div>`}order(){let{t:C,store:V}=this,{view:L,assets:r}=V.data;return a`<div class="group"><span class="label" id="order">${C("settings.order")}</span>
      <div class="segments" role="group" aria-labelledby="order">
        ${["manual","name"].map(e=>a`<button type="button" aria-pressed=${e===L.order} @click=${()=>this.attempt(()=>V.setView({order:e}))}>${C(`settings.${e}`)}</button>`)}
      </div>
      ${L.order==="manual"&&r.length>1?a`<wl-sort-list .assets=${r} .t=${C} @sorted=${async e=>{let i=e.target;await this.attempt(()=>V.sort(e.detail))||i.reset()}}></wl-sort-list>`:p}
    </div>`}sizes(C){let{t:V,store:L}=this;return a`<div class="group"><span class="label" id=${C}>${V(`settings.${C}`)}</span>
      <div class="segments" role="group" aria-labelledby=${C}>
        ${T2.map(r=>a`<button type="button" aria-pressed=${r===L.data.view[C]} @click=${()=>this.attempt(()=>L.setView({[C]:r}))}>${V(`size.${r}`)}</button>`)}
      </div></div>`}sheets(C){let{t:V,store:L}=this;if(this.adding)return a`<wl-sheet .heading=${V("add.title")} .closeLabel=${V("common.close")} @closed=${()=>this.adding=!1}>
        <wl-add-form .store=${L} .t=${V}></wl-add-form>
      </wl-sheet>`;if(this.settings)return a`<wl-sheet .heading=${V("settings.title")} .closeLabel=${V("common.close")} @closed=${()=>this.settings=!1}>
        ${this.order()}${this.sizes("overview")}${this.sizes("detail")}
        ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:p}
        <p class="soft small">${V("settings.note")}</p>
      </wl-sheet>`;if(!this.removing||!C)return p;let r=()=>this.renderRoot.querySelector("wl-sheet")?.close();return a`<wl-sheet .heading=${V("edit.remove_title",{name:C.name})} .closeLabel=${V("common.close")} @closed=${()=>this.removing=!1}>
      <p>${V("edit.remove_text")}</p>
      <div class="btn-row">
        <button type="button" class="btn btn--danger" @click=${async()=>{let e=await this.attempt(()=>L.remove(C.id));r(),this.removing=!1,e&&this.open()}}>${V("edit.remove_ok")}</button>
        <button type="button" class="btn" @click=${r}>${V("common.cancel")}</button>
      </div>
    </wl-sheet>`}render(){let{store:C,t:V}=this,{data:L}=C,r=C.asset(this.selected);return a`
      <div class="topbar">
        ${r?a`<button type="button" class="icon-btn icon-btn--quiet" aria-label=${V("common.back")} @click=${()=>this.open()}>${g(E1)}</button>`:this.narrow?a`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:p}
        <h1>${r?.name??"Watchlist"}</h1>
        ${L?.can_edit?a`<button type="button" class="icon-btn icon-btn--quiet" aria-label=${V("settings.title")} title=${V("settings.title")} @click=${()=>{this.error="",this.settings=!0}}>${g(W1)}</button>`:p}
        ${L?.can_edit&&!r?a`<button type="button" class="icon-btn add" aria-label=${V("add.title")} @click=${()=>this.adding=!0}>${g(j)}</button>`:p}
      </div>
      <main>
        ${C.fatal?a`<div class="message"><p>${D(C.fatal,V)}</p><button type="button" class="btn" @click=${()=>location.reload()}>${V("common.retry")}</button></div>`:L?r?this.detail(r):L.assets.length?this.overview(L.assets):this.empty():a`<div class="message" role="status">${V("common.loading")}</div>`}
      </main>
      ${this.sheets(r)}
    `}};h.styles=[E2,b,F2,S`
      :host { display: block; min-height: 100%; background: var(--bg); }
      .topbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: var(--sp-3);
        min-height: 56px;
        padding: var(--sp-2) var(--sp-4);
        background: var(--app-header-background-color, var(--surface));
        color: var(--app-header-text-color, var(--ink));
        border-bottom: 1px solid var(--border);
      }
      .topbar ha-menu-button:not(:defined) { display: none; }
      .topbar h1 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 22px; }
      .add { border-color: var(--ink); background: var(--ink); color: var(--surface); }
      main { max-width: 1200px; margin: 0 auto; padding: var(--sp-4) var(--sp-4) var(--sp-7); }
      .controls { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
      .controls .ranges { flex: 1 1 340px; min-width: 0; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--tile)), 1fr)); gap: var(--sp-4); }
      /* Charts of a row line up at the bottom, however many lines the names take */
      .tile { justify-content: space-between; gap: var(--sp-3); width: 100%; height: 100%; padding: var(--sp-4); border: 0; text-align: left; cursor: pointer; }
      .tile:hover { box-shadow: 0 0 0 1px var(--border-strong); }
      .tile .top { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .tile .top > span { min-width: 0; }
      .tile .name { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-weight: 600; line-height: 1.3; }
      .tile .right { flex: none; display: grid; justify-items: end; align-content: start; }
      .tile .price { font-size: var(--fs-large); font-weight: 600; line-height: 1.3; }
      .now { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--sp-3); }
      .now .price { font-size: var(--fs-hero); font-weight: 600; line-height: 1.2; }
      .now .age { flex-basis: 100%; }
      .edit { display: flex; justify-content: flex-end; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message > svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `],n([x({attribute:!1})],h.prototype,"hass",2),n([x({type:Boolean})],h.prototype,"narrow",2),n([x({attribute:!1})],h.prototype,"route",2),n([x({attribute:!1})],h.prototype,"panel",2),n([u()],h.prototype,"localId",2),n([u()],h.prototype,"range",2),n([u()],h.prototype,"filter",2),n([u()],h.prototype,"adding",2),n([u()],h.prototype,"removing",2),n([u()],h.prototype,"settings",2),n([u()],h.prototype,"error",2);K("wl-price-chart",O);K("wl-sheet",E);K("wl-sort-list",P);K("wl-add-form",k);K("watchlist-panel",h);console.info("Watchlist 0.3.2");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
