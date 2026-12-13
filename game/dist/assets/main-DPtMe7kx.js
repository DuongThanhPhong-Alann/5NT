import{M as l,O as ts,B as ce,F as ke,S as Rt,U as he,V as Gt,W as re,H as le,N as es,C as Le,a as vt,b as K,A as Et,c as Dt,R as ss,d as is,e as as,L as ns,f as os,g as rs,h as xe,i as ls,j as cs,k as hs,I as jt,l as Be,m as De,P as Ge,n as $e,o as Ne,p as He,q as Fe,D as Ue,r as Ht,s as ie,t as Kt,G as tt,u as yt,v as kt,w as It,x as Qt,y as ds,z as us,T as ps,E as de,J as _t,K as ae,Q as ft,X as Bt,Y as v,Z as Ie,_ as it,$ as wt,a0 as Xt,a1 as Zt,a2 as bt,a3 as Ft,a4 as qt,a5 as Ve,a6 as We,a7 as Oe,a8 as Lt,a9 as je,aa as Me,ab as ve,ac as ms,ad as fs,ae as ee,af as se,ag as St,ah as qe,ai as lt,aj as ne,ak as gs,al as vs,am as ws,an as ys,ao as xs,ap as Ms,aq as bs,ar as Ts}from"./skillVFX-DU7KdFiC.js";const Ke={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Jt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ss=new ts(-1,1,1,-1,0,1);class Cs extends ce{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}}const Ps=new Cs;class be{constructor(t){this._mesh=new l(Ps,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ss)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ks extends Jt{constructor(t,s){super(),this.textureID=s!==void 0?s:"tDiffuse",t instanceof Rt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=he.clone(t.uniforms),this.material=new Rt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new be(this.material)}render(t,s,e){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=e.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ee extends Jt{constructor(t,s){super(),this.scene=t,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,s,e){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class Is extends Jt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ye{constructor(t,s){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),s===void 0){const e=t.getSize(new Gt);this._width=e.width,this._height=e.height,s=new re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:le}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ks(Ke),this.copyPass.material.blending=es,this.clock=new Le}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,s){this.passes.splice(s,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const s=this.passes.indexOf(t);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(t){for(let s=t+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const s=this.renderer.getRenderTarget();let e=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,e),r.needsSwap){if(e){const n=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),o.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Ee!==void 0&&(r instanceof Ee?e=!0:r instanceof Is&&(e=!1))}}this.renderer.setRenderTarget(s)}reset(t){if(t===void 0){const s=this.renderer.getSize(new Gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,s){this._width=t,this._height=s;const e=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(e,i),this.renderTarget2.setSize(e,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(e,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Qe extends Jt{constructor(t,s,e=null,i=null,a=null){super(),this.scene=t,this.camera=s,this.overrideMaterial=e,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(t,s,e){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:e),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Es={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Yt extends Jt{constructor(t,s,e,i){super(),this.strength=s!==void 0?s:1,this.radius=e,this.threshold=i,this.resolution=t!==void 0?new Gt(t.x,t.y):new Gt(256,256),this.clearColor=new vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new re(a,r,{type:le}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const S=new re(a,r,{type:le});S.texture.name="UnrealBloomPass.h"+g,S.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(S);const c=new re(a,r,{type:le});c.texture.name="UnrealBloomPass.v"+g,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),a=Math.round(a/2),r=Math.round(r/2)}const n=Es;this.highPassUniforms=he.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rt({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const o=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(o[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Gt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Ke;this.copyUniforms=he.clone(d.uniforms),this.blendMaterial=new Rt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Et,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new vt,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new be(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,s){let e=Math.round(t/2),i=Math.round(s/2);this.renderTargetBright.setSize(e,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(e,i),this.renderTargetsVertical[a].setSize(e,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Gt(1/e,1/i),e=Math.round(e/2),i=Math.round(i/2)}render(t,s,e,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=e.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=e.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let n=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this.fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[o].uniforms.direction.value=Yt.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=Yt.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this.fsQuad.render(t),n=this.renderTargetsVertical[o];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const s=[];for(let e=0;e<t;e++)s.push(.39894*Math.exp(-.5*e*e/(t*t))/t);return new Rt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Gt(.5,.5)},direction:{value:new Gt(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Rt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Yt.BlurDirectionX=new Gt(1,0);Yt.BlurDirectionY=new Gt(0,1);const _s={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Xe extends Jt{constructor(){super();const t=_s;this.uniforms=he.clone(t.uniforms),this.material=new ss({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new be(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,s,e){this.uniforms.tDiffuse.value=e.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},is.getTransfer(this._outputColorSpace)===as&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ns?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===os?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rs?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xe?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Rs{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ambienceNodes=[],this.ambienceTimer=null,this.currentMode=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination))}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.42,this.ctx.currentTime,.08),this.muted}stopAmbience(){this.ambienceTimer&&(clearInterval(this.ambienceTimer),this.ambienceTimer=null),this.ambienceNodes.forEach(t=>{var s,e;try{(s=t.stop)==null||s.call(t),(e=t.disconnect)==null||e.call(t)}catch{}}),this.ambienceNodes=[],this.currentMode=null}playTone({freq:t=440,type:s="sine",duration:e=.4,gain:i=.18,attack:a=.02,endFreq:r=null,delay:n=0}){if(!this.ctx||!this.master||this.muted)return;const o=this.ctx.currentTime+n,f=this.ctx.createOscillator(),d=this.ctx.createGain();f.type=s,f.frequency.setValueAtTime(t,o),r&&f.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+e),d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(i,o+a),d.gain.exponentialRampToValueAtTime(1e-4,o+e),f.connect(d),d.connect(this.master),f.start(o),f.stop(o+e+.05)}playNoiseBurst({duration:t=.35,gain:s=.16,filterFreq:e=800,filterType:i="lowpass",delay:a=0}){if(!this.ctx||!this.master||this.muted)return;const r=this.ctx.currentTime+a,n=Math.floor(this.ctx.sampleRate*t),o=this.ctx.createBuffer(1,n,this.ctx.sampleRate),f=o.getChannelData(0);for(let c=0;c<n;c++)f[c]=(Math.random()*2-1)*Math.exp(-c/(n*.45));const d=this.ctx.createBufferSource();d.buffer=o;const g=this.ctx.createBiquadFilter();g.type=i,g.frequency.setValueAtTime(e,r);const S=this.ctx.createGain();S.gain.setValueAtTime(s,r),S.gain.exponentialRampToValueAtTime(1e-4,r+t),d.connect(g),g.connect(S),S.connect(this.master),d.start(r)}playUIClick(){this.init(),this.playTone({freq:660,endFreq:880,type:"triangle",duration:.11,gain:.11,attack:.008})}playElementSelect(t){this.init();const s={kim:[523.25,659.25,783.99,1046.5],moc:[440,554.37,659.25,880],thuy:[392,493.88,587.33,783.99],hoa:[329.63,440,523.25,659.25],tho:[261.63,329.63,392,523.25]};(s[t]||s.kim).forEach((i,a)=>{this.playTone({freq:i,type:t==="tho"?"triangle":"sine",duration:.65,gain:.09,attack:.03,delay:a*.055})})}playIntroCue(t){this.init(),t==="chaos"?(this.playTone({freq:72,endFreq:48,type:"sawtooth",duration:2.2,gain:.14,attack:.4}),this.playNoiseBurst({duration:1.4,gain:.12,filterFreq:260})):t==="stones"?[523.25,587.33,659.25,783.99,1046.5].forEach((s,e)=>{this.playTone({freq:s,type:"sine",duration:1.4,gain:.11,attack:.06,delay:e*.18})}):t==="clash"?(this.playNoiseBurst({duration:1.2,gain:.28,filterFreq:1400}),this.playTone({freq:140,endFreq:38,type:"triangle",duration:1.6,gain:.25,attack:.02}),this.playTone({freq:880,endFreq:1320,type:"sine",duration:1.1,gain:.12,attack:.05,delay:.12})):t==="scatter"?[440,523.25,659.25,783.99,987.77].forEach((s,e)=>{this.playTone({freq:s,endFreq:s*1.35,type:"triangle",duration:.85,gain:.1,attack:.04,delay:e*.25})}):t==="capital"?[261.63,329.63,392,523.25,659.25].forEach((s,e)=>{this.playTone({freq:s,type:"sine",duration:2.4,gain:.09,attack:.35,delay:e*.09})}):t==="awakening"&&(this.playTone({freq:110,type:"triangle",duration:2,gain:.12,attack:.25}),this.playTone({freq:659.25,type:"sine",duration:1.6,gain:.1,attack:.15,delay:.4}))}playSkillSFX(t,s=1){this.init();const e=s===3?1.5:s===2?1.2:1;t==="kim"?(this.playTone({freq:1200,endFreq:420,type:"sawtooth",duration:.24*e,gain:.12*e,attack:.005}),this.playTone({freq:1760,endFreq:980,type:"triangle",duration:.35*e,gain:.1,attack:.01,delay:.04})):t==="moc"?[523.25,659.25,783.99,1046.5].slice(0,s+1).forEach((i,a)=>{this.playTone({freq:i,type:"sine",duration:.55*e,gain:.1,attack:.03,delay:a*.06})}):t==="thuy"?(this.playNoiseBurst({duration:.5*e,gain:.18,filterFreq:1800,filterType:"bandpass"}),this.playTone({freq:420,endFreq:760,type:"sine",duration:.4*e,gain:.1,attack:.02})):t==="hoa"?(this.playNoiseBurst({duration:.45*e,gain:.22,filterFreq:950,filterType:"lowpass"}),this.playTone({freq:520,endFreq:180,type:"sawtooth",duration:.35*e,gain:.11,attack:.01})):t==="tho"&&(this.playTone({freq:135,endFreq:42,type:"triangle",duration:.5*e,gain:.24,attack:.008}),this.playNoiseBurst({duration:.4*e,gain:.2,filterFreq:380,filterType:"lowpass"}))}startAmbience(t){if(this.init(),!this.ctx||this.currentMode===t)return;this.stopAmbience(),this.currentMode=t;const s={intro:[220,261.63,329.63,392,440,523.25],select:[261.63,293.66,329.63,392,440,523.25,659.25],capital:[293.66,329.63,440,493.88,587.33,659.25,880]},e=s[t]||s.capital;let i=0;const a=()=>{if(!this.ctx||this.muted||this.currentMode!==t)return;const r=e[i%e.length];i+=t==="capital"?2:1,this.playTone({freq:r,type:"sine",duration:t==="capital"?2.8:2.1,gain:t==="capital"?.048:.04,attack:.35}),i%3===0&&this.playTone({freq:r*.5,type:"triangle",duration:3.4,gain:.032,attack:.6})};a(),this.ambienceTimer=setInterval(a,t==="capital"?1900:1550)}}const U=new Rs,_e=[{id:"kim",pos:new K(0,1.8,-11.5),label:"Vương Quốc Đá",en:"Stonework Kingdom",sub:"Đỉnh Đá Mẹ • Đá Kim Vàng"},{id:"moc",pos:new K(12.2,1.5,-2.5),label:"Vương Quốc Thiên Nhiên",en:"Naturalia Kingdom",sub:"Cây Thế Giới • Đá Mộc Xanh Lá"},{id:"thuy",pos:new K(-12.8,1.1,-3.2),label:"Vương Quốc Đại Dương",en:"Oceana Kingdom",sub:"Đảo Cánh Cổng & Biển Sâu • Đá Thủy Xanh Dương"},{id:"hoa",pos:new K(7.6,1.6,10.2),label:"Vương Quốc Hỏa",en:"Ignis Caldera",sub:"Ngũ Hỏa Sơn • Đá Hỏa Đỏ"},{id:"tho",pos:new K(-8.2,1.4,9.6),label:"Vương Quốc Thổ",en:"Terrasand Oasis",sub:"Sa Mạc Ốc Đảo • Đá Thổ Nâu"}];function As(){const u=document.createElement("canvas");u.width=128,u.height=128;const t=u.getContext("2d");t.clearRect(0,0,128,128);const s=t.createLinearGradient(16,64,112,64);s.addColorStop(0,"#1e7a3c"),s.addColorStop(.55,"#4ade80"),s.addColorStop(1,"#bbf7d0"),t.fillStyle=s,t.beginPath(),t.moveTo(14,64),t.quadraticCurveTo(64,14,114,64),t.quadraticCurveTo(64,114,14,64),t.closePath(),t.fill(),t.strokeStyle="rgba(255,255,230,0.65)",t.lineWidth=3,t.beginPath(),t.moveTo(18,64),t.lineTo(106,64),t.stroke();const e=new Me(u);return e.colorSpace=de,e}function zs(){const u=document.createElement("canvas");u.width=128,u.height=128;const t=u.getContext("2d");t.clearRect(0,0,128,128);const s=t.createRadialGradient(54,48,4,64,64,52);s.addColorStop(0,"rgba(255, 255, 255, 0.96)"),s.addColorStop(.35,"rgba(125, 211, 252, 0.85)"),s.addColorStop(.72,"rgba(14, 116, 204, 0.55)"),s.addColorStop(1,"rgba(14, 116, 204, 0)"),t.fillStyle=s,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.fill();const e=new Me(u);return e.colorSpace=de,e}function te(u="rgba(255,140,40,0.85)",t="rgba(180,25,10,0)"){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256);for(let a=0;a<14;a++){const r=a/14*Math.PI*2,n=128+Math.cos(r)*(18+a%3*16),o=128+Math.sin(r)*(18+a%4*14),f=55+a%3*20,d=e.createRadialGradient(n,o,6,n,o,f);d.addColorStop(0,u),d.addColorStop(1,t),e.fillStyle=d,e.beginPath(),e.arc(n,o,f,0,Math.PI*2),e.fill()}const i=new Me(s);return i.colorSpace=de,i}function Ls(u,t){return new Rt({uniforms:{uTime:{value:0},uColor:{value:new vt(t)},uIntensity:{value:1},uMode:{value:u}},vertexShader:`
      uniform float uTime;
      uniform int uMode;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Organic wave / flame / wind undulation along beam length (z in 0..1)!
        float taper = sin(uv.y * 3.14159);
        if (uMode == 2) {
          // Surging ocean wave ripple
          pos.x += sin(uv.y * 18.0 - uTime * 11.0) * 0.22 * taper;
          pos.y += cos(uv.y * 14.0 - uTime * 9.0) * 0.16 * taper;
        } else if (uMode == 3) {
          // Flickering roaring fire tongue
          pos.x += sin(uv.y * 24.0 - uTime * 16.0) * 0.18 * taper;
          pos.y += sin(uv.y * 19.0 - uTime * 13.0 + 1.4) * 0.18 * taper;
        } else if (uMode == 1) {
          // Flowing vine/nature ribbon sway
          pos.x += sin(uv.y * 10.0 - uTime * 6.5) * 0.14 * taper;
        }
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform int uMode;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.1;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float radial = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float endFade = smoothstep(0.0, 0.07, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        vec3 col = uColor;
        float alpha = 0.0;

        if (uMode == 0) {
          // KIM: Razor-sharp metallic light slashes & crystalline streaks
          float streak = pow(noise(vec2(vUv.x * 26.0, vUv.y * 14.0 - uTime * 18.0)), 1.7);
          float edge = pow(max(0.0, radial), 1.3);
          col = mix(vec3(0.85, 0.62, 0.12), vec3(1.0, 0.98, 0.85), streak * 0.85 + pow(edge, 2.0) * 0.6);
          alpha = edge * (0.45 + 0.8 * streak);
        } else if (uMode == 1) {
          // MOC: Flowing emerald wind ribbons + glowing botanical veins
          float vein = smoothstep(0.42, 0.78, fbm(vec2(vUv.x * 7.0 + sin(vUv.y * 8.0 - uTime * 5.0), vUv.y * 9.0 - uTime * 7.0)));
          col = mix(vec3(0.08, 0.58, 0.28), vec3(0.75, 1.0, 0.78), vein);
          alpha = pow(max(0.0, radial), 1.4) * (0.35 + 0.85 * vein);
        } else if (uMode == 2) {
          // THUY: Surging ocean-wave caustic torrent with white sea-foam crests!
          float wave = fbm(vec2(vUv.x * 9.0, vUv.y * 15.0 - uTime * 11.0));
          float foam = smoothstep(0.62, 0.82, wave);
          col = mix(vec3(0.05, 0.42, 0.88), vec3(0.45, 0.88, 1.0), wave);
          col = mix(col, vec3(0.96, 0.99, 1.0), foam * 0.9);
          alpha = pow(max(0.0, radial), 1.15) * (0.45 + 0.75 * wave + foam * 0.35);
        } else if (uMode == 3) {
          // HOA: Roaring turbulent solar fire & molten magma flames!
          float fire = fbm(vec2(vUv.x * 10.0, vUv.y * 16.0 - uTime * 14.0));
          float core = pow(max(0.0, radial), 1.5) * fire;
          col = mix(vec3(0.78, 0.12, 0.04), vec3(1.0, 0.52, 0.08), smoothstep(0.25, 0.65, fire));
          col = mix(col, vec3(1.0, 0.96, 0.72), smoothstep(0.62, 0.88, core * 1.6));
          alpha = smoothstep(0.18, 0.75, pow(max(0.0, radial), 1.1) * (0.55 + fire));
        } else {
          // THO: Swirling amber-brown desert sandstorm & glowing tectonic veins!
          float sand = fbm(vec2(vUv.x * 12.0 + uTime * 2.0, vUv.y * 14.0 - uTime * 10.0));
          float crack = smoothstep(0.68, 0.86, sand);
          col = mix(vec3(0.45, 0.26, 0.12), vec3(0.84, 0.56, 0.28), sand);
          col = mix(col, vec3(1.0, 0.84, 0.48), crack * 0.75);
          alpha = pow(max(0.0, radial), 1.2) * (0.48 + 0.65 * sand);
        }

        gl_FragColor = vec4(col * (1.25 * uIntensity), clamp(alpha * endFade * uIntensity, 0.0, 0.95));
      }
    `,transparent:!0,blending:Et,depthWrite:!1,side:bt})}function Bs(){return new Rt({uniforms:{uTime:{value:0},uPower:{value:1},uShatter:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPower;
      uniform float uShatter;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p *= 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);

        // Twisted swirling dark abyssal smoke clouds
        vec2 swirlUv = vec2(ang * 2.2 + r * 4.5 - uTime * 1.4, r * 3.5 - uTime * 0.9);
        float smoke = fbm(swirlUv);
        float smoke2 = fbm(swirlUv * 1.9 + vec2(uTime * 0.7, -uTime * 0.5));

        // Pitch-black abyssal maw at center with ragged smoky crimson-violet edges
        float coreMask = smoothstep(0.24, 0.42, r + smoke * 0.14);
        float rimGlow = smoothstep(0.18, 0.46, r) * smoothstep(0.95, 0.34, r);
        float lightning = pow(smoothstep(0.62, 0.85, smoke2), 3.0);

        vec3 voidBlack = vec3(0.02, 0.008, 0.035);
        vec3 darkPurple = vec3(0.28, 0.05, 0.46);
        vec3 bloodCrimson = vec3(0.68, 0.07, 0.18);
        vec3 crackGold = vec3(1.0, 0.92, 0.72);

        vec3 col = mix(voidBlack, mix(darkPurple, bloodCrimson, smoke2), rimGlow * smoke * 1.45);
        col += vec3(0.85, 0.25, 1.0) * lightning * rimGlow * 1.3;
        // Golden purifying fractures splitting Darkness during Act 3 clash!
        float fractures = smoothstep(0.56, 0.72, smoke2) * uShatter;
        col = mix(col, crackGold * 1.6, fractures * smoothstep(0.85, 0.1, r));

        float outerFade = smoothstep(1.0, 0.32, r + (smoke - 0.5) * 0.32);
        float alpha = outerFade * (0.94 - coreMask * 0.12) * uPower;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
      }
    `,transparent:!0,depthWrite:!1,side:bt})}function Ds(){return new Rt({uniforms:{uTime:{value:0},uDarkness:{value:1},uGolden:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uDarkness;
      uniform float uGolden;
      varying vec3 vDir;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
              mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
              mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z
        );
      }
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.06 + vec3(0.3, -0.2, 0.15);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 p = vDir * 3.6 + vec3(uTime * 0.055, -uTime * 0.035, uTime * 0.045);
        float n = fbm(p);
        float n2 = fbm(p * 2.2 - vec3(uTime * 0.1));

        vec3 voidCol = vec3(0.012, 0.008, 0.028);
        vec3 abyssCol = mix(vec3(0.28, 0.03, 0.14), vec3(0.18, 0.04, 0.34), n2);
        vec3 cosmosCol = mix(vec3(0.03, 0.06, 0.16), vec3(0.10, 0.15, 0.30), n);
        vec3 dawnCol = mix(vec3(0.16, 0.34, 0.62), vec3(0.86, 0.72, 0.46), clamp(vDir.y * -0.5 + 0.62, 0.0, 1.0));

        vec3 darkNebula = mix(voidCol, abyssCol, smoothstep(0.36, 0.80, n) * uDarkness);
        vec3 base = mix(cosmosCol, darkNebula, uDarkness);
        base = mix(base, dawnCol, uGolden);

        float star = pow(hash(floor(vDir * 240.0)), 22.0) * (1.0 - uGolden * 0.72);
        base += vec3(1.0, 0.95, 0.86) * star * 1.4;

        gl_FragColor = vec4(base, 1.0);
      }
    `,side:je,depthWrite:!1})}class Gs{constructor(t){this.onComplete=t,this.canvas=document.getElementById("intro-canvas"),this.badgeEl=document.getElementById("intro-chapter-badge"),this.titleEl=document.getElementById("intro-act-title"),this.subEl=document.getElementById("intro-subtitle"),this.fillEl=document.getElementById("intro-timeline-fill"),this.dotsEl=document.getElementById("intro-act-dots"),this.trackEl=document.getElementById("intro-timeline-track"),this.stonesOverlay=document.getElementById("intro-stones-overlay"),this.villainsOverlay=document.getElementById("intro-villains-overlay"),this.realmCardsEl=document.getElementById("intro-realm-cards"),this.btnPause=document.getElementById("btn-intro-pause"),this.btnMute=document.getElementById("btn-intro-mute"),this.btnSkip=document.getElementById("btn-intro-skip"),this.totalDuration=jt.reduce((e,i)=>e+i.duration,0),this.actStarts=[];let s=0;for(const e of jt)this.actStarts.push(s),s+=e.duration;this.elapsed=0,this.currentActIdx=-1,this.running=!1,this.paused=!1,this.rafId=null,this.lastTime=0,this.stoneGroups=[],this.elementalStreams=[],this.darkSmokeLayers=[],this.darkLightningBolts=[],this.worldComets=[],this.palaceRings=[],this.starParticles=null,this.shockwaveSphere=null,this._initWebGL(),this._build3DCinemaStages(),this._buildTimeline(),this._bindEvents(),Be().then(e=>{e.length&&this.stoneGroups.forEach((i,a)=>{i.userData.sprite&&e[a]&&(i.userData.sprite.material.map=e[a],i.userData.sprite.material.needsUpdate=!0)})})}_initWebGL(){this.scene=new De,this.camera=new Ge(50,window.innerWidth/window.innerHeight,.1,400),this.renderer=new $e({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=xe,this.renderer.toneMappingExposure=.88;const t=new Ne(this.renderer);this.scene.environment=t.fromScene(new He,.04).texture,this.scene.environmentIntensity=.34,t.dispose(),this.composer=new Ye(this.renderer),this.composer.addPass(new Qe(this.scene,this.camera)),this.bloomPass=new Yt(new Gt(window.innerWidth,window.innerHeight),.34,.38,.96),this.composer.addPass(this.bloomPass),this.composer.addPass(new Xe),this.scene.add(new Fe(12114175,2497075,.58)),this.keyLight=new Ue(16773324,1.45),this.keyLight.position.set(22,36,20),this.scene.add(this.keyLight),this.skyMat=Ds(),this.scene.add(new l(new Ht(190,32,24),this.skyMat))}_build3DCinemaStages(){const t=ie("#ffffff","#ffe8a3","rgba(0,0,0,0)"),s=As(),e=Kt("green"),i=zs(),a=te("rgba(255,135,35,0.85)","rgba(180,25,10,0)"),r=te("rgba(198,131,70,0.75)","rgba(92,55,22,0)"),n=te("rgba(46,12,68,0.72)","rgba(5,2,10,0)");this.darkGroup=new tt,this.abyssVortexMat=Bs(),this.abyssVortexMesh=new l(new yt(16,16),this.abyssVortexMat),this.darkGroup.add(this.abyssVortexMesh);for(let M=0;M<10;M++){const L=new kt(new It({map:n,transparent:!0,opacity:.65,depthWrite:!1})),R=M/10*Math.PI*2,G=2.8+M%3*1.4;L.position.set(Math.cos(R)*G,Math.sin(R)*G*.8,(M%2-.5)*2);const W=5.5+M%3*2.2;L.scale.set(W,W,1),this.darkGroup.add(L),this.darkSmokeLayers.push({sprite:L,ang:R,dist:G,speed:.35+M%3*.14})}for(let M=0;M<6;M++){const L=new ce,R=new Float32Array(27);L.setAttribute("position",new Qt(R,3));const G=new ds(L,new us({color:M%2===0?15235577:16007006,transparent:!0,opacity:.85,blending:Et}));this.darkGroup.add(G),this.darkLightningBolts.push({line:G,phase:M*1.3})}const f=new ps().load("./assets/villains/06_dai_phan_dien.jpg");f.colorSpace=de,this.bossApparition=new l(new yt(7.2,9.2),new Rt({uniforms:{uMap:{value:f},uOpacity:{value:0},uDissolve:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform sampler2D uMap;
          uniform float uOpacity;
          uniform float uDissolve;
          varying vec2 vUv;
          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          void main() {
            vec4 tex = texture2D(uMap, vUv);
            // Soft elliptical dark-mist feather mask so image melts organically into the dark vortex!
            vec2 d = (vUv - 0.5) * vec2(2.0, 2.0);
            float mask = smoothstep(1.0, 0.38, length(d));
            float n = hash(floor(vUv * 42.0));
            if (n < uDissolve) discard;
            float burnEdge = smoothstep(uDissolve, uDissolve + 0.14, n);
            vec3 col = mix(vec3(1.0, 0.85, 0.45) * 1.5, tex.rgb * vec3(1.05, 0.9, 1.15), burnEdge);
            gl_FragColor = vec4(col, mask * uOpacity);
          }
        `,transparent:!0,depthWrite:!1})),this.bossApparition.position.set(0,.8,.5),this.darkGroup.add(this.bossApparition),this.scene.add(this.darkGroup),this.stonesStageGroup=new tt;const d=new Dt({color:16106818,transparent:!0,opacity:.42});this.sacredRing=new tt,this.sacredRing.add(new l(new _t(6.8,.05,8,72),d),new l(new _t(5.6,.035,8,72),d)),this.stonesStageGroup.add(this.sacredRing),ae.forEach((M,L)=>{const R=ft[M],G=new tt,W=new kt(new It({map:ie("#ffffff",R.color,"rgba(0,0,0,0)"),transparent:!0,depthWrite:!1}));W.scale.set(3.2,3.2,1),G.add(W),G.userData.sprite=W;const et=new kt(new It({map:ie("#ffffff",R.color,"rgba(0,0,0,0)"),transparent:!0,blending:Et,opacity:.25,depthWrite:!1}));et.scale.set(4.1,4.1,1),G.add(et);const Tt=new tt;for(let k=0;k<6;k++){const T=k/6*Math.PI*2;let b;M==="kim"?(b=new l(new Bt(.16,0),new v({color:16106818,metalness:.9,roughness:.2})),b.scale.set(.5,1.8,.5)):M==="moc"?(b=new kt(new It({map:s,transparent:!0,depthWrite:!1})),b.scale.set(.52,.52,1)):M==="thuy"?(b=new kt(new It({map:i,transparent:!0,depthWrite:!1})),b.scale.set(.38,.38,1)):M==="hoa"?(b=new kt(new It({map:a,transparent:!0,blending:Et,depthWrite:!1})),b.scale.set(.65,.65,1)):b=new l(new Ie(.16,0),new v({color:10906168,roughness:.82})),b.position.set(Math.cos(T)*1.45,Math.sin(T)*1.2,(k%2-.5)*.6),Tt.add(b)}G.add(Tt),G.userData.orbitGroup=Tt,this.stonesStageGroup.add(G),this.stoneGroups.push(G);const p=new tt;p.visible=!1;const _=Ls(L,R.colorHex),$=new it(.24,.48,1,20,28,!0);$.translate(0,.5,0),$.rotateX(Math.PI/2);const O=new l($,_);p.add(O);const H=[];if(M==="kim"){const k=new v({color:16106818,emissive:14261030,emissiveIntensity:.85,metalness:.92,roughness:.18}),T=new v({color:3025445,roughness:.5,metalness:.4});for(let b=0;b<18;b++){const y=b%2===0,N=y?new l(new wt(.14,1.1,4),k):new l(new Bt(.2,0),T);y&&(N.rotation.x=Math.PI/2),p.add(N),H.push({mesh:N,phase:b/18,rad:.35+b%3*.25,spin:5.5,speed:1.65})}}else if(M==="moc"){const k=new v({color:2263867,emissive:1467700,emissiveIntensity:.55,roughness:.65});for(let T=0;T<2;T++){const b=[];for(let N=0;N<=24;N++){const at=N/24,j=at*Math.PI*6+T*Math.PI,P=.35+Math.sin(at*Math.PI)*.35;b.push(new K(Math.cos(j)*P,Math.sin(j)*P,at))}const y=new l(new Xt(new Zt(b),40,.055,6,!1),k);p.add(y)}for(let T=0;T<24;T++){const b=new kt(new It({map:T%4===0?e:s,transparent:!0,depthWrite:!1})),y=T%4===0?.95:.58;b.scale.set(y,y,1),p.add(b),H.push({mesh:b,phase:T/24,rad:.45+T%4*.22,spin:3.8,speed:1.25,isSprite:!0})}}else if(M==="thuy"){const k=new v({color:3718648,emissive:165063,emissiveIntensity:.7,roughness:.12,metalness:.2,transparent:!0,opacity:.78});for(let T=0;T<2;T++){const b=[];for(let N=0;N<=28;N++){const at=N/28,j=at*Math.PI*5+T*Math.PI,P=.42+Math.sin(at*Math.PI)*.38;b.push(new K(Math.cos(j)*P,Math.sin(j)*P,at))}const y=new l(new Xt(new Zt(b),44,.09,8,!1),k);p.add(y)}for(let T=0;T<26;T++){const b=new kt(new It({map:i,transparent:!0,depthWrite:!1})),y=.35+T%4*.14;b.scale.set(y,y,1),p.add(b),H.push({mesh:b,phase:T/26,rad:.42+T%4*.24,spin:4.5,speed:1.5,isSprite:!0})}}else if(M==="hoa")for(let k=0;k<26;k++){const T=k%2===0,b=new kt(new It({map:T?a:t,color:T?16777215:16743209,transparent:!0,blending:Et,opacity:T?.85:.95,depthWrite:!1})),y=T?1.15+k%3*.35:.36;b.scale.set(y,y,1),p.add(b),H.push({mesh:b,phase:k/26,rad:.32+k%4*.22,spin:6.2,speed:1.85,isSprite:!0})}else{const k=new v({color:9395508,roughness:.85,metalness:.1}),T=new Dt({color:16103524,transparent:!0,opacity:.72});for(let b=0;b<4;b++){const y=new l(new _t(.68,.04,6,8),T);y.position.z=(b+1)*.2,p.add(y)}for(let b=0;b<20;b++){const y=b%2===0,N=y?new kt(new It({map:r,transparent:!0,opacity:.68,depthWrite:!1})):new l(new Ie(.24+b%3*.08,0),k);y&&N.scale.set(1.3,1.3,1),p.add(N),H.push({mesh:N,phase:b/20,rad:.45+b%3*.26,spin:3.4,speed:1.3,isSprite:y})}}this.stonesStageGroup.add(p),this.elementalStreams.push({root:p,mat:_,riders:H,id:M})}),this.shockwaveSphere=new l(new Ht(1,32,24),new Dt({color:16774614,transparent:!0,opacity:0,blending:Et,side:bt,depthWrite:!1})),this.stonesStageGroup.add(this.shockwaveSphere),this.clashFlashSprite=new kt(new It({map:t,transparent:!0,blending:Et,opacity:0,depthWrite:!1})),this.clashFlashSprite.scale.set(14,14,1),this.stonesStageGroup.add(this.clashFlashSprite),this.scene.add(this.stonesStageGroup),this.worldGroup=new tt,this.worldGroup.visible=!1,this.continentOceanMat=new Rt({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 28.0;
          float r = length(p);
          float w = sin(p.x * 1.4 + uTime * 1.8) * cos(p.y * 1.3 - uTime * 1.4) * 0.5 + 0.5;
          float w2 = sin((p.x + p.y) * 2.3 - uTime * 2.4) * 0.5 + 0.5;
          float caust = pow(w * 0.55 + w2 * 0.45, 2.2);
          vec3 col = mix(vec3(0.04, 0.24, 0.48), vec3(0.16, 0.56, 0.78), caust * 0.6 + 0.2);
          col += vec3(0.75, 0.94, 1.0) * smoothstep(0.82, 0.98, caust) * 0.45;
          float edgeFade = smoothstep(14.0, 9.5, r);
          gl_FragColor = vec4(col, edgeFade);
        }
      `,transparent:!0});const g=new l(new Ft(42,72),this.continentOceanMat);g.rotation.x=-Math.PI/2,this.worldGroup.add(g);const S=new yt(34,32,84,84);S.rotateX(-Math.PI/2);const c=S.attributes.position,B=new Float32Array(c.count*3),z=new vt;for(let M=0;M<c.count;M++){const L=c.getX(M),R=c.getZ(M),G=Math.hypot(L*.92,R),W=13.5+Math.sin(Math.atan2(R,L)*5)*2.4+Math.cos(Math.atan2(R,L)*11)*.65;let et=-.8;if(G<W){const Tt=Math.min(1,(W-G)/3.8);et=Tt*(.68+Math.sin(L*.35)*.32+Math.cos(R*.35)*.32+Math.sin(L*.9+R*.7)*.14),R<-6&&(et+=Tt*1.65*Math.abs(Math.sin(L*.55)))}if(L<-9.5&&R<3&&R>-8){const Tt=Math.hypot(L+12.8,R+3.2);et=Tt<2.2?(1-Tt/2.2)*1.05:-.9}c.setY(M,et),et<.05?z.setHex(1466004):R<-6.5?z.setHex(7893606):L>5.5&&R<4?z.setHex(2984519):L>2&&R>=4?z.setHex(4334880):L<=2&&R>=4?z.setHex(13607006):z.setHex(9156718),B[M*3]=z.r,B[M*3+1]=z.g,B[M*3+2]=z.b}S.setAttribute("color",new Qt(B,3)),S.computeVertexNormals(),this.worldGroup.add(new l(S,new v({vertexColors:!0,roughness:.78})));const m=new v({color:6446162,roughness:.58,metalness:.22}),w=new v({color:16106818,emissive:14261030,emissiveIntensity:1,metalness:.9,roughness:.18}),I=new tt;I.position.set(0,.8,-11.5),I.add(new l(new wt(2.2,4.6,8),m)),[-1.4,1.3].forEach((M,L)=>{const R=new l(new wt(1.1,2.8+L*.4,7),m);R.position.set(M,-.8,.5),I.add(R)});const D=new l(new Bt(.75,1),w);D.scale.set(.8,1.8,.8),D.position.y=2.7,I.add(D),this.worldGroup.add(I);const Q=new tt;Q.position.set(12.2,.8,-2.5);const X=new l(new it(.38,.82,3,12),new v({color:7031602,roughness:.82}));X.position.y=1.4,Q.add(X);const dt=new Dt({map:e,alphaTest:.28,side:bt,transparent:!0});for(let M=0;M<10;M++){const L=M/10*Math.PI*2,R=new l(new yt(3.2,3.2),dt);R.position.set(Math.cos(L)*1.1,3.2+M%3*.45,Math.sin(L)*1.1),R.rotation.set(.3,L,0),Q.add(R)}this.worldGroup.add(Q);const mt=new v({color:2824470,roughness:.85}),xt=new Dt({color:16734751}),Ut=new l(new it(.65,1.75,3.2,12),mt);Ut.position.set(7.6,1.6,10.2);const At=new l(new Ft(.62,14),xt);At.rotation.x=-Math.PI/2,At.position.set(7.6,3.22,10.2),this.worldGroup.add(Ut,At);for(let M=0;M<5;M++){const L=M/5*Math.PI*2,R=new l(new it(.38,1,1.9,10),mt);R.position.set(7.6+Math.cos(L)*2.5,.95,10.2+Math.sin(L)*2.5),this.worldGroup.add(R)}const E=new l(new Ft(1.8,24),new Dt({color:3003583}));E.rotation.x=-Math.PI/2,E.position.set(-8.2,.88,9.6);const Mt=new l(new wt(1.5,2.4,4),new v({color:12749382,roughness:.72}));Mt.rotation.y=Math.PI/4,Mt.position.set(-6.4,1.8,8.2),this.worldGroup.add(E,Mt);const Ct=new l(new _t(1.6,.14,12,36),new v({color:3718648,emissive:2726143,emissiveIntensity:1.2}));Ct.position.set(-12.8,1.7,-3.2),this.worldGroup.add(Ct);const Vt=te("rgba(255,252,244,0.45)","rgba(255,252,244,0)");this.continentClouds=[];for(let M=0;M<12;M++){const L=new kt(new It({map:Vt,transparent:!0,opacity:.42,depthWrite:!1})),R=M/12*Math.PI*2,G=6+M%3*5.2;L.position.set(Math.cos(R)*G,5.6+M%3*1.1,Math.sin(R)*G),L.scale.set(7.5,4.2,1),this.worldGroup.add(L),this.continentClouds.push({sp:L,a:R,r:G})}_e.forEach(M=>{const L=ft[M.id],R=M.pos.clone().multiplyScalar(.5);R.y=9.5;const G=new Zt([new K(0,2.2,0),R,M.pos]),W=new l(new Xt(G,36,.1,8,!1),new Dt({color:L.colorHex,transparent:!0,opacity:.75,blending:Et}));W.visible=!1,this.worldGroup.add(W);const et=new l(new qt(.8,1.25,32),new Dt({color:L.colorHex,transparent:!0,opacity:.85,side:bt}));et.rotation.x=-Math.PI/2,et.position.set(M.pos.x,M.pos.y+.1,M.pos.z),et.visible=!1,this.worldGroup.add(et),this.worldComets.push({target:M,curve:G,trail:W,impactRing:et})}),this.scene.add(this.worldGroup),this.capitalGroup=new tt;const{palace:C,sunRings:Z}=Ve();this.palaceRings=Z,this.capitalGroup.add(C);const V=new l(new it(96,102,.8,64),new v({color:14274493,roughness:.48}));V.position.y=-.4,this.capitalGroup.add(V);const rt=te("rgba(255,244,218,0.45)","rgba(255,244,218,0)");for(let M=0;M<14;M++){const L=M/14*Math.PI*2,R=new kt(new It({map:rt,transparent:!0,opacity:.55,depthWrite:!1}));R.position.set(Math.cos(L)*86,4+M%3*5,Math.sin(L)*86),R.scale.set(42,22,1),this.capitalGroup.add(R)}this.capitalGroup.visible=!1,this.scene.add(this.capitalGroup);const ct=260,ut=new Float32Array(ct*3);for(let M=0;M<ct;M++)ut[M*3]=(Math.random()-.5)*70,ut[M*3+1]=(Math.random()-.5)*45,ut[M*3+2]=(Math.random()-.5)*70;const gt=new ce;gt.setAttribute("position",new Qt(ut,3)),this.starParticles=new We(gt,new Oe({color:16771235,size:.16,transparent:!0,opacity:.65,blending:Et})),this.scene.add(this.starParticles)}_updateLightningBolts(t){for(let s=0;s<this.darkLightningBolts.length;s++){const e=this.darkLightningBolts[s],i=Math.sin(t*22+e.phase*7)>.35;if(e.line.visible=i,!i)continue;const a=e.line.geometry.attributes.position,r=s/this.darkLightningBolts.length*Math.PI*2+Math.floor(t*9+s)*.6;for(let n=0;n<9;n++){const f=1.8+n/8*8.2,d=n===0?0:Math.sin(t*40+n*13+s)*.95,g=r+Math.PI/2;a.setXYZ(n,Math.cos(r)*f+Math.cos(g)*d,Math.sin(r)*f*.85+Math.sin(g)*d,Math.cos(n*3+t*15)*.8)}a.needsUpdate=!0}}_buildTimeline(){this.dotsEl.innerHTML="",jt.forEach((t,s)=>{const e=document.createElement("button");e.className="act-dot",e.innerHTML=`<span class="dot-pip"></span><span class="dot-name">${s+1}. ${t.title.split(" ").slice(0,2).join(" ")}</span>`,e.addEventListener("click",()=>{U.playUIClick(),this.elapsed=this.actStarts[s]+.05,this._syncAct(!0)}),this.dotsEl.appendChild(e)})}_bindEvents(){window.addEventListener("resize",()=>this.resize()),this.btnPause.addEventListener("click",()=>{U.playUIClick(),this.paused=!this.paused,this.btnPause.textContent=this.paused?"Tiếp tục ▶":"Tạm dừng",this.paused||(this.lastTime=performance.now())}),this.btnMute.addEventListener("click",()=>{const t=U.toggleMute();this.btnMute.textContent=t?"Âm thanh: Tắt":"Âm thanh: Bật"}),this.btnSkip.addEventListener("click",()=>{U.playUIClick(),this.stop(),this.onComplete()}),this.trackEl.addEventListener("click",t=>{const s=this.trackEl.getBoundingClientRect(),e=Math.max(0,Math.min(.995,(t.clientX-s.left)/s.width));this.elapsed=e*this.totalDuration,this._syncAct(!0)})}resize(){const t=window.innerWidth,s=window.innerHeight;this.camera.aspect=t/s,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,s),this.composer.setSize(t,s)}start(){this.resize(),this.elapsed=0,this.currentActIdx=-1,this.paused=!1,this.btnPause.textContent="Tạm dừng",this.btnMute.textContent=U.muted?"Âm thanh: Tắt":"Âm thanh: Bật",this.running=!0,this.lastTime=performance.now(),U.startAmbience("intro"),this._syncAct(!0),this._loop(this.lastTime)}stop(){this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.stonesOverlay.classList.add("hidden"),this.villainsOverlay.classList.add("hidden"),this.realmCardsEl.classList.add("hidden")}_getActState(){let t=jt.length-1;for(let a=0;a<jt.length;a++)if(this.elapsed<this.actStarts[a]+jt[a].duration){t=a;break}const s=jt[t],e=Math.max(0,this.elapsed-this.actStarts[t]),i=Math.min(1,e/s.duration);return{idx:t,act:s,localT:e,progress:i}}_syncAct(t=!1){const{idx:s,act:e}=this._getActState();s!==this.currentActIdx&&(this.currentActIdx=s,this.badgeEl.textContent=e.chapter,this.titleEl.textContent=e.title,this.subEl.textContent=e.subtitle,this.titleEl.classList.remove("fade-in"),this.subEl.classList.remove("fade-in"),this.titleEl.offsetWidth,this.titleEl.classList.add("fade-in"),this.subEl.classList.add("fade-in"),this.dotsEl.querySelectorAll(".act-dot").forEach((a,r)=>{a.classList.toggle("active",r===s),a.classList.toggle("done",r<s)}),this.stonesOverlay.classList.add("hidden"),e.id==="chaos"?(this._populateVillainsShowcase("all"),this.villainsOverlay.classList.remove("hidden")):e.id==="awakening"?(this._populateVillainsShowcase("boss"),this.villainsOverlay.classList.remove("hidden")):this.villainsOverlay.classList.add("hidden"),this.realmCardsEl.classList.toggle("hidden",e.id!=="scatter"),e.id==="scatter"&&this._populateRealmCards(),(t||this.running)&&U.playIntroCue(e.id))}_populateVillainsShowcase(t="all"){if(t==="boss"){const e=Lt[5];this.villainsOverlay.innerHTML=`
        <div class="villain-mist-boss" style="--c:${e.color}">
          <img src="${e.art}" alt="${e.name}" />
          <div class="villain-mist-title">
            <span>${e.icon} ${e.name.toUpperCase()}</span>
            <small>${e.power}</small>
          </div>
        </div>
      `;return}const s=[Lt[0],Lt[1],Lt[5],Lt[2],Lt[3],Lt[4]];this.villainsOverlay.innerHTML=`
      <div class="villain-mural-stage">
        ${s.map((e,i)=>`
          <div class="villain-mist-panel ${e.id==="supreme_overlord"?"overlord":""}" style="--c:${e.color}; animation-delay:${i*.16}s">
            <img src="${e.art}" alt="${e.name}" />
            <div class="v-mist-label">
              <strong>${e.icon} ${e.name}</strong>
              <span>${e.colorName}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `}_populateRealmCards(){this.realmCardsEl.innerHTML=_e.map((t,s)=>{const e=ft[t.id];return`
        <div class="realm-pin" data-idx="${s}" style="--c:${e.color}">
          <div class="realm-pin-dot"></div>
          <div class="realm-pin-card">
            <strong>${t.label}</strong>
            <em class="realm-en-name">${t.en}</em>
            <span>${t.sub}</span>
          </div>
        </div>
      `}).join("")}_loop(t){if(!this.running)return;this.rafId=requestAnimationFrame(e=>this._loop(e));const s=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,!this.paused){if(this.elapsed+=s,this.elapsed>=this.totalDuration){this.stop(),this.onComplete();return}this._syncAct(!1)}this.fillEl.style.width=`${this.elapsed/this.totalDuration*100}%`,this._update3DScene(t/1e3,s),this.composer.render()}_update3DScene(t,s){const{act:e,progress:i}=this._getActState();if(this.skyMat.uniforms.uTime.value=t,this.abyssVortexMat.uniforms.uTime.value=t,this.starParticles.rotation.y=t*.03,this.darkGroup.visible=e.id==="chaos"||e.id==="clash"||e.id==="awakening",this.stonesStageGroup.visible=e.id==="stones"||e.id==="clash"||e.id==="scatter"||e.id==="awakening",this.worldGroup.visible=e.id==="scatter",this.capitalGroup.visible=e.id==="capital",this.sacredRing.visible=e.id==="stones",this.shockwaveSphere.material.opacity=0,this.clashFlashSprite.material.opacity=0,this.bossApparition.material.uniforms.uOpacity.value=0,this.bossApparition.material.uniforms.uDissolve.value=0,this.elementalStreams.forEach(a=>{a.root.visible=!1,a.mat.uniforms.uTime.value=t}),this.stoneGroups.forEach((a,r)=>{a.userData.orbitGroup&&(a.userData.orbitGroup.rotation.y=t*1.45+r,a.userData.orbitGroup.rotation.z=Math.sin(t*.9+r)*.35)}),this.darkGroup.visible){this.abyssVortexMesh.lookAt(this.camera.position),this.bossApparition.lookAt(this.camera.position),this._updateLightningBolts(t);for(const a of this.darkSmokeLayers){const r=a.ang+t*a.speed;a.sprite.position.x=Math.cos(r)*a.dist,a.sprite.position.y=Math.sin(r)*a.dist*.8}}if(e.id==="chaos")this.skyMat.uniforms.uDarkness.value=1,this.skyMat.uniforms.uGolden.value=0,this.bloomPass.strength=.36,this.abyssVortexMat.uniforms.uPower.value=.95,this.abyssVortexMat.uniforms.uShatter.value=0,this.darkGroup.position.set(0,.5,-5),this.darkGroup.scale.setScalar(1+i*.25),this.camera.position.set(Math.sin(t*.35)*3.5,1.5,18-i*3.5),this.camera.lookAt(0,.5,-4);else if(e.id==="stones")this.skyMat.uniforms.uDarkness.value=.25,this.skyMat.uniforms.uGolden.value=0,this.bloomPass.strength=.3,this.sacredRing.rotation.z=t*.28,this.sacredRing.position.set(0,.6,-2),this.stoneGroups.forEach((a,r)=>{const n=Math.min(1,Math.max(0,(i-r*.09)/.35)),o=1-Math.pow(1-n,3),f=(r-2)*3.85,d=.8+Math.sin(t*2.1+r*1.1)*.35+(1-o)*11,g=Math.abs(r-2)*-1.1;a.position.set(f,d,g),a.scale.setScalar(.3+o*.95)}),this.camera.position.set(Math.sin(t*.35)*3,1.8,16.5-i*1.8),this.camera.lookAt(0,.7,0);else if(e.id==="clash"){this.skyMat.uniforms.uDarkness.value=Math.max(.12,1-Math.max(0,i-.58)*2.1),this.skyMat.uniforms.uGolden.value=Math.max(0,(i-.62)*.82),this.bloomPass.strength=.44;const a=new K(0,.8,-5.5),r=Math.max(.12,1-Math.max(0,i-.5)*1.65);this.darkGroup.position.copy(a),this.darkGroup.scale.setScalar(r),this.abyssVortexMat.uniforms.uPower.value=Math.max(.08,1-Math.max(0,i-.62)*2.4),this.abyssVortexMat.uniforms.uShatter.value=Math.min(1,Math.max(0,(i-.25)*1.8)),this.bossApparition.material.uniforms.uOpacity.value=Math.max(0,.88*(1-Math.max(0,i-.65)*2.8)),this.bossApparition.material.uniforms.uDissolve.value=Math.min(.98,Math.max(0,(i-.42)*1.85));const n=Math.min(1,i*3)*(i>.82?Math.max(0,1-(i-.82)*5.2):1),o=Math.min(1,i*3.4);if(this.stoneGroups.forEach((d,g)=>{const S=g/5*Math.PI*2-Math.PI/2+t*.32,c=7.6-Math.min(1,i)*1.1,B=new K(Math.cos(S)*c,Math.sin(S)*c*.68+.9,5.2);d.position.copy(B),d.scale.setScalar(1.02);const z=this.elementalStreams[g];z.root.visible=n>.02,z.root.position.copy(B),z.root.lookAt(a);const m=B.distanceTo(a)*o;z.root.scale.set(1,1,Math.max(.1,m)),z.mat.uniforms.uIntensity.value=n;for(const w of z.riders){const I=(t*w.speed+w.phase)%1,D=I*Math.PI*6+t*w.spin+w.phase*12,Q=w.rad*(.35+Math.sin(I*Math.PI)*.95);w.mesh.position.set(Math.cos(D)*Q,Math.sin(D)*Q,I),w.isSprite||(w.mesh.rotation.z=D,w.mesh.rotation.y+=s*5);const X=1/Math.max(1,m);w.isSprite||(w.mesh.scale.z=X*1.25)}}),i>.48){const d=(i-.48)/.52;this.shockwaveSphere.position.copy(a),this.shockwaveSphere.scale.setScalar(1+d*24),this.shockwaveSphere.material.opacity=Math.max(0,.28*(1-d)),this.clashFlashSprite.position.copy(a),this.clashFlashSprite.scale.setScalar(7+Math.sin(d*Math.PI)*14),this.clashFlashSprite.material.opacity=Math.max(0,Math.sin(d*Math.PI)*.36)}const f=i>.36&&i<.72?.24:0;this.camera.position.set(Math.sin(i*1.25-.55)*14.5+(Math.random()-.5)*f,3.2+(Math.random()-.5)*f,16.2-i*2),this.camera.lookAt(0,.8,-1.8)}else if(e.id==="scatter"){if(this.skyMat.uniforms.uDarkness.value=0,this.skyMat.uniforms.uGolden.value=.38,this.bloomPass.strength=.24,this.continentOceanMat&&(this.continentOceanMat.uniforms.uTime.value=t),this.continentClouds)for(const n of this.continentClouds){const o=n.a+t*.04;n.sp.position.x=Math.cos(o)*n.r,n.sp.position.z=Math.sin(o)*n.r}const a=-.35+i*.65;this.camera.position.set(Math.sin(a)*26,21.5-i*3,Math.cos(a)*26),this.camera.lookAt(0,.5,.5);const r=this.realmCardsEl.querySelectorAll(".realm-pin");this.worldComets.forEach((n,o)=>{var c,B;const f=this.stoneGroups[o],d=o*.14,g=Math.max(0,Math.min(1,(i-d)/.26));if(g<=0){f.position.set(0,2.2,0),f.scale.setScalar(.5),n.trail.visible=!1,n.impactRing.visible=!1,(c=r[o])==null||c.classList.remove("revealed");return}const S=n.curve.getPoint(g);if(f.position.copy(S),f.position.y+=g>=.98?1.8+Math.sin(t*2.5+o)*.35:0,f.scale.setScalar(.88),n.trail.visible=!0,g>=.96){n.impactRing.visible=!0;const z=1+.35*Math.sin(t*4+o);n.impactRing.scale.set(z,z,1);const m=n.target.pos.clone();m.y+=3,m.project(this.camera);const w=(m.x*.5+.5)*window.innerWidth,I=(-m.y*.5+.5)*window.innerHeight,D=r[o];D&&(D.style.left=`${Math.max(120,Math.min(window.innerWidth-120,w))}px`,D.style.top=`${Math.max(105,Math.min(window.innerHeight-210,I))}px`,D.classList.add("revealed"))}else n.impactRing.visible=!1,(B=r[o])==null||B.classList.remove("revealed")})}else if(e.id==="capital"){this.skyMat.uniforms.uDarkness.value=0,this.skyMat.uniforms.uGolden.value=.85,this.bloomPass.strength=.22,this.palaceRings.length>=4&&(this.palaceRings[0].rotation.z=t*.45,this.palaceRings[1].rotation.y=t*.35,this.palaceRings[1].rotation.x=Math.sin(t*.5)*.25,this.palaceRings[2].rotation.y=-t*.52,this.palaceRings[3].rotation.y=t*1.1);const a=1-Math.pow(1-i,2.2),r=Math.sin(i*Math.PI*.6)*32*(1-a*.92),n=42*(1-a)+9.2*a,o=92*(1-a)+14.5*a;this.camera.position.set(r,n,o),this.camera.lookAt(0,20*(1-a)+7.8*a,-8.5)}else e.id==="awakening"&&(this.skyMat.uniforms.uDarkness.value=.72,this.skyMat.uniforms.uGolden.value=.06,this.bloomPass.strength=.34,this.abyssVortexMat.uniforms.uPower.value=.85,this.abyssVortexMat.uniforms.uShatter.value=0,this.darkGroup.position.set(0,1.8,-14),this.darkGroup.scale.setScalar(.85+Math.sin(t*2.5)*.06),this.stoneGroups.forEach((a,r)=>{const n=r/5*Math.PI*2+t*.8,o=6.2*(1-i*.32);a.position.set(Math.cos(n)*o,Math.sin(n)*o*.58+.5,4),a.scale.setScalar(.95+i*.35)}),this.camera.position.set(0,1,16-i*5.8),this.camera.lookAt(0,.8,0))}}class $s{constructor({onReplayIntro:t,onStartWorld:s}){this.onReplayIntro=t,this.onStartWorld=s,this.selectedElement="kim",this.useAltGender=!1,this.activeTab="overview",this.selectedWeaponTier=5,this.customNameTouched=!1,this.pickerEl=document.getElementById("element-picker"),this.primaryImg=document.getElementById("char-primary-img"),this.altCropEl=document.getElementById("char-alt-crop"),this.auraEl=document.getElementById("character-aura"),this.badgeBarEl=document.getElementById("character-badge-bar"),this.inspectorBody=document.getElementById("inspector-body"),this.nameInput=document.getElementById("hero-name-input"),this.btnPrimaryGender=document.getElementById("btn-gender-primary"),this.btnAltGender=document.getElementById("btn-gender-alt"),this.btnEnter=document.getElementById("btn-enter-capital"),this.btnReplay=document.getElementById("btn-replay-intro"),this.btnMute=document.getElementById("btn-select-mute"),this.bgCanvas=document.getElementById("select-bg-canvas"),this.bgCtx=this.bgCanvas.getContext("2d"),this.bgParticles=[],this.running=!1,this.rafId=null,this._initBackgroundParticles(),this._buildElementPicker(),this._bindEvents()}_initBackgroundParticles(){this.bgParticles=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*5e-4,vy:-3e-4-Math.random()*9e-4,size:2+Math.random()*4.5,phase:Math.random()*Math.PI*2}))}_buildElementPicker(){const t={kim:"⚔",moc:"🌿",thuy:"🔱",hoa:"🔥",tho:"🔨"};this.pickerEl.innerHTML=ae.map(s=>{const e=ft[s];return`
        <button class="elem-orb-btn" data-element="${s}" style="--c:${e.color}">
          <span class="orb-circle">${t[s]}</span>
          <span class="orb-text">
            <strong>${e.name}</strong>
            <small>${e.weaponType}</small>
          </span>
        </button>
      `}).join("")}_bindEvents(){window.addEventListener("resize",()=>this.resize()),this.pickerEl.addEventListener("click",t=>{const s=t.target.closest(".elem-orb-btn");if(!s)return;const e=s.dataset.element;e!==this.selectedElement&&(this.selectedElement=e,U.playElementSelect(e),this._renderSelection())}),this.btnPrimaryGender.addEventListener("click",()=>{U.playUIClick(),this.useAltGender=!1,this._renderSelection()}),this.btnAltGender.addEventListener("click",()=>{U.playUIClick(),this.useAltGender=!0,this._renderSelection()}),document.querySelectorAll(".insp-tab").forEach(t=>{t.addEventListener("click",()=>{U.playUIClick(),this.activeTab=t.dataset.tab,document.querySelectorAll(".insp-tab").forEach(s=>s.classList.toggle("active",s===t)),this._renderInspector()})}),this.nameInput.addEventListener("input",()=>{this.customNameTouched=this.nameInput.value.trim().length>0}),this.btnReplay.addEventListener("click",()=>{U.playUIClick(),this.stop(),this.onReplayIntro()}),this.btnMute.addEventListener("click",()=>{const t=U.toggleMute();this.btnMute.textContent=t?"🔇 Đã tắt":"🔊 Âm thanh"}),this.btnEnter.addEventListener("click",()=>{U.playElementSelect(this.selectedElement);const t=ft[this.selectedElement],s=this.useAltGender?t.altDefaultName:t.defaultName,e=this.nameInput.value.trim()||s,i=t.weapons[this.selectedWeaponTier-1]||t.weapons[4];this.stop(),this.onStartWorld({name:e,elementId:this.selectedElement,element:t,gender:this.useAltGender?t.altGender:t.primaryGender,useAltGender:this.useAltGender,weaponTier:this.selectedWeaponTier,weapon:i})})}resize(){const t=Math.min(window.devicePixelRatio||1,2);this.w=window.innerWidth,this.h=window.innerHeight,this.bgCanvas.width=Math.floor(this.w*t),this.bgCanvas.height=Math.floor(this.h*t),this.bgCtx.setTransform(t,0,0,t,0,0)}start(){this.resize(),this.running=!0,this.btnMute.textContent=U.muted?"🔇 Đã tắt":"🔊 Âm thanh",U.startAmbience("select"),this._renderSelection(),this._loop(performance.now())}stop(){this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId)}_renderSelection(){const t=ft[this.selectedElement];if(this.pickerEl.querySelectorAll(".elem-orb-btn").forEach(s=>{s.classList.toggle("active",s.dataset.element===this.selectedElement)}),this.btnPrimaryGender.textContent=`Bản ${t.primaryGender} (Splash Art)`,this.btnAltGender.textContent=`Bản ${t.altGender} (Trang phục tộc)`,this.btnPrimaryGender.classList.toggle("active",!this.useAltGender),this.btnAltGender.classList.toggle("active",this.useAltGender),this.auraEl.style.setProperty("--c",t.color),document.getElementById("screen-select").style.setProperty("--elem-color",t.color),!this.useAltGender)this.primaryImg.classList.remove("hidden"),this.altCropEl.classList.add("hidden"),this.primaryImg.src=t.primaryArt,this.primaryImg.classList.remove("art-enter"),this.primaryImg.offsetWidth,this.primaryImg.classList.add("art-enter");else{this.primaryImg.classList.add("hidden"),this.altCropEl.classList.remove("hidden");const s=t.altLineupIndex*25;this.altCropEl.style.backgroundImage="url('./assets/characters/06_ngu_hanh_ban_gioi_tinh_thu_2.jpg')",this.altCropEl.style.backgroundPosition=`${s}% 45%`,this.altCropEl.classList.remove("art-enter"),this.altCropEl.offsetWidth,this.altCropEl.classList.add("art-enter")}this.badgeBarEl.innerHTML=`
      <span class="stage-pill" style="--c:${t.color}">${t.name} • ${t.title}</span>
      <span class="stage-pill subtle">🏰 ${t.kingdom.name}</span>
      <span class="stage-pill subtle">💎 Đá ${t.stoneColorName}</span>
    `,this.customNameTouched||(this.nameInput.value=this.useAltGender?t.altDefaultName:t.defaultName),this._renderInspector()}_renderInspector(){const t=ft[this.selectedElement];if(this.activeTab==="overview")this.inspectorBody.innerHTML=`
        <div class="insp-section">
          <div class="insp-kicker" style="color:${t.color}">${t.kingdom.name} • ${t.kingdom.direction}</div>
          <p class="insp-desc">${t.kingdom.desc}</p>
          <p class="insp-style-note"><strong>Style trang phục:</strong> ${t.fashionStyle}</p>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bản Vẽ Đa Góc Độ Nhân Vật (Trước • Nghiêng 90° • Sau • 3/4)</div>
          <div class="weapon-sheet-frame">
            <img src="${t.turnaroundArt}" alt="Bản vẽ đa góc độ ${t.name}" />
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Chỉ số Ngũ Hành</div>
          <div class="stat-bars">
            ${this._statRow("Sát thương",t.stats.attack,t.color)}
            ${this._statRow("Phòng thủ",t.stats.defense,t.color)}
            ${this._statRow("Hỗ trợ / Chữa lành",t.stats.support,t.color)}
            ${this._statRow("Cơ động",t.stats.agility,t.color)}
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bộ 5 Chiêu Thức Độc Bản (Render 3D)</div>
          <div class="weapon-sheet-frame" style="margin-bottom:10px;">
            <img src="${t.skillsSheetArt}" alt="5 chiêu thức ${t.name}" />
          </div>
          <div class="skills-list">
            ${t.skills.map(s=>`
              <div class="skill-item">
                <span class="skill-key" style="--c:${t.color}">${s.key}</span>
                <div>
                  <strong>${s.name}</strong>
                  <p>${s.desc}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;else if(this.activeTab==="weapons"){const s=t.weapons[this.selectedWeaponTier-1];this.inspectorBody.innerHTML=`
        <div class="insp-section">
          <div class="insp-kicker" style="color:${t.color}">${t.weaponType} • 5 Cấp Độ Tiến Hóa</div>
          <p class="insp-desc">${t.weaponSummary}</p>
          <div class="weapon-sheet-frame">
            <img src="${t.weaponSheet}" alt="5 mẫu ${t.weaponType}" />
          </div>
          <div class="weapon-tier-selector">
            ${t.weapons.map(e=>`
              <button class="tier-btn ${e.tier===this.selectedWeaponTier?"active":""}" data-tier="${e.tier}" style="--c:${t.color}">
                Bậc ${e.tier}
              </button>
            `).join("")}
          </div>
          <div class="weapon-detail-box" style="--c:${t.color}">
            <div class="weapon-detail-head">
              <strong>${s.name}</strong>
              <span class="rarity-tag">${s.rarity}</span>
            </div>
            <p>${s.desc}</p>
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bản Vẽ Kỹ Thuật Đa Góc Độ — ${t.weapons[4].name}</div>
          <div class="weapon-sheet-frame">
            <img src="${t.weaponMultiAngleArt}" alt="Đa góc độ ${t.weapons[4].name}" />
          </div>
        </div>
      `,this.inspectorBody.querySelectorAll(".tier-btn").forEach(e=>{e.addEventListener("click",()=>{U.playUIClick(),this.selectedWeaponTier=Number(e.dataset.tier),this._renderInspector()})})}else if(this.activeTab==="stone"){const s=t.stoneIndex*25;this.inspectorBody.innerHTML=`
        <div class="insp-section">
          <div class="insp-kicker" style="color:${t.color}">${t.stoneName} • Màu ${t.stoneColorName}</div>
          <div class="stone-showcase-box" style="--c:${t.color}">
            <div class="stone-crop-preview" style="background-image:url('./assets/stones/bo_5_vien_da_ngu_hanh.jpg'); background-position:${s}% 52%;"></div>
            <div class="stone-lore-col">
              <p>${t.stoneLore}</p>
              <div class="stone-perk">✦ Nội tại: Bay quanh vai nhân vật & cộng hưởng với Đài Ngũ Hành tại Thánh Đô Nguyên Tố.</div>
            </div>
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Kẻ Thù Phản Diện Đe Dọa Vương Quốc Của Bạn</div>
          ${(()=>{const e=Lt.find(i=>i.targetElementId===t.id)||Lt[5];return`
              <div class="nemesis-mini-card" style="--c:${e.color}">
                <img src="${e.art}" alt="${e.name}" />
                <div>
                  <strong style="color:${e.color}">${e.icon} ${e.name} (${e.colorName})</strong>
                  <p>${e.power}</p>
                  <small>Trùm cuối: 👑 Đại Phản Diện (Bạch tuộc – Cá sấu – Sư tử)</small>
                </div>
              </div>
            `})()}
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Hệ Phụ Phe Thiện Đồng Minh</div>
          <div class="faction-pills">
            ${ve.light.map(e=>`<span class="f-pill light" style="--c:${e.color}">✦ ${e.name}</span>`).join("")}
          </div>
          <p class="insp-style-note">Dù chọn nguyên tố nào trong 5 hệ, bạn đều khởi đầu tại <strong>Thánh Đô Nguyên Tố (Luminaria Sanctum)</strong> dưới sự dẫn dắt của Tộc Ánh Sáng.</p>
        </div>
      `}}_statRow(t,s,e){return`
      <div class="stat-row">
        <span>${t}</span>
        <div class="stat-track"><div class="stat-fill" style="width:${s}%; background:${e}"></div></div>
        <b>${s}</b>
      </div>
    `}_loop(t){if(!this.running)return;this.rafId=requestAnimationFrame(o=>this._loop(o));const s=this.bgCtx,e=this.w,i=this.h,a=ft[this.selectedElement],r=t/1e3;s.clearRect(0,0,e,i);const n=s.createRadialGradient(e*.45,i*.5,40,e*.45,i*.5,Math.max(e,i)*.65);n.addColorStop(0,`${a.color}2b`),n.addColorStop(.55,`${a.accentDark}ee`),n.addColorStop(1,"#070912"),s.fillStyle=n,s.fillRect(0,0,e,i);for(const o of this.bgParticles){o.x=(o.x+o.vx+1)%1,o.y=(o.y+o.vy+1)%1;const f=.25+.55*(.5+.5*Math.sin(r*2+o.phase));s.fillStyle=a.color,s.globalAlpha=f,s.beginPath(),s.arc(o.x*e,o.y*i,o.size,0,Math.PI*2),s.fill()}s.globalAlpha=1}}let pe=null,me=null;function Ze(){return pe||(pe=ms()),me||(me={green:new v({map:Kt("green"),alphaTest:.35,side:bt,roughness:.72,metalness:.02}),golden:new v({map:Kt("golden"),alphaTest:.35,side:bt,roughness:.68,metalness:.04}),blossom:new v({map:Kt("blossom"),alphaTest:.35,side:bt,roughness:.65,metalness:.02})}),{bark:pe,leafMats:me}}function Ns({scale:u=1,tint:t="green",withPlanter:s=!0,seed:e=0}){const{bark:i,leafMats:a}=Ze(),r=new tt;if(s){const m=new l(new it(1.75,1.95,.56,16),new v({color:15656404,roughness:.42}));m.position.y=.28,m.receiveShadow=!0,m.castShadow=!0,r.add(m);const w=new l(new _t(1.78,.09,8,24),new v({color:15120460,roughness:.24,metalness:.85}));w.rotation.x=Math.PI/2,w.position.y=.56,r.add(w);const I=new l(new it(1.62,1.62,.08,16),new v({color:4152876,roughness:.95}));I.position.y=.54,r.add(I)}const n=new v({map:i.map,bumpMap:i.bumpMap,bumpScale:.16,roughness:.9}),o=Math.sin(e*2.3)*.42*u,f=Math.cos(e*1.7)*.38*u,d=new Zt([new K(0,.4,0),new K(o*.4,1.8*u,f*.3),new K(o,3.4*u,f),new K(o*.7,4.7*u,f*.8)]),g=new l(new Xt(d,12,.34*u,9,!1),n);g.castShadow=!0,g.receiveShadow=!0,r.add(g);for(let m=0;m<4;m++){const w=m/4*Math.PI*2+e,I=new l(new wt(.22*u,1*u,6),n);I.position.set(Math.cos(w)*.36*u,.65,Math.sin(w)*.36*u),I.rotation.z=-Math.cos(w)*.65,I.rotation.x=Math.sin(w)*.65,r.add(I)}const S=new tt,c=a[t]||a.green,B=[new K(o*.7,4.8*u,f*.8)];for(let m=0;m<4;m++){const w=m/4*Math.PI*2+e*.9,I=(2.6+m%2*.7)*u,D=new K(o+Math.cos(w)*(1.85+m%2*.45)*u,(4.2+m%2*.65)*u,f+Math.sin(w)*(1.85+m%2*.45)*u);B.push(D);const Q=new Zt([new K(o*.6,I,f*.6),new K((o+D.x)*.55,I+.9*u,(f+D.z)*.55),D]),X=new l(new Xt(Q,8,.14*u,7,!1),n);X.castShadow=!0,r.add(X)}const z=new yt(2.55*u,2.55*u);return B.forEach((m,w)=>{const I=w===0?12:9;for(let D=0;D<I;D++){const Q=new l(z,c),X=D/I*Math.PI*2+e+w,dt=(.35+D*37%10*.085)*u;Q.position.set(m.x+Math.cos(X)*dt,m.y+(D*19%10/10-.35)*1.15*u,m.z+Math.sin(X)*dt),Q.rotation.set((D*29%10/10-.5)*1.2,X+D%3*.9,(D*13%10/10-.5)*.8),Q.castShadow=!0,S.add(Q)}}),r.add(S),r.userData.foliage=S,r}function Hs(u=1,t=0){const{bark:s,leafMats:e}=Ze(),i=new tt,a=new v({map:s.map,bumpMap:s.bumpMap,bumpScale:.12,roughness:.92}),r=new Zt([new K(0,0,0),new K(Math.sin(t)*.6*u,2.2*u,Math.cos(t)*.5*u),new K(Math.sin(t)*1.3*u,4.6*u,Math.cos(t)*.9*u)]),n=new l(new Xt(r,12,.22*u,8,!1),a);n.castShadow=!0,i.add(n);const o=new tt,f=r.getPoint(1);o.position.copy(f);const d=new yt(2.6*u,.95*u);d.translate(1.25*u,0,0);for(let g=0;g<8;g++){const S=new l(d,e.green);S.rotation.y=g/8*Math.PI*2,S.rotation.z=-.35-g%2*.18,S.rotation.x=.25,o.add(S)}return i.add(o),i.userData.foliage=o,i}function Fs(){const i=new qt(805,1320,144,18);i.rotateX(-Math.PI/2);const a=i.attributes.position,r=new Float32Array(a.count*3),n=new vt(5406040),o=new vt(6585750),f=new vt(15660540),d=new vt;for(let c=0;c<a.count;c++){const B=a.getX(c),z=a.getZ(c),m=Math.hypot(B,z),w=Math.atan2(z,B),I=Math.max(0,Math.min(1,(m-805)/515)),D=Math.sin(I*Math.PI),Q=Math.sin(w*6+.4)*.5+.5,X=Math.cos(w*13-I*4.2)*.5+.5,dt=Math.sin(w*25+m*.02)*.5+.5,mt=D*(65+Q*120+X*65+dt*28);a.setY(c,mt-2),mt<65?d.copy(n).lerp(o,Math.max(0,mt/65)):mt<155?d.copy(o):d.copy(o).lerp(f,Math.min(1,(mt-155)/70)),r[c*3]=d.r,r[c*3+1]=d.g,r[c*3+2]=d.b}i.setAttribute("color",new Qt(r,3)),i.computeVertexNormals();const g=new v({vertexColors:!0,roughness:.92,metalness:.02}),S=new l(i,g);return S.receiveShadow=!0,S}function Us({waterShaderMat:u}){const t=new tt,s=[],e=[],i=[],a=[],r=fs();r.map.repeat.set(70,70),r.bumpMap.repeat.set(70,70);const n=new v({map:r.map,bumpMap:r.bumpMap,bumpScale:.14,roughness:.68,metalness:.05}),o=new v({color:14537664,roughness:.44,metalness:.06}),f=new v({color:12892830,roughness:.65,metalness:.05}),d=new v({color:14395444,roughness:.28,metalness:.88}),g=new v({color:7030056,roughness:.8}),S=new v({color:16771496,emissive:15116334,emissiveIntensity:.95}),c=[new v({map:ee("#e8decb","#5e4028","#ffd478"),roughness:.72}),new v({map:ee("#dfd8cc","#493c31","#ffe29c"),roughness:.72}),new v({map:ee("#ebe0c8","#6b4728","#ffcf6e"),roughness:.72}),new v({map:ee("#d9e3eb","#3b4a5e","#b5ecff"),roughness:.68})],B=[new v({map:se("#9e4534","#6e2c20"),roughness:.66}),new v({map:se("#2e587d","#1c3a54"),roughness:.62}),new v({map:se("#3d6b4c","#254730"),roughness:.66}),new v({map:se("#8a6230","#5c3f1c"),roughness:.65})],z=[14395444,3066993,2726143,14042422,13009734,9379116],m=new l(new qt(54.5,445,96),n);m.rotation.x=-Math.PI/2,m.position.y=-.02,m.receiveShadow=!0,t.add(m),[0,Math.PI/2].forEach(h=>{const x=new l(new yt(18,1510),n);x.rotation.x=-Math.PI/2,x.rotation.z=h,x.position.y=.01,x.receiveShadow=!0,t.add(x)});const w=new l(new qt(44.5,55.5,72),new v({color:1066086,roughness:.8}));w.rotation.x=-Math.PI/2,w.position.y=-.68,t.add(w);const I=new l(new qt(44.8,55.2,72),u);I.rotation.x=-Math.PI/2,I.position.y=-.32,t.add(I);const D=new l(new qt(445,465,96),u);D.rotation.x=-Math.PI/2,D.position.y=-.25,t.add(D),[44.9,55.1].forEach(h=>{const x=new l(new _t(h,.45,8,72),o);x.rotation.x=Math.PI/2,x.position.y=.08,t.add(x)}),[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(h=>{const x=new tt;x.rotation.y=h;const F=new l(new St(11,.55,13.8),o);F.position.set(0,.05,50),F.receiveShadow=!0,x.add(F),[-5.3,5.3].forEach(A=>{const Y=new l(new St(.55,1.15,13.6),o);Y.position.set(A,.65,50),x.add(Y),[44.2,50,55.8].forEach(ht=>{const $t=new l(new Bt(.28,0),S);$t.position.set(A,2.5,ht),x.add($t)})});const q=new l(new St(20,.7,26),o);q.position.set(0,.15,455),q.receiveShadow=!0,x.add(q),[-9.5,9.5].forEach(A=>{const Y=new l(new St(.8,1.5,25.5),o);Y.position.set(A,1,455),x.add(Y)}),t.add(x)});for(let h=0;h<10;h++){const x=h>=6,F=x?455:50,q=h/(x?4:6)*Math.PI*2+.35,A=new tt,Y=new l(new St(x?3.2:2.1,.7,x?8:5.2),g);Y.position.y=.08;const ht=new l(new St(1.4,1,1.8),new v({color:z[h%z.length],roughness:.7}));ht.position.set(0,.85,-.5),A.add(Y,ht),A.position.set(Math.sin(q)*F,-.22,Math.cos(q)*F),A.rotation.y=q+Math.PI/2,t.add(A),e.push({mesh:A,angle:q,radius:F,speed:x?.012:.045})}[-28,28].forEach((h,x)=>{const F=new tt;F.position.set(h,0,-76),F.rotation.y=x===0?.32:-.32;const q=new l(new St(18,15,14),c[1]);q.position.y=7.5,q.castShadow=!0,q.receiveShadow=!0;const A=new l(new Ht(7.2,20,12,0,Math.PI*2,0,Math.PI*.5),B[1]);A.position.y=15.2;const Y=new l(new wt(.55,3.8,8),d);Y.position.y=24.2,F.add(q,A,Y),t.add(F),s.push({x:h,z:-76,r:10.5})});const X=[],dt=[{r:78,count:20,scaleMin:1,scaleMax:1.35},{r:112,count:32,scaleMin:1,scaleMax:1.45},{r:152,count:44,scaleMin:1.05,scaleMax:1.5},{r:198,count:56,scaleMin:1,scaleMax:1.45},{r:250,count:68,scaleMin:.95,scaleMax:1.4},{r:308,count:80,scaleMin:.9,scaleMax:1.35},{r:370,count:92,scaleMin:.9,scaleMax:1.3},{r:422,count:96,scaleMin:.85,scaleMax:1.25}];let mt=17;const xt=()=>(mt=mt*16807%2147483647,(mt-1)/2147483646);dt.forEach((h,x)=>{for(let F=0;F<h.count;F++){const q=F/h.count*Math.PI*2+x%2*.08,A=h.r+(xt()-.5)*14,Y=Math.cos(q)*A,ht=Math.sin(q)*A;if(Math.abs(Y)<18||Math.abs(ht)<18||ht<-52&&ht>-164&&Math.abs(Y)<74)continue;const $t=h.scaleMin+xt()*(h.scaleMax-h.scaleMin),Wt=(9+xt()*5)*$t,Nt=(10+xt()*8)*$t,Ot=(8.5+xt()*4.5)*$t,oe=Math.atan2(-Y,-ht)+(xt()-.5)*.25;X.push({x:Y,z:ht,w:Wt,h:Nt,d:Ot,rotY:oe,style:F%4,roof:(F+x)%4}),A<210&&s.push({x:Y,z:ht,r:Math.max(Wt,Ot)*.5})}});const Ut=new St(1,1,1),At=new wt(.78,1,4);At.rotateY(Math.PI/4);const E=new qe;for(let h=0;h<4;h++){const x=X.filter(A=>A.style===h),F=new lt(Ut,c[h],x.length),q=new lt(At,B[h],x.length);F.receiveShadow=!0,x.forEach((A,Y)=>{E.position.set(A.x,A.h/2,A.z),E.rotation.set(0,A.rotY,0),E.scale.set(A.w,A.h,A.d),E.updateMatrix(),F.setMatrixAt(Y,E.matrix);const ht=4.2+Y%3*1.1;E.position.set(A.x,A.h+ht/2,A.z),E.scale.set(Math.max(A.w,A.d),ht,Math.max(A.w,A.d)),E.updateMatrix(),q.setMatrixAt(Y,E.matrix)}),t.add(F,q)}const Mt=[];[-130,-114,-98,-82,-66,66,82,98,114,130].forEach((h,x)=>{Mt.push({x:h,z:-11,rot:0,c:x%5}),Mt.push({x:h,z:11,rot:Math.PI,c:(x+2)%5})}),[68,84,100,116].forEach((h,x)=>{Mt.push({x:-11,z:h,rot:Math.PI/2,c:(x+1)%5}),Mt.push({x:11,z:h,rot:-Math.PI/2,c:(x+3)%5})});const Ct=new St(4.4,1.1,1.6),Vt=new wt(3.3,1.2,4);Vt.rotateY(Math.PI/4);const C=new lt(Ct,g,Mt.length),Z=new lt(Vt,new v({color:16777215,roughness:.62}),Mt.length),V=new vt;Mt.forEach((h,x)=>{E.position.set(h.x,.55,h.z),E.rotation.set(0,h.rot,0),E.scale.set(1,1,1),E.updateMatrix(),C.setMatrixAt(x,E.matrix),E.position.set(h.x,3.4,h.z),E.updateMatrix(),Z.setMatrixAt(x,E.matrix),Z.setColorAt(x,V.setHex(z[h.c])),s.push({x:h.x,z:h.z,r:2.2})}),t.add(C,Z);const rt=new v({color:14264380,roughness:.9}),ct=new v({color:5214525,roughness:.9}),ut=new yt(52,34);ut.rotateX(-Math.PI/2);const gt=[];for(let h=0;h<36;h++){const x=h/36*Math.PI*2+.09,F=530+h%3*68,q=Math.cos(x)*F,A=Math.sin(x)*F;Math.abs(q)<28||Math.abs(A)<28||gt.push({x:q,z:A,rot:x,isWheat:h%2===0})}const M=gt.filter(h=>h.isWheat),L=gt.filter(h=>!h.isWheat),R=new lt(ut,rt,M.length),G=new lt(ut,ct,L.length);M.forEach((h,x)=>{E.position.set(h.x,.04,h.z),E.rotation.set(0,h.rot,0),E.scale.set(1,1,1),E.updateMatrix(),R.setMatrixAt(x,E.matrix)}),L.forEach((h,x)=>{E.position.set(h.x,.04,h.z),E.rotation.set(0,h.rot,0),E.scale.set(1,1,1),E.updateMatrix(),G.setMatrixAt(x,E.matrix)}),t.add(R,G);const W=new v({color:16050898,roughness:.85,side:bt});for(let h=0;h<12;h++){const x=h/12*Math.PI*2+.25,F=555+h%2*85,q=Math.cos(x)*F,A=Math.sin(x)*F;if(Math.abs(q)<30||Math.abs(A)<30)continue;const Y=new tt;Y.position.set(q,0,A),Y.rotation.y=x+Math.PI;const ht=new l(new it(2.4,4.2,18,10),f);ht.position.y=9;const $t=new l(new wt(3.2,4.5,10),B[0]);$t.position.y=20.2;const Wt=new tt;Wt.position.set(0,15.8,2.9);for(let Nt=0;Nt<4;Nt++){const Ot=new l(new yt(1.9,9.5),W);Ot.position.set(Math.cos(Nt*Math.PI/2)*4.8,Math.sin(Nt*Math.PI/2)*4.8,0),Ot.rotation.z=Nt*Math.PI/2+Math.PI/2,Wt.add(Ot)}Y.add(ht,$t,Wt),t.add(Y),a.push(Wt)}const et=new v({map:Kt("green"),alphaTest:.35,side:bt,roughness:.72}),Tt=[];for(let h=0;h<260;h++){const x=xt()*Math.PI*2,F=h<80?64+xt()*365:475+xt()*255,q=Math.cos(x)*F,A=Math.sin(x)*F;Math.abs(q)<16||Math.abs(A)<16||Tt.push({x:q,z:A,s:1+xt()*.9})}const p=new lt(new it(.32,.55,5.2,6),g,Tt.length),_=new yt(6.2,6.2),$=new lt(_,et,Tt.length),O=new lt(_,et,Tt.length);Tt.forEach((h,x)=>{E.position.set(h.x,2.6*h.s,h.z),E.rotation.set(0,x,0),E.scale.set(h.s,h.s,h.s),E.updateMatrix(),p.setMatrixAt(x,E.matrix),E.position.set(h.x,6.2*h.s,h.z),E.rotation.set(0,x*.7,0),E.updateMatrix(),$.setMatrixAt(x,E.matrix),E.rotation.set(0,x*.7+Math.PI/2,0),E.updateMatrix(),O.setMatrixAt(x,E.matrix)}),t.add(p,$,O);const H=760,k=24,T=new it(8.5,10.5,42,12),b=new wt(11.2,18,12),y=2*H*Math.sin(Math.PI/k)+4,N=new St(y,26,7),at=new lt(T,f,k),j=new lt(b,B[1],k),P=new lt(N,f,k);for(let h=0;h<k;h++){const x=h/k*Math.PI*2,F=(h+1)/k*Math.PI*2,q=(x+F)/2;E.position.set(Math.sin(x)*H,21,Math.cos(x)*H),E.rotation.set(0,0,0),E.scale.set(1,1,1),E.updateMatrix(),at.setMatrixAt(h,E.matrix),E.position.set(Math.sin(x)*H,51,Math.cos(x)*H),E.updateMatrix(),j.setMatrixAt(h,E.matrix),E.position.set(Math.sin(q)*H,13,Math.cos(q)*H),E.rotation.set(0,q,0),E.updateMatrix(),P.setMatrixAt(h,E.matrix)}t.add(at,j,P);const st=[{primary:15120460,accent:2893858,hair:"#dcdde4",eye:"#f5b82e",f:!1},{primary:3066993,accent:1456164,hair:"#8f623c",eye:"#22c55e",f:!0},{primary:2726143,accent:1256519,hair:"#5bc2e0",eye:"#2998ff",f:!0},{primary:14700344,accent:3019794,hair:"#7c1c16",eye:"#ff6a1a",f:!1},{primary:13009734,accent:3022354,hair:"#3b2517",eye:"#c47b2b",f:!1},{primary:16051416,accent:14395444,hair:"#f7e6b7",eye:"#f5b82e",f:!0}],nt=[{type:"circle",r:16,speed:.14},{type:"circle",r:30,speed:-.09},{type:"circle",r:62,speed:.05},{type:"line",x1:60,z1:-3.5,x2:185,z2:-3.5,speed:2.6},{type:"line",x1:185,z1:3.5,x2:60,z2:3.5,speed:2.5},{type:"line",x1:-60,z1:-3.5,x2:-185,z2:-3.5,speed:2.5},{type:"line",x1:-185,z1:3.5,x2:-60,z2:3.5,speed:2.4},{type:"line",x1:-3.5,z1:60,x2:-3.5,z2:185,speed:2.4},{type:"line",x1:3.5,z1:185,x2:3.5,z2:60,speed:2.6}];for(let h=0;h<34;h++){const x=st[h%st.length],F=ne({primaryColor:x.primary,accentColor:x.accent,capeColor:x.primary,hairColor:x.hair,eyeColor:x.eye,isFemale:x.f}),q=nt[h%nt.length],A=h/34*Math.PI*2+h*.7;t.add(F.group),i.push({rig:F,route:q,phase:A,walkT:A*3})}return{cityGroup:t,colliders:s,barges:e,citizens:i,windmills:a}}function Vs(u,t){const s=Math.hypot(u,t);return t<-42&&t>-115&&Math.abs(u)<48?"Hoàng Thành Ánh Sáng • Palace Acropolis":s<44?"Quảng Trường Ngũ Hành • Central Elemental Plaza":s>=44&&s<=56?"Kênh Đào Nội Thành • Inner Imperial Canal":s>465?"Vành Đai Nông Nghiệp & Cối Xay Gió • Outer Farmlands":s>=440&&s<=465?"Đại Kênh Vành Đai • Outer Canal":u>55&&Math.abs(t)<42?"Đại Lộ Thương Mại Đông • East Grand Bazaar":u<-55&&Math.abs(t)<42?"Phố Cổ Thủ Công & Rèn Tây • West Market Quarter":t>55&&Math.abs(u)<42?"Đại Lộ Cổng Nam & Khu Dân Cư • South Metropolis":"Khu Đô Thị Đa Bộ Tộc • Outer Imperial Wards"}function Ws(u,{waterShaderMat:t,createPortalVortexShader:s}){const e=new tt,i=[],a=[],r=[],n=[],o=[],f=[],d=[];let g=null;const S=ft[u],c=new qe,B=new vt;let z=u.charCodeAt(0)*1337+u.charCodeAt(1)*97;const m=()=>(z=z*16807%2147483647,(z-1)/2147483646),w=(p,_)=>{const $=Math.hypot(p,_);if(u==="thuy"){const y=Math.hypot(p,_-5);if(y<95)return Math.max(.2,(1-y/95)*3.8);if(y<140){const N=(y-95)/45;return .2*(1-N)-16.5*N}return-16.5+Math.sin(p*.015)*Math.cos(_*.015)*2.2}const O=Math.max(0,Math.min(1,($-190)/380));if(u==="kim"){const y=(Math.sin(p*.008)*Math.cos(_*.008)*24+Math.sin(p*.022+_*.018)*10)*O;return Math.max(0,Math.round(y/3.5)*3.5*.65+y*.35)}if(u==="moc")return(Math.sin(p*.006)*12+Math.cos(_*.007)*11)*O;if(u==="hoa")return Math.abs(Math.sin(p*.009)*Math.cos(_*.009))*28*O;const H=Math.hypot(p,_+30),k=Math.hypot(p+170,_-100),T=Math.hypot(p-160,_+150),b=Math.min(1,Math.min(H,k,T)/115);return(Math.sin(p*.012+Math.cos(_*.008))*16+Math.cos(_*.015)*9)*b*O},I=2200,D=128,Q=new yt(I,I,D,D);Q.rotateX(-Math.PI/2);const X=Q.attributes.position,dt=new Float32Array(X.count*3),mt={kim:{low:7235935,mid:8880501,high:13942410},moc:{low:4754498,mid:6071884,high:3829305},thuy:{low:3906488,mid:14273438,high:5418336},hoa:{low:3023134,mid:4336164,high:7024412},tho:{low:14264422,mid:13210189,high:10907445}}[u],xt=new vt(mt.low),Ut=new vt(mt.mid),At=new vt(mt.high);for(let p=0;p<X.count;p++){const _=X.getX(p),$=X.getZ(p),O=w(_,$);if(X.setY(p,O),u==="thuy")O<-6?B.copy(xt):O<1.2?B.copy(Ut):B.copy(At);else if(u==="tho")Math.min(Math.hypot(_,$+30),Math.hypot(_+170,$-100),Math.hypot(_-160,$+150))<72?B.setHex(5018693):B.copy(xt).lerp(At,Math.min(1,Math.abs(O)/22));else{const H=Math.max(0,Math.min(1,O/28));B.copy(xt).lerp(Ut,Math.min(1,H*2)).lerp(At,Math.max(0,H*2-1))}dt[p*3]=B.r,dt[p*3+1]=B.g,dt[p*3+2]=B.b}Q.setAttribute("color",new Qt(dt,3)),Q.computeVertexNormals();const E=new l(Q,new v({vertexColors:!0,roughness:.88,metalness:.04}));E.receiveShadow=!0,e.add(E);const Mt=w(0,28),Ct=new tt;Ct.position.set(0,Mt,28);const Vt=new v({color:14932680,roughness:.4}),C=new v({color:14857020,roughness:.25,metalness:.9});[-3.2,3.2].forEach(p=>{const _=new l(new it(.55,.72,7.2,10),Vt);_.position.set(p,3.6,0),Ct.add(_)});const Z=new l(new _t(3.25,.48,10,28,Math.PI),C);Z.position.set(0,7,0),Ct.add(Z);const V=s(16769154),rt=new l(new Ft(2.8,32),V);rt.position.set(0,4,0),Ct.add(rt),r.push({type:"portal",mat:V}),e.add(Ct),a.push({id:"return_capital",label:"Quay về Thánh Đô Nguyên Tố (Luminaria Sanctum)",pos:new K(0,Mt,28),radius:7.5,type:"return_capital"}),d.push({x:0,z:28,color:"#ffe484",label:"Cổng về Thánh Đô"});const ct=new v({color:7030056,roughness:.82}),ut=new St(1,1,1),gt=new wt(.76,1,4);gt.rotateY(Math.PI/4);const M=new Ht(.62,12,8,0,Math.PI*2,0,Math.PI*.5),L=({wallHex:p,accentHex:_,winHex:$,roofHex:O,roofDark:H,useDomeRoof:k=!1,clusters:T=[]})=>{const b=new v({map:ee(p,_,$),roughness:.72}),y=new v({map:se(O,H),roughness:.65}),N=[];T.forEach(P=>{d.push({x:P.cx,z:P.cz,color:P.color||S.color,label:P.name});for(let st=0;st<P.count;st++){const nt=st/P.count*Math.PI*2+m()*.35,h=P.minR+m()*(P.maxR-P.minR),x=P.cx+Math.cos(nt)*h,F=P.cz+Math.sin(nt)*h,q=w(x,F),A=8+m()*5.5,Y=7.5+m()*7,ht=8+m()*5;N.push({x,y:q,z:F,w:A,h:Y,d:ht,rot:Math.atan2(P.cx-x,P.cz-F)+(m()-.5)*.4})}});const at=new lt(ut,b,N.length),j=new lt(k?M:gt,y,N.length);at.receiveShadow=!0,N.forEach((P,st)=>{c.position.set(P.x,P.y+P.h/2,P.z),c.rotation.set(0,P.rot,0),c.scale.set(P.w,P.h,P.d),c.updateMatrix(),at.setMatrixAt(st,c.matrix);const nt=k?Math.max(P.w,P.d)*.6:4.2+st%3*1.1;c.position.set(P.x,P.y+P.h+(k?0:nt/2),P.z),c.scale.set(Math.max(P.w,P.d),nt,Math.max(P.w,P.d)),c.updateMatrix(),j.setMatrixAt(st,c.matrix)}),e.add(at,j)},R=(p,_,$,O)=>{const H=new St(4.4,1.1,1.6),k=new wt(3.3,1.2,4);k.rotateY(Math.PI/4);const T=new lt(H,ct,$),b=new lt(k,new v({color:16777215,roughness:.62}),$);for(let y=0;y<$;y++){const N=Math.floor(y/6),at=y%6,j=p+(at-2.5)*10.5,P=_+(N-1)*14,st=w(j,P);c.position.set(j,st+.55,P),c.rotation.set(0,N%2===0?0:Math.PI,0),c.scale.set(1,1,1),c.updateMatrix(),T.setMatrixAt(y,c.matrix),c.position.set(j,st+3.4,P),c.updateMatrix(),b.setMatrixAt(y,c.matrix),b.setColorAt(y,B.setHex(O[y%O.length]))}e.add(T,b)},G=(p,_,$,O,H,k=3)=>{const T=new yt(38,24);T.rotateX(-Math.PI/2);const b=new lt(T,new v({color:O,roughness:.9}),Math.ceil($/2)),y=new lt(T,new v({color:H,roughness:.9}),Math.floor($/2));let N=0,at=0;for(let st=0;st<$;st++){const nt=p+(st%4-1.5)*48+(m()-.5)*10,h=_+(Math.floor(st/4)-1.5)*36+(m()-.5)*10,x=w(nt,h)+.15;c.position.set(nt,x,h),c.rotation.set(0,(m()-.5)*.2,0),c.scale.set(1,1,1),c.updateMatrix(),st%2===0?b.setMatrixAt(N++,c.matrix):y.setMatrixAt(at++,c.matrix)}e.add(b,y);const j=new v({color:16050898,roughness:.85,side:bt}),P=new v({color:12761251,roughness:.7});for(let st=0;st<k;st++){const nt=p-75+st*75,h=_-55,x=w(nt,h),F=new tt;F.position.set(nt,x,h);const q=new l(new it(2.3,4,17,10),P);q.position.y=8.5;const A=new tt;A.position.set(0,15.2,2.7);for(let Y=0;Y<4;Y++){const ht=new l(new yt(1.8,9),j);ht.position.set(Math.cos(Y*Math.PI/2)*4.5,Math.sin(Y*Math.PI/2)*4.5,0),ht.rotation.z=Y*Math.PI/2+Math.PI/2,A.add(ht)}F.add(q,A),e.add(F),f.push(A)}},W=(p,_,$,O,H=null)=>{const k=new v({map:Kt(_),alphaTest:.35,side:bt,roughness:.72}),T=[];for(let j=0;j<p*2&&T.length<p;j++){const P=m()*Math.PI*2,st=$+m()*(O-$),nt=Math.cos(P)*st,h=Math.sin(P)*st;H&&!H(nt,h)||T.push({x:nt,y:w(nt,h),z:h,s:1+m()*1.4})}const b=new lt(new it(.35,.6,6.2,6),ct,T.length),y=new yt(7.6,7.6),N=new lt(y,k,T.length),at=new lt(y,k,T.length);T.forEach((j,P)=>{c.position.set(j.x,j.y+3.1*j.s,j.z),c.rotation.set(0,P,0),c.scale.set(j.s,j.s,j.s),c.updateMatrix(),b.setMatrixAt(P,c.matrix),c.position.set(j.x,j.y+7.2*j.s,j.z),c.rotation.set(0,P*.7,0),c.updateMatrix(),N.setMatrixAt(P,c.matrix),c.rotation.set(0,P*.7+Math.PI/2,0),c.updateMatrix(),at.setMatrixAt(P,c.matrix)}),e.add(b,N,at)};let et={zenith:2121912,mid:6464738,horizon:15127736,fog:14215416,fogDensity:95e-5};if(u==="kim"){et={zenith:2381450,mid:7249092,horizon:15260088,fog:14276296,fogDensity:9e-4};const p=new tt;p.position.set(0,0,-290);const _=new v({color:4538683,roughness:.65,metalness:.25}),$=new l(new wt(88,250,7),_);$.position.y=120,p.add($);for(let T=0;T<8;T++){const b=T/8*Math.PI*2,y=new l(new Bt(12,0),T%2===0?C:_);y.scale.set(.7,2.5,.7),y.position.set(Math.cos(b)*76,95+T%3*32,Math.sin(b)*76),p.add(y),r.push({type:"float",mesh:y,baseY:y.position.y,phase:T})}e.add(p),d.push({x:0,z:-290,color:"#f5c542",label:"Đỉnh Đá Mẹ"}),L({wallHex:"#d4cec2",accentHex:"#3d372e",winHex:"#ffe082",roofHex:"#635c4e",roofDark:"#3d3830",clusters:[{name:"Khu Thương Nghiệp Đá",cx:130,cz:40,minR:22,maxR:115,count:42},{name:"Làng Khai Khoáng Quặng Vàng",cx:-155,cz:-140,minR:20,maxR:105,count:34},{name:"Làng Nông Nghiệp Ruộng Bậc Thang",cx:-175,cz:135,minR:25,maxR:115,count:32},{name:"Làng Đá Ngoại Ô",cx:210,cz:-175,minR:25,maxR:130,count:34}]}),R(120,40,18,[16106818,8747107,13934630,4933181]),G(-185,145,16,14264380,9412166,3);const O=new Bt(3.2,0),H=new v({color:16106818,emissive:14261030,emissiveIntensity:.75,metalness:.85,roughness:.2}),k=new lt(O,H,55);for(let T=0;T<55;T++){const b=-155+(m()-.5)*190,y=-145+(m()-.5)*190;c.position.set(b,w(b,y)+2.2,y),c.rotation.set(m(),m(),m()),c.scale.set(.7,1.8+m(),.7),c.updateMatrix(),k.setMatrixAt(T,c.matrix)}e.add(k),W(180,"golden",140,750)}else if(u==="moc"){et={zenith:1927344,mid:6863072,horizon:14676690,fog:13954008,fogDensity:85e-5};const p=new tt;p.position.set(0,0,-280);const _=new l(new it(16,34,175,16),new v({color:6045222,roughness:.88}));_.position.y=85,p.add(_);const $=new v({map:Kt("green"),alphaTest:.3,side:bt,roughness:.65}),O=new yt(92,92);for(let k=0;k<36;k++){const T=k/36*Math.PI*2,b=22+k%4*24,y=new l(O,$);y.position.set(Math.cos(T)*b,155+k%4*18,Math.sin(T)*b),y.rotation.set((k%3-1)*.45,T,0),p.add(y)}e.add(p),d.push({x:0,z:-280,color:"#2ecc71",label:"Cây Thế Giới"});const H=new l(new yt(52,1600),t);H.rotation.x=-Math.PI/2,H.rotation.z=.28,H.position.set(205,.35,-80),e.add(H),L({wallHex:"#e6eadb",accentHex:"#4f3a24",winHex:"#bbf7d0",roofHex:"#2f7a44",roofDark:"#1c4f2a",clusters:[{name:"Làng Dưới Tán Cây Thế Giới",cx:0,cz:-140,minR:35,maxR:110,count:38},{name:"Chợ Thương Nghiệp Thảo Mộc",cx:140,cz:45,minR:22,maxR:105,count:34},{name:"Vùng Nông Nghiệp Thảo Nguyên",cx:-175,cz:120,minR:25,maxR:120,count:32},{name:"Làng Ngư Nghiệp Ven Sông Ngọc",cx:185,cz:-150,minR:22,maxR:95,count:28}]}),R(140,45,18,[3066993,8843180,15120460,1096065]),G(-185,130,20,6469702,13939263,4),W(420,"green",90,820),W(140,"blossom",110,680)}else if(u==="thuy"){et={zenith:1073845,mid:5092333,horizon:13365503,fog:12774655,fogDensity:65e-5},g=new Rt({uniforms:{uTime:{value:0},uCrystalVision:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uCrystalVision;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz * 0.045;
          float w1 = sin(p.x * 2.4 + uTime * 1.6) * cos(p.y * 2.1 - uTime * 1.3) * 0.5 + 0.5;
          float w2 = sin((p.x - p.y) * 3.8 - uTime * 2.2) * 0.5 + 0.5;
          float caustic = pow(w1 * 0.55 + w2 * 0.45, 2.4);
          vec3 col = mix(vec3(0.08, 0.58, 0.84), vec3(0.55, 0.94, 1.0), caustic * 0.65 + 0.2);
          float sparkle = smoothstep(0.84, 0.98, caustic);
          col += vec3(0.95, 0.99, 1.0) * sparkle * 0.55;
          // Crystal clear! Even clearer (0.16..0.24) once Miracle Fruit vision is active so the entire seabed road shines!
          float baseAlpha = mix(0.36, 0.16, uCrystalVision);
          float alpha = baseAlpha + sparkle * 0.14;
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,side:bt});const p=new l(new yt(2200,2200),g);p.rotation.x=-Math.PI/2,p.position.y=0,p.renderOrder=2,e.add(p);const _=w(12,-14),$=new tt;$.position.set(12,_,-14);const O=new l(new it(.45,.78,5.5,14),ct);O.position.y=2.75;const H=new l(new Ht(3.2,20,16),new v({color:3718648,emissive:165063,emissiveIntensity:.65,roughness:.38}));H.position.y=6.2,$.add(O,H);const k=new v({color:9696767,emissive:3718648,emissiveIntensity:1.7,roughness:.15});for(let J=0;J<6;J++){const ot=J/6*Math.PI*2,pt=new l(new Ht(.38,16,14),k);pt.position.set(Math.cos(ot)*2.1,4.8+J%2*.6,Math.sin(ot)*2.1),$.add(pt),r.push({type:"float",mesh:pt,baseY:pt.position.y,phase:J})}e.add($),a.push({id:"miracle_fruit_tree",label:"Ăn Trái Thần Kì (Thị giác nước trong suốt & hô hấp dưới đáy biển!)",pos:new K(12,_,-14),radius:6.8,type:"miracle_fruit"}),d.push({x:12,z:-14,color:"#38bdf8",label:"Cây Trái Thần Kì"});const T=new v({color:14744063,emissive:3718648,emissiveIntensity:1.5,roughness:.15}),b=new v({color:8246268,emissive:223649,emissiveIntensity:.45,roughness:.3}),y=new v({color:15267064,emissive:1993610,emissiveIntensity:.25,roughness:.72});for(let J=0;J<14;J++){const ot=-55-J*17.5,pt=w(0,ot),Pt=new l(new it(5.2,5.6,.35,16),y);if(Pt.position.set(0,pt+.12,ot),e.add(Pt),J%2===1&&ot<-85){const zt=new l(new _t(6.8,.48,12,28,Math.PI),b);zt.position.set(0,pt+.2,ot),e.add(zt)}[-6.2,6.2].forEach(zt=>{const Ce=new l(new it(.2,.32,3.2,10),b);Ce.position.set(zt,pt+1.6,ot);const Pe=new l(new Ht(.45,14,12),T);Pe.position.set(zt,pt+3.45,ot),e.add(Ce,Pe)})}const N=new Dt({color:10875900,transparent:!0,opacity:.085,blending:Et,side:bt,depthWrite:!1});for(let J=0;J<22;J++){const ot=(m()-.5)*340,pt=-135-m()*260,Pt=new l(new it(2.2,6.8,18.5,12,1,!0),N);Pt.position.set(ot,-8.5,pt),Pt.rotation.z=.16,Pt.rotation.x=.08,e.add(Pt)}L({wallHex:"#e4eff5",accentHex:"#255273",winHex:"#7dd3fc",roofHex:"#1f6ba6",roofDark:"#124269",useDomeRoof:!0,clusters:[{name:"Làng Ngư Nghiệp Đảo Cánh Cổng",cx:52,cz:26,minR:12,maxR:48,count:22},{name:"Hải Đô Dưới Đáy Biển (Oceana)",cx:0,cz:-255,minR:32,maxR:130,count:55},{name:"Chợ Ngọc Trai & Hải Sản Biển Sâu",cx:-115,cz:-210,minR:18,maxR:75,count:28},{name:"Trang Trại Tảo & Ngọc Trai Biển",cx:135,cz:-230,minR:20,maxR:85,count:26}]}),R(-85,-205,18,[2726143,3718648,16020150,8246268]);const at=new St(3.2,1.1,7.6),j=new wt(2.6,5.5,3),P=new lt(at,ct,24),st=new lt(j,new v({color:16054524,roughness:.8}),24);for(let J=0;J<24;J++){const ot=J/24*Math.PI*2,pt=112+J%4*28,Pt=Math.cos(ot)*pt,zt=Math.sin(ot)*pt+5;c.position.set(Pt,.3,zt),c.rotation.set(0,ot+1.2,0),c.scale.set(1,1,1),c.updateMatrix(),P.setMatrixAt(J,c.matrix),c.position.set(Pt,3.6,zt),c.updateMatrix(),st.setMatrixAt(J,c.matrix)}e.add(P,st);const nt=new tt,h=w(0,-295);nt.position.set(0,h,-295);const x=new v({color:15136511,roughness:.28,metalness:.18}),F=new v({color:15516764,roughness:.22,metalness:.88}),q=new l(new it(28,32,3.2,32),x);q.position.y=1.6,nt.add(q);for(let J=0;J<8;J++){const ot=J/8*Math.PI*2,pt=new l(new it(1.1,1.4,20,14),x);pt.position.set(Math.cos(ot)*22,13,Math.sin(ot)*22),nt.add(pt)}const A=new l(new Ht(22.5,32,20,0,Math.PI*2,0,Math.PI*.5),new v({color:3718648,emissive:165063,emissiveIntensity:.45,roughness:.16,metalness:.25,transparent:!0,opacity:.78}));A.position.y=22.5,nt.add(A);const Y=new l(new _t(22.6,.55,10,48),F);Y.rotation.x=Math.PI/2,Y.position.y=22.6;const ht=new l(new Ht(5.5,24,24),T);ht.position.y=12.5,nt.add(Y,ht),e.add(nt),d.push({x:0,z:-295,color:"#2998ff",label:"Cung Điện Hải Vương (Hải Đô)"});const $t=new wt(2.6,14,10),Wt=new v({color:16777215,emissive:1461859,emissiveIntensity:.28,roughness:.5}),Nt=new lt($t,Wt,180),Ot=[16020150,3718648,3003583,10980346,16478597];for(let J=0;J<180;J++){let ot=(m()-.5)*780;const pt=-155-m()*520;Math.abs(ot)<16&&(ot+=ot>=0?18:-18);const Pt=w(ot,pt);c.position.set(ot,Pt+5.5,pt),c.rotation.set((m()-.5)*.28,m()*6,(m()-.5)*.28),c.scale.set(.6+m()*1.2,.5+m()*1.5,.6+m()*1.2),c.updateMatrix(),Nt.setMatrixAt(J,c.matrix),Nt.setColorAt(J,B.setHex(Ot[J%Ot.length]))}e.add(Nt);const oe=[8246268,16020150,16638023,6220500];for(let J=0;J<45;J++){const ot=new tt,pt=new v({color:oe[J%4],emissive:oe[J%4],emissiveIntensity:.65,roughness:.25}),Pt=new l(new Ht(.42,12,10),pt);Pt.scale.set(.55,.72,1.85);const zt=new l(new wt(.36,.75,4),pt);zt.rotation.x=Math.PI/2,zt.scale.set(.25,1,1),zt.position.z=-.95,ot.add(Pt,zt),e.add(ot),o.push({mesh:ot,cx:(m()-.5)*260,cz:-235+(m()-.5)*220,r:18+m()*55,y:-12.5+m()*9.5,phase:m()*Math.PI*2,speed:.38+m()*.45})}}else if(u==="hoa"){et={zenith:3872804,mid:9384994,horizon:15898187,fog:8009766,fogDensity:95e-5};const p=-340,_=new v({color:2365205,roughness:.88}),$=new Dt({color:16734751}),O=new l(new wt(125,240,14),_);O.position.set(0,110,p);const H=new l(new Ft(32,20),$);H.rotation.x=-Math.PI/2,H.position.set(0,229,p),e.add(O,H);for(let T=0;T<5;T++){const b=T/5*Math.PI*2-Math.PI/2,y=Math.cos(b)*230,N=p+Math.sin(b)*230,at=new l(new wt(82,165,12),_);at.position.set(y,76,N);const j=new l(new Ft(18,16),$);j.rotation.x=-Math.PI/2,j.position.set(y,158,N),e.add(at,j)}d.push({x:0,z:p,color:"#ff4733",label:"Ngũ Hỏa Sơn"});const k=new l(new yt(24,650),$);k.rotation.x=-Math.PI/2,k.rotation.z=.4,k.position.set(-190,.25,-240),e.add(k),L({wallHex:"#4a3531",accentHex:"#1f1210",winHex:"#ff944d",roofHex:"#9c2419",roofDark:"#5e130d",clusters:[{name:"Thị Trấn Chân Núi Lửa",cx:0,cz:-70,minR:32,maxR:115,count:40},{name:"Khu Thương Nghiệp & Xưởng Rèn Lửa",cx:145,cz:50,minR:22,maxR:110,count:38},{name:"Vùng Nông Nghiệp Đất Đỏ Bazan",cx:-175,cz:125,minR:24,maxR:115,count:32},{name:"Trạm Thương Đoàn Dung Nham",cx:-135,cz:-135,minR:20,maxR:95,count:28}]}),R(140,50,18,[16729907,16347926,16096779,10033947]),G(-180,135,16,10242605,6064696,2)}else if(u==="tho"){et={zenith:2386088,mid:7581916,horizon:15912864,fog:15126440,fogDensity:85e-5},[{x:0,z:-30,r:44,label:"Đại Ốc Đảo Hoàng Kim"},{x:-170,z:100,r:34,label:"Ốc Đảo Chăn Nuôi"},{x:160,z:-150,r:36,label:"Hồ Ngư Nghiệp Sa Mạc"}].forEach(y=>{const N=new l(new Ft(y.r,32),t);N.rotation.x=-Math.PI/2,N.position.set(y.x,w(y.x,y.z)+.15,y.z),e.add(N),d.push({x:y.x,z:y.z,color:"#14b8a6",label:y.label})});const _=new l(new wt(68,120,4),new v({color:12091460,roughness:.72}));_.rotation.y=Math.PI/4,_.position.set(0,58,-245),e.add(_),d.push({x:0,z:-245,color:"#c68346",label:"Đền Đất Mẹ"}),L({wallHex:"#e3c79b",accentHex:"#784c24",winHex:"#ffe0a3",roofHex:"#c48a47",roofDark:"#8c5c28",useDomeRoof:!0,clusters:[{name:"Làng Du Mục Ốc Đảo Hoàng Kim",cx:0,cz:-105,minR:35,maxR:105,count:38},{name:"Đại Chợ Thương Đoàn Sa Mạc",cx:155,cz:55,minR:22,maxR:110,count:36},{name:"Khu Chăn Nuôi & Nông Trại Ốc Đảo",cx:-175,cz:100,minR:38,maxR:120,count:32},{name:"Làng Đánh Cá Hồ Ốc Đảo",cx:160,cz:-150,minR:40,maxR:105,count:26}]}),R(150,55,18,[1357990,14261074,15120460,10372404]),G(-180,145,16,7250754,14267221,2);const $=new St(1.4,.95,2.2),O=new St(.65,.65,.85),H=new v({color:16777215,roughness:.85}),k=new lt($,H,45),T=new lt(O,H,45),b=[16116694,13212776,9397049,15127992];for(let y=0;y<45;y++){const N=m()*Math.PI*2,at=38+m()*78,j=-170+Math.cos(N)*at,P=100+Math.sin(N)*at,st=w(j,P),nt=m()*Math.PI*2,h=B.setHex(b[y%b.length]);c.position.set(j,st+.9,P),c.rotation.set(0,nt,0),c.scale.set(1,1,1),c.updateMatrix(),k.setMatrixAt(y,c.matrix),k.setColorAt(y,h),c.position.set(j+Math.sin(nt)*1.25,st+1.45,P+Math.cos(nt)*1.25),c.updateMatrix(),T.setMatrixAt(y,c.matrix),T.setColorAt(y,h)}e.add(k,T),W(210,"green",35,360,(y,N)=>Math.min(Math.hypot(y,N+30),Math.hypot(y+170,N-100),Math.hypot(y-160,N+150))<98)}(gs[u]||[]).forEach(p=>{const _=w(p.pos.x,p.pos.z),$=ne({primaryColor:p.color,accentColor:p.accent,capeColor:p.color,hairColor:p.hairColor,eyeColor:p.eyeColor,isFemale:p.id.includes("priestess")||p.id.includes("farmer")||p.id.includes("keeper")||p.id.includes("merchant")||p.id.includes("bazaar")});$.group.position.set(p.pos.x,_,p.pos.z),$.group.lookAt(0,_,10);const O=new l(new Bt(.32,0),new v({color:16774084,emissive:S.colorHex,emissiveIntensity:1.4}));O.position.y=3.1,$.group.add(O),r.push({type:"float",mesh:O,baseY:3.1,phase:p.pos.x}),e.add($.group),a.push({id:p.id,label:`Trò chuyện với ${p.name}`,pos:new K(p.pos.x,_,p.pos.z),radius:5.5,type:"npc",npc:p}),d.push({x:p.pos.x,z:p.pos.z,color:"#ffffff",isNPC:!0})});for(let p=0;p<24;p++){const _=ne({primaryColor:S.colorHex,accentColor:S.accentDark?parseInt(S.accentDark.replace("#","0x")):2500134,capeColor:S.colorHex,hairColor:S.hairColor,eyeColor:S.eyeColor,skinTone:S.skinTone,isFemale:p%2===1}),$=p/24*Math.PI*2,O=u==="thuy"?p<12?25+p%4*14:45+p%5*20:45+p%6*32,H=u==="thuy"&&p>=12?-240:0;e.add(_.group),n.push({rig:_,centerZ:H,r:O,phase:$,speed:(p%2===0?1:-1)*(.04+p%3*.02),walkT:p})}return{root:e,getHeight:w,colliders:i,interactables:a,animatedObjects:r,villagers:n,swimmingFish:o,windmills:f,poiMarkers:d,skyConfig:et,crystalOceanMat:g,boundaryRadius:960,spawnPos:new K(0,w(0,12),12),info:{viName:S.kingdom.shortName.toUpperCase(),enName:S.kingdom.enName.toUpperCase(),subtitle:`${S.kingdom.landmark} • Lãnh Địa ${S.name}`}}}function Os(){return new Rt({uniforms:{uTime:{value:0},uSunDir:{value:new K(.32,.42,-.84).normalize()},uZenith:{value:new vt(2055352)},uMid:{value:new vt(6069977)},uHorizon:{value:new vt(14404013)}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);

        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.30, h));
        sky = mix(sky, uZenith, smoothstep(0.24, 0.85, h));

        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += vec3(0.95, 0.84, 0.64) * pow(sunAmt, 10.0) * 0.22;
        sky += vec3(1.0, 0.96, 0.86) * pow(sunAmt, 220.0) * 0.55;

        if (d.y > 0.03) {
          vec2 uv = d.xz / (d.y + 0.24) * 1.6 + vec2(uTime * 0.012, uTime * 0.006);
          float cl = fbm(uv);
          float mask = smoothstep(0.50, 0.80, cl) * smoothstep(0.03, 0.24, d.y);
          vec3 cloudCol = mix(vec3(0.84, 0.88, 0.94), uHorizon * 1.05, pow(sunAmt, 2.5));
          sky = mix(sky, cloudCol, mask * 0.58);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,side:je,depthWrite:!1})}function fe(u=746393,t=6809849){return new Rt({uniforms:{uTime:{value:0},uDeep:{value:new vt(u)},uBright:{value:new vt(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uBright;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float dist = length(p);
        float ripple1 = sin(dist * 18.0 - uTime * 3.4) * 0.5 + 0.5;
        float ripple2 = sin(p.x * 16.0 + uTime * 2.2) * cos(p.y * 16.0 - uTime * 1.9) * 0.5 + 0.5;
        float caustic = pow(ripple1 * 0.55 + ripple2 * 0.45, 2.2);

        vec3 col = mix(uDeep, uBright, 0.35 + caustic * 0.55);
        // Sparkling sunlit water foam glints
        float foam = smoothstep(0.84, 0.98, caustic) + smoothstep(0.88, 1.0, dist) * 0.55;
        col += vec3(0.92, 0.98, 1.0) * foam * 0.65;
        gl_FragColor = vec4(col, 0.92);
      }
    `,transparent:!0})}function Re(u){return new Rt({uniforms:{uTime:{value:0},uColor:{value:new vt(u)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);
        float swirl = sin(ang * 5.0 + r * 11.0 - uTime * 4.5) * 0.5 + 0.5;
        float swirl2 = cos(ang * 3.0 - r * 7.0 + uTime * 3.1) * 0.5 + 0.5;
        float energy = smoothstep(1.0, 0.15, r) * (0.45 + 0.55 * (swirl * 0.65 + swirl2 * 0.35));
        vec3 col = mix(uColor * 0.85, vec3(1.0, 0.98, 0.94), pow(1.0 - r, 2.4) * 0.85 + swirl * 0.25);
        float rim = smoothstep(0.75, 0.98, r) * smoothstep(1.0, 0.94, r);
        col += uColor * rim * 2.2;
        gl_FragColor = vec4(col * 1.4, clamp(energy + rim, 0.0, 0.95));
      }
    `,transparent:!0,blending:Et,side:bt,depthWrite:!1})}class js{constructor({onChangeHero:t,onReplayIntro:s}){this.onChangeHero=t,this.onReplayIntro=s,this.mountEl=document.getElementById("world-3d-mount"),this.bannerEl=document.getElementById("location-banner"),this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.minimapLabelEl=document.querySelector(".minimap-label"),this.questTitleEl=document.getElementById("quest-title"),this.questStepsEl=document.getElementById("quest-steps"),this.interactPromptEl=document.getElementById("interact-prompt"),this.interactLabelEl=document.getElementById("interact-label"),this.toastEl=document.getElementById("world-toast"),this.hudAvatarImg=document.getElementById("hud-avatar-img"),this.hudAvatarRing=document.getElementById("hud-avatar-ring"),this.hudHeroName=document.getElementById("hud-hero-name"),this.hudHeroElem=document.getElementById("hud-hero-elem"),this.hudWeaponName=document.getElementById("hud-weapon-name"),this.hudEnergyFill=document.getElementById("hud-energy-fill"),this.skillDockEl=document.getElementById("skill-dock"),this.dialogueModal=document.getElementById("dialogue-modal"),this.dialoguePortraitWrap=document.getElementById("dialogue-portrait-wrap"),this.dialoguePortraitImg=document.getElementById("dialogue-portrait-img"),this.dialoguePortraitTag=document.getElementById("dialogue-portrait-tag"),this.dialogueSpeaker=document.getElementById("dialogue-speaker"),this.dialogueRole=document.getElementById("dialogue-role"),this.dialogueText=document.getElementById("dialogue-text"),this.dialogueActions=document.getElementById("dialogue-actions"),this.codexModal=document.getElementById("codex-modal"),this.codexBody=document.getElementById("codex-body"),this.worldMapModal=document.getElementById("worldmap-modal"),this.worldMapBody=document.getElementById("worldmap-body"),this.btnSpeedStride=document.getElementById("btn-speed-stride"),this.btnMobileDash=document.getElementById("btn-mobile-dash"),this.btnMobileJump=document.getElementById("btn-mobile-jump"),this.btnToggleQuest=document.getElementById("btn-toggle-quest"),this.questBoxEl=document.getElementById("quest-box"),this.minimapShellEl=document.getElementById("minimap-shell"),this.joystickZone=document.getElementById("mobile-joystick-zone"),this.joystickBase=document.getElementById("joystick-base"),this.joystickKnob=document.getElementById("joystick-knob"),this.curtainEl=document.getElementById("transition-curtain"),this.hero=null,this.running=!1,this.rafId=null,this.clock=new Le,this.extractedStoneTextures=[],this.currentRegion="capital",this.capitalRoot=new tt,this.activeKingdom=null,this.speedStride=!1,this.ateMiracleFruit=!1,this.portalCooldown=0,this.capitalWindmills=[],this.sharedWaterMat=null,this.keys={},this.joyVec={x:0,z:0},this.joySprint=!1,this.joyPointerId=null,this.joyOrigin={x:0,y:0},this.camPointerId=null,this.activeTouches=new Map,this.lastPinchDist=0,this.camYaw=Math.PI,this.camPitch=.26,this.camDist=8.4,this.isDragging=!1,this.dragMoved=!1,this.lastPointer={x:0,y:0},this.introPanTimer=0,this.playerPos=new K(0,0,21),this.playerVelY=0,this.playerFacing=Math.PI,this.isGrounded=!0,this.walkCycle=0,this.attackAnim=0,this.cooldowns=[0,0,0,0,0],this.interactables=[],this.nearestInteractable=null,this.animatedTrees=[],this.animatedPortals=[],this.waterShaders=[],this.floatingCrystals=[],this.altarStoneSprites=[],this.sunRings=[],this.braziers=[],this.vfxEffects=[],this.ambientPetals=null,this.npcRigs=[],this.colliders=[],this.barges=[],this.citizens=[],this.sunLight=null,this.lastDistrict="",this.questState={talkedHerald:!1,inspectedAltar:!1,resonatedPortal:!1},this.dialogueQueue=null,this.toastTimer=null,this._initThree(),this._buildHolyCapitalWorld(),this._bindEvents(),Be().then(e=>{this.extractedStoneTextures=e,this.altarStoneSprites.forEach((i,a)=>{e[a]&&(i.material.map=e[a],i.material.needsUpdate=!0)}),this.hero&&this.playerRig&&this._spawnHero(this.hero)})}_initThree(){this.scene=new De,this.scene.fog=new vs(14215416,85e-5),this.camera=new Ge(54,window.innerWidth/window.innerHeight,.1,2400),this.renderer=new $e({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ws,this.renderer.toneMapping=xe,this.renderer.toneMappingExposure=.84,this.mountEl.appendChild(this.renderer.domElement);const t=new Ne(this.renderer);this.scene.environment=t.fromScene(new He,.04).texture,this.scene.environmentIntensity=.34,t.dispose(),this.composer=new Ye(this.renderer),this.composer.addPass(new Qe(this.scene,this.camera)),this.bloomPass=new Yt(new Gt(window.innerWidth,window.innerHeight),.16,.32,1.18),this.composer.addPass(this.bloomPass),this.composer.addPass(new Xe),this.skyMat=Os(),this.scene.add(new l(new Ht(1750,36,24),this.skyMat));const s=new Fe(12115199,7035975,.56);this.scene.add(s);const e=new Ue(16773332,1.42);e.position.set(45,72,-62),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.near=10,e.shadow.camera.far=260;const i=75;e.shadow.camera.left=-i,e.shadow.camera.right=i,e.shadow.camera.top=i,e.shadow.camera.bottom=-i,e.shadow.bias=-4e-4,this.scene.add(e),this.scene.add(e.target),this.sunLight=e,this.scene.add(this.capitalRoot)}_buildHolyCapitalWorld(){const t=this.capitalRoot,s=ys(),e=xs();e.repeat.set(60,60);const i=ie("#ffffff","#ffe082","rgba(245,197,66,0)"),a=new v({color:14537664,roughness:.45,metalness:.05}),r=new v({color:13221028,roughness:.58,metalness:.05}),n=new v({color:14264376,roughness:.28,metalness:.88}),o=new l(new Ft(1180,72),new v({map:e,roughness:.9}));o.rotation.x=-Math.PI/2,o.position.y=-.74,o.receiveShadow=!0,t.add(o),t.add(Fs());const f=new l(new it(45,45.8,.4,72),new v({map:s.map,bumpMap:s.bumpMap,bumpScale:.12,color:14472388,roughness:.48,metalness:.08}));f.position.y=-.2,f.receiveShadow=!0,t.add(f);for(let C=0;C<40;C++){const Z=C/40*Math.PI*2,V=Math.cos(Z)*43.8,rt=Math.sin(Z)*43.8;if(Math.abs(V)<6.4||Math.abs(rt)<6.4)continue;const ct=new l(new it(.24,.34,1.85,10),a);if(ct.position.set(V,.92,rt),t.add(ct),C%4===0){const ut=new l(new it(.42,.26,.32,8),n);ut.position.set(V,1.98,rt),t.add(ut);const gt=new l(new Bt(.32,0),new v({color:16771496,emissive:15116334,emissiveIntensity:1}));gt.position.set(V,2.42,rt),t.add(gt)}}const d=fe(809354,6809849);this.sharedWaterMat=d,this.waterShaders.push(d);const g=Us({waterShaderMat:d});t.add(g.cityGroup),this.colliders.push(...g.colliders),this.barges=g.barges,this.citizens=g.citizens,this.capitalWindmills=g.windmills||[];const S=new tt,c=new l(new it(6.4,7.1,1.05,40),a);c.position.y=.52,c.castShadow=!0,c.receiveShadow=!0,S.add(c);const B=new l(new _t(6.48,.16,12,56),n);B.rotation.x=Math.PI/2,B.position.y=1.06,S.add(B);const z=fe(746393,8246268);this.waterShaders.push(z);const m=new l(new Ft(5.95,40),z);m.rotation.x=-Math.PI/2,m.position.y=.98,S.add(m);const w=new l(new it(.55,1.55,5.2,16),a);w.position.y=2.8,w.castShadow=!0,S.add(w);const I=new l(new it(2.1,.7,.6,20),n);I.position.y=4.2,S.add(I);const D=new l(new Bt(.95,2),new v({color:16770206,emissive:15116334,emissiveIntensity:.9,roughness:.18}));D.position.y=6.5,S.add(D),this.floatingCrystals.push({mesh:D,baseY:6.5,phase:0,speed:1.6});const Q=new kt(new It({map:i,transparent:!0,blending:Et,opacity:.24,depthWrite:!1}));Q.scale.set(3.2,3.2,1),Q.position.y=6.5,S.add(Q),ae.forEach((C,Z)=>{const V=ft[C],rt=Z/5*Math.PI*2-Math.PI/2,ct=4.85,ut=new l(new it(.48,.68,2,10),r);ut.position.set(Math.cos(rt)*ct,1.2,Math.sin(rt)*ct),ut.castShadow=!0,S.add(ut);const gt=new l(new _t(.52,.06,8,20),n);gt.rotation.x=Math.PI/2,gt.position.set(Math.cos(rt)*ct,2.2,Math.sin(rt)*ct),S.add(gt);const M=new kt(new It({map:ie("#ffffff",V.color,"rgba(0,0,0,0)"),transparent:!0,depthWrite:!1}));M.scale.set(1.45,1.45,1),M.position.set(Math.cos(rt)*ct,3.15,Math.sin(rt)*ct),S.add(M),this.altarStoneSprites.push(M),this.floatingCrystals.push({mesh:M,baseY:3.15,phase:Z*1.15,speed:2.2,isSprite:!0})}),t.add(S),this.colliders.push({x:0,z:0,r:6.9}),this.interactables.push({id:"central_altar",label:"Cộng hưởng Đài 5 Viên Đá Nguyên Tố",pos:new K(0,0,0),radius:9.4,type:"altar"});const{palace:X,sunRings:dt,braziers:mt}=Ve();X.position.set(0,0,-104),this.sunRings=dt,this.braziers=mt,t.add(X),this.colliders.push({x:0,z:-113.2,r:4.5}),this.interactables.push({id:"golden_throne",label:"Chiêm ngưỡng Ngai Vàng Hoàng Gia — Đại Điện Cung Điện Quang Minh",pos:new K(0,3.6,-112.5),radius:9,type:"throne"}),[{id:"kim",x:-25,z:-18,rotY:.92},{id:"moc",x:25,z:-18,rotY:-.92},{id:"thuy",x:30,z:12,rotY:-1.92},{id:"hoa",x:-30,z:12,rotY:1.92},{id:"tho",x:0,z:33,rotY:Math.PI}].forEach(C=>{const Z=ft[C.id],V=new tt;V.position.set(C.x,0,C.z),V.rotation.y=C.rotY;const rt=new l(new it(4.4,5,.5,12),r);rt.position.y=.25,rt.receiveShadow=!0,V.add(rt);const ct=new v({color:C.id==="kim"?3880752:C.id==="hoa"?2758678:C.id==="tho"?10054980:C.id==="moc"?6046252:15397624,roughness:.48,metalness:.25});[-2.7,2.7].forEach(G=>{const W=new l(new it(.52,.68,6.2,10),ct);W.position.set(G,3.4,0),W.castShadow=!0,V.add(W);const et=new l(new _t(.65,.1,8,16),n);et.rotation.x=Math.PI/2,et.position.set(G,6.45,0),V.add(et)});const ut=new l(new _t(2.75,.46,12,28,Math.PI),ct);ut.position.set(0,6.3,0),ut.castShadow=!0,V.add(ut);const gt=new l(new _t(2.75,.14,10,28,Math.PI),n);if(gt.position.set(0,6.3,.35),V.add(gt),C.id==="kim")for(let G=0;G<4;G++){const W=new l(new Bt(.55,0),ct);W.scale.set(.7,1.8,.7),W.position.set(G<2?-3.9:3.9,2.5+G%2*2.2,(G%2-.5)*1.4),V.add(W),this.floatingCrystals.push({mesh:W,baseY:W.position.y,phase:G*1.4,speed:1.7})}else if(C.id==="thuy"){const G=fe(805486,3718648);this.waterShaders.push(G);const W=new l(new Ft(4.1,24),G);W.rotation.x=-Math.PI/2,W.position.y=.52,V.add(W)}else C.id==="hoa"?[-3.9,3.9].forEach(G=>{const W=new l(new Bt(.52,1),new v({color:16739125,emissive:16727296,emissiveIntensity:2.2}));W.scale.set(.8,1.5,.8),W.position.set(G,2.2,.6),V.add(W),this.braziers.push(W)}):C.id==="tho"&&[-5.2,5.2].forEach((G,W)=>{const et=Hs(.95,W*2.5+1);et.position.set(G,0,-.5),V.add(et),this.animatedTrees.push({mesh:et,phase:W*1.7})});const M=Re(Z.colorHex),L=new l(new Ft(2.35,36),M);L.position.set(0,3.7,0),V.add(L);const R=new l(new _t(2.42,.1,10,44),new v({color:Z.colorHex,emissive:Z.colorHex,emissiveIntensity:2}));R.position.set(0,3.7,0),V.add(R),this.animatedPortals.push({mat:M,ring:R}),t.add(V),this.interactables.push({id:`portal_${C.id}`,label:`⚡ Dịch chuyển sang ${Z.kingdom.name} (hoặc đi thẳng vào Cổng)`,pos:new K(C.x,0,C.z),radius:6.5,type:"portal",elementId:C.id})});const Ut=[{x:-19.5,z:-5.5,rotY:Math.PI/2,color:15120460},{x:19.5,z:-5.5,rotY:-Math.PI/2,color:2726143},{x:-19,z:12,rotY:Math.PI/2.4,color:13009734},{x:19,z:12,rotY:-Math.PI/2.4,color:3066993}],At=new v({color:7030056,roughness:.78});Ut.forEach(C=>{const Z=new tt;Z.position.set(C.x,0,C.z),Z.rotation.y=C.rotY;const V=new l(new St(4.6,1.15,1.65),At);V.position.y=.58,V.castShadow=!0,V.receiveShadow=!0,Z.add(V),[[-2.1,-.65],[2.1,-.65],[-2.1,.65],[2.1,.65]].forEach(([ut,gt])=>{const M=new l(new it(.08,.1,3.3,8),At);M.position.set(ut,1.65,gt),Z.add(M)});const rt=new l(new wt(3.6,1.35,4),new v({color:C.color,roughness:.58}));rt.rotation.y=Math.PI/4,rt.position.y=3.85,rt.castShadow=!0,Z.add(rt);const ct=new l(new Bt(.24,0),n);ct.position.y=4.65,Z.add(ct),t.add(Z),this.colliders.push({x:C.x,z:C.z,r:2.5})}),[{x:-14,z:-29,scale:1.15,tint:"golden"},{x:14,z:-29,scale:1.15,tint:"golden"},{x:-19,z:25,scale:1.1,tint:"blossom"},{x:19,z:25,scale:1.1,tint:"blossom"},{x:-18,z:-60,scale:1.25,tint:"golden"},{x:18,z:-60,scale:1.25,tint:"golden"},{x:-32,z:-92,scale:1.35,tint:"green",planter:!1},{x:32,z:-92,scale:1.35,tint:"green",planter:!1}].forEach((C,Z)=>{const V=Ns({scale:C.scale,tint:C.tint,withPlanter:C.planter!==!1,seed:Z+1});V.position.set(C.x,0,C.z),t.add(V),this.animatedTrees.push({mesh:V,phase:Z*.9}),this.colliders.push({x:C.x,z:C.z,r:1.75})}),Ms.forEach(C=>{const Z=ne({primaryColor:C.color,accentColor:C.accent,capeColor:C.color,hairColor:C.hairColor,eyeColor:C.eyeColor,isLightTribe:C.id==="light_herald",isFemale:C.id==="ocean_envoy"});Z.group.position.set(C.pos.x,0,C.pos.z),Z.group.lookAt(0,0,5);const V=new l(new Bt(.24,0),new v({color:16774084,emissive:16106818,emissiveIntensity:1.8}));V.position.y=2.95,Z.group.add(V),this.floatingCrystals.push({mesh:V,baseY:2.95,phase:C.pos.x,speed:3}),t.add(Z.group),this.npcRigs.push(Z),this.interactables.push({id:C.id,label:`Trò chuyện với ${C.name}`,pos:new K(C.pos.x,0,C.pos.z),radius:4.8,type:"npc",npc:C})}),this.capitalInteractables=this.interactables.slice(),this.capitalColliders=this.colliders.slice();const Mt=300,Ct=new Float32Array(Mt*3);for(let C=0;C<Mt;C++)Ct[C*3]=(Math.random()-.5)*95,Ct[C*3+1]=.8+Math.random()*24,Ct[C*3+2]=(Math.random()-.5)*95;const Vt=new ce;Vt.setAttribute("position",new Qt(Ct,3)),this.ambientPetals=new We(Vt,new Oe({color:16770204,size:.18,map:i,transparent:!0,blending:Et,depthWrite:!1,opacity:.36})),this.scene.add(this.ambientPetals)}_spawnHero(t){this.playerRig&&this.scene.remove(this.playerRig.group);const s=t.element,e=this.extractedStoneTextures[s.stoneIndex]||null,i=t.gender==="Nữ";this.playerRig=ne({primaryColor:s.colorHex,accentColor:s.id==="kim"?2499358:s.id==="hoa"?2364178:s.id==="thuy"?1058880:s.id==="tho"?4533530:1456164,capeColor:s.id==="kim"?2301980:s.colorHex,hairColor:s.hairColor,eyeColor:s.eyeColor,skinTone:s.skinTone,isFemale:i,elementStoneTex:e,elementHexStr:s.color});const a=bs(s);a.position.set(0,-.6,.14),a.rotation.x=Math.PI/2.25,this.playerRig.rightArm.add(a);const r=new l(new qt(.58,.72,32),new Dt({color:s.colorHex,transparent:!0,opacity:.45,blending:Et,side:bt}));r.rotation.x=-Math.PI/2,r.position.y=.04,this.playerRig.group.add(r),this.playerRig.group.position.copy(this.playerPos),this.playerRig.group.rotation.y=this.playerFacing,this.scene.add(this.playerRig.group)}_getGroundHeight(t,s){if(this.currentRegion!=="capital"&&this.activeKingdom)return this.activeKingdom.getHeight(t,s);if(Math.abs(t)<9.5&&s<-62&&s>-77.5)return Math.max(0,Math.min(1,(-62-s)/15.5))*3.62;if(Math.abs(t)<52.5&&s<=-77&&s>=-139||Math.hypot(t,s+82)<23.5)return 3.62;const e=Math.hypot(t,s);return e>=43.5&&e<=56.5&&(Math.abs(t)<=5.5||Math.abs(s)<=5.5)?.34:e>=442&&e<=468&&(Math.abs(t)<=10.2||Math.abs(s)<=10.2)?.45:0}_bindEvents(){var e,i,a,r;window.addEventListener("resize",()=>{if(!this.renderer)return;const n=window.innerWidth,o=window.innerHeight;this.camera.aspect=n/o,this.camera.updateProjectionMatrix(),this.renderer.setSize(n,o),this.composer.setSize(n,o)}),window.addEventListener("keydown",n=>{if(!this.running)return;const o=n.key.toLowerCase();if(this.keys[o]=!0,o==="escape"){this._closeCodex(),this._closeWorldMap(),this._closeDialogue();return}if(o==="m"){this.worldMapModal.classList.contains("hidden")?(this._closeCodex(),this._closeDialogue(),this._openWorldMap()):this._closeWorldMap();return}if(!(!this.codexModal.classList.contains("hidden")||!this.worldMapModal.classList.contains("hidden"))){if(o==="c"){this._openCodex();return}if(o==="f"){this._toggleSpeedStride();return}if(!this.dialogueModal.classList.contains("hidden")){(o==="e"||o===" "||o==="enter")&&(n.preventDefault(),this._advanceDialogue());return}o==="e"&&this.nearestInteractable?this._triggerInteract(this.nearestInteractable):o==="1"?this._castSkill(0):o==="2"?this._castSkill(1):o==="3"?this._castSkill(2):o==="q"||o==="4"?this._castSkill(3):o==="r"||o==="5"?this._castSkill(4):o===" "&&this.isGrounded&&(this.playerVelY=8.4,this.isGrounded=!1)}}),window.addEventListener("keyup",n=>{this.keys[n.key.toLowerCase()]=!1});const t=this.renderer.domElement;t.addEventListener("pointerdown",n=>{if(this.running&&n.pointerId!==this.joyPointerId){if(n.pointerType==="touch"&&(this.activeTouches.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.activeTouches.size===2)){const o=[...this.activeTouches.values()];this.lastPinchDist=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y),this.isDragging=!1,this.camPointerId=null;return}this.camPointerId===null&&(this.camPointerId=n.pointerId,this.isDragging=!0,this.dragMoved=!1,this.lastPointer={x:n.clientX,y:n.clientY})}}),window.addEventListener("pointermove",n=>{if(!this.running)return;if(n.pointerType==="touch"&&this.activeTouches.has(n.pointerId)&&(this.activeTouches.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.activeTouches.size===2)){const g=[...this.activeTouches.values()],S=Math.hypot(g[0].x-g[1].x,g[0].y-g[1].y);this.lastPinchDist>0&&(this.camDist=Math.max(4.8,Math.min(26,this.camDist-(S-this.lastPinchDist)*.04))),this.lastPinchDist=S;return}if(!this.isDragging||n.pointerId!==this.camPointerId)return;const o=n.clientX-this.lastPointer.x,f=n.clientY-this.lastPointer.y;Math.abs(o)+Math.abs(f)>4&&(this.dragMoved=!0),this.lastPointer={x:n.clientX,y:n.clientY};const d=n.pointerType==="touch"?.0082:.006;this.camYaw-=o*d,this.camPitch=Math.max(.08,Math.min(.85,this.camPitch+f*(d*.78)))});const s=n=>{n.pointerType==="touch"&&(this.activeTouches.delete(n.pointerId),this.activeTouches.size<2&&(this.lastPinchDist=0)),n.pointerId===this.camPointerId&&(n.pointerType!=="touch"&&this.isDragging&&!this.dragMoved&&this.running&&this.dialogueModal.classList.contains("hidden")&&this.codexModal.classList.contains("hidden")&&this.worldMapModal.classList.contains("hidden")&&this._castSkill(0),this.isDragging=!1,this.camPointerId=null)};if(window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),this.joystickZone&&this.joystickBase&&this.joystickKnob){const o=(d,g)=>{const S=d-this.joyOrigin.x,c=g-this.joyOrigin.y,B=Math.hypot(S,c),z=Math.min(40,B),m=Math.atan2(c,S),w=B>2?Math.cos(m)*z:0,I=B>2?Math.sin(m)*z:0;this.joystickKnob.style.transform=`translate3d(${w}px, ${I}px, 0)`,this.joyVec.x=w/40,this.joyVec.z=I/40,this.joySprint=z>=32.8},f=()=>{this.joyPointerId=null,this.joyVec.x=0,this.joyVec.z=0,this.joySprint=!1,this.joystickKnob.style.transform="translate3d(0, 0, 0)",this.joystickBase.classList.remove("active")};this.joystickZone.addEventListener("pointerdown",d=>{var S,c;if(!this.running||this.joyPointerId!==null)return;d.stopPropagation(),this.joyPointerId=d.pointerId,(c=(S=this.joystickZone).setPointerCapture)==null||c.call(S,d.pointerId);const g=this.joystickBase.getBoundingClientRect();this.joyOrigin={x:g.left+g.width/2,y:g.top+g.height/2},this.joystickBase.classList.add("active"),o(d.clientX,d.clientY)}),this.joystickZone.addEventListener("pointermove",d=>{d.pointerId===this.joyPointerId&&(d.stopPropagation(),o(d.clientX,d.clientY))}),this.joystickZone.addEventListener("pointerup",d=>{d.pointerId===this.joyPointerId&&f()}),this.joystickZone.addEventListener("pointercancel",d=>{d.pointerId===this.joyPointerId&&f()})}this.interactPromptEl.addEventListener("click",()=>{this.running&&this.nearestInteractable&&this._triggerInteract(this.nearestInteractable)}),(e=this.btnMobileJump)==null||e.addEventListener("click",()=>{this.running&&this.isGrounded&&(this.playerVelY=8.4,this.isGrounded=!1,U.playUIClick())}),(i=this.btnMobileDash)==null||i.addEventListener("click",()=>{U.playUIClick(),this._toggleSpeedStride()}),(a=this.minimapShellEl)==null||a.addEventListener("click",()=>{this.running&&(U.playUIClick(),this._openWorldMap())}),(r=this.btnToggleQuest)==null||r.addEventListener("click",()=>{var n;U.playUIClick(),(n=this.questBoxEl)==null||n.classList.toggle("mobile-open")}),t.addEventListener("wheel",n=>{this.running&&(this.camDist=Math.max(4.8,Math.min(26,this.camDist+n.deltaY*.01)))},{passive:!0}),document.getElementById("btn-world-map").addEventListener("click",()=>{U.playUIClick(),this._openWorldMap()}),document.getElementById("btn-close-worldmap").addEventListener("click",()=>{U.playUIClick(),this._closeWorldMap()}),this.btnSpeedStride.addEventListener("click",()=>{U.playUIClick(),this._toggleSpeedStride()}),document.getElementById("btn-open-codex").addEventListener("click",()=>{U.playUIClick(),this._openCodex()}),document.getElementById("btn-close-codex").addEventListener("click",()=>{U.playUIClick(),this._closeCodex()}),document.getElementById("btn-change-hero").addEventListener("click",()=>{U.playUIClick(),this.stop(),this.onChangeHero()}),document.getElementById("btn-world-intro").addEventListener("click",()=>{U.playUIClick(),this.stop(),this.onReplayIntro()}),document.getElementById("btn-world-mute").addEventListener("click",n=>{const o=U.toggleMute();n.currentTarget.textContent=o?"🔇":"🔊"})}_toggleSpeedStride(){var e;this.speedStride=!this.speedStride;const t=this.btnSpeedStride.querySelector(".pill-txt"),s=this.btnSpeedStride.querySelector(".pill-short");t&&(t.textContent=this.speedStride?" Lướt Nhanh (F): Bật":" Lướt Nhanh (F): Tắt"),s&&(s.textContent=this.speedStride?" 55m/s":" Lướt"),this.btnSpeedStride.classList.toggle("active-mode",this.speedStride),(e=this.btnMobileDash)==null||e.classList.toggle("active-mode",this.speedStride),this._showToast(this.speedStride?"⚡ Đã bật Lướt Nhanh Nguyên Tố (55 m/s) để khám phá đại bản đồ!":"Đã về tốc độ chạy thường.")}travelToRegion(t){if(this.currentRegion===t&&this.running){this._closeWorldMap(),this._closeDialogue();return}this._closeWorldMap(),this._closeDialogue(),U.playElementSelect(t==="capital"?"kim":t),this.portalCooldown=3.5,this.curtainEl.classList.add("active"),setTimeout(()=>{if(this.activeKingdom&&(this.scene.remove(this.activeKingdom.root),this.activeKingdom.root.traverse(s=>{var e,i,a,r;(i=(e=s.geometry)==null?void 0:e.dispose)==null||i.call(e),Array.isArray(s.material)?s.material.forEach(n=>{var o;return n!==this.sharedWaterMat&&((o=n.dispose)==null?void 0:o.call(n))}):s.material&&s.material!==this.sharedWaterMat&&((r=(a=s.material).dispose)==null||r.call(a))}),this.activeKingdom=null),this.currentRegion=t,this.lastDistrict="",t==="capital")this.capitalRoot.visible=!0,this.interactables=this.capitalInteractables.slice(),this.colliders=this.capitalColliders.slice(),this.playerPos.set(0,0,19),this.playerFacing=Math.PI,this.camYaw=Math.PI,this.skyMat.uniforms.uZenith.value.setHex(2055352),this.skyMat.uniforms.uMid.value.setHex(6069977),this.skyMat.uniforms.uHorizon.value.setHex(14404013),this.scene.fog.color.setHex(14215416),this.scene.fog.density=85e-5,this._showLocationBanner("THÁNH ĐÔ NGUYÊN TỐ","LUMINARIA SANCTUM • Đại Đô Thị Trung Tâm Kinh Tế (50×)");else{this.capitalRoot.visible=!1,this.activeKingdom=Ws(t,{waterShaderMat:this.sharedWaterMat,createPortalVortexShader:Re}),this.scene.add(this.activeKingdom.root),this.interactables=this.activeKingdom.interactables,this.colliders=this.activeKingdom.colliders,this.playerPos.copy(this.activeKingdom.spawnPos),this.playerFacing=Math.PI,this.camYaw=Math.PI;const s=this.activeKingdom.skyConfig;this.skyMat.uniforms.uZenith.value.setHex(s.zenith),this.skyMat.uniforms.uMid.value.setHex(s.mid),this.skyMat.uniforms.uHorizon.value.setHex(s.horizon),this.scene.fog.color.setHex(s.fog),this.scene.fog.density=s.fogDensity,this._showLocationBanner(this.activeKingdom.info.viName,`${this.activeKingdom.info.enName} • ${this.activeKingdom.info.subtitle}`),t===this.hero.elementId&&!this.questState.resonatedPortal&&(this.questState.resonatedPortal=!0,this._renderQuestUI()),t==="thuy"?this._showToast("🏝 Bạn đang ở Đảo Cánh Cổng! Hãy ăn Trái Thần Kì (phím E) để lặn xuống Hải Đô Dưới Đáy Biển!"):this._showToast(`✨ Đã dịch chuyển đến ${ft[t].kingdom.name} (Nhấn F để Lướt Nhanh khám phá bản đồ 100×)!`)}this.introPanTimer=1.6,setTimeout(()=>this.curtainEl.classList.remove("active"),160)},320)}_showLocationBanner(t,s){this.bannerEl.querySelector(".banner-title").textContent=t,this.bannerEl.querySelector(".banner-sub").textContent=s,this.bannerEl.classList.remove("hidden"),this.bannerEl.classList.remove("banner-show"),this.bannerEl.offsetWidth,this.bannerEl.classList.add("banner-show"),setTimeout(()=>this.bannerEl.classList.add("hidden"),5200)}_openWorldMap(){this.worldMapModal.classList.remove("hidden");const t=[{id:"capital",title:"🏛 Thánh Đô Nguyên Tố",en:"Luminaria Sanctum (50× Đô Thị)",color:"#f5c542",desc:"Trung tâm kinh tế & giao thương của muôn bộ tộc do Tộc Ánh Sáng trị vì. Gồm Quảng Trường 5 Cổng, 2 vòng kênh đào, 420+ công trình đô thị và vành đai nông trại cối xay gió.",tags:["Thương nghiệp","Đô thị lớn","Nông nghiệp vành đai","Ngai Vàng Ánh Sáng"]},...ae.map(s=>{const e=ft[s],i=Lt.find(r=>r.targetElementId===s),a={kim:["Làng Đá","Khai khoáng vàng","Ruộng bậc thang","Thương nghiệp đá"],moc:["Làng Tán Cây","Nông nghiệp thảo nguyên","Thương nghiệp thảo mộc","Ngư nghiệp sông"],thuy:["Đảo Cánh Cổng","Trái Thần Kì","Làng Ngư Nghiệp","Hải Đô Dưới Đáy Biển"],hoa:["5 Núi Lửa + 1 Trung Tâm","Lò Rèn Thương Nghiệp","Nông nghiệp đất bazan","Thị trấn Hỏa Sơn"],tho:["3 Ốc Đảo Xanh","Chăn nuôi gia súc","Đại Chợ Thương Đoàn","Ngư nghiệp hồ ốc đảo"]};return{id:s,title:`${e.kingdom.shortName} (${e.name})`,en:`${e.kingdom.enName} (100× Bản Đồ)`,color:e.color,desc:`${e.kingdom.desc} ${i?`Địch: ${i.icon} ${i.name}.`:""}`,tags:a[s]}})];this.worldMapBody.innerHTML=`
      <div class="worldmap-grid">
        ${t.map(s=>`
          <div class="wm-card ${this.currentRegion===s.id?"current":""}" style="--c:${s.color}">
            <div>
              <h4>${s.title}</h4>
              <div class="wm-en">${s.en}</div>
              <p class="wm-desc">${s.desc}</p>
            </div>
            <div>
              <div class="wm-tags">${s.tags.map(e=>`<span>${e}</span>`).join("")}</div>
              <button class="wm-go-btn" data-region="${s.id}" ${this.currentRegion===s.id?"disabled":""}>
                ${this.currentRegion===s.id?"📍 Đang ở đây":"⚡ Dịch Chuyển Ngay"}
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    `,this.worldMapBody.querySelectorAll(".wm-go-btn:not(:disabled)").forEach(s=>{s.addEventListener("click",()=>this.travelToRegion(s.dataset.region))})}_closeWorldMap(){this.worldMapModal.classList.add("hidden")}start(t){this.hero=t,this.questState={talkedHerald:!1,inspectedAltar:!1,resonatedPortal:!1},this.cooldowns=[0,0,0,0,0],this.currentRegion="capital",this.ateMiracleFruit=!1,this.portalCooldown=1.5,this.activeKingdom&&(this.scene.remove(this.activeKingdom.root),this.activeKingdom=null),this.capitalRoot.visible=!0,this.interactables=this.capitalInteractables.slice(),this.colliders=this.capitalColliders.slice(),this.playerPos.set(0,0,19),this.playerFacing=Math.PI,this.camYaw=Math.PI,this.camPitch=.25,this.camDist=8.4,this.introPanTimer=3.2,this._spawnHero(t),this._setupHUD(t),this._renderQuestUI(),document.getElementById("btn-world-mute").textContent=U.muted?"🔇":"🔊",U.startAmbience("capital"),this._showLocationBanner("THÁNH ĐÔ NGUYÊN TỐ","LUMINARIA SANCTUM • Đại Đô Thị Trung Tâm Kinh Tế (50×)"),this._showToast(`Chào mừng ${t.name}! Đi thẳng vào 1 trong 5 Cổng tại Quảng Trường để dịch chuyển sang 5 Vương Quốc (100×)!`),this.running=!0,this.clock.start(),this._loop()}stop(){var t,s;this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.keys={},this.joyVec={x:0,z:0},this.joySprint=!1,this.joyPointerId=null,this.camPointerId=null,this.isDragging=!1,this.activeTouches.clear(),this.lastPinchDist=0,this.joystickKnob&&(this.joystickKnob.style.transform="translate3d(0, 0, 0)"),(t=this.joystickBase)==null||t.classList.remove("active"),(s=this.questBoxEl)==null||s.classList.remove("mobile-open"),this._closeDialogue(),this._closeCodex(),this._closeWorldMap()}_setupHUD(t){const s=t.element;this.hudAvatarImg.src=s.primaryArt,this.hudAvatarRing.style.borderColor=s.color,this.hudHeroName.textContent=t.name,this.hudHeroElem.textContent=s.name,this.hudHeroElem.style.background=`${s.color}30`,this.hudHeroElem.style.color=s.color,this.hudWeaponName.textContent=t.weapon.name,this.hudEnergyFill.style.background=`linear-gradient(90deg, ${s.color}, #fff)`,this.skillDockEl.innerHTML=s.skills.map((e,i)=>`
      <button class="skill-btn" data-idx="${i}" style="--c:${s.color}" title="${e.desc}">
        <span class="sk-key">${e.key}</span>
        <span class="sk-name">${e.name}</span>
        <span class="sk-cd" id="sk-cd-${i}"></span>
      </button>
    `).join(""),this.skillDockEl.querySelectorAll(".skill-btn").forEach(e=>{e.addEventListener("click",()=>this._castSkill(Number(e.dataset.idx)))})}_renderQuestUI(){const t=this.hero.element;this.questTitleEl.textContent="Ánh Sáng Thức Tỉnh Tại Luminaria Sanctum";const s=[{done:this.questState.talkedHerald,text:"Gặp Đại Sứ Tộc Ánh Sáng trước bậc thang Điện Ngai Vàng"},{done:this.questState.inspectedAltar,text:"Cộng hưởng Đài 5 Viên Đá Nguyên Tố ở trung tâm"},{done:this.questState.resonatedPortal,text:`Kiểm tra Cổng ${t.kingdom.name}`}];this.questStepsEl.innerHTML=s.map(e=>`
      <li class="${e.done?"done":""}">
        <span>${e.done?"✓":"○"}</span>
        <span>${e.text}</span>
      </li>
    `).join("")}_showToast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.add("hidden"),3800)}_tryDisplacePlayer(t,s){for(let i=1;i<=6;i++){const a=this.playerPos.x+t/6,r=this.playerPos.z+s/6,n=Math.hypot(a,r);let o=!1;if(this.currentRegion==="capital"){const f=n>44.6&&n<55.4&&Math.abs(a)>5&&Math.abs(r)>5,d=n>445&&n<465&&Math.abs(a)>9.5&&Math.abs(r)>9.5;o=n>745||f||d}else this.activeKingdom&&(o=n>this.activeKingdom.boundaryRadius-2,!o&&this.currentRegion==="thuy"&&!this.ateMiracleFruit&&this.activeKingdom.getHeight(a,r)<-2.4&&(o=!0));if(o)break;this.playerPos.x=a,this.playerPos.z=r}}_castSkill(t){if(!this.hero||t<0||t>=5||this.cooldowns[t]>0)return;const s=this.hero.element,e=s.skills[t];this.cooldowns[t]=e.cooldown,this.attackAnim=t===4?.85:t>=2?.65:.48,this.attackAnimMax=this.attackAnim;const i={crossSlash:"slash",blinkDash:"dash",flyingSwords:"channel",colossalCleave:"slam",motherstoneJudgment:"slam",bloomSeed:"channel",thornWall:"channel",healingSanctuary:"channel",ancientRoots:"slam",worldTreeGenesis:"channel",tripleHydroLance:"thrust",tidalSurf:"dash",twinWaterDragons:"thrust",geyserPlunge:"launch",leviathanTsunami:"channel",solarSpiralShot:"snipe",phoenixBackflip:"backflip",solarRailbeam:"snipe",phoenixSwoop:"snipe",fiveVolcanoes:"channel",fissureSmash:"slam",meteorLeapSlam:"slam",sandstoneBastion:"slam",quicksandFists:"channel",titanHammerDrop:"slam"};this.skillAnimType=i[e.type]||"slash",U.playSkillSFX(s.id,t===4?3:t>=2?2:1);const a=this.playerPos.clone(),r=new K(Math.sin(this.playerFacing),0,Math.cos(this.playerFacing));s.id==="kim"&&t===1?this._tryDisplacePlayer(r.x*10,r.z*10):s.id==="thuy"&&t===1?this._tryDisplacePlayer(r.x*11,r.z*11):s.id==="thuy"&&t===3?(this.playerVelY=15.6,this.isGrounded=!1):s.id==="hoa"&&t===1?(this._tryDisplacePlayer(-r.x*7,-r.z*7),this.playerVelY=7.4,this.isGrounded=!1):s.id==="tho"&&t===1&&(this._tryDisplacePlayer(r.x*5.2,r.z*5.2),this.playerVelY=9.5,this.isGrounded=!1),t===4?this.cameraShake=.45:(t===3||s.id==="tho"&&t<=1)&&(this.cameraShake=.22),Ts({scene:this.scene,vfxEffects:this.vfxEffects,element:s,skillIdx:t,playerPos:a,playerFacing:this.playerFacing});const n=["⚔","⚡","✦","💥","👑"];this._showToast(`${n[t]} ${e.name}`)}_triggerInteract(t){if(U.playUIClick(),t.type==="npc"){const s=t.npc.getDialogue(this.hero);this._openDialogue(t.npc.name,t.npc.role,s,()=>{t.npc.id==="light_herald"&&!this.questState.talkedHerald&&(this.questState.talkedHerald=!0,this._renderQuestUI(),this._showToast("✓ Hoàn thành: Hội kiến Đại Sứ Tộc Ánh Sáng!"))})}else if(t.type==="throne"){U.playElementSelect("kim");const s=Lt[5];this._openDialogue("Ngai Vàng Hoàng Kim — Throne of Luminance","Biểu Tượng Trị Vì Của Tộc Ánh Sáng",["Ngai Vàng 6 Cánh tỏa ánh thái dương — nơi Tộc Ánh Sáng điều phối hòa bình, thương mại và liên minh giữa 5 Đại Vương Quốc: Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.",`Cảnh báo tối mật từ Điện Quang Minh: ${s.icon} ${s.name} (${s.power}) cùng 5 Tướng Hắc Ám đang nhắm thẳng vào Thánh Đô Nguyên Tố và 5 Viên Đá Thần!`],null,{img:s.art,tag:`${s.icon} Mối Đe Dọa Tối Thượng: ${s.name}`,color:s.color})}else if(t.type==="altar")U.playElementSelect(this.hero.elementId),this._openDialogue("Đài Cộng Hưởng Ngũ Hành Bảo Thạch","Thánh Tích Trung Tâm Thánh Đô Nguyên Tố (Luminaria Sanctum)",["Năm Viên Đá Nguyên Tố — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — đang phát sáng đồng điệu với sức mạnh trong cơ thể bạn.",`Viên ${this.hero.element.stoneName} trên vai bạn cộng hưởng mạnh mẽ! Nhấn phím C bất kỳ lúc nào để mở Cẩm Nang xem toàn bộ tạo hình nhân vật, 25 vũ khí, 5 Viên Đá và Hồ sơ 6 Đại Phản Diện.`],()=>{this.questState.inspectedAltar||(this.questState.inspectedAltar=!0,this._renderQuestUI(),this._showToast("✓ Hoàn thành: Cộng hưởng Đài Ngũ Hành Bảo Thạch!"))});else if(t.type==="portal"){const s=ft[t.elementId],e=Lt.find(i=>i.targetElementId===t.elementId);U.playElementSelect(t.elementId),this._openDialogue(`Cổng Dịch Chuyển — ${s.kingdom.name}`,`${s.name} • ${s.kingdom.landmark}`,[s.kingdom.desc,e?`⚠ Tình báo chiến sự: ${e.icon} ${e.name} (Màu ${e.colorName} — ${e.power}) đang đe dọa ${s.kingdom.shortName}!`:`Bảo thạch trấn giữ: ${s.stoneName}.`,`Bạn có muốn bước qua cánh cổng để dịch chuyển trực tiếp sang bản đồ 3D rộng lớn của ${s.kingdom.name} ngay bây giờ không?`],()=>this.travelToRegion(t.elementId),e?{img:e.art,tag:`${e.icon} Tướng Địch: ${e.name}`,color:e.color}:null,{label:`⚡ Dịch chuyển sang ${s.kingdom.shortName}`,onClick:()=>this.travelToRegion(t.elementId)})}else t.type==="return_capital"?this.travelToRegion("capital"):t.type==="miracle_fruit"&&(U.playElementSelect("thuy"),this.ateMiracleFruit=!0,this._openDialogue("Cây Trái Thần Kì (Miracle Aqua-Fruit)","Bảo Vật Của Đảo Cánh Cổng — Oceana Kingdom",["Bạn đã thưởng thức Trái Thần Kì tỏa ánh xanh ngọc mát lạnh! Một lớp hào quang bọt khí bao bọc cơ thể giúp bạn hô hấp và di chuyển tự do dưới lòng đại dương.","Hãy đi về phía Bắc rời khỏi bãi cát Đảo Cánh Cổng để tiến thẳng xuống Hải Đô Dưới Đáy Biển (Oceana Abyssal) thăm chợ ngọc trai và rạn san hô!"]),this._showToast("🫧 Đã ăn Trái Thần Kì! Bạn có thể đi thẳng xuống đáy đại dương!"))}_openDialogue(t,s,e,i,a=null,r=null){this.dialogueQueue={speaker:t,role:s,lines:e,idx:0,onDone:i,extraAction:r},a&&this.dialoguePortraitWrap?(this.dialoguePortraitImg.src=a.img,this.dialoguePortraitTag.textContent=a.tag,this.dialoguePortraitWrap.style.setProperty("--c",a.color||"#a855f7"),this.dialoguePortraitWrap.classList.remove("hidden")):this.dialoguePortraitWrap&&this.dialoguePortraitWrap.classList.add("hidden"),this.dialogueModal.classList.remove("hidden"),this._renderDialogueStep()}_renderDialogueStep(){if(!this.dialogueQueue)return;const{speaker:t,role:s,lines:e,idx:i,extraAction:a}=this.dialogueQueue;this.dialogueSpeaker.textContent=t,this.dialogueRole.textContent=s,this.dialogueText.textContent=e[i];const r=i>=e.length-1;this.dialogueActions.innerHTML=`
      ${a?`<button class="dialogue-teleport-btn" id="btn-dlg-extra">${a.label}</button>`:""}
      <button class="dialogue-next-btn" id="btn-dlg-next">
        ${r?a?"Đóng":"Kết thúc hội thoại (E)":`Tiếp theo (${i+1}/${e.length}) →`}
      </button>
    `,a&&document.getElementById("btn-dlg-extra").addEventListener("click",()=>a.onClick()),document.getElementById("btn-dlg-next").addEventListener("click",()=>{r&&a?this._closeDialogue():this._advanceDialogue()})}_advanceDialogue(){if(this.dialogueQueue)if(U.playUIClick(),this.dialogueQueue.idx++,this.dialogueQueue.idx>=this.dialogueQueue.lines.length){const t=this.dialogueQueue.onDone;this._closeDialogue(),t==null||t()}else this._renderDialogueStep()}_closeDialogue(){this.dialogueQueue=null,this.dialogueModal.classList.add("hidden")}_openCodex(){this.codexModal.classList.remove("hidden");const t=this.hero.element;this.codexBody.innerHTML=`
      <div class="codex-grid">
        <div class="codex-card wide">
          <h4>Bộ 5 Viên Đá Nguyên Tố & Ngũ Đại Vương Quốc</h4>
          <img src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg" alt="5 Viên Đá" />
          <div class="codex-kingdom-tags">
            ${ae.map(s=>`<span style="--c:${ft[s].color}"><b>${ft[s].kingdom.shortName}</b> (${ft[s].kingdom.enName})</span>`).join("")}
          </div>
        </div>
        <div class="codex-card">
          <h4>Nhân vật đang nhập vai: ${this.hero.name} (${t.name})</h4>
          <img src="${t.primaryArt}" alt="${t.name}" />
        </div>
        <div class="codex-card">
          <h4>Kho 5 Cấp ${t.weaponType}</h4>
          <img src="${t.weaponSheet}" alt="${t.weaponType}" />
        </div>
        <div class="codex-card wide">
          <h4>Render 3D Trọn Bộ 5 Chiêu Thức Độc Bản — ${t.name} <a href="./render-studio.html?mode=skill_sheet&el=${t.id}" target="_blank" style="color:${t.color};margin-left:10px;font-size:12px;">[Mở 3D Render Studio ↗]</a></h4>
          <img src="${t.skillsSheetArt}" alt="5 Chiêu Thức ${t.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Bản Vẽ Đa Góc Độ Nhân Vật — ${t.name} (2D Anime Turnaround • Trước • Nghiêng 90° • Sau • 3/4)</h4>
          <img src="${t.turnaroundArt}" alt="Turnaround ${t.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Render 3D Đa Góc Độ Nhân Vật & Vũ Khí Trong Game — ${t.name}</h4>
          <img src="${t.render3dCharArt}" alt="Render 3D Nhân vật ${t.name}" style="margin-bottom:10px;" />
          <img src="${t.render3dWeaponArt}" alt="Render 3D Vũ khí ${t.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Bản Vẽ Kỹ Thuật Đa Góc Độ Vũ Khí Trấn Phái — ${t.weapons[4].name}</h4>
          <img src="${t.weaponMultiAngleArt}" alt="Weapon Blueprint ${t.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Dàn 5 Nhân Vật Phiên Bản Giới Tính Thứ 2 & Thời Trang Các Tộc</h4>
          <img src="./assets/characters/06_ngu_hanh_ban_gioi_tinh_thu_2.jpg" alt="Bản giới tính 2" />
        </div>
        <div class="codex-card wide">
          <h4>Hồ Sơ 6 Đại Phản Diện — Thế Lực Hắc Ám</h4>
          <div class="codex-villains-grid">
            ${Lt.map(s=>`
              <div class="codex-villain-item" style="--c:${s.color}">
                <img src="${s.art}" alt="${s.name}" />
                <div class="cv-meta">
                  <strong>${s.icon} ${s.order}. ${s.name}</strong>
                  <span class="cv-color">${s.colorName}</span>
                  <p>${s.power}</p>
                  <small>Mục tiêu: ${s.targetKingdom}</small>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="codex-factions">
        <div>
          <h5>Phe Thiện — Hệ Phụ Đồng Minh</h5>
          ${ve.light.map(s=>`<p><strong style="color:${s.color}">✦ ${s.name}:</strong> ${s.desc}</p>`).join("")}
        </div>
        <div>
          <h5>Phe Ác — Thế Lực Hắc Ám</h5>
          ${ve.dark.map(s=>`<p><strong style="color:${s.color}">☠ ${s.name}:</strong> ${s.desc}</p>`).join("")}
        </div>
      </div>
    `}_closeCodex(){this.codexModal.classList.add("hidden")}_loop(){if(!this.running)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=Math.min(.05,this.clock.getDelta()),s=this.clock.elapsedTime;this._updateWorldAnimations(t,s),this._updatePlayer(t,s),this._updateCamera(t),this._updateVFX(t),this._updateInteractables(),this._updateCooldownUI(t),this._drawMinimap(),this.composer.render()}_updateWorldAnimations(t,s){this.skyMat.uniforms.uTime.value=s;for(const e of this.waterShaders)e.uniforms.uTime.value=s;this.sunRings.length>=4&&(this.sunRings[0].rotation.z=s*.45,this.sunRings[1].rotation.y=s*.3,this.sunRings[1].rotation.x=Math.sin(s*.5)*.24,this.sunRings[2].rotation.y=-s*.48,this.sunRings[2].rotation.z=Math.cos(s*.4)*.3,this.sunRings[3].rotation.y=s*.9);for(let e=0;e<this.braziers.length;e++){const i=this.braziers[e];i.scale.y=1.35+Math.sin(s*8.5+e*1.7)*.22,i.rotation.y=s*1.8+e}for(const e of this.floatingCrystals)e.mesh.position.y=e.baseY+Math.sin(s*e.speed+e.phase)*.22,e.isSprite||(e.mesh.rotation.y+=t*1.1);for(const e of this.animatedTrees)e.mesh.userData.foliage&&(e.mesh.userData.foliage.rotation.z=Math.sin(s*1.25+e.phase)*.028,e.mesh.userData.foliage.rotation.x=Math.cos(s*.95+e.phase)*.018);for(const e of this.animatedPortals)e.mat.uniforms.uTime.value=s,e.ring.rotation.z+=t*.75;for(const e of this.npcRigs)e.group.userData.halo&&(e.group.userData.halo.rotation.z=s*.45);this.ambientPetals&&(this.ambientPetals.rotation.y=s*.022);for(const e of this.barges)e.angle+=e.speed*t,e.mesh.position.set(Math.sin(e.angle)*e.radius,-.24+Math.sin(s*2.2+e.angle)*.04,Math.cos(e.angle)*e.radius),e.mesh.rotation.y=e.angle+Math.PI/2;for(const e of this.citizens){e.walkT+=t*7;let i=0,a=0,r=0;if(e.route.type==="circle"){const o=e.phase+s*e.route.speed;i=Math.cos(o)*e.route.r,a=Math.sin(o)*e.route.r;const f=e.route.speed>=0?1:-1;r=Math.atan2(-Math.sin(o)*f,Math.cos(o)*f)}else{const o=Math.hypot(e.route.x2-e.route.x1,e.route.z2-e.route.z1),f=(s*e.route.speed+e.phase*9)%(o*2)/o,d=f<=1?f:2-f;i=e.route.x1+(e.route.x2-e.route.x1)*d,a=e.route.z1+(e.route.z2-e.route.z1)*d;const g=f<=1?1:-1;r=Math.atan2((e.route.x2-e.route.x1)*g,(e.route.z2-e.route.z1)*g)}e.rig.group.position.set(i,0,a),e.rig.group.rotation.y=r;const n=Math.sin(e.walkT)*.44;e.rig.leftLeg.rotation.x=n,e.rig.rightLeg.rotation.x=-n,e.rig.leftArm.rotation.x=-n*.65,e.rig.rightArm.rotation.x=n*.65}for(const e of this.capitalWindmills)e.rotation.z-=t*.75;if(this.currentRegion!=="capital"&&this.activeKingdom){const e=this.activeKingdom;for(const i of e.animatedObjects)i.type==="portal"?i.mat.uniforms.uTime.value=s:i.type==="float"&&(i.mesh.position.y=i.baseY+Math.sin(s*2.2+i.phase)*.45,i.mesh.rotation.y+=t*.8);for(const i of e.windmills)i.rotation.z-=t*.85;if(e.crystalOceanMat){e.crystalOceanMat.uniforms.uTime.value=s;const i=this.ateMiracleFruit?1:0;e.crystalOceanMat.uniforms.uCrystalVision.value+=(i-e.crystalOceanMat.uniforms.uCrystalVision.value)*Math.min(1,t*3)}for(const i of e.swimmingFish){const a=i.phase+s*i.speed,r=i.cx+Math.cos(a)*i.r,n=i.cz+Math.sin(a)*i.r;i.mesh.position.set(r,i.y+Math.sin(s*2+i.phase)*.8,n),i.mesh.rotation.y=-a}for(const i of e.villagers){i.walkT+=t*6.5;const a=i.phase+s*i.speed,r=Math.cos(a)*i.r,n=i.centerZ+Math.sin(a)*i.r,o=e.getHeight(r,n);i.rig.group.position.set(r,o,n);const f=i.speed>=0?1:-1;i.rig.group.rotation.y=Math.atan2(-Math.sin(a)*f,Math.cos(a)*f);const d=Math.sin(i.walkT)*.42;i.rig.leftLeg.rotation.x=d,i.rig.rightLeg.rotation.x=-d,i.rig.leftArm.rotation.x=-d*.6,i.rig.rightArm.rotation.x=d*.6}}}_updatePlayer(t,s){if(!this.playerRig)return;this.portalCooldown>0&&(this.portalCooldown=Math.max(0,this.portalCooldown-t));const e=!this.dialogueModal.classList.contains("hidden")||!this.codexModal.classList.contains("hidden")||!this.worldMapModal.classList.contains("hidden");let i=0,a=0;!e&&this.introPanTimer<=.6&&((this.keys.w||this.keys.arrowup)&&(a-=1),(this.keys.s||this.keys.arrowdown)&&(a+=1),(this.keys.a||this.keys.arrowleft)&&(i-=1),(this.keys.d||this.keys.arrowright)&&(i+=1),(Math.abs(this.joyVec.x)>.1||Math.abs(this.joyVec.z)>.1)&&(i+=this.joyVec.x,a+=this.joyVec.z));const r=Math.min(1,Math.hypot(i,a)),n=r>.08,o=this.keys.shift||this.speedStride||this.joySprint,d=(this.speedStride?55:this.keys.shift||this.joySprint?20:10.5)*Math.max(.35,r);if(n){const z=Math.atan2(i,a),m=this.camYaw+z,w=this.playerPos.x+Math.sin(m)*d*t,I=this.playerPos.z+Math.cos(m)*d*t,D=Math.hypot(w,I);let Q=!1;if(this.currentRegion==="capital"){const dt=D>44.6&&D<55.4&&Math.abs(w)>5&&Math.abs(I)>5,mt=D>445&&D<465&&Math.abs(w)>9.5&&Math.abs(I)>9.5;Q=D>748||dt||mt}else this.activeKingdom&&(Q=D>this.activeKingdom.boundaryRadius,!Q&&this.currentRegion==="thuy"&&!this.ateMiracleFruit&&this.activeKingdom.getHeight(w,I)<-2.4&&(Q=!0,this._showToast("🌊 Hãy ăn Trái Thần Kì (phím E ở cây xanh phát sáng trên Đảo Cánh Cổng) để thở dưới đáy đại dương!")));if(!Q){for(const dt of this.colliders)if(Math.hypot(w-dt.x,I-dt.z)<dt.r+.65){Q=!0;break}}Q||(this.playerPos.x=w,this.playerPos.z=I);let X=m-this.playerFacing;for(;X>Math.PI;)X-=Math.PI*2;for(;X<-Math.PI;)X+=Math.PI*2;this.playerFacing+=X*Math.min(1,t*12),this.walkCycle+=t*(o?14:9)}else this.walkCycle*=.86;const g=this._getGroundHeight(this.playerPos.x,this.playerPos.z);if(this.isGrounded?this.playerPos.y+=(g-this.playerPos.y)*Math.min(1,t*15):(this.playerVelY-=20*t,this.playerPos.y+=this.playerVelY*t,this.playerPos.y<=g&&(this.playerPos.y=g,this.playerVelY=0,this.isGrounded=!0)),this.currentRegion==="thuy"){const z=this.playerPos.y<-.8;z&&this.ateMiracleFruit?(this.scene.fog.color.setHex(3126233),this.scene.fog.density=82e-5):z?(this.scene.fog.color.setHex(1474470),this.scene.fog.density=.0018):(this.scene.fog.color.setHex(12774655),this.scene.fog.density=65e-5)}this.playerRig.group.position.copy(this.playerPos),this.playerRig.group.rotation.y=this.playerFacing,this.playerRig.group.rotation.x=0;const S=n?Math.sin(this.walkCycle)*.56:0;if(this.playerRig.leftLeg.rotation.x=S,this.playerRig.rightLeg.rotation.x=-S,this.playerRig.leftArm.rotation.x=-S*.72,this.playerRig.leftArm.rotation.z=0,this.playerRig.rightArm.rotation.z=0,this.attackAnim>0){this.attackAnim=Math.max(0,this.attackAnim-t);const z=this.attackAnimMax||.48,m=1-this.attackAnim/z,w=Math.sin(m*Math.PI),I=this.skillAnimType||"slash";if(I==="slam"){const D=m<.35?-(m/.35)*2.8:-2.8+(m-.35)/.65*3.4;this.playerRig.rightArm.rotation.x=D,this.playerRig.leftArm.rotation.x=D*.85,this.playerRig.group.rotation.x=m>.35?Math.sin((m-.35)*Math.PI)*.25:-.15}else I==="channel"?(this.playerRig.rightArm.rotation.x=-w*2.3,this.playerRig.leftArm.rotation.x=-w*2.1,this.playerRig.rightArm.rotation.z=-w*.45,this.playerRig.leftArm.rotation.z=w*.45):I==="snipe"?(this.playerRig.leftArm.rotation.x=-w*1.6,this.playerRig.rightArm.rotation.x=-w*1.55,this.playerRig.rightArm.rotation.z=-w*.65):I==="backflip"?(this.playerRig.group.rotation.x=-m*Math.PI*2,this.playerRig.leftArm.rotation.x=-1.6,this.playerRig.rightArm.rotation.x=-1.6):I==="thrust"?(this.playerRig.rightArm.rotation.x=-w*1.95,this.playerRig.leftArm.rotation.x=w*.6,this.playerRig.group.rotation.x=w*.22):I==="dash"?(this.playerRig.group.rotation.x=w*.32,this.playerRig.rightArm.rotation.x=w*1.1,this.playerRig.leftArm.rotation.x=-w*.85):(this.playerRig.rightArm.rotation.x=-w*2.25,this.playerRig.rightArm.rotation.z=Math.cos(m*Math.PI)*.75)}else this.playerRig.rightArm.rotation.x=S*.6-.14;this.playerRig.ponytailPivot&&(this.playerRig.ponytailPivot.rotation.x=n?.25+Math.abs(Math.sin(this.walkCycle))*.22:Math.sin(s*2)*.05);const c=this.playerRig.cape;if(c&&c.userData.basePos){const z=c.geometry.attributes.position,m=c.userData.basePos,w=n?o?1:.62:.18;for(let I=0;I<z.count;I++){const D=m[I*3],Q=m[I*3+1],X=Math.min(1,Math.abs(Q)/1.32),dt=Math.sin(s*(n?9.5:3.2)-X*4.2+D*3)*.12*X*w,mt=-(X*X)*(.14+w*.45);z.setZ(I,mt+dt)}z.needsUpdate=!0}this.playerRig.stoneOrb&&(this.playerRig.stoneOrb.position.y=1.98+Math.sin(s*3)*.14),this.sunLight&&(this.sunLight.position.set(this.playerPos.x+42,72,this.playerPos.z-55),this.sunLight.target.position.copy(this.playerPos),this.sunLight.target.updateMatrixWorld());let B="";if(this.currentRegion==="capital")B=Vs(this.playerPos.x,this.playerPos.z);else{const z=ft[this.currentRegion];this.currentRegion==="thuy"?B=this.playerPos.y<-2?"Hải Đô Dưới Đáy Biển • Oceana Abyssal":"Đảo Cánh Cổng & Làng Ngư Nghiệp • Gate Isle":B=`${z.kingdom.shortName} • ${z.kingdom.enName}`}B!==this.lastDistrict&&(this.lastDistrict=B,this.minimapLabelEl&&(this.minimapLabelEl.textContent=B.split(" • ")[0]),this.introPanTimer<=0&&this._showToast(`📍 ${B}`))}_updateCamera(t){if(this.introPanTimer>0){this.introPanTimer=Math.max(0,this.introPanTimer-t);const r=1-this.introPanTimer/3.4,n=1-Math.pow(1-r,3),o=new K(64,52,24),f=new K(this.playerPos.x+Math.sin(this.camYaw)*this.camDist,this.playerPos.y+3.6,this.playerPos.z+Math.cos(this.camYaw)*this.camDist);this.camera.position.lerpVectors(o,f,n);const d=new K(0,22*(1-n)+1.65*n,-98*(1-n)+this.playerPos.z*n);this.camera.lookAt(d);return}const s=new K(this.playerPos.x,this.playerPos.y+1.68,this.playerPos.z),e=s.x+Math.sin(this.camYaw)*Math.cos(this.camPitch)*this.camDist,i=s.y+Math.sin(this.camPitch)*this.camDist+.55,a=s.z+Math.cos(this.camYaw)*Math.cos(this.camPitch)*this.camDist;if(this.camera.position.lerp(new K(e,Math.max(1.2,i),a),Math.min(1,t*10)),this.cameraShake>0){this.cameraShake=Math.max(0,this.cameraShake-t*1.4);const r=this.cameraShake*.45;this.camera.position.x+=(Math.random()-.5)*r,this.camera.position.y+=(Math.random()-.5)*r}this.camera.lookAt(s)}_updateVFX(t){var s,e;for(let i=this.vfxEffects.length-1;i>=0;i--){const a=this.vfxEffects[i];a.age+=t,a.age>=a.maxAge?(this.scene.remove(a.mesh),(e=(s=a.mesh).traverse)==null||e.call(s,r=>{var n,o,f,d;(o=(n=r.geometry)==null?void 0:n.dispose)==null||o.call(n),Array.isArray(r.material)?r.material.forEach(g=>{var S;return(S=g.dispose)==null?void 0:S.call(g)}):(d=(f=r.material)==null?void 0:f.dispose)==null||d.call(f)}),this.vfxEffects.splice(i,1)):a.update(t,a.age,a.maxAge)}}_updateInteractables(){if(!this.dialogueModal.classList.contains("hidden")||!this.codexModal.classList.contains("hidden")||!this.worldMapModal.classList.contains("hidden")){this.interactPromptEl.classList.add("hidden");return}let t=null,s=1/0;for(const e of this.interactables){const i=Math.hypot(this.playerPos.x-e.pos.x,this.playerPos.z-e.pos.z);if(this.portalCooldown<=0&&i<2.6){if(e.type==="portal"){this.travelToRegion(e.elementId);return}if(e.type==="return_capital"){this.travelToRegion("capital");return}}i<=e.radius&&i<s&&(t=e,s=i)}this.nearestInteractable=t,t?(this.interactLabelEl.textContent=t.label,this.interactPromptEl.classList.remove("hidden")):this.interactPromptEl.classList.add("hidden")}_updateCooldownUI(t){var s;for(let e=0;e<5;e++){this.cooldowns[e]>0&&(this.cooldowns[e]=Math.max(0,this.cooldowns[e]-t));const i=document.getElementById(`sk-cd-${e}`);i&&(i.textContent=this.cooldowns[e]>.05?`${this.cooldowns[e].toFixed(1)}s`:"",(s=i.parentElement)==null||s.classList.toggle("cooling",this.cooldowns[e]>.05))}}_drawMinimap(){const t=this.minimapCtx,s=168,e=s/2;if(t.clearRect(0,0,s,s),t.fillStyle="rgba(12, 16, 28, 0.90)",t.beginPath(),t.arc(e,e,e-2,0,Math.PI*2),t.fill(),this.currentRegion==="capital"){const a=Math.hypot(this.playerPos.x,this.playerPos.z)>160?.105:.42;t.strokeStyle="rgba(220, 200, 150, 0.48)",t.lineWidth=2,t.beginPath(),t.arc(e,e,760*a,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(56, 189, 248, 0.55)",t.lineWidth=3,t.beginPath(),t.arc(e,e,455*a,0,Math.PI*2),t.stroke(),t.lineWidth=Math.max(2,5*a),t.beginPath(),t.arc(e,e,50*a,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(245, 224, 175, 0.45)",t.lineWidth=2.5,t.beginPath(),t.moveTo(e,e-750*a),t.lineTo(e,e+750*a),t.moveTo(e-750*a,e),t.lineTo(e+750*a,e),t.stroke(),t.fillStyle="#fff1b8",t.beginPath(),t.arc(e,e-78*a,5.5,0,Math.PI*2),t.fill(),this.interactables.filter(o=>o.type==="portal").forEach(o=>{const f=ft[o.elementId];t.fillStyle=f.color,t.beginPath(),t.arc(e+o.pos.x*a,e+o.pos.z*a,4.2,0,Math.PI*2),t.fill()});const r=Math.max(14,Math.min(s-14,e+this.playerPos.x*a)),n=Math.max(14,Math.min(s-14,e+this.playerPos.z*a));t.save(),t.translate(r,n),t.rotate(-this.playerFacing+Math.PI),t.fillStyle=this.hero?this.hero.element.color:"#f5c542",t.beginPath(),t.moveTo(0,-6),t.lineTo(4.5,5),t.lineTo(0,2.5),t.lineTo(-4.5,5),t.closePath(),t.fill(),t.restore()}else if(this.activeKingdom){const a=ft[this.currentRegion];t.strokeStyle=`${a.color}55`,t.lineWidth=1.5,t.beginPath(),t.arc(e,e,54,0,Math.PI*2),t.stroke();for(const r of this.activeKingdom.poiMarkers){const n=(r.x-this.playerPos.x)*.22,o=(r.z-this.playerPos.z)*.22;Math.hypot(n,o)>74||(t.fillStyle=r.color,t.beginPath(),t.arc(e+n,e+o,r.isNPC?2.6:4.5,0,Math.PI*2),t.fill())}t.save(),t.translate(e,e),t.rotate(-this.playerFacing+Math.PI),t.fillStyle=this.hero?this.hero.element.color:"#f5c542",t.beginPath(),t.moveTo(0,-6),t.lineTo(4.5,5),t.lineTo(0,2.5),t.lineTo(-4.5,5),t.closePath(),t.fill(),t.restore()}}}const qs={title:document.getElementById("screen-title"),intro:document.getElementById("screen-intro"),select:document.getElementById("screen-select"),world:document.getElementById("screen-world")},Ae=document.getElementById("transition-curtain");let we=!0,ye=null;function Ks(){const u=document.getElementById("title-bg-canvas"),t=u.getContext("2d"),s=["#f5c542","#2ecc71","#2998ff","#ff4733","#c68346"],e=Array.from({length:95},(r,n)=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*3.2,vy:-25e-5-Math.random()*6e-4,vx:(Math.random()-.5)*3e-4,color:s[n%5],phase:Math.random()*Math.PI*2}));function i(){const r=Math.min(window.devicePixelRatio||1,2);u.width=window.innerWidth*r,u.height=window.innerHeight*r,t.setTransform(r,0,0,r,0,0)}i(),window.addEventListener("resize",i);function a(r){if(!we)return;ye=requestAnimationFrame(a);const n=r/1e3,o=window.innerWidth,f=window.innerHeight,d=t.createRadialGradient(o*.5,f*.42,30,o*.5,f*.5,Math.max(o,f)*.72);d.addColorStop(0,"#2a223b"),d.addColorStop(.5,"#111528"),d.addColorStop(1,"#060812"),t.fillStyle=d,t.fillRect(0,0,o,f),t.save(),t.translate(o*.5,f*.47),t.rotate(n*.07),t.strokeStyle="rgba(245, 197, 66, 0.16)",t.lineWidth=1.5,t.beginPath(),t.arc(0,0,Math.min(o,f)*.36,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,Math.min(o,f)*.3,0,Math.PI*2),t.stroke(),t.restore();for(const g of e)g.x=(g.x+g.vx+1)%1,g.y=(g.y+g.vy+1)%1,t.fillStyle=g.color,t.globalAlpha=.25+.55*(.5+.5*Math.sin(n*2+g.phase)),t.beginPath(),t.arc(g.x*o,g.y*f,g.r,0,Math.PI*2),t.fill();t.globalAlpha=1}a(performance.now())}function Te(u,t){Ae.classList.add("active"),setTimeout(()=>{we=u==="title",!we&&ye&&cancelAnimationFrame(ye),Object.entries(qs).forEach(([s,e])=>{e.classList.toggle("active",s===u)}),t==null||t(),setTimeout(()=>{Ae.classList.remove("active")},120)},360)}let ge=null;const Ys=new $s({onReplayIntro:()=>Se(),onStartWorld:u=>Je(u)}),Qs=new Gs(()=>{ue()});function Se(){Te("intro",()=>{Qs.start()})}function ue(){Te("select",()=>{Ys.start()})}function Je(u){Te("world",()=>{ge||(ge=new js({onChangeHero:()=>ue(),onReplayIntro:()=>Se()})),ge.start(u)})}document.getElementById("btn-start-game").addEventListener("click",()=>{U.init(),U.playUIClick(),Se()});document.getElementById("btn-skip-to-select").addEventListener("click",()=>{U.init(),U.playUIClick(),ue()});Ks();const ze=new URLSearchParams(window.location.search).get("stage");if(ze==="select")ue();else if(ze==="world"){const u=new URLSearchParams(window.location.search).get("el")||"kim",t=ft[u]||ft.kim;Je({name:t.defaultName,elementId:t.id,element:t,gender:t.primaryGender,useAltGender:!1,weaponTier:5,weapon:t.weapons[4]})}
