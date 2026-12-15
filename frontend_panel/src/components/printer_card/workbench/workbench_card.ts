import {
  mdiAirFilter,
  mdiAlertCircleOutline,
  mdiArrowDown,
  mdiArrowLeft,
  mdiArrowRight,
  mdiArrowUp,
  mdiCamera,
  mdiChevronLeft,
  mdiChevronRight,
  mdiClose,
  mdiCloudOutline,
  mdiCubeOutline,
  mdiEngineOffOutline,
  mdiFan,
  mdiFileDocumentOutline,
  mdiFullscreen,
  mdiFullscreenExit,
  mdiHome,
  mdiLan,
  mdiLightbulbOff,
  mdiLightbulbOn,
  mdiPause,
  mdiPlay,
  mdiPower,
  mdiRadiator,
  mdiRefresh,
  mdiSpeedometer,
  mdiStop,
  mdiThermometer,
  mdiThermostat,
  mdiVideo,
  mdiWaterPercent,
} from "@mdi/js";
import { CSSResult, LitElement, PropertyValues, css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { query } from "lit/decorators/query.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";

import { localize } from "../../../../localize/localize";

import { HASSDomEvent, fireEvent } from "../../../fire_event";
import { customElementIfUndef } from "../../../internal/register-custom-element";

import {
  formatDuration,
  getEntityIdByKey,
  getPrinterCameras,
  getPrinterDevices,
  getPrinterEntities,
  getPrinterEntityIdPart,
  getPrinterID,
  getPrinterImageStateUrl,
  getPrinterMAC,
  getPrinterSensorStateObj,
  getStateFloatByKey,
  getStateObjByKey,
  getStrictMatchingEntity,
  isPrintStatePrinting,
  printStateStatusColor,
  selectPrinterCamera,
  toTitleCase,
} from "../../../helpers";
import {
  AnycubicCameraChoice,
  AnycubicSpoolInfo,
  AnycubicSpoolInfoEntity,
  AnycubicWorkbenchCardConfig,
  CustomCardsWindow,
  FormChangeDetail,
  HassDevice,
  HassDeviceList,
  HassEntity,
  HassEntityInfos,
  HomeAssistant,
  LitTemplateResult,
  PrinterArtType,
  TemperatureUnit,
} from "../../../types";

import "../media_view/camera_stream.ts";
import "../multicolorbox_view/multicolorbox_modal_drying.ts";
import "../multicolorbox_view/multicolorbox_modal_spool.ts";
import "../printer_view/printer_view.ts";

const CAMERA_DOMAINS = ["camera"];
const LIGHT_DOMAINS = ["light", "switch"];
const SWITCH_DOMAINS = ["switch"];

function boolDefault(value: boolean | undefined, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function formatNumberOrDash(value: number | undefined): string {
  return typeof value === "undefined" ? "\u2014" : `${Math.round(value)}`;
}

function rgbCss(color: number[] | undefined): string {
  if (!color || color.length < 3) {
    return "rgb(150, 155, 160)";
  }
  return `rgb(${Math.round(color[0])}, ${Math.round(color[1])}, ${Math.round(color[2])})`;
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

/**
 * Slicer Next "Workbench" layout for one Anycubic printer.
 *
 * Six panels in the same arrangement as Anycubic Slicer Next: Print task and
 * Camera on the left, Control and Material Management in the middle, Device
 * Info and Axis Move on the right. Every value comes from the integration's
 * own entity keys (`translation_key`) so renamed or localized entity ids keep
 * working.
 */
@customElementIfUndef("anycubic-workbench-card")
export class AnycubicWorkbenchCard extends LitElement {
  @property()
  public hass!: HomeAssistant;

  @property()
  public config: AnycubicWorkbenchCardConfig = {};

  @query(".wb-root")
  private _root!: HTMLElement;

  @query(".wb-camera-box")
  private _cameraBox?: HTMLElement;

  @state()
  private _printers?: HassDeviceList;

  @state()
  private _language: string = "en";

  @state()
  private _selectedPrinterID?: string;

  @state()
  private _selectedPrinterDevice?: HassDevice;

  @state()
  private _printerEntities: HassEntityInfos = {};

  @state()
  private _printerEntityIdPart?: string;

  @state()
  private _cameraPick?: string;

  @state()
  private _cameraActive: boolean = false;

  @state()
  private _cameraPosterFailed: boolean = false;

  @state()
  private _previewFailed: boolean = false;

  @state()
  private _isFullscreen: boolean = false;

  @state()
  private _cancelArmed: boolean = false;

  @state()
  private _lightBusy: boolean = false;

  @state()
  private _taskDetailsOpen: boolean = false;

  @state()
  private _devicePage: number = 0;

  private _entitiesRef?: unknown;

  private _cancelTimer?: number;

  public connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("fullscreenchange", this._onFullscreenChange);
  }

  public disconnectedCallback(): void {
    document.removeEventListener("fullscreenchange", this._onFullscreenChange);
    if (typeof this._cancelTimer === "number") {
      window.clearTimeout(this._cancelTimer);
    }
    super.disconnectedCallback();
  }

  public setConfig(config: AnycubicWorkbenchCardConfig): void {
    this.config = { ...config };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async firstUpdated(): Promise<void> {
    this._printers = getPrinterDevices(this.hass);
    this._syncSelectedPrinter();
  }

  protected willUpdate(changedProperties: PropertyValues<this>): void {
    super.willUpdate(changedProperties);

    if (
      changedProperties.has("hass") &&
      this.hass.language &&
      this.hass.language !== this._language
    ) {
      this._language = this.hass.language;
    }

    if (changedProperties.has("hass") && !this._printers) {
      this._printers = getPrinterDevices(this.hass);
    }

    if (
      changedProperties.has("config") &&
      changedProperties.get("config") !== undefined
    ) {
      this._cameraPick = undefined;
      this._cameraPosterFailed = false;
      this._previewFailed = false;
      this._cameraActive = boolDefault(this.config.cameraAutoStart, false);
      this._taskDetailsOpen = false;
    }

    if (changedProperties.has("config") || changedProperties.has("hass")) {
      this._syncSelectedPrinter();
    }
  }

  private _syncSelectedPrinter(): void {
    const printers = this._printers ?? getPrinterDevices(this.hass);
    const configured = this.config.printer_id;
    const candidates = [
      configured,
      this._selectedPrinterID,
      Object.keys(printers)[0],
    ];
    const id = candidates.find(
      (candidate): candidate is string => !!candidate && candidate in printers,
    );

    const idChanged = id !== this._selectedPrinterID;
    if (!idChanged && this.hass.entities === this._entitiesRef) {
      return;
    }
    this._entitiesRef = this.hass.entities;

    const entities = id ? getPrinterEntities(this.hass, id) : {};
    if (idChanged) {
      this._selectedPrinterID = id;
      this._selectedPrinterDevice = id ? printers[id] : undefined;
      this._cameraPick = undefined;
      this._cameraActive = boolDefault(this.config.cameraAutoStart, false);
      this._cameraPosterFailed = false;
      this._previewFailed = false;
      this._cancelArmed = false;
      this._taskDetailsOpen = false;
      this._devicePage = 0;
    }

    if (
      idChanged ||
      Object.keys(entities).length !== Object.keys(this._printerEntities).length
    ) {
      this._printerEntities = entities;
      this._printerEntityIdPart = getPrinterEntityIdPart(entities);
    }
  }

  private _entityId(key: string): string | undefined {
    return getEntityIdByKey(this._printerEntities, key);
  }

  private _stateFor(entityId: string | undefined): HassEntity | undefined {
    return entityId
      ? (this.hass.states[entityId] as HassEntity | undefined)
      : undefined;
  }

  private _stateObj(key: string): HassEntity | undefined {
    return getStateObjByKey(this.hass, this._printerEntities, key);
  }

  private _float(key: string): number | undefined {
    return getStateFloatByKey(this.hass, this._printerEntities, key);
  }

  private _isOn(key: string): boolean {
    return this._stateObj(key)?.state === "on";
  }

  private _jobState(): string {
    const job = getPrinterSensorStateObj(
      this.hass,
      this._printerEntities,
      this._printerEntityIdPart,
      "job_state",
      "unknown",
    ).state.toLowerCase();
    const current = (
      this._stateObj("current_status")?.state ?? ""
    ).toLowerCase();
    const online = this._stateObj("printer_online")?.state;
    const known = (value: string): boolean =>
      !!value && value !== "unknown" && value !== "unavailable";

    if (known(job)) {
      if (
        job === "idle" &&
        known(current) &&
        current !== "idle" &&
        current !== "free"
      ) {
        return current;
      }
      return job;
    }
    if (known(current)) {
      return current;
    }
    if (online === "off") {
      return "offline";
    }
    return online === "on" ? "idle" : "unknown";
  }

  private _isPaused(): boolean {
    return this._isOn("job_is_paused") || this._jobState() === "paused";
  }

  private _jobInProgress(): boolean {
    const jobState = this._jobState();
    return (
      this._isOn("job_in_progress") ||
      isPrintStatePrinting(jobState) ||
      jobState === "busy"
    );
  }

  private _statusColor(): string {
    return printStateStatusColor(this._jobState());
  }

  private _statusText(): string {
    return toTitleCase(this._jobState());
  }

  private _pressButton(entityId: string | undefined): void {
    if (!entityId) {
      return;
    }
    void this.hass.callService("button", "press", { entity_id: entityId });
  }

  private _selectOption(entityId: string | undefined, option: string): void {
    if (!entityId) {
      return;
    }
    void this.hass.callService("select", "select_option", {
      entity_id: entityId,
      option,
    });
  }

  private _showMoreInfo(entityId: string | undefined): void {
    if (!entityId) {
      return;
    }
    fireEvent(this, "hass-more-info", { entityId });
  }

  private _toggleEntity(entityId: string | undefined): void {
    if (!entityId) {
      return;
    }
    void this.hass.callService("homeassistant", "toggle", {
      entity_id: entityId,
    });
  }

  private _onPressButtonClick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & { entityId?: string };
    this._pressButton(button.entityId);
  };

  private _onTileClick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & {
      targetEntityId?: string;
    };
    this._showMoreInfo(button.targetEntityId);
  };

  private _onStepClick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & {
      targetEntityId?: string;
      option?: string;
    };
    if (button.option) {
      this._selectOption(button.targetEntityId, button.option);
    }
  };

  private _onSpeedModeChange = (ev: Event): void => {
    const select = ev.currentTarget as HTMLSelectElement;
    this._selectOption(select.dataset.entityId, select.value);
  };

  private _onLightClick = (entityId: string | undefined): void => {
    if (!entityId || this._lightBusy) {
      return;
    }
    this._lightBusy = true;
    const reset = (): void => {
      this._lightBusy = false;
    };
    void this.hass
      .callService("homeassistant", "toggle", { entity_id: entityId })
      .then(reset, reset);
  };

  private _onCancelClick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & { entityId?: string };
    if (!button.entityId) {
      return;
    }
    if (!this._cancelArmed) {
      this._cancelArmed = true;
      if (typeof this._cancelTimer === "number") {
        window.clearTimeout(this._cancelTimer);
      }
      this._cancelTimer = window.setTimeout(() => {
        this._cancelArmed = false;
      }, 4000);
      return;
    }
    this._cancelArmed = false;
    if (typeof this._cancelTimer === "number") {
      window.clearTimeout(this._cancelTimer);
    }
    this._pressButton(button.entityId);
  };

  private _onFullscreenChange = (): void => {
    this._isFullscreen =
      !!this._cameraBox && document.fullscreenElement === this._cameraBox;
  };

  private _onPowerClick = (): void => {
    this._toggleEntity(this.config.powerEntityId);
  };

  private _onPreviewError = (): void => {
    this._previewFailed = true;
  };

  private _openTaskDetails = (): void => {
    this._taskDetailsOpen = true;
  };

  private _closeTaskDetails = (): void => {
    this._taskDetailsOpen = false;
  };

  private _stopClick = (ev: Event): void => {
    ev.stopPropagation();
  };

  private _onLightTileClick = (): void => {
    this._onLightClick(this._lightEntityId());
  };

  private _onDevicePrev = (): void => {
    this._devicePage = Math.max(0, this._devicePage - 1);
  };

  private _onDeviceNext = (): void => {
    const count = 1 + this._aceDevices().length;
    this._devicePage = Math.min(count - 1, this._devicePage + 1);
  };

  private _onDeviceDot = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & { pageIndex?: number };
    if (typeof button.pageIndex === "number") {
      this._devicePage = button.pageIndex;
    }
  };

  private _onCameraPick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & {
      cameraEntityId?: string;
    };
    if (button.cameraEntityId) {
      this._cameraPick = button.cameraEntityId;
      this._cameraPosterFailed = false;
    }
  };

  private _onCameraPosterError = (): void => {
    this._cameraPosterFailed = true;
  };

  private _onSpoolClick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & {
      boxId?: number;
      spoolIndex?: number;
      spool?: AnycubicSpoolInfo;
    };
    if (
      button.spool &&
      typeof button.boxId === "number" &&
      typeof button.spoolIndex === "number"
    ) {
      this._editSpool(button.boxId, button.spoolIndex, button.spool);
    }
  };

  private _onDryingSettingsClick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & { boxId?: number };
    if (typeof button.boxId === "number") {
      this._openDryingModal(button.boxId);
    }
  };

  private _onDryingToggleClick = (ev: Event): void => {
    const button = ev.currentTarget as HTMLElement & { boxId?: number };
    if (typeof button.boxId === "number") {
      this._toggleDrying(button.boxId);
    }
  };

  private _startCamera = (): void => {
    const choice = this._selectedCamera(
      getPrinterCameras(this.hass, this._printerEntities),
    );
    if (!choice || (choice.isCloud && !window.isSecureContext)) {
      return;
    }
    this._cameraActive = true;
  };

  private _stopCamera = (): void => {
    this._cameraActive = false;
  };

  private _toggleFullscreen = (): void => {
    const box = this._cameraBox;
    if (!box) {
      return;
    }
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void box.requestFullscreen();
    }
  };

  private _selectedCamera(
    choices: AnycubicCameraChoice[],
  ): AnycubicCameraChoice | undefined {
    if (this._cameraPick) {
      const picked = choices.find((c) => c.entity_id === this._cameraPick);
      if (picked) {
        return picked;
      }
    }
    return selectPrinterCamera(choices, this.config.cameraEntityId);
  }

  private _editSpool = (
    boxId: number,
    index: number,
    spool: AnycubicSpoolInfo,
  ): void => {
    fireEvent(this._root, "ac-mcb-modal", {
      modalOpen: true,
      box_id: boxId,
      spool_index: index,
      material_type: spool.material_type,
      color: spool.color,
    });
  };

  private _openDryingModal = (boxId: number): void => {
    fireEvent(this._root, "ac-mcbdry-modal", {
      modalOpen: true,
      box_id: boxId,
    });
  };

  private _toggleDrying(boxId: number): void {
    const prefix = boxId === 1 ? "secondary_" : "";
    const drying =
      this._stateObj(`${prefix}dry_status_is_drying`)?.state === "on";
    const buttonId = this._entityId(
      `${prefix}${drying ? "drying_stop" : "drying_start"}`,
    );
    const buttonState = this._stateFor(buttonId);
    if (buttonId && buttonState && buttonState.state !== "unavailable") {
      this._pressButton(buttonId);
    } else {
      this._openDryingModal(boxId);
    }
  }

  private _spools(boxId: number): AnycubicSpoolInfo[] {
    const prefix = boxId === 1 ? "secondary_" : "";
    const stateObj = getPrinterSensorStateObj(
      this.hass,
      this._printerEntities,
      this._printerEntityIdPart,
      `${prefix}ace_spools`,
      "inactive",
      { spool_info: [] },
    ) as AnycubicSpoolInfoEntity;
    const spoolInfo = stateObj.attributes.spool_info;
    return Array.isArray(spoolInfo) ? spoolInfo : [];
  }

  private _acePresent(boxId: number): boolean {
    const prefix = boxId === 1 ? "secondary_" : "";
    const active =
      getPrinterSensorStateObj(
        this.hass,
        this._printerEntities,
        this._printerEntityIdPart,
        `${prefix}ace_spools`,
        "inactive",
      ).state === "active";
    return active || this._spools(boxId).length > 0;
  }

  private _lightEntityId(): string | undefined {
    return this._entityId("printer_light") ?? this.config.lightEntityId;
  }

  private _formatEta(): string {
    const raw = this._stateObj("job_eta")?.state;
    if (!raw || raw === "unknown" || raw === "unavailable") {
      return "--";
    }
    const date = new Date(raw);
    if (isNaN(date.getTime())) {
      return raw;
    }
    const use24 = boolDefault(this.config.use_24hr, true);
    const datePart = `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
    if (use24) {
      return `${datePart} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
    }
    const hour12 = date.getHours() % 12 || 12;
    const suffix = date.getHours() >= 12 ? "PM" : "AM";
    return `${datePart} ${hour12}:${pad2(date.getMinutes())} ${suffix}`;
  }

  private _formatRemaining(): string {
    const minutes = this._float("job_time_remaining");
    return typeof minutes === "undefined"
      ? "--"
      : formatDuration(minutes * 60, false);
  }

  private _unitFor(...keys: string[]): string {
    for (const key of keys) {
      const unit = this._stateObj(key)?.attributes.unit_of_measurement;
      if (unit) {
        return unit;
      }
    }
    return "\u00b0C";
  }

  private _formatTemp(key: string): string {
    const value = this._float(key);
    if (typeof value === "undefined") {
      return "\u2014";
    }
    const rounded = boolDefault(this.config.round, true)
      ? Math.round(value)
      : value;
    return `${rounded}${this._unitFor(key)}`;
  }

  private _targetTemp(key: string, setterKey: string): string {
    const target = this._float(key) ?? this._float(setterKey);
    if (typeof target === "undefined") {
      return "\u2014";
    }
    const rounded = boolDefault(this.config.round, true)
      ? Math.round(target)
      : target;
    return `${rounded}${this._unitFor(key, setterKey)}`;
  }

  private _formatPercent(key: string): string {
    const value = this._float(key);
    return typeof value === "undefined" ? "\u2014" : `${Math.round(value)}%`;
  }

  private _panel(
    area: string,
    titleKey: string,
    content: LitTemplateResult,
    action?: LitTemplateResult,
  ): LitTemplateResult {
    return html`
      <section class="wb-panel wb-panel-${area}">
        <div class="wb-panel-head">
          <h3 class="wb-panel-title">
            ${localize(`card.workbench.panels.${titleKey}`, this._language)}
          </h3>
          ${action ?? nothing}
        </div>
        <div class="wb-panel-body">${content}</div>
      </section>
    `;
  }

  render(): LitTemplateResult {
    if (!this._selectedPrinterID) {
      return html`
        <ha-card class="wb-card">
          <div class="wb-root">
            <div class="wb-empty">
              ${localize("card.workbench.no_printer", this._language)}
            </div>
          </div>
        </ha-card>
      `;
    }

    const showPrintTask = boolDefault(this.config.showPrintTask, true);
    const showControl = boolDefault(this.config.showControl, true);
    const showDeviceInfo = boolDefault(this.config.showDeviceInfo, true);
    const showCamera = boolDefault(this.config.showCamera, true);
    const showMaterial = boolDefault(this.config.showMaterial, true);
    const showAxisMove = boolDefault(this.config.showAxisMove, true);

    return html`
      <ha-card class="wb-card">
        <div class="wb-root">
          ${this._renderHeader()}
          <div class="wb-grid">
            ${showPrintTask ? this._renderPrintTask() : nothing}
            ${showControl ? this._renderControl() : nothing}
            ${showDeviceInfo ? this._renderDeviceInfo() : nothing}
            ${showCamera && !this.config.noCamera
              ? this._renderCamera()
              : nothing}
            ${showMaterial ? this._renderMaterial() : nothing}
            ${showAxisMove ? this._renderAxisMove() : nothing}
          </div>
          <anycubic-printercard-multicolorbox_modal_spool
            .hass=${this.hass}
            .language=${this._language}
            .selectedPrinterDevice=${this._selectedPrinterDevice}
            .slotColors=${this.config.slotColors}
          ></anycubic-printercard-multicolorbox_modal_spool>
          <anycubic-printercard-multicolorbox_modal_drying
            .hass=${this.hass}
            .language=${this._language}
            .selectedPrinterDevice=${this._selectedPrinterDevice}
            .printerEntities=${this._printerEntities}
            .printerEntityIdPart=${this._printerEntityIdPart}
          ></anycubic-printercard-multicolorbox_modal_drying>
          ${this._taskDetailsOpen ? this._renderTaskDetails() : nothing}
        </div>
      </ha-card>
    `;
  }

  private _renderHeader(): LitTemplateResult {
    return html`
      <div class="wb-header">
        <div class="wb-header-identity">
          <span
            class="wb-status-dot"
            style=${styleMap({ "background-color": this._statusColor() })}
          ></span>
          <span class="wb-header-name">
            ${this._selectedPrinterDevice?.name ?? "Anycubic printer"}
          </span>
          <span class="wb-header-state">${this._statusText()}</span>
        </div>
        <div class="wb-header-actions">
          ${this.config.powerEntityId
            ? html`
                <button
                  class="wb-icon-button"
                  type="button"
                  title=${localize("card.workbench.power", this._language)}
                  aria-label=${localize("card.workbench.power", this._language)}
                  @click=${this._onPowerClick}
                >
                  <ha-svg-icon .path=${mdiPower}></ha-svg-icon>
                </button>
              `
            : nothing}
        </div>
      </div>
    `;
  }

  private _renderPrintTask(): LitTemplateResult {
    const jobNameRaw = getPrinterSensorStateObj(
      this.hass,
      this._printerEntities,
      this._printerEntityIdPart,
      "job_name",
      "",
    ).state;
    const hasJob =
      !!jobNameRaw && jobNameRaw !== "unavailable" && jobNameRaw !== "unknown";
    const jobName = hasJob ? jobNameRaw : "";
    const progress = this._float("job_progress");
    const progressPct =
      typeof progress === "number" && isFinite(progress)
        ? Math.max(0, Math.min(100, progress))
        : 0;
    const currentLayer = this._float("job_current_layer");
    const totalLayers = this._float("job_total_layers");
    const active = this._jobInProgress();
    const paused = this._isPaused();
    const previewUrl = getPrinterImageStateUrl(
      this.hass,
      this._printerEntities,
      this._printerEntityIdPart,
      "job_preview",
    );
    const showPreview = !!previewUrl && !this._previewFailed;
    const pauseKey = paused ? "resume_print" : "pause_print";
    const pauseLabel = paused
      ? localize("card.workbench.print_task.resume", this._language)
      : localize("card.workbench.print_task.pause", this._language);
    const stopLabel = this._cancelArmed
      ? localize("card.workbench.print_task.confirm_stop", this._language)
      : localize("card.workbench.print_task.stop", this._language);

    const content = html`
      <div class="wb-task-head">
        <div class="wb-task-thumb">
          ${showPreview
            ? html`<img
                src=${previewUrl}
                alt=${localize(
                  "card.workbench.camera.preview_alt",
                  this._language,
                )}
                @error=${this._onPreviewError}
              />`
            : html`<ha-svg-icon .path=${mdiCubeOutline}></ha-svg-icon>`}
        </div>
        <div class="wb-task-info">
          <div class="wb-task-name">
            ${hasJob
              ? jobName
              : localize("card.workbench.print_task.no_job", this._language)}
          </div>
          <div class="wb-task-meta">
            <div class="wb-meta">
              <span class="wb-meta-label"
                >${localize(
                  "card.workbench.print_task.layers",
                  this._language,
                )}</span
              >
              <span class="wb-meta-value"
                >${typeof currentLayer === "number"
                  ? Math.round(currentLayer)
                  : "--"}
                /
                ${typeof totalLayers === "number"
                  ? Math.round(totalLayers)
                  : "--"}</span
              >
            </div>
            <div class="wb-meta">
              <span class="wb-meta-label"
                >${localize(
                  "card.workbench.print_task.remaining",
                  this._language,
                )}</span
              >
              <span class="wb-meta-value">${this._formatRemaining()}</span>
            </div>
            <div class="wb-meta">
              <span class="wb-meta-label"
                >${localize(
                  "card.workbench.print_task.eta",
                  this._language,
                )}</span
              >
              <span class="wb-meta-value">${this._formatEta()}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="wb-task-progress">
        <div class="wb-task-status-row">
          <span class="wb-task-state">${this._statusText()}…</span>
        </div>
        <div class="wb-progress-track">
          <div
            class="wb-progress-fill"
            style=${styleMap({ width: `${progressPct}%` })}
          ></div>
        </div>
        <div class="wb-task-footer">
          <span class="wb-task-pct">${Math.round(progressPct)}%</span>
          <div class="wb-task-actions">
            ${active
              ? html`
                  <button
                    class="wb-action-btn wb-action-accent"
                    type="button"
                    .disabled=${!this._entityId(pauseKey)}
                    .entityId=${this._entityId(pauseKey)}
                    @click=${this._onPressButtonClick}
                  >
                    <ha-svg-icon
                      .path=${paused ? mdiPlay : mdiPause}
                    ></ha-svg-icon>
                    <span>${pauseLabel}</span>
                  </button>
                  <button
                    class="wb-action-btn wb-action-danger ${classMap({
                      "wb-action-armed": this._cancelArmed,
                    })}"
                    type="button"
                    .disabled=${!this._entityId("cancel_print")}
                    .entityId=${this._entityId("cancel_print")}
                    @click=${this._onCancelClick}
                  >
                    <ha-svg-icon .path=${mdiStop}></ha-svg-icon>
                    <span>${stopLabel}</span>
                  </button>
                `
              : nothing}
          </div>
        </div>
      </div>
    `;

    const detailsAction = html`
      <button
        class="wb-panel-action"
        type="button"
        title=${localize("card.workbench.task_details.title", this._language)}
        aria-label=${localize(
          "card.workbench.task_details.title",
          this._language,
        )}
        @click=${this._openTaskDetails}
      >
        <ha-svg-icon .path=${mdiChevronRight}></ha-svg-icon>
      </button>
    `;

    return this._panel("print", "print_task", content, detailsAction);
  }

  private _attr(
    attrs: Record<string, unknown>,
    key: string,
  ): string | number | undefined {
    const value = attrs[key];
    if (typeof value === "string" && value.length) {
      return value;
    }
    if (typeof value === "number" && isFinite(value)) {
      return value;
    }
    return undefined;
  }

  private _attrNumber(
    attrs: Record<string, unknown>,
    key: string,
  ): number | undefined {
    const value = attrs[key];
    if (typeof value === "number" && isFinite(value)) {
      return value;
    }
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value.replace("%", "").replace("mm", "").trim());
      return isNaN(parsed) ? undefined : parsed;
    }
    return undefined;
  }

  private _detailRow(
    label: string,
    value?: string,
  ): LitTemplateResult | typeof nothing {
    return value
      ? html`<div class="wb-detail-row">
          <span>${label}</span><span>${value}</span>
        </div>`
      : nothing;
  }

  private _renderTaskDetails(): LitTemplateResult {
    const jobNameRaw = getPrinterSensorStateObj(
      this.hass,
      this._printerEntities,
      this._printerEntityIdPart,
      "job_name",
      "",
    ).state;
    const hasJob =
      !!jobNameRaw && jobNameRaw !== "unavailable" && jobNameRaw !== "unknown";
    const attrs = (this._stateObj("job_name")?.attributes ?? {}) as Record<
      string,
      unknown
    >;
    const fileNameAttr = this._attr(attrs, "file_name");
    const title =
      typeof fileNameAttr === "string"
        ? fileNameAttr
        : hasJob
          ? jobNameRaw
          : localize("card.workbench.print_task.no_job", this._language);

    const progress = this._float("job_progress");
    const progressPct =
      typeof progress === "number" && isFinite(progress)
        ? Math.max(0, Math.min(100, progress))
        : 0;
    const currentLayer = this._float("job_current_layer");
    const totalLayers = this._float("job_total_layers");

    // File information
    const sizeRaw = attrs.model_size_mm;
    let dimensions: string | undefined;
    if (Array.isArray(sizeRaw) && sizeRaw.length >= 3) {
      const parts = sizeRaw.slice(0, 3).map((v) => Number(v));
      if (parts.every((v) => !isNaN(v))) {
        dimensions = `${parts.map((v) => Number(v.toFixed(2))).join(" × ")} mm`;
      }
    }
    const totalMinutes = this._attrNumber(attrs, "print_total_time_minutes");
    const estimatedTime =
      typeof totalMinutes === "number"
        ? formatDuration(totalMinutes * 60, false)
        : typeof this._attr(attrs, "print_total_time_dhm") === "string"
          ? String(this._attr(attrs, "print_total_time_dhm"))
          : this._formatRemaining();

    const estimatedMm = this._attrNumber(attrs, "estimated_filament");
    const suppliesMm =
      estimatedMm ?? this._attrNumber(attrs, "print_supplies_usage");
    let estimatedConsumption: string | undefined;
    if (typeof suppliesMm === "number") {
      const grams = suppliesMm * 0.002982;
      estimatedConsumption = `${Math.round(suppliesMm)} mm (≈ ${grams.toFixed(1)} g)`;
    }

    const filamentTypesRaw = attrs.filament_types;
    const filamentTypes = Array.isArray(filamentTypesRaw)
      ? filamentTypesRaw.map((v) => String(v)).filter((v) => v.length > 0)
      : [];
    const chips: LitTemplateResult[] = filamentTypes.map((type) => {
      const grams =
        filamentTypes.length === 1 && typeof suppliesMm === "number"
          ? ` | ${(suppliesMm * 0.002982).toFixed(1)} g`
          : "";
      return html`<span class="wb-filament-chip">${type}${grams}</span>`;
    });

    // Parameters
    const layerHeight = this._attr(attrs, "layer_height");
    const infill = this._attr(attrs, "fill_density");
    const brim = this._attr(attrs, "brim_type");
    const slicer = this._attr(attrs, "slicer");
    const printerProfile = this._attr(attrs, "printer_profile");
    const bedTemp = this._attrNumber(attrs, "bed_temperature");
    const nozzleTemp = this._attrNumber(attrs, "nozzle_temperature");
    const travelSpeed = this._attrNumber(attrs, "travel_speed");
    const fanSpeed = this._float("fan_speed_pct");
    const printSpeed = this._float("print_speed_pct");

    const basicRows = [
      this._detailRow(
        localize("card.workbench.task_details.layer_height", this._language),
        layerHeight !== undefined ? `${layerHeight} mm` : undefined,
      ),
      this._detailRow(
        localize("card.workbench.task_details.infill", this._language),
        infill !== undefined
          ? /%$/.test(String(infill))
            ? String(infill)
            : `${String(infill)}%`
          : undefined,
      ),
      this._detailRow(
        localize("card.workbench.task_details.brim_type", this._language),
        brim !== undefined ? String(brim) : undefined,
      ),
      this._detailRow(
        localize("card.workbench.task_details.slicer", this._language),
        slicer !== undefined ? String(slicer) : undefined,
      ),
      this._detailRow(
        localize("card.workbench.task_details.printer_profile", this._language),
        printerProfile !== undefined ? String(printerProfile) : undefined,
      ),
    ].filter((row) => row !== nothing);

    const tempRows = [
      this._detailRow(
        localize("card.workbench.task_details.hotbed", this._language),
        typeof bedTemp === "number" ? `${Math.round(bedTemp)}°C` : undefined,
      ),
      this._detailRow(
        localize("card.workbench.task_details.nozzle", this._language),
        typeof nozzleTemp === "number"
          ? `${Math.round(nozzleTemp)}°C`
          : undefined,
      ),
      this._detailRow(
        localize("card.workbench.task_details.cooling_fan", this._language),
        typeof fanSpeed === "number" ? `${Math.round(fanSpeed)}%` : undefined,
      ),
    ].filter((row) => row !== nothing);

    const speedRows = [
      this._detailRow(
        localize("card.workbench.task_details.travel_speed", this._language),
        typeof travelSpeed === "number"
          ? `${Math.round(travelSpeed)} mm/s`
          : undefined,
      ),
      this._detailRow(
        localize("card.workbench.task_details.print_speed", this._language),
        typeof printSpeed === "number"
          ? `${Math.round(printSpeed)}%`
          : undefined,
      ),
    ].filter((row) => row !== nothing);

    const hasParameters =
      basicRows.length > 0 || tempRows.length > 0 || speedRows.length > 0;

    const content = html`
      <div class="wb-modal-backdrop" @click=${this._closeTaskDetails}>
        <div
          class="wb-modal"
          role="dialog"
          aria-modal="true"
          @click=${this._stopClick}
        >
          <div class="wb-modal-head">
            <span
              >${localize(
                "card.workbench.task_details.title",
                this._language,
              )}</span
            >
            <button
              class="wb-modal-close"
              type="button"
              aria-label=${localize(
                "card.workbench.task_details.close",
                this._language,
              )}
              @click=${this._closeTaskDetails}
            >
              <ha-svg-icon .path=${mdiClose}></ha-svg-icon>
            </button>
          </div>
          <div class="wb-modal-grid">
            <div class="wb-modal-col">
              <div class="wb-detail-job">
                <div class="wb-detail-file">
                  <ha-svg-icon .path=${mdiFileDocumentOutline}></ha-svg-icon>
                  <span>${title}</span>
                </div>
                <div class="wb-detail-job-meta">
                  <div class="wb-meta">
                    <span class="wb-meta-label"
                      >${localize(
                        "card.workbench.print_task.layers",
                        this._language,
                      )}</span
                    >
                    <span class="wb-meta-value"
                      >${typeof currentLayer === "number"
                        ? Math.round(currentLayer)
                        : "--"}
                      /
                      ${typeof totalLayers === "number"
                        ? Math.round(totalLayers)
                        : "--"}</span
                    >
                  </div>
                  <div class="wb-meta">
                    <span class="wb-meta-label"
                      >${localize(
                        "card.workbench.print_task.remaining",
                        this._language,
                      )}</span
                    >
                    <span class="wb-meta-value"
                      >${this._formatRemaining()}</span
                    >
                  </div>
                  <div class="wb-meta">
                    <span class="wb-meta-label"
                      >${localize(
                        "card.workbench.print_task.eta",
                        this._language,
                      )}</span
                    >
                    <span class="wb-meta-value">${this._formatEta()}</span>
                  </div>
                </div>
                <div class="wb-task-progress">
                  <div class="wb-task-status-row">
                    <span class="wb-task-state">${this._statusText()}…</span>
                  </div>
                  <div class="wb-progress-track">
                    <div
                      class="wb-progress-fill"
                      style=${styleMap({ width: `${progressPct}%` })}
                    ></div>
                  </div>
                  <div class="wb-task-footer">
                    <span class="wb-task-pct">${Math.round(progressPct)}%</span>
                  </div>
                </div>
              </div>

              <div class="wb-detail-box">
                <div class="wb-detail-title">
                  <ha-svg-icon .path=${mdiFileDocumentOutline}></ha-svg-icon>
                  <span
                    >${localize(
                      "card.workbench.task_details.file_information",
                      this._language,
                    )}</span
                  >
                </div>
                ${this._detailRow(
                  localize(
                    "card.workbench.task_details.dimensions",
                    this._language,
                  ),
                  dimensions,
                )}
                ${this._detailRow(
                  localize(
                    "card.workbench.task_details.layers",
                    this._language,
                  ),
                  typeof totalLayers === "number"
                    ? String(Math.round(totalLayers))
                    : undefined,
                )}
                ${this._detailRow(
                  localize(
                    "card.workbench.task_details.estimated_time",
                    this._language,
                  ),
                  estimatedTime,
                )}
                ${this._detailRow(
                  localize(
                    "card.workbench.task_details.estimated_consumption",
                    this._language,
                  ),
                  estimatedConsumption,
                )}
                ${chips.length
                  ? html`<div class="wb-filament-chips">${chips}</div>`
                  : nothing}
              </div>
            </div>

            <div class="wb-detail-box">
              <div class="wb-detail-title">
                <ha-svg-icon .path=${mdiFileDocumentOutline}></ha-svg-icon>
                <span
                  >${localize(
                    "card.workbench.task_details.parameters",
                    this._language,
                  )}</span
                >
              </div>
              ${hasParameters
                ? html`
                    ${basicRows.length
                      ? html`<div class="wb-detail-group">
                          <div class="wb-detail-group-title">
                            ${localize(
                              "card.workbench.task_details.basic",
                              this._language,
                            )}
                          </div>
                          ${basicRows}
                        </div>`
                      : nothing}
                    ${tempRows.length
                      ? html`<div class="wb-detail-group">
                          <div class="wb-detail-group-title">
                            ${localize(
                              "card.workbench.task_details.temperature",
                              this._language,
                            )}
                          </div>
                          ${tempRows}
                        </div>`
                      : nothing}
                    ${speedRows.length
                      ? html`<div class="wb-detail-group">
                          <div class="wb-detail-group-title">
                            ${localize(
                              "card.workbench.task_details.speed",
                              this._language,
                            )}
                          </div>
                          ${speedRows}
                        </div>`
                      : nothing}
                  `
                : html`<p class="wb-hint">
                    ${localize(
                      "card.workbench.task_details.no_details",
                      this._language,
                    )}
                  </p>`}
            </div>
          </div>
        </div>
      </div>
    `;

    return content;
  }

  private _renderTile(
    icon: string,
    label: string,
    value: string,
    options: {
      targetEntityId?: string;
      disabled?: boolean;
      wide?: boolean;
      active?: boolean;
    } = {},
  ): LitTemplateResult {
    const clickable = !!options.targetEntityId && !options.disabled;
    const classes = classMap({
      "wb-tile-wide": !!options.wide,
      "wb-tile-clickable": clickable,
      "wb-tile-active": !!options.active,
    });
    return html`
      <button
        class="wb-tile ${classes}"
        type="button"
        .disabled=${!clickable}
        .targetEntityId=${options.targetEntityId}
        @click=${this._onTileClick}
      >
        <span class="wb-tile-top">
          <ha-svg-icon .path=${icon}></ha-svg-icon>
          <span class="wb-tile-label">${label}</span>
        </span>
        <span class="wb-tile-value">${value}</span>
      </button>
    `;
  }

  private _renderControl(): LitTemplateResult {
    const nozzleSetter = this._entityId("set_target_nozzle_temp");
    const bedSetter = this._entityId("set_target_hotbed_temp");
    const lightId = this._lightEntityId();
    const lightState = this._stateFor(lightId);
    const lightOn = lightState?.state === "on";
    const lightAvailable =
      !!lightId && !!lightState && lightState.state !== "unavailable";

    const nozzleValue = `${this._formatTemp(
      "curr_nozzle_temp",
    )} / ${this._targetTemp("target_nozzle_temp", "set_target_nozzle_temp")}`;
    const hotbedValue = `${this._formatTemp(
      "curr_hotbed_temp",
    )} / ${this._targetTemp("target_hotbed_temp", "set_target_hotbed_temp")}`;

    const speedId = this._entityId("set_speed_mode");
    const speedState = this._stateFor(speedId);
    const speedOptions =
      (speedState?.attributes.options as string[] | undefined) ?? [];
    const speedValue = speedState?.state;
    const speedAvailable =
      !!speedId &&
      !!speedState &&
      speedState.state !== "unavailable" &&
      speedOptions.length > 0;

    const content = html`
      <div class="wb-control-grid">
        ${this._renderTile(
          mdiThermostat,
          localize("card.workbench.control.nozzle", this._language),
          nozzleValue,
          {
            targetEntityId: nozzleSetter ?? this._entityId("curr_nozzle_temp"),
          },
        )}
        ${this._renderTile(
          mdiThermometer,
          localize("card.workbench.control.hotbed", this._language),
          hotbedValue,
          {
            targetEntityId: bedSetter ?? this._entityId("curr_hotbed_temp"),
          },
        )}
        <button
          class="wb-tile wb-tile-clickable ${classMap({
            "wb-tile-active": lightOn,
          })}"
          type="button"
          .disabled=${!lightAvailable || this._lightBusy}
          @click=${this._onLightTileClick}
        >
          <span class="wb-tile-top">
            <ha-svg-icon
              .path=${lightOn ? mdiLightbulbOn : mdiLightbulbOff}
            ></ha-svg-icon>
            <span class="wb-tile-label"
              >${localize(
                "card.workbench.control.box_light",
                this._language,
              )}</span
            >
          </span>
          <span class="wb-tile-toggle">
            <span class="wb-tile-value"
              >${lightOn
                ? localize("card.workbench.control.on", this._language)
                : localize("card.workbench.control.off", this._language)}</span
            >
            <span class="wb-switch ${classMap({ on: lightOn })}"
              ><span class="wb-switch-knob"></span
            ></span>
          </span>
        </button>
        ${this._renderTile(
          mdiFan,
          localize("card.workbench.control.model_fan", this._language),
          this._formatPercent("fan_speed_pct"),
          {
            targetEntityId: this._entityId("set_fan_speed_pct"),
          },
        )}
        ${this._renderTile(
          mdiAirFilter,
          localize("card.workbench.control.aux_fan", this._language),
          this._formatPercent("aux_fan_speed_pct"),
          {
            targetEntityId: this._entityId("set_aux_fan_speed_pct"),
          },
        )}
        ${this._renderTile(
          mdiFan,
          localize("card.workbench.control.circulation", this._language),
          this._formatPercent("box_fan_level"),
          {
            targetEntityId: this._entityId("set_box_fan_level"),
          },
        )}
        ${this._renderTile(
          mdiThermometer,
          localize("card.workbench.control.chamber", this._language),
          this._formatTemp("chamber_temperature"),
        )}
        <div class="wb-tile wb-tile-wide wb-speed-tile">
          <span class="wb-tile-top">
            <ha-svg-icon .path=${mdiSpeedometer}></ha-svg-icon>
            <span class="wb-tile-label"
              >${localize(
                "card.workbench.control.speed_mode",
                this._language,
              )}</span
            >
          </span>
          <select
            class="wb-speed-select"
            data-entity-id=${speedId ?? ""}
            .disabled=${!speedAvailable}
            .value=${speedAvailable ? (speedValue ?? "") : ""}
            @change=${this._onSpeedModeChange}
          >
            ${speedAvailable
              ? speedOptions.map(
                  (option) => html`
                    <option value=${option} .selected=${option === speedValue}>
                      ${option}
                    </option>
                  `,
                )
              : html`<option value="" .selected=${true}>
                  ${speedValue &&
                  speedValue !== "unknown" &&
                  speedValue !== "unavailable"
                    ? speedValue
                    : "\u2014"}
                </option>`}
          </select>
        </div>
      </div>
    `;

    return this._panel("control", "control", content);
  }

  private _aceDevices(): { device: HassDevice; boxId: number }[] {
    const children = Object.values(this.hass.devices).filter(
      (device) =>
        device.via_device_id === this._selectedPrinterID &&
        device.manufacturer === "Anycubic",
    );
    return children
      .map((device) => {
        let boxId = 0;
        for (const info of Object.values(this._printerEntities)) {
          if (
            info.device_id === device.id &&
            info.translation_key === "secondary_ace_spools"
          ) {
            boxId = 1;
          }
        }
        return { device, boxId };
      })
      .sort((a, b) => a.boxId - b.boxId);
  }

  private _renderAceArt(boxId: number): LitTemplateResult {
    const spools = this._spools(boxId);
    const colors = [0, 1, 2, 3].map((index) =>
      spools[index] ? rgbCss(spools[index].color) : "#3b3e43",
    );
    return html`
      <svg class="wb-ace-art" viewBox="0 0 132 96" role="img" aria-label="ACE">
        <rect
          x="4"
          y="24"
          width="124"
          height="66"
          rx="10"
          fill="#2b2e33"
          stroke="#4c5157"
          stroke-width="1.5"
        />
        <rect x="10" y="10" width="112" height="20" rx="7" fill="#d7dbdf" />
        <rect x="16" y="15" width="100" height="5" rx="2.5" fill="#8d9399" />
        <rect x="12" y="34" width="108" height="34" rx="6" fill="#1f2226" />
        <circle
          cx="29"
          cy="51"
          r="11"
          fill=${colors[0]}
          stroke="#111"
          stroke-width="3"
        />
        <circle
          cx="53"
          cy="51"
          r="11"
          fill=${colors[1]}
          stroke="#111"
          stroke-width="3"
        />
        <circle
          cx="77"
          cy="51"
          r="11"
          fill=${colors[2]}
          stroke="#111"
          stroke-width="3"
        />
        <circle
          cx="101"
          cy="51"
          r="11"
          fill=${colors[3]}
          stroke="#111"
          stroke-width="3"
        />
        <circle cx="29" cy="51" r="3.5" fill="#1f2226" />
        <circle cx="53" cy="51" r="3.5" fill="#1f2226" />
        <circle cx="77" cy="51" r="3.5" fill="#1f2226" />
        <circle cx="101" cy="51" r="3.5" fill="#1f2226" />
        <rect x="44" y="76" width="44" height="6" rx="3" fill="#15171a" />
      </svg>
    `;
  }

  private _renderPrinterInfoPage(): LitTemplateResult {
    const device = this._selectedPrinterDevice;
    const serial = getPrinterID(device);
    const mac = getPrinterMAC(device);
    const firmware = device?.sw_version;
    const updateEntity = getStrictMatchingEntity(
      this._printerEntities,
      this._printerEntityIdPart,
      "update",
      "fw_version",
    );
    const updateAvailable =
      this._stateFor(updateEntity?.entity_id)?.state === "on";
    const firmwareText = firmware
      ? /^v/i.test(firmware)
        ? firmware
        : `V${firmware}`
      : "\u2014";

    return html`
      <div class="wb-device-top">
        <div class="wb-device-art">
          <anycubic-printercard-printer_view
            .hass=${this.hass}
            .printerEntities=${this._printerEntities}
            .printerEntityIdPart=${this._printerEntityIdPart}
            .scaleFactor=${0.8}
            .printerArt=${this.config.printerArt ?? PrinterArtType.Auto}
          ></anycubic-printercard-printer_view>
        </div>
        <div class="wb-device-summary">
          <div class="wb-device-name">
            ${device?.name ?? localize("card.workbench.title", this._language)}
          </div>
          <span class="wb-status-pill">
            <span
              class="wb-status-dot"
              style=${styleMap({ "background-color": this._statusColor() })}
            ></span>
            ${this._statusText()}
          </span>
          ${updateAvailable
            ? html`<span class="wb-update-badge"
                >${localize(
                  "card.workbench.device_info.update_available",
                  this._language,
                )}</span
              >`
            : nothing}
          ${typeof mac === "string" && mac
            ? html`<span class="wb-device-mac">${mac}</span>`
            : nothing}
        </div>
      </div>
      <div class="wb-device-rows">
        <div class="wb-kv">
          <span
            >${localize(
              "card.workbench.device_info.model",
              this._language,
            )}</span
          >
          <span>${device?.model ?? "\u2014"}</span>
        </div>
        <div class="wb-kv">
          <span
            >${localize(
              "card.workbench.device_info.serial",
              this._language,
            )}</span
          >
          <span>${serial ?? "\u2014"}</span>
        </div>
        <div class="wb-kv">
          <span
            >${localize(
              "card.workbench.device_info.firmware",
              this._language,
            )}</span
          >
          <span>${firmwareText}</span>
        </div>
      </div>
    `;
  }

  private _renderAceInfoPage(
    device: HassDevice,
    boxId: number,
  ): LitTemplateResult {
    const prefix = boxId === 1 ? "secondary_" : "";
    const temp = this._float(`${prefix}ace_current_temperature`);
    const humidity = this._float(`${prefix}ace_humidity`);
    const drying =
      this._stateObj(`${prefix}dry_status_is_drying`)?.state === "on";
    const firmware = device.sw_version;

    return html`
      <div class="wb-device-top">
        <div class="wb-device-art">${this._renderAceArt(boxId)}</div>
        <div class="wb-device-summary">
          <div class="wb-device-name">${device.name}</div>
          <span class="wb-status-pill">
            <span
              class="wb-status-dot"
              style=${styleMap({
                "background-color": drying ? "#ffa600" : "#4caf50",
              })}
            ></span>
            ${localize(
              drying
                ? "card.workbench.material.drying_on"
                : "card.workbench.device_info.ready",
              this._language,
            )}
          </span>
        </div>
      </div>
      <div class="wb-device-rows">
        <div class="wb-kv">
          <span
            >${localize(
              "card.workbench.device_info.model",
              this._language,
            )}</span
          >
          <span>${device.model ?? "\u2014"}</span>
        </div>
        <div class="wb-kv">
          <span
            >${localize(
              "card.workbench.device_info.firmware",
              this._language,
            )}</span
          >
          <span>${firmware ?? "\u2014"}</span>
        </div>
        ${typeof temp === "number"
          ? html`<div class="wb-kv">
              <span
                >${localize(
                  "card.workbench.device_info.temperature",
                  this._language,
                )}</span
              >
              <span>${Math.round(temp)}°C</span>
            </div>`
          : nothing}
        ${typeof humidity === "number"
          ? html`<div class="wb-kv">
              <span
                >${localize(
                  "card.workbench.device_info.humidity",
                  this._language,
                )}</span
              >
              <span>${Math.round(humidity)}%</span>
            </div>`
          : nothing}
      </div>
    `;
  }

  private _renderDeviceInfo(): LitTemplateResult {
    const aces = this._aceDevices();
    const pageCount = 1 + aces.length;
    const page = Math.max(0, Math.min(this._devicePage, pageCount - 1));
    const pageContent =
      page === 0
        ? this._renderPrinterInfoPage()
        : this._renderAceInfoPage(aces[page - 1].device, aces[page - 1].boxId);

    const content = html`
      <div class="wb-device-carousel">
        <button
          class="wb-device-nav wb-device-nav-prev ${classMap({
            hidden: page <= 0,
          })}"
          type="button"
          aria-label=${localize(
            "card.workbench.device_info.previous",
            this._language,
          )}
          @click=${this._onDevicePrev}
        >
          <ha-svg-icon .path=${mdiChevronLeft}></ha-svg-icon>
        </button>
        <div class="wb-device-page">${pageContent}</div>
        <button
          class="wb-device-nav wb-device-nav-next ${classMap({
            hidden: page >= pageCount - 1,
          })}"
          type="button"
          aria-label=${localize(
            "card.workbench.device_info.next",
            this._language,
          )}
          @click=${this._onDeviceNext}
        >
          <ha-svg-icon .path=${mdiChevronRight}></ha-svg-icon>
        </button>
      </div>
      ${pageCount > 1
        ? html`
            <div class="wb-device-dots">
              ${this._renderDeviceDots(pageCount, page)}
            </div>
          `
        : nothing}
    `;

    return this._panel("device", "device_info", content);
  }

  private _renderDeviceDots(
    pageCount: number,
    page: number,
  ): LitTemplateResult {
    const dots = Array.from(
      { length: pageCount },
      (_unused, index) => html`
        <button
          class="wb-device-dot ${classMap({ active: index === page })}"
          type="button"
          aria-label=${`${localize(
            "card.workbench.device_info.page",
            this._language,
          )} ${index + 1}`}
          .pageIndex=${index}
          @click=${this._onDeviceDot}
        ></button>
      `,
    );
    return html`${dots}`;
  }

  private _renderCameraTabs(
    choices: AnycubicCameraChoice[],
    selectedId: string,
  ): LitTemplateResult {
    const tabs = choices.map(
      (item) => html`
        <button
          class="wb-mini-chip ${classMap({
            active: item.entity_id === selectedId,
          })}"
          type="button"
          .cameraEntityId=${item.entity_id}
          @click=${this._onCameraPick}
        >
          <ha-svg-icon
            .path=${item.isCloud ? mdiCloudOutline : mdiLan}
          ></ha-svg-icon>
          ${item.isCloud
            ? localize("card.workbench.camera.cloud", this._language)
            : localize("card.workbench.camera.local", this._language)}
        </button>
      `,
    );
    return html`${tabs}`;
  }

  private _cameraPoster(choice: AnycubicCameraChoice): string | undefined {
    const stateObj = this._stateFor(choice.entity_id);
    const attrs = stateObj?.attributes as
      | { entity_picture?: string; access_token?: string }
      | undefined;
    if (attrs?.entity_picture) {
      return attrs.entity_picture;
    }
    if (attrs?.access_token) {
      return `/api/camera_proxy/${choice.entity_id}?token=${attrs.access_token}`;
    }
    return undefined;
  }

  private _renderCamera(): LitTemplateResult {
    const choices = getPrinterCameras(this.hass, this._printerEntities);
    const choice = this._selectedCamera(choices);
    if (!choice) {
      return this._panel(
        "camera",
        "camera",
        html`<p class="wb-empty">
          ${localize("card.workbench.camera.none", this._language)}
        </p>`,
      );
    }

    const stateObj = this._stateFor(choice.entity_id);
    const available = !!stateObj && stateObj.state !== "unavailable";
    const insecure = choice.isCloud && !window.isSecureContext;
    const active = this._cameraActive && available && !insecure;
    const poster = this._cameraPoster(choice);
    const showPoster = !!poster && !this._cameraPosterFailed;
    const selectorVisible = choices.length > 1 && !this.config.cameraEntityId;

    const content = html`
      ${selectorVisible
        ? html`
            <div class="wb-camera-tabs">
              ${this._renderCameraTabs(choices, choice.entity_id)}
            </div>
          `
        : nothing}
      <div class="wb-camera-box">
        ${active
          ? html`
              <anycubic-printercard-camera_stream
                .hass=${this.hass}
                .cameraEntityId=${choice.entity_id}
              ></anycubic-printercard-camera_stream>
            `
          : showPoster
            ? html`<img
                class="wb-camera-poster"
                src=${poster}
                alt=${localize(
                  "card.workbench.camera.preview_alt",
                  this._language,
                )}
                @error=${this._onCameraPosterError}
              />`
            : html`<div class="wb-camera-empty">
                <ha-svg-icon .path=${mdiVideo}></ha-svg-icon>
              </div>`}
        ${!active && available && !insecure
          ? html`
              <button
                class="wb-camera-play"
                type="button"
                title=${localize("card.workbench.camera.start", this._language)}
                aria-label=${localize(
                  "card.workbench.camera.start",
                  this._language,
                )}
                @click=${this._startCamera}
              >
                <ha-svg-icon .path=${mdiPlay}></ha-svg-icon>
              </button>
            `
          : nothing}
        ${active
          ? html`
              <span class="wb-camera-live">LIVE</span>
              <button
                class="wb-camera-stop"
                type="button"
                title=${localize("card.workbench.camera.stop", this._language)}
                aria-label=${localize(
                  "card.workbench.camera.stop",
                  this._language,
                )}
                @click=${this._stopCamera}
              >
                <ha-svg-icon .path=${mdiStop}></ha-svg-icon>
              </button>
            `
          : nothing}
        ${available && !insecure
          ? html`
              <button
                class="wb-camera-fullscreen"
                type="button"
                title=${localize(
                  "card.workbench.camera.fullscreen",
                  this._language,
                )}
                aria-label=${localize(
                  "card.workbench.camera.fullscreen",
                  this._language,
                )}
                @click=${this._toggleFullscreen}
              >
                <ha-svg-icon
                  .path=${this._isFullscreen
                    ? mdiFullscreenExit
                    : mdiFullscreen}
                ></ha-svg-icon>
              </button>
            `
          : nothing}
        ${insecure
          ? html`
              <div class="wb-camera-overlay-msg">
                <ha-svg-icon .path=${mdiAlertCircleOutline}></ha-svg-icon>
                <span
                  >${localize(
                    "card.workbench.camera.insecure",
                    this._language,
                  )}</span
                >
              </div>
            `
          : !available
            ? html`
                <div class="wb-camera-overlay-msg">
                  <ha-svg-icon .path=${mdiCamera}></ha-svg-icon>
                  <span
                    >${localize(
                      "card.workbench.camera.unavailable",
                      this._language,
                    )}</span
                  >
                </div>
              `
            : nothing}
      </div>
      ${choice.isCloud && !active && !insecure
        ? html`<p class="wb-hint">
            ${localize("card.workbench.camera.hint_cloud", this._language)}
          </p>`
        : nothing}
    `;

    return this._panel("camera", "camera", content);
  }

  private _renderSpoolSlots(
    boxId: number,
    slots: (AnycubicSpoolInfo | undefined)[],
    loadedSlot: number | undefined,
  ): LitTemplateResult {
    const buttons = slots.map((spool, index) => {
      const remaining =
        spool && boxId === 0
          ? this._float(`ace_slot_${index + 1}_filament_remaining_percent`)
          : undefined;
      return html`
        <button
          class="wb-spool ${classMap({
            "wb-spool-loaded":
              !!spool && (spool.spool_loaded || loadedSlot === index + 1),
            "wb-spool-empty": !spool,
          })}"
          type="button"
          ?disabled=${!spool}
          .boxId=${boxId}
          .spoolIndex=${index}
          .spool=${spool}
          @click=${this._onSpoolClick}
        >
          <span
            class="wb-spool-reel"
            style=${styleMap({
              "background-color": spool ? rgbCss(spool.color) : "transparent",
              "border-color": spool ? "transparent" : "var(--wb-border)",
            })}
          >
            <span class="wb-spool-hole">${index + 1}</span>
          </span>
          <span class="wb-spool-material">
            ${spool && spool.material_type ? spool.material_type : "\u2014"}
          </span>
          ${typeof remaining === "number"
            ? html`<span class="wb-spool-remain"
                >${Math.round(remaining)}%</span
              >`
            : nothing}
        </button>
      `;
    });
    return html`${buttons}`;
  }

  private _renderAce(boxId: number): LitTemplateResult {
    const prefix = boxId === 1 ? "secondary_" : "";
    const spools = this._spools(boxId);
    const loadedSlot = this._float(`${prefix}ace_loaded_slot`);
    const drying =
      this._stateObj(`${prefix}dry_status_is_drying`)?.state === "on";
    const dryTemp =
      this._float(`${prefix}dry_status_target_temperature`) ??
      this._float(`${prefix}ace_current_temperature`);
    const dryRemaining = this._float(`${prefix}dry_status_remaining_time`);
    const humidity = this._float(`${prefix}ace_humidity`);

    const slots: (AnycubicSpoolInfo | undefined)[] = [0, 1, 2, 3].map(
      (index) => spools[index],
    );

    return html`
      <div class="wb-ace">
        <div class="wb-ace-head">
          <span class="wb-ace-chip">ACE ${boxId + 1}</span>
          ${typeof humidity === "number"
            ? html`<span class="wb-ace-humidity">
                <ha-svg-icon .path=${mdiWaterPercent}></ha-svg-icon>
                ${Math.round(humidity)}%
              </span>`
            : nothing}
        </div>
        <div class="wb-spool-grid">
          ${this._renderSpoolSlots(boxId, slots, loadedSlot)}
        </div>
        <div class="wb-dry-row">
          <button
            class="wb-dry-label"
            type="button"
            title=${localize(
              "card.workbench.material.drying_settings",
              this._language,
            )}
            .boxId=${boxId}
            @click=${this._onDryingSettingsClick}
          >
            <ha-svg-icon .path=${mdiRadiator}></ha-svg-icon>
            <span
              >${localize(
                drying
                  ? "card.workbench.material.drying_on"
                  : "card.workbench.material.drying",
                this._language,
              )}</span
            >
            ${typeof dryTemp === "number"
              ? html`<span class="wb-dry-temp">${Math.round(dryTemp)}°C</span>`
              : nothing}
            ${drying && typeof dryRemaining === "number"
              ? html`<span class="wb-dry-rem"
                  >${formatDuration(dryRemaining * 60, false)}</span
                >`
              : nothing}
          </button>
          <button
            class="wb-switch ${classMap({ on: drying })}"
            type="button"
            role="switch"
            aria-checked=${drying ? "true" : "false"}
            title=${localize(
              "card.workbench.material.drying_settings",
              this._language,
            )}
            .boxId=${boxId}
            @click=${this._onDryingToggleClick}
          >
            <span class="wb-switch-knob"></span>
          </button>
        </div>
      </div>
    `;
  }

  private _renderMaterialBoxes(boxes: number[]): LitTemplateResult {
    const rendered = boxes.map((boxId) => this._renderAce(boxId));
    return html`${rendered}`;
  }

  private _renderMaterial(): LitTemplateResult {
    const boxes = [0, 1].filter((boxId) => this._acePresent(boxId));
    if (!boxes.length) {
      return this._panel(
        "material",
        "material",
        html`<p class="wb-empty">
          ${localize("card.workbench.material.no_ace", this._language)}
        </p>`,
      );
    }
    const content = html`${this._renderMaterialBoxes(boxes)}`;
    return this._panel("material", "material", content);
  }

  private _renderMoveButton(
    key: string,
    icon: string,
    title: string,
    options: { label?: string; accent?: boolean; disabled?: boolean } = {},
  ): LitTemplateResult {
    const entityId = this._entityId(key);
    const stateObj = this._stateFor(entityId);
    const disabled =
      !!options.disabled ||
      !entityId ||
      !stateObj ||
      stateObj.state === "unavailable";

    return html`
      <button
        class="wb-move-btn ${classMap({
          "wb-move-btn-accent": !!options.accent,
        })}"
        type="button"
        title=${title}
        aria-label=${title}
        .disabled=${disabled}
        .entityId=${entityId}
        @click=${this._onPressButtonClick}
      >
        <ha-svg-icon .path=${icon}></ha-svg-icon>
        ${options.label
          ? html`<span class="wb-move-label">${options.label}</span>`
          : nothing}
      </button>
    `;
  }

  private _renderMoveWedge(
    key: string,
    icon: string,
    label: string,
    position: string,
    disabled: boolean,
  ): LitTemplateResult {
    const entityId = this._entityId(key);
    const stateObj = this._stateFor(entityId);
    const isDisabled =
      disabled || !entityId || !stateObj || stateObj.state === "unavailable";
    return html`
      <button
        class="wb-wedge wb-wedge-${position}"
        type="button"
        title=${label}
        aria-label=${label}
        .disabled=${isDisabled}
        .entityId=${entityId}
        @click=${this._onPressButtonClick}
      >
        <span class="wb-wedge-inner">
          <ha-svg-icon .path=${icon}></ha-svg-icon>
          <span class="wb-wedge-label">${label}</span>
        </span>
      </button>
    `;
  }

  private _renderStepButtons(
    stepEntityId: string | undefined,
    stepState: HassEntity | undefined,
    options: string[],
  ): LitTemplateResult {
    const buttons = options.map(
      (option) => html`
        <button
          class="wb-step-btn ${classMap({
            active: stepState?.state === option,
          })}"
          type="button"
          .disabled=${!stepEntityId ||
          !stepState ||
          stepState.state === "unavailable"}
          .targetEntityId=${stepEntityId}
          .option=${option}
          @click=${this._onStepClick}
        >
          ${option.replace(" ", "")}
        </button>
      `,
    );
    return html`${buttons}`;
  }

  private _renderAxisMove(): LitTemplateResult {
    const stepEntityId = this._entityId("axis_step");
    const stepState = this._stateFor(stepEntityId);
    const stepOptions = (stepState?.attributes.options as
      | string[]
      | undefined) ?? ["1 mm", "15 mm", "50 mm"];
    const printing = this._jobInProgress();
    const online = this._stateObj("printer_online")?.state !== "off";
    const movesDisabled = printing || !online;
    const moving = this._isOn("axis_moving");
    const refused = this._isOn("axis_move_failed");

    const homeXyId = this._entityId("axis_home_xy");
    const homeXyState = this._stateFor(homeXyId);
    const homeXyDisabled =
      movesDisabled ||
      !homeXyId ||
      !homeXyState ||
      homeXyState.state === "unavailable";

    const x = this._float("axis_position_x");
    const y = this._float("axis_position_y");
    const z = this._float("axis_position_z");
    const hasPosition =
      typeof x === "number" || typeof y === "number" || typeof z === "number";

    const content = html`
      <div class="wb-step-row">
        ${this._renderStepButtons(stepEntityId, stepState, stepOptions)}
      </div>
      <div class="wb-axis-layout">
        <div class="wb-axis-col">
          ${this._renderMoveButton(
            "axis_home_all",
            mdiHome,
            localize("card.workbench.axis.home_all", this._language),
            { disabled: movesDisabled },
          )}
          ${this._renderMoveButton(
            "axis_motors_off",
            mdiEngineOffOutline,
            localize("card.workbench.axis.release", this._language),
            { disabled: printing || !online },
          )}
          ${this._renderMoveButton(
            "request_axis_position",
            mdiRefresh,
            localize("card.workbench.axis.request_position", this._language),
            { disabled: !online },
          )}
        </div>
        <div class="wb-dial">
          ${this._renderMoveWedge(
            "axis_move_y_plus",
            mdiArrowUp,
            "Y+",
            "up",
            movesDisabled,
          )}
          ${this._renderMoveWedge(
            "axis_move_x_minus",
            mdiArrowLeft,
            "X-",
            "left",
            movesDisabled,
          )}
          ${this._renderMoveWedge(
            "axis_move_x_plus",
            mdiArrowRight,
            "X+",
            "right",
            movesDisabled,
          )}
          ${this._renderMoveWedge(
            "axis_move_y_minus",
            mdiArrowDown,
            "Y-",
            "down",
            movesDisabled,
          )}
          <button
            class="wb-dial-centre"
            type="button"
            title=${localize("card.workbench.axis.home_xy", this._language)}
            aria-label=${localize(
              "card.workbench.axis.home_xy",
              this._language,
            )}
            .disabled=${homeXyDisabled}
            .entityId=${homeXyId}
            @click=${this._onPressButtonClick}
          >
            <ha-svg-icon .path=${mdiHome}></ha-svg-icon>
          </button>
        </div>
        <div class="wb-axis-col">
          ${this._renderMoveButton(
            "axis_move_z_plus",
            mdiArrowUp,
            `${localize("card.workbench.axis.z_up", this._language)} (Z+)`,
            { label: "Z+", disabled: movesDisabled },
          )}
          ${this._renderMoveButton(
            "axis_home_z",
            mdiHome,
            localize("card.workbench.axis.home_z", this._language),
            { accent: true, disabled: movesDisabled },
          )}
          ${this._renderMoveButton(
            "axis_move_z_minus",
            mdiArrowDown,
            `${localize("card.workbench.axis.z_down", this._language)} (Z-)`,
            { label: "Z-", disabled: movesDisabled },
          )}
        </div>
      </div>
      ${hasPosition
        ? html`
            <div class="wb-axis-pos">
              <span
                >${localize(
                  "card.workbench.axis.position",
                  this._language,
                )}</span
              >
              <span>X ${formatNumberOrDash(x)}</span>
              <span>Y ${formatNumberOrDash(y)}</span>
              <span>Z ${formatNumberOrDash(z)}</span>
            </div>
          `
        : nothing}
      ${printing
        ? html`<p class="wb-note wb-note-warn">
            ${localize("card.workbench.axis.printing_disabled", this._language)}
          </p>`
        : refused
          ? html`<p class="wb-note wb-note-warn">
              ${localize("card.workbench.axis.refused", this._language)}
            </p>`
          : moving
            ? html`<p class="wb-note">
                ${localize("card.workbench.axis.moving", this._language)}
              </p>`
            : nothing}
      <p class="wb-note">
        ${localize("card.workbench.axis.note", this._language)}
      </p>
    `;

    return this._panel("axis", "axis_move", content);
  }

  public getCardSize(): number {
    return 10;
  }

  public getGridOptions(): {
    columns: number;
    min_columns: number;
    rows: string;
  } {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("anycubic-workbench-card-editor");
  }

  static getStubConfig(
    hass: HomeAssistant,
    _entities: string[],
    _entitiesFallback: string[],
  ): AnycubicWorkbenchCardConfig {
    return { printer_id: Object.keys(getPrinterDevices(hass))[0] };
  }

  static get styles(): CSSResult {
    return css`
      :host {
        display: block;
      }

      .wb-card {
        display: block;
        overflow: hidden;
      }

      .wb-root {
        container-type: inline-size;
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 12px;
        box-sizing: border-box;

        --wb-gap: 12px;
        --wb-radius: 14px;
        --wb-text: var(--primary-text-color);
        --wb-muted: var(--secondary-text-color);
        --wb-subtle: color-mix(
          in srgb,
          var(--primary-text-color) 6%,
          transparent
        );
        --wb-pressed: color-mix(
          in srgb,
          var(--primary-text-color) 12%,
          transparent
        );
        --wb-border: color-mix(
          in srgb,
          var(--primary-text-color) 10%,
          transparent
        );
        --wb-panel-bg: color-mix(
          in srgb,
          var(--primary-text-color) 4%,
          transparent
        );
        --wb-accent: var(--primary-color, #2196f3);
      }

      .wb-header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 2px 4px;
      }

      .wb-header-identity {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .wb-status-dot {
        flex: 0 0 auto;
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }

      .wb-header-name {
        font-size: 17px;
        font-weight: 650;
        color: var(--wb-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-header-state {
        font-size: 12px;
        color: var(--wb-muted);
        white-space: nowrap;
      }

      .wb-header-actions {
        display: flex;
        gap: 4px;
        flex: 0 0 auto;
      }

      .wb-icon-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-icon-button:hover {
        background: var(--wb-subtle);
      }

      .wb-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-areas:
          "task control device"
          "camera material axis";
        gap: var(--wb-gap);
        align-items: stretch;
      }

      .wb-panel-print {
        grid-area: task;
      }

      .wb-panel-control {
        grid-area: control;
      }

      .wb-panel-device {
        grid-area: device;
      }

      .wb-panel-camera {
        grid-area: camera;
      }

      .wb-panel-material {
        grid-area: material;
      }

      .wb-panel-axis {
        grid-area: axis;
      }

      @container (max-width: 980px) {
        .wb-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-template-areas:
            "task control"
            "camera device"
            "material axis";
        }
      }

      @container (max-width: 620px) {
        .wb-grid {
          grid-template-columns: minmax(0, 1fr);
          grid-template-areas:
            "task"
            "camera"
            "control"
            "material"
            "device"
            "axis";
        }
      }

      .wb-panel {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        box-sizing: border-box;
        padding: 14px;
        border: 1px solid var(--wb-border);
        border-radius: var(--wb-radius);
        background: var(--wb-panel-bg);
      }

      .wb-panel-head {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: 28px;
      }

      .wb-panel-title {
        margin: 0;
        font-size: 15px;
        font-weight: 650;
        color: var(--wb-text);
        line-height: 1.2;
      }

      .wb-panel-action {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-panel-action:hover {
        background: var(--wb-subtle);
        color: var(--wb-text);
      }

      .wb-panel-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 1 1 auto;
        min-width: 0;
      }

      .wb-empty {
        margin: 0;
        padding: 10px 4px;
        color: var(--wb-muted);
        font-size: 13px;
        text-align: center;
        line-height: 1.4;
      }

      /* Print task ------------------------------------------------------- */

      .wb-task-head {
        display: flex;
        flex-direction: row;
        gap: 12px;
        align-items: center;
        min-width: 0;
      }

      .wb-task-thumb {
        flex: 0 0 auto;
        width: 96px;
        height: 96px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        border-radius: 10px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        --mdc-icon-size: 42px;
      }

      .wb-task-thumb img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .wb-task-info {
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
      }

      .wb-task-name {
        font-size: 14px;
        font-weight: 600;
        color: var(--wb-text);
        line-height: 1.25;
        overflow-wrap: anywhere;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .wb-task-meta {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .wb-meta {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }

      .wb-meta-label {
        font-size: 10px;
        color: var(--wb-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-meta-value {
        font-size: 12px;
        font-weight: 600;
        color: var(--wb-text);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .wb-task-progress {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: auto;
      }

      .wb-task-status-row {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: var(--wb-muted);
      }

      .wb-task-state {
        color: #4f8ef7;
        font-weight: 650;
      }

      .wb-progress-track {
        width: 100%;
        height: 8px;
        overflow: hidden;
        border-radius: 999px;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 10%,
          transparent
        );
      }

      .wb-progress-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #4f8ef7 0%, #8c6cf5 100%);
        transition: width 400ms ease-in-out;
      }

      .wb-task-footer {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }

      .wb-task-pct {
        font-size: 14px;
        font-weight: 700;
        color: #4f8ef7;
        font-variant-numeric: tabular-nums;
      }

      .wb-task-actions {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 2px;
        flex-wrap: wrap;
      }

      .wb-action-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        padding: 0 8px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--wb-muted);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 650;
        cursor: pointer;
        --mdc-icon-size: 18px;
      }

      .wb-action-btn + .wb-action-btn {
        border-left: 1px solid var(--wb-border);
        border-radius: 0 8px 8px 0;
      }

      .wb-action-btn:hover:not(:disabled) {
        background: var(--wb-subtle);
      }

      .wb-action-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .wb-action-accent {
        color: #4f8ef7;
      }

      .wb-action-danger {
        color: #e5484d;
      }

      .wb-action-armed {
        background: color-mix(in srgb, #e5484d 18%, transparent);
      }

      /* Control ---------------------------------------------------------- */

      .wb-control-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .wb-tile {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
        min-width: 0;
        min-height: 64px;
        box-sizing: border-box;
        padding: 9px 10px;
        border: 1px solid transparent;
        border-radius: 11px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-family: inherit;
        text-align: left;
      }

      .wb-tile-clickable {
        cursor: pointer;
      }

      .wb-tile-clickable:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-tile:disabled {
        opacity: 0.55;
        cursor: default;
      }

      .wb-tile-active {
        border-color: color-mix(in srgb, var(--wb-accent) 45%, transparent);
      }

      .wb-tile-wide {
        grid-column: span 2;
      }

      .wb-tile-top {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 5px;
        width: 100%;
        min-width: 0;
        font-size: 10.5px;
        color: var(--wb-muted);
        --mdc-icon-size: 15px;
      }

      .wb-tile-label {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-tile-value {
        font-size: 14px;
        font-weight: 650;
        line-height: 1.15;
        color: var(--wb-text);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .wb-tile-toggle {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        width: 100%;
      }

      .wb-switch {
        position: relative;
        flex: 0 0 auto;
        width: 36px;
        height: 20px;
        padding: 0;
        border: none;
        border-radius: 999px;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 18%,
          transparent
        );
        cursor: pointer;
        transition: background-color 150ms ease-in-out;
      }

      .wb-switch.on {
        background: var(--wb-accent);
      }

      .wb-switch-knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 150ms ease-in-out;
      }

      .wb-switch.on .wb-switch-knob {
        transform: translateX(16px);
      }

      .wb-speed-tile {
        justify-content: space-between;
      }

      .wb-speed-select {
        width: 100%;
        padding: 0;
        border: none;
        outline: none;
        background: transparent;
        color: var(--wb-text);
        font-family: inherit;
        font-size: 15px;
        font-weight: 650;
        cursor: pointer;
      }

      .wb-speed-select:disabled {
        opacity: 0.7;
        cursor: default;
      }

      /* Device info ------------------------------------------------------ */

      .wb-device-carousel {
        position: relative;
        padding: 0 20px;
      }

      .wb-device-page {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }

      .wb-device-nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 18px;
      }

      .wb-device-nav:hover {
        background: var(--wb-pressed);
        color: var(--wb-text);
      }

      .wb-device-nav-prev {
        left: -2px;
      }

      .wb-device-nav-next {
        right: -2px;
      }

      .wb-device-nav.hidden {
        visibility: hidden;
        pointer-events: none;
      }

      .wb-device-dots {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding-top: 2px;
      }

      .wb-device-dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 25%,
          transparent
        );
        cursor: pointer;
      }

      .wb-device-dot.active {
        background: var(--wb-text);
      }

      .wb-ace-art {
        width: 100%;
        height: auto;
        max-height: 100%;
        display: block;
      }

      .wb-device-top {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }

      .wb-device-art {
        flex: 0 0 auto;
        width: 96px;
        height: 112px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .wb-device-art anycubic-printercard-printer_view {
        width: 100%;
        height: 100%;
      }

      .wb-device-summary {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
        min-width: 0;
      }

      .wb-device-name {
        font-size: 16px;
        font-weight: 700;
        color: var(--wb-text);
        line-height: 1.2;
        overflow-wrap: anywhere;
      }

      .wb-status-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        font-size: 11px;
        font-weight: 600;
      }

      .wb-status-pill .wb-status-dot {
        width: 8px;
        height: 8px;
      }

      .wb-device-mac {
        font-size: 10.5px;
        color: var(--wb-muted);
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }

      .wb-update-badge {
        font-size: 11px;
        font-weight: 600;
        color: var(--warning-color, #ffa600);
      }

      .wb-device-rows {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .wb-kv {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        gap: 10px;
        font-size: 12px;
        color: var(--wb-muted);
      }

      .wb-kv span:last-child {
        color: var(--wb-text);
        font-weight: 600;
        text-align: right;
        overflow-wrap: anywhere;
      }

      /* Camera ----------------------------------------------------------- */

      .wb-camera-tabs {
        display: flex;
        flex-direction: row;
        gap: 6px;
      }

      .wb-mini-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border: 1px solid var(--wb-border);
        border-radius: 999px;
        background: transparent;
        color: var(--wb-muted);
        font-family: inherit;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        --mdc-icon-size: 14px;
      }

      .wb-mini-chip.active {
        border-color: var(--wb-accent);
        background: var(--wb-accent);
        color: var(--text-primary-color, #fff);
      }

      .wb-camera-box {
        position: relative;
        width: 100%;
        flex: 1 1 auto;
        min-height: 190px;
        border-radius: 12px;
        overflow: hidden;
        background: #0b0d10;
      }

      .wb-camera-box anycubic-printercard-camera_stream {
        display: block;
        width: 100%;
        height: 100%;
      }

      .wb-camera-poster {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .wb-camera-empty {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        min-height: 190px;
        color: rgba(255, 255, 255, 0.35);
        --mdc-icon-size: 42px;
      }

      .wb-camera-play,
      .wb-camera-stop,
      .wb-camera-fullscreen {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-camera-play {
        left: 10px;
        bottom: 10px;
        width: 38px;
        height: 38px;
        background: var(--wb-accent);
        color: #fff;
        --mdc-icon-size: 22px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
      }

      .wb-camera-stop {
        left: 10px;
        top: 10px;
        width: 30px;
        height: 30px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        --mdc-icon-size: 16px;
      }

      .wb-camera-fullscreen {
        right: 10px;
        bottom: 10px;
        width: 32px;
        height: 32px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        --mdc-icon-size: 18px;
      }

      .wb-camera-live {
        position: absolute;
        right: 10px;
        top: 10px;
        padding: 2px 8px;
        border-radius: 999px;
        background: #e5484d;
        color: #fff;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.06em;
      }

      .wb-camera-overlay-msg {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 18px;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        font-size: 12px;
        line-height: 1.4;
        text-align: center;
        --mdc-icon-size: 28px;
      }

      .wb-hint {
        margin: 0;
        font-size: 11px;
        line-height: 1.35;
        color: var(--wb-muted);
      }

      /* Material management ---------------------------------------------- */

      .wb-ace + .wb-ace {
        margin-top: 8px;
        padding-top: 10px;
        border-top: 1px solid var(--wb-border);
      }

      .wb-ace-head {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
        font-size: 11px;
        color: var(--wb-muted);
      }

      .wb-ace-chip {
        padding: 2px 8px;
        border-radius: 6px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-weight: 650;
      }

      .wb-ace-humidity {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 14px;
      }

      .wb-spool-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
      }

      .wb-spool {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 0;
        padding: 8px 4px;
        border: 1px solid transparent;
        border-radius: 12px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-family: inherit;
        cursor: pointer;
      }

      .wb-spool:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-spool:disabled {
        cursor: default;
      }

      .wb-spool-empty {
        opacity: 0.55;
      }

      .wb-spool-loaded {
        border-color: var(--wb-accent);
        box-shadow: inset 0 0 0 1px var(--wb-accent);
      }

      .wb-spool-reel {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        max-width: 46px;
        aspect-ratio: 1;
        box-sizing: border-box;
        border: 1px dashed var(--wb-border);
        border-radius: 50%;
        box-shadow:
          inset 0 0 0 4px rgba(0, 0, 0, 0.35),
          inset 0 0 0 7px rgba(255, 255, 255, 0.12);
      }

      .wb-spool-hole {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36%;
        height: 36%;
        border-radius: 50%;
        background: var(--ha-card-background, #222);
        color: var(--primary-text-color);
        font-size: 10px;
        font-weight: 700;
      }

      .wb-spool-material {
        max-width: 100%;
        font-size: 10.5px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wb-spool-remain {
        font-size: 10px;
        color: var(--wb-muted);
        font-variant-numeric: tabular-nums;
      }

      .wb-dry-row {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--wb-border);
      }

      .wb-dry-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px;
        border: none;
        background: transparent;
        color: var(--wb-text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        --mdc-icon-size: 16px;
      }

      .wb-dry-temp {
        padding: 1px 6px;
        border-radius: 6px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        font-size: 10.5px;
        font-weight: 600;
      }

      .wb-dry-rem {
        font-size: 10.5px;
        color: var(--wb-muted);
      }

      /* Axis move -------------------------------------------------------- */

      .wb-step-row {
        display: flex;
        flex-direction: row;
        gap: 6px;
      }

      .wb-step-btn {
        flex: 1 1 0;
        height: 30px;
        border: none;
        border-radius: 9px;
        background: var(--wb-subtle);
        color: var(--wb-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 650;
        cursor: pointer;
      }

      .wb-step-btn:hover:not(:disabled):not(.active) {
        background: var(--wb-pressed);
      }

      .wb-step-btn.active {
        background: var(--wb-accent);
        color: var(--text-primary-color, #fff);
      }

      .wb-step-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .wb-axis-layout {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 4px 0;
      }

      .wb-axis-col {
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 0 0 auto;
      }

      .wb-move-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        width: 42px;
        height: 42px;
        padding: 0;
        border: 1px solid var(--wb-border);
        border-radius: 11px;
        background: transparent;
        color: var(--wb-accent);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-move-btn:hover:not(:disabled) {
        background: var(--wb-subtle);
      }

      .wb-move-btn:active:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-move-btn:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .wb-move-btn-accent {
        border-color: var(--wb-accent);
      }

      .wb-move-label {
        font-size: 9px;
        font-weight: 700;
        line-height: 1;
        color: var(--wb-muted);
      }

      .wb-dial {
        position: relative;
        flex: 0 0 auto;
        width: 138px;
        height: 138px;
        border-radius: 50%;
        background: var(--wb-subtle);
        overflow: hidden;
      }

      .wb-wedge {
        position: absolute;
        inset: 0;
        display: flex;
        padding: 0;
        border: none;
        background: transparent;
        color: var(--wb-accent);
        cursor: pointer;
        --mdc-icon-size: 16px;
      }

      .wb-wedge:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-wedge:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .wb-wedge-up {
        clip-path: polygon(0 0, 100% 0, 50% 50%);
        align-items: flex-start;
        justify-content: center;
        padding-top: 9px;
      }

      .wb-wedge-right {
        clip-path: polygon(100% 0, 100% 100%, 50% 50%);
        align-items: center;
        justify-content: flex-end;
        padding-right: 7px;
      }

      .wb-wedge-down {
        clip-path: polygon(0 100%, 100% 100%, 50% 50%);
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 9px;
      }

      .wb-wedge-left {
        clip-path: polygon(0 0, 0 100%, 50% 50%);
        align-items: center;
        justify-content: flex-start;
        padding-left: 7px;
      }

      .wb-wedge-inner {
        display: flex;
        align-items: center;
        gap: 1px;
      }

      .wb-wedge-up .wb-wedge-inner,
      .wb-wedge-down .wb-wedge-inner {
        flex-direction: column;
      }

      .wb-wedge-down .wb-wedge-inner {
        flex-direction: column-reverse;
      }

      .wb-wedge-right .wb-wedge-inner {
        flex-direction: row-reverse;
      }

      .wb-wedge-label {
        font-size: 10.5px;
        font-weight: 600;
        color: var(--wb-muted);
      }

      .wb-dial-centre {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        padding: 0;
        border: 1px solid var(--wb-border);
        border-radius: 50%;
        background: var(
          --ha-card-background,
          var(--card-background-color, #fff)
        );
        color: var(--wb-accent);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-dial-centre:hover:not(:disabled) {
        background: var(--wb-pressed);
      }

      .wb-dial-centre:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .wb-axis-pos {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 11px;
        color: var(--wb-muted);
        font-variant-numeric: tabular-nums;
      }

      .wb-note {
        margin: 0;
        font-size: 11px;
        line-height: 1.35;
        color: var(--wb-muted);
      }

      .wb-note-warn {
        color: var(--warning-color, #ffa600);
      }

      /* Task details dialog ---------------------------------------------- */

      .wb-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.55);
      }

      .wb-modal {
        width: min(860px, 100%);
        max-height: 90vh;
        overflow: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        box-sizing: border-box;
        border-radius: 14px;
        background: var(
          --ha-card-background,
          var(--card-background-color, #1c1c1e)
        );
        color: var(--primary-text-color);
        box-shadow: 0 12px 42px rgba(0, 0, 0, 0.5);
      }

      .wb-modal-head {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2px 36px 10px;
        border-bottom: 1px solid var(--wb-border);
        font-size: 16px;
        font-weight: 700;
      }

      .wb-modal-close {
        position: absolute;
        right: 0;
        top: -2px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wb-muted);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }

      .wb-modal-close:hover {
        background: var(--wb-subtle);
      }

      .wb-modal-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 14px;
        align-items: start;
      }

      .wb-modal-col {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }

      .wb-detail-job {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .wb-detail-file {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 14px;
        font-weight: 650;
        color: var(--wb-text);
        overflow-wrap: anywhere;
        --mdc-icon-size: 18px;
      }

      .wb-detail-job-meta {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .wb-detail-box {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        border: 1px solid var(--wb-border);
        border-radius: 12px;
        background: var(--wb-panel-bg);
      }

      .wb-detail-title {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        font-weight: 650;
        color: var(--wb-text);
        --mdc-icon-size: 17px;
      }

      .wb-detail-group {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .wb-detail-group + .wb-detail-group {
        margin-top: 4px;
      }

      .wb-detail-group-title {
        margin-top: 2px;
        font-size: 12px;
        font-weight: 650;
        color: var(--wb-text);
      }

      .wb-detail-row {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        font-size: 12px;
        color: var(--wb-muted);
      }

      .wb-detail-row span:last-child {
        color: var(--wb-text);
        font-weight: 600;
        text-align: right;
        overflow-wrap: anywhere;
      }

      .wb-filament-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 2px;
      }

      .wb-filament-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border: 1px solid var(--wb-border);
        border-radius: 6px;
        background: var(--wb-subtle);
        color: var(--wb-text);
        font-size: 11px;
        font-weight: 600;
      }

      @container (max-width: 700px) {
        .wb-modal-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `;
  }
}

