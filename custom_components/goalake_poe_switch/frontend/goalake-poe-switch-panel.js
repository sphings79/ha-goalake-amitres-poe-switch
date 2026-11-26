import{i as x,n as h,a as L,e as n,g as k,b as D,r as p,A as d,w as j,s as z,h as M,S as R,j as W,k as H,t as X,D as J,c as K,f as Q,d as Y,l as Z}from"./goalake-poe-switch-shared.js";var tt=Object.defineProperty,et=Object.getOwnPropertyDescriptor,T=(t,e,s,a)=>{for(var i=a>1?void 0:a?et(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(a?o(e,s,i):o(i))||i);return a&&i&&tt(e,s,i),i};let P=class extends L{constructor(){super(...arguments),this.checked=!1,this.disabled=!1}render(){return n`<button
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
  `;T([h({type:Boolean})],P.prototype,"checked",2);T([h({type:Boolean})],P.prototype,"disabled",2);P=T([k("gp-toggle")],P);var st=Object.defineProperty,V=(t,e,s,a)=>{for(var i=void 0,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=o(e,s,i)||i);return i&&st(e,s,i),i};class I extends L{constructor(){super(...arguments),this.t=e=>e,this.admin=!1}fire(e,s){this.dispatchEvent(new CustomEvent(e,{detail:s,bubbles:!0,composed:!0}))}write(e,s){this.fire("write",{entry_id:e,request:s})}}V([h({attribute:!1})],I.prototype,"t");V([h({type:Boolean})],I.prototype,"admin");var it=Object.defineProperty,at=Object.getOwnPropertyDescriptor,$=(t,e,s,a)=>{for(var i=a>1?void 0:a?at(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(a?o(e,s,i):o(i))||i);return a&&i&&it(e,s,i),i};const rt=["down","10m_half","10m_full","100m_half","100m_full","1000m_full"];let g=class extends I{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._port=null,this._pending=null,this._limitUp="",this._limitDown="",this._limitPort=null}get _device(){return this.devices.find(t=>t.entry_id===this.selectedId)??this.devices[0]}render(){const t=this._device;if(!t)return n`<div class="card note">${this.t("overview.empty")}</div>`;const e=this._port===null?void 0:t.ports.find(s=>s.index===this._port);return n`
      ${this.devices.length>1?n`<div class="tabs">
            ${this.devices.map(s=>n`<button class="tab ${s.entry_id===t.entry_id?"active":""}" @click=${()=>this._choose(s.entry_id)}>${s.title}</button>`)}
          </div>`:d}
      <div class="grid stats">
        ${this._stat("stat.power",j(t.total_power_w))}
        ${this._stat("stat.voltage",t.voltage_v===null?"–":`${t.voltage_v} V`)}
        ${this._stat("stat.temperature",t.temperature_c===null?"–":`${t.temperature_c.toFixed(1)} °C`)}
        ${this._stat("stat.firmware",t.firmware)}
        ${this._stat("stat.cloud",t.cloud_status===null?"–":this.t(t.cloud_status?"stat.cloud_on":"stat.cloud_off"))}
      </div>
      <div class="card">
        <gp-port-grid .ports=${t.ports} .selected=${this._port} @port-select=${s=>this._port=s.detail}></gp-port-grid>
      </div>
      <div class="card detail">${e?this._portDetail(t,e):n`<span class="note">${this.t("port.hint")}</span>`}</div>
      <gp-confirm
        ?open=${this._pending!==null}
        .heading=${this.t("confirm.title")}
        .message=${this._pending?.message??""}
        .okLabel=${this.t("confirm.ok")}
        .cancelLabel=${this.t("confirm.cancel")}
        @cancel=${()=>this._pending=null}
        @confirm=${()=>{const s=this._pending?.run;this._pending=null,s?.()}}
      ></gp-confirm>
    `}_stat(t,e){return n`<div class="card stat"><div class="label">${this.t(t)}</div><div class="value">${e}</div></div>`}_choose(t){this._port=null,this.fire("select-device",t)}_portDetail(t,e){const s=i=>this.write(t.entry_id,{...i,index:e.index}),a=this.admin&&e.is_poe;return this._limitPort!==e.index&&(this._limitPort=e.index,this._limitUp=String(e.limit_up_mbps??0),this._limitDown=String(e.limit_down_mbps??0)),n`
      <h2>${this.t("port.title",{port:e.label})}</h2>
      <div class="metrics">
        <div><div class="label">${this.t("port.link")}</div><div class="value">${e.connected?z(e.speed_mbps):this.t("port.no_link")}</div></div>
        ${e.is_poe?n`<div><div class="label">${this.t("port.power")}</div><div class="value">${j(e.power_w)}</div></div>`:d}
        <div><div class="label">${this.t("port.tx")}</div><div class="value">${M(e.tx_kbps)}</div></div>
        <div><div class="label">${this.t("port.rx")}</div><div class="value">${M(e.rx_kbps)}</div></div>
      </div>
      ${e.is_poe?d:n`<p class="note">${this.t("port.uplink_note")}</p>`}
      ${e.is_poe&&!this.admin?n`<p class="note">${this.t("admin.required")}</p>`:d}
      ${e.is_poe?n`
            <div class="row">
              <span>${this.t("port.poe")}</span>
              <gp-toggle
                .checked=${e.poe_enabled===!0}
                ?disabled=${!a}
                @toggle=${i=>i.detail?s({action:"poe",value:!0}):this._ask(this.t("confirm.poe_off",{port:e.label}),()=>s({action:"poe",value:!1}))}
              ></gp-toggle>
            </div>
            <div class="row">
              <span>${this.t("port.extend")}</span>
              <gp-toggle
                .checked=${e.phy_mode==="10m_half"||e.phy_mode==="10m_full"}
                ?disabled=${!a}
                @toggle=${i=>s({action:"extend",value:i.detail})}
              ></gp-toggle>
            </div>
            <div class="row">
              <span>${this.t("port.mode")}</span>
              <select ?disabled=${!a} .value=${e.phy_mode??""} @change=${i=>s({action:"mode",value:i.target.value})}>
                ${rt.map(i=>n`<option value=${i} ?selected=${e.phy_mode===i}>${this.t(`mode.${i}`)}</option>`)}
              </select>
            </div>
            <div class="row">
              <span>${this.t("port.priority")}</span>
              <select ?disabled=${!a} @change=${i=>s({action:"priority",value:Number(i.target.value)})}>
                ${[0,1,2,3,4,5,6].map(i=>n`<option value=${i} ?selected=${e.priority===i}>${i}</option>`)}
              </select>
            </div>
            <div class="row">
              <span>${this.t("port.limit_up")}</span>
              <span class="limit">
                <input type="number" min="0" max="1000" .value=${this._limitUp} ?disabled=${!a} @input=${i=>this._limitUp=i.target.value} />
                <button class="btn" ?disabled=${!a} @click=${()=>s({action:"limit_up",value:Number(this._limitUp)})}>${this.t("port.apply")}</button>
              </span>
            </div>
            <div class="row">
              <span>${this.t("port.limit_down")}</span>
              <span class="limit">
                <input type="number" min="0" max="1000" .value=${this._limitDown} ?disabled=${!a} @input=${i=>this._limitDown=i.target.value} />
                <button class="btn" ?disabled=${!a} @click=${()=>s({action:"limit_down",value:Number(this._limitDown)})}>${this.t("port.apply")}</button>
              </span>
            </div>
            <div class="row">
              <span>${this.t("port.flow")}</span>
              <gp-toggle .checked=${e.flow_control===!0} ?disabled=${!a} @toggle=${i=>s({action:"flow",value:i.detail})}></gp-toggle>
            </div>
            <div class="row">
              <span></span>
              <button class="btn danger" ?disabled=${!a} @click=${()=>this._ask(this.t("confirm.restart_port",{port:e.label}),()=>s({action:"restart_port"}))}>${this.t("port.restart")}</button>
            </div>
          `:d}
    `}_ask(t,e){this._pending={message:t,run:e}}};g.styles=[D,x`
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
    `];$([h({attribute:!1})],g.prototype,"devices",2);$([h()],g.prototype,"selectedId",2);$([p()],g.prototype,"_port",2);$([p()],g.prototype,"_pending",2);$([p()],g.prototype,"_limitUp",2);$([p()],g.prototype,"_limitDown",2);g=$([k("gp-device")],g);var nt=Object.defineProperty,ot=Object.getOwnPropertyDescriptor,q=(t,e,s,a)=>{for(var i=a>1?void 0:a?ot(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(a?o(e,s,i):o(i))||i);return a&&i&&nt(e,s,i),i};let C=class extends I{constructor(){super(...arguments),this.devices=[]}render(){if(!this.devices.length)return n`<div class="card note">${this.t("overview.empty")}</div>`;const t=this.devices.reduce((e,s)=>e+(s.total_power_w??0),0);return n`
      <div class="summary">
        <div>
          <div class="label">${this.t("overview.total_power")}</div>
          <div class="value big">${j(t)}</div>
        </div>
        <div>
          <div class="label">${this.t("overview.switches")}</div>
          <div class="value big">${this.devices.length}</div>
        </div>
      </div>
      <div class="grid cards">${this.devices.map(e=>this._card(e))}</div>
    `}_card(t){const e=t.ports.filter(s=>s.connected).length;return n`<div class="card" @click=${()=>this.fire("open-device",t.entry_id)}>
      <div class="head">
        <div>
          <div class="title">${t.title}</div>
          <div class="note">${t.model??""} ${t.firmware}</div>
        </div>
        <span class="pill ${t.available?"ok":"bad"}">${this.t(t.available?"state.online":"state.offline")}</span>
      </div>
      <div class="metrics">
        <div>
          <div class="label">${this.t("stat.power")}</div>
          <div class="value">${j(t.total_power_w)}</div>
        </div>
        <div>
          <div class="label">${this.t("stat.temperature")}</div>
          <div class="value">${t.temperature_c===null?"–":`${t.temperature_c.toFixed(1)} °C`}</div>
        </div>
      </div>
      <gp-port-grid compact .ports=${t.ports}></gp-port-grid>
      <div class="note" style="margin-top:8px">${this.t("overview.ports_linked",{n:e,m:t.ports.length})}</div>
    </div>`}};C.styles=[D,x`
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
    `];q([h({attribute:!1})],C.prototype,"devices",2);C=q([k("gp-overview")],C);var lt=Object.defineProperty,dt=Object.getOwnPropertyDescriptor,O=(t,e,s,a)=>{for(var i=a>1?void 0:a?dt(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(a?o(e,s,i):o(i))||i);return a&&i&&lt(e,s,i),i};const ct=[["lldp","feature.lldp","lldp"],["storm","feature.storm","storm"],["watchdog","feature.watchdog","watchdog"],["ai_auto_extend","feature.ai_auto_extend","ai_auto_extend"]];let m=class extends I{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._confirmReboot=!1,this._warn="",this._warnFor=""}get _device(){return this.devices.find(t=>t.entry_id===this.selectedId)??this.devices[0]}render(){const t=this._device;return n`<div class="grid sections">
      <div class="card">
        <h2>${this.t("settings.appearance")}</h2>
        <div class="label" style="margin-bottom:6px">${this.t("settings.palette")}</div>
        <div class="schemes">${R.map(e=>this._scheme(e.id,e.name))}</div>
        <div class="row">
          <span>${this.t("settings.mode")}</span>
          <span class="segment">
            ${["auto","dark","light"].map(e=>n`<button class="btn ${this.settings.mode===e?"primary":""}" @click=${()=>this.fire("settings-change",{mode:e})}>${this.t(`settings.mode.${e}`)}</button>`)}
          </span>
        </div>
        <div class="row">
          <span>${this.t("settings.language")}</span>
          <select @change=${e=>this.fire("settings-change",{language:e.target.value})}>
            <option value="auto" ?selected=${this.settings.language==="auto"}>${this.t("settings.language.auto")}</option>
            ${W.map(e=>n`<option value=${e} ?selected=${this.settings.language===e}>${e.toUpperCase()}</option>`)}
          </select>
        </div>
      </div>
      ${t?this._features(t):d}
    </div>`}_scheme(t,e){const s=H(t),a=t==="ha"?["#3b82f6","#ffffff","#9ca3af"]:[s.dark.bg,s.dark.accent,s.dark.magenta,s.dark.ok];return n`<button class="scheme ${this.settings.scheme===t?"active":""}" @click=${()=>this.fire("settings-change",{scheme:t})}>
      <div class="swatch">${a.map(i=>n`<span style="background:${i}"></span>`)}</div>
      <span>${e}</span>
    </button>`}_features(t){const e=(s,a)=>this.write(t.entry_id,{action:s,value:a});return this._warnFor!==t.entry_id&&(this._warnFor=t.entry_id,this._warn=String(t.settings.power_warn??0)),n`<div class="card">
        <h2>${this.t("settings.features")} · ${t.title}</h2>
        ${this.admin?d:n`<p class="note">${this.t("admin.required")}</p>`}
        ${ct.map(([s,a,i])=>n`<div class="row">
            <span>${this.t(a)}</span>
            <gp-toggle .checked=${!!t.settings[s]} ?disabled=${!this.admin} @toggle=${r=>e(i,r.detail)}></gp-toggle>
          </div>`)}
        <div class="row">
          <span>${this.t("feature.power_warn")}</span>
          <span style="display:flex;gap:8px">
            <input type="number" min="0" max="1000" .value=${this._warn} ?disabled=${!this.admin} @input=${s=>this._warn=s.target.value} />
            <button class="btn" ?disabled=${!this.admin} @click=${()=>e("power_warn",Number(this._warn))}>${this.t("port.apply")}</button>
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
        @confirm=${()=>{this._confirmReboot=!1,this.write(t.entry_id,{action:"reboot",confirm:!0})}}
      ></gp-confirm>`}};m.styles=[D,x`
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
    `];O([h({attribute:!1})],m.prototype,"settings",2);O([h({attribute:!1})],m.prototype,"devices",2);O([h()],m.prototype,"selectedId",2);O([p()],m.prototype,"_confirmReboot",2);O([p()],m.prototype,"_warn",2);m=O([k("gp-settings")],m);var pt=Object.defineProperty,ht=Object.getOwnPropertyDescriptor,_=(t,e,s,a)=>{for(var i=a>1?void 0:a?ht(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(a?o(e,s,i):o(i))||i);return a&&i&&pt(e,s,i),i};const U="goalake_poe_switch",E=2,A=4094,B=16,vt=32,y=t=>[...t].sort((e,s)=>e-s),w=t=>JSON.stringify([t.enabled,[...t.vlans].sort((e,s)=>e.id-s.id).map(e=>[e.id,y(e.ports)]),y(t.trunks)]),S=t=>JSON.stringify(Object.entries(t).map(([e,s])=>[e,s.trim()]).filter(([,e])=>e).sort(([e],[s])=>e.localeCompare(s))),F=t=>({enabled:t.enabled,vlans:t.vlans.map(e=>({id:e.id,ports:[...e.ports]})),trunks:[...t.trunks],names:{...t.names}});let v=class extends I{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._edit=null,this._newId="",this._problem="",this._done="",this._review=!1,this._busy=!1}get _device(){return this.devices.find(t=>t.entry_id===this.selectedId)??this.devices[0]}willUpdate(t){const e=this._device?.entry_id;t.has("selectedId")&&this._edit&&this._edit.entryId!==e&&this._discard()}render(){if(!this.admin)return n`<div class="card note">${this.t("admin.required")}</div>`;const t=this._device;return t?n`
      ${this.devices.length>1?n`<div class="tabs">
            ${this.devices.map(e=>n`<button class="tab ${e.entry_id===t.entry_id?"active":""}" @click=${()=>this._choose(e.entry_id)}>${e.title}</button>`)}
          </div>`:d}
      ${t.vlan?this._editor(t,t.vlan):n`<div class="card note">${this.t("vlan.unsupported")}</div>`}
    `:n`<div class="card note">${this.t("overview.empty")}</div>`}_choose(t){this._discard(),this.fire("select-device",t)}_discard(){this._edit=null,this._problem="",this._done="",this._review=!1,this._newId=""}_change(t,e){const s=this._edit?.base??t.vlan,a=structuredClone(this._edit?.draft??F(s));e(a);const i=w(a)===w(s)&&S(a.names)===S(s.names);this._edit=i?null:{entryId:t.entry_id,base:s,draft:a},this._problem="",this._done=""}_columns(t){return[...t.ports].sort((e,s)=>Number(e.is_poe)-Number(s.is_poe)||e.label.localeCompare(s.label,void 0,{numeric:!0}))}_portName(t){return t.is_poe?this.t("port.title",{port:t.label}):t.label}_editor(t,e){const s=this._edit?.entryId===t.entry_id?this._edit:null,a=s?.draft??F(e),i=!this._busy&&s!==null&&(w(s.base)!==w(e)||s.base.mode!==e.mode),r=e.mode!=="8021q",o=a.enabled&&(!r||s!==null);return n`
      <div class="card danger-note">
        <h2>${this.t("vlan.warning_title")}</h2>
        <ul>
          ${["vlan.warning_lockout","vlan.warning_management","vlan.warning_isolation","vlan.warning_mode"].map(l=>n`<li>${this.t(l)}</li>`)}
        </ul>
      </div>
      ${r?n`<div class="card">
            <h2>${this.t("vlan.foreign_title",{mode:this.t(`vlan.mode.${e.mode}`)})}</h2>
            <p>${this.t("vlan.foreign_text")}</p>
            ${s===null?n`<button class="btn" @click=${()=>this._change(t,l=>Object.assign(l,{enabled:!0,vlans:[],trunks:[]}))}>${this.t("vlan.foreign_replace")}</button>`:d}
          </div>`:n`<div class="card">
            <div class="row">
              <span>${this.t("vlan.enable")}</span>
              <gp-toggle .checked=${a.enabled} ?disabled=${this._busy} @toggle=${l=>this._change(t,c=>c.enabled=l.detail)}></gp-toggle>
            </div>
          </div>`}
      ${o?this._table(t,a):d}
      ${i?n`<div class="card problem" role="alert">${this.t("vlan.error.stale")}</div>`:d}
      ${this._problem?n`<div class="card problem" role="alert">${this._problem}</div>`:d}
      ${this._done?n`<div class="card done" role="status">${this._done}</div>`:d}
      ${s?n`<div class="actions">
            <button class="btn" ?disabled=${this._busy} @click=${()=>this._discard()}>${this.t("vlan.discard")}</button>
            <button class="btn primary" ?disabled=${this._busy||i} @click=${()=>this._check(t)}>
              ${this._busy?this.t("vlan.writing"):this.t("vlan.apply")}
            </button>
          </div>`:d}
      <gp-confirm
        ?open=${this._review}
        .heading=${this.t("vlan.confirm_title")}
        .message=${this.t("vlan.confirm_text")}
        .lines=${s?this._summary(t,s.base,s.draft):[]}
        .okLabel=${this.t("confirm.ok")}
        .cancelLabel=${this.t("confirm.cancel")}
        @cancel=${()=>this._review=!1}
        @confirm=${()=>{this._review=!1,this._save()}}
      ></gp-confirm>
    `}_table(t,e){const s=this._columns(t),a=r=>e.trunks.includes(r.index),i=r=>!e.vlans.some(o=>o.ports.includes(r.index));return n`<div class="card">
      <h2>${this.t("vlan.table")}</h2>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="first">VLAN</th>
              ${s.map(r=>n`<th class=${r.is_poe?"":"uplink"} title=${this._portName(r)}>${r.label}</th>`)}
              <th></th>
            </tr>
            <tr>
              <th class="first">${this.t("vlan.port_type")}</th>
              ${s.map(r=>n`<td class=${r.is_poe?"":"uplink"}>
                  <select
                    aria-label=${`${this.t("vlan.port_type")} ${this._portName(r)}`}
                    ?disabled=${this._busy}
                    @change=${o=>this._setTrunk(t,r,o.target.value==="trunk")}
                  >
                    <option value="access" .selected=${!a(r)}>Access</option>
                    <option value="trunk" .selected=${a(r)}>Trunk</option>
                  </select>
                </td>`)}
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="first"><span class="id">1</span>${this._name(t,e,1)}</td>
              ${s.map(r=>n`<td class=${r.is_poe?"":"uplink"}>
                  <input type="checkbox" disabled .checked=${i(r)} aria-label=${`VLAN 1 ${this._portName(r)}`} />
                </td>`)}
              <td></td>
            </tr>
            ${[...e.vlans].sort((r,o)=>r.id-o.id).map(r=>n`<tr>
                  <td class="first"><span class="id">${r.id}</span>${this._name(t,e,r.id)}</td>
                  ${s.map(o=>{const l=a(o),c=!o.is_poe&&!r.ports.includes(o.index);return n`<td class=${o.is_poe?"":"uplink"}>
                      <input
                        type="checkbox"
                        .checked=${l||r.ports.includes(o.index)}
                        ?disabled=${this._busy||c||l}
                        title=${l?this.t("vlan.trunk_carries"):c?this.t("vlan.uplink_locked"):""}
                        aria-label=${`VLAN ${r.id} ${this._portName(o)}`}
                        @change=${f=>this._setMember(t,r.id,o,f.target.checked)}
                      />
                    </td>`})}
                  <td>
                    <button class="btn remove" ?disabled=${this._busy} @click=${()=>this._remove(t,r.id)}>${this.t("vlan.remove")}</button>
                  </td>
                </tr>`)}
          </tbody>
        </table>
      </div>
      <div class="add">
        <input
          type="number"
          min=${E}
          max=${A}
          placeholder="${E}–${A}"
          aria-label=${this.t("vlan.new_id")}
          .value=${this._newId}
          @input=${r=>this._newId=r.target.value}
          @keydown=${r=>r.key==="Enter"&&this._add(t,e)}
        />
        <button class="btn" ?disabled=${this._busy||e.vlans.length>=B} @click=${()=>this._add(t,e)}>${this.t("vlan.add")}</button>
      </div>
      <p class="note">${this.t("vlan.hint_types")}</p>
      <p class="note">${this.t("vlan.hint_vlan1")}</p>
    </div>`}_name(t,e,s){return n`<input
      class="name"
      maxlength=${vt}
      placeholder=${this.t("vlan.name")}
      aria-label=${`${this.t("vlan.name")} VLAN ${s}`}
      ?disabled=${this._busy}
      .value=${e.names[String(s)]??""}
      @input=${a=>this._change(t,i=>i.names[String(s)]=a.target.value)}
    />`}_setTrunk(t,e,s){this._change(t,a=>{a.trunks=a.trunks.filter(i=>i!==e.index),s&&a.trunks.push(e.index);for(const i of a.vlans)i.ports=i.ports.filter(r=>r!==e.index)})}_setMember(t,e,s,a){this._change(t,i=>{for(const r of i.vlans)(r.id===e||a)&&(r.ports=r.ports.filter(o=>o!==s.index)),r.id===e&&a&&r.ports.push(s.index)})}_add(t,e){const s=Number(this._newId);!Number.isInteger(s)||s<E||s>A?this._problem=this.t("vlan.error.invalid_id"):e.vlans.some(a=>a.id===s)?this._problem=this.t("vlan.error.duplicate_id"):e.vlans.length>=B?this._problem=this.t("vlan.error.too_many_vlans"):(this._change(t,a=>a.vlans.push({id:s,ports:[]})),this._newId="")}_remove(t,e){this._change(t,s=>{s.vlans=s.vlans.filter(a=>a.id!==e),delete s.names[String(e)]})}_summary(t,e,s){const a=this._columns(t),i=l=>a.filter(c=>l.includes(c.index)).map(c=>c.label).join(", ")||"–",r=[];e.mode!=="8021q"&&r.push(this.t("vlan.sum.replace",{mode:this.t(`vlan.mode.${e.mode}`)}));const o=e.mode==="8021q"?e:{enabled:!1,vlans:[],trunks:[]};o.enabled!==s.enabled&&r.push(this.t(s.enabled?"vlan.sum.on":"vlan.sum.off"));for(const l of s.vlans){const c=o.vlans.find(f=>f.id===l.id);c?y(c.ports).join()!==y(l.ports).join()&&r.push(this.t("vlan.sum.changed",{id:l.id,before:i(c.ports),after:i(l.ports)})):r.push(this.t("vlan.sum.added",{id:l.id,ports:i(l.ports)}))}for(const l of o.vlans)s.vlans.some(c=>c.id===l.id)||r.push(this.t("vlan.sum.removed",{id:l.id}));return y(o.trunks).join()!==y(s.trunks).join()&&r.push(this.t("vlan.sum.trunks",{before:i(o.trunks),after:i(s.trunks)})),r}_deviceChanges(t,e){return w(t)!==w(e)}_check(t){const e=this._edit;if(!(!e||e.entryId!==t.entry_id)){if(!this._deviceChanges(e.base,e.draft)){this._save();return}e.draft.enabled&&e.draft.vlans.length&&!e.draft.trunks.length?this._problem=this.t("vlan.error.no_trunk"):this._review=!0}}async _save(){const t=this._edit;if(!t||this._busy)return;const{entryId:e,base:s,draft:a}=t,i=this._deviceChanges(s,a);this._busy=!0,this._problem="";try{if(i){const r={enabled:a.enabled,vlans:a.vlans,trunks:a.trunks};await this.hass.callWS({type:`${U}/vlan/write`,entry_id:e,config:r,base:s,confirm:!0}),this._edit={entryId:e,draft:a,base:{...s,...r,mode:"8021q"}}}S(a.names)!==S(s.names)&&await this.hass.callWS({type:`${U}/vlan/names`,entry_id:e,names:a.names}),this._edit=null,this._done=this.t(i?"vlan.done":"vlan.done_names")}catch(r){const{code:o,message:l}=r??{},c=`vlan.error.${o}`,f=this.t(c);this._problem=f===c?this.t("error.write",{message:l??String(r)}):f}finally{this._busy=!1}}};v.styles=[D,x`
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
    `];_([h({attribute:!1})],v.prototype,"hass",2);_([h({attribute:!1})],v.prototype,"devices",2);_([h()],v.prototype,"selectedId",2);_([p()],v.prototype,"_edit",2);_([p()],v.prototype,"_newId",2);_([p()],v.prototype,"_problem",2);_([p()],v.prototype,"_done",2);_([p()],v.prototype,"_review",2);_([p()],v.prototype,"_busy",2);v=_([k("gp-vlan")],v);var ut=Object.defineProperty,_t=Object.getOwnPropertyDescriptor,b=(t,e,s,a)=>{for(var i=a>1?void 0:a?_t(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(a?o(e,s,i):o(i))||i);return a&&i&&ut(e,s,i),i};const N="goalake_poe_switch",G={scheme:J,mode:"auto",language:"auto",device:""};let u=class extends L{constructor(){super(...arguments),this.narrow=!1,this._devices=[],this._view="overview",this._settings={...G},this._catalogue={},this._error="",this._started=!1,this._t=(t,e)=>K(this._catalogue,t,e)}willUpdate(t){t.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start()),(t.has("hass")||t.has("_settings"))&&this._loadLanguage()}updated(){const t=this._settings,e=t.mode==="light"||t.mode==="auto"&&this.hass?.themes?.darkMode===!1;this.toggleAttribute("light",!Q(t.scheme)&&e),Y(this,t.scheme,e)}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.(),this._unsub=void 0,this._started=!1}async _start(){try{const t=await this.hass.callWS({type:`${N}/settings/get`});this._settings={...G,...t},this._unsub=await this.hass.connection.subscribeMessage(e=>{this._devices=e.devices},{type:`${N}/subscribe`})}catch(t){this._showError(this._t("error.load",{message:this._message(t)}))}}async _loadLanguage(){const t=this._settings.language==="auto"?this.hass?.language??"en":this._settings.language;this._catalogue=await Z(t)}_message(t){return t&&typeof t=="object"&&"message"in t?String(t.message):String(t)}_showError(t){this._error=t,window.clearTimeout(this._errorTimer),this._errorTimer=window.setTimeout(()=>this._error="",9e3)}_change(t){this._settings={...this._settings,...t},window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>{this.hass.callWS({type:`${N}/settings/set`,settings:this._settings}).catch(()=>{})},400)}async _write(t,e){try{await this.hass.callWS({type:`${N}/write`,entry_id:t,...e})}catch(s){this._showError(this._t("error.write",{message:this._message(s)}))}}get _selectedId(){const t=this._settings.device;return this._devices.some(e=>e.entry_id===t)?t:this._devices[0]?.entry_id??""}render(){const t=!!this.hass?.user?.is_admin,e=[["overview","nav.overview"],["device","nav.device"],...t?[["vlan","nav.vlan"]]:[],["settings","nav.settings"]];return n`
      <header>
        ${this.narrow?n`<button class="menu" aria-label="menu" @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>☰</button>`:d}
        <span class="brand">${this._t("app.title")}</span>
        <nav>${e.map(([s,a])=>n`<button class=${this._view===s?"active":""} @click=${()=>this._view=s}>${this._t(a)}</button>`)}</nav>
      </header>
      <main
        @write=${s=>void this._write(s.detail.entry_id,s.detail.request)}
        @open-device=${s=>{this._change({device:s.detail}),this._view="device"}}
        @select-device=${s=>this._change({device:s.detail})}
        @settings-change=${s=>this._change(s.detail)}
      >
        ${this._error?n`<div class="error" role="alert">${this._error}</div>`:d}
        ${this._view==="overview"?n`<gp-overview .t=${this._t} .devices=${this._devices}></gp-overview>`:d}
        ${this._view==="device"?n`<gp-device .t=${this._t} .admin=${t} .devices=${this._devices} .selectedId=${this._selectedId}></gp-device>`:d}
        ${this._view==="vlan"?n`<gp-vlan .t=${this._t} .admin=${t} .hass=${this.hass} .devices=${this._devices} .selectedId=${this._selectedId}></gp-vlan>`:d}
        ${this._view==="settings"?n`<gp-settings .t=${this._t} .admin=${t} .settings=${this._settings} .devices=${this._devices} .selectedId=${this._selectedId}></gp-settings>`:d}
      </main>
    `}};u.styles=[X,D,x`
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
    `];b([h({attribute:!1})],u.prototype,"hass",2);b([h({type:Boolean})],u.prototype,"narrow",2);b([p()],u.prototype,"_devices",2);b([p()],u.prototype,"_view",2);b([p()],u.prototype,"_settings",2);b([p()],u.prototype,"_catalogue",2);b([p()],u.prototype,"_error",2);u=b([k("goalake-poe-switch-panel")],u);
