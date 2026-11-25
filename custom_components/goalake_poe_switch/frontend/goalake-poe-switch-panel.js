import{i as y,n as h,a as L,e as o,g as x,b as P,r as c,A as d,w as j,s as z,h as M,S as R,j as W,k as H,t as X,D as J,c as K,f as Q,d as Y,l as Z}from"./goalake-poe-switch-shared.js";var tt=Object.defineProperty,et=Object.getOwnPropertyDescriptor,T=(e,t,s,a)=>{for(var i=a>1?void 0:a?et(t,s):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(a?n(t,s,i):n(i))||i);return a&&i&&tt(t,s,i),i};let O=class extends L{constructor(){super(...arguments),this.checked=!1,this.disabled=!1}render(){return o`<button
      role="switch"
      aria-checked=${this.checked?"true":"false"}
      ?disabled=${this.disabled}
      @click=${()=>this.dispatchEvent(new CustomEvent("toggle",{detail:!this.checked}))}
    >
      <span></span>
    </button>`}};O.styles=y`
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
  `;T([h({type:Boolean})],O.prototype,"checked",2);T([h({type:Boolean})],O.prototype,"disabled",2);O=T([x("gp-toggle")],O);var st=Object.defineProperty,V=(e,t,s,a)=>{for(var i=void 0,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=n(t,s,i)||i);return i&&st(t,s,i),i};class k extends L{constructor(){super(...arguments),this.t=t=>t,this.admin=!1}fire(t,s){this.dispatchEvent(new CustomEvent(t,{detail:s,bubbles:!0,composed:!0}))}write(t,s){this.fire("write",{entry_id:t,request:s})}}V([h({attribute:!1})],k.prototype,"t");V([h({type:Boolean})],k.prototype,"admin");var it=Object.defineProperty,at=Object.getOwnPropertyDescriptor,$=(e,t,s,a)=>{for(var i=a>1?void 0:a?at(t,s):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(a?n(t,s,i):n(i))||i);return a&&i&&it(t,s,i),i};const rt=["down","10m_half","10m_full","100m_half","100m_full","1000m_full"];let g=class extends k{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._port=null,this._pending=null,this._limitUp="",this._limitDown="",this._limitPort=null}get _device(){return this.devices.find(e=>e.entry_id===this.selectedId)??this.devices[0]}render(){const e=this._device;if(!e)return o`<div class="card note">${this.t("overview.empty")}</div>`;const t=this._port===null?void 0:e.ports.find(s=>s.index===this._port);return o`
      ${this.devices.length>1?o`<div class="tabs">
            ${this.devices.map(s=>o`<button class="tab ${s.entry_id===e.entry_id?"active":""}" @click=${()=>this._choose(s.entry_id)}>${s.title}</button>`)}
          </div>`:d}
      <div class="grid stats">
        ${this._stat("stat.power",j(e.total_power_w))}
        ${this._stat("stat.voltage",e.voltage_v===null?"–":`${e.voltage_v} V`)}
        ${this._stat("stat.temperature",e.temperature_c===null?"–":`${e.temperature_c.toFixed(1)} °C`)}
        ${this._stat("stat.firmware",e.firmware)}
        ${this._stat("stat.cloud",e.cloud_status===null?"–":this.t(e.cloud_status?"stat.cloud_on":"stat.cloud_off"))}
      </div>
      <div class="card">
        <gp-port-grid .ports=${e.ports} .selected=${this._port} @port-select=${s=>this._port=s.detail}></gp-port-grid>
      </div>
      <div class="card detail">${t?this._portDetail(e,t):o`<span class="note">${this.t("port.hint")}</span>`}</div>
      <gp-confirm
        ?open=${this._pending!==null}
        .heading=${this.t("confirm.title")}
        .message=${this._pending?.message??""}
        .okLabel=${this.t("confirm.ok")}
        .cancelLabel=${this.t("confirm.cancel")}
        @cancel=${()=>this._pending=null}
        @confirm=${()=>{const s=this._pending?.run;this._pending=null,s?.()}}
      ></gp-confirm>
    `}_stat(e,t){return o`<div class="card stat"><div class="label">${this.t(e)}</div><div class="value">${t}</div></div>`}_choose(e){this._port=null,this.fire("select-device",e)}_portDetail(e,t){const s=i=>this.write(e.entry_id,{...i,index:t.index}),a=this.admin&&t.is_poe;return this._limitPort!==t.index&&(this._limitPort=t.index,this._limitUp=String(t.limit_up_mbps??0),this._limitDown=String(t.limit_down_mbps??0)),o`
      <h2>${this.t("port.title",{port:t.label})}</h2>
      <div class="metrics">
        <div><div class="label">${this.t("port.link")}</div><div class="value">${t.connected?z(t.speed_mbps):this.t("port.no_link")}</div></div>
        ${t.is_poe?o`<div><div class="label">${this.t("port.power")}</div><div class="value">${j(t.power_w)}</div></div>`:d}
        <div><div class="label">${this.t("port.tx")}</div><div class="value">${M(t.tx_kbps)}</div></div>
        <div><div class="label">${this.t("port.rx")}</div><div class="value">${M(t.rx_kbps)}</div></div>
      </div>
      ${t.is_poe?d:o`<p class="note">${this.t("port.uplink_note")}</p>`}
      ${t.is_poe&&!this.admin?o`<p class="note">${this.t("admin.required")}</p>`:d}
      ${t.is_poe?o`
            <div class="row">
              <span>${this.t("port.poe")}</span>
              <gp-toggle
                .checked=${t.poe_enabled===!0}
                ?disabled=${!a}
                @toggle=${i=>i.detail?s({action:"poe",value:!0}):this._ask(this.t("confirm.poe_off",{port:t.label}),()=>s({action:"poe",value:!1}))}
              ></gp-toggle>
            </div>
            <div class="row">
              <span>${this.t("port.extend")}</span>
              <gp-toggle
                .checked=${t.phy_mode==="10m_half"||t.phy_mode==="10m_full"}
                ?disabled=${!a}
                @toggle=${i=>s({action:"extend",value:i.detail})}
              ></gp-toggle>
            </div>
            <div class="row">
              <span>${this.t("port.mode")}</span>
              <select ?disabled=${!a} .value=${t.phy_mode??""} @change=${i=>s({action:"mode",value:i.target.value})}>
                ${rt.map(i=>o`<option value=${i} ?selected=${t.phy_mode===i}>${this.t(`mode.${i}`)}</option>`)}
              </select>
            </div>
            <div class="row">
              <span>${this.t("port.priority")}</span>
              <select ?disabled=${!a} @change=${i=>s({action:"priority",value:Number(i.target.value)})}>
                ${[0,1,2,3,4,5,6].map(i=>o`<option value=${i} ?selected=${t.priority===i}>${i}</option>`)}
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
              <gp-toggle .checked=${t.flow_control===!0} ?disabled=${!a} @toggle=${i=>s({action:"flow",value:i.detail})}></gp-toggle>
            </div>
            <div class="row">
              <span></span>
              <button class="btn danger" ?disabled=${!a} @click=${()=>this._ask(this.t("confirm.restart_port",{port:t.label}),()=>s({action:"restart_port"}))}>${this.t("port.restart")}</button>
            </div>
          `:d}
    `}_ask(e,t){this._pending={message:e,run:t}}};g.styles=[P,y`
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
    `];$([h({attribute:!1})],g.prototype,"devices",2);$([h()],g.prototype,"selectedId",2);$([c()],g.prototype,"_port",2);$([c()],g.prototype,"_pending",2);$([c()],g.prototype,"_limitUp",2);$([c()],g.prototype,"_limitDown",2);g=$([x("gp-device")],g);var nt=Object.defineProperty,ot=Object.getOwnPropertyDescriptor,q=(e,t,s,a)=>{for(var i=a>1?void 0:a?ot(t,s):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(a?n(t,s,i):n(i))||i);return a&&i&&nt(t,s,i),i};let C=class extends k{constructor(){super(...arguments),this.devices=[]}render(){if(!this.devices.length)return o`<div class="card note">${this.t("overview.empty")}</div>`;const e=this.devices.reduce((t,s)=>t+(s.total_power_w??0),0);return o`
      <div class="summary">
        <div>
          <div class="label">${this.t("overview.total_power")}</div>
          <div class="value big">${j(e)}</div>
        </div>
        <div>
          <div class="label">${this.t("overview.switches")}</div>
          <div class="value big">${this.devices.length}</div>
        </div>
      </div>
      <div class="grid cards">${this.devices.map(t=>this._card(t))}</div>
    `}_card(e){const t=e.ports.filter(s=>s.connected).length;return o`<div class="card" @click=${()=>this.fire("open-device",e.entry_id)}>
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
          <div class="value">${j(e.total_power_w)}</div>
        </div>
        <div>
          <div class="label">${this.t("stat.temperature")}</div>
          <div class="value">${e.temperature_c===null?"–":`${e.temperature_c.toFixed(1)} °C`}</div>
        </div>
      </div>
      <gp-port-grid compact .ports=${e.ports}></gp-port-grid>
      <div class="note" style="margin-top:8px">${this.t("overview.ports_linked",{n:t,m:e.ports.length})}</div>
    </div>`}};C.styles=[P,y`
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
    `];q([h({attribute:!1})],C.prototype,"devices",2);C=q([x("gp-overview")],C);var lt=Object.defineProperty,dt=Object.getOwnPropertyDescriptor,I=(e,t,s,a)=>{for(var i=a>1?void 0:a?dt(t,s):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(a?n(t,s,i):n(i))||i);return a&&i&&lt(t,s,i),i};const ct=[["lldp","feature.lldp","lldp"],["storm","feature.storm","storm"],["watchdog","feature.watchdog","watchdog"],["ai_auto_extend","feature.ai_auto_extend","ai_auto_extend"]];let m=class extends k{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._confirmReboot=!1,this._warn="",this._warnFor=""}get _device(){return this.devices.find(e=>e.entry_id===this.selectedId)??this.devices[0]}render(){const e=this._device;return o`<div class="grid sections">
      <div class="card">
        <h2>${this.t("settings.appearance")}</h2>
        <div class="label" style="margin-bottom:6px">${this.t("settings.palette")}</div>
        <div class="schemes">${R.map(t=>this._scheme(t.id,t.name))}</div>
        <div class="row">
          <span>${this.t("settings.mode")}</span>
          <span class="segment">
            ${["auto","dark","light"].map(t=>o`<button class="btn ${this.settings.mode===t?"primary":""}" @click=${()=>this.fire("settings-change",{mode:t})}>${this.t(`settings.mode.${t}`)}</button>`)}
          </span>
        </div>
        <div class="row">
          <span>${this.t("settings.language")}</span>
          <select @change=${t=>this.fire("settings-change",{language:t.target.value})}>
            <option value="auto" ?selected=${this.settings.language==="auto"}>${this.t("settings.language.auto")}</option>
            ${W.map(t=>o`<option value=${t} ?selected=${this.settings.language===t}>${t.toUpperCase()}</option>`)}
          </select>
        </div>
      </div>
      ${e?this._features(e):d}
    </div>`}_scheme(e,t){const s=H(e),a=e==="ha"?["#3b82f6","#ffffff","#9ca3af"]:[s.dark.bg,s.dark.accent,s.dark.magenta,s.dark.ok];return o`<button class="scheme ${this.settings.scheme===e?"active":""}" @click=${()=>this.fire("settings-change",{scheme:e})}>
      <div class="swatch">${a.map(i=>o`<span style="background:${i}"></span>`)}</div>
      <span>${t}</span>
    </button>`}_features(e){const t=(s,a)=>this.write(e.entry_id,{action:s,value:a});return this._warnFor!==e.entry_id&&(this._warnFor=e.entry_id,this._warn=String(e.settings.power_warn??0)),o`<div class="card">
        <h2>${this.t("settings.features")} · ${e.title}</h2>
        ${this.admin?d:o`<p class="note">${this.t("admin.required")}</p>`}
        ${ct.map(([s,a,i])=>o`<div class="row">
            <span>${this.t(a)}</span>
            <gp-toggle .checked=${!!e.settings[s]} ?disabled=${!this.admin} @toggle=${r=>t(i,r.detail)}></gp-toggle>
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
      ></gp-confirm>`}};m.styles=[P,y`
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
    `];I([h({attribute:!1})],m.prototype,"settings",2);I([h({attribute:!1})],m.prototype,"devices",2);I([h()],m.prototype,"selectedId",2);I([c()],m.prototype,"_confirmReboot",2);I([c()],m.prototype,"_warn",2);m=I([x("gp-settings")],m);var pt=Object.defineProperty,ht=Object.getOwnPropertyDescriptor,_=(e,t,s,a)=>{for(var i=a>1?void 0:a?ht(t,s):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(a?n(t,s,i):n(i))||i);return a&&i&&pt(t,s,i),i};const U="goalake_poe_switch",E=2,A=4094,B=16,vt=32,w=e=>[...e].sort((t,s)=>t-s),f=e=>JSON.stringify([e.enabled,[...e.vlans].sort((t,s)=>t.id-s.id).map(t=>[t.id,w(t.ports)]),w(e.trunks)]),S=e=>JSON.stringify(Object.entries(e).map(([t,s])=>[t,s.trim()]).filter(([,t])=>t).sort(([t],[s])=>t.localeCompare(s))),F=e=>({enabled:e.enabled,vlans:e.vlans.map(t=>({id:t.id,ports:[...t.ports]})),trunks:[...e.trunks],names:{...e.names}});let v=class extends k{constructor(){super(...arguments),this.devices=[],this.selectedId="",this._edit=null,this._newId="",this._problem="",this._done="",this._review=!1,this._busy=!1}get _device(){return this.devices.find(e=>e.entry_id===this.selectedId)??this.devices[0]}willUpdate(e){const t=this._device?.entry_id;e.has("selectedId")&&this._edit&&this._edit.entryId!==t&&this._discard()}render(){if(!this.admin)return o`<div class="card note">${this.t("admin.required")}</div>`;const e=this._device;return e?o`
      ${this.devices.length>1?o`<div class="tabs">
            ${this.devices.map(t=>o`<button class="tab ${t.entry_id===e.entry_id?"active":""}" @click=${()=>this._choose(t.entry_id)}>${t.title}</button>`)}
          </div>`:d}
      ${e.vlan?this._editor(e,e.vlan):o`<div class="card note">${this.t("vlan.unsupported")}</div>`}
    `:o`<div class="card note">${this.t("overview.empty")}</div>`}_choose(e){this._discard(),this.fire("select-device",e)}_discard(){this._edit=null,this._problem="",this._done="",this._review=!1,this._newId=""}_change(e,t){const s=this._edit?.base??e.vlan,a=structuredClone(this._edit?.draft??F(s));t(a);const i=f(a)===f(s)&&S(a.names)===S(s.names);this._edit=i?null:{entryId:e.entry_id,base:s,draft:a},this._problem="",this._done=""}_columns(e){return[...e.ports].sort((t,s)=>Number(t.is_poe)-Number(s.is_poe)||t.label.localeCompare(s.label,void 0,{numeric:!0}))}_portName(e){return e.is_poe?this.t("port.title",{port:e.label}):e.label}_editor(e,t){const s=this._edit?.entryId===e.entry_id?this._edit:null,a=s?.draft??F(t),i=!this._busy&&s!==null&&(f(s.base)!==f(t)||s.base.mode!==t.mode),r=t.mode!=="8021q",n=a.enabled&&(!r||s!==null);return o`
      <div class="card danger-note">
        <h2>${this.t("vlan.warning_title")}</h2>
        <ul>
          ${["vlan.warning_lockout","vlan.warning_management","vlan.warning_isolation","vlan.warning_mode"].map(l=>o`<li>${this.t(l)}</li>`)}
        </ul>
      </div>
      ${r?o`<div class="card">
            <h2>${this.t("vlan.foreign_title",{mode:this.t(`vlan.mode.${t.mode}`)})}</h2>
            <p>${this.t("vlan.foreign_text")}</p>
            ${s===null?o`<button class="btn" @click=${()=>this._change(e,l=>Object.assign(l,{enabled:!0,vlans:[],trunks:[]}))}>${this.t("vlan.foreign_replace")}</button>`:d}
          </div>`:o`<div class="card">
            <div class="row">
              <span>${this.t("vlan.enable")}</span>
              <gp-toggle .checked=${a.enabled} ?disabled=${this._busy} @toggle=${l=>this._change(e,p=>p.enabled=l.detail)}></gp-toggle>
            </div>
          </div>`}
      ${n?this._table(e,a):d}
      ${i?o`<div class="card problem" role="alert">${this.t("vlan.error.stale")}</div>`:d}
      ${this._problem?o`<div class="card problem" role="alert">${this._problem}</div>`:d}
      ${this._done?o`<div class="card done" role="status">${this._done}</div>`:d}
      ${s?o`<div class="actions">
            <button class="btn" ?disabled=${this._busy} @click=${()=>this._discard()}>${this.t("vlan.discard")}</button>
            <button class="btn primary" ?disabled=${this._busy||i} @click=${()=>this._check(e)}>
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
    `}_table(e,t){const s=this._columns(e),a=r=>t.trunks.includes(r.index),i=r=>!t.vlans.some(n=>n.ports.includes(r.index));return o`<div class="card">
      <h2>${this.t("vlan.table")}</h2>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="first">VLAN</th>
              ${s.map(r=>o`<th class=${r.is_poe?"":"uplink"} title=${this._portName(r)}>${r.label}</th>`)}
              <th></th>
            </tr>
            <tr>
              <th class="first">${this.t("vlan.port_type")}</th>
              ${s.map(r=>o`<td class=${r.is_poe?"":"uplink"}>
                  <select
                    aria-label=${`${this.t("vlan.port_type")} ${this._portName(r)}`}
                    ?disabled=${this._busy}
                    @change=${n=>this._setTrunk(e,r,n.target.value==="trunk")}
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
              <td class="first"><span class="id">1</span>${this._name(e,t,1)}</td>
              ${s.map(r=>o`<td class=${r.is_poe?"":"uplink"}>
                  <input type="checkbox" disabled .checked=${i(r)} aria-label=${`VLAN 1 ${this._portName(r)}`} />
                </td>`)}
              <td></td>
            </tr>
            ${[...t.vlans].sort((r,n)=>r.id-n.id).map(r=>o`<tr>
                  <td class="first"><span class="id">${r.id}</span>${this._name(e,t,r.id)}</td>
                  ${s.map(n=>{const l=!n.is_poe&&!a(n)&&!r.ports.includes(n.index);return o`<td class=${n.is_poe?"":"uplink"}>
                      <input
                        type="checkbox"
                        .checked=${r.ports.includes(n.index)}
                        ?disabled=${this._busy||l}
                        title=${l?this.t("vlan.uplink_locked"):""}
                        aria-label=${`VLAN ${r.id} ${this._portName(n)}`}
                        @change=${p=>this._setMember(e,r.id,n,p.target.checked)}
                      />
                    </td>`})}
                  <td>
                    <button class="btn remove" ?disabled=${this._busy} @click=${()=>this._remove(e,r.id)}>${this.t("vlan.remove")}</button>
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
          @keydown=${r=>r.key==="Enter"&&this._add(e,t)}
        />
        <button class="btn" ?disabled=${this._busy||t.vlans.length>=B} @click=${()=>this._add(e,t)}>${this.t("vlan.add")}</button>
      </div>
      <p class="note">${this.t("vlan.hint_types")}</p>
      <p class="note">${this.t("vlan.hint_vlan1")}</p>
    </div>`}_name(e,t,s){return o`<input
      class="name"
      maxlength=${vt}
      placeholder=${this.t("vlan.name")}
      aria-label=${`${this.t("vlan.name")} VLAN ${s}`}
      ?disabled=${this._busy}
      .value=${t.names[String(s)]??""}
      @input=${a=>this._change(e,i=>i.names[String(s)]=a.target.value)}
    />`}_setTrunk(e,t,s){this._change(e,a=>{if(a.trunks=a.trunks.filter(r=>r!==t.index),s){a.trunks.push(t.index);return}let i=t.is_poe?1:0;for(const r of[...a.vlans].sort((n,l)=>n.id-l.id))r.ports.includes(t.index)&&(i>0?i--:r.ports=r.ports.filter(n=>n!==t.index))})}_setMember(e,t,s,a){this._change(e,i=>{const r=!i.trunks.includes(s.index);for(const n of i.vlans)(n.id===t||a&&r)&&(n.ports=n.ports.filter(l=>l!==s.index)),n.id===t&&a&&n.ports.push(s.index)})}_add(e,t){const s=Number(this._newId);!Number.isInteger(s)||s<E||s>A?this._problem=this.t("vlan.error.invalid_id"):t.vlans.some(a=>a.id===s)?this._problem=this.t("vlan.error.duplicate_id"):t.vlans.length>=B?this._problem=this.t("vlan.error.too_many_vlans"):(this._change(e,a=>a.vlans.push({id:s,ports:[]})),this._newId="")}_remove(e,t){this._change(e,s=>{s.vlans=s.vlans.filter(a=>a.id!==t),delete s.names[String(t)]})}_summary(e,t,s){const a=this._columns(e),i=l=>a.filter(p=>l.includes(p.index)).map(p=>p.label).join(", ")||"–",r=[];t.mode!=="8021q"&&r.push(this.t("vlan.sum.replace",{mode:this.t(`vlan.mode.${t.mode}`)}));const n=t.mode==="8021q"?t:{enabled:!1,vlans:[],trunks:[]};n.enabled!==s.enabled&&r.push(this.t(s.enabled?"vlan.sum.on":"vlan.sum.off"));for(const l of s.vlans){const p=n.vlans.find(D=>D.id===l.id);p?w(p.ports).join()!==w(l.ports).join()&&r.push(this.t("vlan.sum.changed",{id:l.id,before:i(p.ports),after:i(l.ports)})):r.push(this.t("vlan.sum.added",{id:l.id,ports:i(l.ports)}))}for(const l of n.vlans)s.vlans.some(p=>p.id===l.id)||r.push(this.t("vlan.sum.removed",{id:l.id}));return w(n.trunks).join()!==w(s.trunks).join()&&r.push(this.t("vlan.sum.trunks",{before:i(n.trunks),after:i(s.trunks)})),r}_deviceChanges(e,t){return f(e)!==f(t)}_check(e){const t=this._edit;if(!(!t||t.entryId!==e.entry_id)){if(!this._deviceChanges(t.base,t.draft)){this._save();return}t.draft.enabled&&t.draft.vlans.length&&!t.draft.trunks.length?this._problem=this.t("vlan.error.no_trunk"):this._review=!0}}async _save(){const e=this._edit;if(!e||this._busy)return;const{entryId:t,base:s,draft:a}=e,i=this._deviceChanges(s,a);this._busy=!0,this._problem="";try{if(i){const r={enabled:a.enabled,vlans:a.vlans,trunks:a.trunks};await this.hass.callWS({type:`${U}/vlan/write`,entry_id:t,config:r,base:s,confirm:!0}),this._edit={entryId:t,draft:a,base:{...s,...r,mode:"8021q"}}}S(a.names)!==S(s.names)&&await this.hass.callWS({type:`${U}/vlan/names`,entry_id:t,names:a.names}),this._edit=null,this._done=this.t(i?"vlan.done":"vlan.done_names")}catch(r){const{code:n,message:l}=r??{},p=`vlan.error.${n}`,D=this.t(p);this._problem=D===p?this.t("error.write",{message:l??String(r)}):D}finally{this._busy=!1}}};v.styles=[P,y`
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
    `];_([h({attribute:!1})],v.prototype,"hass",2);_([h({attribute:!1})],v.prototype,"devices",2);_([h()],v.prototype,"selectedId",2);_([c()],v.prototype,"_edit",2);_([c()],v.prototype,"_newId",2);_([c()],v.prototype,"_problem",2);_([c()],v.prototype,"_done",2);_([c()],v.prototype,"_review",2);_([c()],v.prototype,"_busy",2);v=_([x("gp-vlan")],v);var ut=Object.defineProperty,_t=Object.getOwnPropertyDescriptor,b=(e,t,s,a)=>{for(var i=a>1?void 0:a?_t(t,s):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(a?n(t,s,i):n(i))||i);return a&&i&&ut(t,s,i),i};const N="goalake_poe_switch",G={scheme:J,mode:"auto",language:"auto",device:""};let u=class extends L{constructor(){super(...arguments),this.narrow=!1,this._devices=[],this._view="overview",this._settings={...G},this._catalogue={},this._error="",this._started=!1,this._t=(e,t)=>K(this._catalogue,e,t)}willUpdate(e){e.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start()),(e.has("hass")||e.has("_settings"))&&this._loadLanguage()}updated(){const e=this._settings,t=e.mode==="light"||e.mode==="auto"&&this.hass?.themes?.darkMode===!1;this.toggleAttribute("light",!Q(e.scheme)&&t),Y(this,e.scheme,t)}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.(),this._unsub=void 0,this._started=!1}async _start(){try{const e=await this.hass.callWS({type:`${N}/settings/get`});this._settings={...G,...e},this._unsub=await this.hass.connection.subscribeMessage(t=>{this._devices=t.devices},{type:`${N}/subscribe`})}catch(e){this._showError(this._t("error.load",{message:this._message(e)}))}}async _loadLanguage(){const e=this._settings.language==="auto"?this.hass?.language??"en":this._settings.language;this._catalogue=await Z(e)}_message(e){return e&&typeof e=="object"&&"message"in e?String(e.message):String(e)}_showError(e){this._error=e,window.clearTimeout(this._errorTimer),this._errorTimer=window.setTimeout(()=>this._error="",9e3)}_change(e){this._settings={...this._settings,...e},window.clearTimeout(this._saveTimer),this._saveTimer=window.setTimeout(()=>{this.hass.callWS({type:`${N}/settings/set`,settings:this._settings}).catch(()=>{})},400)}async _write(e,t){try{await this.hass.callWS({type:`${N}/write`,entry_id:e,...t})}catch(s){this._showError(this._t("error.write",{message:this._message(s)}))}}get _selectedId(){const e=this._settings.device;return this._devices.some(t=>t.entry_id===e)?e:this._devices[0]?.entry_id??""}render(){const e=!!this.hass?.user?.is_admin,t=[["overview","nav.overview"],["device","nav.device"],...e?[["vlan","nav.vlan"]]:[],["settings","nav.settings"]];return o`
      <header>
        ${this.narrow?o`<button class="menu" aria-label="menu" @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>☰</button>`:d}
        <span class="brand">${this._t("app.title")}</span>
        <nav>${t.map(([s,a])=>o`<button class=${this._view===s?"active":""} @click=${()=>this._view=s}>${this._t(a)}</button>`)}</nav>
      </header>
      <main
        @write=${s=>void this._write(s.detail.entry_id,s.detail.request)}
        @open-device=${s=>{this._change({device:s.detail}),this._view="device"}}
        @select-device=${s=>this._change({device:s.detail})}
        @settings-change=${s=>this._change(s.detail)}
      >
        ${this._error?o`<div class="error" role="alert">${this._error}</div>`:d}
        ${this._view==="overview"?o`<gp-overview .t=${this._t} .devices=${this._devices}></gp-overview>`:d}
        ${this._view==="device"?o`<gp-device .t=${this._t} .admin=${e} .devices=${this._devices} .selectedId=${this._selectedId}></gp-device>`:d}
        ${this._view==="vlan"?o`<gp-vlan .t=${this._t} .admin=${e} .hass=${this.hass} .devices=${this._devices} .selectedId=${this._selectedId}></gp-vlan>`:d}
        ${this._view==="settings"?o`<gp-settings .t=${this._t} .admin=${e} .settings=${this._settings} .devices=${this._devices} .selectedId=${this._selectedId}></gp-settings>`:d}
      </main>
    `}};u.styles=[X,P,y`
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
    `];b([h({attribute:!1})],u.prototype,"hass",2);b([h({type:Boolean})],u.prototype,"narrow",2);b([c()],u.prototype,"_devices",2);b([c()],u.prototype,"_view",2);b([c()],u.prototype,"_settings",2);b([c()],u.prototype,"_catalogue",2);b([c()],u.prototype,"_error",2);u=b([x("goalake-poe-switch-panel")],u);
