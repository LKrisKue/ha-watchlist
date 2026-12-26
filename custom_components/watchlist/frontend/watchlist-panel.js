/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var c2=Object.defineProperty;var h2=Object.getOwnPropertyDescriptor;var n=(r,C,H,V)=>{for(var L=V>1?void 0:V?h2(C,H):C,M=r.length-1,e;M>=0;M--)(e=r[M])&&(L=(V?e(C,H,L):e(L))||L);return V&&L&&c2(C,H,L),L};var z=(r,C)=>{customElements.get(r)||customElements.define(r,C)};var M1=globalThis,r1=M1.ShadowRoot&&(M1.ShadyCSS===void 0||M1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n1=Symbol(),G1=new WeakMap,K=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==n1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(r1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=G1.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&G1.set(H,C))}return C}toString(){return this.cssText}},U1=r=>new K(typeof r=="string"?r:r+"",void 0,n1),s=(r,...C)=>{let H=r.length===1?r[0]:C.reduce((V,L,M)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+r[M+1],r[0]);return new K(H,r,n1)},Q1=(r,C)=>{if(r1)r.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),L=M1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=H.cssText,r.appendChild(V)}},v1=r1?r=>r:r=>r instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return U1(H)})(r):r;var{is:O2,defineProperty:g2,getOwnPropertyDescriptor:f2,getOwnPropertyNames:k2,getOwnPropertySymbols:b2,getPrototypeOf:y2}=Object,e1=globalThis,z1=e1.trustedTypes,w2=z1?z1.emptyScript:"",B2=e1.reactiveElementPolyfillSupport,q=(r,C)=>r,j={toAttribute(r,C){switch(C){case Boolean:r=r?w2:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,C){let H=r;switch(C){case Boolean:H=r!==null;break;case Number:H=r===null?null:Number(r);break;case Object:case Array:try{H=JSON.parse(r)}catch{H=null}}return H}},t1=(r,C)=>!O2(r,C),K1={attribute:!0,type:String,converter:j,reflect:!1,useDefault:!1,hasChanged:t1};Symbol.metadata??=Symbol("metadata"),e1.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=K1){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(C,V,H);L!==void 0&&g2(this.prototype,C,L)}}static getPropertyDescriptor(C,H,V){let{get:L,set:M}=f2(this.prototype,C)??{get(){return this[H]},set(e){this[H]=e}};return{get:L,set(e){let i=L?.call(this);M?.call(this,e),this.requestUpdate(C,i,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??K1}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let C=y2(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let H=this.properties,V=[...k2(H),...b2(H)];for(let L of V)this.createProperty(L,H[L])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,L]of H)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let L=this._$Eu(H,V);L!==void 0&&this._$Eh.set(L,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let L of V)H.unshift(v1(L))}else C!==void 0&&H.push(v1(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Q1(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),L=this.constructor._$Eu(C,V);if(L!==void 0&&V.reflect===!0){let M=(V.converter?.toAttribute!==void 0?V.converter:j).toAttribute(H,V.type);this._$Em=C,M==null?this.removeAttribute(L):this.setAttribute(L,M),this._$Em=null}}_$AK(C,H){let V=this.constructor,L=V._$Eh.get(C);if(L!==void 0&&this._$Em!==L){let M=V.getPropertyOptions(L),e=typeof M.converter=="function"?{fromAttribute:M.converter}:M.converter?.fromAttribute!==void 0?M.converter:j;this._$Em=L;let i=e.fromAttribute(H,M.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(C,H,V,L=!1,M){if(C!==void 0){let e=this.constructor;if(L===!1&&(M=this[C]),V??=e.getPropertyOptions(C),!((V.hasChanged??t1)(M,H)||V.useDefault&&V.reflect&&M===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:L,wrapped:M},e){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??H??this[C]),M!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),L===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,M]of this._$Ep)this[L]=M;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,M]of V){let{wrapped:e}=M,i=this[L];e!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,M,i)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[q("elementProperties")]=new Map,b[q("finalized")]=new Map,B2?.({ReactiveElement:b}),(e1.reactiveElementVersions??=[]).push("2.1.2");var c1=globalThis,q1=r=>r,i1=c1.trustedTypes,j1=i1?i1.createPolicy("lit-html",{createHTML:r=>r}):void 0,V2="$lit$",B=`lit$${Math.random().toFixed(9).slice(2)}$`,L2="?"+B,P2=`<${L2}>`,N=document,Y=()=>N.createComment(""),J=r=>r===null||typeof r!="object"&&typeof r!="function",h1=Array.isArray,T2=r=>h1(r)||typeof r?.[Symbol.iterator]=="function",x1=`[ 	
\f\r]`,X=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,X1=/-->/g,Y1=/>/g,E=RegExp(`>|${x1}(?:([^\\s"'>=/]+)(${x1}*=${x1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),J1=/'/g,C2=/"/g,M2=/^(?:script|style|textarea|title)$/i,O1=r=>(C,...H)=>({_$litType$:r,strings:C,values:H}),a=O1(1),P=O1(2),H5=O1(3),W=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),H2=new WeakMap,$=N.createTreeWalker(N,129);function r2(r,C){if(!h1(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return j1!==void 0?j1.createHTML(C):C}var F2=(r,C)=>{let H=r.length-1,V=[],L,M=C===2?"<svg>":C===3?"<math>":"",e=X;for(let i=0;i<H;i++){let t=r[i],m,v,o=-1,A=0;for(;A<t.length&&(e.lastIndex=A,v=e.exec(t),v!==null);)A=e.lastIndex,e===X?v[1]==="!--"?e=X1:v[1]!==void 0?e=Y1:v[2]!==void 0?(M2.test(v[2])&&(L=RegExp("</"+v[2],"g")),e=E):v[3]!==void 0&&(e=E):e===E?v[0]===">"?(e=L??X,o=-1):v[1]===void 0?o=-2:(o=e.lastIndex-v[2].length,m=v[1],e=v[3]===void 0?E:v[3]==='"'?C2:J1):e===C2||e===J1?e=E:e===X1||e===Y1?e=X:(e=E,L=void 0);let p=e===E&&r[i+1].startsWith("/>")?" ":"";M+=e===X?t+P2:o>=0?(V.push(m),t.slice(0,o)+V2+t.slice(o)+B+p):t+B+(o===-2?i:p)}return[r2(r,M+(r[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},C1=class r{constructor({strings:C,_$litType$:H},V){let L;this.parts=[];let M=0,e=0,i=C.length-1,t=this.parts,[m,v]=F2(C,H);if(this.el=r.createElement(m,V),$.currentNode=this.el.content,H===2||H===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(L=$.nextNode())!==null&&t.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let o of L.getAttributeNames())if(o.endsWith(V2)){let A=v[e++],p=L.getAttribute(o).split(B),Z=/([.?@])?(.*)/.exec(A);t.push({type:1,index:M,name:Z[2],strings:p,ctor:Z[1]==="."?Z1:Z[1]==="?"?S1:Z[1]==="@"?u1:G}),L.removeAttribute(o)}else o.startsWith(B)&&(t.push({type:6,index:M}),L.removeAttribute(o));if(M2.test(L.tagName)){let o=L.textContent.split(B),A=o.length-1;if(A>0){L.textContent=i1?i1.emptyScript:"";for(let p=0;p<A;p++)L.append(o[p],Y()),$.nextNode(),t.push({type:2,index:++M});L.append(o[A],Y())}}}else if(L.nodeType===8)if(L.data===L2)t.push({type:2,index:M});else{let o=-1;for(;(o=L.data.indexOf(B,o+1))!==-1;)t.push({type:7,index:M}),o+=B.length-1}M++}}static createElement(C,H){let V=N.createElement("template");return V.innerHTML=C,V}};function _(r,C,H=r,V){if(C===W)return C;let L=V!==void 0?H._$Co?.[V]:H._$Cl,M=J(C)?void 0:C._$litDirective$;return L?.constructor!==M&&(L?._$AO?.(!1),M===void 0?L=void 0:(L=new M(r),L._$AT(r,H,V)),V!==void 0?(H._$Co??=[])[V]=L:H._$Cl=L),L!==void 0&&(C=_(r,L._$AS(r,C.values),L,V)),C}var l1=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,L=(C?.creationScope??N).importNode(H,!0);$.currentNode=L;let M=$.nextNode(),e=0,i=0,t=V[0];for(;t!==void 0;){if(e===t.index){let m;t.type===2?m=new H1(M,M.nextSibling,this,C):t.type===1?m=new t.ctor(M,t.name,t.strings,this,C):t.type===6&&(m=new s1(M,this,C)),this._$AV.push(m),t=V[++i]}e!==t?.index&&(M=$.nextNode(),e++)}return $.currentNode=N,L}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},H1=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,L){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=_(this,C,H),J(C)?C===d||C==null||C===""?(this._$AH!==d&&this._$AR(),this._$AH=d):C!==this._$AH&&C!==W&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):T2(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==d&&J(this._$AH)?this._$AA.nextSibling.data=C:this.T(N.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,L=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=C1.createElement(r2(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(H);else{let M=new l1(L,this),e=M.u(this.options);M.p(H),this.T(e),this._$AH=M}}_$AC(C){let H=H2.get(C.strings);return H===void 0&&H2.set(C.strings,H=new C1(C)),H}k(C){h1(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,L=0;for(let M of C)L===H.length?H.push(V=new r(this.O(Y()),this.O(Y()),this,this.options)):V=H[L],V._$AI(M),L++;L<H.length&&(this._$AR(V&&V._$AB.nextSibling,L),H.length=L)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=q1(C).nextSibling;q1(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,L,M){this.type=1,this._$AH=d,this._$AN=void 0,this.element=C,this.name=H,this._$AM=L,this.options=M,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=d}_$AI(C,H=this,V,L){let M=this.strings,e=!1;if(M===void 0)C=_(this,C,H,0),e=!J(C)||C!==this._$AH&&C!==W,e&&(this._$AH=C);else{let i=C,t,m;for(C=M[0],t=0;t<M.length-1;t++)m=_(this,i[V+t],H,t),m===W&&(m=this._$AH[t]),e||=!J(m)||m!==this._$AH[t],m===d?C=d:C!==d&&(C+=(m??"")+M[t+1]),this._$AH[t]=m}e&&!L&&this.j(C)}j(C){C===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},Z1=class extends G{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===d?void 0:C}},S1=class extends G{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==d)}},u1=class extends G{constructor(C,H,V,L,M){super(C,H,V,L,M),this.type=5}_$AI(C,H=this){if((C=_(this,C,H,0)??d)===W)return;let V=this._$AH,L=C===d&&V!==d||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,M=C!==d&&(V===d||L);L&&this.element.removeEventListener(this.name,this,V),M&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},s1=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){_(this,C)}};var R2=c1.litHtmlPolyfillSupport;R2?.(C1,H1),(c1.litHtmlVersions??=[]).push("3.3.3");var e2=(r,C,H)=>{let V=H?.renderBefore??C,L=V._$litPart$;if(L===void 0){let M=H?.renderBefore??null;V._$litPart$=L=new H1(C.insertBefore(Y(),M),M,void 0,H??{})}return L._$AI(r),L};var g1=globalThis,c=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=e2(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};c._$litElement$=!0,c.finalized=!0,g1.litElementHydrateSupport?.({LitElement:c});var D2=g1.litElementPolyfillSupport;D2?.({LitElement:c});(g1.litElementVersions??=[]).push("4.2.2");var E2={attribute:!0,type:String,converter:j,reflect:!1,hasChanged:t1},$2=(r=E2,C,H)=>{let{kind:V,metadata:L}=H,M=globalThis.litPropertyMetadata.get(L);if(M===void 0&&globalThis.litPropertyMetadata.set(L,M=new Map),V==="setter"&&((r=Object.create(r)).wrapped=!0),M.set(H.name,r),V==="accessor"){let{name:e}=H;return{set(i){let t=C.get.call(this);C.set.call(this,i),this.requestUpdate(e,t,r,!0,i)},init(i){return i!==void 0&&this.C(e,void 0,r,i),i}}}if(V==="setter"){let{name:e}=H;return function(i){let t=this[e];C.call(this,i),this.requestUpdate(e,t,r,!0,i)}}throw Error("Unsupported decorator location: "+V)};function x(r){return(C,H)=>typeof H=="object"?$2(r,C,H):((V,L,M)=>{let e=L.hasOwnProperty(M);return L.constructor.createProperty(M,V),e?Object.getOwnPropertyDescriptor(L,M):void 0})(r,C,H)}function S(r){return x({...r,state:!0,attribute:!1})}var I=(r,C,H)=>(H.configurable=!0,H.enumerable=!0,Reflect.decorate&&typeof C!="object"&&Object.defineProperty(r,C,H),H);function t2(r,C){return(H,V,L)=>{let M=e=>e.renderRoot?.querySelector(r)??null;if(C){let{get:e,set:i}=typeof V=="object"?H:L??(()=>{let t=Symbol();return{get(){return this[t]},set(m){this[t]=m}}})();return I(H,V,{get(){let t=e.call(this);return t===void 0&&(t=M(this),(t!==null||this.hasUpdated)&&i.call(this,t)),t}})}return I(H,V,{get(){return M(this)}})}}function i2(r,C,H=4){let V=C-r;if(!(V>0))return{values:[r],step:Math.abs(r)||1};let L=V/H,M=10**Math.floor(Math.log10(L)),e=[1,2,2.5,5,10].map(t=>t*M).find(t=>t>=L*.999),i=[];for(let t=Math.ceil(r/e-1e-9);t*e<=C*(1+1e-12);t++)i.push(Number((t*e).toPrecision(12)));return{values:i,step:e}}function A2(r){let C=1/0,H=-1/0;for(let L of r)L<C&&(C=L),L>H&&(H=L);let V=(H-C)*.06||Math.abs(H)*.01||1;return[C-V,H+V]}function f1(r,C){let H=-1/0,V=1/0,L=0;for(let[,e]of r)H=Math.max(H,e),V=Math.min(V,e),L=Math.min(L,(e/H-1)*100);let M=r.at(-1)?.[1];return{high:H,low:V,drawdown:L,change:C&&M!==void 0?(M/C-1)*100:null}}function o2(r,C,H){let V=[];for(let L=0;L<C;L++){let M=Math.round((L+.5)/C*(r.length-1)),e=H(r[M][0]);V.at(-1)?.text!==e&&V.push({index:M,text:e})}return V}var T=s`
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
`;var N2=8,W2=24,h=class extends c{constructor(){super(...arguments);this.range="1m";this.name="";this.height=260;this.mini=!1;this.active=-1;this.width=0;this.left=0;this.resize=new ResizeObserver(([H])=>this.width=H.contentRect.width);this.onPointer=H=>{let V=H.currentTarget.getBoundingClientRect(),L=this.data.points.length-1;this.active=Math.min(L,Math.max(0,Math.round((H.clientX-V.left-this.left)/(V.width-this.left)*L)))};this.onKey=H=>{let V=this.data.points.length-1,L=Math.max(1,Math.round(V/60)),M=this.active<0?V:this.active,e={ArrowLeft:M-L,ArrowRight:M+L,Home:0,End:V,Escape:-1}[H.key];e!==void 0&&(H.preventDefault(),this.active=H.key==="Escape"?-1:Math.min(V,Math.max(0,e)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}willUpdate(H){(H.has("data")||H.has("range"))&&(this.active=-1)}render(){let{data:H,width:V,height:L,mini:M,format:e,range:i,t}=this;if(!H||!V)return a`<div style="height:${L}px"></div>`;let{points:m,base:v,currency:o}=H,A=m.at(-1)[1],p=A>v?"up":A<v?"down":"flat",Z=i==="1d",k=m.map(l=>l[1]),[d1,N1]=A2(Z?[...k,v]:k),p1=M?void 0:i2(d1,N1),W1=p1?.values.map(l=>e.axis(l,p1.step))??[],y=this.left=M?0:Math.max(...W1.map(l=>l.length),0)*7+10,Q=M?3:N2,S2=M?3:W2,m1=L-Q-S2,V1=V-(M?2:6),w=l=>y+(V1-y)*l/(m.length-1),D=l=>Q+m1*(1-(l-d1)/(N1-d1)),I1=k.map((l,L1)=>`${L1?"L":"M"}${w(L1).toFixed(1)} ${D(l).toFixed(1)}`).join(""),u2=`${I1}V${Q+m1}H${y}Z`,_1=P`<g class=${p}>
      <path class="area" d=${u2}></path>
      ${Z?P`<line class="base" x1=${y} x2=${V1} y1=${D(v)} y2=${D(v)}></line>`:d}
      <path class="line" d=${I1}></path>
    </g>`;if(M)return a`<svg viewBox="0 0 ${V} ${L}" height=${L} aria-hidden="true">${_1}</svg>`;let{active:g}=this,s2=Math.max(2,Math.min(6,Math.floor((V1-y)/90)));return a`
      <svg class="full" viewBox="0 0 ${V} ${L}" height=${L} tabindex="0" role="img"
        aria-label=${t("chart.label",{name:this.name,range:t(`long.${i}`)})}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${()=>this.active=-1} @blur=${()=>this.active=-1}>
        ${p1.values.map((l,L1)=>P`<line class="rule" x1=${y} x2=${V} y1=${D(l)} y2=${D(l)}></line>
          <text x=${y-8} y=${D(l)+4} text-anchor="end">${W1[L1]}</text>`)}
        ${_1}
        ${o2(m,s2,l=>e.tick(l,i)).map(l=>P`<text x=${w(l.index)} y=${L-6} text-anchor="middle">${l.text}</text>`)}
        ${g>=0?P`<line class="cross" x1=${w(g)} x2=${w(g)} y1=${Q} y2=${Q+m1}></line>
              <g class=${p}><circle class="dot" cx=${w(g)} cy=${D(k[g])} r="5"></circle></g>`:d}
      </svg>
      ${g>=0?a`<div class="tip" role="status" style=${w(g)>(y+V1)/2?`right:${V-w(g)+12}px`:`left:${w(g)+12}px`}>
            <span class="soft">${e.at(m[g][0],i)}</span>
            <strong class="num">${e.price(k[g],o)}</strong>
            <span class="num">${e.change((k[g]/v-1)*100)}</span>
          </div>`:d}
    `}};h.styles=[T,s`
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
    `],n([x({attribute:!1})],h.prototype,"data",2),n([x({attribute:!1})],h.prototype,"range",2),n([x({attribute:!1})],h.prototype,"t",2),n([x({attribute:!1})],h.prototype,"format",2),n([x()],h.prototype,"name",2),n([x({type:Number})],h.prototype,"height",2),n([x({type:Boolean})],h.prototype,"mini",2),n([S()],h.prototype,"active",2),n([S()],h.prototype,"width",2);var d2={"common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.back":"Zurück zur Liste","common.retry":"Nochmal versuchen","filter.label":"Art","filter.all":"Alle","filter.crypto":"Krypto","filter.etf":"ETFs","range.label":"Zeitraum","range.1d":"1T","range.1w":"1W","range.1m":"1M","range.3m":"3M","range.6m":"6M","range.ytd":"YTD","range.1y":"1J","range.5y":"5J","range.max":"Max","long.1d":"1 Tag","long.1w":"1 Woche","long.1m":"1 Monat","long.3m":"3 Monate","long.6m":"6 Monate","long.ytd":"seit Jahresanfang","long.1y":"1 Jahr","long.5y":"5 Jahre","long.max":"gesamter Zeitraum","empty.title":"Noch nichts auf der Liste","empty.text":"Füge Kryptowährungen und ETFs hinzu, um ihre Kurse hier zu sehen.","empty.admin":"Hinzufügen kann sie ein Administrator.","add.title":"Hinzufügen","add.search":"Suchen","add.hint_crypto":"Name oder Kürzel, z. B. Bitcoin oder ETH","add.hint_etf":"Name, ISIN oder Kürzel, z. B. MSCI World","add.none":"Nichts gefunden. Bei ETFs klappt es am sichersten mit der ISIN.","add.add":"Hinzufügen: {name}","add.added":"Schon auf der Liste","add.exchange":"Denselben ETF gibt es an mehreren Börsen, teils in anderer Währung. XETRA und andere deutsche Börsen handeln in Euro.","edit.up":"Weiter nach vorn","edit.down":"Weiter nach hinten","edit.remove":"Von der Liste entfernen","edit.remove_title":"„{name}“ entfernen?","edit.remove_text":"Die beiden Sensoren werden mit entfernt. Automationen, die sie nutzen, laufen dann nicht mehr.","edit.remove_ok":"Entfernen","chart.label":"Kursverlauf {name}, {range}. Mit den Pfeiltasten einzelne Werte ansehen.","quote.at":"Stand {time}","quote.stale":"Seit {time} keine neuen Kurse","quote.none":"Noch kein Kurs","info.range":"Im Zeitraum: {range}","info.high":"Höchster Kurs","info.low":"Tiefster Kurs","info.drawdown":"Größter Rückgang","info.performance":"Entwicklung","info.figures":"Kennzahlen","info.day":"Tagesspanne","info.day_crypto":"Spanne 24 Stunden","info.year":"Spanne 52 Wochen","info.volume_crypto":"Handelsvolumen 24 Stunden","info.volume_etf":"Gehandelte Anteile heute","info.market_cap":"Marktkapitalisierung","info.rank":"Rang nach Marktkapitalisierung","info.supply":"Im Umlauf","info.max_supply":"Höchstmenge","info.ath":"Allzeithoch","info.ath_change":"Abstand zum Allzeithoch","info.exchange":"Börse","info.since":"Kurse seit","info.dividends":"Ausschüttungen, 12 Monate","info.yield":"Ausschüttungsrendite","info.last_dividend":"Letzte Ausschüttung","info.change_day":"Heute","info.change_day_crypto":"24 Stunden","info.change_1w":"1 Woche","info.change_1m":"1 Monat","info.change_ytd":"Seit Jahresanfang","info.change_1y":"1 Jahr","info.price_only":"Reine Kursentwicklung, Ausschüttungen sind nicht eingerechnet.","source.crypto":"Quelle: CoinGecko, Kursverlauf teils Yahoo Finance","source.etf":"Quelle: Yahoo Finance, Kurse können verzögert sein","error.rate_limit":"Die Kursquelle nimmt gerade keine weiteren Anfragen an. In ein paar Minuten geht es wieder.","error.one_year_only":"Für diese Kryptowährung gibt es nur Kurse aus dem letzten Jahr.","error.no_data":"Für diesen Zeitraum gibt es keine Kurse.","error.not_found":"Dazu gibt es keine Kurse.","error.no_answer":"Die Kursquelle ist gerade nicht erreichbar.","error.refused":"Die Kursquelle hat die Anfrage abgelehnt.","error.exists":"Steht schon auf der Liste.","error.too_many":"Die Liste ist voll.","error.changed":"Die Liste hat sich inzwischen geändert.","error.other":"Das hat nicht geklappt: {message}","settings.title":"Einstellungen","settings.overview":"Charts in der Übersicht","settings.detail":"Chart in der Detailansicht","settings.note":"Gilt für alle, die die Watchlist öffnen. Bei Dashboard-Karten stellst du die Größe im Karten-Editor ein.","size.s":"Klein","size.m":"Mittel","size.l":"Groß","size.xl":"Sehr groß","card.size":"Größe des Charts","card.name":"Watchlist","card.description":"Kurse von Kryptowährungen und ETFs mit Chart, Zeitraum und Kennzahlen.","card.title":"Titel","card.assets":"Werte (leer = alle)","card.range":"Zeitraum beim Öffnen","card.show_ranges":"Zeiträume zur Auswahl anzeigen","card.show_info":"Kennzahlen anzeigen","card.choose":"Wert","card.open":"In der Watchlist öffnen"},I2={"common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.back":"Back to the list","common.retry":"Try again","filter.label":"Type","filter.all":"All","filter.crypto":"Crypto","filter.etf":"ETFs","range.label":"Range","range.1d":"1D","range.1w":"1W","range.1m":"1M","range.3m":"3M","range.6m":"6M","range.ytd":"YTD","range.1y":"1Y","range.5y":"5Y","range.max":"Max","long.1d":"1 day","long.1w":"1 week","long.1m":"1 month","long.3m":"3 months","long.6m":"6 months","long.ytd":"year to date","long.1y":"1 year","long.5y":"5 years","long.max":"all time","empty.title":"Nothing on the list yet","empty.text":"Add coins and ETFs to see their prices here.","empty.admin":"An administrator can add them.","add.title":"Add","add.search":"Search","add.hint_crypto":"Name or symbol, e.g. Bitcoin or ETH","add.hint_etf":"Name, ISIN or symbol, e.g. MSCI World","add.none":"Nothing found. For ETFs, the ISIN works best.","add.add":"Add {name}","add.added":"Already on the list","add.exchange":"The same ETF trades on several exchanges, partly in different currencies.","edit.up":"Move forward","edit.down":"Move back","edit.remove":"Remove from the list","edit.remove_title":"Remove “{name}”?","edit.remove_text":"Its two sensors are removed as well. Automations using them will stop working.","edit.remove_ok":"Remove","chart.label":"Price of {name}, {range}. Use the arrow keys to read single values.","quote.at":"As of {time}","quote.stale":"No new prices since {time}","quote.none":"No price yet","info.range":"In this range: {range}","info.high":"Highest price","info.low":"Lowest price","info.drawdown":"Largest decline","info.performance":"Performance","info.figures":"Key figures","info.day":"Day range","info.day_crypto":"24-hour range","info.year":"52-week range","info.volume_crypto":"24-hour volume","info.volume_etf":"Shares traded today","info.market_cap":"Market cap","info.rank":"Rank by market cap","info.supply":"In circulation","info.max_supply":"Maximum supply","info.ath":"All-time high","info.ath_change":"From all-time high","info.exchange":"Exchange","info.since":"Prices since","info.dividends":"Distributions, 12 months","info.yield":"Distribution yield","info.last_dividend":"Last distribution","info.change_day":"Today","info.change_day_crypto":"24 hours","info.change_1w":"1 week","info.change_1m":"1 month","info.change_ytd":"Year to date","info.change_1y":"1 year","info.price_only":"Price only, distributions are not included.","source.crypto":"Source: CoinGecko, charts partly from Yahoo Finance","source.etf":"Source: Yahoo Finance, prices may be delayed","error.rate_limit":"The price source accepts no more requests right now. It will work again in a few minutes.","error.one_year_only":"Only the last year is available for this coin.","error.no_data":"There are no prices for this range.","error.not_found":"There are no prices for this.","error.no_answer":"The price source cannot be reached right now.","error.refused":"The price source refused the request.","error.exists":"Already on the list.","error.too_many":"The list is full.","error.changed":"The list has changed in the meantime.","error.other":"That didn’t work: {message}","settings.title":"Settings","settings.overview":"Charts in the overview","settings.detail":"Chart in the detail view","settings.note":"Applies to everybody who opens the watchlist. For dashboard cards, set the size in the card editor.","size.s":"Small","size.m":"Medium","size.l":"Large","size.xl":"Very large","card.size":"Chart size","card.name":"Watchlist","card.description":"Prices of coins and ETFs with chart, range and key figures.","card.title":"Title","card.assets":"Assets (empty = all)","card.range":"Range when opened","card.show_ranges":"Offer the ranges to choose from","card.show_info":"Show key figures","card.choose":"Asset","card.open":"Open in the watchlist"};function k1(r){let C=r.startsWith("de")?d2:I2;return(H,V)=>{let L=C[H];return V?L.replace(/\{(\w+)\}/g,(M,e)=>String(V[e]??"")):L}}var a2=(r,C)=>!!r&&typeof r=="object"&&C in r,F=(r,C)=>{let H=a2(r,"code")?`error.${String(r.code)}`:"";return H in d2?C(H):C("error.other",{message:a2(r,"message")&&r.message?String(r.message):String(r)})};var b1="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var y1="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var w1="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var B1="M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z";var P1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var T1="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var F1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var U="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var O=r=>P`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${r}></path></svg>`;var f=class extends c{constructor(){super(...arguments);this.kind="crypto";this.busy=!1;this.error="";this.query="";this.search=0}connectedCallback(){super.connectedCallback(),this.store.attach(this)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this)}async run(){let H=this.query.trim();if(H.length<2)return;let V=++this.search;this.busy=!0,this.error="";try{let L=await this.store.search(this.kind,H);V===this.search&&(this.results=L)}catch(L){V===this.search&&(this.error=F(L,this.t))}V===this.search&&(this.busy=!1)}choose(H){H!==this.kind&&(this.kind=H,this.search++,this.busy=!1,this.results=void 0,this.error="",this.run())}async add(H){this.adding=H.ref,this.error="";try{await this.store.add(this.kind,H)}catch(V){this.error=F(V,this.t)}this.adding=void 0}row(H){let V=this.store.data?.assets.some(L=>L.kind===this.kind&&L.ref===H.ref);return a`<li>
      <div><p>${H.name}</p><p class="soft small">${[H.symbol,H.detail].filter(Boolean).join(" · ")}</p></div>
      ${V?a`<span class="soft small">${this.t("add.added")}</span>`:a`<button type="button" class="icon-btn" ?disabled=${!!this.adding} aria-label=${this.t("add.add",{name:`${H.name} ${H.detail}`})} @click=${()=>this.add(H)}>${O(U)}</button>`}
    </li>`}render(){let{t:H,kind:V,results:L}=this;return a`
      <div class="segments" role="group" aria-label=${H("filter.label")}>
        ${["crypto","etf"].map(M=>a`<button type="button" aria-pressed=${M===V} @click=${()=>this.choose(M)}>${H(`filter.${M}`)}</button>`)}
      </div>
      <form @submit=${M=>{M.preventDefault(),this.run()}}>
        <input class="input" type="search" enterkeyhint="search" autocomplete="off" autofocus maxlength="120" aria-label=${H(`add.hint_${V}`)} placeholder=${H(`add.hint_${V}`)}
          @input=${M=>this.query=M.target.value}>
        <button class="btn btn--primary" ?disabled=${this.busy}>${H("add.search")}</button>
      </form>
      ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:d}
      <div role="status">${this.busy?H("common.loading"):L&&!L.length?H("add.none"):d}</div>
      ${L?.length&&!this.busy?a`<ul>${L.map(M=>this.row(M))}</ul>${V==="etf"?a`<p class="soft small">${H("add.exchange")}</p>`:d}`:d}
    `}};f.styles=[T,s`
      :host { display: flex; flex-direction: column; gap: var(--sp-4); }
      form { display: flex; gap: var(--sp-2); }
      li { display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-2) 0; border-top: 1px solid var(--border); }
      li > div { flex: 1; min-width: 0; }
      li p { overflow-wrap: anywhere; }
    `],n([x({attribute:!1})],f.prototype,"store",2),n([x({attribute:!1})],f.prototype,"t",2),n([S()],f.prototype,"kind",2),n([S()],f.prototype,"results",2),n([S()],f.prototype,"busy",2),n([S()],f.prototype,"adding",2),n([S()],f.prototype,"error",2);var R=class extends c{constructor(){super(...arguments);this.heading="";this.closeLabel="Schließen";this.onClose=()=>this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}));this.onClick=H=>{H.target===this.dialog&&this.close()}}firstUpdated(){this.dialog.showModal()}close(){this.dialog.open&&this.dialog.close()}render(){return a`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${()=>this.close()} aria-label=${this.closeLabel}>
              ${O(P1)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `}};R.styles=[T,s`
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
    `],n([x()],R.prototype,"heading",2),n([x({attribute:"close-label"})],R.prototype,"closeLabel",2),n([t2("dialog")],R.prototype,"dialog",2);var _2=r=>{let C=Math.abs(r);return C>=1||C===0?2:Math.min(10,3-Math.floor(Math.log10(C)))},G2=["1d","1w","1m"];function R1(r){let C=new Map,H=o=>{let A=JSON.stringify(o),p=C.get(A);return p||C.set(A,p=new Intl.NumberFormat(r,o)),p},V=o=>{let A=new Intl.DateTimeFormat(r,o);return p=>A.format(p*1e3)},L=V({hour:"2-digit",minute:"2-digit"}),M=V({weekday:"short",day:"numeric"}),e=V({day:"numeric",month:"short"}),i=V({month:"short",year:"2-digit"}),t=V({year:"numeric"}),m=V({day:"2-digit",month:"2-digit",year:"numeric"}),v=V({day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return{price:(o,A)=>{let p=_2(o),Z={minimumFractionDigits:p,maximumFractionDigits:p};return A?H({style:"currency",currency:A,...Z}).format(o):H(Z).format(o)},change:o=>H({style:"percent",minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:"exceptZero"}).format(o/100),percent:o=>H({style:"percent",maximumFractionDigits:2}).format(o/100),big:(o,A)=>H({notation:"compact",maximumFractionDigits:1,...A?{style:"currency",currency:A}:{}}).format(o),axis:(o,A)=>{let p=0;for(;p<10&&Math.abs(A*10**p-Math.round(A*10**p))>1e-6;)p++;return H({minimumFractionDigits:p,maximumFractionDigits:p}).format(o)},day:m,moment:v,tick:(o,A)=>A==="1d"?L(o):A==="1w"?M(o):A==="max"?t(o):A==="5y"||A==="1y"?i(o):e(o),at:(o,A)=>G2.includes(A)?v(o):m(o)}}var A1=["1d","1w","1m","3m","6m","ytd","1y","5y","max"],p2=["s","m","l","xl"];var U2=2*3600,m2=s`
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
`,o1=(r,C)=>{if(r==null)return a`<span class="soft">–</span>`;let H=r>=.005?"up":r<=-.005?"down":"flat";return a`<span class="change ${H}">${C.change(H==="flat"?0:r)}</span>`},D1=(r,C,H)=>a`<div class="segments ranges" role="group" aria-label=${C("range.label")}>
    ${A1.map(V=>a`<button type="button" aria-pressed=${V===r} title=${C(`long.${V}`)} @click=${()=>H(V)}>${C(`range.${V}`)}</button>`)}
  </div>`,E1=(r,C,{data:H})=>H?f1(H.points,H.base).change:C==="1d"?r.quote?.change_day:null,n2=(r,C,H)=>{let{quote:V,fetched:L}=r;return V?L&&Date.now()/1e3-L>U2?a`<span class="error-text">${C("quote.stale",{time:H.moment(L)})}</span>`:V.time?a`${C("quote.at",{time:H.moment(V.time)})}`:d:d},$1=(r,C,H,V,L,M,e=!1)=>{let{data:i,error:t,loading:m}=r.chart(C.id,H);return i?a`<wl-price-chart .data=${i} .range=${H} .t=${V} .format=${L} .name=${C.name} .height=${M} .mini=${e}></wl-price-chart>`:a`<div class="wait ${e?"small":""}" style="height:${M}px" role="status">
    <p>${m?V("common.loading"):F(t,V)}</p>
    ${m||e?d:a`<button type="button" class="btn btn--small" @click=${()=>r.retryChart(C.id,H)}>${V("common.retry")}</button>`}
  </div>`},Q2=["change_day","change_1w","change_1m","change_ytd","change_1y"],v2=(r,C,H,V,L)=>{let M=C.quote;if(!M)return d;let e=C.kind==="crypto",i=(A,p,Z=k=>k)=>p==null||p===""?d:a`<div><dt>${V(A)}</dt><dd>${Z(p)}</dd></div>`,t=A=>L.price(A,M.currency),m=(A,p,Z)=>{if(typeof p!="number"||typeof Z!="number"||Z<=p)return d;let k=Math.min(100,Math.max(0,(M.price-p)/(Z-p)*100));return a`<div class="span"><dt>${V(A)}</dt><dd><div class="track"><i style="left:${k}%"></i></div>
      <div class="ends"><span>${t(p)}</span><span>${t(Z)}</span></div></dd></div>`},v=r.chart(C.id,H).data,o=v&&f1(v.points,v.base);return a`<div class="figures">
    <section>
      <h3>${V("info.figures")}</h3>
      <dl>
        ${m(e?"info.day_crypto":"info.day",M.day_low,M.day_high)}
        ${m("info.year",M.year_low,M.year_high)}
        ${i("info.market_cap",M.market_cap,A=>L.big(A,M.currency))}
        ${i("info.rank",M.rank,A=>`#${A}`)}
        ${i(e?"info.volume_crypto":"info.volume_etf",M.volume,A=>L.big(A,e?M.currency:void 0))}
        ${i("info.supply",M.supply,A=>`${L.big(A)} ${C.symbol}`)}
        ${i("info.max_supply",M.max_supply,A=>`${L.big(A)} ${C.symbol}`)}
        ${i("info.ath",M.ath,A=>a`${t(A)}${M.ath_date?a` <span class="soft">(${L.day(M.ath_date)})</span>`:d}`)}
        ${i("info.ath_change",M.ath_change,A=>L.change(A))}
        ${i("info.dividends",M.dividends,t)}
        ${i("info.yield",M.dividend_yield,L.percent)}
        ${i("info.last_dividend",M.last_dividend,L.day)}
        ${i("info.exchange",M.exchange)}
        ${i("info.since",M.since,L.day)}
      </dl>
    </section>
    <section>
      <h3>${V("info.performance")}</h3>
      <dl>${Q2.map(A=>i(e&&A==="change_day"?"info.change_day_crypto":`info.${A}`,M[A],p=>o1(p,L)))}</dl>
      ${M.dividends?a`<p class="soft small">${V("info.price_only")}</p>`:d}
    </section>
    ${o?a`<section>
          <h3>${V("info.range",{range:V(`long.${H}`)})}</h3>
          <dl>${i("info.high",o.high,t)}${i("info.low",o.low,t)}${i("info.drawdown",o.drawdown,A=>L.change(A))}</dl>
        </section>`:d}
  </div>`};var a1=class{constructor(){this.version=0;this.charts=new Map;this.hosts=new Set}attach(C){this.hosts.add(C)}detach(C){this.hosts.delete(C)}notify(){for(let C of this.hosts)C.requestUpdate()}connect(C){if(this.hass=C,this.unsubscribe)return;let H=C.connection.subscribeMessage(V=>this.handle(V),{type:"watchlist/subscribe"});this.unsubscribe=H,H.catch(V=>{this.unsubscribe===H&&(V?.code==="not_loaded"?this.reconnect():this.fatal=V,this.notify())})}disconnect(){clearTimeout(this.retry);let C=this.unsubscribe;this.unsubscribe=void 0,C?.then(H=>H()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),1500)}handle(C){"closed"in C?this.reconnect():(this.data=C,this.fatal=void 0,this.version++),this.notify()}asset(C){return this.data?.assets.find(H=>H.id===C)}chart(C,H){let V=`${C}|${H}`,L=this.charts.get(V);if(L&&(L.loading||L.version===this.version))return L;let M={data:L?.data,loading:!0,version:this.version};return this.charts.set(V,M),this.call("chart",{asset_id:C,range:H}).then(e=>Object.assign(M,{data:e,error:void 0,loading:!1}),e=>Object.assign(M,{error:e,loading:!1})).then(()=>this.notify()),M}retryChart(C,H){this.charts.delete(`${C}|${H}`),this.notify()}call(C,H){return this.hass.callWS({type:`watchlist/${C}`,...H})}search(C,H){return this.call("search",{kind:C,query:H})}add(C,{ref:H,name:V,symbol:L}){return this.call("add",{kind:C,ref:H,name:V,symbol:L})}setView(C){return this.call("view",C)}remove(C){return this.call("remove",{asset_id:C})}move(C,H){let V=this.data.assets.map(e=>e.id),L=V.indexOf(C),M=L+H;return M<0||M>=V.length?Promise.resolve():([V[L],V[M]]=[V[M],V[L]],this.call("sort",{order:V}))}};var x2=s`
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
`;var l2={s:[56,240],m:[88,320],l:[160,440],xl:[260,640]},z2={s:[220,180],m:[340,260],l:[480,360],xl:[640,460]},Z2="watchlist-range",K2=()=>{try{let r=localStorage.getItem(Z2);if(A1.includes(r))return r}catch{}return"1m"},u=class extends c{constructor(){super(...arguments);this.narrow=!1;this.localId="";this.range=K2();this.filter="all";this.adding=!1;this.removing=!1;this.settings=!1;this.error="";this.store=new a1;this.language="";this.t=k1("de");this.format=R1("de");this.setRange=H=>{this.range=H;try{localStorage.setItem(Z2,H)}catch{}}}connectedCallback(){super.connectedCallback(),this.store.attach(this),this.hass&&this.store.connect(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.store.disconnect()}willUpdate(H){if(!H.has("hass")||!this.hass)return;let V=this.hass.locale?.language??this.hass.language??"de";V!==this.language&&(this.language=V,this.t=k1(V),this.format=R1(V)),this.toggleAttribute("dark",!!this.hass.themes?.darkMode),this.isConnected&&this.store.connect(this.hass)}get selected(){return this.route?this.route.path.split("/").filter(Boolean)[0]??"":this.localId}open(H=""){this.localId=H,this.error="",this.route&&this.panel&&(history.pushState(null,"",`/${this.panel.url_path}${H&&`/${H}`}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))),window.scrollTo(0,0)}async attempt(H){this.error="";try{return await H(),!0}catch(V){return this.error=F(V,this.t),!1}}tile(H){let{store:V,t:L,format:M,range:e}=this;return a`<li><button type="button" class="card tile" @click=${()=>this.open(H.id)}>
      <span class="top">
        <span><span class="name">${H.name}</span><span class="soft small">${H.symbol}</span></span>
        <span class="right">
          <span class="price num">${H.quote?M.price(H.quote.price,H.quote.currency):L("quote.none")}</span>
          ${o1(E1(H,e,V.chart(H.id,e)),M)}
        </span>
      </span>
      ${$1(V,H,e,L,M,l2[V.data.view.overview][0],!0)}
    </button></li>`}overview(H){let{t:V}=this,L=new Set(H.map(e=>e.kind)).size>1,M=L?this.filter:"all";return a`<div class="stack">
      <div class="controls">
        ${D1(this.range,V,this.setRange)}
        ${L?a`<div class="segments" role="group" aria-label=${V("filter.label")}>
              ${["all","crypto","etf"].map(e=>a`<button type="button" aria-pressed=${e===M} @click=${()=>this.filter=e}>${V(`filter.${e}`)}</button>`)}
            </div>`:d}
      </div>
      <ul class="grid" style="--tile:${l2[this.store.data.view.overview][1]}px">${H.filter(e=>M==="all"||e.kind===M).map(e=>this.tile(e))}</ul>
    </div>`}detail(H){let{store:V,t:L,format:M,range:e}=this,i=V.data.assets;return a`<div class="stack">
      <section class="card">
        <div class="now">
          <span class="price num">${H.quote?M.price(H.quote.price,H.quote.currency):L("quote.none")}</span>
          ${o1(E1(H,e,V.chart(H.id,e)),M)}
          <span class="soft">${L(`long.${e}`)}</span>
          <span class="soft small age">${H.symbol} · ${n2(H,L,M)}</span>
        </div>
        ${$1(V,H,e,L,M,z2[V.data.view.detail][this.narrow?1:0])}
        ${D1(e,L,this.setRange)}
      </section>
      <section class="card">${v2(V,H,e,L,M)}<p class="soft small">${L(`source.${H.kind}`)}</p></section>
      ${V.data.can_edit?a`<div class="edit">
            <button type="button" class="icon-btn" aria-label=${L("edit.up")} title=${L("edit.up")} ?disabled=${i[0]===H} @click=${()=>this.attempt(()=>V.move(H.id,-1))}>${O(w1)}</button>
            <button type="button" class="icon-btn" aria-label=${L("edit.down")} title=${L("edit.down")} ?disabled=${i.at(-1)===H} @click=${()=>this.attempt(()=>V.move(H.id,1))}>${O(b1)}</button>
            <span class="soft small num">${i.indexOf(H)+1} / ${i.length}</span>
            <button type="button" class="btn btn--small" @click=${()=>this.removing=!0}>${O(F1)}${L("edit.remove")}</button>
          </div>`:d}
      ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:d}
    </div>`}empty(){let{t:H}=this;return a`<div class="message">${O(B1)}<h1>${H("empty.title")}</h1>
      <p class="soft">${this.store.data.can_edit?H("empty.text"):H("empty.admin")}</p>
      ${this.store.data.can_edit?a`<button type="button" class="btn btn--primary" @click=${()=>this.adding=!0}>${O(U)}${H("add.title")}</button>`:d}
    </div>`}sizes(H){let{t:V,store:L}=this;return a`<div class="group"><span class="label" id=${H}>${V(`settings.${H}`)}</span>
      <div class="segments" role="group" aria-labelledby=${H}>
        ${p2.map(M=>a`<button type="button" aria-pressed=${M===L.data.view[H]} @click=${()=>this.attempt(()=>L.setView({[H]:M}))}>${V(`size.${M}`)}</button>`)}
      </div></div>`}sheets(H){let{t:V,store:L}=this;if(this.adding)return a`<wl-sheet .heading=${V("add.title")} .closeLabel=${V("common.close")} @closed=${()=>this.adding=!1}>
        <wl-add-form .store=${L} .t=${V}></wl-add-form>
      </wl-sheet>`;if(this.settings)return a`<wl-sheet .heading=${V("settings.title")} .closeLabel=${V("common.close")} @closed=${()=>this.settings=!1}>
        ${this.sizes("overview")}${this.sizes("detail")}
        ${this.error?a`<p class="error-text" role="alert">${this.error}</p>`:d}
        <p class="soft small">${V("settings.note")}</p>
      </wl-sheet>`;if(!this.removing||!H)return d;let M=()=>this.renderRoot.querySelector("wl-sheet")?.close();return a`<wl-sheet .heading=${V("edit.remove_title",{name:H.name})} .closeLabel=${V("common.close")} @closed=${()=>this.removing=!1}>
      <p>${V("edit.remove_text")}</p>
      <div class="btn-row">
        <button type="button" class="btn btn--danger" @click=${async()=>{let e=await this.attempt(()=>L.remove(H.id));M(),this.removing=!1,e&&this.open()}}>${V("edit.remove_ok")}</button>
        <button type="button" class="btn" @click=${M}>${V("common.cancel")}</button>
      </div>
    </wl-sheet>`}render(){let{store:H,t:V}=this,{data:L}=H,M=H.asset(this.selected);return a`
      <div class="topbar">
        ${M?a`<button type="button" class="icon-btn icon-btn--quiet" aria-label=${V("common.back")} @click=${()=>this.open()}>${O(y1)}</button>`:this.narrow?a`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:d}
        <h1>${M?.name??"Watchlist"}</h1>
        ${L?.can_edit?a`<button type="button" class="icon-btn icon-btn--quiet" aria-label=${V("settings.title")} title=${V("settings.title")} @click=${()=>{this.error="",this.settings=!0}}>${O(T1)}</button>`:d}
        ${L?.can_edit&&!M?a`<button type="button" class="icon-btn add" aria-label=${V("add.title")} @click=${()=>this.adding=!0}>${O(U)}</button>`:d}
      </div>
      <main>
        ${H.fatal?a`<div class="message"><p>${F(H.fatal,V)}</p><button type="button" class="btn" @click=${()=>location.reload()}>${V("common.retry")}</button></div>`:L?M?this.detail(M):L.assets.length?this.overview(L.assets):this.empty():a`<div class="message" role="status">${V("common.loading")}</div>`}
      </main>
      ${this.sheets(M)}
    `}};u.styles=[x2,T,m2,s`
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
      .tile { gap: var(--sp-3); width: 100%; height: 100%; padding: var(--sp-4); border: 0; text-align: left; cursor: pointer; }
      .tile:hover { box-shadow: 0 0 0 1px var(--border-strong); }
      .tile .top { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .tile .top > span { min-width: 0; }
      .tile .name { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-weight: 600; line-height: 1.3; }
      .tile .right { flex: none; display: grid; justify-items: end; align-content: start; }
      .tile .price { font-size: var(--fs-large); font-weight: 600; line-height: 1.3; }
      .now { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--sp-3); }
      .now .price { font-size: var(--fs-hero); font-weight: 600; line-height: 1.2; }
      .now .age { flex-basis: 100%; }
      .edit { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sp-2); }
      .edit .btn { margin-left: auto; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message > svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `],n([x({attribute:!1})],u.prototype,"hass",2),n([x({type:Boolean})],u.prototype,"narrow",2),n([x({attribute:!1})],u.prototype,"route",2),n([x({attribute:!1})],u.prototype,"panel",2),n([S()],u.prototype,"localId",2),n([S()],u.prototype,"range",2),n([S()],u.prototype,"filter",2),n([S()],u.prototype,"adding",2),n([S()],u.prototype,"removing",2),n([S()],u.prototype,"settings",2),n([S()],u.prototype,"error",2);z("wl-price-chart",h);z("wl-sheet",R);z("wl-add-form",f);z("watchlist-panel",u);console.info("Watchlist 0.2.0");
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
*/
