import{i as x,n as h,a as L,e as n,g as k,b as O,r as c,A as d,w as N,s as z,h as M,S as R,j as W,k as H,t as K,D as X,c as J,f as Q,d as Y,l as Z}from"./goalake-poe-switch-shared.js";var tt=Object.defineProperty,et=Object.getOwnPropertyDescriptor,T=(e,t,s,r)=>{for(var a=r>1?void 0:r?et(t,s):t,i=e.length-1,o;i>=0;i--)(o=e[i])&&(a=(r?o(t,s,a):o(a))||a);return r&&a&&tt(t,s,a),a};let P=class extends L{constructor(){super(...arguments),this.checked=!1,this.disabled=!1}render(){return n`<button
      role="switch"
      aria-checked=${this.checked?"true":"false"}
      ?disabled=${this.disabled}
      @click=${()=>this.dispatchEvent(new CustomEvent("toggle",{detail:!this.checked}))}
    >
      <span></span>
    </button>`}};P.styles=x`
    button {
      width: 42px;
      height: 24px;
      border-radius: 999px;
      border: 1px solid var(--gp-line, #1b2b3d);
      background: var(--gp-track, #132434);
      position: relative;
      cursor: pointer;
      padding: 0;
      transition: background 0.15s;
    }
    button[aria-checked="true"] {
      background: var(--gp-accent, #2ae6dc);
      border-color: var(--gp-accent, #2ae6dc);
    }
    button:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    span {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--gp-fg, #dff2f6);
      transition: transform 0.15s;
    }
    button[aria-checked="true"] span {
      transform: translateX(18px);
      background: var(--gp-on-accent, #04141a);
    }
  `;T([h({type:Boolean})],P.prototype,"checked",2);T([h({type:Boolean})],P.prototype,"disabled",2);P=T([k("gp-toggle")],P);var st=Object.defineProperty,V=(e,t,s,r)=>{for(var a=void 0,i=e.length-1,o;i>=0;i--)(o=e[i])&&(a=o(t,s,a)||a);return a&&st(t,s,a),a};class I extends L{constructor(){super(...arguments),this.t=t=>t,this.admin=!1}fire(t,s){this.dispatchEvent(new CustomEvent(t,{detail:s,bubbles:!0,composed:!0}))}write(t,s){this.fire("write",{entry_id:t,request:s})}}V([h({attribute:!1})],I.prototype,"t");V([h({type:Boolean})],I.prototype,"admin");var it=Object.defineProperty,at=Object.getOwnPropertyDescriptor,g=(e,t,s,r)=>{for(var a=r>1?void 0:r?at(t,s):t,i=e.length-1,o;i>=0;i--)(o=e[i])&&(a=(r?o(t,s,a):o(a))||a);return r&&a&&it(t,s,a),a};const rt=["down","10m_half","10m_full","100m_half","100m_full","1000m_full"];let v=class extends I{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._port=null,this._pending=null,this._limitUp="",this._limitDown="",this._name="",this._nameError="",this._limitPort=null,this._namePort=null}get _device(){return this.devices.find(e=>e.entry_id===this.selectedId)??this.devices[0]}render(){const e=this._device;if(!e)return n`<div class="card note">${this.t("overview.empty")}</div>`;const t=this._port===null?void 0:e.ports.find(s=>s.index===this._port);return n`
      ${this.devices.length>1?n`<div class="tabs">
            ${this.devices.map(s=>n`<button class="tab ${s.entry_id===e.entry_id?"active":""}" @click=${()=>this._choose(s.entry_id)}>${s.title}</button>`)}
          </div>`:d}
      <div class="grid stats">
        ${this._stat("stat.power",N(e.total_power_w))}
        ${this._stat("stat.voltage",e.voltage_v===null?"–":`${e.voltage_v} V`)}
        ${this._stat("stat.temperature",e.temperature_c===null?"–":`${e.temperature_c.toFixed(1)} °C`)}
        ${this._stat("stat.firmware",e.firmware)}
        ${this._stat("stat.cloud",e.cloud_status===null?"–":this.t(e.cloud_status?"stat.cloud_on":"stat.cloud_off"))}
      </div>
      <div class="card">
        <gp-port-grid show-names .ports=${e.ports} .selected=${this._port} @port-select=${s=>this._port=s.detail}></gp-port-grid>
      </div>
      <div class="card detail">${t?this._portDetail(e,t):n`<span class="note">${this.t("port.hint")}</span>`}</div>
      <gp-confirm
        ?open=${this._pending!==null}
        .heading=${this.t("confirm.title")}
        .message=${this._pending?.message??""}
        .okLabel=${this.t("confirm.ok")}
        .cancelLabel=${this.t("confirm.cancel")}
        @cancel=${()=>this._pending=null}
        @confirm=${()=>{const s=this._pending?.run;this._pending=null,s?.()}}
      ></gp-confirm>
    `}_stat(e,t){return n`<div class="card stat"><div class="label">${this.t(e)}</div><div class="value">${t}</div></div>`}_choose(e){this._port=null,this.fire("select-device",e)}_portDetail(e,t){const s=i=>this.write(e.entry_id,{...i,index:t.index}),r=this.admin&&t.is_poe;this._limitPort!==t.index&&(this._limitPort=t.index,this._limitUp=String(t.limit_up_mbps??0),this._limitDown=String(t.limit_down_mbps??0));const a=`${e.entry_id}:${t.index}:${t.name??""}`;return this._namePort!==a&&(this._namePort=a,this._name=t.name??"",this._nameError=""),n`
      <h2>${this.t("port.title",{port:t.label})}${t.name?n` – ${t.name}`:d}</h2>
      ${this.admin?n`<div class="row">
              <span>${this.t("port.name")}</span>
              <span class="limit">
                <input type="text" maxlength="40" .value=${this._name} @input=${i=>this._name=i.target.value} />
                <button class="btn" @click=${()=>void this._saveName(e,t)}>${this.t("port.save_name")}</button>
              </span>
            </div>
            ${this._nameError?n`<p class="note" role="alert">${this._nameError}</p>`:n`<p class="note">${this.t("port.name_hint")}</p>`}`:d}
      <div class="metrics">
        <div><div class="label">${this.t("port.link")}</div><div class="value">${t.connected?z(t.speed_mbps):this.t("port.no_link")}</div></div>
        ${t.is_poe?n`<div><div class="label">${this.t("port.power")}</div><div class="value">${N(t.power_w)}</div></div>`:d}
        <div><div class="label">${this.t("port.tx")}</div><div class="value">${M(t.tx_kbps)}</div></div>
        <div><div class="label">${this.t("port.rx")}</div><div class="value">${M(t.rx_kbps)}</div></div>
      </div>
      ${t.is_poe?d:n`<p class="note">${this.t("port.uplink_note")}</p>`}
      ${t.is_poe&&!this.admin?n`<p class="note">${this.t("admin.required")}</p>`:d}
      ${t.is_poe?n`
            <div class="row">
              <span>${this.t("port.poe")}</span>
              <gp-toggle
                .checked=${t.poe_enabled===!0}
                ?disabled=${!r}
                @toggle=${i=>i.detail?s({action:"poe",value:!0}):this._ask(this.t("confirm.poe_off",{port:t.label}),()=>s({action:"poe",value:!1}))}
              ></gp-toggle>
            </div>
            <div class="row">
              <span>${this.t("port.extend")}</span>
              <gp-toggle
                .checked=${t.phy_mode==="10m_half"||t.phy_mode==="10m_full"}
                ?disabled=${!r}
                @toggle=${i=>s({action:"extend",value:i.detail})}
              ></gp-toggle>
            </div>
            <div class="row">
              <span>${this.t("port.mode")}</span>
              <select ?disabled=${!r} .value=${t.phy_mode??""} @change=${i=>s({action:"mode",value:i.target.value})}>
                ${rt.map(i=>n`<option value=${i} ?selected=${t.phy_mode===i}>${this.t(`mode.${i}`)}</option>`)}
              </select>
            </div>
            <div class="row">
              <span>${this.t("port.priority")}</span>
              <select ?disabled=${!r} @change=${i=>s({action:"priority",value:Number(i.target.value)})}>
                ${[0,1,2,3,4,5,6].map(i=>n`<option value=${i} ?selected=${t.priority===i}>${i}</option>`)}
              </select>
            </div>
            <div class="row">
              <span>${this.t("port.limit_up")}</span>
              <span class="limit">
                <input type="number" min="0" max="1000" .value=${this._limitUp} ?disabled=${!r} @input=${i=>this._limitUp=i.target.value} />
                <button class="btn" ?disabled=${!r} @click=${()=>s({action:"limit_up",value:Number(this._limitUp)})}>${this.t("port.apply")}</button>
              </span>
            </div>
            <div class="row">
              <span>${this.t("port.limit_down")}</span>
              <span class="limit">
                <input type="number" min="0" max="1000" .value=${this._limitDown} ?disabled=${!r} @input=${i=>this._limitDown=i.target.value} />
                <button class="btn" ?disabled=${!r} @click=${()=>s({action:"limit_down",value:Number(this._limitDown)})}>${this.t("port.apply")}</button>
              </span>
            </div>
            <div class="row">
              <span>${this.t("port.flow")}</span>
              <gp-toggle .checked=${t.flow_control===!0} ?disabled=${!r} @toggle=${i=>s({action:"flow",value:i.detail})}></gp-toggle>
            </div>
            <div class="row">
              <span></span>
              <button class="btn danger" ?disabled=${!r} @click=${()=>this._ask(this.t("confirm.restart_port",{port:t.label}),()=>s({action:"restart_port"}))}>${this.t("port.restart")}</button>
            </div>
          `:d}
    `}async _saveName(e,t){const s={};for(const a of e.ports)a.name&&(s[String(a.index)]=a.name);const r=this._name.trim();r?s[String(t.index)]=r:delete s[String(t.index)];try{this._nameError="",await this.hass.callWS({type:"goalake_poe_switch/port/names",entry_id:e.entry_id,names:s})}catch(a){const{message:i}=a??{};this._nameError=this.t("error.write",{message:i??String(a)})}}_ask(e,t){this._pending={message:e,run:t}}};v.styles=[O,x`
      .tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
        flex-wrap: wrap;
      }
      .tab {
        padding: 5px 12px;
        border-radius: 999px;
        border: 1px solid var(--gp-line);
        background: var(--gp-surface);
        cursor: pointer;
      }
      .tab.active {
        border-color: var(--gp-accent);
        color: var(--gp-accent);
      }
      .stats {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        margin-bottom: 12px;
      }
      .stat .value {
        font-size: 20px;
      }
      .detail {
        margin-top: 12px;
      }
      .metrics {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 10px;
        margin-bottom: 8px;
      }
      .limit {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .limit input {
        width: 90px;
      }
      .limit input[type="text"] {
        width: 220px;
        max-width: 100%;
      }
    `];g([h({attribute:!1})],v.prototype,"hass",2);g([h({attribute:!1})],v.prototype,"devices",2);g([h()],v.prototype,"selectedId",2);g([c()],v.prototype,"_port",2);g([c()],v.prototype,"_pending",2);g([c()],v.prototype,"_limitUp",2);g([c()],v.prototype,"_limitDown",2);g([c()],v.prototype,"_name",2);g([c()],v.prototype,"_nameError",2);v=g([k("gp-device")],v);var nt=Object.defineProperty,ot=Object.getOwnPropertyDescriptor,q=(e,t,s,r)=>{for(var a=r>1?void 0:r?ot(t,s):t,i=e.length-1,o;i>=0;i--)(o=e[i])&&(a=(r?o(t,s,a):o(a))||a);return r&&a&&nt(t,s,a),a};let j=class extends I{constructor(){super(...arguments),this.devices=[]}render(){if(!this.devices.length)return n`<div class="card note">${this.t("overview.empty")}</div>`;const e=this.devices.reduce((t,s)=>t+(s.total_power_w??0),0);return n`
      <div class="summary">
        <div>
          <div class="label">${this.t("overview.total_power")}</div>
          <div class="value big">${N(e)}</div>
        </div>
        <div>
          <div class="label">${this.t("overview.switches")}</div>
          <div class="value big">${this.devices.length}</div>
        </div>
      </div>
      <div class="grid cards">${this.devices.map(t=>this._card(t))}</div>
    `}_card(e){const t=e.ports.filter(s=>s.connected).length;return n`<div class="card" @click=${()=>this.fire("open-device",e.entry_id)}>
      <div class="head">
        <div>
          <div class="title">${e.title}</div>
          <div class="note">${e.model??""} ${e.firmware}</div>
        </div>
        <span class="pill ${e.available?"ok":"bad"}">${this.t(e.available?"state.online":"state.offline")}</span>
      </div>
      <div class="metrics">
        <div>
          <div class="label">${this.t("stat.power")}</div>
          <div class="value">${N(e.total_power_w)}</div>
        </div>
        <div>
          <div class="label">${this.t("stat.temperature")}</div>
          <div class="value">${e.temperature_c===null?"–":`${e.temperature_c.toFixed(1)} °C`}</div>
        </div>
      </div>
      <gp-port-grid compact .ports=${e.ports}></gp-port-grid>
      <div class="note" style="margin-top:8px">${this.t("overview.ports_linked",{n:t,m:e.ports.length})}</div>
    </div>`}};j.styles=[O,x`
      .summary {
        display: flex;
        gap: 28px;
        flex-wrap: wrap;
        margin-bottom: 14px;
      }
      .big {
        font-size: 26px;
      }
      .cards {
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      }
      .card {
        cursor: pointer;
      }
      .card:hover {
        border-color: var(--gp-accent);
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
        margin-bottom: 10px;
      }
      .title {
        font-weight: 600;
      }
      .metrics {
        display: flex;
        gap: 22px;
        margin: 10px 0;
      }
    `];q([h({attribute:!1})],j.prototype,"devices",2);j=q([k("gp-overview")],j);var lt=Object.defineProperty,dt=Object.getOwnPropertyDescriptor,S=(e,t,s,r)=>{for(var a=r>1?void 0:r?dt(t,s):t,i=e.length-1,o;i>=0;i--)(o=e[i])&&(a=(r?o(t,s,a):o(a))||a);return r&&a&&lt(t,s,a),a};const ct=[["lldp","feature.lldp","lldp"],["storm","feature.storm","storm"],["watchdog","feature.watchdog","watchdog"],["ai_auto_extend","feature.ai_auto_extend","ai_auto_extend"]];let b=class extends I{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._confirmReboot=!1,this._warn="",this._warnFor=""}get _device(){return this.devices.find(e=>e.entry_id===this.selectedId)??this.devices[0]}render(){const e=this._device;return n`<div class="grid sections">
      <div class="card">
        <h2>${this.t("settings.appearance")}</h2>
        <div class="label" style="margin-bottom:6px">${this.t("settings.palette")}</div>
        <div class="schemes">${R.map(t=>this._scheme(t.id,t.name))}</div>
        <div class="row">
          <span>${this.t("settings.mode")}</span>
          <span class="segment">
            ${["auto","dark","light"].map(t=>n`<button class="btn ${this.settings.mode===t?"primary":""}" @click=${()=>this.fire("settings-change",{mode:t})}>${this.t(`settings.mode.${t}`)}</button>`)}
          </span>
        </div>
        <div class="row">
          <span>${this.t("settings.language")}</span>
          <select @change=${t=>this.fire("settings-change",{language:t.target.value})}>
            <option value="auto" ?selected=${this.settings.language==="auto"}>${this.t("settings.language.auto")}</option>
            ${W.map(t=>n`<option value=${t} ?selected=${this.settings.language===t}>${t.toUpperCase()}</option>`)}
          </select>
        </div>
      </div>
      ${e?this._features(e):d}
    </div>`}_scheme(e,t){const s=H(e),r=e==="ha"?["#3b82f6","#ffffff","#9ca3af"]:[s.dark.bg,s.dark.accent,s.dark.magenta,s.dark.ok];return n`<button class="scheme ${this.settings.scheme===e?"active":""}" @click=${()=>this.fire("settings-change",{scheme:e})}>
      <div class="swatch">${r.map(a=>n`<span style="background:${a}"></span>`)}</div>
      <span>${t}</span>
    </button>`}_features(e){const t=(s,r)=>this.write(e.entry_id,{action:s,value:r});return this._warnFor!==e.entry_id&&(this._warnFor=e.entry_id,this._warn=String(e.settings.power_warn??0)),n`<div class="card">
        <h2>${this.t("settings.features")} · ${e.title}</h2>
        ${this.admin?d:n`<p class="note">${this.t("admin.required")}</p>`}
        ${ct.map(([s,r,a])=>n`<div class="row">
            <span>${this.t(r)}</span>
            <gp-toggle .checked=${!!e.settings[s]} ?disabled=${!this.admin} @toggle=${i=>t(a,i.detail)}></gp-toggle>
          </div>`)}
        <div class="row">
          <span>${this.t("feature.power_warn")}</span>
          <span style="display:flex;gap:8px">
            <input type="number" min="0" max="1000" .value=${this._warn} ?disabled=${!this.admin} @input=${s=>this._warn=s.target.value} />
            <button class="btn" ?disabled=${!this.admin} @click=${()=>t("power_warn",Number(this._warn))}>${this.t("port.apply")}</button>
          </span>
        </div>
      </div>
      <div class="card warn">
        <h2>${this.t("settings.maintenance")}</h2>
        <div class="row">
          <span></span>
          <button class="btn danger" ?disabled=${!this.admin} @click=${()=>this._confirmReboot=!0}>${this.t("settings.reboot")}</button>
        </div>
      </div>
      <gp-confirm
        ?open=${this._confirmReboot}
        .heading=${this.t("confirm.title")}
        .message=${this.t("confirm.reboot")}
        .okLabel=${this.t("confirm.ok")}
        .cancelLabel=${this.t("confirm.cancel")}
        @cancel=${()=>this._confirmReboot=!1}
        @confirm=${()=>{this._confirmReboot=!1,this.write(e.entry_id,{action:"reboot",confirm:!0})}}
      ></gp-confirm>`}};b.styles=[O,x`
      .sections {
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        align-items: start;
      }
      .schemes {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 8px;
        margin-bottom: 12px;
      }
      .scheme {
        border: 1px solid var(--gp-line);
        background: var(--gp-surface-2);
        border-radius: 8px;
        padding: 8px;
        cursor: pointer;
        text-align: left;
      }
      .scheme.active {
        border-color: var(--gp-accent);
        box-shadow: 0 0 0 1px var(--gp-accent);
      }
      .swatch {
        display: flex;
        height: 14px;
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 6px;
      }
      .swatch span {
        flex: 1;
      }
      .segment {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .warn {
        border-color: var(--gp-warn);
      }
      input[type="number"] {
        width: 90px;
      }
    `];S([h({attribute:!1})],b.prototype,"settings",2);S([h({attribute:!1})],b.prototype,"devices",2);S([h()],b.prototype,"selectedId",2);S([c()],b.prototype,"_confirmReboot",2);S([c()],b.prototype,"_warn",2);b=S([k("gp-settings")],b);var pt=Object.defineProperty,ht=Object.getOwnPropertyDescriptor,m=(e,t,s,r)=>{for(var a=r>1?void 0:r?ht(t,s):t,i=e.length-1,o;i>=0;i--)(o=e[i])&&(a=(r?o(t,s,a):o(a))||a);return r&&a&&pt(t,s,a),a};const U="goalake_poe_switch",C=2,A=4094,B=16,vt=32,y=e=>[...e].sort((t,s)=>t-s),w=e=>JSON.stringify([e.enabled,[...e.vlans].sort((t,s)=>t.id-s.id).map(t=>[t.id,y(t.ports)]),y(e.trunks)]),E=e=>JSON.stringify(Object.entries(e).map(([t,s])=>[t,s.trim()]).filter(([,t])=>t).sort(([t],[s])=>t.localeCompare(s))),F=e=>({enabled:e.enabled,vlans:e.vlans.map(t=>({id:t.id,ports:[...t.ports]})),trunks:[...e.trunks],names:{...e.names}});let u=class extends I{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._edit=null,this._newId="",this._problem="",this._done="",this._review=!1,this._busy=!1}get _device(){return this.devices.find(e=>e.entry_id===this.selectedId)??this.devices[0]}willUpdate(e){const t=this._device?.entry_id;e.has("selectedId")&&this._edit&&this._edit.entryId!==t&&this._discard()}render(){if(!this.admin)return n`<div class="card note">${this.t("admin.required")}</div>`;const e=this._device;return e?n`
      ${this.devices.length>1?n`<div class="tabs">
            ${this.devices.map(t=>n`<button class="tab ${t.entry_id===e.entry_id?"active":""}" @click=${()=>this._choose(t.entry_id)}>${t.title}</button>`)}
          </div>`:d}
      ${e.vlan?this._editor(e,e.vlan):n`<div class="card note">${this.t("vlan.unsupported")}</div>`}
    `:n`<div class="card note">${this.t("overview.empty")}</div>`}_choose(e){this._discard(),this.fire("select-device",e)}_discard(){this._edit=null,this._problem="",this._done="",this._review=!1,this._newId=""}_change(e,t){const s=this._edit?.base??e.vlan,r=structuredClone(this._edit?.draft??F(s));t(r);const a=w(r)===w(s)&&E(r.names)===E(s.names);this._edit=a?null:{entryId:e.entry_id,base:s,draft:r},this._problem="",this._done=""}_columns(e){return[...e.ports].sort((t,s)=>Number(t.is_poe)-Number(s.is_poe)||t.label.localeCompare(s.label,void 0,{numeric:!0}))}_portName(e){return e.is_poe?this.t("port.title",{port:e.label}):e.label}_editor(e,t){const s=this._edit?.entryId===e.entry_id?this._edit:null,r=s?.draft??F(t),a=!this._busy&&s!==null&&(w(s.base)!==w(t)||s.base.mode!==t.mode),i=t.mode!=="8021q",o=r.enabled&&(!i||s!==null);return n`
      <div class="card danger-note">
        <h2>${this.t("vlan.warning_title")}</h2>
        <ul>
          ${["vlan.warning_lockout","vlan.warning_management","vlan.warning_isolation","vlan.warning_mode"].map(l=>n`<li>${this.t(l)}</li>`)}
        </ul>
      </div>
      ${i?n`<div class="card">
            <h2>${this.t("vlan.foreign_title",{mode:this.t(`vlan.mode.${t.mode}`)})}</h2>
            <p>${this.t("vlan.foreign_text")}</p>
            ${s===null?n`<button class="btn" @click=${()=>this._change(e,l=>Object.assign(l,{enabled:!0,vlans:[],trunks:[]}))}>${this.t("vlan.foreign_replace")}</button>`:d}
          </div>`:n`<div class="card">
            <div class="row">
              <span>${this.t("vlan.enable")}</span>
              <gp-toggle .checked=${r.enabled} ?disabled=${this._busy} @toggle=${l=>this._change(e,p=>p.enabled=l.detail)}></gp-toggle>
            </div>
          </div>`}
      ${o?this._table(e,r):d}
      ${a?n`<div class="card problem" role="alert">${this.t("vlan.error.stale")}</div>`:d}
      ${this._problem?n`<div class="card problem" role="alert">${this._problem}</div>`:d}
      ${this._done?n`<div class="card done" role="status">${this._done}</div>`:d}
      ${s?n`<div class="actions">
            <button class="btn" ?disabled=${this._busy} @click=${()=>this._discard()}>${this.t("vlan.discard")}</button>
            <button class="btn primary" ?disabled=${this._busy||a} @click=${()=>this._check(e)}>
              ${this._busy?this.t("vlan.writing"):this.t("vlan.apply")}
            </button>
          </div>`:d}
      <gp-confirm
        ?open=${this._review}
        .heading=${this.t("vlan.confirm_title")}
        .message=${this.t("vlan.confirm_text")}
        .lines=${s?this._summary(e,s.base,s.draft):[]}
        .okLabel=${this.t("confirm.ok")}
        .cancelLabel=${this.t("confirm.cancel")}
        @cancel=${()=>this._review=!1}
        @confirm=${()=>{this._review=!1,this._save()}}
      ></gp-confirm>
    `}_table(e,t){const s=this._columns(e),r=i=>t.trunks.includes(i.index),a=i=>!t.vlans.some(o=>o.ports.includes(i.index));return n`<div class="card">
      <h2>${this.t("vlan.table")}</h2>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="first">VLAN</th>
              ${s.map(i=>n`<th class=${i.is_poe?"":"uplink"} title=${this._portName(i)}>${i.label}</th>`)}
              <th></th>
            </tr>
            <tr>
              <th class="first">${this.t("vlan.port_type")}</th>
              ${s.map(i=>n`<td class=${i.is_poe?"":"uplink"}>
                  <select
                    aria-label=${`${this.t("vlan.port_type")} ${this._portName(i)}`}
                    ?disabled=${this._busy}
                    @change=${o=>this._setTrunk(e,i,o.target.value==="trunk")}
                  >
                    <option value="access" .selected=${!r(i)}>Access</option>
                    <option value="trunk" .selected=${r(i)}>Trunk</option>
                  </select>
                </td>`)}
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="first"><span class="id">1</span>${this._name(e,t,1)}</td>
              ${s.map(i=>n`<td class=${i.is_poe?"":"uplink"}>
                  <input type="checkbox" disabled .checked=${a(i)} aria-label=${`VLAN 1 ${this._portName(i)}`} />
                </td>`)}
              <td></td>
            </tr>
            ${[...t.vlans].sort((i,o)=>i.id-o.id).map(i=>n`<tr>
                  <td class="first"><span class="id">${i.id}</span>${this._name(e,t,i.id)}</td>
                  ${s.map(o=>{const l=r(o),p=!o.is_poe&&!i.ports.includes(o.index);return n`<td class=${o.is_poe?"":"uplink"}>
                      <input
                        type="checkbox"
                        .checked=${l||i.ports.includes(o.index)}
                        ?disabled=${this._busy||p||l}
                        title=${l?this.t("vlan.trunk_carries"):p?this.t("vlan.uplink_locked"):""}
                        aria-label=${`VLAN ${i.id} ${this._portName(o)}`}
                        @change=${f=>this._setMember(e,i.id,o,f.target.checked)}
                      />
                    </td>`})}
                  <td>
                    <button class="btn remove" ?disabled=${this._busy} @click=${()=>this._remove(e,i.id)}>${this.t("vlan.remove")}</button>
                  </td>
                </tr>`)}
          </tbody>
        </table>
      </div>
      <div class="add">
        <input
          type="number"
          min=${C}
          max=${A}
          placeholder="${C}–${A}"
          aria-label=${this.t("vlan.new_id")}
          .value=${this._newId}
          @input=${i=>this._newId=i.target.value}
          @keydown=${i=>i.key==="Enter"&&this._add(e,t)}
        />
        <button class="btn" ?disabled=${this._busy||t.vlans.length>=B} @click=${()=>this._add(e,t)}>${this.t("vlan.add")}</button>
      </div>
      <p class="note">${this.t("vlan.hint_types")}</p>
      <p class="note">${this.t("vlan.hint_vlan1")}</p>
    </div>`}_name(e,t,s){return n`<input
      class="name"
      maxlength=${vt}
      placeholder=${this.t("vlan.name")}
      aria-label=${`${this.t("vlan.name")} VLAN ${s}`}
      ?disabled=${this._busy}
      .value=${t.names[String(s)]??""}
      @input=${r=>this._change(e,a=>a.names[String(s)]=r.target.value)}
    />`}_setTrunk(e,t,s){this._change(e,r=>{r.trunks=r.trunks.filter(a=>a!==t.index),s&&r.trunks.push(t.index);for(const a of r.vlans)a.ports=a.ports.filter(i=>i!==t.index)})}_setMember(e,t,s,r){this._change(e,a=>{for(const i of a.vlans)(i.id===t||r)&&(i.ports=i.ports.filter(o=>o!==s.index)),i.id===t&&r&&i.ports.push(s.index)})}_add(e,t){const s=Number(this._newId);!Number.isInteger(s)||s<C||s>A?this._problem=this.t("vlan.error.invalid_id"):t.vlans.some(r=>r.id===s)?this._problem=this.t("vlan.error.duplicate_id"):t.vlans.length>=B?this._problem=this.t("vlan.error.too_many_vlans"):(this._change(e,r=>r.vlans.push({id:s,ports:[]})),this._newId="")}_remove(e,t){this._change(e,s=>{s.vlans=s.vlans.filter(r=>r.id!==t),delete s.names[String(t)]})}_summary(e,t,s){const r=this._columns(e),a=l=>r.filter(p=>l.includes(p.index)).map(p=>p.label).join(", ")||"–",i=[];t.mode!=="8021q"&&i.push(this.t("vlan.sum.replace",{mode:this.t(`vlan.mode.${t.mode}`)}));const o=t.mode==="8021q"?t:{enabled:!1,vlans:[],trunks:[]};o.enabled!==s.enabled&&i.push(this.t(s.enabled?"vlan.sum.on":"vlan.sum.off"));for(const l of s.vlans){const p=o.vlans.find(f=>f.id===l.id);p?y(p.ports).join()!==y(l.ports).join()&&i.push(this.t("vlan.sum.changed",{id:l.id,before:a(p.ports),after:a(l.ports)})):i.push(this.t("vlan.sum.added",{id:l.id,ports:a(l.ports)}))}for(const l of o.vlans)s.vlans.some(p=>p.id===l.id)||i.push(this.t("vlan.sum.removed",{id:l.id}));return y(o.trunks).join()!==y(s.trunks).join()&&i.push(this.t("vlan.sum.trunks",{before:a(o.trunks),after:a(s.trunks)})),i}_deviceChanges(e,t){return w(e)!==w(t)}_check(e){const t=this._edit;if(!(!t||t.entryId!==e.entry_id)){if(!this._deviceChanges(t.base,t.draft)){this._save();return}t.draft.enabled&&t.draft.vlans.length&&!t.draft.trunks.length?this._problem=this.t("vlan.error.no_trunk"):this._review=!0}}async _save(){const e=this._edit;if(!e||this._busy)return;const{entryId:t,base:s,draft:r}=e,a=this._deviceChanges(s,r);this._busy=!0,this._problem="";try{if(a){const i={enabled:r.enabled,vlans:r.vlans,trunks:r.trunks};await this.hass.callWS({type:`${U}/vlan/write`,entry_id:t,config:i,base:s,confirm:!0}),this._edit={entryId:t,draft:r,base:{...s,...i,mode:"8021q"}}}E(r.names)!==E(s.names)&&await this.hass.callWS({type:`${U}/vlan/names`,entry_id:t,names:r.names}),this._edit=null,this._done=this.t(a?"vlan.done":"vlan.done_names")}catch(i){const{code:o,message:l}=i??{},p=`vlan.error.${o}`,f=this.t(p);this._problem=f===p?this.t("error.write",{message:l??String(i)}):f}finally{this._busy=!1}}};u.styles=[O,x`
      .tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
        flex-wrap: wrap;
      }
      .tab {
        padding: 5px 12px;
        border-radius: 999px;
        border: 1px solid var(--gp-line);
        background: var(--gp-surface);
        cursor: pointer;
      }
      .tab.active {
        border-color: var(--gp-accent);
        color: var(--gp-accent);
      }
      .card {
        margin-bottom: 12px;
      }
      .danger-note {
        border-color: var(--gp-warn);
      }
      .danger-note h2 {
        color: var(--gp-warn);
      }
      ul {
        margin: 0;
        padding-left: 20px;
      }
      .scroll {
        overflow-x: auto;
      }
      table {
        border-collapse: collapse;
        width: 100%;
      }
      th,
      td {
        padding: 7px 3px;
        border-top: 1px solid var(--gp-line-soft);
        text-align: center;
        white-space: nowrap;
      }
      th {
        font-family: var(--gp-mono);
        font-size: 11px;
        color: var(--gp-dim);
        border-top: none;
      }
      th.first,
      td.first {
        text-align: left;
      }
      th.first,
      td.first {
        position: sticky;
        left: 0;
        z-index: 1;
        background: var(--gp-surface);
      }
      @media (max-width: 600px) {
        input.name {
          width: 84px;
        }
      }
      .uplink {
        background: var(--gp-surface-2);
      }
      td input[type="checkbox"] {
        width: 18px;
        height: 18px;
        accent-color: var(--gp-accent);
        cursor: pointer;
      }
      td input[type="checkbox"]:disabled {
        cursor: not-allowed;
      }
      td select {
        padding: 2px;
        font-size: 12px;
      }
      input.name {
        font: inherit;
        color: var(--gp-fg);
        background: var(--gp-inset);
        border: 1px solid var(--gp-line);
        border-radius: 8px;
        padding: 4px 8px;
        width: 120px;
      }
      .id {
        font-family: var(--gp-mono);
        font-weight: 600;
        display: inline-block;
        min-width: 38px;
      }
      .add,
      .actions {
        display: flex;
        gap: 10px;
        align-items: center;
        flex-wrap: wrap;
        margin-top: 12px;
      }
      .actions {
        justify-content: flex-end;
      }
      .problem {
        color: var(--gp-crit);
      }
      .done {
        color: var(--gp-ok);
      }
      .remove {
        padding: 3px 10px;
      }
      .add input {
        width: 120px;
      }
    `];m([h({attribute:!1})],u.prototype,"hass",2);m([h({attribute:!1})],u.prototype,"devices",2);m([h()],u.prototype,"selectedId",2);m([c()],u.prototype,"_edit",2);m([c()],u.prototype,"_newId",2);m([c()],u.prototype,"_problem",2);m([c()],u.prototype,"_done",2);m([c()],u.prototype,"_review",2);m([c()],u.prototype,"_busy",2);u=m([k("gp-vlan")],u);var ut=Object.defineProperty,_t=Object.getOwnPropertyDescriptor,$=(e,t,s,r)=>{for(var a=r>1?void 0:r?_t(t,s):t,i=e.length-1,o;i>=0;i--)(o=e[i])&&(a=(r?o(t,s,a):o(a))||a);return r&&a&&ut(t,s,a),a};const D="goalake_poe_switch",G={scheme:X,mode:"auto",language:"auto",device:""};let _=class extends L{constructor(){super(...arguments),this.narrow=!1,this._devices=[],this._view="overview",this._settings={...G},this._catalogue={},this._error="",this._started=!1,this._t=(e,t)=>J(this._catalogue,e,t)}willUpdate(e){e.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start()),(e.has("hass")||e.has("_settings"))&&this._loadLanguage()}updated(){const e=this._settings,t=e.mode==="light"||e.mode==="auto"&&this.hass?.themes?.darkMode===!1;this.toggleAttribute("light",!Q(e.scheme)&&t),Y(this,e.scheme,t)}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.(),this._unsub=void 0,this._started=!1}async _start(){try{const e=await this.hass.callWS({type:`${D}/settings/get`});this._settings={...G,...e},this._unsub=await this.hass.connection.subscribeMessage(t=>{this._devices=t.devices},{type:`${D}/subscribe`})}catch(e){this._showError(this._t("error.load",{message:this._message(e)}))}}async _loadLanguage(){const e=this._settings.language==="auto"?this.hass?.language??"en":this._settings.language;this._catalogue=await Z(e)}_message(e){return e&&typeof e=="object"&&"message"in e?String(e.message):String(e)}_showError(e){this._error=e,window.clearTimeout(this._errorTimer),this._errorTimer=window.setTimeout(()=>this._error="",9e3)}_change(e){this._settings={...this._settings,...e},window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>{this.hass.callWS({type:`${D}/settings/set`,settings:this._settings}).catch(()=>{})},400)}async _write(e,t){try{await this.hass.callWS({type:`${D}/write`,entry_id:e,...t})}catch(s){this._showError(this._t("error.write",{message:this._message(s)}))}}get _selectedId(){const e=this._settings.device;return this._devices.some(t=>t.entry_id===e)?e:this._devices[0]?.entry_id??""}render(){const e=!!this.hass?.user?.is_admin,t=[["overview","nav.overview"],["device","nav.device"],...e?[["vlan","nav.vlan"]]:[],["settings","nav.settings"]];return n`
      <header>
        ${this.narrow?n`<button class="menu" aria-label="menu" @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>☰</button>`:d}
        <span class="brand">${this._t("app.title")}</span>
        <nav>${t.map(([s,r])=>n`<button class=${this._view===s?"active":""} @click=${()=>this._view=s}>${this._t(r)}</button>`)}</nav>
      </header>
      <main
        @write=${s=>void this._write(s.detail.entry_id,s.detail.request)}
        @open-device=${s=>{this._change({device:s.detail}),this._view="device"}}
        @select-device=${s=>this._change({device:s.detail})}
        @settings-change=${s=>this._change(s.detail)}
      >
        ${this._error?n`<div class="error" role="alert">${this._error}</div>`:d}
        ${this._view==="overview"?n`<gp-overview .t=${this._t} .devices=${this._devices}></gp-overview>`:d}
        ${this._view==="device"?n`<gp-device .t=${this._t} .admin=${e} .hass=${this.hass} .devices=${this._devices} .selectedId=${this._selectedId}></gp-device>`:d}
        ${this._view==="vlan"?n`<gp-vlan .t=${this._t} .admin=${e} .hass=${this.hass} .devices=${this._devices} .selectedId=${this._selectedId}></gp-vlan>`:d}
        ${this._view==="settings"?n`<gp-settings .t=${this._t} .admin=${e} .settings=${this._settings} .devices=${this._devices} .selectedId=${this._selectedId}></gp-settings>`:d}
      </main>
    `}};_.styles=[K,O,x`
      :host {
        background: var(--gp-bg);
        min-height: 100vh;
      }
      header {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 12px 16px;
        border-bottom: 1px solid var(--gp-line);
        background: var(--gp-surface);
        flex-wrap: wrap;
        position: sticky;
        top: 0;
        z-index: 5;
      }
      .menu {
        background: none;
        border: none;
        cursor: pointer;
        font-size: 22px;
        padding: 0 4px;
      }
      .brand {
        font-weight: 700;
        letter-spacing: 0.04em;
      }
      nav {
        display: flex;
        gap: 6px;
        margin-left: auto;
      }
      nav button {
        background: none;
        border: 1px solid transparent;
        border-radius: 8px;
        padding: 6px 12px;
        cursor: pointer;
        color: var(--gp-fg-2);
      }
      nav button.active {
        color: var(--gp-accent);
        border-color: var(--gp-accent);
      }
      main {
        padding: 16px;
        max-width: 1200px;
        margin: 0 auto;
      }
      .error {
        background: var(--gp-magenta-wash);
        border: 1px solid var(--gp-crit);
        color: var(--gp-crit);
        border-radius: 8px;
        padding: 10px 14px;
        margin-bottom: 12px;
      }
    `];$([h({attribute:!1})],_.prototype,"hass",2);$([h({type:Boolean})],_.prototype,"narrow",2);$([c()],_.prototype,"_devices",2);$([c()],_.prototype,"_view",2);$([c()],_.prototype,"_settings",2);$([c()],_.prototype,"_catalogue",2);$([c()],_.prototype,"_error",2);_=$([k("goalake-poe-switch-panel")],_);
