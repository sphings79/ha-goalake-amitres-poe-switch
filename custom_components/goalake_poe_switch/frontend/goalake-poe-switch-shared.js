/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const H=globalThis,q=H.ShadowRoot&&(H.ShadyCSS===void 0||H.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,F=Symbol(),J=new WeakMap;let de=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==F)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(q&&e===void 0){const r=t!==void 0&&t.length===1;r&&(e=J.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&J.set(t,e))}return e}toString(){return this.cssText}};const ve=n=>new de(typeof n=="string"?n:n+"",void 0,F),z=(n,...e)=>{const t=n.length===1?n[0]:e.reduce((r,s,o)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[o+1],n[0]);return new de(t,n,F)},$e=(n,e)=>{if(q)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const r=document.createElement("style"),s=H.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=t.cssText,n.appendChild(r)}},Y=q?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(const r of e.cssRules)t+=r.cssText;return ve(t)})(n):n;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:_e,defineProperty:we,getOwnPropertyDescriptor:ye,getOwnPropertyNames:Ae,getOwnPropertySymbols:xe,getPrototypeOf:Ee}=Object,I=globalThis,X=I.trustedTypes,ke=X?X.emptyScript:"",Se=I.reactiveElementPolyfillSupport,C=(n,e)=>n,R={toAttribute(n,e){switch(e){case Boolean:n=n?ke:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},G=(n,e)=>!_e(n,e),ee={attribute:!0,type:String,converter:R,reflect:!1,useDefault:!1,hasChanged:G};Symbol.metadata??=Symbol("metadata"),I.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ee){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const r=Symbol(),s=this.getPropertyDescriptor(e,r,t);s!==void 0&&we(this.prototype,e,s)}}static getPropertyDescriptor(e,t,r){const{get:s,set:o}=ye(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:s,set(a){const c=s?.call(this);o?.call(this,a),this.requestUpdate(e,c,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ee}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;const e=Ee(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){const t=this.properties,r=[...Ae(t),...xe(t)];for(const s of r)this.createProperty(s,t[s])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[r,s]of t)this.elementProperties.set(r,s)}this._$Eh=new Map;for(const[t,r]of this.elementProperties){const s=this._$Eu(t,r);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const s of r)t.unshift(Y(s))}else e!==void 0&&t.push(Y(e));return t}static _$Eu(e,t){const r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $e(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){const r=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,r);if(s!==void 0&&r.reflect===!0){const o=(r.converter?.toAttribute!==void 0?r.converter:R).toAttribute(t,r.type);this._$Em=e,o==null?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(e,t){const r=this.constructor,s=r._$Eh.get(e);if(s!==void 0&&this._$Em!==s){const o=r.getPropertyOptions(s),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:R;this._$Em=s;const c=a.fromAttribute(t,o.type);this[s]=c??this._$Ej?.get(s)??c,this._$Em=null}}requestUpdate(e,t,r,s=!1,o){if(e!==void 0){const a=this.constructor;if(s===!1&&(o=this[e]),r??=a.getPropertyOptions(e),!((r.hasChanged??G)(o,t)||r.useDefault&&r.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:s,wrapped:o},a){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),o!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[s,o]of this._$Ep)this[s]=o;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[s,o]of r){const{wrapped:a}=o,c=this[s];a!==!0||this._$AL.has(s)||c===void 0||this.C(s,void 0,o,c)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[C("elementProperties")]=new Map,x[C("finalized")]=new Map,Se?.({ReactiveElement:x}),(I.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Q=globalThis,te=n=>n,D=Q.trustedTypes,re=D?D.createPolicy("lit-html",{createHTML:n=>n}):void 0,fe="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,pe="?"+b,Pe=`<${pe}>`,_=document,L=()=>_.createComment(""),T=n=>n===null||typeof n!="object"&&typeof n!="function",K=Array.isArray,Ne=n=>K(n)||typeof n?.[Symbol.iterator]=="function",W=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ne=/-->/g,se=/>/g,v=RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),oe=/'/g,ae=/"/g,he=/^(?:script|style|textarea|title)$/i,Ce=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),E=Ce(1),S=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),ie=new WeakMap,$=_.createTreeWalker(_,129);function ue(n,e){if(!K(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return re!==void 0?re.createHTML(e):e}const Le=(n,e)=>{const t=n.length-1,r=[];let s,o=e===2?"<svg>":e===3?"<math>":"",a=N;for(let c=0;c<t;c++){const i=n[c];let d,f,l=-1,h=0;for(;h<i.length&&(a.lastIndex=h,f=a.exec(i),f!==null);)h=a.lastIndex,a===N?f[1]==="!--"?a=ne:f[1]!==void 0?a=se:f[2]!==void 0?(he.test(f[2])&&(s=RegExp("</"+f[2],"g")),a=v):f[3]!==void 0&&(a=v):a===v?f[0]===">"?(a=s??N,l=-1):f[1]===void 0?l=-2:(l=a.lastIndex-f[2].length,d=f[1],a=f[3]===void 0?v:f[3]==='"'?ae:oe):a===ae||a===oe?a=v:a===ne||a===se?a=N:(a=v,s=void 0);const g=a===v&&n[c+1].startsWith("/>")?" ":"";o+=a===N?i+Pe:l>=0?(r.push(d),i.slice(0,l)+fe+i.slice(l)+b+g):i+b+(l===-2?c:g)}return[ue(n,o+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]};class O{constructor({strings:e,_$litType$:t},r){let s;this.parts=[];let o=0,a=0;const c=e.length-1,i=this.parts,[d,f]=Le(e,t);if(this.el=O.createElement(d,r),$.currentNode=this.el.content,t===2||t===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(s=$.nextNode())!==null&&i.length<c;){if(s.nodeType===1){if(s.hasAttributes())for(const l of s.getAttributeNames())if(l.endsWith(fe)){const h=f[a++],g=s.getAttribute(l).split(b),A=/([.?@])?(.*)/.exec(h);i.push({type:1,index:o,name:A[2],strings:g,ctor:A[1]==="."?Oe:A[1]==="?"?Me:A[1]==="@"?Ue:B}),s.removeAttribute(l)}else l.startsWith(b)&&(i.push({type:6,index:o}),s.removeAttribute(l));if(he.test(s.tagName)){const l=s.textContent.split(b),h=l.length-1;if(h>0){s.textContent=D?D.emptyScript:"";for(let g=0;g<h;g++)s.append(l[g],L()),$.nextNode(),i.push({type:2,index:++o});s.append(l[h],L())}}}else if(s.nodeType===8)if(s.data===pe)i.push({type:2,index:o});else{let l=-1;for(;(l=s.data.indexOf(b,l+1))!==-1;)i.push({type:7,index:o}),l+=b.length-1}o++}}static createElement(e,t){const r=_.createElement("template");return r.innerHTML=e,r}}function P(n,e,t=n,r){if(e===S)return e;let s=r!==void 0?t._$Co?.[r]:t._$Cl;const o=T(e)?void 0:e._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),o===void 0?s=void 0:(s=new o(n),s._$AT(n,t,r)),r!==void 0?(t._$Co??=[])[r]=s:t._$Cl=s),s!==void 0&&(e=P(n,s._$AS(n,e.values),s,r)),e}class Te{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:r}=this._$AD,s=(e?.creationScope??_).importNode(t,!0);$.currentNode=s;let o=$.nextNode(),a=0,c=0,i=r[0];for(;i!==void 0;){if(a===i.index){let d;i.type===2?d=new M(o,o.nextSibling,this,e):i.type===1?d=new i.ctor(o,i.name,i.strings,this,e):i.type===6&&(d=new Ve(o,this,e)),this._$AV.push(d),i=r[++c]}a!==i?.index&&(o=$.nextNode(),a++)}return $.currentNode=_,s}p(e){let t=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}}class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,s){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=P(this,e,t),T(e)?e===p||e==null||e===""?(this._$AH!==p&&this._$AR(),this._$AH=p):e!==this._$AH&&e!==S&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ne(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==p&&T(this._$AH)?this._$AA.nextSibling.data=e:this.T(_.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=O.createElement(ue(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(t);else{const o=new Te(s,this),a=o.u(this.options);o.p(t),this.T(a),this._$AH=o}}_$AC(e){let t=ie.get(e.strings);return t===void 0&&ie.set(e.strings,t=new O(e)),t}k(e){K(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let r,s=0;for(const o of e)s===t.length?t.push(r=new M(this.O(L()),this.O(L()),this,this.options)):r=t[s],r._$AI(o),s++;s<t.length&&(this._$AR(r&&r._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const r=te(e).nextSibling;te(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class B{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,s,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(e,t=this,r,s){const o=this.strings;let a=!1;if(o===void 0)e=P(this,e,t,0),a=!T(e)||e!==this._$AH&&e!==S,a&&(this._$AH=e);else{const c=e;let i,d;for(e=o[0],i=0;i<o.length-1;i++)d=P(this,c[r+i],t,i),d===S&&(d=this._$AH[i]),a||=!T(d)||d!==this._$AH[i],d===p?e=p:e!==p&&(e+=(d??"")+o[i+1]),this._$AH[i]=d}a&&!s&&this.j(e)}j(e){e===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Oe extends B{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===p?void 0:e}}class Me extends B{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==p)}}class Ue extends B{constructor(e,t,r,s,o){super(e,t,r,s,o),this.type=5}_$AI(e,t=this){if((e=P(this,e,t,0)??p)===S)return;const r=this._$AH,s=e===p&&r!==p||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==p&&(r===p||s);s&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Ve{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){P(this,e)}}const He=Q.litHtmlPolyfillSupport;He?.(O,M),(Q.litHtmlVersions??=[]).push("3.3.3");const Re=(n,e,t)=>{const r=t?.renderBefore??e;let s=r._$litPart$;if(s===void 0){const o=t?.renderBefore??null;r._$litPart$=s=new M(e.insertBefore(L(),o),o,void 0,t??{})}return s._$AI(n),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Z=globalThis;class k extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Re(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}}k._$litElement$=!0,k.finalized=!0,Z.litElementHydrateSupport?.({LitElement:k});const De=Z.litElementPolyfillSupport;De?.({LitElement:k});(Z.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const je={attribute:!0,type:String,converter:R,reflect:!1,hasChanged:G},ze=(n=je,e,t)=>{const{kind:r,metadata:s}=t;let o=globalThis.litPropertyMetadata.get(s);if(o===void 0&&globalThis.litPropertyMetadata.set(s,o=new Map),r==="setter"&&((n=Object.create(n)).wrapped=!0),o.set(t.name,n),r==="accessor"){const{name:a}=t;return{set(c){const i=e.get.call(this);e.set.call(this,c),this.requestUpdate(a,i,n,!0,c)},init(c){return c!==void 0&&this.C(a,void 0,n,c),c}}}if(r==="setter"){const{name:a}=t;return function(c){const i=this[a];e.call(this,c),this.requestUpdate(a,i,n,!0,c)}}throw Error("Unsupported decorator location: "+r)};function u(n){return(e,t)=>typeof t=="object"?ze(n,e,t):((r,s,o)=>{const a=s.hasOwnProperty(o);return s.constructor.createProperty(o,r),a?Object.getOwnPropertyDescriptor(s,o):void 0})(n,e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function et(n){return u({...n,state:!0,attribute:!1})}function ge(n){return e=>{customElements.get(n)||customElements.define(n,e)}}var Ie=Object.defineProperty,Be=Object.getOwnPropertyDescriptor,y=(n,e,t,r)=>{for(var s=r>1?void 0:r?Be(e,t):e,o=n.length-1,a;o>=0;o--)(a=n[o])&&(s=(r?a(e,t,s):a(s))||s);return r&&s&&Ie(e,t,s),s};let m=class extends k{constructor(){super(...arguments),this.open=!1,this.heading="",this.message="",this.lines=[],this.okLabel="OK",this.cancelLabel="Cancel"}render(){return E`<div class="dialog" role="alertdialog" aria-modal="true">
      <h3>${this.heading}</h3>
      <p>${this.message}</p>
      ${this.lines.length?E`<ul>${this.lines.map(n=>E`<li>${n}</li>`)}</ul>`:p}
      <div class="actions">
        <button @click=${()=>this.dispatchEvent(new CustomEvent("cancel"))}>${this.cancelLabel}</button>
        <button class="ok" @click=${()=>this.dispatchEvent(new CustomEvent("confirm"))}>${this.okLabel}</button>
      </div>
    </div>`}};m.styles=z`
    :host {
      display: none;
    }
    :host([open]) {
      display: flex;
      position: fixed;
      inset: 0;
      z-index: 20;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.55);
      padding: 16px;
    }
    .dialog {
      max-width: 420px;
      width: 100%;
      background: var(--gp-surface, #0b131d);
      color: var(--gp-fg, #dff2f6);
      border: 1px solid var(--gp-warn, #ffb020);
      border-radius: 12px;
      padding: 20px;
      font-family: var(--gp-sans, system-ui);
    }
    h3 {
      margin: 0 0 8px;
      color: var(--gp-warn, #ffb020);
    }
    p {
      margin: 0 0 18px;
      line-height: 1.5;
    }
    ul {
      margin: -6px 0 18px;
      padding-left: 20px;
      line-height: 1.5;
      max-height: 40vh;
      overflow: auto;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    button {
      font: inherit;
      color: inherit;
      border-radius: 8px;
      padding: 7px 16px;
      border: 1px solid var(--gp-line, #1b2b3d);
      background: var(--gp-surface-2, #101b28);
      cursor: pointer;
    }
    button.ok {
      background: var(--gp-crit, #ff4d5e);
      border-color: var(--gp-crit, #ff4d5e);
      color: #fff;
    }
  `;y([u({type:Boolean,reflect:!0})],m.prototype,"open",2);y([u()],m.prototype,"heading",2);y([u()],m.prototype,"message",2);y([u({attribute:!1})],m.prototype,"lines",2);y([u()],m.prototype,"okLabel",2);y([u()],m.prototype,"cancelLabel",2);m=y([ge("gp-confirm")],m);function We(n){return n==null?"–":`${n.toFixed(n>=10?1:2)} W`}function tt(n){return n?n>=1e3?`${(n/1e3).toFixed(1)} Mbit/s`:`${n} kbit/s`:"–"}function rt(n){return n?`${n} Mbit/s`:"–"}var qe=Object.defineProperty,Fe=Object.getOwnPropertyDescriptor,U=(n,e,t,r)=>{for(var s=r>1?void 0:r?Fe(e,t):e,o=n.length-1,a;o>=0;o--)(a=n[o])&&(s=(r?a(e,t,s):a(s))||s);return r&&s&&qe(e,t,s),s};let w=class extends k{constructor(){super(...arguments),this.ports=[],this.selected=null,this.compact=!1,this.readonly=!1}_ordered(){const n=this.ports.filter(t=>t.is_poe).sort((t,r)=>Number(t.label)-Number(r.label)),e=this.ports.filter(t=>!t.is_poe).sort((t,r)=>t.label.localeCompare(r.label));return[...n,...e]}render(){const n=this._ordered(),e=n.findIndex(t=>!t.is_poe);return E`<div class="rack">
      ${n.map((t,r)=>E`${r===e&&r>0?E`<span class="gap"></span>`:""}
          <button
            class="port ${t.connected?"linked":""} ${t.is_poe&&t.power_w?"poe-on":""} ${t.is_poe&&t.poe_enabled===!1?"poe-off":""} ${this.selected===t.index?"selected":""}"
            title="${t.label}"
            @click=${()=>!this.readonly&&this.dispatchEvent(new CustomEvent("port-select",{detail:t.index}))}
          >
            <span class="led"></span>
            <span class="num">${t.label}</span>
            <span class="sub">${t.is_poe?t.power_w?We(t.power_w):"":t.connected?`${t.speed_mbps}M`:""}</span>
          </button>`)}
    </div>`}};w.styles=z`
    :host {
      display: block;
    }
    .rack {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: stretch;
    }
    .gap {
      width: 10px;
    }
    button.port {
      font: inherit;
      color: var(--gp-fg, #dff2f6);
      background: var(--gp-inset, #0d1723);
      border: 1px solid var(--gp-line, #1b2b3d);
      border-radius: 8px;
      min-width: 56px;
      padding: 8px 4px 7px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      position: relative;
    }
    :host([compact]) button.port {
      min-width: 0;
      width: 21px;
      height: 21px;
      padding: 0;
      border-radius: 5px;
    }
    button.port:hover {
      border-color: var(--gp-accent, #2ae6dc);
    }
    :host([readonly]) button.port {
      cursor: default;
    }
    :host([readonly]) button.port:hover:not(.selected) {
      border-color: var(--gp-line, #1b2b3d);
    }
    button.port.selected {
      border-color: var(--gp-accent, #2ae6dc);
      box-shadow: 0 0 0 1px var(--gp-accent, #2ae6dc);
    }
    .led {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--gp-track, #132434);
    }
    .linked .led {
      background: var(--gp-ok, #35d67a);
      box-shadow: 0 0 6px var(--gp-ok, #35d67a);
    }
    .poe-on .led {
      background: var(--gp-accent, #2ae6dc);
      box-shadow: 0 0 6px var(--gp-accent, #2ae6dc);
    }
    .poe-off {
      border-style: dashed !important;
      border-color: var(--gp-crit, #ff4d5e) !important;
    }
    .num {
      font-family: var(--gp-mono, monospace);
      font-weight: 600;
      font-size: 13px;
    }
    .sub {
      font-family: var(--gp-mono, monospace);
      font-size: 10px;
      color: var(--gp-dim, #5d7d92);
      min-height: 13px;
    }
    :host([compact]) .num,
    :host([compact]) .sub {
      display: none;
    }
    :host([compact]) .led {
      margin: auto;
    }
  `;U([u({attribute:!1})],w.prototype,"ports",2);U([u({type:Number})],w.prototype,"selected",2);U([u({type:Boolean})],w.prototype,"compact",2);U([u({type:Boolean,reflect:!0})],w.prototype,"readonly",2);w=U([ge("gp-port-grid")],w);const Ge="modulepreload",Qe=function(n){return"/"+n},ce={},Ke=function(e,t,r){let s=Promise.resolve();if(t&&t.length>0){let a=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(l=>({status:"fulfilled",value:l}),l=>({status:"rejected",reason:l}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),i=c?.nonce||c?.getAttribute("nonce");s=a(t.map(d=>{if(d=Qe(d),d in ce)return;ce[d]=!0;const f=d.endsWith(".css"),l=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${l}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":Ge,f||(h.as="script"),h.crossOrigin="",h.href=d,i&&h.setAttribute("nonce",i),document.head.appendChild(h),f)return new Promise((g,A)=>{h.addEventListener("load",g),h.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return s.then(a=>{for(const c of a||[])c.status==="rejected"&&o(c.reason);return e().catch(o)})},j={"app.title":"PoE Switch","nav.overview":"Overview","nav.device":"Switch","nav.settings":"Settings","state.online":"Online","state.offline":"Not reachable","state.on":"On","state.off":"Off","overview.empty":"No switch is set up yet. Add one under Settings → Devices & services.","overview.total_power":"Total PoE power","overview.switches":"Switches","overview.ports_linked":"{n} of {m} ports linked","stat.voltage":"Supply voltage","stat.power":"PoE power","stat.temperature":"Temperature","stat.firmware":"Firmware","stat.cloud":"Cloud","stat.cloud_on":"Connected","stat.cloud_off":"Not connected","port.title":"Port {port}","port.hint":"Select a port to see details.","port.link":"Link","port.no_link":"No link","port.power":"PoE power","port.tx":"Transmit","port.rx":"Receive","port.poe":"PoE","port.extend":"Extend (10 Mbit/s, for long cables)","port.mode":"Mode","port.priority":"Priority (0–6)","port.limit_up":"Upload limit (Mbit/s, 0 = none)","port.limit_down":"Download limit (Mbit/s, 0 = none)","port.flow":"Flow control","port.restart":"Restart port","port.uplink_note":"Uplink ports are read-only: a change could cut the connection to the switch.","port.apply":"Apply","mode.down":"Down","mode.10m_half":"10M half duplex","mode.10m_full":"10M full duplex","mode.100m_half":"100M half duplex","mode.100m_full":"100M full duplex","mode.1000m_full":"1000M full duplex","admin.required":"Changing settings needs administrator rights.","settings.appearance":"Appearance","settings.palette":"Colour scheme","settings.mode":"Light or dark","settings.mode.auto":"Follow Home Assistant","settings.mode.dark":"Dark","settings.mode.light":"Light","settings.language":"Language","settings.language.auto":"Follow Home Assistant","settings.features":"Switch features","feature.lldp":"LLDP","feature.storm":"Storm control","feature.watchdog":"PoE watchdog","feature.ai_auto_extend":"PoE auto extend","feature.power_warn":"Total power warning (W)","settings.maintenance":"Maintenance","settings.reboot":"Reboot switch","confirm.title":"Please confirm","confirm.ok":"Yes, do it","confirm.cancel":"Cancel","confirm.reboot":"The switch restarts and every connected PoE device loses power for about a minute. Continue?","confirm.restart_port":"The device on port {port} loses power for a few seconds. Continue?","confirm.poe_off":"Switching PoE off on port {port} cuts the power of the connected device. Continue?","error.write":"The change was not applied: {message}","error.load":"Could not load the data: {message}","card.device":"Switch","card.title":"Title (optional)","card.ports":"Ports shown","card.interactive":"Allow switching PoE (administrators only)","card.scheme":"Colour scheme","card.no_device":"No switch found. Set one up first.","card.pick":"Choose a switch in the card editor.","card.description":"Ports, power and PoE control of a Goalake / Amitres PoE switch","nav.vlan":"VLAN","vlan.warning_title":"Warning: a wrong VLAN setting cuts connections","vlan.warning_lockout":"If Home Assistant or your computer can no longer reach the switch afterwards, only a reset at the device helps.","vlan.warning_management":"The switch is only manageable through VLAN 1. LAN1 and LAN2 can therefore reach other VLANs only as trunk (tagged) ports. Keep in mind: if you reach the switch through a numbered port, do not put that port into another VLAN.","vlan.warning_isolation":'Port isolation on the device must be off (mode switch on "Web").',"vlan.warning_mode":"Changing the VLAN mode deletes the previous VLAN configuration.","vlan.unsupported":"This switch reports no VLAN configuration.","vlan.mode.8021q":"802.1Q VLAN","vlan.mode.mtu":"MTU VLAN","vlan.mode.port":"port-based VLAN","vlan.mode.unknown":"an unknown VLAN mode","vlan.foreign_title":"The switch uses {mode}","vlan.foreign_text":"This dashboard edits 802.1Q VLANs only. Switching to 802.1Q deletes the present VLAN configuration.","vlan.foreign_replace":"Set up 802.1Q instead","vlan.enable":"802.1Q VLAN","vlan.table":"VLANs and ports","vlan.port_type":"Port type","vlan.name":"Name","vlan.new_id":"New VLAN ID","vlan.add":"Add VLAN","vlan.remove":"Remove","vlan.uplink_locked":"Set this uplink to Trunk first: it must not become an untagged member of another VLAN.","vlan.hint_types":"Access = untagged, exactly one VLAN. Trunk = carries all VLANs listed here: VLAN 1 untagged, the others tagged. A VLAN missing here does not get through. The type applies to the port as a whole.","vlan.trunk_carries":"A trunk port carries every VLAN in this table. The switch stores no selection for it.","vlan.hint_vlan1":"VLAN 1 is built in and shows the trunk ports and all ports that belong to no other VLAN. Names are stored in Home Assistant, not on the switch.","vlan.discard":"Discard changes","vlan.apply":"Review and apply","vlan.writing":"Writing…","vlan.confirm_title":"Write the VLAN configuration?","vlan.confirm_text":"A wrong setting can make the switch and the devices behind it unreachable. These changes are written:","vlan.sum.replace":"The present configuration ({mode}) is deleted.","vlan.sum.on":"802.1Q VLAN is switched on.","vlan.sum.off":"802.1Q VLAN is switched off.","vlan.sum.added":"New VLAN {id}, access ports: {ports}","vlan.sum.changed":"VLAN {id}, access ports: {before} → {after}","vlan.sum.removed":"VLAN {id} is removed.","vlan.sum.trunks":"Trunk ports: {before} → {after}","vlan.done":"The switch has the new VLAN configuration.","vlan.done_names":"Names saved.","vlan.error.stale":"The configuration on the switch has changed in the meantime. Discard your changes and start again.","vlan.error.invalid_id":"The VLAN ID must be a number from 2 to 4094.","vlan.error.duplicate_id":"This VLAN ID exists already.","vlan.error.too_many_vlans":"The switch takes at most 16 VLANs.","vlan.error.no_trunk":"At least one port must be a trunk port.","vlan.error.uplink_access":"LAN1 and LAN2 must not be access ports of a VLAN other than 1.","vlan.error.multi_access":"An access port can only belong to one VLAN.","vlan.error.unsupported":"This switch reports no VLAN configuration.","vlan.error.unconfirmed":"The change was sent but could not be confirmed. Check whether the switch is still reachable; if not, reset it at the device.","vlan.error.mismatch":"The switch reports a different configuration than the one written. Check it before you change anything else."},me={de:()=>Ke(()=>import("./goalake-poe-switch-lang-de.js"),[]).then(n=>n.de)},nt=["en",...Object.keys(me)].sort(),V={en:j},Ze=n=>(n||"en").split("-")[0].toLowerCase();async function st(n){const e=Ze(n);if(V[e])return V[e];const t=me[e];if(!t)return j;try{return V[e]=await t(),V[e]}catch{return j}}function ot(n,e,t){let r=n[e]??j[e]??e;if(t)for(const[s,o]of Object.entries(t))r=r.replace(`{${s}}`,String(o));return r}const le=[{id:"reactor",name:"Reactor",dark:{bg:"#05090f",surface:"#0b131d","surface-2":"#101b28",inset:"#0d1723",line:"#1b2b3d","line-soft":"#152435",fg:"#dff2f6","fg-2":"#9fb8c6",dim:"#5d7d92",accent:"#2ae6dc","accent-deep":"#1b8fd6","accent-wash":"#0e2b30",magenta:"#ff3ea5","magenta-wash":"#2a0d1e",ok:"#35d67a",warn:"#ffb020",crit:"#ff4d5e",track:"#132434","on-accent":"#04141a"},light:{bg:"#eef2f6",surface:"#ffffff","surface-2":"#f6f9fb",inset:"#e8eef3",line:"#cbd8e2","line-soft":"#dfe7ee",fg:"#0c1a24","fg-2":"#3a5162",dim:"#5b7484",accent:"#0c847e","accent-deep":"#0f5f8c","accent-wash":"#d9f0ee",magenta:"#b4176e","magenta-wash":"#fbe4f0",ok:"#0f7a44",warn:"#8a5804",crit:"#b52436",track:"#dae3ea","on-accent":"#ffffff"}},{id:"cockpit",name:"Cockpit",dark:{bg:"#0a0704",surface:"#14100a","surface-2":"#1c1710",inset:"#17120b",line:"#35291a","line-soft":"#281f14",fg:"#f5e8d2","fg-2":"#c4ac8a",dim:"#8a7355",accent:"#ffb020","accent-deep":"#d2690c","accent-wash":"#33220a",magenta:"#ff5f3a","magenta-wash":"#331309",ok:"#9ecb3a",warn:"#ffd54a",crit:"#ff4a3d",track:"#241c11","on-accent":"#1a1000"},light:{bg:"#f5f0e6",surface:"#fffdf8","surface-2":"#faf5ea",inset:"#efe7d6",line:"#d9cdb4","line-soft":"#e8dfcc",fg:"#201705","fg-2":"#5b4a2d",dim:"#7d6a48",accent:"#a35c00","accent-deep":"#7c3d05","accent-wash":"#f6e6c8",magenta:"#b53a17","magenta-wash":"#fadfd6",ok:"#4d6b12",warn:"#8a5804",crit:"#b02a20",track:"#e3d8c2","on-accent":"#fffdf8"}},{id:"verdant",name:"Verdant",dark:{bg:"#040b07",surface:"#0a150f","surface-2":"#0f1d16",inset:"#0c1811",line:"#1c3226","line-soft":"#152920",fg:"#ddf5e5","fg-2":"#9cc0ab",dim:"#5d8570",accent:"#7ee787","accent-deep":"#26a269","accent-wash":"#0f2b1c",magenta:"#3ddbd9","magenta-wash":"#0a2a2c",ok:"#7ee787",warn:"#ffc94a",crit:"#ff5f6d",track:"#12281c","on-accent":"#04140a"},light:{bg:"#eef4ef",surface:"#ffffff","surface-2":"#f5faf6",inset:"#e6efe8",line:"#c7d9cc","line-soft":"#dbe8de",fg:"#0a1a10","fg-2":"#385643",dim:"#5a7864",accent:"#1a7f4b","accent-deep":"#115e37","accent-wash":"#d7f0e0",magenta:"#0d7d7b","magenta-wash":"#d4f0ef",ok:"#1a7f4b",warn:"#8a5804",crit:"#b52436",track:"#d9e5db","on-accent":"#ffffff"}},{id:"plasma",name:"Plasma",dark:{bg:"#07050f",surface:"#110d1e","surface-2":"#191330",inset:"#140f26",line:"#2c2350","line-soft":"#211a3e",fg:"#eae4ff","fg-2":"#b3a8d8",dim:"#7568a8",accent:"#a06bff","accent-deep":"#5b3ed6","accent-wash":"#22164a",magenta:"#ff5bc8","magenta-wash":"#2e0f2a",ok:"#4ddba0",warn:"#ffc046",crit:"#ff5470",track:"#1c1638","on-accent":"#0b0618"},light:{bg:"#f1eef8",surface:"#ffffff","surface-2":"#f8f5fd",inset:"#ebe6f6",line:"#d2c8e8","line-soft":"#e2dbf1",fg:"#150c28","fg-2":"#47395f",dim:"#6b5c88",accent:"#6b2fd0","accent-deep":"#4a1aa8","accent-wash":"#e7dbfb",magenta:"#b81f86","magenta-wash":"#fbdcf0",ok:"#0f7a52",warn:"#8a5804",crit:"#b52440",track:"#e0d8f0","on-accent":"#ffffff"}},{id:"ember",name:"Ember",dark:{bg:"#0a0605",surface:"#150e0b","surface-2":"#1e1511",inset:"#191110",line:"#38231b","line-soft":"#2a1a15",fg:"#f7e6dd","fg-2":"#c7a696",dim:"#8d6a5c",accent:"#ff6b3d","accent-deep":"#c22f1e","accent-wash":"#331408",magenta:"#ffc247","magenta-wash":"#2e2209",ok:"#58c98a",warn:"#ffc247",crit:"#ff3b30",track:"#251712","on-accent":"#190802"},light:{bg:"#f6f0ec",surface:"#ffffff","surface-2":"#fbf5f1",inset:"#efe4dd",line:"#ddc9bd","line-soft":"#ebdcd3",fg:"#22110a","fg-2":"#5e4235",dim:"#7f6153",accent:"#c1401b","accent-deep":"#922b12","accent-wash":"#fadfd3",magenta:"#8a6206","magenta-wash":"#f7e9c9",ok:"#0f7a44",warn:"#8a5804",crit:"#b52436",track:"#e6d6cb","on-accent":"#ffffff"}},{id:"glacier",name:"Glacier",dark:{bg:"#060a10",surface:"#0d141d","surface-2":"#131d29",inset:"#101825",line:"#223549","line-soft":"#1a2b3c",fg:"#e4eef8","fg-2":"#a6bccf",dim:"#67839c",accent:"#63b3ff","accent-deep":"#2f6fd0","accent-wash":"#112a45",magenta:"#9fd8e8","magenta-wash":"#10262e",ok:"#4fd1a5",warn:"#ffcb5c",crit:"#ff6b7d",track:"#16232f","on-accent":"#04101d"},light:{bg:"#eef2f7",surface:"#ffffff","surface-2":"#f6f9fc",inset:"#e7edf4",line:"#c8d5e3","line-soft":"#dde5ee",fg:"#0b1622","fg-2":"#3c5064",dim:"#5f7488",accent:"#1462b8","accent-deep":"#0c4383","accent-wash":"#d9e9fb",magenta:"#2a7f96","magenta-wash":"#d6eef4",ok:"#0f7a52",warn:"#8a5804",crit:"#b52440",track:"#dbe4ee","on-accent":"#ffffff"}},{id:"ha",name:"Home Assistant",dark:{bg:"var(--primary-background-color, #05090f)",surface:"var(--card-background-color, #0b131d)","surface-2":"var(--secondary-background-color, #101b28)",inset:"var(--secondary-background-color, #0d1723)",line:"var(--divider-color, #1b2b3d)","line-soft":"var(--divider-color, #152435)",fg:"var(--primary-text-color, #dff2f6)","fg-2":"var(--secondary-text-color, #9fb8c6)",dim:"var(--secondary-text-color, #5d7d92)",accent:"var(--primary-color, #2ae6dc)","accent-deep":"var(--dark-primary-color, #1b8fd6)","accent-wash":"var(--secondary-background-color, #0e2b30)",magenta:"var(--accent-color, #ff3ea5)","magenta-wash":"var(--secondary-background-color, #2a0d1e)",ok:"var(--success-color, #35d67a)",warn:"var(--warning-color, #ffb020)",crit:"var(--error-color, #ff4d5e)",track:"var(--divider-color, #132434)","on-accent":"var(--text-primary-color, #04141a)"}}],Je="reactor";function be(n){return le.find(e=>e.id===n)??le[0]}function at(n){return!be(n).light}function it(n,e,t){const r=be(e),s=t&&r.light||r.dark,o=r.id===Je;for(const[a,c]of Object.entries(s)){const i=`--gp-${a}`;o?n.style.removeProperty(i):n.style.setProperty(i,c)}}const ct=z`
  :host {
    --gp-bg: #05090f;
    --gp-surface: #0b131d;
    --gp-surface-2: #101b28;
    --gp-inset: #0d1723;
    --gp-line: #1b2b3d;
    --gp-line-soft: #152435;
    --gp-fg: #dff2f6;
    --gp-fg-2: #9fb8c6;
    --gp-dim: #5d7d92;
    --gp-accent: #2ae6dc;
    --gp-accent-deep: #1b8fd6;
    --gp-accent-wash: #0e2b30;
    --gp-magenta: #ff3ea5;
    --gp-magenta-wash: #2a0d1e;
    --gp-ok: #35d67a;
    --gp-warn: #ffb020;
    --gp-crit: #ff4d5e;
    --gp-track: #132434;
    --gp-on-accent: #04141a;
  }
  :host([light]) {
    --gp-bg: #eef2f6;
    --gp-surface: #ffffff;
    --gp-surface-2: #f6f9fb;
    --gp-inset: #e8eef3;
    --gp-line: #cbd8e2;
    --gp-line-soft: #dfe7ee;
    --gp-fg: #0c1a24;
    --gp-fg-2: #3a5162;
    --gp-dim: #5b7484;
    --gp-accent: #0c847e;
    --gp-accent-deep: #0f5f8c;
    --gp-accent-wash: #d9f0ee;
    --gp-magenta: #b4176e;
    --gp-magenta-wash: #fbe4f0;
    --gp-ok: #0f7a44;
    --gp-warn: #8a5804;
    --gp-crit: #b52436;
    --gp-track: #dae3ea;
    --gp-on-accent: #ffffff;
  }
`,lt=z`
  :host {
    --gp-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
    --gp-sans: var(--paper-font-body1_-_font-family, "Roboto", system-ui, -apple-system, sans-serif);
    display: block;
    color: var(--gp-fg);
    font-family: var(--gp-sans);
    font-size: 15px;
    line-height: 1.5;
  }
  * {
    box-sizing: border-box;
  }
  .card {
    background: var(--gp-surface);
    border: 1px solid var(--gp-line);
    border-radius: 10px;
    padding: 16px 18px;
  }
  .label {
    font-family: var(--gp-mono);
    font-size: 10px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gp-dim);
  }
  .value {
    font-family: var(--gp-mono);
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
  .grid {
    display: grid;
    gap: 12px;
  }
  .grid > * {
    min-width: 0;
  }
  h2 {
    margin: 0 0 12px;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }
  button {
    font: inherit;
    color: inherit;
  }
  .btn {
    background: var(--gp-surface-2);
    border: 1px solid var(--gp-line);
    border-radius: 8px;
    padding: 7px 14px;
    cursor: pointer;
  }
  .btn:hover:not(:disabled) {
    border-color: var(--gp-accent);
  }
  .btn.primary {
    background: var(--gp-accent);
    border-color: var(--gp-accent);
    color: var(--gp-on-accent);
  }
  .btn.danger {
    border-color: var(--gp-crit);
    color: var(--gp-crit);
  }
  .btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  select,
  input[type="number"] {
    font: inherit;
    color: var(--gp-fg);
    background: var(--gp-inset);
    border: 1px solid var(--gp-line);
    border-radius: 8px;
    padding: 6px 10px;
    min-width: 0;
  }
  select:disabled,
  input:disabled {
    opacity: 0.5;
  }
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 9px 0;
    border-top: 1px solid var(--gp-line-soft);
  }
  .row:first-of-type {
    border-top: none;
  }
  .pill {
    font-family: var(--gp-mono);
    font-size: 10.5px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 999px;
    border: 1px solid var(--gp-line);
    color: var(--gp-dim);
  }
  .pill.ok {
    color: var(--gp-ok);
    border-color: var(--gp-ok);
  }
  .pill.bad {
    color: var(--gp-crit);
    border-color: var(--gp-crit);
  }
  .note {
    color: var(--gp-dim);
    font-size: 13px;
  }
`;export{p as A,Je as D,le as S,k as a,lt as b,ot as c,it as d,E as e,at as f,ge as g,tt as h,z as i,nt as j,be as k,st as l,u as n,et as r,rt as s,ct as t,We as w};
