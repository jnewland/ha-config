import{M as e,N as t,Ss as n,Vi as r,_n as i,_s as a,_t as o,at as s,ds as c,fs as l,gs as u,hn as d,hs as f,ia as p,j as m,k as h,mn as g,ys as _}from"./shared-6bo8U4t-.js";import{t as v}from"./image-updating-player-BZWB0j8Z.js";var y=`:host{--bracket-color:#7f7f7f1a}@supports (color:color-mix(in oklab, red, transparent 50%)){:host{--bracket-color:color-mix(in oklab, var(--advanced-camera-card-text-color), transparent 90%)}}:host{background-color:var(--advanced-camera-card-background);background-image:linear-gradient(var(--bracket-color) 0 0), linear-gradient(var(--bracket-color) 0 0), linear-gradient(var(--bracket-color) 0 0), linear-gradient(var(--bracket-color) 0 0), linear-gradient(var(--bracket-color) 0 0), linear-gradient(var(--bracket-color) 0 0), linear-gradient(var(--bracket-color) 0 0), linear-gradient(var(--bracket-color) 0 0);background-position:10px 10px,10px 10px,right 10px top 10px,right 10px top 10px,left 10px bottom 10px,left 10px bottom 10px,right 10px bottom 10px,right 10px bottom 10px;background-repeat:no-repeat;background-size:24px 1px,1px 24px,24px 1px,1px 24px,24px 1px,1px 24px,24px 1px,1px 24px;width:100%;height:100%;display:block}.zoom-wrapper{width:100%;height:100%;display:block}`,b=class extends a{constructor(){super(),this._refImage=c(),new h(this,{getTargetID:()=>i,isLoadExpected:()=>!!this.hass&&!this._getConfigurationError(),getAttemptID:()=>this._getMediaEpoch()})}_getMediaEpoch(){return(this.viewManagerEpoch?.manager.getView())?.context?.mediaRetry?.__IMAGE_VIEW__?.epoch??0}_getConfigurationError(){return v({imageConfig:this.imageConfig,cameraConfig:this.cameraConfig})===`camera`&&!this.cameraConfig?r(`error.no_camera_for_image`):null}async getMediaPlayerController(){return await this.updateComplete,await this._refImage.value?.getMediaPlayerController()??null}_renderContainer(e){let n=i,r=this.viewManagerEpoch?.manager.getView(),a=v({imageConfig:this.imageConfig,cameraConfig:this.cameraConfig}),o=a===`camera`?this.cameraConfig?.dimensions:void 0,s=_` <advanced-camera-card-media-dimensions-container
      .dimensionsConfig=${o}
    >
      ${e}
    </advanced-camera-card-media-dimensions-container>`;return _` ${this.imageConfig?.zoomable?_`<advanced-camera-card-zoomer
          .defaultSettings=${t([this.imageConfig,this.cameraConfig?.dimensions?.layout],()=>a===`camera`&&this.cameraConfig?.dimensions?.layout?{pan:this.cameraConfig.dimensions.layout.pan,zoom:this.cameraConfig.dimensions.layout.zoom}:void 0)}
          .settings=${r?.context?.zoom?.[n]?.requested}
          .startSettings=${r?.context?.zoom?.[n]?.observed}
          .dimensionsConfig=${o}
          @advanced-camera-card:zoom:change=${e=>d(e,this.viewManagerEpoch?.manager,n)}
          @advanced-camera-card:zoom:home=${()=>g(this,n)}
        >
          ${s}
        </advanced-camera-card-zoomer>`:s}`}_resolveProxyConfig(e){return e?{...p(e),enabled:e.enabled,enforce:e.enabled}:null}render(){if(!this.hass)return;let t=this._getConfigurationError();if(t)return s(t,{icon:`mdi:camera-off`});let n=this.viewManagerEpoch?.manager.getView();return this._renderContainer(_`
      ${e(this._getMediaEpoch(),_`
          <advanced-camera-card-image-updating-player
            ${l(this._refImage)}
            .hass=${this.hass}
            .view=${n}
            .imageConfig=${this.imageConfig}
            .cameraConfig=${this.cameraConfig}
            .targetID=${i}
            .proxyConfig=${this._resolveProxyConfig(this.imageConfig?.proxy)??void 0}
            @advanced-camera-card:image-updating-player:error=${e=>m(this,{targetID:i,reason:e.detail})}
          >
          </advanced-camera-card-image-updating-player>
        `)}
    `)}static get styles(){return n(y)}};o([f({attribute:!1})],b.prototype,`hass`,void 0),o([f({attribute:!1})],b.prototype,`viewManagerEpoch`,void 0),o([f({attribute:!1})],b.prototype,`cameraConfig`,void 0),o([f({attribute:!1})],b.prototype,`cameraManager`,void 0),o([f({attribute:!1})],b.prototype,`imageConfig`,void 0),b=o([u(`advanced-camera-card-image`)],b);export{b as AdvancedCameraCardImage};