interface HaFormSchema {
  name: string;
  selector: object;
}

@customElementIfUndef("anycubic-workbench-card-editor")
export class AnycubicWorkbenchCardEditor extends LitElement {
  @property()
  public hass!: HomeAssistant;

  @property()
  public config: AnycubicWorkbenchCardConfig = {};

  @state()
  private _printers?: HassDeviceList;

  @state()
  private _language: string = "en";

  protected willUpdate(changedProperties: PropertyValues<this>): void {
    super.willUpdate(changedProperties);
    if (changedProperties.has("hass")) {
      this._language = this.hass.language;
      if (!this._printers) {
        this._printers = getPrinterDevices(this.hass);
      }
    }
  }

  public setConfig(config: AnycubicWorkbenchCardConfig): void {
    this.config = { ...config };
  }

  private _schema(): HaFormSchema[] {
    const printers = this._printers ?? {};
    const printerOptions = Object.keys(printers).map((id) => ({
      value: id,
      label: printers[id].name,
    }));
    return [
      {
        name: "printer_id",
        selector: {
          select: {
            options: printerOptions,
            mode: "dropdown",
            multiple: false,
          },
        },
      },
      {
        name: "cameraEntityId",
        selector: { entity: { domain: CAMERA_DOMAINS } },
      },
      {
        name: "lightEntityId",
        selector: { entity: { domain: LIGHT_DOMAINS } },
      },
      {
        name: "powerEntityId",
        selector: { entity: { domain: SWITCH_DOMAINS } },
      },
      {
        name: "cameraAutoStart",
        selector: { boolean: {} },
      },
      {
        name: "showPrintTask",
        selector: { boolean: {} },
      },
      {
        name: "showControl",
        selector: { boolean: {} },
      },
      {
        name: "showDeviceInfo",
        selector: { boolean: {} },
      },
      {
        name: "showCamera",
        selector: { boolean: {} },
      },
      {
        name: "showMaterial",
        selector: { boolean: {} },
      },
      {
        name: "showAxisMove",
        selector: { boolean: {} },
      },
      {
        name: "use_24hr",
        selector: { boolean: {} },
      },
      {
        name: "round",
        selector: { boolean: {} },
      },
      {
        name: "temperatureUnit",
        selector: {
          select: {
            options: [
              { value: TemperatureUnit.C, label: `\u00b0${TemperatureUnit.C}` },
              { value: TemperatureUnit.F, label: `\u00b0${TemperatureUnit.F}` },
            ],
            mode: "list",
            multiple: false,
          },
        },
      },
    ];
  }

