import { PropertyValues, css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { customElement } from "../define";
import type { DeviceInfo, Hass, PortInfo, VlanInfo } from "../types";
import { baseStyles } from "../styles";
import "../components/gp-confirm";
import "../components/gp-toggle";
import { ViewBase } from "./view-base";

const DOMAIN = "goalake_poe_switch";
// the same limits as the backend (vlan.py, vlan_names.py), which checks everything again
const MIN_ID = 2;
const MAX_ID = 4094;
const MAX_VLANS = 16;
const NAME_LENGTH = 32;

interface Draft {
  enabled: boolean;
  vlans: { id: number; ports: number[] }[];
  trunks: number[];
  names: Record<string, string>;
}

const sorted = (list: number[]) => [...list].sort((a, b) => a - b);

/** The device configuration in a comparable form (names are not part of it). */
const configKey = (c: Pick<Draft, "enabled" | "vlans" | "trunks">) =>
  JSON.stringify([c.enabled, [...c.vlans].sort((a, b) => a.id - b.id).map((v) => [v.id, sorted(v.ports)]), sorted(c.trunks)]);

const namesKey = (names: Record<string, string>) =>
  JSON.stringify(
    Object.entries(names)
      .map(([id, name]) => [id, name.trim()])
      .filter(([, name]) => name)
      .sort(([a], [b]) => a.localeCompare(b)),
  );

const draftFrom = (v: VlanInfo): Draft => ({
  enabled: v.enabled,
  vlans: v.vlans.map((x) => ({ id: x.id, ports: [...x.ports] })),
  trunks: [...v.trunks],
  names: { ...v.names },
});

/** 802.1Q editor. Administrators only (the backend enforces it). Works on a draft, one write at the end. */
@customElement("gp-vlan")
export class GpVlan extends ViewBase {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) devices: DeviceInfo[] = [];
  @property() selectedId = "";

  /** The switch state the draft started from; null while there are no unsaved changes. */
  @state() private _edit: { entryId: string; base: VlanInfo; draft: Draft } | null = null;
  @state() private _newId = "";
  @state() private _problem = "";
  @state() private _done = "";
  @state() private _review = false;
  @state() private _busy = false;

  static styles = [
    baseStyles,
    css`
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
    `,
  ];

  private get _device(): DeviceInfo | undefined {
    return this.devices.find((d) => d.entry_id === this.selectedId) ?? this.devices[0];
  }

  protected willUpdate(changed: PropertyValues): void {
    const id = this._device?.entry_id;
    // another switch was chosen: the draft belongs to the old one
    if (changed.has("selectedId") && this._edit && this._edit.entryId !== id) this._discard();
  }

  render() {
    if (!this.admin) return html`<div class="card note">${this.t("admin.required")}</div>`;
    const d = this._device;
    if (!d) return html`<div class="card note">${this.t("overview.empty")}</div>`;
    return html`
      ${this.devices.length > 1
        ? html`<div class="tabs">
            ${this.devices.map(
              (x) => html`<button class="tab ${x.entry_id === d.entry_id ? "active" : ""}" @click=${() => this._choose(x.entry_id)}>${x.title}</button>`,
            )}
          </div>`
        : nothing}
      ${d.vlan ? this._editor(d, d.vlan) : html`<div class="card note">${this.t("vlan.unsupported")}</div>`}
    `;
  }

  private _choose(entryId: string): void {
    this._discard();
    this.fire("select-device", entryId);
  }

  private _discard(): void {
    this._edit = null;
    this._problem = "";
    this._done = "";
    this._review = false;
    this._newId = "";
  }

  /** Start or continue a draft, then apply the change to it. */
  private _change(d: DeviceInfo, mutate: (draft: Draft) => void): void {
    const base = this._edit?.base ?? d.vlan!;
    const draft = structuredClone(this._edit?.draft ?? draftFrom(base));
    mutate(draft);
    const clean = configKey(draft) === configKey(base) && namesKey(draft.names) === namesKey(base.names);
    this._edit = clean ? null : { entryId: d.entry_id, base, draft };
    this._problem = "";
    this._done = "";
  }

  /** Uplinks first, then the numbered ports in the order printed on the case. */
  private _columns(d: DeviceInfo): PortInfo[] {
    return [...d.ports].sort((a, b) => Number(a.is_poe) - Number(b.is_poe) || a.label.localeCompare(b.label, undefined, { numeric: true }));
  }

  private _portName(port: PortInfo): string {
    return port.is_poe ? this.t("port.title", { port: port.label }) : port.label;
  }

  private _editor(d: DeviceInfo, current: VlanInfo) {
    const edit = this._edit?.entryId === d.entry_id ? this._edit : null;
    const draft = edit?.draft ?? draftFrom(current);
    const stale = !this._busy && edit !== null && (configKey(edit.base) !== configKey(current) || edit.base.mode !== current.mode);
    const foreign = current.mode !== "8021q";
    // the table appears once 802.1Q is (to be) switched on
    const showTable = draft.enabled && (!foreign || edit !== null);
    return html`
      <div class="card danger-note">
        <h2>${this.t("vlan.warning_title")}</h2>
        <ul>
          ${["vlan.warning_lockout", "vlan.warning_management", "vlan.warning_isolation", "vlan.warning_mode"].map((k) => html`<li>${this.t(k)}</li>`)}
        </ul>
      </div>
      ${foreign
        ? html`<div class="card">
            <h2>${this.t("vlan.foreign_title", { mode: this.t(`vlan.mode.${current.mode}`) })}</h2>
            <p>${this.t("vlan.foreign_text")}</p>
            ${edit === null
              ? html`<button class="btn" @click=${() => this._change(d, (x) => Object.assign(x, { enabled: true, vlans: [], trunks: [] }))}>${this.t("vlan.foreign_replace")}</button>`
              : nothing}
          </div>`
        : html`<div class="card">
            <div class="row">
              <span>${this.t("vlan.enable")}</span>
              <gp-toggle .checked=${draft.enabled} ?disabled=${this._busy} @toggle=${(e: CustomEvent<boolean>) => this._change(d, (x) => (x.enabled = e.detail))}></gp-toggle>
            </div>
          </div>`}
      ${showTable ? this._table(d, draft) : nothing}
      ${stale ? html`<div class="card problem" role="alert">${this.t("vlan.error.stale")}</div>` : nothing}
      ${this._problem ? html`<div class="card problem" role="alert">${this._problem}</div>` : nothing}
      ${this._done ? html`<div class="card done" role="status">${this._done}</div>` : nothing}
      ${edit
        ? html`<div class="actions">
            <button class="btn" ?disabled=${this._busy} @click=${() => this._discard()}>${this.t("vlan.discard")}</button>
            <button class="btn primary" ?disabled=${this._busy || stale} @click=${() => this._check(d)}>
              ${this._busy ? this.t("vlan.writing") : this.t("vlan.apply")}
            </button>
          </div>`
        : nothing}
      <gp-confirm
        ?open=${this._review}
        .heading=${this.t("vlan.confirm_title")}
        .message=${this.t("vlan.confirm_text")}
        .lines=${edit ? this._summary(d, edit.base, edit.draft) : []}
        .okLabel=${this.t("confirm.ok")}
        .cancelLabel=${this.t("confirm.cancel")}
        @cancel=${() => (this._review = false)}
        @confirm=${() => {
          this._review = false;
          void this._save();
        }}
      ></gp-confirm>
    `;
  }

  private _table(d: DeviceInfo, draft: Draft) {
    const ports = this._columns(d);
    const trunk = (p: PortInfo) => draft.trunks.includes(p.index);
    // like the web interface of the switch: VLAN 1 lists the ports that belong to no other VLAN
    const inDefault = (p: PortInfo) => !draft.vlans.some((v) => v.ports.includes(p.index));
    return html`<div class="card">
      <h2>${this.t("vlan.table")}</h2>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="first">VLAN</th>
              ${ports.map((p) => html`<th class=${p.is_poe ? "" : "uplink"} title=${this._portName(p)}>${p.label}</th>`)}
              <th></th>
            </tr>
            <tr>
              <th class="first">${this.t("vlan.port_type")}</th>
              ${ports.map(
                (p) => html`<td class=${p.is_poe ? "" : "uplink"}>
                  <select
                    aria-label=${`${this.t("vlan.port_type")} ${this._portName(p)}`}
                    ?disabled=${this._busy}
                    @change=${(e: Event) => this._setTrunk(d, p, (e.target as HTMLSelectElement).value === "trunk")}
                  >
                    <option value="access" .selected=${!trunk(p)}>Access</option>
                    <option value="trunk" .selected=${trunk(p)}>Trunk</option>
                  </select>
                </td>`,
              )}
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="first"><span class="id">1</span>${this._name(d, draft, 1)}</td>
              ${ports.map(
                (p) => html`<td class=${p.is_poe ? "" : "uplink"}>
                  <input type="checkbox" disabled .checked=${inDefault(p)} aria-label=${`VLAN 1 ${this._portName(p)}`} />
                </td>`,
              )}
              <td></td>
            </tr>
            ${[...draft.vlans]
              .sort((a, b) => a.id - b.id)
              .map(
                (v) => html`<tr>
                  <td class="first"><span class="id">${v.id}</span>${this._name(d, draft, v.id)}</td>
                  ${ports.map((p) => {
                    // an uplink can only be a tagged member: the switch is managed through VLAN 1
                    // (a membership made elsewhere stays removable)
                    const locked = !p.is_poe && !trunk(p) && !v.ports.includes(p.index);
                    return html`<td class=${p.is_poe ? "" : "uplink"}>
                      <input
                        type="checkbox"
                        .checked=${v.ports.includes(p.index)}
                        ?disabled=${this._busy || locked}
                        title=${locked ? this.t("vlan.uplink_locked") : ""}
                        aria-label=${`VLAN ${v.id} ${this._portName(p)}`}
                        @change=${(e: Event) => this._setMember(d, v.id, p, (e.target as HTMLInputElement).checked)}
                      />
                    </td>`;
                  })}
                  <td>
                    <button class="btn remove" ?disabled=${this._busy} @click=${() => this._remove(d, v.id)}>${this.t("vlan.remove")}</button>
                  </td>
                </tr>`,
              )}
          </tbody>
        </table>
      </div>
      <div class="add">
        <input
          type="number"
          min=${MIN_ID}
          max=${MAX_ID}
          placeholder="${MIN_ID}–${MAX_ID}"
          aria-label=${this.t("vlan.new_id")}
          .value=${this._newId}
          @input=${(e: Event) => (this._newId = (e.target as HTMLInputElement).value)}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this._add(d, draft)}
        />
        <button class="btn" ?disabled=${this._busy || draft.vlans.length >= MAX_VLANS} @click=${() => this._add(d, draft)}>${this.t("vlan.add")}</button>
      </div>
      <p class="note">${this.t("vlan.hint_types")}</p>
      <p class="note">${this.t("vlan.hint_vlan1")}</p>
    </div>`;
  }

  private _name(d: DeviceInfo, draft: Draft, id: number) {
    return html`<input
      class="name"
      maxlength=${NAME_LENGTH}
      placeholder=${this.t("vlan.name")}
      aria-label=${`${this.t("vlan.name")} VLAN ${id}`}
      ?disabled=${this._busy}
      .value=${draft.names[String(id)] ?? ""}
      @input=${(e: Event) => this._change(d, (x) => (x.names[String(id)] = (e.target as HTMLInputElement).value))}
    />`;
  }

  private _setTrunk(d: DeviceInfo, port: PortInfo, trunk: boolean): void {
    this._change(d, (x) => {
      x.trunks = x.trunks.filter((i) => i !== port.index);
      if (trunk) {
        x.trunks.push(port.index);
        return;
      }
      // access: an uplink leaves all VLANs, a numbered port keeps the first one
      let keep = port.is_poe ? 1 : 0;
      for (const v of [...x.vlans].sort((a, b) => a.id - b.id)) {
        if (!v.ports.includes(port.index)) continue;
        if (keep > 0) keep--;
        else v.ports = v.ports.filter((i) => i !== port.index);
      }
    });
  }

  private _setMember(d: DeviceInfo, id: number, port: PortInfo, member: boolean): void {
    this._change(d, (x) => {
      const access = !x.trunks.includes(port.index);
      for (const v of x.vlans) {
        // an access port belongs to one VLAN only: choosing another one moves it
        if (v.id === id || (member && access)) v.ports = v.ports.filter((i) => i !== port.index);
        if (v.id === id && member) v.ports.push(port.index);
      }
    });
  }

  private _add(d: DeviceInfo, draft: Draft): void {
    const id = Number(this._newId);
    if (!Number.isInteger(id) || id < MIN_ID || id > MAX_ID) this._problem = this.t("vlan.error.invalid_id");
    else if (draft.vlans.some((v) => v.id === id)) this._problem = this.t("vlan.error.duplicate_id");
    else if (draft.vlans.length >= MAX_VLANS) this._problem = this.t("vlan.error.too_many_vlans");
    else {
      this._change(d, (x) => x.vlans.push({ id, ports: [] }));
      this._newId = "";
    }
  }

  private _remove(d: DeviceInfo, id: number): void {
    this._change(d, (x) => {
      x.vlans = x.vlans.filter((v) => v.id !== id);
      delete x.names[String(id)];
    });
  }

  /** What will change on the switch, in words. */
  private _summary(d: DeviceInfo, base: VlanInfo, draft: Draft): string[] {
    const ports = this._columns(d);
    const list = (indexes: number[]) => ports.filter((p) => indexes.includes(p.index)).map((p) => p.label).join(", ") || "–";
    const lines: string[] = [];
    if (base.mode !== "8021q") lines.push(this.t("vlan.sum.replace", { mode: this.t(`vlan.mode.${base.mode}`) }));
    const before = base.mode === "8021q" ? base : { enabled: false, vlans: [], trunks: [] };
    if (before.enabled !== draft.enabled) lines.push(this.t(draft.enabled ? "vlan.sum.on" : "vlan.sum.off"));
    for (const v of draft.vlans) {
      const old = before.vlans.find((x) => x.id === v.id);
      if (!old) lines.push(this.t("vlan.sum.added", { id: v.id, ports: list(v.ports) }));
      else if (sorted(old.ports).join() !== sorted(v.ports).join())
        lines.push(this.t("vlan.sum.changed", { id: v.id, before: list(old.ports), after: list(v.ports) }));
    }
    for (const v of before.vlans) if (!draft.vlans.some((x) => x.id === v.id)) lines.push(this.t("vlan.sum.removed", { id: v.id }));
    if (sorted(before.trunks).join() !== sorted(draft.trunks).join())
      lines.push(this.t("vlan.sum.trunks", { before: list(before.trunks), after: list(draft.trunks) }));
    return lines;
  }

  private _deviceChanges(base: VlanInfo, draft: Draft): boolean {
    return configKey(base) !== configKey(draft);
  }

  private _check(d: DeviceInfo): void {
    const edit = this._edit;
    if (!edit || edit.entryId !== d.entry_id) return;
    if (!this._deviceChanges(edit.base, edit.draft)) {
      void this._save(); // names only: nothing is sent to the switch
      return;
    }
    if (edit.draft.enabled && edit.draft.vlans.length && !edit.draft.trunks.length) this._problem = this.t("vlan.error.no_trunk");
    else this._review = true;
  }

  private async _save(): Promise<void> {
    const edit = this._edit;
    if (!edit || this._busy) return;
    const { entryId, base, draft } = edit;
    const writes = this._deviceChanges(base, draft);
    this._busy = true;
    this._problem = "";
    try {
      if (writes) {
        const config = { enabled: draft.enabled, vlans: draft.vlans, trunks: draft.trunks };
        await this.hass.callWS({ type: `${DOMAIN}/vlan/write`, entry_id: entryId, config, base, confirm: true });
        // written: if saving the names fails now, the draft starts from the new state
        this._edit = { entryId, draft, base: { ...base, ...config, mode: "8021q" } };
      }
      if (namesKey(draft.names) !== namesKey(base.names)) {
        await this.hass.callWS({ type: `${DOMAIN}/vlan/names`, entry_id: entryId, names: draft.names });
      }
      this._edit = null;
      this._done = this.t(writes ? "vlan.done" : "vlan.done_names");
    } catch (err) {
      const { code, message } = (err ?? {}) as { code?: string; message?: string };
      const key = `vlan.error.${code}`;
      const text = this.t(key);
      this._problem = text === key ? this.t("error.write", { message: message ?? String(err) }) : text;
    } finally {
      this._busy = false;
    }
  }
}
