/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var n2=Object.defineProperty;var v2=Object.getOwnPropertyDescriptor;var l=(M,C,H,V)=>{for(var L=V>1?void 0:V?v2(C,H):C,r=M.length-1,e;r>=0;r--)(e=M[r])&&(L=(V?e(C,H,L):e(L))||L);return V&&L&&n2(C,H,L),L};var H1=(M,C)=>{customElements.get(M)||customElements.define(M,C)};var F1={"common.loading":"Wird geladen …","common.close":"Schließen","common.cancel":"Abbrechen","common.back":"Zurück zur Liste","common.retry":"Nochmal versuchen","filter.label":"Art","filter.all":"Alle","filter.crypto":"Krypto","filter.etf":"ETFs","range.label":"Zeitraum","range.1d":"1T","range.1w":"1W","range.1m":"1M","range.3m":"3M","range.6m":"6M","range.ytd":"YTD","range.1y":"1J","range.5y":"5J","range.max":"Max","long.1d":"1 Tag","long.1w":"1 Woche","long.1m":"1 Monat","long.3m":"3 Monate","long.6m":"6 Monate","long.ytd":"seit Jahresanfang","long.1y":"1 Jahr","long.5y":"5 Jahre","long.max":"gesamter Zeitraum","empty.title":"Noch nichts auf der Liste","empty.text":"Füge Kryptowährungen und ETFs hinzu, um ihre Kurse hier zu sehen.","empty.admin":"Hinzufügen kann sie ein Administrator.","add.title":"Hinzufügen","add.search":"Suchen","add.hint_crypto":"Name oder Kürzel, z. B. Bitcoin oder ETH","add.hint_etf":"Name, ISIN oder Kürzel, z. B. MSCI World","add.none":"Nichts gefunden. Bei ETFs klappt es am sichersten mit der ISIN.","add.add":"Hinzufügen: {name}","add.added":"Schon auf der Liste","add.exchange":"Denselben ETF gibt es an mehreren Börsen, teils in anderer Währung. XETRA und andere deutsche Börsen handeln in Euro.","edit.remove":"Von der Liste entfernen","edit.remove_title":"„{name}“ entfernen?","edit.remove_text":"Die beiden Sensoren werden mit entfernt. Automationen, die sie nutzen, laufen dann nicht mehr.","edit.remove_ok":"Entfernen","chart.label":"Kursverlauf {name}, {range}. Mit den Pfeiltasten einzelne Werte ansehen.","quote.at":"Stand {time}","quote.stale":"Seit {time} keine neuen Kurse","quote.none":"Noch kein Kurs","info.range":"Im Zeitraum: {range}","info.high":"Höchster Kurs","info.low":"Tiefster Kurs","info.drawdown":"Größter Rückgang","info.performance":"Entwicklung","info.figures":"Kennzahlen","info.day":"Tagesspanne","info.day_crypto":"Spanne 24 Stunden","info.year":"Spanne 52 Wochen","info.volume_crypto":"Handelsvolumen 24 Stunden","info.volume_etf":"Gehandelte Anteile heute","info.market_cap":"Marktkapitalisierung","info.rank":"Rang nach Marktkapitalisierung","info.supply":"Im Umlauf","info.max_supply":"Höchstmenge","info.ath":"Allzeithoch","info.ath_change":"Abstand zum Allzeithoch","info.exchange":"Börse","info.since":"Kurse seit","info.dividends":"Ausschüttungen, 12 Monate","info.yield":"Ausschüttungsrendite","info.last_dividend":"Letzte Ausschüttung","info.change_day":"Heute","info.change_day_crypto":"24 Stunden","info.change_1w":"1 Woche","info.change_1m":"1 Monat","info.change_ytd":"Seit Jahresanfang","info.change_1y":"1 Jahr","info.price_only":"Reine Kursentwicklung, Ausschüttungen sind nicht eingerechnet.","source.crypto":"Quelle: CoinGecko, Kursverlauf teils Yahoo Finance","source.etf":"Quelle: Yahoo Finance, Kurse können verzögert sein","error.rate_limit":"Die Kursquelle nimmt gerade keine weiteren Anfragen an. In ein paar Minuten geht es wieder.","error.one_year_only":"Für diese Kryptowährung gibt es nur Kurse aus dem letzten Jahr.","error.no_data":"Für diesen Zeitraum gibt es keine Kurse.","error.not_found":"Dazu gibt es keine Kurse.","error.no_answer":"Die Kursquelle ist gerade nicht erreichbar.","error.refused":"Die Kursquelle hat die Anfrage abgelehnt.","error.exists":"Steht schon auf der Liste.","error.too_many":"Die Liste ist voll.","error.changed":"Die Liste hat sich inzwischen geändert.","error.other":"Das hat nicht geklappt: {message}","settings.title":"Einstellungen","settings.overview":"Charts in der Übersicht","settings.detail":"Chart in der Detailansicht","settings.order":"Reihenfolge","settings.manual":"Eigene","settings.name":"Alphabetisch","settings.drag":"{name}, Platz {place} von {count}. Ziehen oder mit den Pfeiltasten verschieben.","settings.note":"Gilt für alle, die die Watchlist öffnen. Bei Dashboard-Karten stellst du die Größe im Karten-Editor ein.","size.s":"Klein","size.m":"Mittel","size.l":"Groß","size.xl":"Sehr groß","card.size":"Größe des Charts","card.name":"Watchlist","card.description":"Kurse von Kryptowährungen und ETFs mit Chart, Zeitraum und Kennzahlen.","card.title":"Titel","card.assets":"Werte (leer = alle)","card.range":"Zeitraum beim Öffnen","card.show_ranges":"Zeiträume zur Auswahl anzeigen","card.show_info":"Kennzahlen anzeigen","card.choose":"Wert","card.open":"In der Watchlist öffnen"},x2={"common.loading":"Loading …","common.close":"Close","common.cancel":"Cancel","common.back":"Back to the list","common.retry":"Try again","filter.label":"Type","filter.all":"All","filter.crypto":"Crypto","filter.etf":"ETFs","range.label":"Range","range.1d":"1D","range.1w":"1W","range.1m":"1M","range.3m":"3M","range.6m":"6M","range.ytd":"YTD","range.1y":"1Y","range.5y":"5Y","range.max":"Max","long.1d":"1 day","long.1w":"1 week","long.1m":"1 month","long.3m":"3 months","long.6m":"6 months","long.ytd":"year to date","long.1y":"1 year","long.5y":"5 years","long.max":"all time","empty.title":"Nothing on the list yet","empty.text":"Add coins and ETFs to see their prices here.","empty.admin":"An administrator can add them.","add.title":"Add","add.search":"Search","add.hint_crypto":"Name or symbol, e.g. Bitcoin or ETH","add.hint_etf":"Name, ISIN or symbol, e.g. MSCI World","add.none":"Nothing found. For ETFs, the ISIN works best.","add.add":"Add {name}","add.added":"Already on the list","add.exchange":"The same ETF trades on several exchanges, partly in different currencies.","edit.remove":"Remove from the list","edit.remove_title":"Remove “{name}”?","edit.remove_text":"Its two sensors are removed as well. Automations using them will stop working.","edit.remove_ok":"Remove","chart.label":"Price of {name}, {range}. Use the arrow keys to read single values.","quote.at":"As of {time}","quote.stale":"No new prices since {time}","quote.none":"No price yet","info.range":"In this range: {range}","info.high":"Highest price","info.low":"Lowest price","info.drawdown":"Largest decline","info.performance":"Performance","info.figures":"Key figures","info.day":"Day range","info.day_crypto":"24-hour range","info.year":"52-week range","info.volume_crypto":"24-hour volume","info.volume_etf":"Shares traded today","info.market_cap":"Market cap","info.rank":"Rank by market cap","info.supply":"In circulation","info.max_supply":"Maximum supply","info.ath":"All-time high","info.ath_change":"From all-time high","info.exchange":"Exchange","info.since":"Prices since","info.dividends":"Distributions, 12 months","info.yield":"Distribution yield","info.last_dividend":"Last distribution","info.change_day":"Today","info.change_day_crypto":"24 hours","info.change_1w":"1 week","info.change_1m":"1 month","info.change_ytd":"Year to date","info.change_1y":"1 year","info.price_only":"Price only, distributions are not included.","source.crypto":"Source: CoinGecko, charts partly from Yahoo Finance","source.etf":"Source: Yahoo Finance, prices may be delayed","error.rate_limit":"The price source accepts no more requests right now. It will work again in a few minutes.","error.one_year_only":"Only the last year is available for this coin.","error.no_data":"There are no prices for this range.","error.not_found":"There are no prices for this.","error.no_answer":"The price source cannot be reached right now.","error.refused":"The price source refused the request.","error.exists":"Already on the list.","error.too_many":"The list is full.","error.changed":"The list has changed in the meantime.","error.other":"That didn’t work: {message}","settings.title":"Settings","settings.overview":"Charts in the overview","settings.detail":"Chart in the detail view","settings.order":"Order","settings.manual":"Custom","settings.name":"Alphabetical","settings.drag":"{name}, place {place} of {count}. Drag, or move with the arrow keys.","settings.note":"Applies to everybody who opens the watchlist. For dashboard cards, set the size in the card editor.","size.s":"Small","size.m":"Medium","size.l":"Large","size.xl":"Very large","card.size":"Chart size","card.name":"Watchlist","card.description":"Prices of coins and ETFs with chart, range and key figures.","card.title":"Title","card.assets":"Assets (empty = all)","card.range":"Range when opened","card.show_ranges":"Offer the ranges to choose from","card.show_info":"Show key figures","card.choose":"Asset","card.open":"Open in the watchlist"};function P(M){let C=M.startsWith("de")?F1:x2;return(H,V)=>{let L=C[H];return V?L.replace(/\{(\w+)\}/g,(r,e)=>String(V[e]??"")):L}}var T1=(M,C)=>!!M&&typeof M=="object"&&C in M,V1=(M,C)=>{let H=T1(M,"code")?`error.${String(M.code)}`:"";return H in F1?C(H):C("error.other",{message:T1(M,"message")&&M.message?String(M.message):String(M)})};var L1=globalThis,M1=L1.ShadowRoot&&(L1.ShadyCSS===void 0||L1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,p1=Symbol(),R1=new WeakMap,G=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==p1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(M1&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=R1.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&R1.set(H,C))}return C}toString(){return this.cssText}},D1=M=>new G(typeof M=="string"?M:M+"",void 0,p1),s=(M,...C)=>{let H=M.length===1?M[0]:C.reduce((V,L,r)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[r+1],M[0]);return new G(H,M,p1)},E1=(M,C)=>{if(M1)M.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),L=L1.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=H.cssText,M.appendChild(V)}},m1=M1?M=>M:M=>M instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return D1(H)})(M):M;var{is:l2,defineProperty:Z2,getOwnPropertyDescriptor:S2,getOwnPropertyNames:u2,getOwnPropertySymbols:s2,getPrototypeOf:c2}=Object,r1=globalThis,N1=r1.trustedTypes,h2=N1?N1.emptyScript:"",O2=r1.reactiveElementPolyfillSupport,U=(M,C)=>M,Q={toAttribute(M,C){switch(C){case Boolean:M=M?h2:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,C){let H=M;switch(C){case Boolean:H=M!==null;break;case Number:H=M===null?null:Number(M);break;case Object:case Array:try{H=JSON.parse(M)}catch{H=null}}return H}},e1=(M,C)=>!l2(M,C),W1={attribute:!0,type:String,converter:Q,reflect:!1,useDefault:!1,hasChanged:e1};Symbol.metadata??=Symbol("metadata"),r1.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=W1){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(C,V,H);L!==void 0&&Z2(this.prototype,C,L)}}static getPropertyDescriptor(C,H,V){let{get:L,set:r}=S2(this.prototype,C)??{get(){return this[H]},set(e){this[H]=e}};return{get:L,set(e){let t=L?.call(this);r?.call(this,e),this.requestUpdate(C,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??W1}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;let C=c2(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){let H=this.properties,V=[...u2(H),...s2(H)];for(let L of V)this.createProperty(L,H[L])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,L]of H)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let L=this._$Eu(H,V);L!==void 0&&this._$Eh.set(L,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let L of V)H.unshift(m1(L))}else C!==void 0&&H.push(m1(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return E1(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),L=this.constructor._$Eu(C,V);if(L!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:Q).toAttribute(H,V.type);this._$Em=C,r==null?this.removeAttribute(L):this.setAttribute(L,r),this._$Em=null}}_$AK(C,H){let V=this.constructor,L=V._$Eh.get(C);if(L!==void 0&&this._$Em!==L){let r=V.getPropertyOptions(L),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Q;this._$Em=L;let t=e.fromAttribute(H,r.type);this[L]=t??this._$Ej?.get(L)??t,this._$Em=null}}requestUpdate(C,H,V,L=!1,r){if(C!==void 0){let e=this.constructor;if(L===!1&&(r=this[C]),V??=e.getPropertyOptions(C),!((V.hasChanged??e1)(r,H)||V.useDefault&&V.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:L,wrapped:r},e){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??H??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),L===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,r]of this._$Ep)this[L]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,r]of V){let{wrapped:e}=r,t=this[L];e!==!0||this._$AL.has(L)||t===void 0||this.C(L,void 0,r,t)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[U("elementProperties")]=new Map,g[U("finalized")]=new Map,O2?.({ReactiveElement:g}),(r1.reactiveElementVersions??=[]).push("2.1.2");var u1=globalThis,$1=M=>M,t1=u1.trustedTypes,I1=t1?t1.createPolicy("lit-html",{createHTML:M=>M}):void 0,K1="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,q1="?"+y,g2=`<${q1}>`,R=document,K=()=>R.createComment(""),q=M=>M===null||typeof M!="object"&&typeof M!="function",s1=Array.isArray,f2=M=>s1(M)||typeof M?.[Symbol.iterator]=="function",n1=`[ 	
\f\r]`,z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_1=/-->/g,G1=/>/g,T=RegExp(`>|${n1}(?:([^\\s"'>=/]+)(${n1}*=${n1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),U1=/'/g,Q1=/"/g,j1=/^(?:script|style|textarea|title)$/i,c1=M=>(C,...H)=>({_$litType$:M,strings:C,values:H}),m=c1(1),b=c1(2),z2=c1(3),D=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),z1=new WeakMap,F=R.createTreeWalker(R,129);function X1(M,C){if(!s1(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return I1!==void 0?I1.createHTML(C):C}var k2=(M,C)=>{let H=M.length-1,V=[],L,r=C===2?"<svg>":C===3?"<math>":"",e=z;for(let t=0;t<H;t++){let i=M[t],p,n,o=-1,A=0;for(;A<i.length&&(e.lastIndex=A,n=e.exec(i),n!==null);)A=e.lastIndex,e===z?n[1]==="!--"?e=_1:n[1]!==void 0?e=G1:n[2]!==void 0?(j1.test(n[2])&&(L=RegExp("</"+n[2],"g")),e=T):n[3]!==void 0&&(e=T):e===T?n[0]===">"?(e=L??z,o=-1):n[1]===void 0?o=-2:(o=e.lastIndex-n[2].length,p=n[1],e=n[3]===void 0?T:n[3]==='"'?Q1:U1):e===Q1||e===U1?e=T:e===_1||e===G1?e=z:(e=T,L=void 0);let a=e===T&&M[t+1].startsWith("/>")?" ":"";r+=e===z?i+g2:o>=0?(V.push(p),i.slice(0,o)+K1+i.slice(o)+y+a):i+y+(o===-2?t:a)}return[X1(M,r+(M[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},j=class M{constructor({strings:C,_$litType$:H},V){let L;this.parts=[];let r=0,e=0,t=C.length-1,i=this.parts,[p,n]=k2(C,H);if(this.el=M.createElement(p,V),F.currentNode=this.el.content,H===2||H===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(L=F.nextNode())!==null&&i.length<t;){if(L.nodeType===1){if(L.hasAttributes())for(let o of L.getAttributeNames())if(o.endsWith(K1)){let A=n[e++],a=L.getAttribute(o).split(y),x=/([.?@])?(.*)/.exec(A);i.push({type:1,index:r,name:x[2],strings:a,ctor:x[1]==="."?x1:x[1]==="?"?l1:x[1]==="@"?Z1:W}),L.removeAttribute(o)}else o.startsWith(y)&&(i.push({type:6,index:r}),L.removeAttribute(o));if(j1.test(L.tagName)){let o=L.textContent.split(y),A=o.length-1;if(A>0){L.textContent=t1?t1.emptyScript:"";for(let a=0;a<A;a++)L.append(o[a],K()),F.nextNode(),i.push({type:2,index:++r});L.append(o[A],K())}}}else if(L.nodeType===8)if(L.data===q1)i.push({type:2,index:r});else{let o=-1;for(;(o=L.data.indexOf(y,o+1))!==-1;)i.push({type:7,index:r}),o+=y.length-1}r++}}static createElement(C,H){let V=R.createElement("template");return V.innerHTML=C,V}};function N(M,C,H=M,V){if(C===D)return C;let L=V!==void 0?H._$Co?.[V]:H._$Cl,r=q(C)?void 0:C._$litDirective$;return L?.constructor!==r&&(L?._$AO?.(!1),r===void 0?L=void 0:(L=new r(M),L._$AT(M,H,V)),V!==void 0?(H._$Co??=[])[V]=L:H._$Cl=L),L!==void 0&&(C=N(M,L._$AS(M,C.values),L,V)),C}var v1=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,L=(C?.creationScope??R).importNode(H,!0);F.currentNode=L;let r=F.nextNode(),e=0,t=0,i=V[0];for(;i!==void 0;){if(e===i.index){let p;i.type===2?p=new X(r,r.nextSibling,this,C):i.type===1?p=new i.ctor(r,i.name,i.strings,this,C):i.type===6&&(p=new S1(r,this,C)),this._$AV.push(p),i=V[++t]}e!==i?.index&&(r=F.nextNode(),e++)}return F.currentNode=R,L}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},X=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,L){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=N(this,C,H),q(C)?C===d||C==null||C===""?(this._$AH!==d&&this._$AR(),this._$AH=d):C!==this._$AH&&C!==D&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):f2(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==d&&q(this._$AH)?this._$AA.nextSibling.data=C:this.T(R.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,L=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=j.createElement(X1(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(H);else{let r=new v1(L,this),e=r.u(this.options);r.p(H),this.T(e),this._$AH=r}}_$AC(C){let H=z1.get(C.strings);return H===void 0&&z1.set(C.strings,H=new j(C)),H}k(C){s1(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,L=0;for(let r of C)L===H.length?H.push(V=new M(this.O(K()),this.O(K()),this,this.options)):V=H[L],V._$AI(r),L++;L<H.length&&(this._$AR(V&&V._$AB.nextSibling,L),H.length=L)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=$1(C).nextSibling;$1(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},W=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,L,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=C,this.name=H,this._$AM=L,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=d}_$AI(C,H=this,V,L){let r=this.strings,e=!1;if(r===void 0)C=N(this,C,H,0),e=!q(C)||C!==this._$AH&&C!==D,e&&(this._$AH=C);else{let t=C,i,p;for(C=r[0],i=0;i<r.length-1;i++)p=N(this,t[V+i],H,i),p===D&&(p=this._$AH[i]),e||=!q(p)||p!==this._$AH[i],p===d?C=d:C!==d&&(C+=(p??"")+r[i+1]),this._$AH[i]=p}e&&!L&&this.j(C)}j(C){C===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},x1=class extends W{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===d?void 0:C}},l1=class extends W{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==d)}},Z1=class extends W{constructor(C,H,V,L,r){super(C,H,V,L,r),this.type=5}_$AI(C,H=this){if((C=N(this,C,H,0)??d)===D)return;let V=this._$AH,L=C===d&&V!==d||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,r=C!==d&&(V===d||L);L&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},S1=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){N(this,C)}};var y2=u1.litHtmlPolyfillSupport;y2?.(j,X),(u1.litHtmlVersions??=[]).push("3.3.3");var Y1=(M,C,H)=>{let V=H?.renderBefore??C,L=V._$litPart$;if(L===void 0){let r=H?.renderBefore??null;V._$litPart$=L=new X(C.insertBefore(K(),r),r,void 0,H??{})}return L._$AI(M),L};var h1=globalThis,u=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=Y1(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};u._$litElement$=!0,u.finalized=!0,h1.litElementHydrateSupport?.({LitElement:u});var b2=h1.litElementPolyfillSupport;b2?.({LitElement:u});(h1.litElementVersions??=[]).push("4.2.2");var B2={attribute:!0,type:String,converter:Q,reflect:!1,hasChanged:e1},w2=(M=B2,C,H)=>{let{kind:V,metadata:L}=H,r=globalThis.litPropertyMetadata.get(L);if(r===void 0&&globalThis.litPropertyMetadata.set(L,r=new Map),V==="setter"&&((M=Object.create(M)).wrapped=!0),r.set(H.name,M),V==="accessor"){let{name:e}=H;return{set(t){let i=C.get.call(this);C.set.call(this,t),this.requestUpdate(e,i,M,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,M,t),t}}}if(V==="setter"){let{name:e}=H;return function(t){let i=this[e];C.call(this,t),this.requestUpdate(e,i,M,!0,t)}}throw Error("Unsupported decorator location: "+V)};function h(M){return(C,H)=>typeof H=="object"?w2(M,C,H):((V,L,r)=>{let e=L.hasOwnProperty(r);return L.constructor.createProperty(r,V),e?Object.getOwnPropertyDescriptor(L,r):void 0})(M,C,H)}function O(M){return h({...M,state:!0,attribute:!1})}function J1(M,C,H=4){let V=C-M;if(!(V>0))return{values:[M],step:Math.abs(M)||1};let L=V/H,r=10**Math.floor(Math.log10(L)),e=[1,2,2.5,5,10].map(i=>i*r).find(i=>i>=L*.999),t=[];for(let i=Math.ceil(M/e-1e-9);i*e<=C*(1+1e-12);i++)t.push(Number((i*e).toPrecision(12)));return{values:t,step:e}}function C2(M){let C=1/0,H=-1/0;for(let L of M)L<C&&(C=L),L>H&&(H=L);let V=(H-C)*.06||Math.abs(H)*.01||1;return[C-V,H+V]}function O1(M,C){let H=-1/0,V=1/0,L=0;for(let[,e]of M)H=Math.max(H,e),V=Math.min(V,e),L=Math.min(L,(e/H-1)*100);let r=M.at(-1)?.[1];return{high:H,low:V,drawdown:L,change:C&&r!==void 0?(r/C-1)*100:null}}function H2(M,C,H){let V=[];for(let L=0;L<C;L++){let r=Math.round((L+.5)/C*(M.length-1)),e=H(M[r][0]);V.at(-1)?.text!==e&&V.push({index:r,text:e})}return V}function V2(M,C){if(C!=="ytd")return C;let H=(M.at(-1)[0]-M[0][0])/86400;return H<=1.5?"1d":H<=10?"1w":H<=45?"1m":C}var A1=s`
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
`;var P2=8,T2=24,Z=class extends u{constructor(){super(...arguments);this.range="1m";this.name="";this.height=260;this.mini=!1;this.active=-1;this.width=0;this.left=0;this.resize=new ResizeObserver(([H])=>this.width=H.contentRect.width);this.onPointer=H=>{let V=H.currentTarget.getBoundingClientRect(),L=this.data.points.length-1;this.active=Math.min(L,Math.max(0,Math.round((H.clientX-V.left-this.left)/(V.width-this.left)*L)))};this.onKey=H=>{let V=this.data.points.length-1,L=Math.max(1,Math.round(V/60)),r=this.active<0?V:this.active,e={ArrowLeft:r-L,ArrowRight:r+L,Home:0,End:V,Escape:-1}[H.key];e!==void 0&&(H.preventDefault(),this.active=H.key==="Escape"?-1:Math.min(V,Math.max(0,e)))}}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}willUpdate(H){(H.has("data")||H.has("range"))&&(this.active=-1)}render(){let{data:H,width:V,height:L,mini:r,format:e,range:t,t:i}=this;if(!H||!V)return m`<div style="height:${L}px"></div>`;let{points:p,base:n,currency:o}=H,A=p.at(-1)[1],a=A>n?"up":A<n?"down":"flat",x=t==="1d",c=p.map(v=>v[1]),[o1,y1]=C2(x?[...c,n]:c),a1=r?void 0:J1(o1,y1),b1=a1?.values.map(v=>e.axis(v,a1.step))??[],f=this.left=r?0:Math.max(...b1.map(v=>v.length),0)*7+10,_=r?3:P2,d2=r?3:T2,d1=L-_-d2,J=V-(r?2:6),k=v=>f+(J-f)*v/(p.length-1),w=v=>_+d1*(1-(v-o1)/(y1-o1)),B1=c.map((v,C1)=>`${C1?"L":"M"}${k(C1).toFixed(1)} ${w(v).toFixed(1)}`).join(""),p2=`${B1}V${_+d1}H${f}Z`,w1=b`<g class=${a}>
      <path class="area" d=${p2}></path>
      ${x?b`<line class="base" x1=${f} x2=${J} y1=${w(n)} y2=${w(n)}></line>`:d}
      <path class="line" d=${B1}></path>
    </g>`;if(r)return m`<svg viewBox="0 0 ${V} ${L}" height=${L} aria-hidden="true">${w1}</svg>`;let{active:S}=this,P1=V2(p,t),m2=Math.max(2,Math.min(6,Math.floor((J-f)/90)));return m`
      <svg class="full" viewBox="0 0 ${V} ${L}" height=${L} tabindex="0" role="img"
        aria-label=${i("chart.label",{name:this.name,range:i(`long.${t}`)})}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${()=>this.active=-1} @blur=${()=>this.active=-1}>
        ${a1.values.map((v,C1)=>b`<line class="rule" x1=${f} x2=${V} y1=${w(v)} y2=${w(v)}></line>
          <text x=${f-8} y=${w(v)+4} text-anchor="end">${b1[C1]}</text>`)}
        ${w1}
        ${H2(p,m2,v=>e.tick(v,P1)).map(v=>b`<text x=${k(v.index)} y=${L-6} text-anchor="middle">${v.text}</text>`)}
        ${S>=0?b`<line class="cross" x1=${k(S)} x2=${k(S)} y1=${_} y2=${_+d1}></line>
              <g class=${a}><circle class="dot" cx=${k(S)} cy=${w(c[S])} r="5"></circle></g>`:d}
      </svg>
      ${S>=0?m`<div class="tip" role="status" style=${k(S)>(f+J)/2?`right:${V-k(S)+12}px`:`left:${k(S)+12}px`}>
            <span class="soft">${e.at(p[S][0],P1)}</span>
            <strong class="num">${e.price(c[S],o)}</strong>
            <span class="num">${e.change((c[S]/n-1)*100)}</span>
          </div>`:d}
    `}};Z.styles=[A1,s`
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
    `],l([h({attribute:!1})],Z.prototype,"data",2),l([h({attribute:!1})],Z.prototype,"range",2),l([h({attribute:!1})],Z.prototype,"t",2),l([h({attribute:!1})],Z.prototype,"format",2),l([h()],Z.prototype,"name",2),l([h({type:Number})],Z.prototype,"height",2),l([h({type:Boolean})],Z.prototype,"mini",2),l([O()],Z.prototype,"active",2),l([O()],Z.prototype,"width",2);var $=class{constructor(){this.version=0;this.charts=new Map;this.hosts=new Set}attach(C){this.hosts.add(C)}detach(C){this.hosts.delete(C)}notify(){for(let C of this.hosts)C.requestUpdate()}connect(C){if(this.hass=C,this.unsubscribe)return;let H=C.connection.subscribeMessage(V=>this.handle(V),{type:"watchlist/subscribe"});this.unsubscribe=H,H.catch(V=>{this.unsubscribe===H&&(V?.code==="not_loaded"?this.reconnect():this.fatal=V,this.notify())})}disconnect(){clearTimeout(this.retry);let C=this.unsubscribe;this.unsubscribe=void 0,C?.then(H=>H()).catch(()=>{})}reconnect(){this.disconnect(),this.retry=setTimeout(()=>this.hass&&this.connect(this.hass),1500)}handle(C){"closed"in C?this.reconnect():(this.data=C,this.fatal=void 0,this.version++),this.notify()}asset(C){return this.data?.assets.find(H=>H.id===C)}chart(C,H){let V=`${C}|${H}`,L=this.charts.get(V);if(L&&(L.loading||L.version===this.version))return L;let r={data:L?.data,loading:!0,version:this.version};return this.charts.set(V,r),this.call("chart",{asset_id:C,range:H}).then(e=>Object.assign(r,{data:e,error:void 0,loading:!1}),e=>Object.assign(r,{error:e,loading:!1})).then(()=>this.notify()),r}retryChart(C,H){this.charts.delete(`${C}|${H}`),this.notify()}call(C,H){return this.hass.callWS({type:`watchlist/${C}`,...H})}search(C,H){return this.call("search",{kind:C,query:H})}add(C,{ref:H,name:V,symbol:L}){return this.call("add",{kind:C,ref:H,name:V,symbol:L})}setView(C){return this.call("view",C)}remove(C){return this.call("remove",{asset_id:C})}sort(C){return this.call("sort",{order:C})}};var E=["1d","1w","1m","3m","6m","ytd","1y","5y","max"],Y=["s","m","l","xl"];var L2={range:"1m",size:"m",show_ranges:!0,show_info:!1},I=class extends u{constructor(){super(...arguments);this.store=new $}set hass(H){this._hass=H,this.isConnected&&this.store.connect(H)}setConfig(H){this.config=H}connectedCallback(){super.connectedCallback(),this.store.attach(this),this._hass&&this.store.connect(this._hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.store.disconnect()}schema(H){let V=this.store.data?.assets??[],L=(this.config?.assets??[]).filter(e=>!V.some(t=>t.id===e)),r=[...V.map(e=>({value:e.id,label:`${e.name} (${e.symbol})`})),...L.map(e=>({value:e,label:e}))];return[{name:"title",selector:{text:{}}},{name:"assets",selector:{select:{multiple:!0,mode:"list",options:r}}},{name:"range",selector:{select:{mode:"dropdown",options:E.map(e=>({value:e,label:H(`long.${e}`)}))}}},{name:"size",selector:{select:{mode:"dropdown",options:Y.map(e=>({value:e,label:H(`size.${e}`)}))}}},{name:"show_ranges",selector:{boolean:{}}},{name:"show_info",selector:{boolean:{}}}]}changed(H){H.stopPropagation();let V={...H.detail.value};V.title||delete V.title,V.assets?.length||delete V.assets;for(let L of["range","size","show_ranges","show_info"])V[L]===L2[L]&&delete V[L];this.config=V,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:V},bubbles:!0,composed:!0}))}render(){if(!this.config||!this._hass)return d;let H=P(this._hass.locale?.language??this._hass.language??"de");return m`<ha-form .hass=${this._hass} .schema=${this.schema(H)} .data=${{...L2,...this.config}}
      .computeLabel=${V=>H(`card.${V.name}`)} @value-changed=${this.changed}></ha-form>`}};l([O()],I.prototype,"_hass",2),l([O()],I.prototype,"config",2);var F2=M=>{let C=Math.abs(M);return C>=1||C===0?2:Math.min(10,3-Math.floor(Math.log10(C)))},R2=["1d","1w","1m"];function g1(M){let C=new Map,H=o=>{let A=JSON.stringify(o),a=C.get(A);return a||C.set(A,a=new Intl.NumberFormat(M,o)),a},V=o=>{let A=new Intl.DateTimeFormat(M,o);return a=>A.format(a*1e3)},L=V({hour:"2-digit",minute:"2-digit"}),r=V({weekday:"short",day:"numeric"}),e=V({day:"numeric",month:"short"}),t=V({month:"short",year:"2-digit"}),i=V({year:"numeric"}),p=V({day:"2-digit",month:"2-digit",year:"numeric"}),n=V({day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return{price:(o,A)=>{let a=F2(o),x={minimumFractionDigits:a,maximumFractionDigits:a};return A?H({style:"currency",currency:A,...x}).format(o):H(x).format(o)},change:o=>H({style:"percent",minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:"exceptZero"}).format(o/100),percent:o=>H({style:"percent",maximumFractionDigits:2}).format(o/100),big:(o,A)=>H({notation:"compact",maximumFractionDigits:1,...A?{style:"currency",currency:A}:{}}).format(o),axis:(o,A)=>{let a=0;for(;a<10&&Math.abs(A*10**a-Math.round(A*10**a))>1e-6;)a++;return H({minimumFractionDigits:a,maximumFractionDigits:a}).format(o)},day:p,moment:n,tick:(o,A)=>A==="1d"?L(o):A==="1w"?r(o):A==="max"?i(o):A==="5y"||A==="1y"?t(o):e(o),at:(o,A)=>R2.includes(A)?n(o):p(o)}}var f1="M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z";var M2=M=>b`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${M}></path></svg>`;var D2=2*3600,r2=s`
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
`,k1=(M,C)=>{if(M==null)return m`<span class="soft">–</span>`;let H=M>=.005?"up":M<=-.005?"down":"flat";return m`<span class="change ${H}">${C.change(H==="flat"?0:M)}</span>`},e2=(M,C,H)=>m`<div class="segments ranges" role="group" aria-label=${C("range.label")}>
    ${E.map(V=>m`<button type="button" aria-pressed=${V===M} title=${C(`long.${V}`)} @click=${()=>H(V)}>${C(`range.${V}`)}</button>`)}
  </div>`,t2=(M,C,{data:H})=>H?O1(H.points,H.base).change:C==="1d"?M.quote?.change_day:null,i2=(M,C,H)=>{let{quote:V,fetched:L}=M;return V?L&&Date.now()/1e3-L>D2?m`<span class="error-text">${C("quote.stale",{time:H.moment(L)})}</span>`:V.time?m`${C("quote.at",{time:H.moment(V.time)})}`:d:d},A2=(M,C,H,V,L,r,e=!1)=>{let{data:t,error:i,loading:p}=M.chart(C.id,H);return t?m`<wl-price-chart .data=${t} .range=${H} .t=${V} .format=${L} .name=${C.name} .height=${r} .mini=${e}></wl-price-chart>`:m`<div class="wait ${e?"small":""}" style="height:${r}px" role="status">
    <p>${p?V("common.loading"):V1(i,V)}</p>
    ${p||e?d:m`<button type="button" class="btn btn--small" @click=${()=>M.retryChart(C.id,H)}>${V("common.retry")}</button>`}
  </div>`},E2=["change_day","change_1w","change_1m","change_ytd","change_1y"],o2=(M,C,H,V,L)=>{let r=C.quote;if(!r)return d;let e=C.kind==="crypto",t=(A,a,x=c=>c)=>a==null||a===""?d:m`<div><dt>${V(A)}</dt><dd>${x(a)}</dd></div>`,i=A=>L.price(A,r.currency),p=(A,a,x)=>{if(typeof a!="number"||typeof x!="number"||x<=a)return d;let c=Math.min(100,Math.max(0,(r.price-a)/(x-a)*100));return m`<div class="span"><dt>${V(A)}</dt><dd><div class="track"><i style="left:${c}%"></i></div>
      <div class="ends"><span>${i(a)}</span><span>${i(x)}</span></div></dd></div>`},n=M.chart(C.id,H).data,o=n&&O1(n.points,n.base);return m`<div class="figures">
    <section>
      <h3>${V("info.figures")}</h3>
      <dl>
        ${p(e?"info.day_crypto":"info.day",r.day_low,r.day_high)}
        ${p("info.year",r.year_low,r.year_high)}
        ${t("info.market_cap",r.market_cap,A=>L.big(A,r.currency))}
        ${t("info.rank",r.rank,A=>`#${A}`)}
        ${t(e?"info.volume_crypto":"info.volume_etf",r.volume,A=>L.big(A,e?r.currency:void 0))}
        ${t("info.supply",r.supply,A=>`${L.big(A)} ${C.symbol}`)}
        ${t("info.max_supply",r.max_supply,A=>`${L.big(A)} ${C.symbol}`)}
        ${t("info.ath",r.ath,A=>m`${i(A)}${r.ath_date?m` <span class="soft">(${L.day(r.ath_date)})</span>`:d}`)}
        ${t("info.ath_change",r.ath_change,A=>L.change(A))}
        ${t("info.dividends",r.dividends,i)}
        ${t("info.yield",r.dividend_yield,L.percent)}
        ${t("info.last_dividend",r.last_dividend,L.day)}
        ${t("info.exchange",r.exchange)}
        ${t("info.since",r.since,L.day)}
      </dl>
    </section>
    <section>
      <h3>${V("info.performance")}</h3>
      <dl>${E2.map(A=>t(e&&A==="change_day"?"info.change_day_crypto":`info.${A}`,r[A],a=>k1(a,L)))}</dl>
      ${r.dividends?m`<p class="soft small">${V("info.price_only")}</p>`:d}
    </section>
    ${o?m`<section>
          <h3>${V("info.range",{range:V(`long.${H}`)})}</h3>
          <dl>${t("info.high",o.high,i)}${t("info.low",o.low,i)}${t("info.drawdown",o.drawdown,A=>L.change(A))}</dl>
        </section>`:d}
  </div>`};var a2=s`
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
`;var N2={s:120,m:200,l:320,xl:460},B=class extends u{constructor(){super(...arguments);this.range="1m";this.chosen="";this.store=new $;this.language="";this.t=P("de");this.format=g1("de")}setConfig(H){if(H.assets!==void 0&&!Array.isArray(H.assets))throw new Error("assets: list expected");if(H.range!==void 0&&!E.includes(H.range))throw new Error(`range: ${E.join(", ")}`);if(H.size!==void 0&&!Y.includes(H.size))throw new Error(`size: ${Y.join(", ")}`);H.range!==this.config?.range&&(this.range=H.range??"1m"),this.config=H}set hass(H){this._hass=H;let V=H.locale?.language??H.language??"de";V!==this.language&&(this.language=V,this.t=P(V),this.format=g1(V),this.requestUpdate()),this.toggleAttribute("dark",!!H.themes?.darkMode),this.isConnected&&this.store.connect(H)}getCardSize(){return this.config?.show_info?12:6}getGridOptions(){return{columns:12,min_columns:6}}static getStubConfig(){return{}}static getConfigElement(){return document.createElement("watchlist-card-editor")}connectedCallback(){super.connectedCallback(),this.store.attach(this),this._hass&&this.store.connect(this._hass)}disconnectedCallback(){super.disconnectedCallback(),this.store.detach(this),this.store.disconnect()}openPanel(H){history.pushState(null,"",`/watchlist/${H}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}get assets(){let H=this.config.assets;return H?.length?H.map(V=>this.store.asset(V)).filter(V=>V!==void 0):this.store.data.assets}body(){let{store:H,t:V,format:L,range:r}=this;if(H.fatal)return m`<p class="error-text">${V1(H.fatal,V)}</p>`;if(!H.data)return m`<p class="soft" role="status">${V("common.loading")}</p>`;let{assets:e}=this,t=e.find(i=>i.id===this.chosen)??e[0];return t?m`
      ${e.length>1?m`<div class="chips" role="group" aria-label=${V("card.choose")}>
            ${e.map(i=>m`<button type="button" class="chip" title=${i.name} aria-pressed=${i===t} @click=${()=>this.chosen=i.id}>${i.symbol}</button>`)}
          </div>`:d}
      <div class="head">
        <div>
          <h3>${t.name}</h3>
          <div class="now">
            <span class="price num">${t.quote?L.price(t.quote.price,t.quote.currency):V("quote.none")}</span>
            ${k1(t2(t,r,H.chart(t.id,r)),L)}
            <span class="soft small">${V(`long.${r}`)}</span>
          </div>
        </div>
        <button type="button" class="icon-btn icon-btn--quiet" aria-label=${V("card.open")} title=${V("card.open")} @click=${()=>this.openPanel(t.id)}>${M2(f1)}</button>
      </div>
      ${A2(H,t,r,V,L,N2[this.config.size??"m"])}
      ${this.config.show_ranges===!1?d:e2(r,V,i=>this.range=i)}
      ${this.config.show_info?o2(H,t,r,V,L):d}
      <p class="soft small">${i2(t,V,L)}</p>
    `:m`<p class="soft">${V("empty.title")}</p>`}render(){return this.config?m`<ha-card>${this.config.title?m`<h2>${this.config.title}</h2>`:d}${this.body()}</ha-card>`:d}};B.styles=[a2,A1,r2,s`
      :host { display: block; }
      ha-card { display: flex; flex-direction: column; gap: var(--sp-3); height: 100%; padding: var(--sp-4); }
      .chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
      .chip { flex: none; }
      .head { display: flex; align-items: flex-start; gap: var(--sp-3); }
      .head > div { flex: 1; min-width: 0; }
      .head .icon-btn { margin: -6px -6px 0 0; }
      .now { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--sp-3); }
      .price { font-size: var(--fs-title); font-weight: 600; }
    `],l([O()],B.prototype,"config",2),l([O()],B.prototype,"range",2),l([O()],B.prototype,"chosen",2);H1("wl-price-chart",Z);H1("watchlist-card",B);H1("watchlist-card-editor",I);window.customCards??=[];if(!window.customCards.some(M=>M.type==="watchlist-card")){let M=P(document.documentElement.lang||navigator.language);window.customCards.push({type:"watchlist-card",name:M("card.name"),description:M("card.description"),preview:!0})}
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
