import { LitElement, css, html } from "lit";
import { property } from "lit/decorators.js";
import { customElement } from "../define";
import { watts } from "../format";
import type { PortInfo } from "../types";

/** Front view of the switch: PoE ports 1..n, then the uplinks. Fires `port-select` with the array index. */
@customElement("gp-port-grid")
export class GpPortGrid extends LitElement {
  @property({ attribute: false }) ports: PortInfo[] = [];
  @property({ type: Number }) selected: number | null = null;
  @property({ type: Boolean }) compact = false;
  /** Show the custom name of a port under its label (always as plain text). */
  @property({ type: Boolean, attribute: "show-names", reflect: true }) showNames = false;
  @property({ type: Boolean, reflect: true }) readonly = false;

  static styles = css`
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
      width: 24px;
      height: 23px;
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
    /* status of a port: the colour of its RJ45 jack */
    .jack {
      display: block;
      width: 24px;
      height: 21px;
    }
    .jack .body {
      fill: var(--gp-track, #132434);
      stroke: var(--gp-dim, #5d7d92);
      stroke-width: 2;
    }
    .jack .pins {
      stroke: var(--gp-dim, #5d7d92);
      stroke-width: 2;
    }
    .linked .jack .body {
      fill: var(--gp-ok, #35d67a);
      stroke: var(--gp-ok, #35d67a);
    }
    .poe-on .jack .body {
      fill: var(--gp-accent, #2ae6dc);
      stroke: var(--gp-accent, #2ae6dc);
    }
    .linked .jack .pins,
    .poe-on .jack .pins {
      stroke: var(--gp-inset, #0d1723);
    }
    .poe-off .jack .body {
      stroke: var(--gp-crit, #ff4d5e);
      stroke-width: 3;
      stroke-dasharray: 5 3;
    }
    .poe-off:not(.linked) .jack .body {
      fill: none;
    }
    .poe-off:not(.linked) .jack .pins {
      stroke: var(--gp-crit, #ff4d5e);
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
    :host([show-names]) button.port {
      min-width: 76px;
      max-width: 96px;
    }
    .name {
      font-size: 10px;
      color: var(--gp-fg, #dff2f6);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    :host([compact]) .name,
    :host([compact]) .num,
    :host([compact]) .sub {
      display: none;
    }
    :host([compact]) .jack {
      width: 18px;
      height: 16px;
      margin: auto;
    }
  `;

  private _ordered(): PortInfo[] {
    const poe = this.ports.filter((p) => p.is_poe).sort((a, b) => Number(a.label) - Number(b.label));
    const up = this.ports.filter((p) => !p.is_poe).sort((a, b) => a.label.localeCompare(b.label));
    return [...poe, ...up];
  }

  render() {
    const ordered = this._ordered();
    const firstUplink = ordered.findIndex((p) => !p.is_poe);
    return html`<div class="rack">
      ${ordered.map(
        (p, i) => html`${i === firstUplink && i > 0 ? html`<span class="gap"></span>` : ""}
          <button
            class="port ${p.connected ? "linked" : ""} ${p.is_poe && p.power_w ? "poe-on" : ""} ${p.is_poe && p.poe_enabled === false ? "poe-off" : ""} ${this.selected === p.index ? "selected" : ""}"
            title="${p.name ? `${p.label} – ${p.name}` : p.label}"
            @click=${() => !this.readonly && this.dispatchEvent(new CustomEvent("port-select", { detail: p.index }))}
          >
            <svg class="jack" viewBox="0 0 44 38" aria-hidden="true">
              <path class="body" d="M2 2H42V26H34V31H29V36H15V31H10V26H2Z" />
              <path class="pins" d="M13 5V11M17 5V11M21 5V11M25 5V11M29 5V11M33 5V11" />
            </svg>
            <span class="num">${p.label}</span>
            ${this.showNames && p.name ? html`<span class="name">${p.name}</span>` : ""}
            <span class="sub">${p.is_poe ? (p.power_w ? watts(p.power_w) : "") : p.connected ? `${p.speed_mbps}M` : ""}</span>
          </button>`,
      )}
    </div>`;
  }
}