  private _label = (schema: { name?: string }): string =>
    localize(
      `card.workbench.configure.labels.${schema.name ?? ""}`,
      this._language,
    );

  private _helper = (schema: { name?: string }): string | undefined =>
    schema.name === "cameraAutoStart"
      ? localize(
          "card.workbench.configure.helpers.camera_autostart",
          this._language,
        )
      : undefined;

  private _valueChanged = (ev: Event): void => {
    ev.stopPropagation();
    const detail = (ev as HASSDomEvent<FormChangeDetail>).detail;
    fireEvent(this, "config-changed", { config: detail.value });
  };

  render(): LitTemplateResult {
    return html`
      <div class="wb-editor">
        <ha-form
          .hass=${this.hass}
          .data=${this.config}
          .schema=${this._schema()}
          .computeLabel=${this._label}
          .computeHelper=${this._helper}
          @value-changed=${this._valueChanged}
        ></ha-form>
      </div>
    `;
  }

  static get styles(): CSSResult {
    return css`
      .wb-editor {
        padding: 8px 0;
      }
    `;
  }
}

const customCardsWindow = window as CustomCardsWindow;

customCardsWindow.customCards = customCardsWindow.customCards || [];
customCardsWindow.customCards.push({
  type: "anycubic-workbench-card",
  name: "Anycubic Workbench Card",
  preview: true,
  description:
    "Slicer Next Workbench layout: print task, control, device info, camera, material management and axis move.",
});
