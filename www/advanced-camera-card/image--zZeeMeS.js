import{Ss as e,W as t,_s as n,_t as r,c as i,ds as a,fs as o,gs as s,hs as c,ys as l}from"./shared-6bo8U4t-.js";import"./image-updating-player-BZWB0j8Z.js";var u=class extends n{constructor(...e){super(...e),this._refImage=a()}async getMediaPlayerController(){return await this.updateComplete,await this._refImage.value?.getMediaPlayerController()??null}render(){let e=this.camera?.getConfig();if(this.hass&&e)return l`
      <advanced-camera-card-image-updating-player
        ${o(this._refImage)}
        .hass=${this.hass}
        .imageConfig=${e.image}
        .cameraConfig=${e}
        .targetID=${this.targetID}
        .cameraTitle=${this.cameraTitle}
        .preservedFrameManager=${this.preservedFrameManager}
        .proxyConfig=${this.camera?.getLiveProxyConfig()}
        @advanced-camera-card:image-updating-player:error=${e=>i(this,{reason:e.detail})}
      >
      </advanced-camera-card-image-updating-player>
    `}static get styles(){return e(t)}};r([c({attribute:!1})],u.prototype,`hass`,void 0),r([c({attribute:!1})],u.prototype,`camera`,void 0),r([c({attribute:!1})],u.prototype,`targetID`,void 0),r([c({attribute:!1})],u.prototype,`cameraTitle`,void 0),r([c({attribute:!1})],u.prototype,`preservedFrameManager`,void 0),u=r([s(`advanced-camera-card-live-image`)],u);export{u as AdvancedCameraCardLiveImage};