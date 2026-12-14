import{Ss as e,W as t,_s as n,_t as r,gs as i,hs as a,ys as o}from"./shared-6bo8U4t-.js";import"./timeline-core-DU9-B2lC.js";var s=class extends n{render(){return this.timelineConfig?o`
      <advanced-camera-card-timeline-core
        .hass=${this.hass}
        .viewManagerEpoch=${this.viewManagerEpoch}
        .timelineConfig=${this.timelineConfig}
        .thumbnailConfig=${this.timelineConfig.controls.thumbnails}
        .cameraManager=${this.cameraManager}
        .foldersManager=${this.foldersManager}
        .conditionStateManager=${this.conditionStateManager}
        .viewItemManager=${this.viewItemManager}
        .cardWideConfig=${this.cardWideConfig}
        .itemClickAction=${this.timelineConfig.controls.thumbnails.mode===`none`?`play`:`select`}
      >
      </advanced-camera-card-timeline-core>
    `:o``}static get styles(){return e(t)}};r([a({attribute:!1})],s.prototype,`hass`,void 0),r([a({attribute:!1})],s.prototype,`viewManagerEpoch`,void 0),r([a({attribute:!1})],s.prototype,`timelineConfig`,void 0),r([a({attribute:!1})],s.prototype,`cameraManager`,void 0),r([a({attribute:!1})],s.prototype,`foldersManager`,void 0),r([a({attribute:!1})],s.prototype,`conditionStateManager`,void 0),r([a({attribute:!1})],s.prototype,`viewItemManager`,void 0),r([a({attribute:!1})],s.prototype,`cardWideConfig`,void 0),s=r([i(`advanced-camera-card-timeline`)],s);export{s as AdvancedCameraCardTimeline};