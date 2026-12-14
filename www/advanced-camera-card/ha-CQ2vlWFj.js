import{At as e,E as t,Mt as n,P as r,Ss as i,Vi as a,Xn as o,_s as s,_t as c,a as l,c as u,d,ds as f,f as p,fs as m,gs as h,hs as g,i as _,jt as v,kt as y,l as b,ps as x,s as S,vs as C,xs as w,ys as T}from"./shared-6bo8U4t-.js";var E=`advanced-camera-card:ha-camera-stream:mute-change`,D=e=>{if(!(e instanceof CustomEvent))return!1;let t=e.detail;return typeof t==`object`&&!!t&&`muted`in t&&typeof t.muted==`boolean`},O=class{constructor(e,t){this._intendedMute=!0,this._outputMute=!0,this._cameraEntityID=null,this._muteChangeHandler=e=>{if(!D(e))return;let t=e.detail.muted,n=!1;t!==this._outputMute&&(this._outputMute=t,n=!0),this._intendedMute&&!t&&(this._intendedMute=!1,n=!0),n&&this._host.requestUpdate()},this._host=e,this._options=t,e.addController(this)}getIntendedMute(){return this._intendedMute}getOutputMute(){return this._outputMute}hostConnected(){this._host.addEventListener(E,this._muteChangeHandler)}hostDisconnected(){this._host.removeEventListener(E,this._muteChangeHandler)}hostUpdate(){let e=this._options.getCameraEntityID();e!==this._cameraEntityID&&(this._cameraEntityID=e,this._intendedMute=!this._options.getPreferAudioStream(),this._outputMute=!0)}};customElements.whenDefined(`ha-web-rtc-player`).then(()=>{let o=customElements.get(`ha-web-rtc-player`);class s extends o{constructor(...e){super(...e),this._mediaPlayerController=new S(this,()=>this._videoEl,()=>this.controls),this._mediaLoadedInfoSourceController=new t(this,{getTargetID:()=>this.targetID??null}),this._audioTracksMuteStateCleanup=null,this._lastErrored=!1,this._unsubscribeVisibility=null,this._addTrack=async e=>{this._remoteStream&&(this._remoteStream.addTrack(e.track),this.hasUpdated||await this.updateComplete,this._videoEl.srcObject=this._remoteStream)}}connectedCallback(){super.connectedCallback(),this._unsubscribeVisibility=_(this._handleVisibilityChange)}disconnectedCallback(){this._unsubscribeVisibility?.(),this._unsubscribeVisibility=null,super.disconnectedCallback()}async getMediaPlayerController(){return this._mediaPlayerController}async _startWebRtc(){await super._startWebRtc(),this.isConnected||this._cleanUp()}render(){return this._error?r({title:a(`issues.media_unavailable.reasons.playback_error`),detail:this._error,targetTitle:this.entityid}):T`
        <video
          id="remote-stream"
          ?autoplay=${this.autoPlay}
          .muted=${this.muted}
          ?playsinline=${this.playsInline}
          ?controls=${this.controls}
          poster=${x(this.posterUrl)}
          @loadedmetadata=${()=>{this.controls&&b(this._videoEl,2)}}
          @loadeddata=${e=>this._loadedDataHandler(e)}
          @volumechange=${()=>n(this)}
          @play=${()=>v(this)}
          @pause=${()=>e(this)}
        ></video>
      `}updated(e){e.has(`entityid`)&&(this._lastErrored=!1),super.updated(e);let t=!!this._error;t&&!this._lastErrored&&u(this,{description:this._error}),this._lastErrored=t}_loadedDataHandler(e){super._loadedData();let t=y(e,{mediaPlayerController:this._mediaPlayerController,capabilities:{supportsPause:!0,hasAudio:p(this._videoEl,{pc:this._peerConnection})},technology:[`webrtc`]});t&&this._mediaLoadedInfoSourceController.set(t),this._audioTracksMuteStateCleanup?.(),this._audioTracksMuteStateCleanup=d(this._peerConnection??null,()=>{let e=y(this._videoEl,{mediaPlayerController:this._mediaPlayerController,capabilities:{supportsPause:!0,hasAudio:p(this._videoEl,{pc:this._peerConnection})},technology:[`webrtc`]});e&&this._mediaLoadedInfoSourceController.set(e)})}_cleanUp(){this._mediaLoadedInfoSourceController.clear(),super._cleanUp(),this._audioTracksMuteStateCleanup?.(),this._audioTracksMuteStateCleanup=null}static get styles(){return[super.styles,i(l),w`
          :host {
            width: 100%;
            height: 100%;
          }
          video {
            width: 100%;
            height: 100%;
          }
        `]}}c([g({attribute:!1})],s.prototype,`targetID`,void 0),customElements.define(`advanced-camera-card-ha-web-rtc-player`,s)}),customElements.whenDefined(`ha-camera-stream`).then(()=>{let e=e=>e.attributes.access_token?`/api/camera_proxy_stream/${e.entity_id}?token=${e.attributes.access_token}`:void 0,n=`web_rtc`,r=`mjpeg`,a=customElements.get(`ha-camera-stream`);class s extends a{constructor(){super(),this._mediaLoadedInfoPerStream={},this._mediaLoadedInfoSourceController=new t(this,{getTargetID:()=>this.targetID??null}),this._errorPerStream={},this._visibleStreamType=null,this.outputMute=!0,this._volumeChangeHandler=()=>{let e=this._getVisibleMediaLoadedInfo()?.mediaPlayerController?.isMuted()??!0;this.dispatchEvent(new CustomEvent(E,{detail:{muted:e},bubbles:!0,composed:!0}))},this.addEventListener(`advanced-camera-card:media:volumechange`,this._volumeChangeHandler)}async getMediaPlayerController(){return await this.updateComplete,this._getVisibleMediaLoadedInfo()?.mediaPlayerController??null}_getVisibleMediaLoadedInfo(){return this._visibleStreamType?this._mediaLoadedInfoPerStream[this._visibleStreamType]??null:null}_captureInnerLoad(e,t){t.stopPropagation(),this._mediaLoadedInfoPerStream[e]=t.detail.info,delete this._errorPerStream[e],o(t.detail.signal,()=>{this._mediaLoadedInfoPerStream[e]===t.detail.info&&(delete this._mediaLoadedInfoPerStream[e],e===this._visibleStreamType&&this._mediaLoadedInfoSourceController.clear())}),this.requestUpdate()}_captureInnerError(e,t){t.stopPropagation(),this._errorPerStream[e]={error:t.detail,dispatched:!1},this.requestUpdate()}_renderStream(t){if(!this.stateObj)return C;if(t.type===r){let t=this._connected===void 0||this._connected?e(this.stateObj):this._posterUrl;return t?T`
          <advanced-camera-card-image-player
            .targetID=${this.targetID}
            @advanced-camera-card:media:loaded=${e=>this._captureInnerLoad(r,e)}
            url=${t}
            technology="mjpeg"
            class="player"
          ></advanced-camera-card-image-player>
        `:C}return t.type===`hls`?T` <advanced-camera-card-ha-hls-player
          ?autoplay=${!1}
          playsinline
          .allowExoPlayer=${this.allowExoPlayer}
          .muted=${this.outputMute}
          .controls=${this.controls}
          .hass=${this.hass}
          .entityid=${this.stateObj.entity_id}
          .posterUrl=${this._posterUrl}
          .targetID=${this.targetID}
          @advanced-camera-card:media:loaded=${e=>this._captureInnerLoad(`hls`,e)}
          @advanced-camera-card:live:error=${e=>this._captureInnerError(`hls`,e)}
          @streams=${this._handleHlsStreams}
          class="player ${t.visible?``:`hidden`}"
        ></advanced-camera-card-ha-hls-player>`:t.type===n?T`<advanced-camera-card-ha-web-rtc-player
          ?autoplay=${!1}
          playsinline
          .muted=${this.outputMute}
          .controls=${this.controls}
          .hass=${this.hass}
          .entityid=${this.stateObj.entity_id}
          .posterUrl=${this._posterUrl}
          .targetID=${this.targetID}
          @advanced-camera-card:media:loaded=${e=>this._captureInnerLoad(n,e)}
          @advanced-camera-card:live:error=${e=>this._captureInnerError(n,e)}
          @streams=${this._handleWebRtcStreams}
          class="player ${t.visible?``:`hidden`}"
        ></advanced-camera-card-ha-web-rtc-player>`:C}updated(e){super.updated(e);let t=this._streams(this._capabilities?.frontend_stream_types,this._hlsStreams,this._webRtcStreams,this.muted).find(e=>e.visible)??null;this._visibleStreamType=t?.type??null;let n=this._getVisibleMediaLoadedInfo();n&&this._mediaLoadedInfoSourceController.set({...n,capabilities:{...n.capabilities,hasAudio:n.capabilities?.hasAudio||!!this._hlsStreams?.hasAudio||!!this._webRtcStreams?.hasAudio}}),this._discardErrorsOnEntityChange(e),this._dispatchVisibleStreamError()}_discardErrorsOnEntityChange(e){let t=e.get(`stateObj`);t&&t.entity_id!==this.stateObj?.entity_id&&(this._errorPerStream={})}_dispatchVisibleStreamError(){let e=this._visibleStreamType,t=e?this._errorPerStream[e]:null;t&&!t.dispatched&&(t.dispatched=!0,u(this,t.error))}static get styles(){return[super.styles,i(l),w`
          :host {
            width: 100%;
            height: 100%;
          }
          img {
            width: 100%;
            height: 100%;
          }
        `]}}c([g({attribute:!1})],s.prototype,`targetID`,void 0),c([g({attribute:!1})],s.prototype,`outputMute`,void 0),customElements.define(`advanced-camera-card-ha-camera-stream`,s)});var k=`:host{width:100%;height:100%;display:block}`,A=class extends s{constructor(...e){super(...e),this.controls=!1,this.preferAudioStream=!1,this._playerRef=f(),this._muteController=new O(this,{getCameraEntityID:()=>this.camera?.getConfig()?.camera_entity??null,getPreferAudioStream:()=>this.preferAudioStream})}async getMediaPlayerController(){return await this.updateComplete,await this._playerRef.value?.getMediaPlayerController()??null}render(){if(!this.hass)return;let e=this.camera?.getConfig()?.camera_entity;return T` <advanced-camera-card-ha-camera-stream
      ${m(this._playerRef)}
      .hass=${this.hass}
      .stateObj=${e?this.hass.states[e]:void 0}
      .controls=${this.controls}
      .targetID=${this.targetID}
      .muted=${this._muteController.getIntendedMute()}
      .outputMute=${this._muteController.getOutputMute()}
    >
    </advanced-camera-card-ha-camera-stream>`}static get styles(){return i(k)}};c([g({attribute:!1})],A.prototype,`hass`,void 0),c([g({attribute:!1})],A.prototype,`camera`,void 0),c([g({attribute:!1})],A.prototype,`targetID`,void 0),c([g({attribute:!0,type:Boolean})],A.prototype,`controls`,void 0),c([g({attribute:!1})],A.prototype,`preferAudioStream`,void 0),A=c([h(`advanced-camera-card-live-ha`)],A);export{A as AdvancedCameraCardLiveHA};