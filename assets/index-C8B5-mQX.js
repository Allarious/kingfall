(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=new class{ctx=null;master;wet;noiseBuf;volume=.7;muted=!1;resume(){this.ctx||this.init(),this.ctx?.resume()}init(){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,this.master=t.createGain(),this.master.gain.value=this.volume,this.master.connect(n).connect(t.destination);let r=Math.floor(t.sampleRate*2.8),i=t.createBuffer(2,r,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<r;e++)t[e]=(Math.random()*2-1)*(1-e/r)**2.6}let a=t.createConvolver();a.buffer=i,this.wet=t.createGain(),this.wet.gain.value=.9,this.wet.connect(a).connect(this.master),this.noiseBuf=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1}setVolume(e){this.volume=e,this.ctx&&(this.master.gain.value=this.muted?0:e)}setMuted(e){this.muted=e,this.setVolume(this.volume)}get ready(){return!!this.ctx&&this.ctx.state===`running`&&!this.muted}out(e,t){if(e.connect(this.master),t>0){let n=this.ctx.createGain();n.gain.value=t,e.connect(n).connect(this.wet)}}tone(e){if(!this.ready)return;let t=this.ctx,n=t.currentTime+(e.delay??0),r=t.createOscillator();r.type=e.type??`sine`,r.frequency.setValueAtTime(e.freq,n),e.to&&r.frequency.exponentialRampToValueAtTime(Math.max(1,e.to),n+e.dur),e.detune&&(r.detune.value=e.detune);let i=t.createGain(),a=Math.max(2e-4,e.gain??.2);if(i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(a,n+(e.attack??.008)),i.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),e.vibrato){let i=t.createOscillator(),a=t.createGain();i.frequency.value=e.vibrato[1],a.gain.value=e.vibrato[0],i.connect(a).connect(r.frequency),i.start(n),i.stop(n+e.dur+.05)}if(e.fm){let i=t.createOscillator(),a=t.createGain();i.frequency.value=e.freq*e.fm[0],a.gain.setValueAtTime(e.freq*e.fm[1],n),a.gain.exponentialRampToValueAtTime(Math.max(.01,e.freq*e.fm[1]*.05),n+e.dur),i.connect(a).connect(r.frequency),i.start(n),i.stop(n+e.dur+.05)}r.connect(i),this.out(i,e.reverb??.15),r.start(n),r.stop(n+e.dur+.05)}noise(e){if(!this.ready)return;let t=this.ctx,n=t.currentTime+(e.delay??0),r=t.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;let i=t.createBiquadFilter();i.type=e.filter??`lowpass`,i.frequency.setValueAtTime(e.freq??1200,n),e.to&&i.frequency.exponentialRampToValueAtTime(Math.max(20,e.to),n+e.dur),i.Q.value=e.q??.8;let a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,e.gain??.2),n+(e.attack??.005)),a.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),r.connect(i).connect(a),this.out(a,e.reverb??.2),r.start(n,Math.random()),r.stop(n+e.dur+.05)}boom(e=.5,t=0,n=1){this.tone({freq:110/n,to:28,dur:.9*n,gain:e,delay:t,reverb:.35}),this.noise({dur:.5*n,gain:e*.7,freq:1800,to:80,delay:t,reverb:.5}),this.noise({dur:.06,gain:e*.6,filter:`highpass`,freq:2500,delay:t})}chord(e,t){e.forEach((e,n)=>this.tone({...t,freq:e,delay:(t.delay??0)+n*.012}))}},t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,A=1031,te=1033,ne=33776,j=33777,re=33778,M=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,N=2301,ut=2302,dt=2303,ft=2400,P=2401,pt=2402,F=3200,mt=`srgb`,ht=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=2e3;function xt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function St(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function wt(){let e=Ct(`canvas`);return e.style.display=`block`,e}var Tt={};function Et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Tt||(Tt[t]=!0,I(...e))}function nn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=1234567,cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function dn(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n){return(1-n)*e+n*t}function mn(e){return 2**Math.floor(Math.log2(e))}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vn={DEG2RAD:cn,RAD2DEG:ln,generateUUID:un,clamp:dn,euclideanModulo:fn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pn,damp:function(e,t,n,r){return pn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sn=e);let t=sn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*cn},radToDeg:function(e){return e*ln},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:mn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_n,denormalize:gn},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new z,xn=new yn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new B,Cn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=Ct(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new z,cr=class e extends an{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=un(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this.w=dn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this.w=dn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*ee+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*ee+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*ee+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*ee+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new z,gr=new mr,_r=new z(0,0,0),vr=new z(1,1,1),yr=new z,br=new z,xr=new z,Sr=new mr,Cr=new yn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new z,ti=new yn,ni=new mr,ri=new z,ii=new z,ai=new z,oi=new yn,si=new z(1,0,0),ci=new z(0,1,0),li=new z(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new wr,r=new yn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mr},normalMatrix:{value:new B}}),this.matrix=new mr,this.matrixWorld=new mr,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new z(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=fn(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=bi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return Tn.workingToColorSpace(wi.copy(this),e),Math.round(dn(wi.r*255,0,255))*65536+Math.round(dn(wi.g*255,0,255))*256+Math.round(dn(wi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=mt){Tn.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=pn(xi.h,Si.h,t),r=pn(xi.s,Si.s,t),i=pn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new V;V.NAMES=bi;var Ti=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new V(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ei=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=new z,ta=new z,na=new z,ra=new z,ia=new z,aa=new z,oa=new z,sa=new z,ca=new z,la=new z,ua=new lr,da=new lr,fa=new lr,pa=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ea.subVectors(e,t),r.cross(ea);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ea.subVectors(r,t),ta.subVectors(n,t),na.subVectors(e,t);let a=ea.dot(ea),o=ea.dot(ta),s=ea.dot(na),c=ta.dot(ta),l=ta.dot(na),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ra)!==null&&ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ra)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ra.x),s.addScaledVector(a,ra.y),s.addScaledVector(o,ra.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ua,i.x),a.addScaledVector(da,i.y),a.addScaledVector(fa,i.z),a}static isFrontFacing(e,t,n,r){return ea.subVectors(n,t),ta.subVectors(e,t),ea.cross(ta).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ea.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),ea.cross(ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ia.subVectors(r,n),aa.subVectors(i,n),sa.subVectors(e,n);let s=ia.dot(sa),c=aa.dot(sa);if(s<=0&&c<=0)return t.copy(n);ca.subVectors(e,r);let l=ia.dot(ca),u=aa.dot(ca);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ia,a);la.subVectors(e,i);let f=ia.dot(la),p=aa.dot(la);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(aa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ia,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ma=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ga.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ga.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ga.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ga):ga.fromBufferAttribute(r,t),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wa),Ta.subVectors(this.max,wa),va.subVectors(e.a,wa),ya.subVectors(e.b,wa),ba.subVectors(e.c,wa),!no(to,va,ya,ba,Ta)))return!1;xa.subVectors(ya,va),Sa.subVectors(ba,ya),Ca.subVectors(va,ba);let t=[0,-xa.z,xa.y,0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,xa.z,0,-xa.x,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,-xa.y,xa.x,0,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0];return no(t,va,ya,ba,Ta)?(Ea.crossVectors(xa,Sa),t=[Ea.x,Ea.y,Ea.z],no(t,va,ya,ba,Ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ha=[new z,new z,new z,new z,new z,new z,new z,new z],ga=new z,_a=new ma,va=new z,ya=new z,ba=new z,xa=new z,Sa=new z,Ca=new z,wa=new z,Ta=new z,Ea=new z,eo=new z,to=[1,0,0,0,1,0,0,0,1];function no(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eo.fromArray(e,a);let o=i.x*Math.abs(eo.x)+i.y*Math.abs(eo.y)+i.z*Math.abs(eo.z),s=t.dot(eo),c=n.dot(eo),l=r.dot(eo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ro=new z,io=new R,ao=0,oo=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ao++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix4(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyNormalMatrix(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.transformDirection(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},so=class extends oo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},co=class extends oo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lo=class extends oo{constructor(e,t,n){super(new Float32Array(e),t,n)}},uo=new ma,fo=new z,po=new z,mo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(po)),this.expandByPoint(fo.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ho=0,go=new mr,_o=new gi,vo=new z,yo=new ma,bo=new ma,xo=new z,So=new z,Co=new z,wo=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(xt(e)?co:so)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return go.makeRotationFromQuaternion(e),this.applyMatrix4(go),this}rotateX(e){return go.makeRotationX(e),this.applyMatrix4(go),this}rotateY(e){return go.makeRotationY(e),this.applyMatrix4(go),this}rotateZ(e){return go.makeRotationZ(e),this.applyMatrix4(go),this}translate(e,t,n){return go.makeTranslation(e,t,n),this.applyMatrix4(go),this}scale(e,t,n){return go.makeScale(e,t,n),this.applyMatrix4(go),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,yo.min),Co.addVectors(this.boundingBox.max,yo.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(yo.min),this.boundingBox.expandByPoint(yo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(yo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(yo.min,bo.min),Co.addVectors(yo.max,bo.max),yo.expandByPoint(So),yo.expandByPoint(Co)):(yo.expandByPoint(bo.min),yo.expandByPoint(bo.max))}yo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xo.fromBufferAttribute(a,t),o&&(vo.fromBufferAttribute(e,t),xo.add(vo)),r=Math.max(r,n.distanceToSquared(xo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xo.fromBufferAttribute(e,t),xo.normalize(),e.setXYZ(t,xo.x,xo.y,xo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oo(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=un()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var es=new z,ts=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix4(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyNormalMatrix(e),this.setXYZ(t,es.x,es.y,es.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.transformDirection(e),this.setXYZ(t,es.x,es.y,es.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Et(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new oo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Et(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.round(e*t)}},ns=new z,rs=new z,is=new B,as=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,us=new z,ds=new z,fs=new z,ps=new R,ms=new R,hs=new mr,gs=new z,_s=new z,vs=new z,ys=new R,bs=new R,xs=new R,Ss=class extends gi{constructor(e=new cs){if(super(),this.isSprite=!0,this.type=`Sprite`,ls===void 0){ls=new wo;let e=new To(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute(`position`,new ts(e,3,0,!1)),ls.setAttribute(`uv`,new ts(e,2,3,!1))}this.geometry=ls,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ds.setFromMatrixScale(this.matrixWorld),hs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Cs(gs.set(-.5,-.5,0),fs,a,ds,r,i),Cs(_s.set(.5,-.5,0),fs,a,ds,r,i),Cs(vs.set(.5,.5,0),fs,a,ds,r,i),ys.set(0,0),bs.set(1,0),xs.set(1,1);let o=e.ray.intersectTriangle(gs,_s,vs,!1,us);if(o===null&&(Cs(_s.set(-.5,.5,0),fs,a,ds,r,i),bs.set(0,1),(o=e.ray.intersectTriangle(gs,vs,_s,!1,us))===null))return;let s=e.ray.origin.distanceTo(us);s<e.near||s>e.far||t.push({distance:s,point:us.clone(),uv:pa.getInterpolation(us,gs,_s,vs,ys,bs,xs,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Cs(e,t,n,r,i,a){ps.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ms.copy(ps):(ms.x=a*ps.x-i*ps.y,ms.y=i*ps.x+a*ps.y),e.copy(t),e.x+=ms.x,e.y+=ms.y,e.applyMatrix4(hs)}var ws=new z,Ts=new z,Es=new z,ec=new z,tc=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ts.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=ec.dot(this.direction),s=-ec.dot(Es),c=ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ts).addScaledVector(Es,d),f}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let n=ws.dot(this.direction),r=ws.dot(ws)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*k,se=ee-re*k,ce=A-j*ne,le=te-re*ne,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=M*(ue*D+de*k+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nc=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rc=new mr,ic=new tc,ac=new mo,oc=new z,sc=new z,cc=new z,lc=new z,uc=new z,dc=new z,fc=new z,pc=new R,mc=new R,hc=new R,gc=new lr,_c=new lr,vc=new z,yc=new z,H=class extends gi{constructor(e=new wo,t=new nc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_c.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gc.fromBufferAttribute(a[e],t),o?_c.addScaledVector(gc,r):_c.addScaledVector(gc.sub(n),r))}n.add(_c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ic.copy(e.ray).recast(e.near),ac.containsPoint(ic.origin)===!1&&(ic.intersectSphere(ac,oc)===null||ic.origin.distanceToSquared(oc)>(e.far-e.near)**2)||(rc.copy(i).invert(),ic.copy(e.ray).applyMatrix4(rc),(n.boundingBox===null||ic.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ic)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;yc.copy(s),yc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(yc);return c<n.near||c>n.far?null:{distance:c,point:yc.clone(),object:e}}function xc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,sc),e.getVertexAttribute(`position`,c,cc),e.getVertexAttribute(`position`,l,lc);let u=bc(e,t,n,r,sc,cc,lc,vc);if(u){let t=new z;pa.getBarycoord(vc,sc,cc,lc,t),i&&(e.getVertexAttribute(`uv`,s,pc),e.getVertexAttribute(`uv`,c,mc),e.getVertexAttribute(`uv`,l,hc),u.uv=new R().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,pc),e.getVertexAttribute(`uv1`,c,mc),e.getVertexAttribute(`uv1`,l,hc),u.uv1=new R().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),o&&(e.getVertexAttribute(`normal`,s,uc),e.getVertexAttribute(`normal`,c,dc),e.getVertexAttribute(`normal`,l,fc),u.normal=new z().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};pa.getNormal(sc,cc,lc,n.normal),u.face=n,u.barycoord=t}return u}var Sc=class extends cr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cc=new mo,wc=new R(.5,.5),Tc=new z,Ec=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cc)}intersectsSprite(e){return Cc.center.set(0,0,0),Cc.radius=.7071067811865476+wc.distanceTo(e.center),Cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tc.x=r.normal.x>0?e.max.x:e.min.x,Tc.y=r.normal.y>0?e.max.y:e.min.y,Tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new mr,tl=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];el.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ec),n[e].setFromProjectionMatrix(el,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nl=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rl=new mr,il=new tc,al=new mo,ol=new z,sl=class extends gi{constructor(e=new wo,t=new nl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=i,e.ray.intersectsSphere(al)===!1)return;rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ol.fromBufferAttribute(l,n),cl(ol,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ol.fromBufferAttribute(l,a),cl(ol,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cl(e,t,n,r,i,a,o){let s=il.distanceSqToPoint(e);if(s<n){let n=new z;il.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ll=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends cr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dl=class extends ul{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fl=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pl=class e extends wo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lo(c,3)),this.setAttribute(`normal`,new lo(l,3)),this.setAttribute(`uv`,new lo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ml=class e extends wo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new lo(a,3)),this.setAttribute(`normal`,new lo(o,3)),this.setAttribute(`uv`,new lo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hl=class e extends wo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new lo(u,3)),this.setAttribute(`normal`,new lo(d,3)),this.setAttribute(`uv`,new lo(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gl=class e extends hl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class e extends wo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new lo(i,3)),this.setAttribute(`normal`,new lo(i.slice(),3)),this.setAttribute(`uv`,new lo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new mr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yl=class extends vl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends yl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Sl=new z,Cl=new z,wl=new xl,Tl=new xl,El=new xl,eu=class extends vl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Cl.subVectors(r[0],r[1]).add(r[0]),c=Cl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Sl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Sl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Tl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),El.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(wl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Tl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),El.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(wl.calc(s),Tl.calc(s),El.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function nu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ru(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var iu=class extends vl{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ru(e,r.x,i.x,a.x,o.x),ru(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},au=class extends vl{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ru(e,r.x,i.x,a.x,o.x),ru(e,r.y,i.y,a.y,o.y),ru(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ou=class extends vl{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends vl{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends vl{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(nu(e,r.x,i.x,a.x),nu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends vl{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(nu(e,r.x,i.x,a.x),nu(e,r.y,i.y,a.y),nu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends vl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(tu(o,s.x,c.x,l.x,u.x),tu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},du=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:eu,CubicBezierCurve:iu,CubicBezierCurve3:au,EllipseCurve:yl,LineCurve:ou,LineCurve3:su,QuadraticBezierCurve:cu,QuadraticBezierCurve3:lu,SplineCurve:uu}),fu=class extends vl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new du[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new du[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},pu=class extends fu{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ou(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new cu(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new iu(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new uu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new yl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mu=class extends pu{constructor(e){super(e),this.uuid=un(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new pu().fromJSON(n))}return this}};function hu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=gu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Cu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return vu(a,o,n,s,c,l,0),o}function gu(e,t,n,r,i){let a;if(i===bd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_d(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_d(i/r|0,e[i],e[i+1],a);return a&&ld(a,a.next)&&(vd(a),a=a.next),a}function _u(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ld(n,n.next)||cd(n.prev,n,n.next)===0)){if(vd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function vu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&td(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?bu(e,r,i,a):yu(e))t.push(c.i,e.i,l.i),vd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=xu(_u(e),t),vu(e,t,n,r,i,a,2)):o===2&&Su(e,t,n,r,i,a):vu(_u(e),t,n,r,i,a,1);break}}}function yu(e){let t=e.prev,n=e,r=e.next;if(cd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&od(i,s,a,c,o,l,m.x,m.y)&&cd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(cd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=rd(p,m,t,n,r),v=rd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&od(s,u,c,d,l,f,y.x,y.y)&&cd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&od(s,u,c,d,l,f,b.x,b.y)&&cd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&od(s,u,c,d,l,f,y.x,y.y)&&cd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&od(s,u,c,d,l,f,b.x,b.y)&&cd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ld(r,i)&&ud(r,n,n.next,i)&&md(r,i)&&md(i,r)&&(t.push(r.i,n.i,i.i),vd(n),vd(n.next),n=e=i),n=n.next}while(n!==e);return _u(n)}function Su(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&sd(o,e)){let s=gd(o,e);o=_u(o,o.next),s=_u(s,s.next),vu(o,t,n,r,i,a,0),vu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Cu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=gu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(id(o))}i.sort(wu);for(let e=0;e<i.length;e++)n=Tu(i[e],n);return n}function wu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Tu(e,t){let n=Eu(e,t);if(!n)return t;let r=gd(n,e);return _u(r,r.next),_u(n,n.next)}function Eu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ld(e,n))return n;do{if(ld(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ad(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);md(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ed(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ed(e,t){return cd(e.prev,e,t.prev)<0&&cd(t.next,e,e.next)<0}function td(e,t,n,r){let i=e;do i.z===0&&(i.z=rd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,nd(i)}function nd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function rd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function id(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ad(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function od(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ad(e,t,n,r,i,a,o,s)}function sd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!pd(e,t)&&(md(e,t)&&md(t,e)&&hd(e,t)&&(cd(e.prev,e,t.prev)||cd(e,t.prev,t))||ld(e,t)&&cd(e.prev,e,e.next)>0&&cd(t.prev,t,t.next)>0)}function cd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ld(e,t){return e.x===t.x&&e.y===t.y}function ud(e,t,n,r){let i=fd(cd(e,t,n)),a=fd(cd(e,t,r)),o=fd(cd(n,r,e)),s=fd(cd(n,r,t));return!!(i!==a&&o!==s||i===0&&dd(e,n,t)||a===0&&dd(e,r,t)||o===0&&dd(n,e,r)||s===0&&dd(n,t,r))}function dd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fd(e){return e>0?1:e<0?-1:0}function pd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ud(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function md(e,t){return cd(e.prev,e,e.next)<0?cd(e,t,e.next)>=0&&cd(e,e.prev,t)>=0:cd(e,t,e.prev)<0||cd(e,e.next,t)<0}function hd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function gd(e,t){let n=yd(e.i,e.x,e.y),r=yd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _d(e,t,n,r){let i=yd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xd=class{static triangulate(e,t,n=2){return hu(e,t,n)}},Sd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cd(e),wd(n,e);let a=e.length;t.forEach(Cd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wd(n,t[e]);let o=xd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Td=class e extends wo{constructor(e=new mu([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new lo(r,3)),this.setAttribute(`uv`,new lo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ed:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Sd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Sd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],ne,j=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=k(t[e],t[r],t[i]);te.push(ne),j=j.concat(ne)}let re;if(p===0)re=Sd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],A[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=Sd.triangulateShape(e,t)}let M=re.length,ie=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],A[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<M;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<M;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=re[e];se(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ef(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new du[i.type]().fromJSON(i)),new e(r,t.options)}},Ed={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function ef(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var tf=class e extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nf=class e extends wo{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new lo(a,3)),this.setAttribute(`uv`,new lo(o,2)),this.setAttribute(`normal`,new lo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rf=class e extends _l{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},af=class e extends wo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lo(p,3)),this.setAttribute(`normal`,new lo(m,3)),this.setAttribute(`uv`,new lo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},of=class e extends wo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new lo(s,3)),this.setAttribute(`normal`,new lo(c,3)),this.setAttribute(`uv`,new lo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},sf=class e extends wo{constructor(e=new mu([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new lo(r,3)),this.setAttribute(`normal`,new lo(i,3)),this.setAttribute(`uv`,new lo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Sd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Sd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Sd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return cf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function cf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var lf=class e extends wo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new lo(p,3)),this.setAttribute(`normal`,new lo(m,3)),this.setAttribute(`uv`,new lo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},uf=class e extends wo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new lo(c,3)),this.setAttribute(`normal`,new lo(l,3)),this.setAttribute(`uv`,new lo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},df=class e extends wo{constructor(e=new lu(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new lo(u,3)),this.setAttribute(`normal`,new lo(d,3)),this.setAttribute(`uv`,new lo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new du[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ff(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mf(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pf(e){let t={};for(let n=0;n<e.length;n++){let r=ff(e[n]);for(let e in r)t[e]=r[e]}return t}function mf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var _f={clone:ff,merge:pf},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bf=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ff(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xf=class extends bf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sf=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends Sf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new V(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new V(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new V(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wf=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tf=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ef(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ep(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var tp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},np=class extends tp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case P:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case P:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rp=class extends tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ip=class extends tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ap=class extends tp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cp(n,t,g,y,r);i[p]=op(x,o,_,b,m)}return i}};function op(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=op(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var lp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ef(t,this.TimeBufferType),this.values=Ef(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ef(e.times,Array),values:Ef(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ep(e.settings)&&(n.settings={inTangents:Ef(e.settings.inTangents,Array),outTangents:Ef(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ap(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case N:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return N;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ep(this.settings)&&(up(this.settings.inTangents,e),up(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ep(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&St(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ep(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function up(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function dp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}lp.prototype.ValueTypeName=``,lp.prototype.TimeBufferType=Float32Array,lp.prototype.ValueBufferType=Float32Array,lp.prototype.DefaultInterpolation=N;var fp=class extends lp{constructor(e,t,n){super(e,t,n)}};fp.prototype.ValueTypeName=`bool`,fp.prototype.ValueBufferType=Array,fp.prototype.DefaultInterpolation=lt,fp.prototype.InterpolantFactoryMethodLinear=void 0,fp.prototype.InterpolantFactoryMethodSmooth=void 0;var pp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}};pp.prototype.ValueTypeName=`color`;var mp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}};mp.prototype.ValueTypeName=`number`;var hp=class extends tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},gp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hp(this.times,this.values,this.getValueSize(),e)}};gp.prototype.ValueTypeName=`quaternion`,gp.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends lp{constructor(e,t,n){super(e,t,n)}};_p.prototype.ValueTypeName=`string`,_p.prototype.ValueBufferType=Array,_p.prototype.DefaultInterpolation=lt,_p.prototype.InterpolantFactoryMethodLinear=void 0,_p.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}};vp.prototype.ValueTypeName=`vector`;var yp=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bp=class extends yp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xp=new mr,Sp=new z,Cp=new z,wp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new mr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),Cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tp=new z,Ep=new yn,em=new z,tm=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mr,this.projectionMatrix=new mr,this.projectionMatrixInverse=new mr,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tp,Ep,em),em.x===1&&em.y===1&&em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tp,Ep,em.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tp,Ep,em),em.x===1&&em.y===1&&em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tp,Ep,em.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},nm=new z,rm=new R,im=new R,am=class extends tm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nm.x,nm.y).multiplyScalar(-e/nm.z),nm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nm.x,nm.y).multiplyScalar(-e/nm.z)}getViewSize(e,t){return this.getViewBounds(e,rm,im),t.subVectors(im,rm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},om=class extends wp{constructor(){super(new am(90,1,.5,500)),this.isPointLightShadow=!0}},sm=class extends yp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new om}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cm=class extends tm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lm=class extends wp{constructor(){super(new cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},um=class extends yp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dm=-90,fm=1,pm=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new am(dm,fm,e,t);r.layers=this.layers,this.add(r);let i=new am(dm,fm,e,t);i.layers=this.layers,this.add(i);let a=new am(dm,fm,e,t);a.layers=this.layers,this.add(a);let o=new am(dm,fm,e,t);o.layers=this.layers,this.add(o);let s=new am(dm,fm,e,t);s.layers=this.layers,this.add(s);let c=new am(dm,fm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mm=class extends am{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hm=RegExp(`[\\[\\]\\.:\\/]`,`g`),gm=`[^\\[\\]\\.:\\/]`,_m=`((?:WC+[\\/:])*)`.replace(`WC`,gm),vm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gm),ym=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gm),bm=RegExp(`^`+_m+`([^\\[\\]:\\/]+)?`+vm+ym+`$`),xm=[`material`,`materials`,`bones`,`map`],Sm=[`__proto__`,`constructor`,`prototype`],Cm=class{constructor(e,t,n){let r=n||wm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hm,``)}static parseTrackName(e){let t=bm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sm.includes(r)||Sm.includes(n.objectIndex)||Sm.includes(i)||Sm.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wm.Composite=Cm,wm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wm.prototype.GetterByBindingType=[wm.prototype._getValue_direct,wm.prototype._getValue_array,wm.prototype._getValue_arrayElement,wm.prototype._getValue_toArray],wm.prototype.SetterByBindingTypeAndVersioning=[[wm.prototype._setValue_direct,wm.prototype._setValue_direct_setNeedsUpdate,wm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_array,wm.prototype._setValue_array_setNeedsUpdate,wm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_arrayElement,wm.prototype._setValue_arrayElement_setNeedsUpdate,wm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_fromArray,wm.prototype._setValue_fromArray_setNeedsUpdate,wm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tm=new mr,Em=class{constructor(e,t,n=0,r=1/0){this.ray=new tc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tm),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)th(e[r],this,n,t);return n.sort(eh),n}};function eh(e,t){return e.distance-t.distance}function th(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)th(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function nh(e,t,n,r){let i=rh(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rh(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ih(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ah(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var oh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},sh=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ll(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new pl(5,5,5),i=new bf({name:`CubemapFromEquirect`,uniforms:ff(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new pm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ch=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pm(1,10,null),this._boxMesh=new H(new pl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lh(e,t,n){return new sh(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ht,depthBuffer:n})}function uh(e,t,n){return new bf({name:e,uniforms:t,vertexShader:oh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dh(e){return uh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fh(e){return uh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ph=256,mh=256,hh=512,gh=class{constructor(e){this._cubeMapGenerator=new ch(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mn(6/i),16),ph),o=Math.min(2*a,mh),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lh(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_h());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mn(n),mh),hh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _h(){return uh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},vh={basic:{uniforms:pf([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:oh.meshbasic_vert,fragmentShader:oh.meshbasic_frag},lambert:{uniforms:pf([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:oh.meshlambert_vert,fragmentShader:oh.meshlambert_frag},phong:{uniforms:pf([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oh.meshphong_vert,fragmentShader:oh.meshphong_frag},standard:{uniforms:pf([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oh.meshphysical_vert,fragmentShader:oh.meshphysical_frag},toon:{uniforms:pf([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:oh.meshtoon_vert,fragmentShader:oh.meshtoon_frag},matcap:{uniforms:pf([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:oh.meshmatcap_vert,fragmentShader:oh.meshmatcap_frag},points:{uniforms:pf([U.points,U.fog]),vertexShader:oh.points_vert,fragmentShader:oh.points_frag},dashed:{uniforms:pf([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oh.linedashed_vert,fragmentShader:oh.linedashed_frag},depth:{uniforms:pf([U.common,U.displacementmap]),vertexShader:oh.depth_vert,fragmentShader:oh.depth_frag},normal:{uniforms:pf([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:oh.meshnormal_vert,fragmentShader:oh.meshnormal_frag},sprite:{uniforms:pf([U.sprite,U.fog]),vertexShader:oh.sprite_vert,fragmentShader:oh.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oh.background_vert,fragmentShader:oh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:oh.backgroundCube_vert,fragmentShader:oh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oh.cube_vert,fragmentShader:oh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oh.equirect_vert,fragmentShader:oh.equirect_frag},distance:{uniforms:pf([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oh.distance_vert,fragmentShader:oh.distance_frag},shadow:{uniforms:pf([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:oh.shadow_vert,fragmentShader:oh.shadow_frag}};vh.physical={uniforms:pf([vh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:oh.meshphysical_vert,fragmentShader:oh.meshphysical_frag};var yh={r:0,b:0,g:0},bh=new mr,xh=new B;xh.set(-1,0,0,0,1,0,0,0,1);function Sh(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new gh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(yh,gf(e)),n.buffers.color.setClear(yh.r,yh.g,yh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new pl(1,1,1),new bf({name:`BackgroundCubeMaterial`,uniforms:ff(vh.backgroundCube.uniforms),vertexShader:vh.backgroundCube.vertexShader,fragmentShader:vh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xh),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new af(2,2),new bf({name:`BackgroundMaterial`,uniforms:ff(vh.background.uniforms),vertexShader:vh.background.vertexShader,fragmentShader:vh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Ch(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function wh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Eh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eg=256,tg=3,ng=20,rg=256,ig=16,ag=3,og=new z,sg=new V,cg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ch(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=og}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sg));let h=new pm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eg,mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lh(e,!1,!1),n=Math.log2(e)-tg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=ug());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ig);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ag)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lg(){return uh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ug(){return uh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ig}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dg(){return uh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new sh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new cg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function pg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?co:so)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function _g(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new fr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function vg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bg(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wo;u.setAttribute(`position`,new lo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lo([0,2,0,0,2,0],2));let d=new xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new cm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ul(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var xg=new cr,Sg=new ul(1,1),Cg=new dl(1),wg=new fr,Tg=new pr,Eg=new ll,e_=[],t_=[],n_=new Float32Array(16),r_=new Float32Array(9),i_=new Float32Array(4);function a_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e_[i];if(a===void 0&&(a=new Float32Array(i),e_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c_(e,t){let n=t_[t];n===void 0&&(n=new Int32Array(t),t_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o_(n,t))return;e.uniform2fv(this.addr,t),s_(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o_(n,t))return;e.uniform3fv(this.addr,t),s_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o_(n,t))return;e.uniform4fv(this.addr,t),s_(n,t)}}function p_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s_(n,t)}else{if(o_(n,r))return;i_.set(r),e.uniformMatrix2fv(this.addr,!1,i_),s_(n,r)}}function m_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s_(n,t)}else{if(o_(n,r))return;r_.set(r),e.uniformMatrix3fv(this.addr,!1,r_),s_(n,r)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s_(n,t)}else{if(o_(n,r))return;n_.set(r),e.uniformMatrix4fv(this.addr,!1,n_),s_(n,r)}}function g_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o_(n,t))return;e.uniform2iv(this.addr,t),s_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o_(n,t))return;e.uniform3iv(this.addr,t),s_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o_(n,t))return;e.uniform4iv(this.addr,t),s_(n,t)}}function b_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o_(n,t))return;e.uniform2uiv(this.addr,t),s_(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o_(n,t))return;e.uniform3uiv(this.addr,t),s_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o_(n,t))return;e.uniform4uiv(this.addr,t),s_(n,t)}}function w_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w_(Sg):xg,n.setTexture2D(t||a,i)}function E_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Tg,i)}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w_(Cg):Eg,n.setTextureCube(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wg,i)}function n1(e){switch(e){case 5126:return l_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return h_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return b_;case 36294:return x_;case 36295:return S_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}function r1(e,t){e.uniform1fv(this.addr,t)}function i1(e,t){let n=a_(t,this.size,2);e.uniform2fv(this.addr,n)}function a1(e,t){let n=a_(t,this.size,3);e.uniform3fv(this.addr,n)}function o1(e,t){let n=a_(t,this.size,4);e.uniform4fv(this.addr,n)}function s1(e,t){let n=a_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c1(e,t){let n=a_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l1(e,t){let n=a_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u1(e,t){e.uniform1iv(this.addr,t)}function d1(e,t){e.uniform2iv(this.addr,t)}function f1(e,t){e.uniform3iv(this.addr,t)}function p1(e,t){e.uniform4iv(this.addr,t)}function m1(e,t){e.uniform1uiv(this.addr,t)}function h1(e,t){e.uniform2uiv(this.addr,t)}function g1(e,t){e.uniform3uiv(this.addr,t)}function _1(e,t){e.uniform4uiv(this.addr,t)}function v1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i),o;o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w_(Sg):xg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i);o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Tg,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i),o;o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w_(Cg):Eg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i);o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wg,a[e])}function S1(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return x1}}var C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n1(t.type)}},w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S1(t.type)}},T1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E1=/(\w+)(\])?(\[|\.)?/g;function e0(e,t){e.seq.push(t),e.map[t.id]=t}function t0(e,t,n){let r=e.name,i=r.length;for(E1.lastIndex=0;;){let a=E1.exec(r),o=E1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e0(n,l===void 0?new C1(s,e,t):new w1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T1(s),e0(n,e)),n=e}}}var n0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i0=37297,a0=0;function o0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var s0=new B;function c0(e){Tn._getMatrix(s0,Tn.workingColorSpace,e);let t=`mat3( ${s0.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function l0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+o0(e.getShaderSource(t),r)}return i}var u0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d0=new z;function f0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function p0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function m0(e){return e!==``}function h0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function v0(e){return e.replace(_0,y0)}function y0(e,t){let n=oh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v0(n)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(e){return e.replace(b0,S0)}function S0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T0={302:`ENVMAP_MODE_REFRACTION`},E0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ev(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m0).join(`
`),p=f0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(g+=`
`)):(h=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m0).join(`
`),g=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:oh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u0[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,oh.colorspace_pars_fragment,function(e,t){let n=c0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(d0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d0.x.toFixed(4)}, ${d0.y.toFixed(4)}, ${d0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m0).join(`
`)),o=v0(o),o=h0(o,n),o=g0(o,n),s=v0(s),s=h0(s,n),s=g0(s,n),o=x0(o),s=x0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r0(i,i.VERTEX_SHADER,v),x=r0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l0(i,b,`vertex`),n=l0(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n0(i,m),w=p0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tv=0,nv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rv(e),t.set(e,n)),n}},rv=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function iv(e,t,n,r,i,a){let o=new Tr,s=new nv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,M=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,N=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,P=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(P=e.toneMapping);let pt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?pt.length-1:null,envMapSize:ae?pt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:N,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:N&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||N),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:P,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vh[t];n=_f.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ev(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function av(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ov(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ov),r.length>1&&r.sort(t||sv),i.length>1&&i.sort(t||sv)}}}function lv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cv,e.set(t,[i])):n>=r.length?(i=new cv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function uv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function dv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fv=0;function pv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mv(e){let t=new uv,n=dv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new mr,o=new mr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hv(e){let t=new mv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hv(e),t.set(n,[a])):r>=i.length?(a=new hv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],bv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],xv=new mr,Sv=new z,Cv=new z;function wv(e,t,n){let r=new Ec,a=new R,o=new R,c=new lr,l=new wf,u=new Tf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new bf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new wo;y.setAttribute(`position`,new oo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new H(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new dr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ul(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new sh(a.x),p.map.depthTexture=new dl(a.x,h)):(p.map=new dr(a.x,a.y),p.map.depthTexture=new ul(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sv.setFromMatrixPosition(d.matrixWorld),e.position.copy(Sv),Cv.copy(e.position),Cv.add(yv[t]),e.up.copy(bv[t]),e.lookAt(Cv),e.updateMatrixWorld(),n.makeTranslation(-Sv.x,-Sv.y,-Sv.z),xv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(xv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tv(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),ie=new lr().fromArray(re),ae=new lr().fromArray(M);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ev(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ct(`canvas`)}function O(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?gt:Tn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ue(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let de=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function me(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Ce(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let he={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ge={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,he[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,he[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,he[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ge[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ge[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,_e[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=be(r.start,n.width,4),c=be(t.start,n.width,4);r.start<=i+1&&s===c&&be(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Se(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ye(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),r=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=it(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=te(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);ve(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=j(n,c);if(n.isDepthTexture)f=ne(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&xe(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=nh(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=nh(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=at(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=at(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r){if(n.image.length!==6)return;let i=ye(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Tn.getPrimaries(Tn.workingColorSpace),s=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=it(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=j(n,h),C;if(ve(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=ne(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=at(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function we(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),rt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,nt(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?me(n.depthTexture,0):pe(n.depthTexture,0);let s=a.__webglTexture,c=nt(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)rt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)rt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ee(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(n.__webglFramebuffer[0],t,0):Ee(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Te(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(p.maxSamples,e.samples)}function rt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=de;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=me,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&we(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&et(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ae),re(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&rt(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ve(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)we(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ve(s,i),we(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ve(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)we(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else we(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=A(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function ey(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ry=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bf({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new af(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iy=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ry,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new R,ee=null,k=null,A=new am;A.viewport=new lr;let te=new am;te.viewport=new lr;let ne=[A,te],j=new mm,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new dr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ul(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new dr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new ih;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new am,o.layers.enable(n),o.viewport=new lr,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new fl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},ay=new mr,oy=new B;oy.set(-1,0,0,0,1,0,0,0,1);function sy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function cy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uy=null;function dy(){return uy===null&&(uy=new Sc(ly,16,16,k,_),uy.name=`DFG_LUT`,uy.minFilter=s,uy.magFilter=s,uy.wrapS=n,uy.wrapT=n,uy.generateMipmaps=!1,uy.needsUpdate=!0),uy}var fy=class{constructor(e={}){let{canvas:t=wt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([te,A,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,ne=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=mt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new lr,he=new lr,ge=null,_e=new V(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new lr(0,0,ye,be),Te=new lr(0,0,ye,be),Ee=!1,et=new Ec,tt=new tl,nt=!1,rt=!1,it=new mr,at=new z,ot=new lr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let N=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,P,pt,F,ht,gt,_t,vt,yt,xt,St,Ct,Tt,en,tn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),N===null){let t=`webgl2`;if((N=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){dt=new pg(N),dt.init(),cn=new ey(N,dt),ft=new Th(N,dt,e,cn),P=new Tv(N,dt),ft.reversedDepthBuffer&&m&&P.buffers.depth.setReversed(!0),oe=N.createFramebuffer(),se=N.createFramebuffer(),ce=N.createFramebuffer(),pt=new gg(N),F=new av,ht=new Ev(N,dt,P,F,ft,cn,pt),gt=new fg(M),_t=new ah(N),ln=new Ch(N,_t),vt=new mg(N,_t,pt,ln),yt=new vg(N,vt,_t,ln,pt),an=new _g(N,ft,ht),en=new Eh(F),xt=new iv(M,gt,dt,ft,ln,en),St=new sy(M,F),Ct=new lv,Tt=new gv(dt),rn=new Sh(M,gt,P,yt,x,s),tn=new wv(M,yt,ft),un=new cy(N,pt,ft,P),on=new wh(N,dt,pt),sn=new hg(N,dt,pt),pt.programs=xt.programs,M.capabilities=ft,M.extensions=dt,M.properties=F,M.renderLists=Ct,M.shadowMap=tn,M.state=P,M.info=pt}S!==1009&&(re=new bg(S,t.width,t.height,o,r,i));let fn=new iy(M,N);this.xr=fn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){fn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=C.has(t)}if(e){let e=de.texture.type,t=w.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),re!==null&&re.dispose(),rn.dispose(),Ct.dispose(),Tt.dispose(),ht.dispose(),F.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),ln.dispose(),un.dispose(),xt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,R),fn.removeEventListener(`sessionend`,yn),bn.stop()};function pn(e){e.preventDefault(),Et(`WebGLRenderer: Context Lost.`),ie=!0}function mn(){Et(`WebGLRenderer: Context Restored.`),ie=!1;let e=pt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;dn(),pt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function hn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=_t.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*lt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=Tt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),rt=this.localClippingEnabled,(nt=en.init(this.clippingPlanes,rt))===!0&&en.setGlobalState(this.clippingPlanes,t),ae!==null&&tn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),k=j.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function R(){bn.stop()}function yn(){bn.start()}let bn=new ih;bn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?bn.stop():bn.start()},fn.addEventListener(`sessionstart`,R),fn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=re!==null&&(de===null||n)&&re.begin(M,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,de),k=Tt.get(e,j.length),k.init(t),k.state.textureUnits=ht.getTextureUnits(),j.push(k),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,bt,t.reversedDepth),rt=this.localClippingEnabled,nt=en.init(this.clippingPlanes,rt),O=Ct.get(e,ne.length),O.init(),ne.push(O),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,M.sortObjects)}xn(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(Se,Ce),(ct=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&rn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&en.beginShadows();let i=k.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&en.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ct&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];B(O,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ct&&rn.render(e),B(O,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ln.resetDefaultState(),fe=-1,pe=null,j.pop(),j.length>0?(k=j[j.length-1],ht.setTextureUnits(k.state.textureUnits),nt===!0&&en.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,ne.pop(),O=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()};function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ot.z,s,t)}}else a.visible&&O.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function B(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),nt===!0&&en.setGlobalState(M.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(_e),(ve=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ct&&rn.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),nt===!0&&en.setGlobalState(M.clippingPlanes,r),Cn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,d),M.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=st);let r=F.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=xt.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?M.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=k.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;en.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(P.useProgram(S.program)&&(T=w=C=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,ht),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,ht),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,ht),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,ht)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,ht),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,ht),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,ht));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=dy()),w){if(E.setValue(N,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&St.refreshFogUniforms(O,a),St.refreshMaterialUniforms(O,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}n0.upload(N,nr(v),O,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n0.upload(N,nr(v),O,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function or(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nn(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,se),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,P.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}},py=`
float kHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float kNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(kHash(i + vec3(0, 0, 0)), kHash(i + vec3(1, 0, 0)), f.x),
                 mix(kHash(i + vec3(0, 1, 0)), kHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(kHash(i + vec3(0, 0, 1)), kHash(i + vec3(1, 0, 1)), f.x),
                 mix(kHash(i + vec3(0, 1, 1)), kHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float kFbm(vec3 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 4; i++) {
    s += a * kNoise(p);
    p = p * 2.03 + vec3(11.7, 3.1, 7.9);
    a *= 0.5;
  }
  return s;
}
// Distance to the nearest cell edge of a 3D voronoi-ish pattern: gives cracks.
float kCrack(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int x = -1; x <= 1; x++)
  for (int y = -1; y <= 1; y++)
  for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 o = vec3(kHash(i + g), kHash(i + g + 31.7), kHash(i + g + 67.3));
    vec3 r = g + o - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
  }
  return sqrt(d2) - sqrt(d1);
}
`;function my(){return{uTime:{value:0},uDissolve:{value:0},uDissolveColor:{value:new V(1,.6,.2)},uDissolveDir:{value:0},uDissolveSpan:{value:new R(0,2)},uHit:{value:0},uGlow:{value:1},uFade:{value:1},uWash:{value:new lr(0,0,0,0)}}}var hy=`
uniform float uTime;
uniform float uDissolve;
uniform vec3 uDissolveColor;
uniform float uDissolveDir;
uniform vec2 uDissolveSpan;
uniform float uHit;
uniform float uGlow;
uniform float uFade;
uniform vec4 uWash;
varying vec3 vObjPos;
varying vec3 vWPos;
${py}
// Returns the dissolve edge glow (0..1). Discards dissolved fragments.
float kDissolve() {
  if (uDissolve <= 0.0) return 0.0;
  float n = kFbm(vObjPos * 7.0);
  float sweep = clamp((vWPos.y - uDissolveSpan.x) / max(0.001, uDissolveSpan.y - uDissolveSpan.x), 0.0, 1.0);
  float dirField = (uDissolveDir > 0.0 ? 1.0 - sweep : sweep) * 0.72 + n * 0.28;
  float field = mix(n, dirField, abs(uDissolveDir));
  float thr = uDissolve * 1.04 - 0.02;
  if (field < thr) discard;
  return 1.0 - smoothstep(0.0, 0.09, field - thr);
}
`,gy=`
varying vec3 vObjPos;
varying vec3 vWPos;
`;function _y(e,t){for(let n of Object.keys(t))e.uniforms[n]=t[n]}var vy={none:0,ceramic:1,gold:2,bone:3,glass:4,stone:5,dark:6,paper:7,shell:8},yy=`
#if K_PATTERN == 1
  // Ceramic: faint panel seams and a whisper of tonal variation.
  {
    vec3 q = vObjPos * 2.6 + 0.37;
    vec3 g = abs(fract(q) - 0.5);
    float seam = smoothstep(0.485, 0.5, max(g.x, max(g.y, g.z)));
    float tone = kNoise(vObjPos * 3.0);
    diffuseColor.rgb *= 0.93 + 0.07 * tone;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.6, seam * 0.4);
    kRough = mix(kRough, 0.6, seam * 0.5);
    kEmit += uAccent * uAccentGlow * seam * (0.4 + 0.6 * sin(uTime * 1.7 + vObjPos.y * 6.0));
  }
#elif K_PATTERN == 2
  // Gold: brushed streaks that break up the reflection.
  {
    float streak = kNoise(vec3(vObjPos.x * 60.0, vObjPos.y * 6.0, vObjPos.z * 60.0));
    kRough = clamp(kRough + (streak - 0.5) * 0.22, 0.05, 1.0);
    diffuseColor.rgb *= 0.9 + 0.2 * kNoise(vObjPos * 9.0);
  }
#elif K_PATTERN == 3
  // Bone: porous, stained in the recesses, hairline cracks.
  {
    float pores = kFbm(vObjPos * 26.0);
    float stain = kFbm(vObjPos * 4.0 + 5.0);
    float crack = 1.0 - smoothstep(0.0, 0.035, kCrack(vObjPos * 5.5));
    diffuseColor.rgb *= 0.72 + 0.4 * pores;
    diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, smoothstep(0.45, 0.8, stain) * 0.45);
    diffuseColor.rgb *= 1.0 - crack * 0.65;
    kRough = clamp(kRough + pores * 0.25 + crack * 0.2, 0.0, 1.0);
  }
#elif K_PATTERN == 4
  // Black glass: glowing veins under a polished surface.
  {
    float vein = 1.0 - smoothstep(0.0, 0.05, kCrack(vObjPos * 3.8 + 2.0));
    float deep = kFbm(vObjPos * 6.0 + vec3(0.0, uTime * 0.05, 0.0));
    diffuseColor.rgb *= 0.7 + 0.5 * deep;
    kEmit += uAccent * uAccentGlow * vein * (0.55 + 0.45 * sin(uTime * 1.3 + vObjPos.y * 9.0 + deep * 6.0));
    kRough = mix(kRough, 0.45, vein * 0.5);
  }
#elif K_PATTERN == 5
  // Stone: blocky, weathered, moss-dark in the low places.
  {
    float grain = kFbm(vObjPos * 18.0);
    float big = kFbm(vObjPos * 2.5 + 9.0);
    float crack = 1.0 - smoothstep(0.0, 0.03, kCrack(vObjPos * 3.2));
    diffuseColor.rgb *= 0.65 + 0.5 * grain;
    diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, smoothstep(0.5, 0.85, big) * 0.35);
    diffuseColor.rgb *= 1.0 - crack * 0.7;
    kEmit += uAccent * uAccentGlow * crack * 0.6;
    kRough = clamp(kRough + grain * 0.2, 0.0, 1.0);
  }
#elif K_PATTERN == 6
  // Dark mechanical: fine ribbing.
  {
    float rib = smoothstep(0.35, 0.5, abs(fract(vObjPos.y * 22.0) - 0.5));
    diffuseColor.rgb *= 0.75 + 0.25 * rib;
    kRough = clamp(kRough + rib * 0.2, 0.0, 1.0);
  }
#elif K_PATTERN == 7
  // Paper: long fibres, a soft mottled tooth, a little foxing.
  {
    float fibre = kNoise(vec3(vObjPos.x * 90.0, vObjPos.y * 14.0, vObjPos.z * 90.0)) * 0.5 + kNoise(vObjPos * 40.0) * 0.5;
    float blotch = kFbm(vObjPos * 5.0);
    diffuseColor.rgb *= 0.84 + 0.18 * fibre;
    diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, smoothstep(0.55, 0.85, blotch) * 0.2);
    kRough = 0.96;
  }
#elif K_PATTERN == 8
  // Shell: wet growth bands and speckles that carry their own light.
  {
    float speck = smoothstep(0.62, 0.8, kNoise(vObjPos * 34.0));
    float band = 0.5 + 0.5 * sin(vObjPos.y * 38.0 + kNoise(vObjPos * 6.0) * 5.0);
    diffuseColor.rgb *= 0.72 + 0.34 * band;
    diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, speck * 0.5);
    kEmit += uAccent * uAccentGlow * speck * (0.45 + 0.55 * sin(uTime * 2.0 + vObjPos.y * 12.0 + vObjPos.x * 9.0));
    kRough = clamp(kRough - 0.12 * band, 0.05, 1.0);
  }
#endif
`;function by(e,t){let n=new Cf({color:t.color,metalness:t.metalness??0,roughness:t.roughness??.5,clearcoat:t.clearcoat??0,clearcoatRoughness:t.clearcoatRoughness??.2,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,side:t.side??0,flatShading:t.flatShading??!1,envMapIntensity:t.envMapIntensity??1}),r=vy[t.pattern??`none`];return xy(n,e,{uRimColor:{value:new V(t.rim??0)},uRimStrength:{value:t.rim===void 0?0:t.rimStrength??1},uRimPower:{value:t.rimPower??3},uAccent:{value:new V(t.accent??0)},uAccentGlow:{value:t.accentGlow??0}},r),n}function xy(e,t,n,r){e.userData.extra=n,e.onBeforeCompile=e=>{_y(e,t),Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${gy}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObjPos = position;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
#define K_PATTERN ${r}
uniform vec3 uRimColor;
uniform float uRimStrength;
uniform float uRimPower;
uniform vec3 uAccent;
uniform float uAccentGlow;
${hy}
float kRough = 0.0;
vec3 kEmit = vec3(0.0);
float kEdge = 0.0;`).replace(`#include <color_fragment>`,`#include <color_fragment>
kEdge = kDissolve();
diffuseColor.rgb = mix(diffuseColor.rgb, uWash.rgb, uWash.a);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
kRough = roughnessFactor;
${yy}
roughnessFactor = kRough;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= uGlow;
{
  float fres = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), uRimPower);
  totalEmissiveRadiance += uRimColor * uRimStrength * fres;
  totalEmissiveRadiance += kEmit * uGlow;
  totalEmissiveRadiance += uDissolveColor * kEdge * 7.0;
  totalEmissiveRadiance += vec3(1.0, 0.95, 0.9) * uHit * (0.6 + 2.4 * fres);
}`)},e.customProgramCacheKey=()=>`hero-${r}`}function Sy(e,t){let n=new Sf({color:t.color,roughness:t.roughness??.92,metalness:0,side:2}),r={uHemColor:{value:new V(t.hemColor??t.color)},uRimColor:{value:new V(t.rim??0)},uRimStrength:{value:t.rim===void 0?0:t.rimStrength??.6},uSway:{value:t.sway??.06},uRagged:{value:t.ragged??.35},uSpeed:{value:t.speed??1},uGust:{value:new z(0,0,0)}};return n.userData.extra=r,n.onBeforeCompile=t=>{_y(t,e),Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${gy}
varying vec2 vClothUv;
uniform float uTime;
uniform float uSway;
uniform float uSpeed;
uniform vec3 uGust;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObjPos = position;
vClothUv = uv;
{
  float w = uv.y * uv.y;
  float ph = position.x * 5.0 + position.z * 4.0 + position.y * 3.0;
  float tt = uTime * uSpeed;
  vec3 wave = vec3(sin(tt * 1.7 + ph), 0.0, cos(tt * 1.3 + ph * 1.3));
  wave += 0.5 * vec3(sin(tt * 3.1 + ph * 2.1), sin(tt * 2.3 + ph), cos(tt * 2.9 + ph * 1.7));
  transformed += wave * uSway * w;
  transformed += vec3(uGust.x, 0.0, uGust.z) * w * (0.6 + 0.4 * sin(tt * 6.0 + ph * 2.0));
  transformed.y += uGust.y * w;
}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vClothUv;
uniform vec3 uHemColor;
uniform vec3 uRimColor;
uniform float uRimStrength;
uniform float uRagged;
${hy}
float kEdge = 0.0;`).replace(`#include <color_fragment>`,`#include <color_fragment>
kEdge = kDissolve();
{
  // Tattered hem: long vertical rips plus moth-eaten holes.
  float rip = kNoise(vec3(vClothUv.x * 38.0, 1.7, 4.2)) * 0.65 + kNoise(vec3(vClothUv.x * 9.0, 3.3, 9.1)) * 0.35;
  float hem = 1.0 - uRagged * rip;
  if (vClothUv.y > hem) discard;
  float holes = kNoise(vec3(vClothUv * vec2(30.0, 14.0), 2.0));
  if (holes > 1.0 - 0.55 * smoothstep(0.35, 1.0, vClothUv.y) * uRagged * 1.6) discard;
  float weave = 0.86 + 0.14 * kNoise(vec3(vClothUv * vec2(160.0, 90.0), 0.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, uHemColor, smoothstep(0.25, 1.0, vClothUv.y)) * weave;
  diffuseColor.rgb = mix(diffuseColor.rgb, uWash.rgb, uWash.a);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  float fres = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.5);
  totalEmissiveRadiance += uRimColor * uRimStrength * fres * uGlow;
  totalEmissiveRadiance += uDissolveColor * kEdge * 7.0;
  totalEmissiveRadiance += vec3(1.0, 0.95, 0.9) * uHit * (0.5 + 2.0 * fres);
}`)},n.customProgramCacheKey=()=>`cloth`,n}var Cy=`
uniform float uTime;
uniform float uSpeed;
uniform float uScale;
uniform float uSway;
uniform vec3 uPush;
varying vec3 vObjPos;
varying vec3 vWPos;
varying vec3 vN;
varying vec3 vV;
varying vec2 vUv;
${py}
void main() {
  vUv = uv;
  vObjPos = position;
  vec3 p = position;
  #if K_KIND == 7
    // Tendril: uv.x runs root to tip, uv.y carries a per-strand phase. The tip waves, the root holds.
    float tw = uv.x * uv.x;
    float tph = uv.y * 6.2831 + uv.x * 5.0;
    float ttt = uTime * uSpeed;
    p += vec3(sin(ttt * 1.6 + tph), 0.35 * sin(ttt * 2.2 + tph * 1.3), cos(ttt * 1.3 + tph * 0.8)) * uSway * tw;
    p += uPush * tw;
  #endif
  #if K_KIND == 2
    // Flame: the further up the mesh (uv.y), the more it licks sideways.
    float h = uv.y;
    float tt = uTime * uSpeed;
    p.x += (kNoise(vec3(position.xz * 3.0 * uScale, position.y * 2.0 - tt * 2.2)) - 0.5) * 0.9 * h * h;
    p.z += (kNoise(vec3(position.zx * 3.0 * uScale + 7.0, position.y * 2.0 - tt * 2.0)) - 0.5) * 0.9 * h * h;
  #endif
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWPos = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,wy=`
uniform float uTime;
uniform float uSpeed;
uniform float uScale;
uniform vec3 uColor;
uniform vec3 uColor2;
uniform float uIntensity;
uniform float uOpacity;
uniform float uDissolve;
uniform float uGlow;
uniform float uFade;
uniform float uHit;
varying vec3 vObjPos;
varying vec3 vWPos;
varying vec3 vN;
varying vec3 vV;
varying vec2 vUv;
${py}
void main() {
  float tt = uTime * uSpeed;
  float fres = 1.0 - abs(dot(normalize(vN), normalize(vV)));
  vec3 col = uColor;
  float alpha = 1.0;
  #if K_KIND == 0
    // Plasma: a boiling star surface.
    vec3 q = vObjPos * uScale;
    float n = kFbm(q + vec3(0.0, tt * 0.35, tt * 0.2));
    float m = kFbm(q * 2.3 - vec3(tt * 0.5, 0.0, n * 2.0));
    float cells = smoothstep(0.25, 0.75, n * 0.6 + m * 0.6);
    col = mix(uColor2, uColor, cells);
    col *= 0.55 + 1.6 * cells * cells;
    col += uColor * pow(fres, 2.0) * 1.2;
  #elif K_KIND == 1
    // Hard light: glassy blade of light, bright at the rim, scanlines running through it.
    float scan = 0.75 + 0.25 * sin(vObjPos.y * 90.0 * uScale - tt * 7.0);
    float flick = 0.9 + 0.1 * sin(tt * 23.0 + vObjPos.x * 13.0);
    float body = 0.22 + 0.78 * pow(fres, 1.4);
    col = mix(uColor, uColor2, pow(fres, 2.5)) * scan * flick * (0.6 + body);
    alpha = clamp(body * 1.1, 0.0, 1.0);
  #elif K_KIND == 2
    // Flame: alpha eaten away toward the tip.
    float h = vUv.y;
    float n = kFbm(vec3(vObjPos.xz * 4.0 * uScale, vObjPos.y * 3.0 * uScale - tt * 2.6));
    float shape = smoothstep(h * 0.95, h * 0.95 + 0.3, n + (1.0 - h) * 0.75);
    col = mix(uColor2, uColor, smoothstep(0.0, 0.7, h + n * 0.3));
    col *= 1.0 + 1.5 * (1.0 - h);
    alpha = shape * (1.0 - smoothstep(0.75, 1.0, h));
  #elif K_KIND == 3
    // Ghost: mostly rim, with slow smoke moving through the body.
    float n = kFbm(vObjPos * 3.5 * uScale + vec3(0.0, -tt * 0.4, tt * 0.15));
    col = mix(uColor2, uColor, pow(fres, 1.5)) * (0.5 + n);
    alpha = clamp(0.12 + 0.95 * pow(fres, 1.7) + 0.35 * (n - 0.4), 0.0, 1.0);
  #elif K_KIND == 4
    // Core: flat hot glow with a slow pulse.
    float pulse = 0.85 + 0.15 * sin(tt * 3.0 + vObjPos.y * 4.0);
    col = mix(uColor, uColor2, pow(fres, 2.0)) * pulse;
  #elif K_KIND == 5
    // Beam: uv.x across, uv.y along. Hot centre, streaming noise.
    float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
    float flow = kNoise(vec3(vUv.x * 4.0, vUv.y * 14.0 * uScale - tt * 9.0, tt));
    float core = pow(across, 3.0);
    col = mix(uColor, uColor2, core) * (0.5 + core * 2.2 + flow * 0.6);
    alpha = clamp(pow(across, 1.2) * (0.55 + 0.6 * flow), 0.0, 1.0);
  #elif K_KIND == 6
    // Feather of light: uv.x along the quill, uv.y across. Bright spine and rim, barbs streaming outward.
    float fa = abs(vUv.y * 2.0 - 1.0);
    float fl = vUv.x;
    float spine = pow(1.0 - fa, 7.0);
    float rim = smoothstep(0.7, 1.0, fa);
    float barbs = 0.55 + 0.45 * sin((fl * 52.0 + fa * 7.0) * uScale - tt * 5.0);
    float sheen = kNoise(vec3(fl * 6.0 - tt * 1.2, fa * 2.0, tt * 0.4));
    float fb = 0.05 + 0.12 * barbs * (1.0 - fa) + 0.14 * sheen;
    col = mix(uColor, uColor2, clamp(spine * 0.8 + rim * 0.35, 0.0, 1.0)) * (0.7 + spine * 1.6 + rim * 0.7 + sheen * 0.4);
    alpha = clamp(fb + spine * 0.85 + rim * 0.55, 0.0, 1.0) * smoothstep(0.0, 0.12, fl);
  #elif K_KIND == 7
    // Tendril: dim translucent flesh with beads of light running out along it.
    float tp = pow(0.5 + 0.5 * sin(vUv.x * 26.0 * uScale - tt * 4.0 + vUv.y * 6.2831), 6.0);
    col = mix(uColor2, uColor, tp) * (0.35 + 1.7 * tp + 0.8 * pow(fres, 2.0));
    alpha = clamp(0.3 + 0.5 * pow(fres, 1.5) + tp * 0.7, 0.0, 1.0);
  #elif K_KIND == 8
    // Jelly: a glassy bell, bright at the rim, with radial veins and slow rings of light.
    float jang = atan(vObjPos.x, vObjPos.z);
    float jveins = pow(0.5 + 0.5 * sin(jang * 12.0 * uScale), 10.0);
    float jring = pow(0.5 + 0.5 * sin(vObjPos.y * 40.0 - tt * 2.5), 6.0);
    float jrim = pow(fres, 1.6);
    col = mix(uColor2, uColor, clamp(jrim + jveins * 0.6, 0.0, 1.0)) * (0.35 + jrim * 1.3 + jveins * 0.9 + jring * 0.4);
    alpha = clamp(0.16 + 0.75 * jrim + 0.35 * jveins + 0.15 * jring, 0.0, 1.0);
  #endif
  col *= uIntensity * uGlow;
  col += vec3(1.0) * uHit * 1.5;
  alpha *= uOpacity * uFade * (1.0 - smoothstep(0.55, 1.0, uDissolve));
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col * alpha, alpha);
}
`,Ty={plasma:0,hardlight:1,flame:2,ghost:3,core:4,beam:5,feather:6,tendril:7,jelly:8};function Ey(e,t){let n=(t.kind===`plasma`||t.kind===`core`)&&t.additive!==!0;return new bf({defines:{K_KIND:Ty[t.kind]},uniforms:{uTime:e.uTime,uDissolve:e.uDissolve,uGlow:e.uGlow,uFade:e.uFade,uHit:e.uHit,uColor:{value:new V(t.color)},uColor2:{value:new V(t.color2??t.color)},uIntensity:{value:t.intensity??2},uScale:{value:t.scale??1},uSpeed:{value:t.speed??1},uOpacity:{value:t.opacity??1},uSway:{value:t.sway??0},uPush:{value:new z}},vertexShader:Cy,fragmentShader:wy,transparent:!n,depthWrite:t.depthWrite??n,side:t.side??(n?0:2),blending:n?1:5,blendEquation:100,blendSrc:201,blendDst:t.additive===!1?205:201})}my();function e2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new wo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=t2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=t2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function t2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new oo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function n2(e,t=32,n=!1){let r=e.map(([e,t])=>new R(Math.max(e,1e-4),t));n&&(r=new uu(r).getPoints(r.length*5));let i=new nf(r,t);return i.computeVertexNormals(),i}function r2(e,t,n=Math.PI/4){let r=new nf(e.map(([e,t])=>new R(Math.max(e,1e-4),t)),t).toNonIndexed();return r.rotateY(n),r.computeVertexNormals(),r}function W(e,t,n=.02,r=[]){let i=new mu(e.map(([e,t])=>new R(e,t)));for(let e of r)i.holes.push(new pu(e.map(([e,t])=>new R(e,t))));let a=Math.min(n,t*.45),o=new Td(i,{depth:Math.max(1e-4,t-a*2),bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:2,curveSegments:10});return o.translate(0,0,-(t-a*2)/2),o}function G(e,t,n=24,r=8,i=!1){let a=new eu(e.map(e=>new z(...e)),i,`catmullrom`,.5),o=new df(a,n,1,r,i),s=o.attributes.position,c=typeof t==`number`?()=>t:t,l=new z,u=new z;for(let e=0;e<=n;e++){let t=e/n;a.getPointAt(Math.min(t,1),l);let i=c(t);for(let t=0;t<=r;t++){let n=e*(r+1)+t;u.fromBufferAttribute(s,n).sub(l).multiplyScalar(i).add(l),s.setXYZ(n,u.x,u.y,u.z)}}return o.computeVertexNormals(),o}function K(e,t,n,r=.15){let i=t/2,a=n/2,o=e*r,s=e,c=[0,0,0,i,o,0,0,o,a,-i,o,0,0,o,-a,0,s,0],l=[0,2,1,0,3,2,0,4,3,0,1,4,5,1,2,5,2,3,5,3,4,5,4,1],u=new wo;u.setAttribute(`position`,new lo(c,3)),u.setIndex(l);let d=u.toNonIndexed();return d.computeVertexNormals(),i2(d),d}function i2(e){if(e.attributes.uv)return e;e.computeBoundingBox();let t=e.boundingBox,n=new z;t.getSize(n);let r=e.attributes.position,i=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)i[e*2]=n.x>0?(r.getX(e)-t.min.x)/n.x:0,i[e*2+1]=n.y>0?(r.getY(e)-t.min.y)/n.y:0;return e.setAttribute(`uv`,new oo(i,2)),e}function a2(e,t,n,r={}){let i=r.arc??Math.PI*2,a=r.start??0,o=r.segments??40,s=r.rows??10,c=r.flare??1.6,l=r.yTop??n,u=[],d=[],f=[];for(let r=0;r<=s;r++){let f=r/s,p=e+(t-e)*f**(1/c);for(let e=0;e<=o;e++){let t=e/o,r=a+t*i,s=1+.07*f*Math.sin(r*9);u.push(Math.sin(r)*p*s,l-f*n,Math.cos(r)*p*s),d.push(t,f)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=e*(o+1)+t,r=n+o+1;f.push(n,r,n+1,r,r+1,n+1)}let p=new wo;return p.setAttribute(`position`,new lo(u,3)),p.setAttribute(`uv`,new lo(d,2)),p.setIndex(f),p.computeVertexNormals(),p}function o2(e,t,n=.6,r=12,i=6){let a=new af(e,t,i,r),o=a.attributes.position,s=a.attributes.uv;for(let e=0;e<o.count;e++){let r=1-s.getY(e);s.setY(e,r),o.setX(e,o.getX(e)*(1-(1-n)*r)),o.setY(e,o.getY(e)-t/2)}return a.computeVertexNormals(),a}function s2(e,t,n=0){let r=new af(1,1,10,2),i=r.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r)+.5,o=i.getY(r)*2,s=t*.5*Math.max(0,4*a*(1-a))**.55*(1.15-.45*a)+.004;i.setXYZ(r,a*e,o*s+n*a*a*e,0)}return r.computeVertexNormals(),r}function c2(e,t,n,r){let i=new mr,a=new yn;n&&a.setFromEuler(new wr(n[0],n[1],n[2]));let o=typeof r==`number`?new z(r,r,r):r?new z(...r):new z(1,1,1);i.compose(t?new z(...t):new z,a,o);let s=e.clone();return s.applyMatrix4(i),o.x*o.y*o.z<0&&l2(s),s}function l2(e){let t=e.index;if(t)for(let e=0;e<t.count;e+=3){let n=t.getX(e);t.setX(e,t.getX(e+2)),t.setX(e+2,n)}else{let t=Object.keys(e.attributes);for(let n of t){let t=e.attributes[n],r=t.itemSize;for(let e=0;e<t.count;e+=3)for(let n=0;n<r;n++){let i=t.array[e*r+n];t.array[e*r+n]=t.array[(e+2)*r+n],t.array[(e+2)*r+n]=i}}}e.computeVertexNormals()}function u2(e){let t=e.index?e.toNonIndexed():e;i2(t),t.attributes.normal||t.computeVertexNormals();for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&t.deleteAttribute(e);return t.morphAttributes={},t}function d2(e){let t=e.map(u2),n=e2(t,!1);if(!n)throw Error(`merge failed`);for(let e of t)e.dispose();return n}function f2(e,t,n,r={}){let i=[],a=r.arc??Math.PI*2,o=r.start??0;for(let s=0;s<t;s++){let c=o+s/t*a,l=new mr().makeRotationY(c).multiply(new mr().makeTranslation(0,r.y??0,n)).multiply(new mr().makeRotationX(r.tilt??0)).multiply(new mr().makeRotationY(r.spin??0)),u=e.clone();u.applyMatrix4(l),i.push(u)}return i}var q=(e,t=24,n=16)=>new lf(e,t,n),p2=(e,t,n,r=24,i=!1)=>new hl(e,t,n,r,1,i),m2=(e,t,n=16)=>new gl(e,t,n),J=(e,t,n=48,r=10,i=Math.PI*2)=>new uf(e,t,r,n,i),h2=(e,t=0)=>new rf(e,t),g2=(e,t=0)=>new tf(e,t);function _2(e,t,n,r=.03){let i=e/2,a=t/2;return W([[-i,-a],[i,-a],[i,a],[-i,a]].map(([e,t])=>[e*(1-r/Math.max(i,.001)),t*(1-r/Math.max(a,.001))]),n,r)}var v2={tech:0,stone:1,crystal:2,plain:3,paper:4,abyss:5},y2=`
uniform vec3 uBL[2];
uniform vec3 uBD[2];
uniform vec3 uBI[2];
uniform vec4 uBP[2];
uniform float uBStyle[2];
uniform float uBGlow[2];
uniform float uBTime;
varying vec2 vBoardP;
${py}
void kSide(int i, vec2 p, out vec3 alb, out float rough, out float metal, out vec3 emit) {
  vec2 cell = floor(p + 4.0);
  vec2 q = fract(p + 4.0) - 0.5;
  float light = 1.0 - mod(cell.x + cell.y, 2.0);
  float e = max(abs(q.x), abs(q.y));
  float h = kHash(vec3(cell, 3.0));
  alb = mix(uBD[i], uBL[i], light);
  rough = mix(uBP[i].y, uBP[i].x, light);
  metal = mix(uBP[i].w, uBP[i].z, light);
  emit = vec3(0.0);
  float style = uBStyle[i];
  if (style < 0.5) {
    // Tech: machined tiles, a hairline inlay frame, circuit traces that carry pulses.
    float groove = smoothstep(0.462, 0.478, e);
    float bevel = smoothstep(0.41, 0.462, e);
    alb *= 1.0 - 0.8 * groove;
    alb *= 1.0 + 0.08 * bevel;
    float frame = 1.0 - smoothstep(0.0, 0.007, abs(e - 0.37));
    vec2 gq = q * 4.0 + h;
    vec2 g = abs(fract(gq) - 0.5);
    float keep = step(0.5, kHash(vec3(floor(gq) * 1.7, h * 9.0)));
    float trace = (1.0 - smoothstep(0.0, 0.035, min(g.x, g.y))) * step(e, 0.35) * keep;
    float pulse = 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uBTime * 1.3 + h * 40.0 + (q.x + q.y) * 7.0), 4.0);
    emit = uBI[i] * uBGlow[i] * (frame * 0.5 + trace * (1.0 - 0.75 * light) * pulse);
    alb *= 0.93 + 0.07 * kNoise(vec3(p * 16.0, 1.0));
    alb *= 1.0 - 0.25 * trace * light;
  } else if (style < 1.5) {
    // Stone: weathered slabs with chipped edges and veins that glow in the cracks.
    float n = kFbm(vec3(p * 5.0, h * 10.0));
    float crack = 1.0 - smoothstep(0.0, 0.03, kCrack(vec3(p * 2.6, 0.5)));
    float chip = smoothstep(0.44 + 0.06 * (kNoise(vec3(p * 9.0, 2.0)) - 0.5), 0.5, e);
    alb *= 0.68 + 0.55 * n;
    alb *= 1.0 - 0.85 * chip;
    alb *= 1.0 - 0.55 * crack;
    float pulse = 0.5 + 0.5 * sin(uBTime * 0.8 + h * 30.0 + n * 5.0);
    emit = uBI[i] * uBGlow[i] * crack * (0.2 + 0.8 * pulse) * (1.0 - 0.65 * light);
    rough = clamp(rough + n * 0.25 - crack * 0.1, 0.05, 1.0);
  } else if (style < 2.5) {
    // Crystal: faceted, light caught along the facet edges.
    float facet = kCrack(vec3(p * 1.8, h));
    alb *= 0.75 + 0.5 * facet;
    emit = uBI[i] * uBGlow[i] * (1.0 - smoothstep(0.0, 0.02, facet)) * 0.6;
    alb *= 1.0 - 0.7 * smoothstep(0.46, 0.48, e);
  } else if (style < 3.5) {
    alb *= 1.0 - 0.7 * smoothstep(0.46, 0.48, e);
  } else if (style < 4.5) {
    // Paper: washi squares, the dark ones washed with ink, brushed lines between, the odd red seal.
    float fibre = kNoise(vec3(p.x * 70.0, p.y * 9.0, 1.0)) * 0.6 + kNoise(vec3(p * 30.0, 2.0)) * 0.4;
    float wob = (kNoise(vec3(p * 6.0, 4.0)) - 0.5) * 0.035;
    float brush = smoothstep(0.455 + wob, 0.485 + wob, e);
    float wash = kFbm(vec3(p * 3.0, h * 7.0));
    alb *= 0.86 + 0.16 * fibre;
    alb = mix(alb, alb * (0.7 + 0.6 * wash), 1.0 - light);
    alb = mix(alb, uBD[i] * 0.3, brush);
    vec2 sq2 = abs(q - vec2(0.27, -0.27));
    float seal = step(0.84, h) * step(max(sq2.x, sq2.y), 0.085) * (0.7 + 0.3 * kNoise(vec3(p * 60.0, 3.0)));
    alb = mix(alb, uBI[i], seal * 0.9);
    emit = uBI[i] * uBGlow[i] * seal * 0.25;
    rough = 0.95;
  } else {
    // Abyss: wet dark stone under moving caustics, with pinpricks of living light.
    float c1 = kCrack(vec3(p * 1.6 + vec2(uBTime * 0.05, 0.0), uBTime * 0.12));
    float caust = pow(1.0 - smoothstep(0.0, 0.22, c1), 2.0);
    float ripple = kFbm(vec3(p * 4.0, uBTime * 0.1));
    float speck = step(0.93, kNoise(vec3(p * 22.0, 1.0))) * (0.5 + 0.5 * sin(uBTime * 2.0 + h * 40.0 + p.x * 9.0));
    alb *= 0.8 + 0.3 * ripple;
    alb *= 1.0 - 0.75 * smoothstep(0.46, 0.485, e);
    emit = uBI[i] * uBGlow[i] * (caust * 0.16 * (0.5 + 0.5 * light) + speck * (1.0 - light) * 1.3);
    rough = clamp(rough - 0.15 * ripple, 0.05, 1.0);
  }
}
`,b2=`
uniform sampler2D tMarks;
uniform vec3 uMoveColor;
uniform vec3 uCheckColor;
uniform float uTime;
varying vec2 vP;
void main() {
  vec2 cell = floor(vP + 4.0);
  if (cell.x < 0.0 || cell.x > 7.0 || cell.y < 0.0 || cell.y > 7.0) discard;
  vec2 q = fract(vP + 4.0) - 0.5;
  vec4 m = texture2D(tMarks, (cell + 0.5) / 8.0);
  float e = max(abs(q.x), abs(q.y));
  float d = length(q);
  vec3 col = vec3(0.0);
  float a = 0.0;
  float pulse = 0.5 + 0.5 * sin(uTime * 4.0);
  // Quiet move: a breathing dot.
  if (m.r > 0.25 && m.r < 0.75) {
    float r = 0.105 + 0.02 * pulse;
    float dotA = 1.0 - smoothstep(r - 0.02, r, d);
    float halo = (1.0 - smoothstep(0.0, 0.3, d)) * 0.22;
    a += dotA * 0.95 + halo;
    col += uMoveColor * (dotA * 2.2 + halo);
  }
  // Capture: corner brackets closing in.
  if (m.r > 0.75) {
    float inset = 0.43 - 0.025 * pulse;
    float frame = (1.0 - smoothstep(0.0, 0.022, abs(e - inset))) * step(0.2, min(abs(q.x), abs(q.y)));
    float fill = (1.0 - smoothstep(0.1, 0.5, e)) * 0.16;
    a += frame + fill;
    col += uCheckColor * (frame * 2.6 + fill * 1.4);
  }
  // Selected square.
  if (m.g > 0.01) {
    float frame = 1.0 - smoothstep(0.0, 0.02, abs(e - 0.455));
    float fill = 0.1 + 0.06 * pulse;
    a += (frame + fill) * m.g;
    col += uMoveColor * (frame * 2.4 + fill) * m.g;
  }
  // Last move.
  if (m.b > 0.01) {
    float frame = (1.0 - smoothstep(0.0, 0.012, abs(e - 0.46))) * 0.6;
    a += (0.07 + frame) * m.b;
    col += vec3(0.9, 0.92, 1.0) * (0.09 + frame) * m.b;
  }
  // Check: an alarmed pulse under the king.
  if (m.a > 0.01) {
    float ring = 1.0 - smoothstep(0.0, 0.05, abs(d - (0.2 + 0.22 * fract(uTime * 1.2))));
    float fill = (1.0 - smoothstep(0.0, 0.55, d)) * (0.35 + 0.25 * pulse);
    a += (ring * (1.0 - fract(uTime * 1.2)) + fill) * m.a;
    col += uCheckColor * (ring * 2.0 + fill * 1.8) * m.a;
  }
  if (a < 0.003) discard;
  gl_FragColor = vec4(col, 1.0);
}
`,x2=`
uniform vec3 uZen[2];
uniform vec3 uHor[2];
uniform vec3 uGlowC[2];
uniform float uTime;
uniform float uDim;
uniform vec3 uFog;
varying vec3 vDir;
${py}
void main() {
  vec3 dir = normalize(vDir);
  float side = smoothstep(-0.45, 0.45, dir.z);
  vec3 zen = mix(uZen[1], uZen[0], side);
  vec3 hor = mix(uHor[1], uHor[0], side);
  vec3 glw = mix(uGlowC[1], uGlowC[0], side);
  float h = max(dir.y, 0.0);
  vec3 col = mix(hor, zen, pow(h, 0.42));
  col += glw * exp(-h * 11.0) * 0.32;
  // Slow nebula drift.
  float neb = kFbm(dir * 2.4 + vec3(0.0, uTime * 0.004, 0.0));
  col += glw * smoothstep(0.5, 0.85, neb) * 0.12 * smoothstep(0.02, 0.5, h);
  // Stars.
  vec3 sp = dir * 190.0;
  float star = step(0.9965, kHash(floor(sp)));
  float tw = 0.6 + 0.4 * sin(uTime * 2.0 + kHash(floor(sp) + 3.0) * 40.0);
  col += vec3(1.0, 0.96, 0.9) * star * tw * 1.5 * smoothstep(0.05, 0.4, h);
  // The sky meets the fogged ground in exactly the fog colour, so there is no hard horizon line.
  col = mix(uFog, col, smoothstep(0.0, 0.06, dir.y));
  gl_FragColor = vec4(col * (1.0 - uDim), 1.0);
}
`,S2=class{data=new Uint8Array(256);texture;constructor(){this.texture=new Sc(this.data,8,8,T),this.texture.magFilter=i,this.texture.minFilter=i,this.texture.needsUpdate=!0}idx(e){let t=e&7;return((7-(e>>3))*8+t)*4}clear(){this.data.fill(0),this.texture.needsUpdate=!0}set(e,t,n){this.data[this.idx(e)+t]=n,this.texture.needsUpdate=!0}clearChannel(e){for(let t=0;t<64;t++)this.data[t*4+e]=0;this.texture.needsUpdate=!0}},C2=class{group=new _i;marks=new S2;time={value:0};updaters=[];boardU;markU;skyU;hemi;key;rims=[];fill;counter;base={hemi:0,key:0,rim:[0,0],fill:0,counter:0};keyLight;pointLights=[];sky;themes;constructor(e){this.themes=e;let t=e=>new V(e),n={uBL:{value:e.map(e=>t(e.board.light))},uBD:{value:e.map(e=>t(e.board.dark))},uBI:{value:e.map(e=>t(e.board.inlay))},uBP:{value:e.map(e=>new lr(e.board.roughness[0],e.board.roughness[1],e.board.metalness[0],e.board.metalness[1]))},uBStyle:{value:e.map(e=>v2[e.board.style])},uBGlow:{value:e.map(e=>e.board.inlayGlow)},uBTime:this.time};this.boardU=n;let r=new Sf({color:0xffffff,roughness:.5,metalness:0});r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vBoardP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBoardP = (modelMatrix * vec4(position, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${y2}
float kBRough; float kBMetal; vec3 kBEmit;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  vec3 a0, a1, e0, e1; float r0, r1, m0, m1;
  kSide(0, vBoardP, a0, r0, m0, e0);
  kSide(1, vBoardP, a1, r1, m1, e1);
  float s = smoothstep(-0.05, 0.05, vBoardP.y);
  diffuseColor.rgb = mix(a1, a0, s);
  kBRough = mix(r1, r0, s);
  kBMetal = mix(m1, m0, s);
  kBEmit = mix(e1, e0, s);
  // The seam where the two realms meet.
  float seam = 1.0 - smoothstep(0.0, 0.028, abs(vBoardP.y));
  float run = 0.6 + 0.4 * sin(vBoardP.x * 9.0 - uBTime * 2.0);
  kBEmit += mix(uBI[1], uBI[0], 0.5 + 0.5 * sin(vBoardP.x * 2.0 + uBTime)) * seam * run * 1.4;
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = kBRough;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = kBMetal;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += kBEmit;`)};let i=new H(new af(8,8).rotateX(-Math.PI/2),r);i.receiveShadow=!0,i.name=`board`,this.group.add(i),this.markU={tMarks:{value:this.marks.texture},uMoveColor:{value:new V(1,.8,.4)},uCheckColor:{value:new V(1,.12,.1)},uTime:this.time};let a=new H(new af(8,8).rotateX(-Math.PI/2),new bf({uniforms:this.markU,vertexShader:`varying vec2 vP;
void main() { vP = (modelMatrix * vec4(position, 1.0)).xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:b2,transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-1}));a.position.y=.004,a.renderOrder=3,this.group.add(a);let o=new Sf({color:855571,roughness:.38,metalness:.75}),s=new H(_2(9.1,9.1,.7,.08).rotateX(Math.PI/2),o);s.position.y=-.352,s.receiveShadow=!0,s.castShadow=!0,this.group.add(s);let c=new H(_2(10.4,10.4,.5,.12).rotateX(Math.PI/2),o);c.position.y=-.9,c.receiveShadow=!0,this.group.add(c),e.forEach((e,n)=>{let r=new nc({color:t(e.board.inlay).multiplyScalar(2.2)}),i=n===0?1:-1,a=new H(new pl(8.5,.03,.03),r);a.position.set(0,-.02,i*4.27),this.group.add(a);for(let e of[-1,1]){let t=new H(new pl(.03,.03,4.25),r);t.position.set(e*4.27,-.02,i*2.14),this.group.add(t)}});let l=new af(260,260,40,40).rotateX(-Math.PI/2),u=l.attributes.position,d=new Float32Array(u.count*3),f=t(e[0].ground),p=t(e[1].ground),m=new V;for(let e=0;e<u.count;e++){let t=u.getZ(e);m.copy(p).lerp(f,vn.smoothstep(t,-8,8)),d.set([m.r,m.g,m.b],e*3)}l.setAttribute(`color`,new oo(d,3));let h=new H(l,new Sf({vertexColors:!0,roughness:.55,metalness:.35}));h.position.y=-1.15,h.receiveShadow=!0,this.group.add(h),this.skyU={uZen:{value:e.map(e=>t(e.sky.zenith))},uHor:{value:e.map(e=>t(e.sky.horizon))},uGlowC:{value:e.map(e=>t(e.sky.glow))},uTime:this.time,uDim:{value:0},uFog:{value:new V(0,0,0)}},this.sky=new H(new lf(200,48,24),new bf({uniforms:this.skyU,vertexShader:`varying vec3 vDir;
void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:x2,side:1,depthWrite:!1,fog:!1})),this.skyU.uFog.value.copy(t(e[0].sky.horizon)).lerp(t(e[1].sky.horizon),.5).multiplyScalar(.8),this.sky.renderOrder=-10,this.group.add(this.sky);let g=t(e[0].sky.horizon).lerp(t(e[1].sky.horizon),.5);this.hemi=new bp(t(e[0].sky.zenith).lerp(t(e[1].sky.zenith),.5).multiplyScalar(2.5).addScalar(.25),g,.55),this.group.add(this.hemi),this.key=new um(0xfff0e2,2),this.key.position.set(-5,16,3),this.key.castShadow=!0;let _=this.key.shadow.camera;_.left=-7.5,_.right=7.5,_.top=7.5,_.bottom=-7.5,_.near=2,_.far=40,this.key.shadow.bias=-3e-4,this.key.shadow.normalBias=.025,this.key.shadow.radius=3,this.group.add(this.key,this.key.target),this.keyLight=this.key,e.forEach((e,t)=>{let n=new um(e.rim.color,e.rim.intensity);n.position.set(t===0?4:-4,10,t===0?11:-11),this.group.add(n,n.target),this.rims.push(n)}),this.fill=new um(0xd4dcff,.3),this.fill.position.set(9,6,0),this.group.add(this.fill),this.counter=new um(0xf6f0ff,1.25),this.counter.position.set(5,12,-9),this.group.add(this.counter);for(let e=0;e<3;e++){let e=new sm(0xffffff,0,7,1.8);this.pointLights.push(e),this.group.add(e)}this.base={hemi:this.hemi.intensity,key:this.key.intensity,rim:this.rims.map(e=>e.intensity),fill:this.fill.intensity,counter:this.counter.intensity},e.forEach((e,t)=>{let n=new _i;n.rotation.y=t===0?0:Math.PI,this.group.add(n);let r=e.buildBackdrop(n,{time:this.time});r&&this.updaters.push(r)})}get fogColor(){return this.skyU.uFog.value}bakeEnvironment(e,t){let n=new Ei,r=this.sky.clone();n.add(r);let i=(e,t,r,i,a)=>{let o=new H(new lf(a,16,12),new nc({color:e}));o.position.set(t,r,i),n.add(o)};i(new V(9,8.4,7.6),-30,80,30,26),i(new V(this.themes[0].sky.glow).multiplyScalar(3.5),30,22,90,22),i(new V(this.themes[1].sky.glow).multiplyScalar(3.5),-30,22,-90,22),i(new V(2.6,2.6,2.8),90,30,0,18),i(new V(2.6,2.6,2.8),-90,30,0,18);let a=new cg(e);t.environment=a.fromScene(n,.02,1,400).texture,t.environmentIntensity=.7,a.dispose(),t.fog=new Ti(this.fogColor,.016)}setMoveColor(e){this.markU.uMoveColor.value.copy(e).multiplyScalar(1.4)}begin(e){this.time.value=e;for(let e of this.pointLights)e.intensity=0;this.setDim(0)}setDim(e){let t=1-e;this.hemi.intensity=this.base.hemi*t,this.key.intensity=this.base.key*t,this.rims.forEach((e,n)=>e.intensity=this.base.rim[n]*t),this.fill.intensity=this.base.fill*t,this.counter.intensity=this.base.counter*t,this.skyU.uDim.value=e*.85}update(e){for(let t of this.updaters)t(e)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.geometry?.dispose?.();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n?.dispose?.()}),this.marks.texture.dispose()}};function w2(e,t=new z){return t.set((e&7)-3.5,0,3.5-(e>>3))}function T2(e,t){let n=Math.floor(e+4),r=7-Math.floor(t+4);return n<0||n>7||r<0||r>7?-1:r*8+n}var E2=(e,t,n)=>e<t?t:e>n?n:e,e4=e=>e<0?0:e>1?1:e,t4=(e,t,n)=>e+(t-e)*n,n4=e=>(e=e4(e))*e*(3-2*e),r4=(e,t=2)=>e4(e)**+t,i4=(e,t=2)=>1-(1-e4(e))**t,a4=(e,t=2)=>(e=e4(e))<.5?.5*(2*e)**t:1-.5*(2-2*e)**t,o4=(e,t=1.70158)=>(e=e4(e)-1)*e*((t+1)*e+t)+1,Y=(e,t,n)=>e4((e-t)/(n-t)),X=(e,t,n)=>n4(Y(e,t,n)),Z=(e,t,n,r=.1,i=r)=>Math.min(X(e,t,t+r),1-X(e,n-i,n)),Q=(e,t,n=8)=>e<t?0:Math.exp(-(e-t)*n),s4=(e,t,n)=>Math.sin(Y(e,t,n)*Math.PI);function c4(e,t,n=n4){if(e<=t[0][0])return t[0][1];for(let r=1;r<t.length;r++)if(e<=t[r][0]){let[i,a]=t[r-1],[o,s]=t[r];return a+(s-a)*n((e-i)/(o-i))}return t[t.length-1][1]}function l4(e){let t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function u4(e,t=0){let n=Math.floor(e),r=e-n,i=r*r*(3-2*r);return t4(l4(n+t*57.3),l4(n+1+t*57.3),i)*2-1}function d4(e,t,n=14,r=6){if(e<t)return 0;let i=e-t;return Math.sin(i*n)*Math.exp(-i*r)}var f4=new z,p4=new z,m4=new z,h4=class{camera=new am(30,1,.1,500);az=0;el=.74;dist=17.5;target=new z(0,.35,0);goal={az:0,el:.74,dist:17.5};goalTarget=new z(0,.35,0);baseFov=30;shot=null;shake=0;focusDistance=16;dragged=!1;enabled=!0;pointer=null;touches=new Map;pinch=0;attach(e){e.style.touchAction=`none`;let t=()=>{let[e,t]=[...this.touches.values()];return Math.hypot(e.x-t.x,e.y-t.y)};e.addEventListener(`pointerdown`,e=>{this.enabled&&(e.pointerType===`touch`&&(this.touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.touches.size===2)?(this.pinch=t(),this.pointer=null,this.dragged=!0):(this.pointer={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0,pan:e.button===2||e.shiftKey},this.dragged=!1))}),window.addEventListener(`pointermove`,e=>{let n=this.touches.get(e.pointerId);if(n&&(n.x=e.clientX,n.y=e.clientY,this.touches.size===2&&this.pinch>0)){let e=t();this.goal.dist=E2(this.goal.dist*this.pinch/Math.max(1,e),6,30),this.pinch=e;return}let r=this.pointer;if(!r||r.id!==e.pointerId)return;let i=e.clientX-r.x,a=e.clientY-r.y;if(r.x=e.clientX,r.y=e.clientY,r.moved+=Math.abs(i)+Math.abs(a),!(r.moved<6)){if(this.dragged=!0,r.pan){let e=this.goal.dist*.0012,t=Math.cos(this.az),n=Math.sin(this.az);this.goalTarget.x=E2(this.goalTarget.x-(i*t+a*n)*e,-4,4),this.goalTarget.z=E2(this.goalTarget.z-(-i*n+a*t)*e,-4,4)}else this.goal.az-=i*.0055,this.goal.el=E2(this.goal.el+a*.0045,.16,1.45)}});let n=e=>{this.touches.delete(e.pointerId),this.touches.size<2&&(this.pinch=0),this.pointer?.id===e.pointerId&&(this.pointer=null)};window.addEventListener(`pointerup`,n),window.addEventListener(`pointercancel`,n),e.addEventListener(`wheel`,e=>{this.enabled&&(e.preventDefault(),this.goal.dist=E2(this.goal.dist*Math.exp(e.deltaY*.0012),6,30))},{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}setView(e,t=this.goal.el,n=this.goal.dist,r=!1){let i=e-this.goal.az;i=((i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,this.goal.az+=i,this.goal.el=t,this.goal.dist=n,r&&(this.az=this.goal.az,this.el=t,this.dist=n,this.target.copy(this.goalTarget))}setTarget(e,t,n,r=!1){this.goalTarget.set(e,t,n),r&&this.target.copy(this.goalTarget)}resetView(){this.goalTarget.set(0,.35,0),this.goal.el=.74,this.goal.dist=17.5}orbitPosition(e){let t=Math.cos(this.el);return e.set(this.target.x+Math.sin(this.az)*t*this.dist,this.target.y+Math.sin(this.el)*this.dist,this.target.z+Math.cos(this.az)*t*this.dist)}begin(){this.shot=null,this.shake=0}update(e,t,n){let r=1-Math.exp(-e*9);this.az=t4(this.az,this.goal.az,r),this.el=t4(this.el,this.goal.el,r),this.dist=t4(this.dist,this.goal.dist,r),this.target.lerp(this.goalTarget,r);let i=n<1.5?1.5/Math.max(.5,n):1,a=Math.cos(this.el);f4.set(this.target.x+Math.sin(this.az)*a*this.dist*i,this.target.y+Math.sin(this.el)*this.dist*i,this.target.z+Math.cos(this.az)*a*this.dist*i),p4.copy(this.target);let o=this.baseFov,s=0,c=this.shot;if(c&&c.blend>5e-4){let e=E2(c.blend,0,1);f4.lerp(c.pos,e),p4.lerp(c.look,e),o=t4(o,c.fov??o,e),s=(c.roll??0)*e}if(this.shake>5e-4){let e=this.shake*.11;m4.set(u4(t*31,1),u4(t*37,2),u4(t*29,3)).multiplyScalar(e),f4.add(m4),p4.addScaledVector(m4,.6),s+=u4(t*23,4)*this.shake*.012}let l=this.camera;l.position.copy(f4),l.up.set(0,1,0),l.lookAt(p4),s&&l.rotateZ(s),(l.fov!==o||l.aspect!==n)&&(l.fov=o,l.aspect=n,l.updateProjectionMatrix()),this.focusDistance=f4.distanceTo(p4)}},g4={uPointScale:{value:800}},_4=`
attribute vec3 aRnd;
uniform float uT;
uniform float uLife;
uniform float uLifeVar;
uniform float uEmit;
uniform float uLoop;
uniform vec3 uOrigin;
uniform vec3 uDir;
uniform float uSpread;
uniform vec2 uSpeed;
uniform vec3 uGravity;
uniform float uDrag;
uniform vec2 uSize;
uniform float uRadius;
uniform vec3 uRadiusScale;
uniform float uShell;
uniform float uTurb;
uniform float uTurbFreq;
uniform float uSwirl;
uniform vec4 uAttract;
uniform vec3 uPathA;
uniform vec3 uPathB;
uniform float uPath;
uniform float uPointScale;
uniform float uScaleAll;
varying float vAge;
varying float vSeed;
${py}
void main() {
  vec3 r1 = position;
  vec3 r2 = aRnd;
  float life = uLife * (1.0 - uLifeVar * r2.x);
  float birth = r1.x * uEmit;
  float age = uT - birth;
  if (uLoop > 0.5) age = mod(uT + r1.x * life, life);
  float a = age / life;
  vSeed = r2.y;
  if (age < 0.0 || a > 1.0) {
    vAge = -1.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vAge = a;
  vec3 rnd = normalize(vec3(r1.y, r1.z, r2.z) * 2.0 - 1.0 + 0.0001);
  vec3 rnd2 = normalize(vec3(fract(r2.x * 7.31), fract(r2.y * 5.77), fract(r1.z * 9.13)) * 2.0 - 1.0 + 0.0001);
  vec3 d = normalize(mix(uDir, rnd, uSpread) + 0.0001);
  float sp = mix(uSpeed.x, uSpeed.y, fract(r2.z * 3.7));
  float k = uDrag > 0.001 ? (1.0 - exp(-uDrag * age)) / uDrag : age;
  float rr = mix(pow(fract(r1.y * 11.3), 0.34), 1.0, uShell);
  vec3 p = rnd2 * rr * uRadius * uRadiusScale;
  p += d * sp * k + 0.5 * uGravity * age * age;
  if (uTurb > 0.0) {
    vec3 q = p * uTurbFreq + vec3(r2.y * 20.0, age * 0.7, r1.z * 20.0);
    p += (vec3(kNoise(q), kNoise(q + 17.0), kNoise(q + 41.0)) - 0.5) * 2.0 * uTurb * smoothstep(0.0, 0.3, a);
  }
  if (uSwirl != 0.0) {
    float ang = uSwirl * age * (0.5 + r2.x);
    float c = cos(ang), s = sin(ang);
    p.xz = mat2(c, -s, s, c) * p.xz;
  }
  vec3 org = uOrigin;
  if (uPath > 0.5) {
    // Trail: each particle is born where the emitter was at its birth time.
    float bn = uEmit > 0.0 ? clamp(birth / uEmit, 0.0, 1.0) : 0.0;
    org += mix(uPathA, uPathB, bn * bn * (3.0 - 2.0 * bn));
  }
  p += org;
  if (uAttract.w > 0.0) p = mix(p, uAttract.xyz, pow(a, 2.2) * uAttract.w);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = mix(uSize.x, uSize.y, a) * (0.6 + 0.8 * fract(r2.y * 13.1)) * uScaleAll;
  gl_PointSize = clamp(size * uPointScale / max(0.1, -mv.z), 0.0, 220.0);
}
`,v4=`
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uIntensity;
uniform float uOpacity;
uniform float uT;
varying float vAge;
varying float vSeed;
void main() {
  if (vAge < 0.0) discard;
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = length(c);
  float alpha;
  #if K_SHAPE == 0
    alpha = pow(max(0.0, 1.0 - d), 2.0);
  #elif K_SHAPE == 1
    alpha = pow(max(0.0, 1.0 - d), 3.5) * 1.6 + pow(max(0.0, 1.0 - d * 3.0), 2.0) * 2.0;
  #elif K_SHAPE == 2
    // Moth: two wings that beat.
    float flap = 0.35 + 0.65 * abs(sin(uT * (14.0 + vSeed * 10.0) + vSeed * 40.0));
    float ang = vSeed * 6.28;
    vec2 r = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * c;
    r.x /= flap;
    float wing = length(vec2(abs(r.x) - 0.42, r.y * 1.25));
    alpha = smoothstep(0.42, 0.25, wing) + smoothstep(0.14, 0.05, length(r * vec2(2.5, 1.0)));
    alpha = min(alpha, 1.0);
  #elif K_SHAPE == 3
    float puff = 1.0 - smoothstep(0.2, 1.0, d);
    alpha = puff * puff * 0.55;
  #else
    // Shard: a hard-edged sliver.
    float ang2 = vSeed * 6.28 + uT * (vSeed - 0.5) * 9.0;
    vec2 s = mat2(cos(ang2), -sin(ang2), sin(ang2), cos(ang2)) * c;
    alpha = step(abs(s.x) * 2.6 + abs(s.y) * 0.9, 0.8);
  #endif
  float fade = smoothstep(0.0, 0.06, vAge) * (1.0 - smoothstep(0.55, 1.0, vAge));
  alpha *= fade * uOpacity;
  if (alpha < 0.004) discard;
  vec3 col = mix(uColorA, uColorB, vAge) * uIntensity;
  gl_FragColor = vec4(col * alpha, alpha);
}
`,y4={soft:0,spark:1,moth:2,smoke:3,shard:4},b4=class extends sl{spec;u;totalLife;constructor(e){let t=e.count,n=new Float32Array(t*3),r=new Float32Array(t*3),i=(e.seed??1)*9301+49297,a=()=>((i=i*16807%0x7fffffff)&0xffffff)/16777216;for(let e=0;e<t*3;e++)n[e]=a(),r[e]=a();let o=new wo;o.setAttribute(`position`,new oo(n,3)),o.setAttribute(`aRnd`,new oo(r,3));let s=e.additive??(e.shape!==`smoke`&&e.shape!==`shard`),c={uT:{value:0},uLife:{value:e.life},uLifeVar:{value:e.lifeVar??.4},uEmit:{value:e.emit??0},uLoop:{value:+!!e.loop},uOrigin:{value:new z},uDir:{value:new z(...e.dir??[0,1,0]).normalize()},uSpread:{value:e.spread??1},uSpeed:{value:new R(...e.speed??[1,2])},uGravity:{value:new z(...e.gravity??[0,0,0])},uDrag:{value:e.drag??0},uSize:{value:new R(...e.size??[.08,.02])},uRadius:{value:e.radius??0},uRadiusScale:{value:new z(...e.radiusScale??[1,1,1])},uShell:{value:+!!e.shell},uTurb:{value:e.turbulence??0},uTurbFreq:{value:e.turbFreq??1.5},uSwirl:{value:e.swirl??0},uAttract:{value:new lr(0,0,0,0)},uPathA:{value:new z},uPathB:{value:new z},uPath:{value:0},uColorA:{value:new V(e.color??0xffffff)},uColorB:{value:new V(e.color2??e.color??0xffffff)},uIntensity:{value:e.intensity??2},uOpacity:{value:e.opacity??1},uScaleAll:{value:1},uPointScale:g4.uPointScale},l=new bf({defines:{K_SHAPE:y4[e.shape??`soft`]},uniforms:c,vertexShader:_4,fragmentShader:v4,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:s?201:205});super(o,l),this.spec=e,this.u=c,this.frustumCulled=!1,this.visible=!1,this.renderOrder=s?20:15,this.totalLife=e.life+(e.emit??0)}play(e,t,n){return!this.spec.loop&&(e<0||e>this.totalLife)||(this.visible=!0,this.u.uT.value=e,t&&this.u.uOrigin.value.copy(t),n?.dir&&this.u.uDir.value.copy(n.dir).normalize(),n?.attract&&this.u.uAttract.value.set(n.attract.x,n.attract.y,n.attract.z,this.spec.attract??1),this.u.uOpacity.value=(this.spec.opacity??1)*(n?.opacity??1),this.u.uScaleAll.value=n?.scale??1,n?.color&&this.u.uColorA.value.copy(n.color),n?.path?(this.u.uPathA.value.copy(n.path[0]),this.u.uPathB.value.copy(n.path[1]),this.u.uPath.value=1):this.u.uPath.value=0),this}},x4=`
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
uniform float uBend;
uniform float uWidth;
uniform float uJag;
uniform float uJagSeed;
uniform float uHead;
uniform float uTail;
uniform float uTaper;
varying vec2 vUv;
varying float vVis;
${py}
vec3 curve(float s) {
  vec3 l = mix(uA, uB, s);
  vec3 q = mix(mix(uA, uC, s), mix(uC, uB, s), s);
  return mix(l, q, uBend);
}
void main() {
  float s = position.y;
  float side = position.x;
  vec3 p = curve(s);
  vec3 tan = normalize(curve(min(1.0, s + 0.02)) - curve(max(0.0, s - 0.02)) + 0.00001);
  vec3 toCam = normalize(cameraPosition - p);
  vec3 n = normalize(cross(tan, toCam) + 0.00001);
  if (uJag > 0.0) {
    float e = sin(s * 3.14159);
    vec3 up = normalize(cross(n, tan));
    float j1 = kNoise(vec3(s * 9.0, uJagSeed, 1.3)) - 0.5;
    float j2 = kNoise(vec3(s * 9.0, uJagSeed, 7.9)) - 0.5;
    float j3 = kNoise(vec3(s * 31.0, uJagSeed, 3.1)) - 0.5;
    p += (n * (j1 + j3 * 0.4) + up * j2) * uJag * 2.0 * e;
  }
  float w = uWidth * mix(1.0, sin(s * 3.14159), uTaper);
  p += n * side * w * 0.5;
  vUv = vec2(side * 0.5 + 0.5, s);
  vVis = step(uTail, s) * step(s, uHead);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,S4=`
uniform vec3 uColor;
uniform vec3 uColor2;
uniform float uIntensity;
uniform float uOpacity;
uniform float uTime;
uniform float uScale;
uniform float uHead;
uniform float uTail;
varying vec2 vUv;
varying float vVis;
${py}
void main() {
  if (vVis < 0.5) discard;
  float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
  float flow = kNoise(vec3(vUv.x * 3.0, vUv.y * 16.0 * uScale - uTime * 10.0, uTime * 2.0));
  float core = pow(across, 3.5);
  vec3 col = mix(uColor, uColor2, core) * (0.45 + core * 2.6 + flow * 0.5);
  float ends = smoothstep(uTail, uTail + 0.04, vUv.y) * (1.0 - smoothstep(uHead - 0.04, uHead, vUv.y));
  float alpha = clamp(pow(across, 1.3) * (0.6 + 0.5 * flow), 0.0, 1.0) * uOpacity * mix(1.0, ends, 0.8);
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col * uIntensity * alpha, alpha);
}
`,C4=class extends H{u;spec;constructor(e){let t=new af(2,1,1,e.segments??32);t.translate(0,.5,0);let n={uA:{value:new z},uB:{value:new z(0,1,0)},uC:{value:new z},uBend:{value:0},uWidth:{value:e.width},uJag:{value:e.jag??0},uJagSeed:{value:0},uHead:{value:1},uTail:{value:0},uTaper:{value:e.taper??0},uColor:{value:new V(e.color)},uColor2:{value:new V(e.color2??0xffffff)},uIntensity:{value:e.intensity??3},uOpacity:{value:1},uTime:{value:0},uScale:{value:e.scale??1}};super(t,new bf({uniforms:n,vertexShader:x4,fragmentShader:S4,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:e.additive===!1?205:201})),this.u=n,this.spec=e,this.frustumCulled=!1,this.visible=!1,this.renderOrder=21}show(e,t,n,r={}){let i=r.opacity??1;return i<=.001||(this.visible=!0,this.u.uA.value.copy(t),this.u.uB.value.copy(n),r.control?(this.u.uC.value.copy(r.control),this.u.uBend.value=1):this.u.uBend.value=0,this.u.uOpacity.value=i,this.u.uWidth.value=r.width??this.spec.width,this.u.uHead.value=r.head??1,this.u.uTail.value=r.tail??0,this.u.uJag.value=r.jag??this.spec.jag??0,this.u.uJagSeed.value=Math.floor(e*24),this.u.uTime.value=e),this}},w4=`
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,T4=`
uniform vec3 uColor;
uniform vec3 uColor2;
uniform float uIntensity;
uniform float uOpacity;
uniform float uP;
uniform float uTime;
uniform float uDetail;
varying vec2 vUv;
${py}
float ringLine(float d, float r, float w) { return 1.0 - smoothstep(0.0, w, abs(d - r)); }
void main() {
  float d = length(vUv);
  float ang = atan(vUv.y, vUv.x);
  float a = 0.0;
  vec3 col = uColor;
  #if K_GROUND == 0
    // Shockwave: uP is the ring radius 0..1.
    float r = uP;
    float body = pow(smoothstep(r - 0.14, r, d), 2.0) * (1.0 - smoothstep(r, r + 0.03, d));
    float n = kNoise(vec3(ang * 6.0, d * 9.0, uTime * 3.0));
    a = body * (0.5 + 0.6 * n) + ringLine(d, r, 0.022) * 1.5;
    col = mix(uColor, uColor2, body);
  #elif K_GROUND == 1
    // Sigil: concentric rings, ticks, a rotating star polygon and glyph blocks.
    float rot = uTime * 0.6;
    a += ringLine(d, 0.92, 0.012) + ringLine(d, 0.86, 0.006) + ringLine(d, 0.55, 0.01) + ringLine(d, 0.2, 0.012);
    float ticks = step(0.5, fract((ang + rot) / 6.28318 * 48.0)) * step(0.86, d) * step(d, 0.92);
    a += ticks * 0.8;
    float seg = floor((ang - rot * 1.7) / 6.28318 * 24.0);
    float glyph = step(0.45, kHash(vec3(seg, uDetail, 3.0))) * step(0.62, d) * step(d, 0.8);
    glyph *= step(0.2, fract((ang - rot * 1.7) / 6.28318 * 24.0)) * step(0.3, fract(d * 22.0));
    a += glyph * 0.9;
    float k = uDetail;
    float pa = mod(ang + rot * 0.5, 6.28318 / k) - 3.14159 / k;
    float poly = cos(3.14159 / k) / cos(pa);
    a += ringLine(d, 0.55 * poly, 0.012);
    float pb = mod(ang - rot * 0.8 + 3.14159 / k, 6.28318 / k) - 3.14159 / k;
    a += ringLine(d, 0.55 * cos(3.14159 / k) / cos(pb), 0.012) * 0.8;
    a += (1.0 - smoothstep(0.0, 0.95, d)) * 0.18;
    // Draws itself in as uP goes 0 -> 1.
    a *= step(fract(ang / 6.28318 + 0.5), uP * 1.02) * step(d, 0.96);
    col = mix(uColor, uColor2, smoothstep(0.3, 0.9, d));
  #elif K_GROUND == 2
    // Scorch: dark burn with a cooling ember rim. uP is heat, 1 -> 0.
    float n = kFbm(vec3(vUv * 4.0, 1.0));
    float burn = 1.0 - smoothstep(0.25, 0.95, d + (n - 0.5) * 0.5);
    float ember = pow(smoothstep(0.42, 0.7, kFbm(vec3(vUv * 9.0, uTime * 0.3))), 2.0) * burn;
    gl_FragColor = vec4(uColor * ember * uP * uP * uIntensity * 0.9 * uOpacity, burn * 0.88 * uOpacity);
    return;
  #elif K_GROUND == 3
    // Shadow pool: a hole of darkness with a restless rim. uP is how open it is.
    float n = kFbm(vec3(vUv * 3.0 + vec2(sin(uTime), cos(uTime * 0.7)) * 0.3, uTime * 0.4));
    float edge = uP * (0.82 + 0.25 * (n - 0.5));
    float hole = 1.0 - smoothstep(edge - 0.12, edge, d);
    float rim = ringLine(d, edge, 0.1) * step(0.01, uP);
    float swirl = kNoise(vec3(ang * 3.0 + d * 8.0 - uTime * 2.0, d * 5.0, 0.0));
    gl_FragColor = vec4(uColor * (rim * (0.5 + swirl) + hole * swirl * 0.12) * uIntensity * uOpacity, max(hole * 0.96, rim * 0.5) * uOpacity);
    return;
  #elif K_GROUND == 5
    // Ink: a splat with ragged fingers and stray drops. uP is how far it has spread.
    float inkN = kFbm(vec3(vUv * 3.0, 3.0));
    float fingers = kNoise(vec3(ang * 5.0, 1.0, 2.0));
    float inkEdge = uP * (0.55 + 0.4 * fingers + 0.2 * (inkN - 0.5));
    float blot = 1.0 - smoothstep(inkEdge - 0.05, inkEdge, d);
    float drops = step(0.8, kNoise(vec3(vUv * 9.0, 5.0))) * (1.0 - smoothstep(uP * 0.95, uP * 1.05, d)) * step(0.02, uP);
    float inkA = max(blot, drops * 0.9) * uOpacity;
    gl_FragColor = vec4(uColor * inkA * 0.5, inkA * 0.95);
    return;
  #elif K_GROUND == 6
    // Seal: a square stamp of carved strokes, pressed in as uP rises.
    vec2 sq = abs(vUv);
    float inside = step(max(sq.x, sq.y), 0.8);
    float border = step(0.66, max(sq.x, sq.y));
    vec2 cellUv = (vUv + 0.66) / 1.32 * 4.0;
    vec2 gi = floor(cellUv);
    vec2 gf = fract(cellUv);
    float gh = kHash(vec3(gi, uDetail));
    float stroke = step(0.5, gh) * step(0.22, gf.x) * step(gf.x, 0.78) + step(gh, 0.5) * step(0.22, gf.y) * step(gf.y, 0.78);
    stroke = clamp(max(stroke, step(0.78, kHash(vec3(gi, uDetail + 7.0)))), 0.0, 1.0);
    float carve = mix(1.0 - stroke * 0.9, 1.0, border);
    float wear = 0.72 + 0.28 * kNoise(vec3(vUv * 14.0, 1.0));
    float sealA = inside * carve * wear * uOpacity * smoothstep(0.0, 0.25, uP);
    gl_FragColor = vec4(uColor * uIntensity * sealA, sealA);
    return;
  #else
    // Cracks radiating from an impact. uP grows them outward.
    float c = kCrack(vec3(vUv * 3.5, 2.0));
    float line = 1.0 - smoothstep(0.0, 0.05, c);
    float reach = 1.0 - smoothstep(uP * 0.9 - 0.2, uP * 0.9, d);
    a = line * reach;
    col = mix(uColor2, uColor, 1.0 - d);
  #endif
  a *= uOpacity;
  if (a < 0.003) discard;
  gl_FragColor = vec4(col * uIntensity * a, a);
}
`,E4={ring:0,sigil:1,scorch:2,pool:3,cracks:4,ink:5,seal:6},e3=class extends H{u;kind;constructor(e){let t={uColor:{value:new V(e.color)},uColor2:{value:new V(e.color2??e.color)},uIntensity:{value:e.intensity??2.5},uOpacity:{value:1},uP:{value:0},uTime:{value:0},uDetail:{value:e.detail??6}},n=e.kind===`scorch`||e.kind===`pool`||e.kind===`ink`||e.kind===`seal`,r=new af(2,2);r.rotateX(-Math.PI/2),super(r,new bf({defines:{K_GROUND:E4[e.kind]},uniforms:t,vertexShader:w4,fragmentShader:T4,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,blending:5,blendEquation:100,blendSrc:201,blendDst:n?205:201})),this.u=t,this.kind=e.kind,this.visible=!1,this.renderOrder=n?5:6,this.frustumCulled=!1}show(e,t,n,r,i=1){return i<=.001||(this.visible=!0,this.position.set(t.x,t.y+.012,t.z),this.scale.set(n,1,n),this.u.uP.value=r,this.u.uOpacity.value=this.kind===`ring`?i*i:i,this.u.uTime.value=e),this}},t3=`
uniform vec3 uColor;
uniform vec3 uColor2;
uniform float uIntensity;
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vV;
${py}
void main() {
  float fres = abs(dot(normalize(vN), normalize(vV)));
  float flow = kNoise(vec3(vUv.x * 18.0, vUv.y * 5.0 - uTime * 4.0, uTime));
  float streak = kNoise(vec3(vUv.x * 60.0, vUv.y * 1.5 - uTime * 7.0, 3.0));
  float body = pow(fres, 1.6);
  float a = body * (0.45 + 0.5 * flow + 0.5 * streak * streak);
  a *= smoothstep(0.0, 0.04, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
  a *= uOpacity;
  if (a < 0.003) discard;
  vec3 col = mix(uColor, uColor2, body * body) * uIntensity;
  gl_FragColor = vec4(col * a, a);
}
`,n3=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vV;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,r3=class extends H{u;constructor(e){let t=new hl(1,1,1,40,1,!0);t.translate(0,.5,0);let n={uColor:{value:new V(e.color)},uColor2:{value:new V(e.color2??0xffffff)},uIntensity:{value:e.intensity??3},uOpacity:{value:1},uTime:{value:0}};super(t,new bf({uniforms:n,vertexShader:n3,fragmentShader:t3,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:201})),this.u=n,this.visible=!1,this.frustumCulled=!1,this.renderOrder=19}show(e,t,n,r,i=1){return i<=.001||n<=1e-4||(this.visible=!0,this.position.copy(t),this.scale.set(n,r,n),this.u.uOpacity.value=i,this.u.uTime.value=e),this}},i3=null;function a3(){if(i3)return i3;let e=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=(n+.5)/128*2-1,i=(t+.5)/128*2-1,a=(1-Math.min(1,Math.hypot(r,i)))**2.4*255,o=(t*128+n)*4;e[o]=e[o+1]=e[o+2]=a,e[o+3]=255}return i3=new Sc(e,128,128,T),i3.magFilter=s,i3.minFilter=s,i3.needsUpdate=!0,i3}var o3=class extends Ss{base;intensity;constructor(e){super(new cs({map:a3(),color:e.color,blending:2,depthWrite:!1,depthTest:e.depthTest??!0,transparent:!0})),this.base=new V(e.color),this.intensity=e.intensity??2,this.visible=!1,this.renderOrder=22}show(e,t,n=1){return n<=.001||t<=1e-4||(this.visible=!0,this.position.copy(e),this.scale.set(t,t,1),this.material.color.copy(this.base).multiplyScalar(this.intensity*n)),this}},s3=`
uniform vec3 uColor;
uniform vec3 uColor2;
uniform float uIntensity;
uniform float uOpacity;
uniform float uHead;
uniform float uTrail;
varying vec2 vUv;
void main() {
  // uv.x runs along the sweep, uv.y from the inner edge to the outer edge.
  float behind = uHead - vUv.x;
  if (behind < 0.0 || behind > uTrail) discard;
  float along = 1.0 - behind / uTrail;
  float edge = smoothstep(0.0, 0.35, vUv.y) * (0.35 + 0.65 * pow(vUv.y, 2.0));
  float a = along * along * edge * uOpacity;
  vec3 col = mix(uColor, uColor2, pow(vUv.y, 4.0) * along) * uIntensity;
  gl_FragColor = vec4(col * a, a);
}
`,c3=class extends H{u;constructor(e){let t=e.sweep??Math.PI,n=new of(e.inner??.45,1,48,1,-t/2,t),r=n.attributes.position,i=n.attributes.uv,a=e.inner??.45;for(let e=0;e<r.count;e++){let n=r.getX(e),o=r.getY(e),s=Math.atan2(o,n);i.setXY(e,(s+t/2)/t,(Math.hypot(n,o)-a)/(1-a))}n.rotateX(-Math.PI/2);let o={uColor:{value:new V(e.color)},uColor2:{value:new V(e.color2??0xffffff)},uIntensity:{value:e.intensity??4},uOpacity:{value:1},uHead:{value:0},uTrail:{value:.6}};super(n,new bf({uniforms:o,vertexShader:n3,fragmentShader:s3,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:e.additive===!1?205:201})),this.u=o,this.visible=!1,this.frustumCulled=!1,this.renderOrder=21}show(e,t,n,r,i=1,a=.6){return i<=.001||e<=0||e>=1+a||(this.visible=!0,this.position.copy(t),this.scale.setScalar(n),r&&this.rotation.copy(r),this.u.uHead.value=e,this.u.uTrail.value=a,this.u.uOpacity.value=i),this}},l3=class{group=new _i;items=new Map;constructor(){this.group.name=`fx`}begin(){for(let e of this.items.values())e.visible=!1}get(e,t){let n=this.items.get(e);return n||(n=t(),n.visible=!1,this.items.set(e,n),this.group.add(n)),n}burst(e,t){return this.get(e,()=>new b4(t))}beam(e,t){return this.get(e,()=>new C4(t))}ground(e,t){return this.get(e,()=>new e3(t))}pillar(e,t){return this.get(e,()=>new r3(t))}glow(e,t){return this.get(e,()=>new o3(t))}arc(e,t){return this.get(e,()=>new c3(t))}custom(e,t){return this.get(e,t)}dispose(){for(let e of this.items.values()){let t=e;t.geometry?.dispose?.(),t.material?.dispose?.()}this.items.clear(),this.group.removeFromParent()}},u3={low:{pixelRatio:1,samples:0,shadow:1024,dof:!1,bloomMips:5},medium:{pixelRatio:1.5,samples:4,shadow:2048,dof:!0,bloomMips:6},high:{pixelRatio:2,samples:4,shadow:4096,dof:!0,bloomMips:6}};function d3(){return{exposure:.82,bloom:1,saturation:1,contrast:1,chroma:.0012,vignette:.42,flash:0,flashColor:new V(1,1,1),tint:new V(1,1,1),focus:14,dof:.18,grain:.018,zoomBlur:0}}var f3=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,p3=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 pre(vec3 c) {
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 0.0001);
  float contrib = max(soft, br - uThreshold) / max(br, 0.0001);
  return min(c * contrib, vec3(40.0));
}
void main() {
  vec3 a = pre(texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb);
  vec3 b = pre(texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb);
  vec3 c = pre(texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb);
  vec3 d = pre(texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb);
  // Karis-style weighting stops single hot pixels from flickering.
  float wa = 1.0 / (1.0 + max(a.r, max(a.g, a.b)));
  float wb = 1.0 / (1.0 + max(b.r, max(b.g, b.b)));
  float wc = 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
  float wd = 1.0 / (1.0 + max(d.r, max(d.g, d.b)));
  gl_FragColor = vec4((a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd), 1.0);
}
`,m3=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c / 8.0, 1.0);
}
`,h3=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 0.0)).rgb * 2.0;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, 0.0)).rgb * 2.0;
  c += texture2D(tSrc, vUv + uTexel * vec2(0.0, -1.0)).rgb * 2.0;
  c += texture2D(tSrc, vUv + uTexel * vec2(0.0, 1.0)).rgb * 2.0;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c / 16.0 * uWeight, 1.0);
}
`,g3=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tDepth;
uniform vec2 uTexel;
uniform float uNear;
uniform float uFar;
uniform float uExposure;
uniform float uBloom;
uniform float uSaturation;
uniform float uContrast;
uniform float uChroma;
uniform float uVignette;
uniform float uFlash;
uniform vec3 uFlashColor;
uniform vec3 uTint;
uniform float uFocus;
uniform float uDof;
uniform float uGrain;
uniform float uZoomBlur;
uniform float uTime;
varying vec2 vUv;

float viewDepth(vec2 uv) {
  float z = texture2D(tDepth, uv).x * 2.0 - 1.0;
  return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear));
}
float coc(float depth) {
  return clamp(abs(depth - uFocus) / max(uFocus, 0.001) * 1.5 - 0.06, 0.0, 1.0) * uDof;
}
vec3 aces(vec3 x) {
  // Narkowicz fit.
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
void main() {
  vec2 uv = vUv;
  vec2 fromCentre = uv - 0.5;
  vec3 col;
  float c0 = 0.0;
  #ifdef K_DOF
    c0 = coc(viewDepth(uv));
    if (c0 > 0.02) {
      // Golden-angle disc gather. Samples that are themselves sharp are down-weighted
      // so in-focus characters do not smear into the blurred background.
      vec3 acc = texture2D(tScene, uv).rgb;
      float wsum = 1.0;
      float radius = c0 * 22.0;
      for (int i = 1; i <= 14; i++) {
        float fi = float(i);
        float ang = fi * 2.39996;
        float r = sqrt(fi / 14.0) * radius;
        vec2 o = vec2(cos(ang), sin(ang)) * r * uTexel;
        float w = 0.25 + coc(viewDepth(uv + o)) / max(uDof, 0.001);
        acc += texture2D(tScene, uv + o).rgb * w;
        wsum += w;
      }
      col = acc / wsum;
    } else {
      col = texture2D(tScene, uv).rgb;
    }
  #else
    col = texture2D(tScene, uv).rgb;
  #endif
  if (uZoomBlur > 0.001) {
    vec3 acc = col;
    for (int i = 1; i <= 6; i++) {
      float f = 1.0 - uZoomBlur * 0.06 * float(i);
      acc += texture2D(tScene, 0.5 + fromCentre * f).rgb;
    }
    col = acc / 7.0;
  }
  // Chromatic aberration grows toward the edges.
  float ca = uChroma * (0.35 + 2.2 * dot(fromCentre, fromCentre));
  if (ca > 0.00005) {
    // The offset samples are sharp, so fade the effect out where the image is defocused:
    // otherwise blurred highlights grow green and magenta halos.
    float keep = 0.85 * (1.0 - smoothstep(0.0, 0.12, c0));
    col.r = mix(col.r, texture2D(tScene, uv + fromCentre * ca * 2.0).r, keep);
    col.b = mix(col.b, texture2D(tScene, uv - fromCentre * ca * 2.0).b, keep);
  }
  vec3 bloom = texture2D(tBloom, uv).rgb;
  col += bloom * uBloom;
  col += uFlashColor * uFlash;
  col *= uExposure * uTint;
  col = aces(col);
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma), col, uSaturation);
  col = (col - 0.5) * uContrast + 0.5;
  float vig = smoothstep(1.05, 0.25, length(fromCentre * vec2(1.0, 0.9)) * 1.25);
  col *= mix(1.0, vig, uVignette);
  col += (hash(uv * 913.0 + uTime) - 0.5) * uGrain;
  col = clamp(col, 0.0, 1.0);
  // Linear to sRGB.
  col = mix(col * 12.92, 1.055 * pow(col, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, col));
  gl_FragColor = vec4(col, 1.0);
}
`,_3=class{gl;canvas;quality=`high`;post=d3();basePost=d3();rtScene;mips=[];quadScene=new Ei;quadCam=new cm(-1,1,1,-1,0,1);quad;prefilter;down;up;composite;width=1;height=1;shadowLights=[];time=0;constructor(e){this.canvas=e,this.gl=new fy({canvas:e,antialias:!1,powerPreference:`high-performance`,alpha:!1,stencil:!1}),this.gl.outputColorSpace=ht,this.gl.toneMapping=0,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.gl.autoClear=!0;let t=new wo;t.setAttribute(`position`,new lo([-1,-1,0,3,-1,0,-1,3,0],3)),t.setAttribute(`uv`,new lo([0,0,2,0,0,2],2));let n=(e,t,n={})=>new bf({vertexShader:f3,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,...n});this.prefilter=n(p3,{tSrc:{value:null},uTexel:{value:new R},uThreshold:{value:1},uKnee:{value:.6}}),this.down=n(m3,{tSrc:{value:null},uTexel:{value:new R}}),this.up=n(h3,{tSrc:{value:null},uTexel:{value:new R},uWeight:{value:1}},{blending:5,blendEquation:100,blendSrc:201,blendDst:201,transparent:!0}),this.composite=n(g3,{tScene:{value:null},tBloom:{value:null},tDepth:{value:null},uTexel:{value:new R},uNear:{value:.1},uFar:{value:400},uExposure:{value:1},uBloom:{value:1},uSaturation:{value:1},uContrast:{value:1},uChroma:{value:0},uVignette:{value:.4},uFlash:{value:0},uFlashColor:{value:new V},uTint:{value:new V(1,1,1)},uFocus:{value:12},uDof:{value:0},uGrain:{value:.03},uZoomBlur:{value:0},uTime:{value:0}}),this.quad=new H(t,this.composite),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.setQuality(this.quality)}registerShadowLight(e){this.shadowLights.push(e),this.applyShadowSize()}applyShadowSize(){let e=u3[this.quality].shadow;for(let t of this.shadowLights)t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map?.dispose(),t.shadow.map=null)}setQuality(e){this.quality=e;let t=u3[e];this.composite.defines=t.dof?{K_DOF:1}:{},this.composite.needsUpdate=!0,this.applyShadowSize(),this.resize(!0)}resize(e=!1){let t=u3[this.quality],n=Math.max(1,this.canvas.clientWidth),r=Math.max(1,this.canvas.clientHeight),i=Math.min(window.devicePixelRatio||1,t.pixelRatio),a=Math.max(2,Math.round(n*i)),o=Math.max(2,Math.round(r*i));if(!e&&a===this.width&&o===this.height)return;this.width=a,this.height=o,this.gl.setPixelRatio(1),this.gl.setSize(a,o,!1),this.rtScene?.dispose(),this.rtScene=new dr(a,o,{type:_,format:T,colorSpace:ht,samples:t.samples,depthBuffer:!0,depthTexture:new ul(a,o),minFilter:s,magFilter:s});for(let e of this.mips)e.dispose();this.mips=[];let c=a,l=o;for(let e=0;e<t.bloomMips;e++)c=Math.max(2,Math.floor(c/2)),l=Math.max(2,Math.floor(l/2)),this.mips.push(new dr(c,l,{type:_,format:T,colorSpace:ht,depthBuffer:!1,minFilter:s,magFilter:s}))}get aspect(){return this.width/this.height}get pixelHeight(){return this.height}pass(e,t,n){this.quad.material=e,this.gl.setRenderTarget(t),this.gl.autoClear=n,this.gl.render(this.quadScene,this.quadCam),this.gl.autoClear=!0}resetPost(){let e=this.post,t=this.basePost;e.exposure=t.exposure,e.bloom=t.bloom,e.saturation=t.saturation,e.contrast=t.contrast,e.chroma=t.chroma,e.vignette=t.vignette,e.flash=0,e.flashColor.copy(t.flashColor),e.tint.copy(t.tint),e.focus=t.focus,e.dof=t.dof,e.grain=t.grain,e.zoomBlur=0}render(e,t){this.resize(),g4.uPointScale.value=this.height/(2*Math.tan(t.fov*Math.PI/360)),this.gl.setRenderTarget(this.rtScene),this.gl.render(e,t);let n=this.mips;this.prefilter.uniforms.tSrc.value=this.rtScene.texture,this.prefilter.uniforms.uTexel.value.set(.5/n[0].width,.5/n[0].height),this.pass(this.prefilter,n[0],!0);for(let e=1;e<n.length;e++)this.down.uniforms.tSrc.value=n[e-1].texture,this.down.uniforms.uTexel.value.set(1/n[e-1].width,1/n[e-1].height),this.pass(this.down,n[e],!0);for(let e=n.length-1;e>0;e--)this.up.uniforms.tSrc.value=n[e].texture,this.up.uniforms.uTexel.value.set(1/n[e].width,1/n[e].height),this.up.uniforms.uWeight.value=1,this.pass(this.up,n[e-1],!1);let r=this.composite.uniforms,i=this.post;r.tScene.value=this.rtScene.texture,r.tBloom.value=n[0].texture,r.tDepth.value=this.rtScene.depthTexture,r.uTexel.value.set(1/this.width,1/this.height),r.uNear.value=t.near,r.uFar.value=t.far,r.uExposure.value=i.exposure,r.uBloom.value=i.bloom*.11,r.uSaturation.value=i.saturation,r.uContrast.value=i.contrast,r.uChroma.value=i.chroma,r.uVignette.value=i.vignette,r.uFlash.value=i.flash,r.uFlashColor.value.copy(i.flashColor),r.uTint.value.copy(i.tint),r.uFocus.value=i.focus,r.uDof.value=i.dof,r.uGrain.value=i.grain,r.uZoomBlur.value=i.zoomBlur,r.uTime.value=this.time%100,this.pass(this.composite,null,!0)}dispose(){this.rtScene.dispose();for(let e of this.mips)e.dispose();this.gl.dispose()}},v3=new Em,y3=new R,b3=new as(new z(0,1,0),0),x3=new z,S3=new z,C3=new z,w3=new z,T3=class{renderer;scene=new Ei;rig=new h4;fxRoot=new _i;actorRoot=new _i;actors=new Set;arena=null;time=0;speed=1;fastCinematics=!1;manual=!1;onTick=[];onFrame=[];frameMs=16;playing=null;dimAmount=0;running=!1;last=0;hooks;constructor(e){this.renderer=new _3(e),this.scene.add(this.actorRoot,this.fxRoot),this.rig.attach(e);let t=this;this.hooks={time:0,shake(e){e>t.rig.shake&&(t.rig.shake=e)},post:this.renderer.post,light(e,n,r,i,a=7){let o=t.arena?.pointLights[e];o&&(o.position.copy(n),o.color.set(r),o.intensity=i,o.distance=a)},dim(e){e>t.dimAmount&&(t.dimAmount=e)}}}setQuality(e){this.renderer.setQuality(e)}setArena(e){this.arena?.dispose(),this.arena=new C2(e),this.scene.add(this.arena.group),this.arena.bakeEnvironment(this.renderer.gl,this.scene),this.renderer.registerShadowLight(this.arena.keyLight)}addActor(e){this.actors.add(e),this.actorRoot.add(e.root),this.fxRoot.add(e.fx.group)}removeActor(e){this.actors.delete(e),e.dispose()}clearActors(){for(let e of[...this.actors])this.removeActor(e)}get busy(){return this.playing!==null}get inCinematic(){return this.playing?.seq.cinematic===!0}play(e){return this.finish(),new Promise(t=>{this.playing={seq:e,t:0,prev:-1e-6,resolve:t}})}skip(){this.playing&&this.playing.seq.skippable!==!1&&this.finish()}finish(){let e=this.playing;e&&(this.playing=null,e.seq.onEnd?.(),e.resolve())}hold=null;start(){if(this.running)return;this.running=!0,this.last=performance.now();let e=t=>{if(!this.running)return;let n=Math.min(.05,Math.max(1e-4,(t-this.last)/1e3));this.frameMs=t4(this.frameMs,t-this.last,.05),this.last=t,this.frame(n),requestAnimationFrame(e)};requestAnimationFrame(e)}stop(){this.running=!1}frame(e){for(let t of this.onTick)t(e);let t=this.playing,n=null,r=!1;if(!this.manual){let n=t?.seq.rate?.(t.t)??1;this.time+=e*n,t&&(t.prev=t.t,t.t+=e*n*(t.seq.cinematic&&!this.fastCinematics?1:this.speed),r=!0)}let i=this.time;this.hooks.time=i,this.renderer.time=i,this.renderer.resetPost(),this.rig.begin(),this.dimAmount=0,this.arena?.begin(i);for(let e of this.actors)e.begin(i,this.hooks);let a=this.hold??(t?{seq:t.seq,t:Math.min(t.t,t.seq.duration)}:null);if(a){let e=t&&r?t.prev:1/0,i=a.t;a.seq.apply(i,{hooks:this.hooks,cue:(t,n)=>{r&&e<t&&i>=t&&n()}}),n=a.seq.camera?.(i)??null}for(let t of this.onFrame)t(e);for(let e of this.actors)e.end(i);this.dimAmount>0&&this.arena?.setDim(this.dimAmount),this.arena?.update(i),this.rig.shot=n,this.rig.update(e,i,this.renderer.aspect);let o=this.renderer.post;o.focus=n?.focus===void 0?this.rig.focusDistance:t4(this.rig.focusDistance,n.focus,n.blend),n?.dof!==void 0&&(o.dof=t4(o.dof,n.dof,n.blend)),this.renderer.render(this.scene,this.rig.camera),t&&this.playing===t&&t.t>=t.seq.duration&&this.finish()}pick(e,t){let n=this.renderer.canvas.getBoundingClientRect();y3.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),v3.setFromCamera(y3,this.rig.camera);let r=v3.ray,i=1/0,a=-1;for(let e of this.actors){if(!e.alive||e.square<0)continue;S3.copy(e.home),C3.copy(e.home).setY(e.height*.95);let t=r.distanceSqToSegment(S3,C3,w3),n=Math.min(.42,Math.max(.26,e.rig.radius*.8));if(t<n*n){let t=w3.distanceTo(r.origin);t<i&&(i=t,a=e.square)}}return a>=0?a:r.intersectPlane(b3,x3)?T2(x3.x,x3.z):-1}snapshot(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`).drawImage(this.renderer.canvas,0,0,e,t),n}},E3=`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`,e6=e=>e&7,t6=e=>e>>3,n6=(e,t)=>t*8+e,r6=e=>e===`w`?`b`:`w`,i6=e=>`abcdefgh`[e6(e)]+(t6(e)+1),a6=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],o6=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],s6=[[1,1],[1,-1],[-1,1],[-1,-1]],c6=[[1,0],[-1,0],[0,1],[0,-1]],l6=[`q`,`r`,`b`,`n`];function u6(e){var t;let n=e.trim().split(/\s+/),r=Array(64).fill(null),i=n[0].split(`/`);if(i.length!==8)throw Error(`Bad FEN: `+e);for(let e=0;e<8;e++){let t=0;for(let n of i[e])if(n>=`1`&&n<=`8`)t+=Number(n);else{let i=n.toLowerCase();r[n6(t,7-e)]={type:i,color:n===i?`b`:`w`},t++}}let a=n[2]??`-`;return{board:r,turn:n[1]??`w`,castling:{wk:a.includes(`K`),wq:a.includes(`Q`),bk:a.includes(`k`),bq:a.includes(`q`)},ep:n[3]&&n[3]!==`-`?(t=n[3],n6(t.charCodeAt(0)-97,t.charCodeAt(1)-49)):-1,halfmove:Number(n[4]??0),fullmove:Number(n[5]??1)}}function d6(e){let t=``;for(let n=7;n>=0;n--){let r=0;for(let i=0;i<8;i++){let a=e[n6(i,n)];a?(r&&(t+=r),r=0,t+=a.color===`w`?a.type.toUpperCase():a.type):r++}r&&(t+=r),n>0&&(t+=`/`)}return t}function f6(e,t,n){let r=e6(t),i=t6(t),a=n===`w`?i-1:i+1;if(a>=0&&a<8)for(let t of[-1,1]){let i=r+t;if(i<0||i>7)continue;let o=e[n6(i,a)];if(o&&o.color===n&&o.type===`p`)return!0}for(let[t,a]of a6){let o=r+t,s=i+a;if(o<0||o>7||s<0||s>7)continue;let c=e[n6(o,s)];if(c&&c.color===n&&c.type===`n`)return!0}for(let[t,a]of o6){let o=r+t,s=i+a;if(o<0||o>7||s<0||s>7)continue;let c=e[n6(o,s)];if(c&&c.color===n&&c.type===`k`)return!0}for(let[t,a]of s6){let o=r+t,s=i+a;for(;o>=0&&o<8&&s>=0&&s<8;){let r=e[n6(o,s)];if(r){if(r.color===n&&(r.type===`b`||r.type===`q`))return!0;break}o+=t,s+=a}}for(let[t,a]of c6){let o=r+t,s=i+a;for(;o>=0&&o<8&&s>=0&&s<8;){let r=e[n6(o,s)];if(r){if(r.color===n&&(r.type===`r`||r.type===`q`))return!0;break}o+=t,s+=a}}return!1}function p6(e,t){for(let n=0;n<64;n++){let r=e[n];if(r&&r.type===`k`&&r.color===t)return n}return-1}function m6(e,t=e.turn){let n=p6(e.board,t);return n>=0&&f6(e.board,n,r6(t))}function h6(e){let t=[],{board:n,turn:r}=e,i=r6(r);for(let a=0;a<64;a++){let o=n[a];if(!o||o.color!==r)continue;let s=e6(a),c=t6(a),l={from:a,piece:o.type,color:r};if(o.type===`p`){let a=r===`w`?1:-1,o=r===`w`?1:6,u=r===`w`?7:0,d=(e,n)=>{if(t6(e)===u)for(let r of l6)t.push({...l,to:e,...n,promotion:r});else t.push({...l,to:e,...n})},f=n6(s,c+a);if(!n[f]&&(d(f,{}),c===o)){let e=n6(s,c+2*a);n[e]||t.push({...l,to:e,doublePush:!0})}for(let r of[-1,1]){let o=s+r;if(o<0||o>7)continue;let u=n6(o,c+a),f=n[u];f&&f.color===i?d(u,{captured:f.type,capturedSquare:u}):u===e.ep&&t.push({...l,to:u,captured:`p`,capturedSquare:n6(o,c),enPassant:!0})}continue}let u=(e,r)=>{for(let[a,o]of e){let e=s+a,u=c+o;for(;e>=0&&e<8&&u>=0&&u<8;){let s=n6(e,u),c=n[s];if(!c)t.push({...l,to:s});else{c.color===i&&t.push({...l,to:s,captured:c.type,capturedSquare:s});break}if(!r)break;e+=a,u+=o}}};if(o.type===`n`)u(a6,!1);else if(o.type===`b`)u(s6,!0);else if(o.type===`r`)u(c6,!0);else if(o.type===`q`)u(s6,!0),u(c6,!0);else{u(o6,!1);let o=r===`w`?4:60;if(a===o&&!f6(n,o,i)){let a=r===`w`?e.castling.wk:e.castling.bk,s=r===`w`?e.castling.wq:e.castling.bq,c=n[o+3],u=n[o-4];a&&c&&c.type===`r`&&c.color===r&&!n[o+1]&&!n[o+2]&&!f6(n,o+1,i)&&!f6(n,o+2,i)&&t.push({...l,to:o+2,castle:`k`,rookFrom:o+3,rookTo:o+1}),!s||!u||u.type!==`r`||u.color!==r||n[o-1]||n[o-2]||n[o-3]||f6(n,o-1,i)||f6(n,o-2,i)||t.push({...l,to:o-2,castle:`q`,rookFrom:o-4,rookTo:o-1})}}}return t}function g6(e,t){let n=e.board.slice(),r=n[t.from];n[t.from]=null,t.capturedSquare!==void 0&&(n[t.capturedSquare]=null),n[t.to]=t.promotion?{type:t.promotion,color:r.color}:r,t.castle&&(n[t.rookTo]=n[t.rookFrom],n[t.rookFrom]=null);let i={...e.castling},a=e=>{e===4?i.wk=i.wq=!1:e===60?i.bk=i.bq=!1:e===0?i.wq=!1:e===7?i.wk=!1:e===56?i.bq=!1:e===63&&(i.bk=!1)};return a(t.from),a(t.to),{board:n,turn:r6(e.turn),castling:i,ep:t.doublePush?t.from+t.to>>1:-1,halfmove:t.piece===`p`||t.captured?0:e.halfmove+1,fullmove:e.fullmove+ +(e.turn===`b`)}}function _6(e){let t=[];for(let n of h6(e)){let r=g6(e,n),i=p6(r.board,e.turn);(i<0||!f6(r.board,i,r.turn))&&t.push(n)}return t}function v6(e){let t=[];for(let n=0;n<64;n++){let r=e[n];if(r&&r.type!==`k`){if(r.type===`p`||r.type===`r`||r.type===`q`)return!1;t.push({type:r.type,square:n})}}if(t.length<=1)return!0;if(t.every(e=>e.type===`b`)){let e=e6(t[0].square)+t6(t[0].square)&1;return t.every(t=>(e6(t.square)+t6(t.square)&1)===e)}return!1}function y6(e,t=_6(e)){var n;let r=e.ep>=0&&t.some(e=>e.enPassant)?i6(e.ep):`-`;return`${d6(e.board)} ${e.turn} ${((n=e.castling).wk?`K`:``)+(n.wq?`Q`:``)+(n.bk?`k`:``)+(n.bq?`q`:``)||`-`} ${r}`}function b6(e,t,n=_6(e)){let r;if(t.castle)r=t.castle===`k`?`O-O`:`O-O-O`;else if(t.piece===`p`)r=(t.captured?`abcdefgh`[e6(t.from)]+`x`:``)+i6(t.to),t.promotion&&(r+=`=`+t.promotion.toUpperCase());else{let e=n.filter(e=>e.piece===t.piece&&e.to===t.to&&e.from!==t.from),i=``;if(e.length){let n=e.some(e=>e6(e.from)===e6(t.from)),r=e.some(e=>t6(e.from)===t6(t.from));i=n?r?i6(t.from):String(t6(t.from)+1):`abcdefgh`[e6(t.from)]}r=t.piece.toUpperCase()+i+(t.captured?`x`:``)+i6(t.to)}let i=g6(e,t);return m6(i)&&(r+=_6(i).length?`+`:`#`),r}var x6=class{state;history=[];keys=[];cachedMoves=null;constructor(e=E3){this.state=u6(e),this.keys.push(y6(this.state,this.moves()))}moves(){return this.cachedMoves||=_6(this.state),this.cachedMoves}movesFrom(e){return this.moves().filter(t=>t.from===e)}find(e,t,n){return this.moves().find(r=>r.from===e&&r.to===t&&(r.promotion??void 0)===(n??void 0))}play(e){let t=this.moves(),n=t.find(t=>t.from===e.from&&t.to===e.to&&t.promotion===e.promotion);if(!n)throw Error(`Illegal move ${i6(e.from)}${i6(e.to)}`);let r={move:n,san:b6(this.state,n,t),before:this.state};return this.state=g6(this.state,n),this.cachedMoves=null,this.history.push(r),this.keys.push(y6(this.state,this.moves())),r}undo(){let e=this.history.pop();if(e)return this.state=e.before,this.cachedMoves=null,this.keys.pop(),e}status(){let e=this.moves(),t=m6(this.state),n=this.state.turn;if(e.length===0)return t?{turn:n,check:t,checkmate:!0,draw:null,over:!0,winner:r6(n)}:{turn:n,check:t,checkmate:!1,draw:`stalemate`,over:!0,winner:null};let r=null,i=this.keys[this.keys.length-1];return v6(this.state.board)?r=`insufficient`:this.keys.filter(e=>e===i).length>=3?r=`threefold`:this.state.halfmove>=100&&(r=`fifty-move`),{turn:n,check:t,checkmate:!1,draw:r,over:r!==null,winner:null}}},S6=new af(1,1).rotateX(-Math.PI/2),C6=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uRing;
uniform float uTime;
varying vec2 vUv;
void main() {
  float d = length(vUv * 2.0 - 1.0);
  // Soft contact shadow in the middle, a thin faction-coloured ring around it.
  float shadow = (1.0 - smoothstep(0.0, 0.78, d)) * 0.62;
  float ring = (1.0 - smoothstep(0.0, 0.035, abs(d - 0.8))) * uRing;
  float halo = (1.0 - smoothstep(0.3, 0.95, d)) * 0.16 * uRing;
  vec3 col = uColor * (ring * (1.6 + 0.5 * sin(uTime * 2.0)) + halo);
  gl_FragColor = vec4(col * uOpacity, shadow * uOpacity);
}
`,w6=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,T6=new mr,E6=class{root=new _i;rig;u;fx=new l3;def;type;color;setId;glow;square=-1;home=new z;facing=0;alive=!0;ground=1;ringBoost=0;blob;blobU;constructor(e,t,n,r,i){this.def=e,this.rig=e.rig,this.u=e.uniforms,this.type=t,this.color=n,this.setId=r,this.glow=new V(i),this.root.add(this.rig.root),this.blobU={uColor:{value:this.glow.clone()},uOpacity:{value:1},uRing:{value:1},uTime:{value:0}},this.blob=new H(S6,new bf({uniforms:this.blobU,vertexShader:w6,fragmentShader:C6,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,blending:5,blendEquation:100,blendSrc:201,blendDst:205}));let a=Math.max(.72,Math.min(1.02,this.rig.radius*2.3));this.blob.scale.set(a,1,a),this.blob.position.y=.008,this.blob.renderOrder=4,this.root.add(this.blob)}get height(){return this.rig.height}n(e){return this.rig.n(e)}clip(e){return this.def.clips[e]}begin(e,t){this.rig.reset();let n=this.rig.root;n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.setScalar(1),this.fx.begin();let r=this.u;r.uTime.value=e,r.uDissolve.value=0,r.uDissolveDir.value=0,r.uHit.value=0,r.uGlow.value=1,r.uFade.value=1,r.uWash.value.set(0,0,0,0),this.ground=1,this.ringBoost=0,this.root.position.copy(this.home),this.root.rotation.set(0,this.facing,0),this.root.scale.setScalar(1),this.root.visible=this.alive,this.alive&&this.def.clips.idle.apply(this,e,nb(this,e,t))}end(e){if(!this.root.visible)return;this.def.tick?.(this,e),this.u.uDissolveSpan.value.set(this.root.position.y,this.root.position.y+this.rig.height*this.root.scale.y);let t=this.ground*(1-this.u.uDissolve.value);this.blob.visible=t>.01,this.blobU.uOpacity.value=t,this.blobU.uRing.value=1+this.ringBoost*2.5,this.blobU.uTime.value=e,this.blob.position.y=.008-this.root.position.y}place(e,t=0){this.root.position.set(e.x,t,e.z)}faceDir(e,t=1){if(e.x*e.x+e.z*e.z<1e-8)return;let n=Math.atan2(e.x,e.z)-this.facing;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;this.root.rotation.y=this.facing+n*t}worldOf(e,t,n){let r=this.rig.n(e);return this.root.updateMatrixWorld(!0),n?t.copy(n).applyMatrix4(r.matrixWorld):t.setFromMatrixPosition(r.matrixWorld)}worldPoint(e,t,n,r){return T6.compose(this.root.position,this.root.quaternion,this.root.scale),r.set(e,t,n).applyMatrix4(T6)}localDir(e,t){return t.copy(e).applyAxisAngle(gi.DEFAULT_UP,-this.root.rotation.y)}dispose(){this.fx.dispose(),this.root.removeFromParent(),this.root.traverse(e=>{let t=e;t.isMesh&&t.geometry!==S6&&t.geometry.dispose();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n?.dispose()})}};new z;var eb=new z(0,0,1),tb=()=>{};function nb(e,t,n){return{time:t,from:e.home,to:e.home,target:e.home,dir:eb,dist:0,stage:n,cue:tb}}function rb(e,t,n,r=tb){return{time:t,from:e.home,to:e.home,target:e.home,dir:eb,dist:0,stage:n,cue:r}}new z(0,1,0);var ib=new z,ab=new z,ob=new yn;function sb(e,t,n,r=0){e.root.position.set(t.from.x+(t.to.x-t.from.x)*n,r,t.from.z+(t.to.z-t.from.z)*n)}function cb(e,t,n,r,i=0){e.root.position.set(t.x+(n.x-t.x)*r,i,t.z+(n.z-t.z)*r)}function lb(e,t){return t.set(e.to.x-e.from.x,0,e.to.z-e.from.z),t.lengthSq()<1e-6?t.copy(e.dir):t.normalize()}function ub(e,t,n){Math.abs(n)<1e-5||(e.localDir(t,ib),ab.set(ib.z,0,-ib.x),ab.lengthSq()<1e-8||(ob.setFromAxisAngle(ab.normalize(),n),e.rig.root.quaternion.premultiply(ob)))}function db(e,t,n,r=1){let i=n.kill;if(!i)return;let a=i.power*r;e.u.uHit.value=Math.max(e.u.uHit.value,Q(t,0,9)*(.7+a));let o=d4(t,0,16,7);ub(e,i.dir,(.22+.3*a)*(Q(t,0,5)*.6+o*.5)),e.root.position.addScaledVector(i.dir,.1*a*Q(t,0,4))}function fb(e,t,n,r){let i=n.kill,a=Y(t,r.at,r.at+r.dur);if(e.u.uDissolve.value=Math.max(e.u.uDissolve.value,n4(a)),e.u.uDissolveDir.value=r.dir??0,i){e.u.uDissolveColor.value.copy(i.color);let n=e4(Y(t,0,r.at+r.dur*.5))*.55;e.u.uWash.value.set(i.color.r*.12,i.color.g*.12,i.color.b*.12,n)}e.u.uGlow.value*=1-.85*Y(t,r.at*.5,r.at+r.dur*.6)}function pb(e){let t=e.kill;return t?{pierce:.7,slash:.9,blast:1.6,beam:.6,crush:1.2,arcane:.45}[t.kind]*(.6+.8*t.power):1}function mb(e,t){return typeof e==`number`?e:e(t)}var hb=new z;function gb(e,t,n,r,i){let a=i.from??r.from,o=i.to??r.to,s=a4(e4(t/n),1.5);cb(e,a,o,s),hb.set(o.x-a.x,0,o.z-a.z);let c=hb.length();c>1e-4&&e.faceDir(hb,X(t,0,.3)*(1-X(t,n-.3,n)));let l=Math.max(1,Math.round(c*i.cyclesPerUnit)),u=s*l,d=Z(t,0,n,.12,.12);if(i.legs.forEach((t,n)=>{let r=((u+i.offsets[n])%1+1)%1,a=0,o;if(r<.4){let e=r/.4;a=Math.sin(e*Math.PI),o=-1+2*n4(e)}else o=1-2*(r-.4)/.6;let s=e.n(t);s.position.y+=a*i.lift*d,s.rotation.x-=o*i.swing*d}),i.body){let t=e.n(i.body);t.position.y+=Math.abs(Math.sin(u*Math.PI*2))*(i.bob??0)*d,t.rotation.z+=Math.sin(u*Math.PI*2)*(i.sway??0)*d}if(i.shake&&r.stage.shake(i.shake*Math.abs(Math.cos(u*Math.PI*2))**10*d),i.sound)for(let e=0;e<l*2;e++)r.cue(n*(e+.5)/(l*2),i.sound,.6);return s}var _b={board:{style:`abyss`,light:8231584,dark:465442,inlay:3536338,inlayGlow:1,roughness:[.35,.2],metalness:[.1,.4]},sky:{zenith:1290,horizon:204330,glow:747126},rim:{color:3135176,intensity:.65},ground:201242,buildBackdrop(e){let t=new Sf({color:667178,roughness:.5,emissive:678480,emissiveIntensity:.35}),n=new nc({color:new V(.4,2.6,2.2)}),r=new nc({color:new V(2.6,.6,1.4)}),i=[];for(let a=0;a<26;a++){let o=a<8,s=-1.3+a/25*2.6+Math.sin(a*4.7)*.07,c=o?7.5+a%4*2.4:18+a*9.7%44,l=o?7+a*3.1%6:12+a*5.9%22,u=Math.sin(a*2.9)*(o?.8:2.2),d=new _i,f=new H(G([[0,-1.4,0],[u*.5,l*.35,.3],[-u*.4,l*.7,-.3],[u,l,.2]],e=>(o?.28:.7)*(1-e*.9)+.03,20,6),t);f.castShadow=o,d.add(f);for(let e=0;e<(o?5:3);e++){let t=.25+e/5*.7,i=new H(new lf(o?.09:.2,8,6),(a+e)%4==0?r:n);i.position.set(u*t*.6+Math.sin(e*2.2)*.5,l*t,Math.cos(e*1.7)*.5),d.add(i)}d.position.set(Math.sin(s)*c*(o?(a%2?1:-1)*.9:1),0,o?5.5+a%4*2.2:Math.cos(s)*c),o&&(d.position.x=(a%2?1:-1)*(6+a%4*1.6)),e.add(d),i.push({g:d,ph:a*1.7})}let a=new nc({color:137248,fog:!1}),o=new _i,s=new H(new lf(1,24,16),a);s.scale.set(26,7,7);let c=new H(new gl(5,20,12),a);c.rotation.z=Math.PI/2,c.position.x=30,c.scale.set(1,1,.4);let l=new H(new gl(9,5,3),a);l.rotation.z=-Math.PI/2,l.position.x=41,l.scale.set(1,1,.15),o.add(s,c,l);let u=new nc({color:new V(.2,1.4,1.2),fog:!1});for(let e=0;e<14;e++){let t=new H(new lf(.45,6,5),u);t.position.set(-22+e*3.6,-1.5+Math.sin(e*1.9)*2.5,6.6),o.add(t)}e.add(o);let d=new nc({color:new V(.04,.2,.22),transparent:!0,opacity:.07,blending:2,depthWrite:!1,side:2,fog:!1});for(let t=0;t<5;t++){let n=new H(new hl(1+t*.4,4+t*1.2,60,14,1,!0),d);n.position.set(-22+t*11,26,20+t*7%12),n.rotation.set(.2,0,.12-t*.07),n.renderOrder=-4,e.add(n)}let f=new b4({count:420,life:16,loop:!0,radius:20,radiusScale:[1.2,.7,.9],dir:[.15,-1,0],spread:.15,speed:[.15,.5],size:[.07,.07],color:0xbfe8e4,color2:7321792,intensity:.9,turbulence:.5,turbFreq:.2}),p=new b4({count:90,life:9,loop:!0,radius:15,radiusScale:[1.2,.2,.7],dir:[0,1,0],spread:.1,speed:[.8,1.8],size:[.12,.08],color:0x9ff5ea,color2:3536338,intensity:1.2,turbulence:.4});e.add(f,p);let m=new z;return t=>{for(let e of i)e.g.rotation.z=Math.sin(t*.35+e.ph)*.05;let n=t*.012%1*2-1;o.position.set(n*150,34+Math.sin(t*.1)*3,120),o.rotation.y=.2,e.localToWorld(m.set(0,9,10)),f.play(t,m),e.localToWorld(m.set(0,0,11)),p.play(t,m)}}},vb=new z,yb=new yn,bb=new z,xb=class{root=new _i;nodes={};rest=[];debris=[];height=1;radius=.3;n(e){let t=this.nodes[e];if(!t)throw Error(`Rig has no node "${e}"`);return t}capture(e){this.root.updateMatrixWorld(!0),this.rest=[],this.root.traverse(e=>{e!==this.root&&e.userData.rigNode&&this.rest.push({node:e,p:e.position.clone(),q:e.quaternion.clone(),s:e.scale.clone()})});let t=new mr().copy(this.root.matrixWorld).invert();this.debris=e.map((e,n)=>{let r=this.n(e),i=new z().setFromMatrixPosition(r.matrixWorld).applyMatrix4(t),a=new ma().setFromObject(r),o=Number.isFinite(a.min.y)?a.min.y:i.y;return{node:r,at:i,seed:n*7.13+1.7,drop:Math.max(0,o-.02)}});let n=new ma().setFromObject(this.root);Number.isFinite(n.max.y)&&(this.height=n.max.y,this.radius=Math.max(Math.abs(n.min.x),Math.abs(n.max.x),Math.abs(n.min.z),Math.abs(n.max.z)))}reset(){for(let e of this.rest)e.node.position.copy(e.p),e.node.quaternion.copy(e.q),e.node.scale.copy(e.s),e.node.visible=!0}scatter(e,t={}){if(e<=0)return;let n=t.gravity??9.8,r=t.force??2.2,i=t.burst??.6,a=t.lift??1,o=t.spin??6;for(let s of this.debris){let c=l4(s.seed),l=l4(s.seed+1.1),u=l4(s.seed+2.3),d=l4(s.seed+3.7),f=e-(t.stagger??0)*d;if(f<=0)continue;vb.set(s.at.x,0,s.at.z),vb.lengthSq()<4e-4&&vb.set(c-.5,0,l-.5),vb.normalize().multiplyScalar(r*i*(.5+l)),t.dir&&vb.addScaledVector(t.dir,r*(.45+.9*c));let p=r*a*(.55+.9*u),m=(p+Math.sqrt(p*p+2*n*s.drop))/n,h=Math.min(f,m),g=vb.x*h,_=vb.z*h,v=p*h-.5*n*h*h,y=h;if(f>m){let e=f-m,t=.16+.1*d,n=(1-Math.exp(-e*5))/5;g+=vb.x*n*.6,_+=vb.z*n*.6,v=-s.drop+(e<t?Math.sin(e/t*Math.PI)*.07*(.5+c)*Math.min(1,r/2):0),y=m+Math.min(e,t)*.5}s.node.position.x+=g,s.node.position.y+=v,s.node.position.z+=_,bb.set(c-.5,l-.5,u-.5).normalize(),yb.setFromAxisAngle(bb,y*o*(.5+d)),s.node.quaternion.premultiply(yb)}}},Sb=class{rig=new xb;pending=new Map;debrisNames=[];node(e,t,n=[0,0,0],r){let i=new _i;return i.name=e,i.userData.rigNode=!0,i.position.set(...n),r&&i.rotation.set(...r),(t?this.rig.n(t):this.rig.root).add(i),this.rig.nodes[e]=i,i}add(e,t,n,r,i,a){let o=this.rig.n(e),s=this.pending.get(o);s||this.pending.set(o,s=new Map);let c=s.get(t);c||s.set(t,c=[]);for(let e of Array.isArray(n)?n:[n])c.push(r||i||a!==void 0?c2(e,r,i,a):e);return this}attach(e,t){return this.rig.n(e).add(t),this}debris(...e){return this.debrisNames.push(...e),this}build(){for(let[e,t]of this.pending)for(let[n,r]of t){let t=new H(d2(r),n),i=n.isMeshStandardMaterial===!0;t.castShadow=i,t.receiveShadow=i,i||(t.renderOrder=10),e.add(t)}return this.pending.clear(),this.rig.capture(this.debrisNames),this.rig}},Cb=[{shell:1061951,speck:4188368,flesh:0xe6bcd2,coral:0xf2786c,glow:3536338,hot:0xe6fffb,deep:688026,lure:0xff6fb5},{shell:3412540,speck:0xff7ae0,flesh:0xe9d2b8,coral:9071858,glow:0xff5fd0,hot:0xffeafb,deep:9050778,lure:0xffc04a}];function wb(e,t){let n=Cb[t],r=by(e,{color:n.shell,roughness:.3,metalness:.25,clearcoat:1,clearcoatRoughness:.1,pattern:`shell`,accent:n.speck,accentGlow:1.5,rim:n.glow,rimStrength:.7,rimPower:2.6,envMapIntensity:1.3});return r.iridescence=.9,r.iridescenceIOR=1.6,{c:n,shell:r,flesh:by(e,{color:n.flesh,roughness:.42,clearcoat:.7,clearcoatRoughness:.25,rim:n.lure,rimStrength:.55,rimPower:2.4}),coral:by(e,{color:n.coral,roughness:.7,pattern:`bone`,accent:4854816,rim:n.lure,rimStrength:.4}),dark:by(e,{color:264976,roughness:.5,clearcoat:.6,rim:n.glow,rimStrength:.3}),jelly:Ey(e,{kind:`jelly`,color:n.glow,color2:n.deep,intensity:1.5,scale:1}),organ:Ey(e,{kind:`jelly`,color:n.lure,color2:n.glow,intensity:1.6,scale:.5}),tendril:Ey(e,{kind:`tendril`,color:n.glow,color2:n.deep,intensity:1.6,sway:.07}),frill:Ey(e,{kind:`tendril`,color:n.lure,color2:n.deep,intensity:1.5,sway:.1,scale:.6}),core:Ey(e,{kind:`core`,color:n.glow,color2:n.hot,intensity:5}),lure:Ey(e,{kind:`core`,color:n.lure,color2:n.hot,intensity:4.5}),glow:new V(n.glow)}}function Tb(e,t,n,r=14,i=5){let a=G(e,t,r,i),o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setY(e,n);return a}function Eb(e,t,n,r,i,a=0){let o=[];for(let s=0;s<e;s++){let c=s/e*Math.PI*2+a,l=r*(.75+.5*Math.abs(Math.sin(s*2.7+a))),u=Math.sin(c),d=Math.cos(c);o.push(Tb([[u*t,0,d*t],[u*(t+n)*.5,-l*.5,d*(t+n)*.5],[u*n,-l,d*n]],e=>i*(1-.7*e),(s*.37+a)%1))}return o}function e8(e,t,n,r){for(let i of[e.tendril,e.frill])i.uniforms.uPush.value.set(t,n,r)}var t8=new z,n8=new z;function r8(e,t,n,r,i){let a=n.kill,o=e.fx,s=i.size??1;db(e,t,n,1.1),e.rig.scatter(t-(i.breakAt??i.pop*.7),{dir:e.localDir(a.dir,t8),force:(i.force??.8)*pb(n),burst:.5,lift:.5,spin:1.6,gravity:2.2,stagger:.5});let c=Math.sin(t*37)*Math.sin(t*13)>-.3?1:.15;e.u.uGlow.value=(1-Y(t,0,i.pop))*c+2.5*Q(t,i.pop,6),e.u.uFade.value=1-.75*Y(t,i.pop*.5,i.pop+.4),e8(r,0,-.12*Y(t,0,i.pop),0);let l=i.core;o.burst(`aBubbles`,{count:70+60*s,life:2.2,emit:.9,radius:.25*s,dir:[0,1,0],spread:.25,speed:[.5,2],gravity:[0,1.2,0],size:[.09,.05],color:r.c.hot,color2:r.c.glow,intensity:1.6,turbulence:.25}).play(t-i.pop*.4,l),o.burst(`aMotes`,{count:120+120*s,life:1.5,radius:.15*s,spread:1,speed:[.6,2.6+s],drag:2.6,size:[.08,.012],color:r.c.hot,color2:a.color,intensity:3.5,shape:`spark`}).play(t-i.pop,l),o.glow(`aLast`,{color:r.c.glow,intensity:1.8}).show(l,(.5+s)*Z(t,i.pop-.25,i.pop+.5,.25,.4),Z(t,i.pop-.25,i.pop+.5,.25,.4)),o.ground(`aRing`,{kind:`ring`,color:a.color,color2:r.c.hot,intensity:2.5}).show(t,n8.copy(e.root.position).setY(0),1.3+s,Y(t,i.pop,i.pop+.6),1-Y(t,i.pop,i.pop+.6)),n.stage.light(2,l,a.color,16*s*Q(t,i.pop,5),5+s),fb(e,t,n,{at:i.pop+.1,dur:1.3,dir:1}),n.cue(.02,`squelch`,.5+.3*s),n.cue(i.pop,`pop`,.4+.3*s)}var i8=new z,a8=new z,o8=new z,s8=new z;function c8(e){let t=my(),n=wb(t,e),r=new Sb;r.node(`hover`,null),r.node(`mantle`,`hover`,[0,.68,0]),r.add(`mantle`,n.shell,n2([[.12,0],[.155,.1],[.13,.38],[.07,.62],[.004,.8]],28,!0),void 0,void 0,[1,1,.85]);for(let e=0;e<4;e++)r.add(`mantle`,n.organ,J(.15-e*.03,.007,28,6),[0,.12+e*.15,0],[Math.PI/2,0,0],[1,.85,1]);r.add(`mantle`,n.lure,q(.02,8,6),[0,.81,0]);for(let[e,t]of[[`finL`,1],[`finR`,-1]])r.node(e,`mantle`,[t*.09,.5,0]),r.add(e,n.flesh,W([[0,.2],[.2,.02],[.17,-.1],[0,-.14]],.014,.005),void 0,void 0,[t,1,1]),r.add(e,n.organ,W([[.02,.14],[.17,.02],[.15,-.06],[.02,-.1]],.018,.001),void 0,void 0,[t,1,1]);r.node(`head`,`hover`,[0,.62,0]),r.add(`head`,n.flesh,q(1,22,14),void 0,void 0,[.125,.1,.12]);for(let e of[-1,1])r.add(`head`,n.core,q(.045,14,10),[e*.095,0,.055]),r.add(`head`,n.dark,W([[-.03,-.006],[.03,-.006],[.02,.006],[-.02,.006]],.01,.002),[e*.118,0,.082],[0,e*.9,0]);r.node(`arms`,`hover`,[0,.56,0]),r.add(`arms`,n.tendril,Eb(8,.08,.17,.46,.026,.2)),r.add(`arms`,n.frill,Eb(8,.06,.1,.3,.014,.6)),r.node(`feelers`,`hover`,[0,.56,.04]);for(let e of[-1,1])r.add(`feelers`,n.frill,Tb([[e*.06,0,0],[e*.2,-.16,.08],[e*.24,-.4,.04],[e*.2,-.6,.1]],e=>.016+.02*e**6,e*.3+.4,20,6));r.debris(`mantle`,`arms`,`feelers`);let i=r.build(),a=n.glow,o=(e,t,n=1)=>{e.n(`finL`).rotation.y=Math.sin(t*3.2)*.5*n,e.n(`finR`).rotation.y=-Math.sin(t*3.2+.6)*.5*n},s=(e,t)=>{let r=e.home.x*.9;e.n(`hover`).position.y=.06+Math.sin(t*1.1+r)*.035;let i=.5+.5*Math.sin(t*1.6+r);e.n(`mantle`).scale.set(1+.05*i,1-.03*i,1+.05*i),e.n(`mantle`).rotation.x=Math.sin(t*.6+r)*.04,e.n(`head`).rotation.y=Math.sin(t*.35+r)*.3,o(e,t+r),e.u.uGlow.value=.9+.25*Math.sin(t*.9+r),e8(n,0,0,0)},c={ready:.8,fire:.9,leave:2.2,dur:3.1},l=e=>.12+e*.035;return{rig:i,uniforms:t,attack:{kind:`arcane`,power:.55,impact:e=>c.fire+l(e.dist)},clips:{idle:{duration:9,apply:s},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));e.n(`hover`).position.y+=.12*n,e.n(`feelers`).rotation.x=-.6*n,o(e,e.u.uTime.value,2),e.u.uGlow.value=1.3+.7*Math.sin(t*9),e.ringBoost=n}},move:{duration:e=>.5+e.dist*.15,apply(e,t,r){let i=.5+r.dist*.15,s=s4(t,0,i);sb(e,r,a4(Y(t,0,i),2.6)),lb(r,s8),e.faceDir(s8,Z(t,0,i,.12,.18)),ub(e,s8,1.05*s),e.n(`hover`).position.y+=.2*s,e.n(`mantle`).scale.set(1-.12*s,1+.12*s,1-.12*s),e8(n,0,-.16*s,0),o(e,t,.3),e.fx.burst(`jet`,{count:100,life:.9,emit:i,radius:.12,spread:1,speed:[.1,.6],gravity:[0,.8,0],size:[.08,.04],color:n.c.hot,color2:a,intensity:1.6}).play(t,i8.set(0,.6,0),{path:[r.from,r.to]}),r.cue(0,`pulse`)}},attack:{duration:c.dur,apply(e,t,r){let i=e.fx,s=r.stage,u=c.fire+l(r.dist);sb(e,r,a4(Y(t,c.leave,c.dur-.12),2.4)),e.faceDir(r.dir,X(t,0,.35)*(1-X(t,c.dur-.35,c.dur)));let d=s4(t,c.leave,c.dur-.12);ub(e,r.dir,+d);let f=X(t,.1,c.ready)*(1-X(t,u+.4,c.leave)),p=Q(t,c.fire,5);e.n(`arms`).rotation.x=-1.25*f,e.n(`feelers`).rotation.x=-1.45*f,e.n(`arms`).scale.setScalar(1+.2*f),e.n(`hover`).position.y+=.2*f+.2*d,e.n(`mantle`).scale.set(1+.16*f-.28*p,1-.06*f+.2*p,1+.16*f-.28*p),ub(e,r.dir,-.25*f+.2*p),e.u.uGlow.value=1+f*(.8+.9*Math.sin(t*38))+2*p,e8(n,0,-.14*d,0),o(e,t,1+2*f);let m=e.worldOf(`head`,i8,o8.set(0,-.04,.16)),h=a8.copy(r.target).setY(.7),g=Y(t,c.fire,u),_=t>=c.fire&&t<u+.25?1-Y(t,u,u+.25):0;i.beam(`ink`,{color:264202,color2:0,width:.26,intensity:1,taper:.4,additive:!1}).show(t,m,h,{opacity:_,head:Math.min(1,g+.03),tail:Math.max(0,g-.45)}),i.beam(`sheath`,{color:a,color2:n.c.hot,width:.4,intensity:1.6,taper:.5}).show(t,m,h,{opacity:_*.6,head:Math.min(1,g+.05),tail:Math.max(0,g-.5)}),i.burst(`gather`,{count:120,life:.6,emit:.6,radius:.9,shell:!0,speed:[0,.1],size:[.06,.01],color:n.c.lure,color2:a,intensity:3,shape:`spark`,attract:1}).play(t-.25,m,{attract:m}),i.burst(`cloud`,{count:110,life:2.2,emit:.35,radius:.3,spread:1,speed:[.3,1.6],drag:1.8,size:[.7,1.5],color:329996,color2:0,shape:`smoke`,opacity:.8}).play(t-u,h),i.burst(`cloudLight`,{count:200,life:1,radius:.2,spread:1,speed:[1,5],drag:2.6,size:[.08,.01],color:0xffffff,color2:a,intensity:4,shape:`spark`}).play(t-u,h),i.ground(`stain`,{kind:`ink`,color:530460}).show(t,r.target,1.15,Y(t,u,u+.4),+(t>u)*(1-X(t,c.dur-.7,c.dur))),s.light(0,h,a,26*Q(t,u,4),6),s.light(1,m,n.c.lure,8*f,4),s.shake(.2*p+.4*Q(t,u,6)),r.cue(.2,`croon`),r.cue(c.fire-.02,`inkjet`),r.cue(c.leave,`pulse`)}},hit:{duration:.5,apply(e,t,n){db(e,t,n),e.u.uGlow.value=1+1.5*Q(t,0,4)*(.5+.5*Math.sin(t*60)),e.n(`arms`).rotation.x=-.5*Q(t,0,5)}},death:{duration:2.5,apply(e,t,r){let i=X(t,.1,.9);ub(e,r.kill.dir,.9*i),e.n(`hover`).position.y-=.3*i,e.n(`mantle`).scale.set(1+.2*i,1-.25*i,1+.2*i);let a=e.worldOf(`head`,i8);e.fx.burst(`lastInk`,{count:80,life:2,emit:.3,radius:.2,spread:1,speed:[.3,1.3],drag:1.6,size:[.6,1.3],color:329996,color2:0,shape:`smoke`,opacity:.7}).play(t-.05,a),r8(e,t,r,n,{pop:.9,core:a,size:1.2}),r.cue(.04,`inkjet`,.6)}}}}}var l8=new z,u8=new z,d8=new z,f8=new z,p8=new z,m8=new z,h8={pos:new z,look:new z,blend:0},g8=[`ten0`,`ten1`,`ten2`,`ten3`],_8=[.55,-.55,1.5,-1.5],v8=[0,.56,.37],y8=e=>1+e.dist*.7;function b8(e){let t=my(),n=wb(t,e),r=new Sb;r.node(`body`,null);let i=new z(0,.9,-.44).normalize(),a=0;for(let e=0;e<7;e++){let t=.4*.78**e,o=[i.x*a,.52+i.y*a,-.02+i.z*a];r.add(`body`,n.shell,q(1,28,16),o,[-.45,0,0],[t,t*.62,t]),r.add(`body`,n.coral,J(t*.93,.014,30,6),[o[0],o[1]-t*.33*i.y,o[2]-t*.33*i.z],[Math.PI/2-.45,0,0]),e<5&&r.add(`body`,n.shell,f2(q(t*.13,8,6),9,t*.98,{start:e*.35}).map(e=>e.rotateX(-.45).translate(o[0],o[1],o[2]))),a+=t*.72}r.add(`body`,n.shell,K(.3,.09,.09),[i.x*a,.5+i.y*a,-.02+i.z*a],[-.45,0,0]),r.node(`crown`,`body`,[0,1.5,-.2]),r.add(`crown`,n.coral,J(.13,.022,30,8),void 0,[Math.PI/2,0,0]),r.add(`crown`,n.coral,f2(K(.2,.06,.035),7,.13,{tilt:.25})),r.add(`crown`,n.core,f2(q(.016,8,6),7,.15,{y:.03,start:Math.PI/7})),r.add(`crown`,n.coral,K(.42,.06,.06),[0,0,0]),r.add(`crown`,n.coral,_2(.2,.045,.045,.012),[0,.27,0]),r.add(`crown`,n.lure,q(.024,10,8),[0,.43,0]),r.node(`head`,`body`,[0,.5,.2]),r.add(`head`,n.flesh,q(1,24,16),void 0,void 0,[.24,.2,.22]),r.add(`head`,n.shell,W([[-.26,0],[.26,0],[.2,.2],[0,.3],[-.2,.2]],.06,.025),[0,.1,.1],[-.9,0,0]),r.add(`head`,n.tendril,Eb(12,.16,.3,.5,.02,.3).map(e=>e.translate(0,-.08,.06))),r.add(`head`,n.frill,Eb(7,.1,.2,.42,.03,.8).map(e=>e.translate(0,-.1,.1))),r.add(`head`,n.dark,J(.085,.022,24,8),[0,.06,.17]),g8.forEach((e,t)=>{r.node(e,`body`,[Math.sin(_8[t])*.14,.3,.16+Math.cos(_8[t])*.1],[0,_8[t],0]),r.add(e,n.flesh,G([[0,.1,-.05],[0,-.1,.18],[0,-.22,.42],[0,-.14,.6],[0,.04,.66],[0,.12,.6]],e=>.085-.068*e,28,9));for(let t=0;t<6;t++)r.add(e,n.lure,q(.014-t*.0012,6,5),[0,-.19-.02*Math.sin(t),.16+t*.075])}),r.node(`pearl`,null,v8),r.add(`pearl`,n.core,q(.078,20,14)),r.add(`pearl`,n.jelly,q(.094,20,14)),r.add(`pearl`,n.dark,W([[-.012,-.05],[.012,-.05],[.016,0],[.012,.05],[-.012,.05],[-.016,0]],.012,.003),[0,0,.075]),r.debris(`crown`);let o=r.build(),s=n.glow,c=n.c.hot,l=(e,t,n=0,r=1,i=[0,0,0,0])=>{g8.forEach((a,o)=>{let s=e.n(a),c=1-i[o];s.rotation.set(-.9*n*c+Math.sin(t*1.3+o*1.9)*.1*r*c+.25*i[o],_8[o]+Math.sin(t*.9+o*2.3)*.22*r*c,Math.sin(t*1.1+o)*.08*r*c),s.scale.set(1,1-.25*i[o],1+.15*n*c-.1*i[o])})},u=(e,t)=>{e.n(`body`).position.y=Math.sin(t*.7)*.014,e.n(`body`).rotation.z=Math.sin(t*.4)*.015,e.n(`head`).scale.setScalar(1+.03*Math.sin(t*1.4)),l(e,t);let r=e.n(`pearl`);r.position.x+=Math.sin(t*.6)*.012,r.position.y+=Math.sin(t*.7)*.014+Math.sin(t*.43)*.006,r.rotation.y=Math.sin(t*.5)*.5,e8(n,0,0,0)},d=(e,t)=>e.fx.custom(`grab`+t,()=>{let e=new _i,t=new H(G([[0,-.4,0],[.05,.4,0],[-.04,.95,0],[0,1.45,0],[0,1.75,0]],e=>.13-.105*e,30,10),n.flesh);t.castShadow=!0,e.add(t);for(let t=0;t<9;t++){let r=new H(q(.02-t*.0014,6,5),n.lure);r.position.set(0,.2+t*.16,.1-t*.009),e.add(r)}return e}),f=(e,t,n,r,i,a)=>{m8.set(a.x-i.x,0,a.z-i.z);let o=m8.length(),s=Math.max(2,Math.round(o*2)),c=e4(t/n)*s,u=(Math.floor(c)+a4(c-Math.floor(c),2.6))/s;cb(e,i,a,Math.min(1,u)),o>1e-4&&e.faceDir(m8,X(t,0,.35)*(1-X(t,n-.35,n)));let d=Z(t,0,n,.15,.15),f=Math.sin((c-Math.floor(c))*Math.PI);l(e,r.time,.35*f*d,1+d),e.n(`body`).rotation.x=.07*f*d,e.n(`body`).position.y+=.03*f*d,r.stage.shake(.08*(1-f)**8*d);for(let e=0;e<s;e++)r.cue(n*(e+.6)/s,`heave`,.6)},p={plunge:.5,erupt:1.3,squeeze:2,drag:2.3,shut:3.2,move:3.9},m={thrash:1.5,limp:3.2,sink:5.6,dur:8.8},h=new z(0,.085,0);return{rig:o,uniforms:t,attack:{kind:`crush`,power:1,impact:()=>p.squeeze,hits:()=>[p.erupt+.15]},clips:{idle:{duration:12,apply:u},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.5));l(e,e.u.uTime.value,.45*n,1.5),e.n(`pearl`).scale.setScalar(1+.2*n),e.u.uGlow.value=1+.8*n,e.ringBoost=n}},move:{duration:y8,apply(e,t,n){f(e,t,y8(n),n,n.from,n.to)}},threat:{duration:1.5,apply(e,t,n){let r=Z(t,0,1.5,.12,.6);l(e,e.u.uTime.value*3,.95*r,1+2*r),e.n(`body`).rotation.x=-.08*r,e.n(`pearl`).scale.setScalar(1+.35*r*(.7+.3*Math.sin(t*40))),e.u.uGlow.value=1+r*(.9+.5*Math.sin(t*36)),e.u.uWash.value.set(.7,.05,.1,.22*r),n.stage.shake(.18*Q(t,.12,5))}},attack:{duration:e=>p.move+y8(e),apply(e,t,r){let i=e.fx,a=r.stage,o=r.target;if(t<p.move){e.place(r.from),e.faceDir(r.dir,X(t,0,.45));let n=X(t,.15,p.plunge+.3)*(1-X(t,p.shut,p.move));l(e,r.time,-.5*n,1-.7*n),g8.forEach(t=>e.n(t).position.y-=.22*n),e.n(`body`).rotation.x=.1*n,e.n(`pearl`).scale.setScalar(1+.3*n+.3*Q(t,p.squeeze,4))}else f(e,t-p.move,y8(r),r,r.from,r.to),t-p.move<.35&&e.faceDir(r.dir,1);e.u.uGlow.value=1+1.2*Z(t,.2,p.shut,.5,.5)+2*Q(t,p.squeeze,4),a.dim(.5*Z(t,.3,p.shut+.3,.7,.7));let u=c4(t,[[p.plunge,0],[p.erupt,1],[p.shut,1],[p.shut+.6,0]]);i.ground(`maw`,{kind:`pool`,color:s,intensity:2.2}).show(t,o,1.2,u,+(u>.01));let m=i4(Y(t,p.erupt,p.erupt+.3),2.5),h=X(t,p.erupt+.3,p.squeeze),g=r4(Y(t,p.drag,p.drag+.8),2);for(let n=0;n<4;n++){let r=d(e,n),a=n/4*Math.PI*2+Math.PI/4;t>=p.erupt&&t<p.drag+.85&&(r.visible=!0,r.position.set(o.x+Math.sin(a)*.5,-1.9*(1-m)-2.4*g,o.z+Math.cos(a)*.5),r.rotation.set(0,a+Math.PI,0),r.rotateX(.2*Math.sin(t*9+n)*(1-h)+.75*h),r.scale.set(1,.9+.1*m,1)),i.burst(`up`+n,{count:60,life:.9,radius:.12,dir:[0,1,0],spread:.5,speed:[1,5],gravity:[0,-6,0],size:[.09,.02],color:c,color2:s,intensity:2.6,shape:`spark`}).play(t-p.erupt,l8.set(o.x+Math.sin(a)*.5,.05,o.z+Math.cos(a)*.5))}let _=r.victim;if(_){let e=1-.22*X(t,p.squeeze-.2,p.squeeze+.1);_.root.scale.set(e,1,e),_.root.position.y=-2.4*g,_.ground=1-Y(t,p.plunge,p.erupt)}let v=u8.copy(o).setY(.7);i.burst(`crushBubbles`,{count:180,life:1.5,radius:.3,dir:[0,1,0],spread:.5,speed:[.8,3.6],gravity:[0,1.5,0],size:[.1,.05],color:c,color2:s,intensity:1.8,turbulence:.3}).play(t-p.squeeze,v),i.burst(`crushSparks`,{count:180,life:.7,radius:.25,spread:1,speed:[1,5],drag:3,size:[.08,.01],color:0xffffff,color2:s,intensity:4,shape:`spark`}).play(t-p.squeeze,v),i.burst(`gulp`,{count:240,life:1.1,radius:.5,radiusScale:[1,.1,1],dir:[0,1,0],spread:.5,speed:[1.5,6.5],gravity:[0,-6,0],size:[.1,.02],color:0xffffff,color2:s,intensity:3.2,shape:`spark`}).play(t-p.drag-.5,o),i.ground(`gulpRing`,{kind:`ring`,color:s,color2:0xffffff,intensity:3.2}).show(t,o,3.2,Y(t,p.drag+.5,p.drag+1.15),1-Y(t,p.drag+.5,p.drag+1.15)),i.ground(`crack`,{kind:`cracks`,color:s,color2:n.c.deep,intensity:2.4}).show(t,o,1.9,Y(t,p.erupt,p.erupt+.3),+(t>p.erupt)*(1-X(t,p.shut,p.move+.6))),a.light(0,v,s,18*Z(t,p.erupt,p.shut,.1,.5)+30*Q(t,p.squeeze,5),8),a.shake(.35*Z(t,p.plunge,p.erupt,.3,.05)+.9*Q(t,p.erupt,3.5)+.6*Q(t,p.squeeze,5)+.5*Q(t,p.drag+.5,4)),a.post.chroma+=.007*Q(t,p.erupt,3)+.006*Q(t,p.squeeze,4),a.post.zoomBlur=.35*Q(t,p.erupt,5),r.cue(.2,`rumble`),r.cue(p.erupt-.03,`erupt`),r.cue(p.squeeze-.05,`crush`),r.cue(p.drag+.4,`drag`,.8)},camera(e,t,n){let r=n.dir;if(p8.set(r.z,0,-r.x),t<p.erupt-.1){let i=Y(t,0,p.erupt);e.worldOf(`pearl`,h8.look),h8.pos.copy(n.from).addScaledVector(r,1.5-.2*i).addScaledVector(p8,1.9-.3*i).setY(.75+.1*i),h8.fov=36}else{let e=Y(t,p.erupt-.1,p.shut+.4);h8.pos.copy(n.target).addScaledVector(r,2.3+.5*e).addScaledVector(p8,-1.7).setY(.5+.45*e),h8.look.copy(n.target).addScaledVector(r,-.3).setY(.85-.25*e),h8.fov=46}return h8.blend=Z(t,.05,p.shut+.6,.45,.8),h8.dof=.5,h8},rate:e=>c4(e,[[p.squeeze-.2,1],[p.squeeze-.04,.35],[p.squeeze+.2,.35],[p.squeeze+.6,1]])},hit:{duration:.55,apply(e,t,n){db(e,t,n,.5),l(e,n.time*4,.6*Q(t,0,4),3),e.n(`pearl`).scale.setScalar(1-.2*Q(t,0,6))}},death:{duration:m.dur,apply(e,t,r){let i=r.kill,a=e.fx,o=r.stage;db(e,t,r,.7);let u=g8.map((e,n)=>X(t,m.thrash+n*.38,m.thrash+.5+n*.38)),d=Z(t,.1,m.thrash+.4,.2,.6);l(e,t*(1+5*d),.75*d,1+3*d,u);let f=e.n(`body`);f.rotation.z=.06*d*Math.sin(t*19)+.16*X(t,m.thrash,m.limp),f.rotation.x=.12*X(t,m.thrash,m.limp),e.n(`crown`).rotation.z=.25*X(t,1,m.limp),e.u.uGlow.value=(1-Y(t,.5,m.limp))*(Math.sin(t*31)*Math.sin(t*11)>-.4?1:.2),e8(n,0,-.16*X(t,m.thrash,m.limp),0);let p=m.limp,g=c4(t,[[p-.2,0],[p+.9,1],[m.sink,1],[m.sink+.9,0]]),_=a4(Y(t,p+.4,m.sink),1.8),v=l8.copy(e.home);a.ground(`grave`,{kind:`pool`,color:s,intensity:2.6}).show(t,v,1.9,g,+(g>.01)),e.root.position.y=-3*_,e.root.rotation.y+=_*_*Math.PI*3,f.rotation.z+=.35*_,e.ground=1-Y(t,p-.2,p+.5),a.burst(`freed`,{count:760,life:2.6,emit:m.sink-p,radius:1,radiusScale:[1,.2,1],dir:[0,1,0],spread:.2,speed:[.8,3.2],gravity:[0,.8,0],size:[.1,.03],color:c,color2:i.color,intensity:2.6,swirl:4,turbulence:.5}).play(t-p-.3,u8.copy(v).setY(.2)),a.burst(`gyre`,{count:520,life:1.4,emit:m.sink-p,radius:2.2,radiusScale:[1,.1,1],spread:1,speed:[0,.3],size:[.09,.02],color:c,color2:s,intensity:2.4,swirl:6,attract:.9}).play(t-p,u8.copy(v).setY(.2),{attract:d8.copy(v).setY(0)}),a.pillar(`column`,{color:s,color2:c,intensity:.9}).show(t,v,.9*Z(t,p+.3,m.sink+.4,.8,.9),12,Z(t,p+.3,m.sink+.4,.8,.9)*.3),a.ground(`shut`,{kind:`ring`,color:s,color2:0xffffff,intensity:3}).show(t,v,5,Y(t,m.sink+.6,m.sink+1.5),1-Y(t,m.sink+.6,m.sink+1.5));let y=e.n(`pearl`),b=X(t,p+.2,p+1.6);y.position.set(t4(v8[0],h.x,b),t4(v8[1],h.y,b*b)-e.root.position.y+.25*Math.sin(b*Math.PI),t4(v8[2],h.z,b)),y.rotation.z=-.35*_;let x=(.5+.5*Math.sin((t-m.sink)*2.6))**4,S=1-X(t,m.sink+.8,m.dur-1.1);t>m.sink&&(e.u.uGlow.value=.14+(.3+1.4*x)*S,y.scale.setScalar(1+.08*x*S));let C=e.worldOf(`pearl`,f8);a.glow(`pearlGlow`,{color:s,intensity:1.4}).show(C,.9+.5*x,(t>m.sink?x*S:.35*b)*.8),o.light(1,C,s,t>m.sink?7*x*S:4*b,4),o.light(0,u8.copy(v).setY(1.2),s,14*Z(t,p,m.sink+.5,.6,.8),9),o.dim(.3*X(t,.4,p)+.3*Z(t,p,m.dur,.3,1.5)),o.post.saturation*=1-.3*X(t,m.sink,m.sink+1.5)*(1-X(t,m.dur-1,m.dur)),o.shake(.5*d*(.5+.5*Math.sin(t*23))+.25*Z(t,p+.4,m.sink,.5,.5)+.5*Q(t,m.sink+.6,4)),o.post.chroma+=.004*d,fb(e,t,r,{at:m.dur-1.3,dur:1.2,dir:0}),r.cue(.15,`thrash`);for(let e=0;e<4;e++)r.cue(m.thrash+.3+e*.38,`toll`,.5+.12*e);r.cue(p,`drain`),r.cue(m.sink+.2,`pearl`)},camera(e,t){let n=l8.copy(e.home);if(t<m.limp){let r=e.facing+.6+t*.2;h8.pos.set(n.x+Math.sin(r)*3.8,.9+.1*t,n.z+Math.cos(r)*3.8),h8.look.copy(n).setY(.95),h8.fov=40}else if(t<m.sink-.2){let r=n4(Y(t,m.limp,m.sink-.2)),i=e.facing+.6+m.limp*.2+r*.7;h8.pos.set(n.x+Math.sin(i)*(3.4-1.2*r),3.2+2.6*r,n.z+Math.cos(i)*(3.4-1.2*r)),h8.look.copy(n).setY(.2-.6*r),h8.fov=44}else{let n=n4(Y(t,m.sink-.2,m.dur-1)),r=e.facing+2.2+n*.5,i=e.worldOf(`pearl`,u8);h8.pos.set(i.x+Math.sin(r)*(1.9-.3*n),.34+.08*n,i.z+Math.cos(r)*(1.9-.3*n)),h8.look.copy(i).setY(.13),h8.fov=32}return h8.blend=Z(t,.05,m.dur,.5,1),h8.dof=.6,h8},rate:e=>c4(e,[[m.limp+.2,1],[m.limp+.6,.6],[m.sink-.6,.6],[m.sink,1]])}}}}var x8=new z,S8=new z,C8=new z,w8=new z,T8=new z;function E8(e){let t=my(),n=wb(t,e),r=new Sb;r.node(`hover`,null),r.node(`body`,`hover`,[0,.36,0]),r.add(`body`,n.shell,G([[0,0,.02],[0,.22,-.09],[0,.48,-.04],[0,.68,.06]],e=>.085+.085*Math.sin(e*Math.PI)**1.5-.02*e,24,14)),r.add(`body`,n.flesh,G([[0,.04,.1],[0,.24,.03],[0,.46,.08],[0,.6,.15]],e=>.07+.03*Math.sin(e*Math.PI),14,8));for(let e=0;e<6;e++){let t=e/5,i=.04+t*.6,a=.02-.1*Math.sin(t*Math.PI)+.06*t;r.add(`body`,n.coral,J(.118+.045*Math.sin(t*Math.PI),.014,20,6),[0,i,a],[Math.PI/2-.25+.5*t,0,0]),r.add(`body`,n.coral,K(.07,.03,.02),[0,i,a-.13-.04*Math.sin(t*Math.PI)],[-1.3,0,0])}r.add(`body`,n.lure,q(.03,10,8),[0,.34,.11]),r.node(`fin`,`body`,[0,.36,-.17]);for(let e=0;e<5;e++)r.add(`fin`,n.jelly,s2(.4-.04*e,.15,.1),[0,-.14+e*.09,0],[0,Math.PI/2,.1+e*.12]);for(let[e,t]of[[`finL`,1],[`finR`,-1]])r.node(e,`body`,[t*.11,.5,.03]),r.add(e,n.jelly,s2(.2,.12,.05),void 0,[0,t>0?.5:Math.PI-.5,-.3]);r.node(`head`,`body`,[0,.74,.07],[.25,0,0]),r.rig.n(`head`).scale.setScalar(1.45),r.add(`head`,n.shell,q(1,20,14),[0,.03,0],void 0,[.085,.1,.1]),r.add(`head`,n.shell,G([[0,0,.06],[0,-.05,.2],[0,-.1,.34]],e=>.055-.022*e,12,8)),r.add(`head`,n.coral,J(.034,.01,12,6),[0,-.1,.34],[.3,0,0]);for(let e of[-1,1])r.add(`head`,n.core,q(.022,10,8),[e*.07,.05,.05]),r.add(`head`,n.dark,q(.011,6,5),[e*.086,.05,.062]),r.add(`head`,n.jelly,s2(.16,.09,.04),[e*.07,0,-.02],[0,e>0?.9:Math.PI-.9,.5]);for(let e=0;e<5;e++)r.add(`head`,n.coral,K(.16-Math.abs(e-2)*.03,.035,.02),[0,.11,.05-e*.035],[-.15-e*.22,0,0]);r.add(`head`,n.lure,q(.016,8,6),[0,.27,.03]),r.node(`tail`,`body`,[0,0,.02]),r.add(`tail`,n.shell,G([[0,0,0],[0,-.16,.05],[0,-.26,.17],[0,-.21,.29],[0,-.11,.26],[0,-.1,.18],[0,-.15,.15]],e=>.095-.075*e,28,8)),r.debris(`head`,`fin`,`finL`,`finR`,`tail`);let i=r.build(),a=n.glow,o=(e,t,n=1)=>{e.n(`fin`).rotation.y=Math.sin(t*17)*.25*n,e.n(`finL`).rotation.y=Math.sin(t*19)*.35*n,e.n(`finR`).rotation.y=-Math.sin(t*19+1)*.35*n},s=(e,t)=>{let n=e.home.x*.8;e.n(`hover`).position.y=.04+Math.sin(t*1.3+n)*.035,e.n(`body`).rotation.x=Math.sin(t*.8+n)*.05;let r=Math.max(0,Math.sin(t*.5+n))**10;e.n(`head`).rotation.set(.25+.3*r+Math.sin(t*1.1)*.04,Math.sin(t*.4+n)*.3,0),e.n(`tail`).rotation.x=Math.sin(t*.9+n)*.12,o(e,t+n)},c=(e,t)=>{e.n(`tail`).rotation.x-=.8*t,e.n(`head`).rotation.x+=.5*t,e.n(`hover`).position.y-=.12*t,e.n(`body`).scale.set(1+.1*t,1-.14*t,1+.1*t)},l=1.35,u={go:.5,hit:.72,past:.95,back:1.7,dur:2.7};return{rig:i,uniforms:t,attack:{kind:`pierce`,power:.55,impact:()=>u.hit},clips:{idle:{duration:9,apply:s},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));c(e,.4*n),e.n(`hover`).position.y+=.16*n,o(e,e.u.uTime.value,2),e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:l,apply(e,t,r){let i=Y(t,.32,1.1),s=a4(i,1.7);e.root.position.lerpVectors(r.from,r.to,s),e.root.position.y=Math.sin(i*Math.PI)*1.5,w8.copy(r.to).sub(r.from),e.faceDir(w8,X(t,0,.25)*(1-X(t,1.15,l))),c(e,Z(t,0,.36,.25,.06)+.5*Q(t,1.1,6)),e.n(`hover`).rotation.y=a4(i,2)*Math.PI*4,e.n(`body`).rotation.x+=.5*Math.sin(i*Math.PI),e.ground=1-Z(t,.3,1.12,.1,.1),o(e,t,3);let u=e.fx;u.burst(`spout`,{count:220,life:1,emit:.8,radius:.22,dir:[0,1,0],spread:.3,speed:[.4,2.2],gravity:[0,1,0],size:[.09,.04],color:n.c.hot,color2:a,intensity:1.8,swirl:9,turbulence:.2}).play(t-.28,x8.set(0,.3,0),{path:[r.from,r.to]}),u.pillar(`spoutA`,{color:a,color2:n.c.hot,intensity:1.5}).show(t,r.from,.3*Z(t,.2,.8,.12,.35),2.2,Z(t,.2,.8,.1,.35)*.7),u.ground(`landRing`,{kind:`ring`,color:a,color2:n.c.hot,intensity:2.6}).show(t,r.to,1.4,Y(t,1.08,1.5),1-Y(t,1.08,1.5)),u.burst(`landSplash`,{count:120,life:.8,radius:.3,radiusScale:[1,.1,1],dir:[0,1,0],spread:.6,speed:[1,4],gravity:[0,-5,0],size:[.08,.02],color:n.c.hot,color2:a,intensity:2.5,shape:`spark`}).play(t-1.08,r.to),r.cue(.25,`spout`),r.cue(1.06,`splash`,.7)}},attack:{duration:u.dur,apply(e,t,r){let i=e.fx,s=r.stage;T8.copy(r.target).addScaledVector(r.dir,1);let l=r4(Y(t,u.go,u.past),1.6),d=a4(Y(t,u.back,u.dur-.15),2);t<u.back?e.root.position.lerpVectors(r.from,T8,l):e.root.position.lerpVectors(T8,r.to,d);let f=X(t,.3,u.go+.08)*(1-X(t,u.past,u.past+.4));w8.copy(r.dir).multiplyScalar(-1),e.faceDir(t<u.back?r.dir:w8,t<u.back?X(t,0,.25):Z(t,u.back-.3,u.dur,.35,.35)),c(e,Z(t,0,u.go,.3,.06)),ub(e,r.dir,1.35*f),e.root.position.y=.75*f,e.n(`hover`).rotation.y=(f>0?r4(Y(t,.3,u.past+.4),1.4)*Math.PI*12:0)*(t<u.past+.4),o(e,t,2+4*f),e.u.uGlow.value=1+1.8*f+2*Q(t,u.hit,5);let p=x8.copy(r.target).setY(.75);S8.copy(r.from).setY(.75),C8.copy(T8).setY(.75),i.beam(`bore`,{color:a,color2:0xffffff,width:.5,intensity:2.4,taper:.6,scale:2}).show(t,S8,C8,{opacity:Z(t,u.go,u.past+.5,.05,.4)*.8,head:l+.02,tail:Y(t,u.go+.15,u.past+.5)}),i.burst(`boreBubbles`,{count:260,life:1.1,emit:u.past-u.go,radius:.25,spread:1,speed:[.3,1.5],gravity:[0,1.2,0],size:[.09,.04],color:n.c.hot,color2:a,intensity:1.8,swirl:6}).play(t-u.go,C8.set(0,.75,0),{path:[r.from,T8]}),i.burst(`boreHit`,{count:240,life:.9,dir:[0,.2,1],spread:.6,speed:[2,8],drag:2.4,size:[.09,.01],color:0xffffff,color2:a,intensity:4.5,shape:`spark`}).play(t-u.hit,p,{dir:r.dir}),i.glow(`boreGlow`,{color:n.c.hot,intensity:2}).show(p,2.2*Q(t,u.hit,6),Q(t,u.hit,6)),i.ground(`boreRing`,{kind:`ring`,color:a,color2:0xffffff,intensity:3}).show(t,r.target,2.2,Y(t,u.hit,u.hit+.45),1-Y(t,u.hit,u.hit+.45)),s.light(0,p,a,36*Q(t,u.hit,6),7),s.shake(.55*Q(t,u.hit,5)),s.post.chroma+=.006*Q(t,u.hit,5),s.post.zoomBlur=.3*Q(t,u.hit,7),r.cue(.3,`drill`),r.cue(u.hit-.03,`splash`,1.2)},rate:e=>c4(e,[[u.hit-.14,1],[u.hit-.03,.35],[u.hit+.08,.35],[u.hit+.28,1]])},hit:{duration:.5,apply(e,t,n){db(e,t,n),c(e,.7*Q(t,0,5))}},death:{duration:2.5,apply(e,t,r){let i=X(t,.05,.8);c(e,1.3*i),e.n(`hover`).position.y-=.25*r4(Y(t,.3,1.2),2),ub(e,r.kill.dir,.9*i),e.n(`hover`).rotation.y=i*2.5+.15*d4(t,0,16,4),o(e,t,3*(1-i)),r8(e,t,r,n,{pop:.9,core:e.worldOf(`body`,x8,S8.set(0,.35,0)),size:1.2})}}}}}var ex=new z,tx=new z,nx=new z,rx=new z;function ix(e){let t=my(),n=wb(t,e),r=new Sb;r.node(`hover`,null),r.node(`bell`,`hover`,[0,.6,0]),r.add(`bell`,n.jelly,n2([[.004,.21],[.1,.195],[.18,.13],[.218,.03],[.205,-.03],[.15,-.012],[.07,.03]],28,!0)),r.add(`bell`,n.organ,n2([[.004,.13],[.07,.1],[.09,.03],[.05,-.01]],16,!0)),r.add(`bell`,n.lure,q(.034,12,10),[0,.06,0]),r.add(`bell`,n.frill,J(.208,.012,36,6),[0,-.005,0],[Math.PI/2,0,0]);for(let e=0;e<8;e++)r.add(`bell`,n.core,q(.012,6,5),[Math.sin(e/8*Math.PI*2)*.212,0,Math.cos(e/8*Math.PI*2)*.212]);r.node(`tendrils`,`hover`,[0,.59,0]),r.add(`tendrils`,n.tendril,Eb(9,.17,.2,.4,.011)),r.node(`sting`,`hover`,[0,.6,0]);for(let e of[-1,1])r.add(`sting`,n.frill,Tb([[e*.04,0,.02],[e*.07,-.2,.05],[e*.04,-.38,0],[e*.06,-.54,.03]],e=>.022*(1-.6*e),e*.25+.5,18,6));r.debris(`bell`,`tendrils`,`sting`);let i=r.build(),a=n.glow,o=(e,t)=>{e.n(`bell`).scale.set(1-.16*t,1+.2*t,1-.16*t),e.n(`hover`).position.y+=.05*t};return{rig:i,uniforms:t,attack:{kind:`pierce`,power:.3,impact:()=>.66},clips:{idle:{duration:6,apply:(e,t)=>{let r=e.home.x*1.9+e.home.z*1.3,i=(.5+.5*Math.sin(t*2.2+r))**3;e.n(`hover`).position.y=.02+Math.sin(t*1.1+r)*.02,o(e,i),e.n(`bell`).rotation.z=Math.sin(t*.7+r)*.07,e.n(`tendrils`).rotation.y=Math.sin(t*.5+r)*.3,e8(n,0,.03*i,0)}},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.35));e.n(`hover`).position.y+=.12*n,e.n(`sting`).rotation.x=-.5*n,e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:e=>.6+e.dist*.28,apply(e,t,r){let i=.6+r.dist*.28,a=Math.max(1,Math.round(r.dist*1.5)),s=Y(t,0,i),c=(Math.floor(s*a)+i4(s*a-Math.floor(s*a),2.5))/a;sb(e,r,Math.min(1,c)),e.faceDir(lb(r,nx),Z(t,0,i,.15,.2));let l=Math.abs(Math.sin(s*a*Math.PI))**.6*Z(t,0,i,.05,.1);o(e,l),ub(e,nx,.4*l),e.localDir(nx,ex),e8(n,-ex.x*.14*l,.03,-ex.z*.14*l);for(let e=0;e<a;e++)r.cue(i*e/a,`pulse`,.6)}},attack:{duration:2.05,apply(e,t,r){let i=e.fx;rx.copy(r.target).addScaledVector(r.dir,-.6);let s=i4(Y(t,.05,.5),2.2),c=a4(Y(t,1.35,1.95),2);cb(e,r.from,rx,s),c>0&&cb(e,rx,r.to,c),e.faceDir(r.dir,X(t,0,.3)*(1-X(t,1.8,2.05)));let l=X(t,.4,.62)*(1-X(t,.9,1.3));e.n(`sting`).rotation.x=-1.5*l,e.n(`sting`).scale.setScalar(1+.5*l),o(e,Z(t,.3,.75,.2,.2)),ub(e,r.dir,.3*l),e.u.uGlow.value=1+1.2*l+2.5*Q(t,.66,6);let u=e.worldOf(`bell`,ex),d=tx.copy(r.target).setY(.6);i.beam(`zap`,{color:a,color2:0xffffff,width:.05,intensity:4.5,jag:.07,segments:28}).show(t,u,d,{opacity:Z(t,.6,.95,.03,.2)}),i.beam(`zap2`,{color:n.c.lure,color2:0xffffff,width:.03,intensity:3.5,jag:.11,segments:28}).show(t+5,u,d,{opacity:Z(t,.62,.9,.03,.15)}),i.burst(`sparks`,{count:110,life:.6,spread:1,speed:[.8,4],drag:3,size:[.07,.01],color:0xffffff,color2:a,intensity:4,shape:`spark`}).play(t-.66,d),i.glow(`zapGlow`,{color:n.c.hot,intensity:2.2}).show(d,1.2*Q(t,.66,7),Q(t,.66,7)),r.stage.light(0,d,a,14*Q(t,.66,6),4),r.stage.shake(.2*Q(t,.66,8)),r.cue(.05,`pulse`),r.cue(.6,`zap`),r.cue(1.35,`pulse`,.6)}},hit:{duration:.45,apply(e,t,n){db(e,t,n),o(e,Q(t,0,6))}},death:{duration:2.4,apply(e,t,r){let i=X(t,.05,.7);e.n(`bell`).scale.set(1+.35*i,1-.6*i,1+.35*i),e.n(`hover`).position.y-=.35*X(t,.1,1),ub(e,r.kill.dir,.5*i),r8(e,t,r,n,{pop:.6,core:e.worldOf(`bell`,ex),size:.8})}}}}}var ax=new z,ox=new z,sx=new z,cx=new z,lx=new z,ux={pos:new z,look:new z,blend:0};function dx(e){let t=my(),n=wb(t,e),r=new Sb;r.node(`hover`,null),r.node(`gown`,`hover`,[0,.82,0]),r.add(`gown`,n.jelly,n2([[.08,0],[.16,-.1],[.27,-.32],[.33,-.5],[.3,-.52],[.22,-.34],[.1,-.1]],32,!0)),r.add(`gown`,n.organ,n2([[.07,.02],[.13,-.06],[.2,-.22],[.22,-.3],[.17,-.22],[.08,-.05]],28,!0)),r.add(`gown`,n.tendril,Eb(14,.3,.36,.3,.014,.1).map(e=>e.translate(0,-.5,0))),r.add(`gown`,n.frill,Eb(6,.1,.2,.7,.032,.5).map(e=>e.translate(0,-.05,0))),r.add(`gown`,n.tendril,Eb(10,.16,.28,.62,.012,.9).map(e=>e.translate(0,-.2,0))),r.node(`torso`,`hover`,[0,.8,0]),r.add(`torso`,n.flesh,n2([[.075,0],[.1,.1],[.08,.22],[.11,.33],[.065,.42],[.045,.5]],24,!0),void 0,void 0,[1,1,.8]);for(let e=0;e<3;e++)r.add(`torso`,n.shell,J(.092-e*.006,.011,24,6),[0,.12+e*.05,0],[Math.PI/2,0,0],[1,.8,1]);r.add(`torso`,n.core,f2(q(.013,6,5),9,.07,{y:.44,arc:Math.PI,start:-Math.PI/2})),r.add(`torso`,n.lure,q(.026,10,8),[0,.33,.085]);for(let e of[-1,1])r.add(`torso`,n.core,q(.014,8,6),[e*.035,.535,.05]),r.add(`torso`,n.shell,q(1,12,10),[e*.115,.37,0],void 0,[.045,.035,.045]);for(let[e,t]of[[`armL`,1],[`armR`,-1]])r.node(e,`torso`,[t*.12,.36,0],[.2,0,t*.25]),r.add(e,n.flesh,G([[0,0,0],[t*.02,-.18,0],[t*.01,-.34,.06],[0,-.5,.12]],e=>.022-.01*e,16,6)),r.add(e,n.jelly,s2(.34,.16,-.1),[t*.01,-.12,-.01],[0,t>0?-.3:Math.PI+.3,-1.2]),r.add(e,n.frill,Tb([[0,-.5,.12],[t*.03,-.62,.15],[0,-.74,.13]],.008,.3));r.node(`bell`,`hover`,[0,1.3,0]),r.add(`bell`,n.jelly,n2([[.004,.27],[.16,.245],[.29,.15],[.348,.02],[.325,-.05],[.24,-.02],[.1,.05]],36,!0)),r.add(`bell`,n.organ,f2(q(1,12,8),4,.1,{y:.12,start:Math.PI/4}).map(e=>e.scale(.085,.05,.085))),r.add(`bell`,n.frill,J(.335,.014,44,6),[0,-.015,0],[Math.PI/2,0,0]),r.add(`bell`,n.core,f2(q(.014,6,5),12,.34,{y:-.015})),r.add(`bell`,n.coral,f2(K(.2,.05,.03),7,.15,{y:.215,tilt:.4})),r.add(`bell`,n.coral,f2(K(.12,.04,.025),7,.24,{y:.15,tilt:.75,start:Math.PI/7})),r.add(`bell`,n.coral,K(.3,.06,.06),[0,.25,0]),r.add(`bell`,n.lure,q(.034,12,10),[0,.57,0]);for(let e=0;e<5;e++)r.node(`pearl`+e,`hover`,[0,1,0]),r.add(`pearl`+e,n.core,q(.034,12,10)),r.add(`pearl`+e,n.jelly,q(.055,12,10));r.debris(`bell`,`armL`,`armR`,`pearl0`,`pearl1`,`pearl2`,`pearl3`,`pearl4`);let i=r.build(),a=n.glow,o=(e,t,n=.55,r=1)=>{for(let i=0;i<5;i++){let a=t*.8+i*Math.PI*2/5;e.n(`pearl`+i).position.set(Math.sin(a)*n,r+Math.sin(t*1.3+i*1.7)*.18,Math.cos(a)*n)}},s=(e,t)=>{e.n(`bell`).scale.set(1-.12*t,1+.16*t,1-.12*t),e.n(`gown`).scale.set(1-.08*t,1+.06*t,1-.08*t)},c=(e,t)=>{let r=(.5+.5*Math.sin(t*1.5))**3;e.n(`hover`).position.y=.06+Math.sin(t*.75)*.04+.04*r,s(e,r),e.n(`bell`).rotation.set(Math.sin(t*.5)*.05,0,Math.sin(t*.37)*.06),e.n(`torso`).rotation.x=Math.sin(t*.75+1)*.03,e.n(`armL`).rotation.set(.2+Math.sin(t*.6)*.08,0,.25+Math.sin(t*.45)*.07),e.n(`armR`).rotation.set(.2+Math.sin(t*.6+2)*.08,0,-.25-Math.sin(t*.45+1)*.07),o(e,t),e8(n,0,.02*r,0)},l={sing:.2,open:1.2,spout:2.3,take:3.4,shut:4.4,leave:5,dur:6.5};return{rig:i,uniforms:t,attack:{kind:`arcane`,power:1,impact:()=>l.take,hits:()=>[1.9,2.6]},clips:{idle:{duration:12,apply:c},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.5));e.n(`hover`).position.y+=.14*n,e.n(`armL`).rotation.z=.25+.8*n,e.n(`armR`).rotation.z=-.25-.8*n,o(e,e.u.uTime.value*2.5,.55+.2*n),e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:e=>.8+e.dist*.2,apply(e,t,r){let i=.8+r.dist*.2,o=s4(t,0,i);sb(e,r,a4(Y(t,0,i),2.2)),e.faceDir(lb(r,cx),Z(t,0,i,.15,.22)),ub(e,cx,.3*o),s(e,Math.abs(Math.sin(Y(t,0,i)*Math.PI*2))**2*o),e.localDir(cx,ax),e8(n,-ax.x*.2*o,.05*o,-ax.z*.2*o),e.fx.burst(`wake`,{count:140,life:1.3,emit:i,radius:.3,radiusScale:[1,2,1],spread:1,speed:[.1,.5],gravity:[0,.9,0],size:[.09,.04],color:n.c.hot,color2:a,intensity:1.6}).play(t,ox.set(0,.8,0),{path:[r.from,r.to]}),r.cue(0,`pulse`)}},attack:{duration:l.dur,apply(e,t,r){let i=e.fx,c=r.stage,u=r.target;sb(e,r,a4(Y(t,l.leave,l.dur-.2),2.2)),e.faceDir(r.dir,X(t,0,.4)*(1-X(t,l.dur-.4,l.dur)));let d=Z(t,l.sing,l.shut,.8,.6),f=r4(Y(t,l.take-.15,l.take+.1),2)*(1-X(t,l.shut,l.shut+.5));e.n(`hover`).position.y+=.75*d,e.n(`armL`).rotation.set(.2-.5*d+1.2*f,0,.25+1.3*d*(1-f)),e.n(`armR`).rotation.set(.2-.5*d+1.2*f,0,-.25-1.3*d*(1-f));let p=(.5+.5*Math.sin(t*5))**2*d;s(e,p+f),e.n(`bell`).rotation.x=-.2*d+.35*f,o(e,r.time*(1+3*d),.55+.5*d,1+.3*d),e8(n,0,.1*d-.1*f,0),e.u.uGlow.value=1+1.3*d+2*Q(t,l.take,3),c.dim(.55*Z(t,.4,l.shut+.4,.9,.8));let m=e.worldOf(`torso`,ax,sx.set(0,.3,0));for(let e=0;e<3;e++){let o=t-(.3+e*.45);i.ground(`song`+e,{kind:`ring`,color:a,color2:n.c.lure,intensity:2.2}).show(t,r.from,4.5,Y(o,0,1.3),1-Y(o,.2,1.3))}i.glow(`aura`,{color:a,intensity:1.3}).show(m,1.4+1.4*d,.7*d),c.light(1,m,a,12*d,6);let h=c4(t,[[l.open,0],[l.spout,1],[l.shut,1],[l.shut+.7,0]]);i.ground(`maw`,{kind:`pool`,color:a,intensity:2.4}).show(t,u,1.35,h,+(h>.01)),i.burst(`gyre`,{count:520,life:1.3,emit:l.shut-l.open,radius:1.5,radiusScale:[1,.15,1],spread:1,speed:[0,.3],size:[.09,.02],color:n.c.hot,color2:a,intensity:2.6,swirl:7,attract:.9}).play(t-l.open,ox.copy(u).setY(.25),{attract:sx.copy(u).setY(.05)});let g=Z(t,l.spout,l.take+.5,.35,.35);i.pillar(`spout`,{color:a,color2:n.c.hot,intensity:1.5}).show(t,u,.5*g,4.2,g*.75),i.burst(`spoutUp`,{count:380,life:1.1,emit:l.take-l.spout+.3,radius:.42,radiusScale:[1,.2,1],dir:[0,1,0],spread:.12,speed:[1.5,4],size:[.09,.03],color:n.c.hot,color2:a,intensity:2.2,swirl:11}).play(t-l.spout,u);let _=r.victim;if(_){let e=.7*X(t,l.spout,l.take-.2),n=r4(Y(t,l.take,l.take+.75),2);_.root.position.y=e*(1-n)-2.6*n,_.root.rotation.y+=Y(t,l.open,l.take+.7)**2*22,_.ground=1-Y(t,l.open,l.spout)}i.burst(`gulp`,{count:300,life:1.2,radius:.5,radiusScale:[1,.1,1],dir:[0,1,0],spread:.55,speed:[1.5,7],gravity:[0,-6,0],drag:1,size:[.1,.02],color:0xffffff,color2:a,intensity:3.5,shape:`spark`}).play(t-l.take-.45,u),i.ground(`gulpRing`,{kind:`ring`,color:a,color2:0xffffff,intensity:3.5}).show(t,u,3.6,Y(t,l.take+.45,l.take+1.15),1-Y(t,l.take+.45,l.take+1.15)),i.burst(`after`,{count:120,life:2.4,emit:1.2,radius:.5,radiusScale:[1,.1,1],dir:[0,1,0],spread:.15,speed:[.6,1.8],size:[.1,.06],color:n.c.hot,color2:a,intensity:1.5,turbulence:.3}).play(t-l.take-.6,u),c.light(0,ox.copy(u).setY(.8),a,22*g+36*Q(t,l.take+.45,4),9),c.shake(.2*g+.8*Q(t,l.take+.45,3)),c.post.chroma+=.008*Q(t,l.take+.45,3),c.post.zoomBlur=.4*Q(t,l.take+.45,5),r.cue(l.sing,`song`),r.cue(l.open,`whirl`),r.cue(l.take,`drag`),r.cue(l.leave,`pulse`)},camera(e,t,n){let r=n.dir;lx.set(r.z,0,-r.x);let i=Math.max(2,n.dist);if(t<l.open+.2){let e=Y(t,0,l.open);ux.pos.copy(n.from).addScaledVector(r,2.9-.4*e).addScaledVector(lx,-1.3).setY(.5+.25*e),ux.look.copy(n.from).setY(1.2+.7*n4(e)),ux.fov=40}else{let e=Y(t,l.open+.2,l.shut+.5);ux.pos.copy(n.target).addScaledVector(r,1.6+i*.25).addScaledVector(lx,2.9-.5*e).setY(.55+.5*e),ux.look.copy(n.target).addScaledVector(r,-i*.25).setY(.9+.3*e),ux.fov=46}return ux.blend=Z(t,.05,l.shut+.8,.45,.9),ux.dof=.5,ux},rate:e=>c4(e,[[l.take-.2,1],[l.take,.35],[l.take+.35,.35],[l.take+.8,1]])},hit:{duration:.5,apply(e,t,n){db(e,t,n),s(e,Q(t,0,5)),o(e,n.time*5,.75)}},death:{duration:3.4,apply(e,t,r){let i=X(t,.1,1.4);e.n(`bell`).scale.set(1+.25*i,1-.45*i,1+.25*i),e.n(`bell`).rotation.x=.5*i,e.n(`armL`).rotation.set(.2+.4*i,0,.25-.2*i),e.n(`armR`).rotation.set(.2+.4*i,0,-.25+.2*i),e.n(`hover`).position.y-=.55*r4(Y(t,.3,1.9),1.6),e.n(`hover`).rotation.y=i*1.6,ub(e,r.kill.dir,.35*i),o(e,r.time,.55+.3*i,1),r8(e,t,r,n,{pop:1.7,core:e.worldOf(`torso`,ax,sx.set(0,.3,0)),size:2,breakAt:.4})}}}}}var fx=new z,px=new z,mx=new z,hx=[`l0`,`l1`,`l2`,`l3`,`l4`,`l5`],gx=[0,.5,.5,0,0,.5],_x=.95,vx={legs:hx,offsets:gx,cyclesPerUnit:2.2,lift:.1,swing:.12,body:`body`,bob:.02,sway:.03,shake:.06,sound:`scuttle`},yx=e=>.5+e.dist*.4,bx=e=>.4+Math.max(0,e.dist-_x)*.4;function xx(e){let t=my(),n=wb(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.shell,q(1,28,18),[0,.36,0],void 0,[.36,.17,.3]),r.add(`body`,n.flesh,q(1,20,12),[0,.3,.02],void 0,[.3,.1,.25]),r.add(`body`,n.shell,f2(K(.12,.07,.04),9,.33,{y:.38,tilt:1.2,arc:Math.PI,start:-Math.PI/2}));for(let e of[-1,1])r.add(`body`,n.flesh,G([[e*.1,.42,.24],[e*.12,.56,.3],[e*.11,.66,.31]],.014,8,5)),r.add(`body`,n.core,q(.03,10,8),[e*.11,.68,.31]),r.add(`body`,n.dark,q(.014,6,5),[e*.11,.685,.337]);r.node(`tower`,`body`,[0,.48,-.03]),r.add(`tower`,n.coral,r2([[.2,0],[.23,.06],[.2,.34],[.24,.4],[.24,.48],[.01,.48]],8,0)),r.add(`tower`,n.coral,f2(_2(.1,.15,.07,.02),6,.2,{y:.55})),r.add(`tower`,n.shell,J(.225,.018,28,6),[0,.07,0],[Math.PI/2,0,0]),r.add(`tower`,n.core,f2(_2(.03,.11,.012,.004),4,.205,{y:.21,start:Math.PI/4})),r.add(`tower`,n.organ,q(1,16,10),[0,.5,0],void 0,[.12,.06,.12]),r.add(`tower`,n.frill,Eb(7,.03,.12,-.22,.014,.4).map(e=>e.translate(0,.5,0)));for(let e=0;e<5;e++)r.add(`tower`,n.coral,G([[Math.sin(e*1.3)*.2,.2+e*.03,Math.cos(e*1.3)*.2],[Math.sin(e*1.3)*.3,.3+e*.03,Math.cos(e*1.3)*.3],[Math.sin(e*1.3+.3)*.31,.42+e*.03,Math.cos(e*1.3+.3)*.31]],e=>.03*(1-e*.6),8,5));hx.forEach((e,t)=>{let i=t%2?-1:1,a=.16-Math.floor(t/2)*.16;r.node(e,`body`,[i*.27,.32,a]),r.add(e,n.shell,G([[0,0,0],[i*.16,.12,a*.3],[i*.27,-.08,a*.5]],e=>.035-.012*e,10,6)),r.add(e,n.shell,q(.04,8,6),[i*.16,.12,a*.3]),r.add(e,n.coral,K(.24,.045,.045),[i*.27,-.07,a*.5],[0,0,Math.PI-i*.15])});let i=[[0,.02],[.3,.08],[.4,.02],[.3,-.05],[.06,-.09]];r.node(`clawBig`,`body`,[-.27,.36,.2],[.1,.35,0]),r.add(`clawBig`,n.shell,G([[0,0,0],[-.03,.03,.14],[0,0,.26]],.05,8,7)),r.add(`clawBig`,n.shell,q(1,16,12),[0,.01,.34],void 0,[.11,.1,.15]),r.add(`clawBig`,n.shell,W(i,.13,.03),[0,-.02,.36],[0,-Math.PI/2,0]),r.add(`clawBig`,n.core,f2(q(.012,6,5),5,.09,{y:.07}).map(e=>e.translate(0,0,.34))),r.node(`pincer`,`clawBig`,[0,.06,.4]),r.add(`pincer`,n.shell,W([[0,0],[.26,.07],[.36,0],[.24,-.03],[.02,-.05]],.1,.025),void 0,[0,-Math.PI/2,0]),r.add(`pincer`,n.coral,K(.08,.04,.03),[0,0,.35],[Math.PI/2+.6,0,0]),r.node(`clawSmall`,`body`,[.27,.34,.2],[.1,-.35,0]),r.add(`clawSmall`,n.shell,G([[0,0,0],[.02,.02,.1],[0,0,.18]],.035,8,6)),r.add(`clawSmall`,n.shell,W(i,.09,.02),[0,0,.18],[0,-Math.PI/2,0],.55),r.add(`clawSmall`,n.shell,W(i,.08,.02),[0,.05,.2],[0,-Math.PI/2,.5],[.5,-.5,.5]),r.debris(`tower`,`clawBig`,`clawSmall`,`l0`,`l1`,`l2`,`l3`,`l4`,`l5`);let a=r.build(),o=n.glow,s=(e,t)=>{let n=e.home.x*1.2;e.n(`body`).position.y=Math.sin(t*1.2+n)*.012,e.n(`body`).rotation.y=Math.sin(t*.3+n)*.08;let r=Math.max(0,Math.sin(t*.7+n))**20;e.n(`pincer`).rotation.x=-.25-.5*r,e.n(`clawBig`).rotation.x=.1-.2*r+Math.sin(t*.9+n)*.04,e.n(`clawSmall`).rotation.x=.1+Math.sin(t*1.4+n)*.1,hx.forEach((r,i)=>e.n(r).rotation.z=Math.sin(t*1.2+n+i)*.03)},c=(e,t,n)=>{e.root.rotation.y+=Math.PI/2*Z(t,0,n,.18,.18)};return{rig:a,uniforms:t,attack:{kind:`crush`,power:.75,impact:e=>bx(e)+.85},clips:{idle:{duration:9,apply:s},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));e.n(`body`).position.y+=.06*n,e.n(`clawBig`).rotation.x=.1-.7*n,e.n(`pincer`).rotation.x=-.25-.5*n,e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:yx,apply(e,t,n){let r=yx(n);gb(e,t,r,n,vx),c(e,t,r)}},attack:{duration:e=>bx(e)+2.1+.8,apply(e,t,r){let i=e.fx,a=r.stage,s=bx(r),l=t-s,u=.85;mx.copy(r.target).addScaledVector(r.dir,-Math.min(_x,r.dist)),t<s?(gb(e,t,s,r,{...vx,to:mx}),c(e,t,s)):l<2.1?(e.place(mx),e.faceDir(r.dir,1)):(gb(e,l-2.1,.8,r,{...vx,from:mx}),l-2.1<.25&&e.faceDir(r.dir,1));let d=X(l,0,.6)*(1-Y(l,.74,u)),f=r4(Y(l,.74,u),2.4)*(1-X(l,1.4,2)),p=e.n(`clawBig`);p.rotation.set(.1-1.5*d+.75*f,.35*(1-d)*(1-f),0),p.position.z+=.2*f,p.scale.setScalar(1+.25*d+.25*f),e.n(`pincer`).rotation.x=-.25-.8*d+.35*f;let m=e.n(`body`);m.rotation.x=-.18*d+.3*f,m.position.y+=.08*d-.04*f,e.u.uGlow.value=1+1.2*d+2.5*Q(l,u,4);let h=fx.copy(r.target).setY(.45),g=Q(l,u,3);i.ground(`snapRing`,{kind:`ring`,color:o,color2:n.c.hot,intensity:3.2}).show(t,r.target,3,Y(l,u,1.4),1-Y(l,u,1.4)),i.ground(`snapCracks`,{kind:`cracks`,color:o,color2:n.c.deep,intensity:2.6}).show(t,r.target,1.7,Y(l,u,1.1),+(l>u)*(1-X(l,1.5,2.8))),i.burst(`snapBubbles`,{count:160,life:1.6,radius:.35,dir:[0,1,0],spread:.6,speed:[.8,4],gravity:[0,1.5,0],drag:1.2,size:[.1,.05],color:n.c.hot,color2:o,intensity:1.8,turbulence:.3}).play(l-u,h),i.burst(`snapSparks`,{count:200,life:.8,radius:.2,spread:.9,dir:[0,1,0],speed:[1,6],drag:2.6,size:[.09,.01],color:0xffffff,color2:o,intensity:4,shape:`spark`}).play(l-u,h),i.burst(`snapSilt`,{count:50,life:1.8,emit:.2,radius:.5,radiusScale:[1,.1,1],dir:[0,1,0],spread:1,speed:[.3,1.4],drag:1.5,size:[.6,1.4],color:1191994,color2:199181,shape:`smoke`,opacity:.45}).play(l-u,px.copy(r.target).setY(.1)),a.light(0,h,o,40*g,7),a.shake(.95*Q(l,u,3.2)),a.post.chroma+=.007*g,a.post.zoomBlur=.3*Q(l,u,6),r.cue(s+.05,`heave`),r.cue(s+u-.03,`snap`)}},hit:{duration:.5,apply(e,t,n){db(e,t,n,.5),e.n(`tower`).rotation.z=.08*d4(t,0,20,6),hx.forEach((n,r)=>e.n(n).rotation.z=(r%2?1:-1)*.25*Q(t,0,5))}},death:{duration:2.7,apply(e,t,r){let i=r.kill,a=X(t,.05,.8);e.rig.root.rotation.z=Math.PI*a,e.rig.root.position.y=Math.sin(a*Math.PI)*.45+.5*a,ub(e,i.dir,.2*(1-a)),hx.forEach((n,r)=>e.n(n).rotation.z=(r%2?-1:1)*(1.1*X(t,.6,1.3)+.25*Math.sin(t*22+r)*(1-Y(t,.2,1.1)))),e.n(`clawBig`).rotation.x=.1+.8*X(t,.5,1.2),e.n(`pincer`).rotation.x=-.9*(1-Y(t,.8,1.3)),r8(e,t,r,n,{pop:1.1,core:e.worldPoint(0,.45,0,fx),size:1.7,breakAt:.75})}}}}}var Sx={id:`abyss`,name:`The Abyssal Tide`,tagline:`What lives where the light does not reach`,description:`Wet shell, soft flesh, glass bells and living light. The Tide has no fire and no steel. It stings, it crushes, and it opens the floor under you and takes you down.`,pieceNames:{p:`Drifter`,n:`Riptide Steed`,b:`Tide Seer`,r:`Reef Bastion`,q:`Maelstrom Queen`,k:`Deep Father`},palette:function(e){return e===0?{primary:`#10343f`,secondary:`#f2786c`,glow:`#35f5d2`}:{primary:`#34123c`,secondary:`#8a6cf2`,glow:`#ff5fd0`}},createPiece(e,t){switch(e){case`p`:return ix(t.variant);case`n`:return E8(t.variant);case`b`:return c8(t.variant);case`r`:return xx(t.variant);case`q`:return dx(t.variant);case`k`:return b8(t.variant)}},arena:_b,sounds:{select:(e,t)=>{e.tone({freq:520,to:780,dur:.5,gain:.09*t,reverb:.8}),e.tone({freq:1040,dur:.6,gain:.04*t,delay:.08,reverb:.9})},pulse:(e,t)=>e.noise({dur:.45,gain:.08*t,freq:300,to:700,attack:.15,reverb:.5}),scuttle:(e,t)=>{e.tone({freq:900,dur:.04,gain:.07*t,type:`square`}),e.tone({freq:700,dur:.04,gain:.07*t,type:`square`,delay:.06})},zap:(e,t)=>{e.noise({dur:.22,gain:.22*t,filter:`bandpass`,freq:2800,q:6}),e.tone({freq:1800,to:240,dur:.2,gain:.1*t,type:`sawtooth`})},snap:(e,t)=>{e.tone({freq:1500,dur:.05,gain:.3*t,type:`square`}),e.boom(.7*t,.02,1.1)},heave:(e,t)=>e.noise({dur:.7,gain:.12*t,freq:200,to:500,attack:.4}),spout:(e,t)=>{e.noise({dur:.9,gain:.2*t,filter:`bandpass`,freq:400,to:2200,q:1.5,attack:.1}),e.tone({freq:160,to:520,dur:.7,gain:.1*t})},splash:(e,t)=>{e.noise({dur:.7,gain:.25*t,freq:2600,to:300,reverb:.6}),e.tone({freq:120,to:50,dur:.4,gain:.2*t})},drill:(e,t)=>{e.tone({freq:220,to:660,dur:.5,gain:.14*t,type:`sawtooth`,vibrato:[30,40]}),e.noise({dur:.5,gain:.16*t,filter:`bandpass`,freq:1200,to:2600,q:2})},croon:(e,t)=>e.chord([196,293.7,392],{dur:1.1,gain:.06*t,attack:.3,vibrato:[5,6],reverb:.9}),inkjet:(e,t)=>{e.noise({dur:.4,gain:.25*t,freq:900,to:150}),e.tone({freq:300,to:90,dur:.35,gain:.18*t})},squelch:(e,t)=>{e.noise({dur:.25,gain:.18*t,filter:`bandpass`,freq:500,to:180,q:3}),e.tone({freq:180,to:70,dur:.3,gain:.12*t})},pop:(e,t)=>{for(let n=0;n<5;n++)e.tone({freq:500+Math.random()*900,to:1600,dur:.07,gain:.07*t,delay:n*.07});e.tone({freq:90,to:40,dur:.6,gain:.2*t,reverb:.6})},hit:(e,t)=>e.noise({dur:.16,gain:.2*t,freq:700}),promote:(e,t)=>e.chord([174.6,261.6,349.2,523.3],{dur:2.4,gain:.08*t,attack:.7,vibrato:[4,5],reverb:1}),alarm:(e,t)=>{e.tone({freq:70,dur:1.4,gain:.3*t,attack:.1,reverb:.8}),e.tone({freq:740,to:370,dur:.9,gain:.07*t,vibrato:[20,8],reverb:.9})},song:(e,t)=>{e.chord([329.6,415.3,493.9,659.3],{dur:3.4,gain:.06*t,attack:.9,vibrato:[6,5.5],reverb:1}),e.tone({freq:82.4,dur:3.4,gain:.14*t,attack:1.2,reverb:.7})},whirl:(e,t)=>e.noise({dur:2.6,gain:.22*t,filter:`bandpass`,freq:250,to:1400,q:1.2,attack:1.2,reverb:.6}),drag:(e,t)=>{e.boom(.9*t,0,1.6),e.noise({dur:1.6,gain:.3*t,freq:1800,to:90,reverb:.8}),e.tone({freq:400,to:40,dur:1.2,gain:.16*t})},rumble:(e,t)=>{e.tone({freq:42,dur:2.2,gain:.35*t,attack:.6,vibrato:[4,9]}),e.noise({dur:2,gain:.12*t,freq:160,attack:.8})},erupt:(e,t)=>{e.boom(.8*t,0,1.3),e.noise({dur:.8,gain:.28*t,freq:500,to:2600})},crush:(e,t)=>{e.noise({dur:.35,gain:.3*t,filter:`bandpass`,freq:900,to:200,q:2}),e.tone({freq:140,to:45,dur:.6,gain:.3*t})},toll:(e,t)=>e.tone({freq:73.4,dur:3.2,gain:.3*t,fm:[2.76,3],reverb:1}),thrash:(e,t)=>{for(let n=0;n<5;n++)e.noise({dur:.25,gain:.16*t,freq:600+n*150,to:200,delay:n*.22});e.tone({freq:110,to:60,dur:1.6,gain:.2*t,type:`sawtooth`,vibrato:[14,11]})},drain:(e,t)=>{e.noise({dur:3.4,gain:.26*t,filter:`bandpass`,freq:1400,to:180,q:1.4,attack:.6,reverb:.8}),e.tone({freq:330,to:55,dur:3.2,gain:.12*t,vibrato:[8,3]})},pearl:(e,t)=>{for(let n=0;n<4;n++)e.tone({freq:880,dur:1.1,gain:.1*t*.6**n,delay:n*.75,fm:[3.01,1.2],reverb:1})}}},Cx={board:{style:`tech`,light:0xb9b3a6,dark:3816777,inlay:0xffa63a,inlayGlow:1.5,roughness:[.26,.34],metalness:[.05,.7]},sky:{zenith:263435,horizon:2757128,glow:0xb85418},rim:{color:0xffa14a,intensity:.6},ground:1380364,buildBackdrop(e,t){let n=my();n.uTime=t.time;let r=new H(new lf(17,48,32),Ey(n,{kind:`plasma`,color:0xffb45a,color2:8000515,intensity:.95,scale:.3,speed:.25}));r.position.set(-20,26,160),e.add(r);let i=new Ss(new cs({map:wx(),color:new V(.3,.085,.02),blending:2,depthWrite:!1,fog:!1}));i.position.copy(r.position),i.scale.set(130,130,1),i.renderOrder=-5,e.add(i);let a=new Sf({color:9071158,metalness:1,roughness:.35,emissive:3807750,emissiveIntensity:1,fog:!1}),o=[];for(let[t,n,i,s,c]of[[27,.35,4.6,1.05,.25],[36,.25,3.4,1.3,-.5],[47,.45,5.2,.9,.9]]){let l=new H(new uf(t,n,8,160,i),a);l.position.copy(r.position),l.rotation.set(s,0,c),e.add(l),o.push(l)}let s=new Cf({color:0xbdb7aa,roughness:.32,clearcoat:.7,clearcoatRoughness:.25}),c=new Sf({color:0xffc35a,metalness:1,roughness:.28}),l=new nc({color:new V(3.2,1.5,.45)}),u=[];for(let[t,n,r,i]of[[-7.4,7.5,6.5,0],[7.4,7.5,6.5,1.3],[-11.5,14,9.5,2.1],[11.5,14,9.5,3.4],[-17,23,13,4.2],[17,23,13,5.5]]){let a=new _i,o=new H(_2(.62,r,.62,.06),s);o.castShadow=!0,a.add(o);let d=new H(new gl(.43,1.3,4),c);d.position.y=r/2+.7,d.rotation.y=Math.PI/4,a.add(d);let f=d.clone();f.position.y=-r/2-.7,f.rotation.x=Math.PI,a.add(f);for(let e of[-1,1]){let t=new H(new pl(.67,.07,.67),c);t.position.y=e*r*.3,a.add(t)}let p=new H(new pl(.06,r*.55,.64),l);a.add(p);let m=r/2+.4;a.position.set(t,m,n),e.add(a),u.push({g:a,y:m,ph:i})}let d=_2(1,1,1,.08),f=new Sf({color:6117197,roughness:.6}),p=new nc({color:new V(1.5,.65,.18)});for(let t=0;t<18;t++){let n=-1.25+t/17*2.5+Math.sin(t*7.3)*.05,r=34+t*13.7%34,i=9+t*5.3%15,a=1.1+t*1.9%1.6,o=new H(d,f);o.scale.set(a,i,a),o.position.set(Math.sin(n)*r,i/2-1.2,Math.cos(n)*r),o.rotation.y=n+t%3*.4,e.add(o);let s=new H(new pl(.1,i*.6,a*1.03),p);s.position.copy(o.position),s.rotation.y=o.rotation.y,e.add(s);let l=new H(new gl(a*.7,a*1.8,4),c);l.position.copy(o.position).setY(i-1.2+a*.9),l.rotation.y=o.rotation.y+Math.PI/4,e.add(l)}let m=new nc({color:new V(.5,.2,.05),transparent:!0,opacity:.05,blending:2,depthWrite:!1,side:2,fog:!1});for(let t=0;t<5;t++){let n=new H(new hl(1.2+t*.5,3.5+t,46,14,1,!0),m);n.position.set(-26+t*13,21,24+t*7%11),n.rotation.set(.25,0,.18-t*.09),n.renderOrder=-4,e.add(n)}let h=new b4({count:260,life:9,loop:!0,radius:16,radiusScale:[1.2,.45,.8],dir:[0,1,0],spread:.3,speed:[.1,.5],size:[.09,.02],color:0xffc070,color2:0xff7a20,intensity:2.2,turbulence:1.2,turbFreq:.2});e.add(h);let g=new z;return t=>{o.forEach((e,n)=>e.rotation.y=t*.012*(n%2?-1:1)+n);for(let e of u)e.g.position.y=e.y+Math.sin(t*.5+e.ph)*.22,e.g.rotation.y=Math.sin(t*.13+e.ph)*.2;e.localToWorld(g.set(0,5,11)),h.play(t,g)}}};function wx(){let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(n+.5)/256*2-1,i=(t+.5)/256*2-1,a=Math.hypot(r,i),o=Math.atan2(i,r),s=.82+.18*Math.sin(o*9)*Math.sin(o*4+1.3),c=Math.max(0,Math.max(0,1-a)**3.2*s)*255,l=(t*256+n)*4;e[l]=e[l+1]=e[l+2]=c,e[l+3]=255}let t=new Sc(e,256,256,T);return t.minFilter=s,t.magFilter=s,t.needsUpdate=!0,t}var Tx=[{ceramic:0xe9e5dc,trim:0xffc35a,dark:2369070,glow:0xffa436,hot:0xfff0cf,deep:0xff4d0e,rim:0xffd9a0},{ceramic:1579555,trim:0xcfd8ea,dark:789778,glow:4837631,hot:0xe9fbff,deep:1726207,rim:8378879}];function Ex(e,t){let n=Tx[t];return{c:n,ceramic:by(e,{color:n.ceramic,roughness:t===0?.3:.22,metalness:t===0?0:.35,clearcoat:.9,clearcoatRoughness:.18,pattern:`ceramic`,accent:n.glow,accentGlow:0,rim:n.rim,rimStrength:t===0?.35:.7,rimPower:3.2}),gold:by(e,{color:n.trim,roughness:.26,metalness:1,pattern:`gold`,rim:n.rim,rimStrength:.25,rimPower:4,envMapIntensity:1.3}),dark:by(e,{color:n.dark,roughness:.5,metalness:.85,pattern:`dark`}),plasma:Ey(e,{kind:`plasma`,color:n.glow,color2:n.deep,intensity:1.9,scale:5,speed:1}),core:Ey(e,{kind:`core`,color:n.glow,color2:n.hot,intensity:5}),light:Ey(e,{kind:`hardlight`,color:n.glow,color2:n.hot,intensity:3.2,scale:1}),feather:Ey(e,{kind:`feather`,color:n.glow,color2:n.hot,intensity:1.5,scale:1}),glow:new V(n.glow)}}var e5=new z,t5=new z;function n5(e,t,n,r,i){let a=n.kill,o=e.fx,s=i.size??1,c=a.kind===`arcane`||a.kind===`beam`;db(e,t,n,1.2),e.rig.scatter(t-(i.breakAt??.1),{dir:e.localDir(a.dir,e5),force:(i.force??1.5)*pb(n),stagger:i.stagger??.4,lift:c?1.5:.85,spin:7,gravity:c?2.5:9.8});let l=.55+.45*Math.sin(t*61)*Math.sin(t*23);e.u.uGlow.value=(1-Y(t,.1,i.pop))*l+3*Q(t,i.pop,6),e.u.uFade.value=1-Y(t,i.pop*.6,i.pop+.15);let u=i.core;o.burst(`dShards`,{count:60+90*s,life:1.3,emit:.4,radius:.25*s,spread:.9,dir:[0,1,0],speed:[.6,3],gravity:[0,-6,0],drag:.8,size:[.07,.03],color:r.c.glow,color2:r.c.hot,intensity:3.5,shape:`shard`,additive:!0}).play(t-.05,u),o.glow(`dCore`,{color:r.c.hot,intensity:2}).show(u,(.3+.7*Y(t,0,i.pop))*s*(t<i.pop?1:2.2*(1-Y(t,i.pop,i.pop+.45))),t<i.pop?.5:.7),o.burst(`dPop`,{count:120+160*s,life:1.1,spread:1,speed:[1,3.5+2*s],drag:2.2,gravity:[0,-2.5,0],size:[.085,.01],color:0xffffff,color2:a.color,intensity:4,shape:`spark`}).play(t-i.pop,u),o.ground(`dRing`,{kind:`ring`,color:a.color,color2:0xffffff,intensity:3}).show(t,t5.copy(e.root.position).setY(0),1.4+1.1*s,Y(t,i.pop,i.pop+.55),1-Y(t,i.pop,i.pop+.55)),n.stage.light(2,u,a.color,22*s*Q(t,i.pop,5),5+2*s),n.stage.shake(.25*s*Q(t,i.pop,4)),fb(e,t,n,{at:i.pop-.05,dur:1.25,dir:c?1:-1}),n.cue(.02,`shatter`,.5+.3*s),n.cue(i.pop-.06,`core_burst`,.5+.3*s)}var r5=new z,i5=new z,a5=new z,o5=new z,s5=new z;function c5(e){let t=my(),n=Ex(t,e),r=new Sb;r.node(`hover`,null),r.node(`spindle`,`hover`,[0,0,0]),r.add(`spindle`,n.ceramic,n2([[.02,.19],[.07,.24],[.125,.36],[.152,.5],[.128,.61],[.1,.67],[.09,.71]],32,!0)),r.add(`spindle`,n.gold,n2([[.004,.06],[.034,.14],[.03,.2],[.012,.24]],16,!0)),r.add(`spindle`,n.gold,J(.127,.011,36,8),[0,.36,0],[Math.PI/2,0,0]),r.add(`spindle`,n.gold,J(.13,.012,36,8),[0,.61,0],[Math.PI/2,0,0]),r.add(`spindle`,n.core,J(.154,.005,40,6),[0,.5,0],[Math.PI/2,0,0]),r.add(`spindle`,n.gold,f2(K(.25,.014,.012),8,.128,{y:.365,tilt:0}));let i=[[-.05,0],[.05,0],[.036,-.16],[0,-.23],[-.036,-.16]];for(let e=0;e<6;e++){let t=e/6*Math.PI*2+Math.PI/6,a=W(i,.016,.006);a.rotateX(-.55),a.translate(0,.7,.1),a.rotateY(t),r.add(`spindle`,e%2?n.gold:n.ceramic,a)}r.add(`spindle`,n.gold,J(.1,.014,32,8),[0,.71,0],[Math.PI/2,0,0]),r.add(`spindle`,n.gold,J(.036,.008,20,6),[0,.53,.148],[-.1,0,0]),r.add(`spindle`,n.core,q(.022,10,8),[0,.53,.15]);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;r.add(`spindle`,n.gold,K(.034,.012,.005),[Math.sin(t)*.042,.53+Math.cos(t)*.042,.148],[0,0,-t])}let a=[[.016,0],[.12,.03],[.168,.2],[.142,.44],[.016,.72]],o=[[.09,.02],[.12,.03],[.168,.2],[.142,.44],[.1,.535],[.128,.4],[.146,.2]];for(let[e,t]of[[`hoodL`,1],[`hoodR`,-1]])r.node(e,`hover`,[0,.72,0]),r.add(e,n.ceramic,W(a,.17,.04),void 0,void 0,[t,1,1]),r.add(e,n.gold,W([[.016,0],[.034,.006],[.034,.66],[.016,.72]],.178,.004),void 0,void 0,[t,1,1]),r.add(e,n.gold,W(o,.178,.004),void 0,void 0,[t,1,1]),r.add(e,n.core,W([[.07,.16],[.1,.2],[.07,.3],[.056,.2]],.176,.002),void 0,void 0,[t,1,1]),r.add(e,n.gold,q(.02,10,8),[t*.018,.73,0]);r.node(`prism`,`hover`,[0,1.06,0]),r.add(`prism`,n.plasma,h2(.085),void 0,void 0,[1,1.9,1]),r.add(`prism`,n.light,h2(.115),void 0,void 0,[1,1.9,1]),r.add(`prism`,n.gold,J(.1,.006,28,6),void 0,[Math.PI/2,0,0]);for(let e=0;e<3;e++){let t=`lens`+e;r.node(t,`hover`,[0,.9,0]),r.add(t,n.gold,J(.125,.012,32,8)),r.add(t,n.light,new ml(.118,28)),r.add(t,n.core,J(.07,.004,24,6));for(let e=0;e<4;e++)r.add(t,n.gold,K(.05,.02,.01),[Math.sin(e*Math.PI/2)*.135,Math.cos(e*Math.PI/2)*.135,0],[0,0,-e*Math.PI/2])}r.debris(`hoodL`,`hoodR`,`lens0`,`lens1`,`lens2`,`prism`,`spindle`);let s=r.build(),c=n.glow,l=(e,t,n=1)=>{for(let r=0;r<3;r++){let i=t*.7+r*Math.PI*2/3,a=e.n(`lens`+r),o=.36*n;a.position.set(Math.sin(i)*o,.74+r*.2+Math.sin(t*1.3+r*2)*.03,Math.cos(i)*o),a.rotation.set(Math.sin(t*.9+r)*.3,i,0)}},u=(e,t)=>{e.n(`hoodL`).rotation.z=-t,e.n(`hoodR`).rotation.z=t},d=(e,t)=>{let n=e.home.x*.9;e.n(`hover`).position.y=.04+Math.sin(t*1.2+n)*.03,l(e,t+n),u(e,.17+.03*Math.sin(t*1.2+n));let r=e.n(`prism`);r.rotation.y=t*.9,r.position.y+=Math.sin(t*2+n)*.012},f={align:.85,fire:1.05,cease:1.95,leave:2.4,dur:3.3},p=[0xff3a2a,5963626,4881151];return{rig:s,uniforms:t,attack:{kind:`beam`,power:.55,impact:()=>f.fire+.12},clips:{idle:{duration:9,apply:d},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));e.n(`hover`).position.y+=.1*n,u(e,.17+.3*n),l(e,e.u.uTime.value*2.2,1+.3*n),e.n(`prism`).position.y+=.06*n,e.n(`prism`).rotation.y+=t*4,e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:e=>.55+e.dist*.17,apply(e,t,n){let r=.55+n.dist*.17,i=a4(Y(t,0,r),2.2),a=s4(t,0,r);sb(e,n,i),e.faceDir(lb(n,o5),Z(t,0,r,.15,.2)),ub(e,o5,.22*a);for(let t=0;t<3;t++){let n=e.n(`lens`+t);n.position.lerp(r5.set(0,.95-t*.05,-.35-t*.3),a),n.rotation.set(0,n.rotation.y*(1-a),0)}u(e,.08),n.cue(0,`glide`)}},attack:{duration:f.dur,apply(e,t,r){let i=e.fx,a=r.stage;sb(e,r,a4(Y(t,f.leave,f.dur-.15),2.2)),e.faceDir(r.dir,X(t,0,.35)*(1-X(t,f.dur-.4,f.dur)));let o=X(t,.15,f.align)*(1-X(t,f.cease+.1,f.leave+.2)),s=Z(t,f.fire,f.cease,.05,.25);u(e,.17+.5*o);let l=e.n(`prism`);l.position.y+=.1*o,l.rotation.y+=t*12*o,l.scale.setScalar(1+.5*o+.3*s),e.n(`hover`).position.y+=.14*o,ub(e,r.dir,-.1*s-.08*d4(t,f.fire,14,5));for(let n=0;n<3;n++){let r=e.n(`lens`+n);r.position.lerp(r5.set(0,1.16,.42+n*.36),o),r.rotation.x*=1-o,r.rotation.y*=1-o,r.rotation.z=t*(3+n)*o,r.scale.setScalar(1+(.25+n*.3)*o+.15*s)}e.u.uGlow.value=1+1.4*o+2*s;let d=e.worldOf(`prism`,r5),m=i5.copy(r.target).setY(.75);s5.set(r.dir.z,0,-r.dir.x),i.burst(`gather`,{count:130,life:.7,emit:.6,radius:1,shell:!0,speed:[0,.1],size:[.05,.01],color:0xffffff,color2:c,intensity:3,shape:`spark`,attract:1}).play(t-.3,d,{attract:d}),i.beam(`sight`,{color:c,color2:0xffffff,width:.02,intensity:3}).show(t,d,m,{opacity:Z(t,f.align-.25,f.fire+.05,.1,.05)}),i.beam(`main`,{color:c,color2:0xffffff,width:.22,intensity:5,scale:.6}).show(t,d,m,{opacity:s,width:.22+.05*Math.sin(t*50),head:Y(t,f.fire,f.fire+.1)+.01});let h=e.worldOf(`lens2`,a5);p.forEach((e,n)=>{let r=(n-1)*.09;o5.copy(m).addScaledVector(s5,r*2.2).setY(m.y+(n-1)*.06),i.beam(`fringe`+n,{color:e,color2:0xffffff,width:.1,intensity:2.6,scale:.8}).show(t+n,h,o5,{opacity:s*.85,head:Y(t,f.fire+.02,f.fire+.12)+.01})}),i.glow(`srcGlow`,{color:n.c.hot,intensity:2}).show(d,.4+.8*o+1.2*s,o*.6+s*.5),i.glow(`endGlow`,{color:n.c.hot,intensity:2.2}).show(m,1.6*s+1.5*Q(t,f.fire+.1,5),s*.8),i.burst(`burn`,{count:300,life:.8,emit:.85,radius:.15,dir:[0,.4,1],spread:.75,speed:[1,6],drag:2.5,gravity:[0,-3,0],size:[.07,.01],color:0xffffff,color2:c,intensity:4,shape:`spark`}).play(t-f.fire-.1,m,{dir:r.dir}),i.ground(`burnMark`,{kind:`scorch`,color:c,intensity:2.2}).show(t,r.target,.6,1-Y(t,f.fire,f.dur),Y(t,f.fire+.1,f.fire+.3)*(1-X(t,f.dur-.6,f.dur))),a.light(0,m,c,40*s,7),a.light(1,d,c,10*o+14*s,5),a.shake(.18*s+.3*Q(t,f.fire,6)),a.post.chroma+=.004*s,r.cue(.25,`charge`,.6),r.cue(f.fire-.04,`beam`),r.cue(f.leave,`glide`)}},hit:{duration:.5,apply(e,t,n){db(e,t,n),u(e,.17+.4*Q(t,0,6))}},death:{duration:2.4,apply(e,t,r){u(e,.17+.9*X(t,.1,.8));let i=e.n(`prism`);i.rotation.y+=t*t*30,i.scale.setScalar(1+1.1*Y(t,0,.9)*(.8+.2*Math.sin(t*70))),e.n(`hover`).position.y-=.1*X(t,.3,.9),ub(e,r.kill.dir,.3*X(t,0,.8)),n5(e,t,r,n,{pop:.9,core:e.worldOf(`prism`,r5),size:1.2,stagger:.7,breakAt:.05}),p.forEach((n,r)=>{let i=t*9+r*2.1;i5.copy(r5).add(a5.set(Math.sin(i)*2.5,1.2+r*.5,Math.cos(i)*2.5)),e.fx.beam(`lastLight`+r,{color:n,color2:0xffffff,width:.07,intensity:2.5}).show(t+r,r5,i5,{opacity:Z(t,.3,.95,.2,.05)})})}}}}}var l5=new z,u5=new z,d5=new z,f5=new z,p5=new z,m5=new yn,h5=new wr,g5={pos:new z,look:new z,blend:0},_5=[`leg0`,`leg1`,`leg2`,`leg3`],v5=[0,.5,.5,0],y5=1.14,b5=e=>.8+e.dist*.6,x5={legs:_5,offsets:v5,cyclesPerUnit:1.5,lift:.1,swing:.32,body:`body`,bob:.03,sway:.03,sound:`step`};function S5(e){let t=my(),n=Ex(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.ceramic,n2([[0,.46],[.2,.47],[.32,.52],[.34,.58],[.3,.64],[.14,.7],[.1,.78]],36)),r.add(`body`,n.gold,J(.338,.016,48,8),[0,.58,0],[Math.PI/2,0,0]),r.add(`body`,n.gold,f2(K(.12,.05,.02),8,.3,{y:.6,tilt:-1.1})),r.add(`body`,n.plasma,q(1,14,10),[0,.46,0],void 0,[.12,.03,.12]);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,i=Math.sin(t),a=Math.cos(t);r.add(`body`,n.gold,G([[i*.1,.72,a*.1],[i*.26,.82,a*.26],[i*.3,1,a*.3]],e=>.022*(1-e*.5),12,7)),r.add(`body`,n.ceramic,q(.03,10,8),[i*.3,1,a*.3])}r.node(`back`,`body`,[0,.62,-.31]),r.add(`back`,n.ceramic,W([[-.2,0],[.2,0],[.25,.6],[.14,.98],[0,1.14],[-.14,.98],[-.25,.6]],.05,.02,[[[-.11,.12],[-.14,.58],[0,.94],[.14,.58],[.11,.12]]])),r.add(`back`,n.gold,W([[-.25,.6],[-.14,.98],[0,1.14],[.14,.98],[.25,.6],[.21,.6],[.11,.95],[0,1.08],[-.11,.95],[-.21,.6]],.06,.006)),r.add(`back`,n.gold,J(.27,.012,48,8),[0,.72,-.04]);for(let e=0;e<15;e++){let t=-2.3+e/14*4.6;r.add(`back`,n.gold,K(e%2==0?.36:.2,.04,.012),[Math.sin(t)*.27,.72+Math.cos(t)*.27,-.04],[0,0,-t])}[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([e,t],i)=>{let a=`leg`+i;r.node(a,`body`,[e*.2,.5,t*.19]),r.add(a,n.gold,q(.045,12,10)),r.add(a,n.gold,G([[0,0,0],[e*.16,.1,t*.15],[e*.2,-.2,t*.19],[e*.15,-.48,t*.14]],e=>.03*(1-e*.65),18,7)),r.add(a,n.ceramic,W([[-.045,.1],[.045,.1],[.03,-.14],[0,-.2],[-.03,-.14]],.03,.01),[e*.19,0,t*.18],[0,Math.atan2(e,t),0]),r.add(a,n.gold,q(1,10,8),[e*.15,-.485,t*.14],void 0,[.05,.02,.05])});let i=[[0,0,0],[Math.PI/2,0,.5],[.6,Math.PI/2,0]];[`cageA`,`cageB`,`cageC`].forEach((e,t)=>{r.node(e,`body`,[0,y5,0],i[t]);let a=.3+t*.022;r.add(e,n.gold,J(a,.014,56,8)),r.add(e,n.ceramic,f2(_2(.05,.035,.04,.008),6,a,{start:t*.3}).map(e=>e.rotateX(Math.PI/2))),r.add(e,n.core,J(a-.02,.004,56,6))}),r.node(`star`,`body`,[0,y5,0]),r.add(`star`,n.plasma,q(.19,36,24)),r.node(`crown`,`body`,[0,1.6099999999999999,0]),r.add(`crown`,n.gold,J(.125,.014,36,8),void 0,[Math.PI/2,0,0]),r.add(`crown`,n.gold,f2(K(.13,.05,.02),6,.125,{tilt:.15})),r.add(`crown`,n.core,f2(q(.014,8,6),6,.135,{y:.14})),r.add(`crown`,n.gold,K(.34,.045,.045),[0,.02,0]),r.add(`crown`,n.gold,_2(.17,.035,.035,.008),[0,.22,0]),r.add(`crown`,n.plasma,q(.03,12,10),[0,.02,0]),r.debris(`crown`,`back`,`leg0`,`leg1`,`leg2`,`leg3`,`cageA`,`cageB`,`cageC`,`body`);let a=r.build(),o=n.glow,s=n.c.hot,c=my(),l=Ey(c,{kind:`ghost`,color:s,color2:o,intensity:2.2,scale:.5,speed:2}),u=(e,t)=>e.worldOf(`star`,t),d=(e,t,n,r=0,a=0)=>{let o=[[.5,.9,.2],[.8,.3,.6],[.3,.6,1]];[`cageA`,`cageB`,`cageC`].forEach((s,c)=>{let l=e.n(s);h5.set(i[c][0]+t*o[c][0]*n,i[c][1]+t*o[c][1]*n,i[c][2]+t*o[c][2]*n),l.quaternion.setFromEuler(h5),r>0&&(m5.setFromEuler(h5.set(0,0,t*(2+c))),l.quaternion.slerp(m5,r),l.position.z+=a*(.28+c*.26),l.scale.setScalar(1+a*(.15+c*.3)))})},f=(e,t,n)=>{e.fx.glow(`corona`,{color:o,intensity:1.1}).show(u(e,l5),t,n)},p=(e,t)=>{e.n(`body`).position.y=Math.sin(t*.9)*.012,d(e,t,.6),e.n(`star`).scale.setScalar(1+.04*Math.sin(t*2.3)+.02*Math.sin(t*5.1));let n=e.n(`crown`);n.rotation.y=t*.4,n.position.y+=Math.sin(t*1.4)*.015,f(e,1.15+.08*Math.sin(t*2.3),.5);let r=Math.floor(t/1.7),i=t-r*1.7,a=l4(r)*Math.PI*2;u(e,l5),u5.copy(l5).add(f5.set(Math.sin(a)*.17,.02,Math.cos(a)*.17)),d5.copy(l5).add(f5.set(Math.sin(a+.9)*.17,.05,Math.cos(a+.9)*.17)),f5.copy(l5).add(p5.set(Math.sin(a+.45)*.5,.25*(l4(r+9)-.3),Math.cos(a+.45)*.5)),e.fx.beam(`prom`,{color:o,color2:s,width:.035,intensity:3}).show(t,u5,d5,{control:f5,opacity:Z(i,0,1.3,.3,.5),head:Y(i,0,.5)+.01})},m={open:.6,aim:2,lash:2.5,hit:2.75,close:3.7,walk:4.5},h={fail:1.2,collapse:3,nova:4.4,dur:8.4};return{rig:a,uniforms:t,attack:{kind:`blast`,power:1,impact:()=>m.hit},clips:{idle:{duration:10,apply:p},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.5));d(e,e.u.uTime.value,.6+1.6*n),e.n(`star`).scale.multiplyScalar(1+.18*n),e.n(`crown`).position.y+=.08*n,e.u.uGlow.value=1+.6*n,f(e,1.2+.5*n,.5+.3*n),e.ringBoost=n}},move:{duration:b5,apply(e,t,n){gb(e,t,b5(n),n,x5)}},threat:{duration:1.4,apply(e,t,n){let r=Z(t,0,1.4,.12,.6);d(e,e.u.uTime.value,.6+5*r),e.n(`body`).position.z-=.08*r,e.n(`body`).rotation.x=-.1*r+.03*d4(t,.1,22,3),e.n(`crown`).rotation.z=.12*r*Math.sin(t*40),e.n(`star`).scale.multiplyScalar(1+.25*r*(.7+.3*Math.sin(t*45))),_5.forEach((t,n)=>e.n(t).rotation.z=(n%2?1:-1)*.12*r),e.u.uGlow.value=1+r*(.8+.6*Math.sin(t*38)),e.u.uWash.value.set(.6,.05,.02,.25*r),f(e,1.2+.8*r,.5+.5*r),n.cue(.05,`alarm`)}},attack:{duration:e=>m.walk+b5(e),apply(e,t,r){let i=e.fx,a=r.stage;t<m.walk?(e.place(r.from),e.faceDir(r.dir,X(t,0,.5))):(gb(e,t-m.walk,b5(r),r,x5),t-m.walk<.3&&e.faceDir(r.dir,1));let c=X(t,m.open,m.aim)*(1-X(t,m.close,m.close+.7)),l=X(t,m.aim-.3,m.lash-.05)*(1-X(t,m.close-.2,m.close+.5)),p=Z(t,m.lash,m.close,.06,.45);d(e,e.u.uTime.value,.6+3*(1-c)*Y(t,0,m.open),c,l);let h=Z(t,.2,m.close+.4,.5,.5);e.n(`body`).position.y-=.06*h,_5.forEach((t,n)=>e.n(t).rotation.z=(n%2?1:-1)*.2*h),e.n(`star`).scale.multiplyScalar(1+.75*c+.25*p*Math.sin(t*40)),e.n(`crown`).position.y+=.14*c,e.n(`crown`).rotation.y+=t*5*c,ub(e,r.dir,-.08*p-.14*Q(t,m.lash,4)),e.u.uGlow.value=1+1.3*c+1.5*p,a.dim(.55*Z(t,.4,m.close+.6,.9,.8));let g=u(e,l5),_=u5.copy(r.target).setY(.7);p5.set(r.dir.z,0,-r.dir.x),f(e,1.2+1*c+.6*p,.5+.25*c),i.burst(`gather`,{count:260,life:1,emit:1.4,radius:2.6,shell:!0,speed:[0,.2],size:[.07,.012],color:o,color2:s,intensity:3,shape:`spark`,attract:1}).play(t-.5,g,{attract:g});let v=Math.max(1,r.dist),y=Y(t,m.lash,m.lash+.25),b=Y(t,m.close-.25,m.close+.3);for(let e=0;e<3;e++){let n=Math.sin(t*(5+e)+e*2.1);d5.copy(g).lerp(_,.5).addScaledVector(p5,(e-1)*.5*v*.4+n*.25).setY(1.6+v*.35+e*.3+n*.15),i.beam(`lash`+e,{color:e===0?s:o,color2:0xffffff,width:e===0?.36:.18,intensity:e===0?3.2:2.6,scale:.5,jag:.03}).show(t+e*3,g,_,{control:d5,opacity:p>0||t>m.lash?+(t<m.close+.3):0,head:y+.001,tail:b})}i.burst(`engulf`,{count:420,life:.9,emit:.95,radius:.3,dir:[0,1,0],spread:.8,speed:[1,5.5],drag:1.5,gravity:[0,1.5,0],size:[.12,.015],color:s,color2:n.c.deep,intensity:4,shape:`spark`,turbulence:.4}).play(t-m.hit,_),i.burst(`engulfSmoke`,{count:70,life:2,emit:.9,radius:.4,dir:[0,1,0],spread:.5,speed:[.5,1.8],size:[.6,1.4],color:2759184,color2:328965,shape:`smoke`,opacity:.45}).play(t-m.hit-.1,_),i.glow(`engulfGlow`,{color:o,intensity:.8}).show(_,2*p+1.5*Q(t,m.hit,5),.5*p+.6*Q(t,m.hit,5)),i.ground(`engulfRing`,{kind:`ring`,color:o,color2:0xffffff,intensity:3.5}).show(t,r.target,3.2,Y(t,m.hit,m.hit+.6),1-Y(t,m.hit,m.hit+.6)),i.ground(`engulfScorch`,{kind:`scorch`,color:o,intensity:3}).show(t,r.target,1.1,1-Y(t,m.hit,m.walk+2),Y(t,m.hit,m.hit+.1)*(1-X(t,m.walk+.6,m.walk+1.4))),a.light(0,_,o,26*p+30*Q(t,m.hit,5),8),a.light(1,g,o,8*c+8*p,6),a.shake(.3*p+.9*Q(t,m.hit,3)),a.post.flash+=.22*Q(t,m.hit,10),a.post.flashColor.set(s),a.post.chroma+=.01*Q(t,m.hit,3),a.post.zoomBlur=.5*Q(t,m.hit,5),r.cue(.4,`king_flare`),r.cue(m.lash-.05,`king_lash`)},camera(e,t,n){let r=n.dir;p5.set(r.z,0,-r.x);let i=Math.max(2,n.dist);if(t<m.lash-.15){let e=Y(t,0,m.lash);g5.pos.copy(n.from).addScaledVector(r,.9+.5*e).addScaledVector(p5,-3.2+.4*e).setY(.55+.3*e),g5.look.copy(n.from).addScaledVector(r,.3).setY(1.1),g5.fov=38}else{let e=Y(t,m.lash-.15,m.close+.6);g5.pos.copy(n.from).lerp(n.target,.5).addScaledVector(p5,4.6+i*.8+.6*e).addScaledVector(r,-.6).setY(1.5+i*.2),g5.look.copy(n.from).lerp(n.target,.5).setY(1.25+i*.1),g5.fov=44}return g5.blend=Z(t,.05,m.close+.9,.45,.9),g5.dof=.45,g5},rate:e=>c4(e,[[m.lash+.1,1],[m.hit-.05,.35],[m.hit+.2,.35],[m.hit+.7,1]])},hit:{duration:.55,apply(e,t,n){db(e,t,n,.6),d(e,e.u.uTime.value,.6+6*Q(t,0,3)),e.n(`crown`).rotation.z=.2*d4(t,0,20,5)}},death:{duration:h.dur,apply(e,t,r){let i=r.kill,a=e.fx,p=r.stage,m=h.nova,g=t<m;db(e,t,r,.8);let _=X(t,.2,h.fail);ub(e,i.dir,.22*_),e.n(`body`).position.y-=.1*_,e.n(`leg0`).rotation.z=-.5*_,e.n(`leg2`).rotation.z=-.35*_,e.n(`back`).rotation.x=-.35*X(t,1.6,2.8);let v=Y(t,.3,h.collapse);d(e,t,.6+14*v*v),[`cageA`,`cageB`,`cageC`].forEach((n,r)=>{let i=t-(1.3+r*.55);if(i<=0||!g)return;let a=e.n(n),o=r*2.3+.7;a.position.x+=Math.sin(o)*2.6*i,a.position.z+=Math.cos(o)*2.6*i,a.position.y+=2.2*i-4.9*i*i,a.position.y<.1&&(a.position.y=.1),a.scale.setScalar(1+i*.3)});let y=e.n(`crown`);y.position.y+=.5*X(t,1,h.collapse)+.03*Math.sin(t*50)*v,y.rotation.y+=t*t*2;let b=e.n(`star`),x=1+1.5*v*v+.25*v*u4(t*17),S=r4(Y(t,h.collapse,m-.1),2.2);b.scale.setScalar(g?x*(1-.94*S):.001);let C=u(e,l5);e.u.uGlow.value=g?1+2.2*v-.8*S:0,e.u.uWash.value.set(1,.95,.9,.35*v*!!g),f(e,g?(1.3+3.2*v)*(1-.96*S):0,g?.6+.4*v:0);for(let e=0;e<3;e++){let n=Math.floor(t/.22)+e*17,r=l4(n)*Math.PI*2,i=(1.2+2.4*l4(n+3))*v;u5.copy(C).add(f5.set(Math.sin(r)*i,(l4(n+5)-.2)*i,Math.cos(r)*i)),d5.copy(C).lerp(u5,.5).add(f5.set(0,.6*i*l4(n+7),0)),a.beam(`flare`+e,{color:o,color2:s,width:.12,intensity:3.5,jag:.04}).show(t+e,C,u5,{control:d5,opacity:g&&t>.6&&t<h.collapse+.4?v:0})}a.burst(`fallIn`,{count:420,life:.9,emit:1.1,radius:4.2,shell:!0,speed:[0,.2],size:[.08,.012],color:o,color2:s,intensity:3.2,shape:`spark`,attract:1}).play(t-h.collapse+.2,C,{attract:C});let w=Z(t,h.collapse,m,.9,.02);p.dim(.3*v*!!g+.65*w+.5*Z(t,m,h.dur,.02,2.5)),p.post.saturation*=1-.5*w,g&&e.rig.root.scale.setScalar(1-.12*S);let T=t-m,E=Q(t,m,2.2);g||(e.rig.scatter(T,{dir:e.localDir(i.dir,f5),force:5.5*(.7+.3*pb(r)),burst:1.2,lift:.9,spin:9}),e.u.uFade.value=0,e.ground=0),c.uTime.value=t;let D=a.custom(`nova`,()=>{let e=new H(new lf(1,48,32),l);return e.renderOrder=23,e});!g&&T<1.5&&(D.visible=!0,D.position.copy(C),D.scale.setScalar(.3+11*i4(Y(T,0,1.5),2.4)),c.uFade.value=(1-Y(T,.15,1.5))*1.4),a.glow(`novaGlow`,{color:o,intensity:1.4,depthTest:!1}).show(C,8*E+3*Q(t,m,.7),.7*E+.2*Q(t,m,.7));let O=u5.copy(e.root.position).setY(0);a.ground(`novaRing0`,{kind:`ring`,color:s,color2:0xffffff,intensity:5}).show(t,O,6,Y(T,0,.7),1-Y(T,.1,.7)),a.ground(`novaRing1`,{kind:`ring`,color:o,color2:s,intensity:4}).show(t,O,9,Y(T,.15,1.3),1-Y(T,.4,1.3)),a.ground(`novaRing2`,{kind:`ring`,color:n.c.deep,color2:o,intensity:3}).show(t,O,13,Y(T,.35,2.2),1-Y(T,.8,2.2)),a.ground(`novaScorch`,{kind:`scorch`,color:o,intensity:4}).show(t,O,2.4,1-Y(T,0,4),Y(T,0,.1)*(1-X(t,h.dur-1.2,h.dur))),a.ground(`novaCracks`,{kind:`cracks`,color:s,color2:n.c.deep,intensity:3.5}).show(t,O,3.6,Y(T,0,.5),+(T>0)*(1-X(T,1.2,3.6))),a.burst(`novaSparks`,{count:900,life:2,spread:1,dir:[0,1,0],speed:[3,16],drag:1.6,gravity:[0,-4,0],size:[.11,.012],color:0xffffff,color2:o,intensity:5,shape:`spark`}).play(T,C),a.burst(`novaEmbers`,{count:520,life:3.4,emit:.6,radius:3.5,radiusScale:[1,.6,1],dir:[0,1,0],spread:.9,speed:[.2,1.6],gravity:[0,-.5,0],size:[.07,.012],color:s,color2:n.c.deep,intensity:3,turbulence:.7,turbFreq:.6}).play(T-.2,C),a.burst(`novaSmoke`,{count:90,life:3.2,emit:.7,radius:.9,dir:[0,1,0],spread:.8,speed:[.5,2.6],size:[1,2.6],color:2759184,color2:328965,shape:`smoke`,opacity:.45}).play(T-.15,O),p.light(0,C,g?o:s,g?20*v*(1-S):260*Q(t,m,1.6),g?8:26),p.shake(g?.35*v*v*(1-S):2.2*Q(t,m,1.4)),p.post.flash+=+Q(t,m,7),p.post.flashColor.set(s),p.post.chroma+=.004*v*!!g+.02*Q(t,m,1.8),p.post.zoomBlur=.9*Q(t,m,2.4),p.post.bloom*=1+.6*Q(t,m,1),fb(e,t,r,{at:m+1.6,dur:1.9,dir:0}),r.cue(.3,`king_fail`),r.cue(h.collapse,`king_implode`),r.cue(m-.04,`king_nova`)},camera(e,t){let n=d5.copy(e.home).setY(y5);if(t<h.collapse){let r=e.facing+.9+t*.22;g5.pos.set(n.x+Math.sin(r)*3.6,1+t*.12,n.z+Math.cos(r)*3.6),g5.look.copy(n),g5.fov=38}else if(t<h.nova){let r=n4(Y(t,h.collapse,h.nova)),i=e.facing+.9+h.collapse*.22+r*.25,a=3.6-1.7*r;g5.pos.set(n.x+Math.sin(i)*a,1.36-.2*r,n.z+Math.cos(i)*a),g5.look.copy(n),g5.fov=38-10*r}else{let r=i4(Y(t,h.nova,h.dur),3),i=e.facing+1.5+r*.5,a=4.5+8.5*r;g5.pos.set(n.x+Math.sin(i)*a,1.4+6*r,n.z+Math.cos(i)*a),g5.look.copy(n).setY(y5-.6*r),g5.fov=44}return g5.blend=Z(t,.05,h.dur,.5,1.1),g5.dof=.4,g5},rate:e=>c4(e,[[h.nova-.5,1],[h.nova-.15,.3],[h.nova+.35,.3],[h.nova+1.2,1]])}}}}var C5=new z,w5=new z,T5=new z,E5=new z,e7=new z,t7=new z,n7=new z;function r7(e,t,n){let r=t.x-e.x,i=t.z-e.z;return Math.abs(r)>Math.abs(i)?n.set(t.x,0,e.z):n.set(e.x,0,t.z)}function i7(e){let t=my(),n=Ex(t,e),r=new Sb;r.node(`hover`,null),r.node(`frame`,`hover`,[0,.58,0]),r.add(`frame`,n.ceramic,q(1,24,18),[0,.02,.06],void 0,[.19,.22,.26]),r.add(`frame`,n.ceramic,G([[0,.02,0],[0,0,-.26],[0,.06,-.5]],e=>.17*(1-e*.78),16,12)),r.add(`frame`,n.gold,W([[-.3,.02],[.24,.02],[.3,-.05],[.1,-.13],[-.2,-.1]],.05,.015),[0,-.14,-.05],[0,-Math.PI/2,0]),r.add(`frame`,n.plasma,q(1,14,10),[0,-.21,0],void 0,[.09,.03,.13]),r.add(`frame`,n.gold,J(.185,.014,32,8),[0,.02,-.1],[0,0,0],[1,1.05,1]),r.add(`frame`,n.ceramic,W([[-.17,.12],[.17,.12],[.15,-.08],[0,-.2],[-.15,-.08]],.05,.02),[0,0,.29],[-.22,0,0]),r.add(`frame`,n.gold,W([[-.17,.12],[-.15,-.08],[0,-.2],[.15,-.08],[.17,.12],[.145,.105],[.128,-.07],[0,-.17],[-.128,-.07],[-.145,.105]],.06,.004),[0,0,.29],[-.22,0,0]),r.add(`frame`,n.core,q(.03,12,10),[0,.01,.325]),r.add(`frame`,n.gold,J(.042,.009,20,6),[0,.01,.322],[-.22,0,0]);for(let e of[-1,1])r.add(`frame`,n.gold,q(1,14,10),[e*.17,.1,.16],void 0,[.07,.06,.09]);r.add(`frame`,n.gold,W([[-.1,0],[.1,0],[.13,.06],[0,.12],[-.13,.06]],.2,.02),[0,.2,-.12],[-Math.PI/2,0,0]);for(let e of[-1,1])r.add(`frame`,n.ceramic,W([[-.05,.05],[.05,.05],[.06,-.12],[.02,-.36],[-.02,-.36],[-.06,-.12]],.03,.01),[e*.15,-.12,.2],[.25,e*.25,e*.12]),r.add(`frame`,n.core,W([[-.012,-.08],[.012,-.08],[.006,-.3],[-.006,-.3]],.034,.002),[e*.15,-.12,.2],[.25,e*.25,e*.12]);r.node(`neck`,`frame`,[0,.14,.17]),r.add(`neck`,n.ceramic,G([[0,0,0],[0,.2,.07],[0,.42,.05]],e=>.105-.035*e,14,12));for(let e=0;e<4;e++){let t=e/3;r.add(`neck`,n.gold,J(.106-.03*t,.012,24,8),[0,.04+t*.33,.012+.055*Math.sin(t*2.2)],[Math.PI/2-.32+.3*t,0,0])}r.add(`neck`,n.ceramic,W([[-.06,0],[.06,0],[.04,.36],[-.04,.36]],.03,.012),[0,.03,.1],[.18,0,0]);for(let e=0;e<6;e++){let t=e/5;r.add(`neck`,n.feather,s2(.3-.1*t,.09),[0,.06+t*.36,-.06+.03*t],[0,Math.PI/2,.75-.25*t]),r.add(`neck`,n.gold,K(.06,.02,.014),[0,.06+t*.36,-.085+.03*t],[-.9,0,0])}r.node(`head`,`neck`,[0,.45,.05]),r.add(`head`,n.ceramic,W([[-.09,.1],[0,.15],[.1,.09],[.3,-.05],[.31,-.13],[.2,-.15],[.08,-.1],[-.07,-.07]],.075,.03),void 0,[0,-Math.PI/2,0]),r.add(`head`,n.ceramic,q(1,20,14),[0,.035,0],void 0,[.082,.095,.105]),r.add(`head`,n.ceramic,p2(.04,.066,.24,10),[0,-.035,.19],[Math.PI/2+.6,0,0],[1,1,.85]);for(let e of[-1,1])r.add(`head`,n.ceramic,q(1,14,10),[e*.052,-.035,.05],void 0,[.04,.075,.09]);r.add(`head`,n.gold,p2(.046,.05,.03,10),[0,-.105,.295],[Math.PI/2+.6,0,0],[1,1,.85]),r.add(`head`,n.gold,W([[0,.155],[.1,.095],[.3,-.045],[.31,-.075],[.09,.06],[0,.12]],.05,.01),void 0,[0,-Math.PI/2,0]);for(let e of[-1,1])r.add(`head`,n.core,W([[0,0],[.07,-.02],[.075,-.035],[0,-.022]],.012,.002),[e*.078,.06,.03],[0,-Math.PI/2+e*.25,0]),r.add(`head`,n.gold,K(.17,.05,.016),[e*.055,.11,-.05],[-.45,0,-e*.3]),r.add(`head`,n.gold,W([[0,.02],[.1,-.03],[.1,-.06],[0,-.05]],.008,.003),[e*.07,-.02,.06],[0,-Math.PI/2+e*.3,0]);r.add(`head`,n.plasma,q(1,10,8),[0,-.1,.3],void 0,[.03,.015,.012]);for(let[e,t]of[[`podL`,1],[`podR`,-1]])r.node(e,`frame`,[t*.21,0,-.3]),r.add(e,n.ceramic,p2(.07,.055,.26,14),void 0,[Math.PI/2,0,0]),r.add(e,n.gold,J(.072,.012,20,8),[0,0,-.1]),r.add(e,n.plasma,p2(.05,.05,.02,14),[0,0,-.135],[Math.PI/2,0,0]),r.add(e,n.gold,W([[0,0],[.12,.04],[.03,.14]],.02,.006),[t*.05,.02,0],[0,0,t>0?-.5:Math.PI+.5]);r.node(`tail`,`frame`,[0,.08,-.5]),r.add(`tail`,n.feather,s2(.55,.16,.25),void 0,[0,Math.PI/2,.5]),r.add(`tail`,n.feather,s2(.4,.12,.2),[0,-.03,0],[0,Math.PI/2,.15]),r.node(`lance`,`hover`,[-.27,.72,.08],[-1.15,0,0]),r.add(`lance`,n.gold,p2(.016,.02,.9,10),[0,0,.1],[Math.PI/2,0,0]),r.add(`lance`,n.ceramic,m2(.085,.2,16),[0,0,.42],[Math.PI/2,0,0]),r.add(`lance`,n.gold,J(.085,.01,20,6),[0,0,.325]),r.add(`lance`,n.gold,q(.03,10,8),[0,0,-.35]),r.node(`point`,`lance`,[0,0,.52]),r.add(`point`,n.light,K(.62,.085,.085),void 0,[Math.PI/2,0,0]),r.add(`point`,n.core,K(.5,.022,.022),void 0,[Math.PI/2,0,0]),r.debris(`neck`,`podL`,`podR`,`tail`,`lance`,`frame`);let i=r.build(),a=n.glow,o=(e,t)=>{let n=e.home.x*.8;e.n(`hover`).position.y=.02+Math.sin(t*1.5+n)*.03;let r=e.n(`frame`);r.rotation.x=Math.sin(t*.75+n)*.04;let i=Math.max(0,Math.sin(t*.45+n))**12;e.n(`neck`).rotation.x=Math.sin(t*.9+n)*.05-i*.3,e.n(`head`).rotation.x=.1+Math.sin(t*1.1+n)*.05+i*.3,e.n(`head`).rotation.y=Math.sin(t*.4+n)*.2,e.n(`tail`).rotation.y=Math.sin(t*2.1+n)*.2,e.n(`lance`).rotation.x+=Math.sin(t*1.2+n)*.03},s=(e,t)=>{e.u.uDissolve.value=t,e.u.uDissolveDir.value=0,e.u.uDissolveColor.value.copy(a),e.u.uFade.value=1-t,e.rig.root.scale.set(1-.5*t,1-.3*t,1+2.2*t),e.ground=1-t},c=(e,t,n,r,i,o,c,l)=>{let u=e.fx;r7(r,i,E5);let d=Y(t,o,o+.16),f=Y(t,c-.16,c);t<o+.16?s(e,r4(d,2)):t<c-.16?(s(e,1),e.root.visible=!1):s(e,1-i4(f,2));let p=Y(t,o+.05,c-.08),m=.75;C5.copy(r).setY(m),w5.copy(E5).setY(m),T5.copy(i).setY(m);let h=C5.distanceTo(w5),g=w5.distanceTo(T5),_=h/Math.max(.001,h+g),v=Z(t,o,c+.25,.08,.3);u.beam(l+`A`,{color:a,color2:0xffffff,width:.16,intensity:4}).show(t,C5,w5,{opacity:v,head:Y(p,0,_)+.001,tail:Math.max(0,Y(p,.25,_+.4))}),u.beam(l+`B`,{color:a,color2:0xffffff,width:.16,intensity:4}).show(t,w5,T5,{opacity:p>_?v:0,head:Y(p,_,1)+.001,tail:Math.max(0,Y(p,_+.35,1.3))}),u.burst(l+`Out`,{count:110,life:.6,radius:.3,radiusScale:[1,1.5,1],spread:1,speed:[.5,2.5],drag:3,size:[.07,.01],color:0xffffff,color2:a,intensity:3.5,shape:`spark`}).play(t-o-.1,C5),u.burst(l+`In`,{count:140,life:.7,radius:.3,radiusScale:[1,1.5,1],spread:1,speed:[.5,3],drag:3,size:[.07,.01],color:0xffffff,color2:a,intensity:3.5,shape:`spark`}).play(t-c+.14,T5),u.ground(l+`Ring`,{kind:`ring`,color:a,color2:0xffffff,intensity:3}).show(t,i,1.3,Y(t,c-.14,c+.3),1-Y(t,c-.14,c+.3)),n.stage.light(1,t<(o+c)/2?C5:T5,a,16*(Q(t,o+.1,6)+Q(t,c-.14,6)),5),n.cue(o,`blink`),n.cue(c-.16,`blink_in`)},l=(e,t)=>{e.n(`frame`).rotation.x-=.32*t,e.n(`neck`).rotation.x-=.25*t,e.n(`head`).rotation.x+=.35*t,e.n(`hover`).position.y+=.1*t,e.n(`podL`).scale.setScalar(1+.3*t),e.n(`podR`).scale.setScalar(1+.3*t)},u=1.3,d={out:.42,in:.95,dive0:1.12,hit:1.3,dur:3.3};return{rig:i,uniforms:t,attack:{kind:`pierce`,power:.55,impact:()=>d.hit},clips:{idle:{duration:8,apply:o},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));l(e,.55*n),e.n(`lance`).rotation.x=-1.15+.5*n,e.n(`point`).scale.setScalar(1+.25*n),e.u.uGlow.value=1+.8*n,e.ringBoost=n}},move:{duration:u,apply(e,t,n){let r=t>.6;e.place(r?n.to:n.from),r7(n.from,n.to,E5),t7.copy(r?n.to:E5).sub(r?E5:n.from),e.faceDir(t7,r?1-X(t,1,u):X(t,0,.25)),l(e,Z(t,0,.45,.25,.08)+.5*Q(t,.86,5)),e.n(`hover`).position.y+=.25*Q(t,.84,4)-.05*d4(t,.9,12,5),e.u.uGlow.value=1+1.5*Z(t,.1,1,.3,.2),c(e,t,n,n.from,n.to,.38,.9,`mv`)}},attack:{duration:d.dur,apply(e,t,r){let i=e.fx,o=r.stage,s=e7.copy(r.target).addScaledVector(r.dir,-1.9),u=n7.copy(r.target).addScaledVector(r.dir,1),f=e.n(`lance`),p=X(t,d.in-.1,d.dive0)*(1-X(t,1.9,2.4));if(f.rotation.x=t4(-1.15,.38,p),f.position.y-=.1*p,e.n(`point`).scale.set(1+.4*p,1+.4*p,1+.9*p+1.2*Q(t,d.dive0,4)),e.u.uGlow.value=1+1.6*Z(t,.1,2,.3,.5)+2*Q(t,d.hit,5),t<d.in)e.place(r.from),e.faceDir(r.dir,X(t,0,.25)),l(e,Z(t,0,.5,.25,.08));else if(t<d.dive0)e.place(s,1.55),e.faceDir(r.dir,1),e.n(`frame`).rotation.x+=.5;else if(t<1.7){let n=i4(Y(t,d.dive0,1.55),1.8);e.root.position.lerpVectors(s,u,n),e.root.position.y=1.55*(1-i4(Y(t,d.dive0,1.36),1.6)),e.faceDir(r.dir,1),e.n(`frame`).rotation.x+=.5*(1-Y(t,1.25,1.5))-.25*d4(t,1.5,10,5)}else{let n=X(t,2.35,3.05);e.root.position.lerpVectors(u,r.to,n),t7.copy(r.dir).multiplyScalar(-1),e.faceDir(t<3?t7:r.dir,t<3?X(t,1.75,2.3)*(1-X(t,2.9,3)):0),l(e,.7*Z(t,1.7,2.3,.2,.3)),e.n(`hover`).position.y+=.04*Math.abs(Math.sin(n*Math.PI*3))*Z(t,2.35,3.05,.1,.1)}c(e,t,r,r.from,s,d.out,d.in+.02,`at`),t>=d.in-.14&&t<d.dive0&&(e.root.position.y=1.55);let m=C5.copy(r.target).setY(.7);w5.copy(s).setY(1.6),T5.copy(u).setY(.5),i.beam(`diveTrail`,{color:a,color2:0xffffff,width:.3,intensity:4.5,taper:.5}).show(t,w5,T5,{opacity:Z(t,d.dive0,1.85,.05,.4),head:Y(t,d.dive0,1.5)+.01,tail:Y(t,d.dive0+.15,1.9)}),i.burst(`diveHit`,{count:260,life:.9,dir:[0,.35,1],spread:.6,speed:[2,9],drag:2.2,gravity:[0,-5,0],size:[.09,.01],color:0xffffff,color2:a,intensity:4.5,shape:`spark`}).play(t-d.hit,m,{dir:r.dir}),i.glow(`diveGlow`,{color:n.c.hot,intensity:2.2}).show(m,2.4*Q(t,d.hit,6),Q(t,d.hit,6)),i.ground(`diveRing`,{kind:`ring`,color:a,color2:0xffffff,intensity:3}).show(t,r.target,2.2,Y(t,d.hit,d.hit+.45),1-Y(t,d.hit,d.hit+.45)),o.light(0,m,a,40*Q(t,d.hit,6),7),o.shake(.55*Q(t,d.hit,5)),o.post.chroma+=.006*Q(t,d.hit,5),o.post.zoomBlur=.3*Q(t,d.hit,7),r.cue(d.hit-.05,`pierce`,1.3)},rate:e=>c4(e,[[d.dive0+.1,1],[d.hit-.02,.35],[d.hit+.1,.35],[d.hit+.3,1]])},hit:{duration:.5,apply(e,t,n){db(e,t,n),l(e,.6*Q(t,0,5))}},death:{duration:2.4,apply(e,t,r){let i=r.kill,a=X(t,0,.9);e.root.rotation.y+=a*a*7,e.n(`hover`).position.y-=.3*r4(Y(t,.3,.9),2),ub(e,i.dir,.6*a),e.n(`podL`).scale.setScalar(1-.5*a),e.n(`neck`).rotation.x-=.6*X(t,0,.4),e.root.position.addScaledVector(i.dir,.4*X(t,0,.9)),n5(e,t,r,n,{pop:.95,core:e.worldOf(`frame`,C5),size:1.2,breakAt:.75,stagger:.2})}}}}}var a7=new z,o7=new z,s7=new z,c7=new z;function l7(e){let t=my(),n=Ex(t,e),r=new Sb;r.node(`hover`,null),r.node(`body`,`hover`,[0,0,0]),r.add(`body`,n.ceramic,n2([[.05,.2],[.105,.215],[.146,.3],[.15,.4],[.118,.55],[.096,.645],[.11,.7],[.07,.8]],32,!0)),r.add(`body`,n.ceramic,n2([[.072,.81],[.14,.775],[.19,.69],[.196,.655],[.17,.66],[.1,.74]],32)),r.add(`body`,n.gold,J(.194,.011,40,8),[0,.658,0],[Math.PI/2,0,0]),r.add(`body`,n.gold,J(.108,.013,32,8),[0,.215,0],[Math.PI/2,0,0]),r.add(`body`,n.gold,J(.103,.014,28,8),[0,.635,0],[Math.PI/2,0,0]),r.add(`body`,n.gold,J(.074,.012,24,8),[0,.8,0],[Math.PI/2,0,0]),r.add(`body`,n.plasma,q(1,16,10),[0,.212,0],void 0,[.08,.028,.08]),r.add(`body`,n.gold,f2(K(.33,.016,.012),6,.149,{y:.27,tilt:-.17,start:Math.PI/6})),r.add(`body`,n.core,f2(K(.16,.008,.006),6,.151,{y:.31,tilt:-.07}).filter((e,t)=>t!==0)),r.add(`body`,n.gold,W([[-.034,0],[.034,0],[.046,-.25],[0,-.33],[-.046,-.25]],.014,.004),[0,.63,.106],[-.2,0,0]),r.add(`body`,n.core,W([[0,.034],[.022,0],[0,-.034],[-.022,0]],.008,.002),[0,.47,.147],[-.2,0,0]),r.add(`body`,n.gold,q(.02,10,8),[0,.63,.106]),r.node(`head`,`body`,[0,.87,0]);let i=n2([[.07,-.07],[.098,-.02],[.1,.04],[.072,.1],[.035,.15],[.006,.19]],24,!0);i.rotateX(-.28),r.add(`head`,n.ceramic,i),r.add(`head`,n.dark,q(1,16,12),[0,.01,.052],void 0,[.072,.07,.05]),r.add(`head`,n.core,W([[-.05,-.006],[.05,-.006],[.058,.007],[-.058,.007]],.016,.002),[0,.014,.094]),r.add(`head`,n.gold,J(.1,.009,28,6,Math.PI*1.1),[0,.045,0],[Math.PI/2-.1,0,-Math.PI*.05]),r.add(`head`,n.gold,W([[0,-.03],[.012,.02],[0,.11],[-.012,.02]],.01,.003),[0,.07,.085],[-.5,0,0]),r.add(`head`,n.gold,J(.112,.007,28,6),[0,.03,-.085]);for(let e=0;e<7;e++){let t=-1.35+e*.45;r.add(`head`,n.gold,K(e%2?.05:.085,.018,.008),[Math.sin(t)*.112,.03+Math.cos(t)*.112,-.085],[0,0,-t])}let a=[[0,.13],[.062,.05],[.048,-.15],[0,-.26],[-.048,-.15],[-.062,.05]];for(let[e,t]of[[`finL`,1],[`finR`,-1]])r.node(e,`body`,[t*.255,.6,-.01],[0,0,-t*.16]),r.add(e,n.ceramic,W(a,.024,.009),void 0,[0,t*Math.PI/2,0]),r.add(e,n.gold,K(.34,.018,.012),[t*.014,.11,0],[0,0,Math.PI]),r.add(e,n.gold,q(.022,10,8),[t*.016,.03,0]),r.add(e,n.core,W([[.02,-.02],[.036,-.14],[.026,-.14],[.012,-.03]],.004,.001),[t*.014,0,0],[0,t*Math.PI/2,0]),r.add(e,n.core,W([[-.02,-.02],[-.012,-.03],[-.026,-.14],[-.036,-.14]],.004,.001),[t*.014,0,0],[0,t*Math.PI/2,0]);r.node(`pike`,`hover`,[-.3,.56,.08]),r.add(`pike`,n.gold,p2(.012,.012,.76,8),[0,0,0]),r.add(`pike`,n.gold,q(.022,10,8),[0,-.38,0]),r.add(`pike`,n.gold,K(.07,.02,.02),[0,-.39,0],[0,0,Math.PI]),r.add(`pike`,n.gold,J(.03,.008,16,6),[0,.36,0],[Math.PI/2,0,0]),r.add(`pike`,n.ceramic,p2(.026,.016,.11,10),[0,.3,0]),r.add(`pike`,n.gold,J(.02,.006,14,6),[0,.1,0],[Math.PI/2,0,0]),r.node(`tip`,`pike`,[0,.37,0]),r.add(`tip`,n.light,K(.32,.075,.03)),r.add(`tip`,n.core,K(.23,.02,.012)),r.add(`tip`,n.light,K(.12,.04,.02),[.012,.02,0],[0,0,-.95]),r.add(`tip`,n.light,K(.12,.04,.02),[-.012,.02,0],[0,0,.95]),r.node(`ring`,`hover`,[0,.11,0]),r.add(`ring`,n.gold,J(.21,.012,40,8),void 0,[Math.PI/2,0,0]),r.add(`ring`,n.core,J(.175,.006,40,6),void 0,[Math.PI/2,0,0]);for(let e=0;e<3;e++)r.add(`ring`,n.ceramic,q(.022,10,8),[Math.sin(e*Math.PI*2/3)*.21,0,Math.cos(e*Math.PI*2/3)*.21]);r.debris(`head`,`finL`,`finR`,`pike`,`ring`,`body`);let o=r.build(),s=n.glow,c=(e,t)=>{let n=e.home.x*1.7+e.home.z*.9,r=e.n(`hover`);r.position.y=.03+Math.sin(t*1.6+n)*.03,e.n(`ring`).rotation.set(Math.sin(t*.9+n)*.12,t*1.4+n,Math.cos(t*.7+n)*.12),e.n(`head`).rotation.y=Math.sin(t*.6+n)*.45,e.n(`finL`).rotation.z+=Math.sin(t*1.6+n)*.08,e.n(`finR`).rotation.z-=Math.sin(t*1.6+n)*.08;let i=e.n(`pike`);i.position.y+=Math.sin(t*1.6+n+1)*.025,i.rotation.z=Math.sin(t*.8+n)*.05},l=(e,t,n)=>{let r=e.n(`pike`);r.rotation.x=t*1.5,r.position.y+=t*.12,r.position.z+=n,r.position.x+=t*.07};return{rig:o,uniforms:t,attack:{kind:`pierce`,power:.3,impact:()=>.62},clips:{idle:{duration:6,apply:c},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.35));e.n(`hover`).position.y+=.09*n,l(e,.35*n,0),e.n(`tip`).scale.setScalar(1+.35*n),e.n(`ring`).rotation.y+=t*4,e.u.uGlow.value=1+.7*n,e.ringBoost=n}},move:{duration:e=>.5+e.dist*.2,apply(e,t,n){let r=.5+n.dist*.2;sb(e,n,a4(Y(t,0,r),2.2)),e.faceDir(lb(n,s7),Z(t,0,r,.15,.2));let i=s4(t,0,r);ub(e,s7,.28*i-.12*d4(t,r-.12,13,6)),e.n(`ring`).rotation.x-=.5*i,e.n(`hover`).position.y+=.05*i,n.cue(0,`hover`)}},attack:{duration:2.05,apply(e,t,r){let i=e.fx;c7.copy(r.target).addScaledVector(r.dir,-.62);let a=i4(Y(t,.42,.62),2.5),o=a4(Y(t,1.35,1.9),2);cb(e,r.from,c7,a),o>0&&cb(e,c7,r.to,o),e.faceDir(r.dir,X(t,0,.3)*(1-X(t,1.75,2.05)));let c=X(t,0,.4),u=Z(t,0,1.3,.35,.35);l(e,u,-.2*c*(1-a)+.3*a*(1-X(t,.75,1.2))),ub(e,r.dir,-.2*c*(1-a)+.3*s4(t,.42,.9)),e.n(`tip`).scale.set(1+.5*u,1+1.6*Q(t,.55,3)+.5*u,1+.5*u),e.u.uGlow.value=1+u+2*Q(t,.62,5);let d=e.worldOf(`tip`,a7,o7.set(0,.3,0));i.burst(`poke`,{count:110,life:.6,dir:[0,.3,1],spread:.55,speed:[1,5],drag:2.5,gravity:[0,-3,0],size:[.07,.01],color:0xffffff,color2:s,intensity:4,shape:`spark`}).play(t-.62,d,{dir:r.dir}),i.glow(`pokeGlow`,{color:n.c.hot,intensity:2.5}).show(d,1.3*Q(t,.62,7),Q(t,.62,7)),o7.copy(d).addScaledVector(r.dir,-1.2),i.beam(`streak`,{color:s,color2:0xffffff,width:.1,intensity:3.5,taper:.6}).show(t,o7,d,{opacity:Z(t,.5,.78,.06,.16)}),r.stage.light(0,d,s,14*Q(t,.62,7),4),r.stage.shake(.25*Q(t,.62,7)),r.cue(.5,`pierce`),r.cue(1.35,`hover`,.6)}},hit:{duration:.45,apply(e,t,n){db(e,t,n),e.n(`ring`).rotation.z+=.5*d4(t,0,20,6)}},death:{duration:2.1,apply(e,t,r){let i=r.kill,a=e.n(`pike`);a.rotation.z-=1.2*X(t,0,.4),e.n(`hover`).position.y-=.1*c4(t,[[0,0],[.5,1]]),ub(e,i.dir,.5*X(t,0,.6)),e.n(`head`).rotation.x=-.5*X(t,0,.3),n5(e,t,r,n,{pop:.6,core:e.worldOf(`body`,a7,o7.set(0,.48,0)),size:.8})}}}}}var u7=new z,d7=new z,f7=new z,p7=new z,m7=new z,h7={pos:new z,look:new z,blend:0},g7=[[1.28,.55],[.85,.8],[.25,.95]],_7=[[.98,.06],[.3,0],[-.42,.06]];function v7(e,t,n,r=1,i=0){for(let a=0;a<6;a++){let o=a>>1,s=a&1?-1:1,c=Math.sin(n*1.7-o*.8)*.07*r*(1+t),l=t4(g7[o][0],_7[o][0],t)+c,u=t4(g7[o][1],_7[o][1],t)+i+Math.cos(n*1.7-o*.8)*.03*r,d=e.n(`wing`+a);d.rotation.set(0,s*u,s*l),d.scale.setScalar(.66+.5*t)}}function y7(e,t,n){for(let r=0;r<8;r++)e.n(`petal`+r).rotation.x=-.17-t-.035*Math.sin(n*1.3+r*1.1)}function b7(e,t){return e.worldOf(`torso`,t,f7.set(0,.37,.13))}function x7(e){let t=my(),n=Ex(t,e),r=new Sb;r.node(`hover`,null),r.node(`skirt`,`hover`,[0,.95,0]),r.add(`skirt`,n.ceramic,n2([[.004,-.86],[.035,-.74],[.075,-.5],[.13,-.26],[.185,-.05],[.18,.02],[.11,.07]],32,!0)),r.add(`skirt`,n.gold,J(.19,.016,44,8),[0,-.035,0],[Math.PI/2,0,0]),r.add(`skirt`,n.gold,n2([[0,-.93],[.026,-.84],[.014,-.76]],12)),r.add(`skirt`,n.core,J(.132,.007,36,6),[0,-.26,0],[Math.PI/2,0,0]);let i=[[-.07,0],[.07,0],[.05,-.2],[0,-.3],[-.05,-.2]];for(let e=0;e<8;e++){let t=e/8*Math.PI*2+Math.PI/8;r.add(`skirt`,n.gold,c2(c2(W(i,.016,.006),void 0,[-.62,0,0]),[Math.sin(t)*.185,0,Math.cos(t)*.185],[0,t,0]))}let a=[[-.06,0],[.06,0],[.105,-.35],[.072,-.7],[0,-.88],[-.072,-.7],[-.105,-.35]];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;r.node(`petal`+e,`skirt`,[Math.sin(t)*.195,-.04,Math.cos(t)*.195],[0,t,0]),r.add(`petal`+e,n.ceramic,W(a,.026,.01)),r.add(`petal`+e,n.gold,K(.8,.028,.02),[0,-.03,.015],[0,0,Math.PI]),r.add(`petal`+e,n.core,W([[-.034,-.34],[.034,-.34],[0,-.47]],.008,.002),[0,0,.014]),r.add(`petal`+e,n.gold,W([[-.105,-.35],[-.09,-.33],[-.062,-.69],[-.072,-.7]],.03,.003)),r.add(`petal`+e,n.gold,W([[.105,-.35],[.072,-.7],[.062,-.69],[.09,-.33]],.03,.003))}r.node(`torso`,`hover`,[0,.98,0]),r.add(`torso`,n.ceramic,n2([[.1,0],[.086,.06],[.076,.12],[.1,.2],[.168,.32],[.186,.4],[.15,.48],[.07,.535],[.048,.62]],32,!0),void 0,void 0,[1,1,.8]);for(let[e,t]of[[.103,.025],[.09,.07],[.081,.115]])r.add(`torso`,n.gold,J(e,.011,28,8),[0,t,0],[Math.PI/2,0,0],[1,.8,1]);r.add(`torso`,n.gold,J(.076,.013,28,8),[0,.53,0],[Math.PI/2,0,0]),r.add(`torso`,n.plasma,q(.062,20,14),[0,.37,.118]),r.add(`torso`,n.gold,J(.07,.012,24,8),[0,.37,.128]);for(let e=0;e<10;e++){let t=e/10*Math.PI*2;r.add(`torso`,n.gold,K(e%2?.05:.085,.02,.008),[Math.sin(t)*.078,.37+Math.cos(t)*.078,.122],[0,0,-t])}r.add(`torso`,n.gold,J(.21,.012,48,8),[0,.7,-.13]),r.add(`torso`,n.core,J(.172,.005,48,6),[0,.7,-.13]);for(let e=0;e<13;e++){let t=t4(-2.2,2.2,e/12);r.add(`torso`,n.gold,K(e%2==0?.3:.17,.034,.012),[Math.sin(t)*.21,.7+Math.cos(t)*.21,-.13],[0,0,-t])}let o=[[0,0],[.15,.025],[.25,.11],[.3,.25],[.2,.16],[.1,.105],[0,.085]];for(let e of[-1,1]){for(let[t,i,a]of[[.5,0,n.ceramic],[-.5,0,n.ceramic],[0,-.05,n.gold]])r.add(`torso`,a,c2(c2(W(o,.03,.01),void 0,[0,t,0],i?.8:1),[e*.15,.43+i,0],void 0,[e,1,1]));r.add(`torso`,n.gold,G([[e*.03,.47,.12],[e*.11,.45,.105],[e*.17,.37,.04]],e=>.013*(1-e*.5),10,6)),r.add(`torso`,n.gold,G([[e*.035,.26,.1],[e*.1,.285,.085],[e*.15,.33,.03]],e=>.011*(1-e*.5),10,6))}let s=[[-.036,.06],[.036,.06],[.052,-.1],[.032,-.42],[0,-.62],[-.032,-.42],[-.052,-.1]];for(let[e,t]of[[`armL`,1],[`armR`,-1]])r.node(e,`torso`,[t*.33,.37,.03],[0,0,t*.14]),r.add(e,n.ceramic,W(s,.034,.012)),r.add(e,n.gold,K(.56,.024,.05),[0,.02,0],[0,0,Math.PI]),r.add(e,n.gold,q(.034,14,10),[0,.06,0]),r.add(e,n.gold,J(.05,.008,20,6),[0,.06,0]),r.add(e,n.light,K(.5,.15,.006),[0,-.2,-.02],[0,0,Math.PI]),r.add(e,n.ceramic,W([[-.03,.03],[.03,.03],[.042,-.08],[.024,-.26],[0,-.34],[-.024,-.26],[-.042,-.08]],.03,.01),[0,0,.022]),r.add(e,n.gold,W([[-.042,-.08],[-.03,.03],[.03,.03],[.042,-.08],[.034,-.08],[.024,.018],[-.024,.018],[-.034,-.08]],.034,.003),[0,0,.022]),r.add(e,n.core,W([[-.012,-.1],[.012,-.1],[0,-.24]],.008,.002),[0,0,.04]),r.add(e,n.gold,K(.2,.05,.02),[t*.02,.07,-.01],[0,0,-t*.75]),r.add(e,n.gold,J(.03,.006,16,6),[0,-.44,0],[Math.PI/2,0,0]);r.node(`head`,`torso`,[0,.69,0]),r.add(`head`,n.ceramic,q(1,28,20),[0,.03,0],void 0,[.088,.142,.1]);for(let e of[-1,1])r.add(`head`,n.core,W([[.004,-.006],[.072,-.004],[.08,.01],[.004,.004]],.02,.002),[0,.04,.086],[0,e*.35,e*.3],[e,1,1]),r.add(`head`,n.gold,K(.22,.04,.012),[e*.085,.06,-.02],[-.5,0,-e*.7]);r.add(`head`,n.gold,W([[0,-.12],[.012,0],[0,.24],[-.012,0]],.012,.004),[0,.07,.035],[0,Math.PI/2,0]),r.add(`head`,n.gold,W([[-.012,-.1],[.012,-.1],[.008,.1],[-.008,.1]],.012,.004),[0,.03,.096]),r.node(`halo`,`head`,[0,.3,0]),r.add(`halo`,n.gold,J(.15,.011,40,8),void 0,[Math.PI/2,0,0]),r.add(`halo`,n.core,J(.186,.005,48,6),void 0,[Math.PI/2,0,0]);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,i=e%2==0;r.add(`halo`,i?n.gold:n.light,K(i?.2:.11,.04,.018),[Math.sin(t)*.15,0,Math.cos(t)*.15],[.16,t,0]),i&&r.add(`halo`,n.core,q(.014,8,6),[Math.sin(t)*.182,.205,Math.cos(t)*.182])}let c=[.95,1.08,.74],l=[5,6,4];for(let e=0;e<6;e++){let t=e>>1,i=e&1?-1:1,a=`wing`+e;r.node(a,`torso`,[i*.09,.45-t*.075,-.15]);let o=[i,1,1];r.add(a,n.gold,G([[0,0,0],[.1,.05,-.02],[.24,.07,-.03],[.36,.04,-.03]],e=>.02*(1-e*.65),14,7),void 0,void 0,o),r.add(a,n.gold,q(.028,12,10));let s=l[t];for(let e=0;e<s;e++){let i=e/(s-1),l=t4(-.62,.82,i),u=c[t]*(.5+.5*Math.sin(i*Math.PI*.85+.25)),d=.13+.05*Math.sin(i*Math.PI),f=[.07+i*.27,.035+.03*Math.sin(i*Math.PI),-.03-e*.006];r.add(a,n.feather,c2(c2(s2(u,d,.06),f,[0,0,l]),void 0,void 0,o)),e%2==0&&r.add(a,n.gold,c2(c2(K(.07,.02,.012),f,[0,0,l-Math.PI/2]),void 0,void 0,o))}}r.debris(`wing0`,`wing1`,`wing2`,`wing3`,`wing4`,`wing5`,`halo`,`head`,`armL`,`armR`,`petal0`,`petal1`,`petal2`,`petal3`,`petal4`,`petal5`,`petal6`,`petal7`);let u=r.build(),d=n.glow,f=n.c.hot,p=u.n(`halo`).position.y,m=(e,t)=>{let n=e.n(`hover`);n.position.y=.05+Math.sin(t*1.3)*.035,n.rotation.y=Math.sin(t*.5)*.07,e.n(`torso`).rotation.x=Math.sin(t*1.3+1)*.03;let r=e.n(`head`);r.rotation.y=Math.sin(t*.37)*.28,r.rotation.x=Math.sin(t*.53)*.06;let i=e.n(`halo`);i.rotation.y=t*.7,i.position.y=p+Math.sin(t*2)*.008;let a=e.n(`armL`),o=e.n(`armR`);a.rotation.z=.14+.05*Math.sin(t*1.1),o.rotation.z=-.14-.05*Math.sin(t*1.1+.6),a.position.y+=Math.sin(t*1.6)*.018,o.position.y+=Math.sin(t*1.6+1.4)*.018,y7(e,0,t),v7(e,.2+.05*Math.sin(t*.9),t)},h={rise0:.3,lock:1.5,cmd:2.6,impact:3,leave:4.2,land:5.6,dur:6.1};return{rig:u,uniforms:t,attack:{kind:`blast`,power:1,impact:()=>h.impact+.04},clips:{idle:{duration:8,apply:m},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.45));e.n(`hover`).position.y+=.13*n,v7(e,.1+.5*n,e.u.uTime.value,1.4),y7(e,.25*n,e.u.uTime.value),e.n(`halo`).rotation.y+=t*2.5,e.n(`halo`).scale.setScalar(1+.18*n),e.u.uGlow.value=1+.7*n,e.ringBoost=n}},move:{duration:e=>.6+e.dist*.16,apply(e,t,n){let r=.6+n.dist*.16,i=a4(Y(t,0,r),2.3),a=s4(t,0,r);sb(e,n,i),e.faceDir(lb(n,m7),Z(t,0,r,.18,.22)),ub(e,m7,.3*a),e.n(`hover`).position.y+=.12*a,v7(e,.05,n.time,.6,.45*a),y7(e,-.1*a,n.time),e.u.uGlow.value=1+.6*a,e.fx.burst(`trail`,{count:150,life:.9,emit:r,radius:.28,radiusScale:[1,1.6,1],speed:[0,.4],gravity:[0,-.4,0],size:[.055,.008],color:d,color2:f,intensity:3,shape:`spark`,turbulence:.15}).play(t,u7.set(0,1.2,0),{path:[n.from,n.to]}),n.cue(0,`glide`)}},attack:{duration:h.dur,apply(e,t,r){let i=e.fx,a=r.stage,o=r.target,s=h.impact;sb(e,r,a4(Y(t,h.leave,h.land),2.2)),e.faceDir(r.dir,X(t,0,.5)*(1-X(t,h.land-.2,h.dur)));let c=c4(t,[[h.rise0,0],[1.6,1.2],[2.6,1.32],[s,1.22],[h.leave,1],[h.land,0]]),l=Z(t,.7,h.leave,.7,.5);e.n(`hover`).position.y+=c,ub(e,r.dir,-.12*Z(t,.6,2.5,.6,.2)+.2*Z(t,2.6,4,.25,.6)),v7(e,c4(t,[[.2,.1],[1.5,1],[4,1],[4.7,.05],[5.5,.05],[6.05,.1]]),r.time,1+l,.35*s4(t,h.leave,h.land)-.12*Q(t,s,5)),y7(e,.75*l+.3*Q(t,s,4),r.time);let u=e.n(`halo`);u.scale.setScalar(1+.9*l),u.rotation.y+=t*7*l,u.position.y+=.05*l;let p=e.n(`armR`);p.rotation.z=c4(t,[[.6,-.14],[1.5,-2.85],[2.55,-2.85],[2.9,-.35],[4.1,-.35],[4.8,-.14]]),p.rotation.x=c4(t,[[2.55,0],[2.9,-1.05],[4.1,-1.05],[4.8,0]]),e.n(`armL`).rotation.z=.14+.85*l,e.n(`head`).rotation.set(c4(t,[[.5,0],[1.4,-.4],[2.5,-.4],[2.9,.5],[4.2,.35],[5,0]]),0,0),e.u.uGlow.value=1+1.5*l+2.5*Q(t,s,3),a.dim(.62*Z(t,.7,4.7,.9,.9));let m=b7(e,u7);i.burst(`gather`,{count:220,life:1.1,emit:1.3,radius:2.4,shell:!0,speed:[0,.2],size:[.07,.012],color:d,color2:f,intensity:3,shape:`spark`,attract:1}).play(t-.5,m,{attract:m}),i.glow(`aura`,{color:d,intensity:1.6}).show(m,1.2+1.6*l,l*.75+Q(t,s,3)),a.light(1,m,d,14*l,6),i.ground(`sigil`,{kind:`sigil`,color:d,color2:f,detail:6,intensity:3.2}).show(t,o,1.2,Y(t,h.lock,2.4),Z(t,h.lock,3.7,.15,.6)),d7.copy(o).setY(24),i.beam(`pilot`,{color:d,color2:f,width:.045,intensity:4}).show(t,d7,o,{opacity:Z(t,2,s+.05,.25,.04),head:Y(t,2,2.5),width:.045+.05*Y(t,2.6,s)}),i.burst(`lockMotes`,{count:90,life:.9,emit:1.2,radius:.9,radiusScale:[1,.05,1],dir:[0,1,0],spread:.1,speed:[.3,1.6],size:[.05,.01],color:f,color2:d,intensity:3,shape:`spark`}).play(t-1.8,o);let g=Z(t,s,4.75,.03,.55);i.pillar(`strike`,{color:d,color2:f,intensity:2.6}).show(t,o,c4(t,[[s,.02],[s+.07,.66],[3.5,.52],[4.2,.28],[4.75,.02]]),28,g),i.pillar(`strikeOuter`,{color:n.c.deep,color2:d,intensity:.9}).show(t+3,o,c4(t,[[s,.05],[s+.1,1.15],[3.6,.95],[4.6,.3]]),28,g*.55),i.glow(`strikeGlow`,{color:d,intensity:.6}).show(d7.copy(o).setY(.7),3*g+2*Q(t,s,8),g*.45+.5*Q(t,s,8)),i.ground(`shock`,{kind:`ring`,color:d,color2:0xffffff,intensity:4}).show(t,o,3.8,Y(t,s,s+.75),1-Y(t,s+.2,s+.75)),i.ground(`shock2`,{kind:`ring`,color:n.c.deep,color2:d,intensity:3}).show(t,o,5.5,Y(t,s+.12,s+1.2),(1-Y(t,s+.4,s+1.2))*.7),i.ground(`scorch`,{kind:`scorch`,color:d,intensity:3}).show(t,o,1.15,1-Y(t,s,h.dur),Y(t,s,s+.1)*(1-X(t,5.3,h.dur))),i.burst(`sparks`,{count:520,life:1.4,dir:[0,1,0],spread:.62,speed:[2,10],gravity:[0,-8,0],drag:1.1,size:[.09,.012],color:0xffffff,color2:d,intensity:4.5,shape:`spark`}).play(t-s,o),i.burst(`embers`,{count:320,life:2.8,emit:1.3,radius:.55,radiusScale:[1,.3,1],dir:[0,1,0],spread:.35,speed:[.3,1.6],size:[.06,.012],color:f,color2:n.c.deep,intensity:3,turbulence:.5}).play(t-s-.1,o),i.burst(`smoke`,{count:70,life:2.4,emit:.8,radius:.5,radiusScale:[1,.2,1],dir:[0,1,0],spread:.5,speed:[.3,1.2],size:[.7,1.5],color:1709072,color2:328965,intensity:1,shape:`smoke`,opacity:.5}).play(t-s-.25,o),a.light(0,d7.copy(o).setY(1.4),d,26*g+40*Q(t,s,9),10),a.shake(1.25*Q(t,s,2.4)+.22*g),a.post.flash+=.3*Q(t,s,14),a.post.flashColor.set(f),a.post.chroma+=.014*Q(t,s,3),a.post.zoomBlur=.45*Q(t,s,7),a.post.bloom*=1+.25*g,r.cue(.35,`queen_rise`),r.cue(2,`queen_lock`),r.cue(s-.06,`queen_strike`)},camera(e,t,n){let r=n.from,i=n.target,a=n.dir;p7.set(a.z,0,-a.x);let o=Math.max(2,n.dist),s=h.impact;if(t<1.75){let e=Y(t,0,1.75);h7.pos.copy(r).addScaledVector(a,3.1-.5*e).addScaledVector(p7,1.5).setY(.55+.35*e),h7.look.copy(r).setY(1.35+1.15*n4(Y(t,.3,1.6))),h7.fov=40}else if(t<s-.12){let e=Y(t,1.75,s);h7.pos.copy(r).lerp(i,.5).addScaledVector(p7,4.2+o*.75-.6*e).setY(3.2+o*.28),h7.look.copy(r).lerp(i,.55).setY(1.25),h7.fov=42}else{let e=Y(t,s-.12,4.8);h7.pos.copy(i).addScaledVector(a,2.7+.9*e).addScaledVector(p7,-1.9).setY(.45+.5*e),h7.look.copy(i).addScaledVector(a,-.4).setY(1.2+.6*e),h7.fov=46}return h7.blend=Z(t,.05,5.5,.4,.9),h7.dof=.5,h7},rate:e=>c4(e,[[2.8,1],[2.96,.3],[3.22,.3],[3.75,1]])},hit:{duration:.5,apply(e,t,n){db(e,t,n),v7(e,.1+.5*Q(t,0,6),n.time,2),e.n(`halo`).rotation.z=.4*Q(t,0,7)*Math.sin(t*40)}},death:{duration:3,apply(e,t,n){let r=n.kill,i=e.fx,a=r.kind===`arcane`||r.kind===`beam`;db(e,t,n,1.3);let o=r4(Y(t,.45,1.45),2.2),s=e.n(`hover`);a?(s.position.y+=.45*X(t,0,1.6),ub(e,r.dir,.5*X(t,0,1.2))):(s.position.y-=o*.8,ub(e,r.dir,o*1.25),e.root.position.addScaledVector(r.dir,.35*n4(Y(t,0,1.4)))),v7(e,.7*(1-Y(t,0,.6))+.1,n.time,3*(1-Y(t,0,1))),e.rig.scatter(t-.1,{dir:e.localDir(r.dir,m7),force:1.5*pb(n),stagger:.8,lift:a?1.6:.85,spin:7,gravity:a?2.5:9.8});let c=.55+.45*Math.sin(t*61)*Math.sin(t*23);e.u.uGlow.value=(1-Y(t,.2,1.5))*c+3*Q(t,1.55,6),e.u.uFade.value=1-Y(t,.9,1.7);let l=b7(e,u7);i.burst(`shards`,{count:240,life:1.5,emit:.8,radius:.5,radiusScale:[1.5,1,.6],spread:.9,dir:[0,1,0],speed:[.6,3],gravity:[0,-5,0],drag:.8,size:[.08,.03],color:d,color2:f,intensity:3.5,shape:`shard`,additive:!0}).play(t-.08,l),i.glow(`core`,{color:f,intensity:3}).show(l,c4(t,[[0,.4],[1.3,1.1],[1.55,.05],[1.62,2],[2.1,.01]]),.6*(1-Y(t,1.6,2.1)*.9)),i.burst(`coreIn`,{count:140,life:.55,emit:.5,radius:1.3,shell:!0,speed:[0,.1],size:[.06,.01],color:d,color2:f,intensity:3,shape:`spark`,attract:1}).play(t-1,l,{attract:l}),i.burst(`coreOut`,{count:320,life:1.2,spread:1,speed:[1,6],drag:2.2,gravity:[0,-2,0],size:[.09,.01],color:0xffffff,color2:r.color,intensity:4,shape:`spark`}).play(t-1.58,l),i.ground(`deathRing`,{kind:`ring`,color:r.color,color2:0xffffff,intensity:3}).show(t,d7.copy(e.root.position).setY(0),2.6,Y(t,1.58,2.2),1-Y(t,1.58,2.2)),n.stage.light(2,l,r.color,40*Q(t,1.58,5),8),n.stage.shake(.5*Q(t,1.58,4)),n.stage.post.flash+=.15*Q(t,1.58,9),fb(e,t,n,{at:1.5,dur:1.4,dir:a?1:-1}),n.cue(.02,`shatter`),n.cue(1.5,`core_burst`)}}}}}var S7=new z,C7=new z,w7=new z,T7=[`leg0`,`leg1`,`leg2`,`leg3`],E7=[0,.5,.5,0],e9=e=>.55+e.dist*.5;function t9(e){let t=my(),n=Ex(t,e),r=new Sb;r.node(`hips`,null,[0,0,0]),r.add(`hips`,n.dark,n2([[.12,.3],[.24,.34],[.27,.42],[.26,.5]],24)),r.add(`hips`,n.gold,J(.272,.014,36,8),[0,.43,0],[Math.PI/2,0,0]),r.add(`hips`,n.ceramic,f2(_2(.14,.07,.03,.01),4,.262,{y:.39,start:0})),r.add(`hips`,n.plasma,q(1,16,10),[0,.31,0],void 0,[.11,.03,.11]),[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([e,t],i)=>{let a=`leg`+i;r.node(a,`hips`,[e*.22,.42,t*.2]),r.add(a,n.dark,q(.07,12,10)),r.add(a,n.dark,G([[0,0,0],[e*.09,-.05,t*.07],[e*.13,-.2,t*.1]],.035,8,8)),r.add(a,n.ceramic,_2(.12,.13,.12,.025),[e*.075,-.02,t*.06],[0,e*t*.6,-e*.5]),r.add(a,n.gold,J(.05,.012,16,6),[e*.125,-.07,t*.095],[Math.PI/2,0,0]),r.add(a,n.ceramic,_2(.15,.34,.16,.025),[e*.14,-.21,t*.11],[0,e*t*.5,0]),r.add(a,n.gold,_2(.16,.05,.17,.012),[e*.14,-.08,t*.11],[0,e*t*.5,0]),r.add(a,n.gold,p2(.085,.11,.06,14),[e*.14,-.39,t*.11]),r.add(a,n.core,_2(.02,.18,.02,.004),[e*.2,-.22,t*.17])}),r.node(`turret`,`hips`,[0,.5,0]),r.add(`turret`,n.ceramic,n2([[.27,0],[.33,.05],[.34,.3],[.3,.37],[.29,.46],[.2,.46]],36)),r.add(`turret`,n.gold,J(.343,.016,48,8),[0,.07,0],[Math.PI/2,0,0]),r.add(`turret`,n.gold,J(.343,.012,48,8),[0,.28,0],[Math.PI/2,0,0]),r.add(`turret`,n.dark,p2(.2,.2,.04,24),[0,.45,0]),r.add(`turret`,n.ceramic,f2(_2(.19,.17,.04,.012),6,.345,{y:.175,start:Math.PI/6})),r.add(`turret`,n.core,f2(_2(.012,.15,.02,.003),6,.345,{y:.175,start:Math.PI/6+Math.PI/6}).slice(1,6)),r.add(`turret`,n.plasma,q(1,20,12),[0,.47,0],void 0,[.19,.1,.19]),r.node(`crown`,`turret`,[0,.46,0]),r.add(`crown`,n.ceramic,f2(_2(.13,.2,.09,.02),8,.27,{y:.1})),r.add(`crown`,n.gold,f2(_2(.14,.035,.1,.008),8,.27,{y:.21})),r.add(`crown`,n.gold,J(.27,.014,40,8),[0,0,0],[Math.PI/2,0,0]),r.node(`barrel`,`turret`,[0,.19,.3]),r.add(`barrel`,n.dark,p2(.1,.12,.44,20),[0,0,.2],[Math.PI/2,0,0]),r.add(`barrel`,n.ceramic,p2(.135,.15,.16,20),[0,0,.06],[Math.PI/2,0,0]);for(let e of[.2,.28,.36])r.add(`barrel`,n.gold,J(.112,.014,24,8),[0,0,e]);r.add(`barrel`,n.gold,J(.105,.022,24,8),[0,0,.43]),r.add(`barrel`,n.plasma,p2(.078,.078,.02,20),[0,0,.425],[Math.PI/2,0,0]),r.add(`barrel`,n.light,K(.16,.05,.012),[0,.12,.3],[.3,0,0]),r.debris(`barrel`,`crown`,`leg0`,`leg1`,`leg2`,`leg3`,`turret`);let i=r.build(),a=n.glow,o=(e,t)=>{let n=e.home.x*1.1;e.n(`hips`).position.y=Math.sin(t*1.1+n)*.012,e.n(`turret`).rotation.y=Math.sin(t*.33+n)*.3,e.n(`crown`).rotation.y=t*.25,e.n(`barrel`).rotation.x=Math.sin(t*.5+n)*.05},s=1.3,c=e=>e.worldOf(`barrel`,S7,C7.set(0,0,.5));return{rig:i,uniforms:t,attack:{kind:`blast`,power:.75,impact:e=>1.35+e.dist*.018},clips:{idle:{duration:8,apply:o},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));e.n(`hips`).position.y+=.05*n,e.n(`turret`).rotation.y=0,e.n(`crown`).rotation.y+=t*3,e.n(`barrel`).rotation.x=-.2*n,e.u.uGlow.value=1+.8*n,e.ringBoost=n}},move:{duration:e9,apply(e,t,n){e.n(`turret`).rotation.y=0,gb(e,t,e9(n),n,{legs:T7,offsets:E7,cyclesPerUnit:1.1,lift:.11,swing:.3,body:`hips`,bob:.035,sway:.05,shake:.12,sound:`step`})}},attack:{duration:e=>2.2+e9(e),apply(e,t,r){let i=e.fx,o=r.stage,l=2.2+e9(r),u=1.35+r.dist*.018,d=e.n(`turret`),f=e.n(`barrel`);d.rotation.y=0,t<2.2?(e.place(r.from),e.faceDir(r.dir,X(t,0,.4))):(gb(e,t-2.2,e9(r),r,{legs:T7,offsets:E7,cyclesPerUnit:1.1,lift:.11,swing:.3,body:`hips`,bob:.035,sway:.05,shake:.12,sound:`step`}),t-2.2<.3&&e.faceDir(r.dir,1));let p=Z(t,.05,2.1,.35,.4);e.n(`hips`).position.y-=.07*p,T7.forEach((t,n)=>e.n(t).rotation.z=(n%2?1:-1)*.16*p);let m=Y(t,.3,s);e.n(`crown`).rotation.y+=m*m*26+(t>s?(t-s)*6*(1-Y(t,s,2.2)):0),e.n(`crown`).position.y+=.05*Z(t,.3,2,.5,.4);let h=Q(t,s,5);f.position.z-=.05*m*(t<s)+.2*h,f.rotation.x=-.05*p,ub(e,r.dir,-.2*h-.05*d4(t,s,12,4)),e.root.position.addScaledVector(r.dir,-.14*Q(t,s,2.5)),e.u.uGlow.value=1+1.6*m*(t<s)+3*h;let g=c(e);i.burst(`gather`,{count:160,life:.7,emit:.8,radius:1.1,shell:!0,speed:[0,.1],size:[.06,.012],color:a,color2:n.c.hot,intensity:3,shape:`spark`,attract:1}).play(t-.35,g,{attract:g}),i.glow(`bore`,{color:n.c.hot,intensity:2.2}).show(g,.2+.9*m+2.5*h,(t<s?m:0)+h);let _=Y(t,s,u);w7.copy(r.target).setY(.6),i.beam(`shell`,{color:a,color2:0xffffff,width:.24,intensity:5,taper:.3}).show(t,g,w7,{opacity:t>=s&&t<u+.12?1-Y(t,u,u+.12):0,head:Math.min(1,_+.02),tail:Math.max(0,_-.5)}),i.beam(`wake`,{color:n.c.deep,color2:a,width:.1,intensity:2}).show(t,g,w7,{opacity:Z(t,s,2,.05,.5)*.7}),i.burst(`muzzle`,{count:140,life:.5,dir:[0,.1,1],spread:.35,speed:[2,9],drag:4,size:[.1,.01],color:0xffffff,color2:a,intensity:4,shape:`spark`}).play(t-s,g,{dir:r.dir}),i.ground(`recoilRing`,{kind:`ring`,color:a,color2:n.c.hot,intensity:2}).show(t,r.from,1.6,Y(t,s,1.7000000000000002),1-Y(t,s,1.7000000000000002)),i.burst(`vent`,{count:40,life:1.1,emit:.5,radius:.3,dir:[0,1,0],spread:.4,speed:[.4,1.2],size:[.35,.8],color:3814962,color2:657930,shape:`smoke`,opacity:.4}).play(t-s-.1,C7.copy(e.root.position).setY(1));let v=w7;i.burst(`blast`,{count:380,life:1.1,spread:.9,dir:[0,1,0],speed:[1.5,8],gravity:[0,-7,0],drag:1.6,size:[.11,.012],color:0xffffff,color2:a,intensity:4.5,shape:`spark`}).play(t-u,v),i.burst(`blastSmoke`,{count:50,life:1.8,emit:.3,radius:.35,dir:[0,1,0],spread:.7,speed:[.4,1.6],size:[.6,1.3],color:2760986,color2:328965,shape:`smoke`,opacity:.5}).play(t-u-.05,v),i.glow(`blastGlow`,{color:n.c.hot,intensity:2}).show(v,3.2*Q(t,u,4),Q(t,u,5)),i.ground(`blastRing`,{kind:`ring`,color:a,color2:0xffffff,intensity:3.5}).show(t,r.target,2.6,Y(t,u,u+.5),1-Y(t,u,u+.5)),i.ground(`blastScorch`,{kind:`scorch`,color:a,intensity:2.5}).show(t,r.target,.85,1-Y(t,u,l),Y(t,u,u+.08)*(1-X(t,l-.8,l))),o.light(0,v,a,60*Q(t,u,5),9),o.light(1,g,a,12*m*(t<s)+40*h,6),o.shake(.5*h+.8*Q(t,u,3.5)),o.post.flash+=.25*Q(t,u,9),o.post.chroma+=.006*Q(t,u,4),r.cue(.3,`charge`),r.cue(1.27,`cannon`),r.cue(u,`explode`)}},hit:{duration:.5,apply(e,t,n){db(e,t,n,.6),e.n(`turret`).rotation.z=.12*d4(t,0,18,6)}},death:{duration:2.6,apply(e,t,r){let i=r.kill,a=X(t,.1,.9);ub(e,i.dir,.55*a),e.n(`hips`).position.y-=.12*a,e.n(`turret`).rotation.y=.8*a,e.n(`barrel`).rotation.x=.6*a,e.n(`crown`).rotation.y+=c4(t,[[0,0],[.9,5]]),n5(e,t,r,n,{pop:1,core:e.worldOf(`turret`,S7,C7.set(0,.4,0)),size:1.7,force:1.7,breakAt:.7,stagger:.25}),e.fx.burst(`cookoff`,{count:60,life:1.6,emit:.5,radius:.3,dir:[0,1,0],spread:.6,speed:[.5,1.8],size:[.6,1.4],color:2760986,color2:328965,shape:`smoke`,opacity:.5}).play(t-1,S7)}}}}}var n9={id:`aurelian`,name:`The Aurelian Synod`,tagline:`A machine priesthood forged around a dying star`,description:`White ceramic, gold plate and plasma cores. The Synod kills from a distance where it can, with hard light and stolen starfire, and prays in the silence afterwards.`,pieceNames:{p:`Acolyte`,n:`Lancer`,b:`Prism Oracle`,r:`Bastion`,q:`Seraph Engine`,k:`Sun Throne`},palette:function(e){return e===0?{primary:`#f3efe6`,secondary:`#ffc35a`,glow:`#ffa436`}:{primary:`#2a2d3a`,secondary:`#cfd8ea`,glow:`#49d0ff`}},createPiece(e,t){switch(e){case`p`:return l7(t.variant);case`n`:return i7(t.variant);case`b`:return c5(t.variant);case`r`:return t9(t.variant);case`q`:return x7(t.variant);case`k`:return S5(t.variant)}},arena:Cx,sounds:{select:(e,t)=>{e.tone({freq:880,dur:.35,gain:.1*t,fm:[2,1.5],reverb:.4}),e.tone({freq:1320,dur:.4,gain:.06*t,delay:.05,reverb:.5})},glide:(e,t)=>e.noise({dur:.7,gain:.07*t,filter:`bandpass`,freq:900,to:2600,q:2,attack:.2}),step:(e,t)=>{e.tone({freq:70,to:40,dur:.22,gain:.3*t}),e.noise({dur:.12,gain:.12*t,freq:500})},hover:(e,t)=>e.tone({freq:180,to:240,dur:.6,gain:.07*t,type:`triangle`,vibrato:[6,9]}),blink:(e,t)=>{e.tone({freq:400,to:3200,dur:.16,gain:.14*t,type:`sawtooth`}),e.noise({dur:.25,gain:.12*t,filter:`highpass`,freq:3e3,delay:.02})},blink_in:(e,t)=>{e.tone({freq:3200,to:500,dur:.2,gain:.14*t,type:`sawtooth`}),e.boom(.2*t,.03,.6)},pierce:(e,t)=>{e.noise({dur:.16,gain:.25*t,filter:`highpass`,freq:2200}),e.tone({freq:1500,to:300,dur:.22,gain:.16*t,type:`square`})},charge:(e,t)=>{e.tone({freq:90,to:720,dur:1.2,gain:.16*t,type:`sawtooth`,attack:.5}),e.tone({freq:180,to:1440,dur:1.2,gain:.07*t,attack:.6})},cannon:(e,t)=>{e.boom(.7*t,0,1.2),e.tone({freq:900,to:90,dur:.4,gain:.25*t,type:`sawtooth`})},beam:(e,t)=>{e.tone({freq:660,dur:1.2,gain:.12*t,type:`sawtooth`,vibrato:[14,31],attack:.05}),e.tone({freq:1980,dur:1.2,gain:.05*t,vibrato:[20,17]}),e.noise({dur:1.2,gain:.08*t,filter:`bandpass`,freq:4200,q:3})},explode:(e,t)=>e.boom(.6*t,0,1),shatter:(e,t)=>{e.noise({dur:.5,gain:.25*t,filter:`highpass`,freq:3200,reverb:.4});for(let n=0;n<6;n++)e.tone({freq:1400+Math.random()*2600,dur:.25+Math.random()*.3,gain:.05*t,delay:n*.04,fm:[3.1,2],reverb:.5})},core_burst:(e,t)=>{e.tone({freq:2400,to:60,dur:.5,gain:.2*t}),e.boom(.55*t,.08,.9)},hit:(e,t)=>e.noise({dur:.14,gain:.2*t,freq:1800}),promote:(e,t)=>e.chord([440,554.4,659.3,880],{dur:2.2,gain:.08*t,attack:.5,fm:[2,.8],reverb:.7}),queen_rise:(e,t)=>{e.chord([220,277.2,329.6,440],{dur:3,gain:.07*t,attack:1.4,vibrato:[3,5],reverb:.8}),e.tone({freq:110,to:440,dur:2.6,gain:.08*t,type:`sawtooth`,attack:1.5})},queen_lock:(e,t)=>{for(let n=0;n<4;n++)e.tone({freq:1760,dur:.09,gain:.09*t,delay:n*.2,type:`square`});e.tone({freq:3520,dur:.5,gain:.07*t,delay:.8})},queen_strike:(e,t)=>{e.boom(.95*t,0,1.6),e.noise({dur:2.2,gain:.3*t,filter:`bandpass`,freq:600,to:120,q:.7,reverb:.6}),e.tone({freq:55,dur:2.4,gain:.3*t,type:`sawtooth`,vibrato:[5,22]}),e.chord([880,1108.7,1318.5],{dur:2,gain:.05*t,attack:.02,reverb:.9})},king_flare:(e,t)=>{e.tone({freq:60,to:300,dur:1.4,gain:.25*t,type:`sawtooth`,attack:.7}),e.noise({dur:1.8,gain:.25*t,filter:`bandpass`,freq:300,to:2400,q:1.2,attack:.9,reverb:.5})},king_lash:(e,t)=>{e.boom(.8*t,0,1.3),e.noise({dur:1.4,gain:.3*t,freq:2600,to:200,reverb:.5})},alarm:(e,t)=>{e.tone({freq:620,to:520,dur:.3,gain:.12*t,type:`square`}),e.tone({freq:620,to:520,dur:.3,gain:.12*t,type:`square`,delay:.32})},king_fail:(e,t)=>{e.tone({freq:300,to:40,dur:3.2,gain:.22*t,type:`sawtooth`,vibrato:[12,7]}),e.noise({dur:3,gain:.15*t,filter:`bandpass`,freq:1800,to:200,q:2,attack:1})},king_implode:(e,t)=>e.tone({freq:90,to:2600,dur:1.1,gain:.2*t,attack:.8}),king_nova:(e,t)=>{e.boom(+t,0,2.2),e.noise({dur:4,gain:.35*t,freq:5e3,to:60,reverb:.9}),e.chord([110,164.8,220,329.6],{dur:5,gain:.07*t,attack:.4,reverb:1})}}},r9={board:{style:`paper`,light:0xcfc5ad,dark:3814460,inlay:0xd8362b,inlayGlow:.7,roughness:[.95,.9],metalness:[0,0]},sky:{zenith:591885,horizon:2825244,glow:0x9a3220},rim:{color:0xff8a5a,intensity:.6},ground:854796,buildBackdrop(e){let t=new H(new ml(27,64),new nc({color:new V(1.5,.22,.12),fog:!1}));t.position.set(-16,24,165),t.rotation.y=Math.PI,e.add(t);for(let[t,n,r,i]of[[1840408,150,34,1.3],[1249042,125,24,2.1],[657417,100,15,3.7]]){let a=new mu;a.moveTo(-170,-4);for(let e=0;e<=34;e++){let t=-170+e*10,n=r*(.35+.65*Math.abs(Math.sin(e*.9*i+i)))*(.6+.4*Math.sin(e*.37+i*2));a.lineTo(t,Math.max(1,n)),a.lineTo(t+5,Math.max(.5,n*.55))}a.lineTo(170,-4);let o=new H(new sf(a),new nc({color:t,fog:!1,side:2}));o.position.set(0,-1,n),e.add(o)}let n=new Sf({color:0xc02a20,roughness:.8}),r=new Sf({color:1315350,roughness:.6}),i=(t,i,a)=>{let o=new _i;for(let e of[-1,1]){let t=new H(_2(.5,6,.5,.06),n);t.position.set(e*2.6,3,0),t.rotation.z=-e*.04,t.castShadow=!0;let i=new H(_2(.8,.7,.8,.06),r);i.position.set(e*2.7,.35,0),o.add(t,i)}let s=new H(_2(6.4,.4,.4,.05),n);s.position.y=4.7;let c=new H(_2(7.6,.5,.6,.06),n);c.position.y=5.9;let l=new H(_2(8.6,.3,.8,.06),r);l.position.y=6.3,l.castShadow=!0,o.add(s,c,l),o.scale.setScalar(a),o.position.set(t,-1.1,i),e.add(o)};i(0,7.6,1.25),i(-11,13,1),i(11,13,1);for(let e=0;e<7;e++)i((e%2?1:-1)*(16+e*6),22+e*7,1.4+e*.25);let a=new nc({color:new V(2.6,1.15,.4)}),o=[];for(let t=0;t<22;t++){let n=new _i,i=new H(new hl(.32,.24,.7,6),a),s=new H(new hl(.2,.34,.1,6),r);s.position.y=.4,n.add(i,s);let c=t>9;n.scale.setScalar(c?1.8:.8),e.add(n),o.push({g:n,x:(t%2?1:-1)*(5.5+t*3.7%(c?40:9)),z:(c?22:5)+t*5.3%(c?50:12),ph:t*.31,speed:.012+t%5*.004})}let s=new b4({count:260,life:12,loop:!0,radius:17,radiusScale:[1.2,.6,.8],dir:[.3,-1,.1],spread:.25,speed:[.3,.9],size:[.12,.1],color:0xf6c7c0,color2:0xf1e7d2,intensity:.95,shape:`shard`,turbulence:1.1,turbFreq:.25});e.add(s);let c=new z;return t=>{for(let e of o){let n=(t*e.speed+e.ph)%1;e.g.position.set(e.x+Math.sin(t*.3+e.ph*9)*.6,-.5+n*22,e.z),e.g.rotation.z=Math.sin(t*.5+e.ph*7)*.12}e.localToWorld(c.set(0,9,10)),s.play(t,c)}}},i9=[{paper:0xf1e7d2,foxing:0xc9b48e,ink:1381146,red:0xd8362b,gold:0xcfa64e,glow:0xff5a36,hot:0xffe2b8},{paper:2897760,foxing:1712448,ink:0xf0e9d8,red:0xe2b548,gold:0xdfe6f2,glow:5822207,hot:0xe8fbff}];function a9(e,t){let n=i9[t],r=(t,n)=>by(e,{color:t,roughness:.95,pattern:`paper`,accent:n,flatShading:!0,side:2,envMapIntensity:.4});return{c:n,paper:r(n.paper,n.foxing),ink:by(e,{color:n.ink,roughness:.38,clearcoat:.5,clearcoatRoughness:.3,flatShading:!0,side:2,envMapIntensity:.6}),red:r(n.red,8002068),gold:by(e,{color:n.gold,roughness:.35,metalness:1,flatShading:!0,side:2}),lamp:Ey(e,{kind:`core`,color:n.glow,color2:n.hot,intensity:3.6}),glow:new V(n.glow)}}function $(e,t=.012){return W(e,t,0)}var o9=new z,s9=new z;function c9(e,t,n,r,i){let a=n.kill,o=e.fx,s=i.size??1,c=a.kind===`blast`||a.kind===`beam`,l=a.kind===`crush`,u=i.breakAt??i.pop*.5;if(db(e,t,n,1.1),l){let n=r4(Y(t,0,.16),2);e.rig.root.scale.set(1+.5*n,1-.94*n,1+.5*n)}else if(e.rig.scatter(t-u,{dir:e.localDir(a.dir,o9),force:(c?.6:1.3)*pb(n),burst:.7,lift:.8,spin:9,gravity:5,stagger:.25}),!c){let n=X(t,i.pop,i.pop+.7);e.rig.root.scale.set(1+.45*n,1-.9*n,1+.45*n)}let d=i.core,f=s9.copy(e.root.position).setY(0);o.burst(`fScraps`,{count:80+90*s,life:2.2,emit:.25,radius:.25*s,dir:[0,1,0],spread:.9,speed:[.8,3.6],gravity:[0,-2.4,0],drag:1.6,size:[.1,.08],color:r.c.paper,color2:r.c.red,intensity:.95,shape:`shard`,turbulence:.5}).play(t-u,d),c&&(o.burst(`fEmbers`,{count:120+100*s,life:1.8,emit:1,radius:.25*s,dir:[0,1,0],spread:.35,speed:[.5,2.4],size:[.07,.012],color:0xffd9a0,color2:a.color,intensity:3.5,shape:`spark`,turbulence:.5}).play(t-.05,d),o.burst(`fSmoke`,{count:40+20*s,life:1.8,emit:.9,radius:.25*s,dir:[0,1,0],spread:.4,speed:[.5,1.5],size:[.5,1.2],color:2761760,color2:328965,shape:`smoke`,opacity:.45}).play(t-.1,d)),o.ground(`fInk`,{kind:`ink`,color:r.c.ink}).show(t,f,.55+.35*s,Y(t,u,u+.6),+(t>u)*(1-X(t,i.pop+.9,i.pop+1.5))),e.u.uGlow.value=(1-Y(t,0,i.pop))*(.7+.3*Math.sin(t*29)),n.stage.light(2,d,a.color,12*s*Q(t,u,5),5+s),fb(e,t,n,{at:i.pop+.25,dur:1.15,dir:c?-1:0}),c&&(e.u.uDissolve.value=Math.max(e.u.uDissolve.value,X(t,.15,i.pop+1))),n.cue(.02,`tear`,.5+.3*s),n.cue(u+.1,`flutter`,.4+.3*s)}var l9=new z,u9=new z,d9=new z,f9=new z,p9=new z,m9=new wr;function h9(e){let t=my(),n=a9(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.paper,r2([[.26,0],[.23,.06],[.1,.88],[.075,.97],[.001,.97]],5,Math.PI/2)),r.add(`body`,n.ink,r2([[.172,.46],[.158,.56]],5,Math.PI/2)),r.add(`body`,n.ink,r2([[.262,0],[.245,.05]],5,Math.PI/2));for(let e of[-1,1])r.add(`body`,n.red,$([[-.02,0],[.025,0],[.13,-.44],[.085,-.44]]),[0,.95,.095],[.15,0,0],[e,1,1]),r.add(`body`,n.gold,$([[-.028,0],[-.02,0],[.085,-.44],[.077,-.44]]),[0,.95,.097],[.15,0,0],[e,1,1]);for(let e=0;e<4;e++)r.add(`body`,n.ink,$([[-.03+e%2*.02,.03],[.03,.02-e%2*.02],[.02,-.03],[-.02,-.02]],.006),[0,.38-e*.085,.185+e*.012],[.15,0,0]);r.node(`head`,`body`,[0,1.03,0]),r.add(`head`,n.paper,h2(1),void 0,void 0,[.085,.1,.08]);let i=r2([[.1,.05],[.088,.11],[.03,.48],[.001,.52]],4);i.rotateX(-.2),r.add(`head`,n.ink,i),r.add(`head`,n.red,r2([[.104,.045],[.1,.075]],4));for(let e of[-1,1])r.add(`head`,n.ink,$([[0,.006],[.045,.014],[.045,.004],[0,-.004]],.006),[e*.012,0,.052],[0,e>0?-.7:Math.PI+.7,0]),r.add(`head`,n.red,$([[0,0],[.012,0],[.006,-.2]],.006),[e*.085,.05,0]);for(let[e,t]of[[`sleeveL`,1],[`sleeveR`,-1]])r.node(e,`body`,[t*.11,.84,0]),r.add(e,n.paper,$([[0,.02],[.3,-.05],[.27,-.44],[.04,-.3]]),void 0,void 0,[t,1,1]),r.add(e,n.red,$([[.04,-.3],[.27,-.44],[.26,-.39],[.06,-.27]],.016),void 0,void 0,[t,1,1]);r.node(`brush`,`body`,[-.31,.86,.13]),r.add(`brush`,n.red,r2([[.02,-.46],[.02,.46]],6,0)),r.add(`brush`,n.gold,r2([[.026,-.52],[.026,-.44]],6,0)),r.add(`brush`,n.gold,r2([[.026,.44],[.026,.48],[.001,.5]],6,0)),r.add(`brush`,n.ink,r2([[.03,-.52],[.058,-.62],[.034,-.76],[.001,-.84]],8,0)),r.add(`brush`,n.red,$([[0,0],[.03,-.14],[0,-.1],[-.03,-.14]],.008),[0,.46,.022]),r.debris(`head`,`brush`,`sleeveL`,`sleeveR`);let a=r.build(),o=n.c.ink,s=(e,t)=>{let n=e.home.x*1.1,r=e.n(`body`);r.rotation.z=Math.sin(t*.7+n)*.025,r.rotation.x=.03+Math.sin(t*.5+n)*.02,e.n(`head`).rotation.set(.1,Math.sin(t*.33+n)*.3,Math.sin(t*.6+n)*.05),e.n(`sleeveL`).rotation.z=Math.sin(t*1.2+n)*.08,e.n(`sleeveR`).rotation.z=-Math.sin(t*1.2+n+1)*.08,e.n(`brush`).rotation.set(Math.sin(t*1.4+n)*.05,0,Math.cos(t*1.4+n)*.05+.04)},c=(e,t,n,r,i,a)=>{e.fx.beam(t,{color:o,color2:o,width:.11,intensity:1,additive:!1}).show(n,l9.copy(r).setY(.03),u9.copy(i).setY(.03),{opacity:a})},l={raise:.7,cut:.95,fly:1,leave:2.25,dur:3.3},u=e=>.12+e*.03,d=e=>.6+e*.2;return{rig:a,uniforms:t,attack:{kind:`arcane`,power:.55,impact:e=>l.fly+u(e.dist)},clips:{idle:{duration:9,apply:s},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));e.n(`brush`).position.y+=.22*n,e.n(`brush`).rotation.x=-.4*n,e.n(`sleeveL`).rotation.z=.5*n,e.n(`sleeveR`).rotation.z=-.5*n,e.u.uGlow.value=1+n,e.ringBoost=n}},move:{duration:e=>d(e.dist)+.4,apply(e,t,n){let r=d(n.dist);sb(e,n,a4(Y(t,0,r),2.2)),e.faceDir(lb(n,f9),Z(t,0,r,.15,.2));let i=Z(t,0,r,.15,.15);ub(e,f9,.1*i),e.n(`sleeveL`).rotation.y=-.5*i,e.n(`sleeveR`).rotation.y=.5*i,e.n(`brush`).rotation.x=.3*i,c(e,`trail`,t,n.from,e.root.position,1-X(t,r,r+.4)),n.cue(0,`slide`),n.cue(.05,`brush`,.5)}},attack:{duration:l.dur,apply(e,t,r){let i=e.fx,a=r.stage,s=l.fly+u(r.dist);sb(e,r,a4(Y(t,l.leave,l.dur-.35),2.2)),e.faceDir(r.dir,X(t,0,.35)*(1-X(t,l.dur-.35,l.dur))),t>l.leave&&c(e,`trail`,t,r.from,e.root.position,1-X(t,l.dur-.4,l.dur));let d=X(t,.1,l.raise)*(1-Y(t,l.raise+.05,l.cut)),f=r4(Y(t,l.raise+.05,l.cut),2)*(1-X(t,s+.3,l.leave)),p=e.n(`brush`);p.position.y+=.55*d+.25*f,p.position.z+=.25*f,m9.set(-1.1*d+1.5*f,0,-.7*d+.5*f),p.rotation.copy(m9),e.n(`sleeveR`).rotation.z=-1.2*d+.3*f,e.n(`sleeveL`).rotation.z=.5*d,e.n(`body`).rotation.x=-.12*d+.22*f,e.n(`head`).rotation.x=-.2*d+.25*f,e.u.uGlow.value=1+d+1.5*Q(t,l.cut,4),p9.set(r.dir.z,0,-r.dir.x);let m=e.worldPoint(0,.95,.75,l9);m9.set(0,Math.atan2(r.dir.x,r.dir.z),Math.PI/2+.55),i.arc(`stroke`,{color:o,color2:o,intensity:1,inner:.4,sweep:2.6,additive:!1}).show(Y(t,l.raise+.05,l.cut+.08)*1.4,m,.85,m9,1-Y(t,l.fly,l.fly+.2),.8);let h=u9.copy(r.target).setY(.75),g=Y(t,l.fly,s),_=t>=l.fly&&t<s+.2?1-Y(t,s,s+.2):0;i.beam(`wave`,{color:o,color2:o,width:.5,intensity:1,taper:.7,additive:!1}).show(t,m,h,{opacity:_,head:Math.min(1,g+.04),tail:Math.max(0,g-.4)}),i.burst(`drops`,{count:110,life:.7,emit:s-l.fly,radius:.15,spread:1,speed:[.3,1.6],gravity:[0,-6,0],size:[.06,.04],color:o,color2:o,intensity:1,shape:`shard`}).play(t-l.fly,d9.set(0,.8,0),{path:[m,r.target]}),i.burst(`blotch`,{count:90,life:1.9,emit:.3,radius:.3,spread:1,speed:[.3,1.5],drag:1.8,size:[.6,1.3],color:723469,color2:0,shape:`smoke`,opacity:.75}).play(t-s,h),i.burst(`spatter`,{count:160,life:.9,radius:.2,dir:[0,.4,1],spread:.8,speed:[1.5,6],gravity:[0,-9,0],size:[.07,.04],color:o,color2:o,intensity:1,shape:`shard`}).play(t-s,h,{dir:r.dir}),i.ground(`blot`,{kind:`ink`,color:o}).show(t,r.target,1.15,Y(t,s,s+.4),+(t>s)*(1-X(t,l.dur-.7,l.dur)));let v=s+.45;d9.copy(r.target).addScaledVector(p9,.24).addScaledVector(r.dir,.2),i.ground(`seal`,{kind:`seal`,color:n.c.red,intensity:1.15,detail:5}).show(t,d9,.2+.25*Q(t,v,12),1,+(t>v)*(1-X(t,l.dur-.7,l.dur))),a.light(0,h,n.c.glow,16*Q(t,s,5)+12*Q(t,v,8),6),a.shake(.4*Q(t,s,6)+.3*Q(t,v,10)),r.cue(.15,`chant`),r.cue(l.raise+.05,`brush`),r.cue(s,`splat`),r.cue(v-.02,`seal`),r.cue(l.leave,`slide`)}},hit:{duration:.5,apply(e,t,n){db(e,t,n),e.n(`sleeveL`).rotation.z=.7*Q(t,0,5),e.n(`sleeveR`).rotation.z=-.7*Q(t,0,5)}},death:{duration:2.6,apply(e,t,r){e.n(`brush`).rotation.z=1.5*r4(Y(t,.05,.6),2),e.n(`head`).rotation.x=.6*X(t,0,.4),e.fx.ground(`bleed`,{kind:`ink`,color:o}).show(t,l9.copy(e.root.position).setY(0),1.3,Y(t,.1,1.6),1-X(t,2,2.6)),c9(e,t,r,n,{pop:.85,core:e.worldPoint(0,.7,0,u9),size:1.2,breakAt:.3})}}}}}var g9=new z,_9=new z,v9=new z,y9=new z,b9=new z,x9={pos:new z,look:new z,blend:0},S9=7,C9=e=>.85+e.dist*.6;function w9(e){let t=my(),n=a9(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.paper,r2([[.44,0],[.39,.1],[.17,.99],[.13,1.09],[.001,1.09]],4)),r.add(`body`,n.ink,r2([[.445,0],[.415,.07]],4)),r.add(`body`,n.gold,r2([[.418,.068],[.412,.085]],4));for(let e of[-1,1])r.add(`body`,n.red,$([[.035,1.05],[.12,1.02],[.3,.04],[.1,.04]]),[0,0,.31],[-.19,0,0],[e,1,1]),r.add(`body`,n.gold,$([[.02,1.05],[.035,1.05],[.1,.04],[.085,.04]],.016),[0,0,.312],[-.19,0,0],[e,1,1]),r.add(`body`,n.ink,p2(.045,.045,.012,16),[e*.14,.42,.262],[Math.PI/2-.19,0,0]),r.add(`body`,n.paper,p2(.022,.022,.016,12),[e*.14,.42,.264],[Math.PI/2-.19,0,0]),r.add(`body`,n.paper,$([[0,0],[.44,.17],[.42,.26],[0,.13]]),[e*.08,.98,0],[0,0,0],[e,1,1]),r.add(`body`,n.red,$([[.02,.01],[.42,.165],[.41,.2],[.02,.05]],.02),[e*.08,.98,0],[0,0,0],[e,1,1]),r.add(`body`,n.gold,K(.1,.03,.012),[e*.5,1.2,0],[0,0,-e*1.1]);r.node(`lamp`,`body`,[0,.66,.19]),r.add(`lamp`,n.lamp,_2(.15,.26,.03,.006),void 0,[-.19,0,0]);for(let e=-1;e<=1;e++)r.add(`lamp`,n.ink,_2(.012,.27,.012,.002),[e*.05,0,.02],[-.19,0,0]);for(let e of[-.07,.03,.1])r.add(`lamp`,n.ink,_2(.17,.012,.012,.002),[0,e,.02-e*.19]);r.add(`lamp`,n.gold,_2(.19,.3,.012,.004),[0,0,-.012],[-.19,0,0]),r.node(`head`,`body`,[0,1.15,0]),r.add(`head`,n.paper,h2(1),void 0,void 0,[.1,.115,.085]);for(let e of[-1,1])r.add(`head`,n.ink,$([[.005,0],[.07,.03],[.07,.045],[.005,.018]],.008),[0,.03,.056],[0,e>0?-.62:Math.PI+.62,0]),r.add(`head`,n.lamp,$([[.012,0],[.055,.008],[.055,-.006],[.012,-.01]],.006),[0,0,.058],[0,e>0?-.62:Math.PI+.62,0]);r.add(`head`,n.ink,$([[-.03,0],[.03,0],[0,-.16]],.01),[0,-.07,.03],[.25,0,0]),r.add(`head`,n.ink,_2(.16,.075,.13,.012),[0,.135,0]),r.add(`head`,n.ink,$([[-.035,0],[.035,0],[.055,.44],[0,.56],[-.055,.44]],.014),[0,.16,-.05],[-.1,0,0]),r.add(`head`,n.gold,_2(.36,.02,.02,.004),[0,.15,0]),r.add(`head`,n.gold,q(.018,8,6),[.185,.15,0]),r.add(`head`,n.gold,q(.018,8,6),[-.185,.15,0]),r.add(`head`,n.gold,K(.12,.035,.012),[0,.17,.068]);for(let e of[-1,1])r.add(`head`,n.red,$([[0,0],[.014,0],[.01,-.3],[.002,-.3]],.008),[e*.1,.11,.02]);r.node(`fan`,`body`,[-.36,.62,.24]),r.add(`fan`,n.gold,q(.022,10,8));for(let e=0;e<S9;e++)r.node(`slat`+e,`fan`,[0,0,e*.004]),r.add(`slat`+e,n.paper,$([[-.014,0],[.014,0],[.058,.52],[-.058,.52]],.006)),r.add(`slat`+e,n.red,$([[-.046,.38],[.046,.38],[.056,.49],[-.056,.49]],.009)),r.add(`slat`+e,n.ink,$([[-.006,0],[.006,0],[.006,.52],[-.006,.52]],.009));let i=my(),a=by(i,{color:e===0?0xfffaf0:0xf0e9d8,roughness:.9,pattern:`paper`,accent:0xd8c8a8,flatShading:!0,side:2,rim:n.c.glow,rimStrength:.5}),o=by(i,{color:n.c.red,roughness:.9,flatShading:!0,side:2});r.node(`crane`,null,[0,.12,0]),r.add(`crane`,a,h2(1),void 0,void 0,[.045,.04,.1]),r.add(`crane`,a,r2([[.022,0],[.008,.16],[.001,.17]],3,0),[0,0,.07],[.75,0,0]),r.add(`crane`,a,r2([[.02,0],[.001,.2]],3,0),[0,0,-.07],[-.95,0,0]),r.add(`crane`,o,h2(.016),[0,.125,.185]);let s=r2([[.008,0],[.001,.07]],3,0);s.rotateX(1.9),r.add(`crane`,a,s,[0,.125,.19]);for(let[e,t]of[[`craneL`,1],[`craneR`,-1]]){r.node(e,`crane`,[t*.02,.02,0]);let n=$([[0,-.06],[.24,.05],[0,.07]],.006);n.rotateX(-Math.PI/2),r.add(e,a,n,void 0,void 0,[t,1,1])}r.debris(`head`,`fan`);let c=r.build(),l=n.c.hot,u=new V(1,.42,.08),d=(e,t)=>{for(let n=0;n<S9;n++)e.n(`slat`+n).rotation.z=(n-3)*.3*t},f=(e,t)=>{e.n(`crane`).scale.setScalar(1e-4);let n=e.n(`body`);n.rotation.z=Math.sin(t*.5)*.012,n.position.y=Math.sin(t*.8)*.006,e.n(`head`).rotation.set(.03,Math.sin(t*.22)*.22,0);let r=.9+.1*Math.sin(t*9)*Math.sin(t*3.7)+.06*Math.sin(t*23);e.n(`lamp`).scale.setScalar(r),e.u.uGlow.value=r;let i=Math.max(0,Math.sin(t*1.1))**6;e.n(`fan`).rotation.set(0,0,.5-.25*i),d(e,.03)},p={open:.8,wind:1.5,hit:1.72,fold:2.6,walk:3.3},m={catch:1.3,burnt:4.8,wake:6.2,dur:8.8};return{rig:c,uniforms:t,attack:{kind:`blast`,power:1,impact:()=>p.hit},clips:{idle:{duration:12,apply:f},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.45));d(e,.03+.55*n),e.n(`fan`).rotation.set(0,0,.5-.5*n),e.n(`fan`).position.y+=.12*n,e.n(`lamp`).scale.setScalar(1+.2*n),e.u.uGlow.value=1+.8*n,e.ringBoost=n}},move:{duration:C9,apply(e,t,n){let r=C9(n);cb(e,n.from,n.to,a4(Y(t,0,r),1.8)),y9.set(n.to.x-n.from.x,0,n.to.z-n.from.z),e.faceDir(y9,X(t,0,.3)*(1-X(t,r-.3,r)));let i=Z(t,0,r,.2,.2);e.n(`body`).rotation.z+=Math.sin(Y(t,0,r)*Math.PI*Math.max(2,Math.round(n.dist*2)))*.035*i,e.n(`body`).rotation.x=.04*i,n.cue(0,`slide`)}},threat:{duration:1.5,apply(e,t,n){let r=Z(t,0,1.5,.08,.6);d(e,.03+.97*r);let i=e.n(`fan`);i.position.set(t4(-.36,-.04,r),.62+.14*r,t4(.24,.42,r)),i.rotation.set(0,0,.5*(1-r)),e.n(`lamp`).scale.setScalar(1+.35*r*(.7+.3*Math.sin(t*40))),e.n(`body`).rotation.x=-.05*r,e.u.uGlow.value=1+r*(.9+.4*Math.sin(t*36)),e.u.uWash.value.set(.7,.05,.03,.18*r),n.stage.shake(.14*Q(t,.08,6)),n.cue(.04,`fan_open`)}},attack:{duration:e=>p.walk+C9(e),apply(e,t,r){let i=e.fx,a=r.stage;if(t<p.walk)e.place(r.from),e.faceDir(r.dir,X(t,0,.45));else{let n=C9(r);cb(e,r.from,r.to,a4(Y(t,p.walk,p.walk+n),1.8)),e.faceDir(r.dir,1-X(t,p.walk+n-.35,p.walk+n))}let o=X(t,.1,p.open-.1)*(1-X(t,p.fold,p.walk)),s=X(t,p.open-.12,p.open)*(1-X(t,p.fold,p.fold+.3)),c=X(t,p.open+.1,p.wind)*(1-Y(t,p.wind,p.hit)),l=r4(Y(t,p.wind,p.hit),1.6)*(1-X(t,p.hit+.5,p.fold));d(e,.03+.97*s);let u=e.n(`fan`);u.position.set(-.36+.5*l-.12*c,.62+.55*o-.2*l,.24+.25*l),u.rotation.set(-.5*c+1.25*l,.9*c-.8*l,.5*(1-o)+.5*c-.6*l);let f=e.n(`body`);f.rotation.y=.45*c-.5*l,f.rotation.x=-.06*o+.12*l,e.n(`head`).rotation.y=-.45*c+.3*l,e.n(`lamp`).scale.setScalar(1+.5*o+.5*Q(t,p.hit,3)),e.u.uGlow.value=1+1.4*o+2*Q(t,p.hit,4),a.dim(.45*Z(t,.3,p.fold+.2,.6,.7));let m=p.hit;b9.set(r.dir.z,0,-r.dir.x);let h=g9.copy(r.from).addScaledVector(r.dir,7.5);for(let e=0;e<6;e++){let a=(e-2.5)*.3,o=.35+e*.37%1*1.3,s=t-m+.06-e*.03;_9.copy(r.from).addScaledVector(b9,a).setY(o),v9.copy(h).addScaledVector(b9,a*2.2).setY(o+.3),i.beam(`gale`+e,{color:n.c.paper,color2:0xffffff,width:.07,intensity:1.3,taper:.8}).show(t+e,_9,v9,{opacity:s>0&&s<.7?.6:0,head:Y(s,0,.3)+.01,tail:Y(s,.18,.6)})}let g=_9.copy(r.from).setY(.8);i.burst(`storm`,{count:640,life:1.7,emit:.4,radius:.5,radiusScale:[1,1.4,1],dir:[0,.12,1],spread:.26,speed:[4,13],drag:.9,gravity:[0,-1.5,0],size:[.12,.09],color:n.c.paper,color2:n.c.red,intensity:1,shape:`shard`,turbulence:.7}).play(t-m+.04,g,{dir:r.dir}),i.burst(`grit`,{count:220,life:1,emit:.3,radius:.5,radiusScale:[1,.2,1],dir:[0,.2,1],spread:.3,speed:[5,14],drag:1.2,size:[.06,.03],color:n.c.ink,color2:n.c.ink,intensity:1,shape:`shard`}).play(t-m+.04,v9.copy(r.from).setY(.15),{dir:r.dir});let _=T9.set(0,Math.atan2(r.dir.x,r.dir.z)+Math.PI/2,.12);i.arc(`sweep`,{color:n.c.ink,color2:n.c.ink,intensity:1,inner:.5,sweep:2.9,additive:!1}).show(Y(t,p.wind+.05,m+.1)*1.5,v9.copy(r.from).addScaledVector(r.dir,.3).setY(.75),1.3,_,1-Y(t,m+.1,m+.5),.7);let v=r.victim;if(v&&t>=m){let e=i4(Y(t,m,m+1.2),2);v.root.position.addScaledVector(r.dir,4.6*e),v.root.position.y=1.5*Math.sin(e*Math.PI*.86),v.root.rotation.x+=e*9.5,v.root.rotation.z+=e*5.2,v.ground=1-Y(t,m,m+.2)}a.light(0,g,n.c.glow,14*o+20*Q(t,m,4),7),a.shake(.9*Q(t,m,3.2)+.15*Q(t,p.open,12)),a.post.zoomBlur=.4*Q(t,m,5),a.post.chroma+=.007*Q(t,m,4),r.cue(.15,`lantern`),r.cue(p.open-.1,`fan_open`),r.cue(m-.05,`gust`),r.cue(p.fold,`fan_open`,.6),r.cue(p.walk,`slide`)},camera(e,t,n){let r=n.dir;if(b9.set(r.z,0,-r.x),t<p.wind-.05){let e=Y(t,0,p.wind);x9.pos.copy(n.from).addScaledVector(r,1.3+.3*e).addScaledVector(b9,-(3.1-.4*e)).setY(.6+.25*e),x9.look.copy(n.from).addScaledVector(r,.3).setY(1.05),x9.fov=40}else{let e=Y(t,p.wind-.05,p.fold+.4);x9.pos.copy(n.from).addScaledVector(r,-(2.7-.4*e)).addScaledVector(b9,1.35).setY(1.75+.2*e),x9.look.copy(n.target).addScaledVector(r,1.2+1.5*e).setY(1+.6*e),x9.fov=46}return x9.blend=Z(t,.05,p.fold+.6,.45,.8),x9.dof=.45,x9},rate:e=>c4(e,[[p.hit-.12,1],[p.hit,.35],[p.hit+.25,.35],[p.hit+.7,1]])},hit:{duration:.55,apply(e,t,n){db(e,t,n,.5),d(e,.03+.6*Q(t,0,4)),e.n(`lamp`).scale.setScalar(1+.4*Q(t,0,5)),e.n(`head`).rotation.z=.15*d4(t,0,20,5)}},death:{duration:m.dur,apply(e,t,n){let r=n.kill,a=e.fx,o=n.stage;db(e,t,n,.7);let s=e.n(`body`),c=e.n(`fan`),f=r4(Y(t,.2,.9),2);c.position.y-=.58*f,c.position.x-=.12*f,c.rotation.set(1.3*f,0,.5+1*f),d(e,.03+.5*X(t,.2,.9));let p=X(t,.3,m.catch);e.n(`lamp`).scale.setScalar(1+1.2*p*(.8+.2*Math.sin(t*31))),s.rotation.x=.07*X(t,1,3.5),e.n(`head`).rotation.set(.5*X(t,1.6,3.6),0,.12*X(t,2.2,3.6));let h=X(t,m.catch,m.burnt-.1);e.u.uDissolve.value=h,e.u.uDissolveDir.value=-1,e.u.uDissolveColor.value.copy(u).lerp(r.color,.3),e.u.uWash.value.set(.05,.03,.02,.7*X(t,m.catch+.3,m.burnt)),e.u.uGlow.value=1+1.6*p,e.ground=1-X(t,m.catch,m.catch+1);let g=g9.copy(e.root.position).setY(0),_=_9.copy(g).setY(.08+1.55*h),v=Z(t,m.catch-.1,m.burnt+.3,.3,.5);a.burst(`flames`,{count:520,life:.75,emit:m.burnt-m.catch+.3,radius:.34,radiusScale:[1,.25,1],dir:[0,1,0],spread:.22,speed:[.8,2.6],size:[.3,.05],color:0xffd27a,color2:0xff3a0a,intensity:2.4,turbulence:.35}).play(t-m.catch+.1,_,{scale:1-.55*h}),a.burst(`embers`,{count:420,life:2.4,emit:m.burnt-m.catch+.8,radius:.35,radiusScale:[1,.4,1],dir:[0,1,0],spread:.3,speed:[.6,2.6],size:[.07,.012],color:0xffe0a0,color2:0xff5a1a,intensity:3.6,shape:`spark`,turbulence:.7}).play(t-m.catch,_),a.burst(`smoke`,{count:110,life:2.6,emit:m.burnt-m.catch+.5,radius:.3,dir:[0,1,0],spread:.3,speed:[.6,1.8],size:[.6,1.6],color:2761760,color2:328965,shape:`smoke`,opacity:.4}).play(t-m.catch-.2,v9.copy(_).setY(_.y+.5)),a.burst(`ash`,{count:260,life:3.4,emit:2.6,radius:.6,radiusScale:[1,1.6,1],spread:1,dir:[0,1,0],speed:[.2,1.1],gravity:[0,-.5,0],drag:1,size:[.08,.06],color:2762276,color2:657673,intensity:1,shape:`shard`,turbulence:.9}).play(t-m.catch-.6,v9.copy(g).setY(1)),a.glow(`fireGlow`,{color:u,intensity:1.4}).show(_,2.4*v,v*(.55+.15*Math.sin(t*27))),a.ground(`ashes`,{kind:`scorch`,color:u,intensity:2.5}).show(t,g,.85,1-Y(t,m.burnt-1,m.dur-1),X(t,m.catch+.6,m.burnt)*(1-X(t,m.dur-1,m.dur))),o.light(0,_,u,v*(26+9*Math.sin(t*23)*Math.sin(t*7.3)),9),o.dim(.45*X(t,.4,m.catch+.6)*(1-.4*X(t,m.wake,m.dur))),o.shake(.1*v),i.uTime.value=t;let y=e.n(`crane`),b=o4(Y(t,m.burnt-.15,m.burnt+.4)),x=a4(Y(t,m.wake,m.dur-.3),1.7),S=x*5.2;y.scale.setScalar(Math.max(1e-4,b)),y.position.set(Math.sin(S)*.75*x,.12+.06*Math.sin(Y(t,m.burnt+.4,m.wake)*Math.PI*2)+4.4*x*x,Math.cos(S)*.75*x-.75*x),y.rotation.set(-.35*Math.sin(x*Math.PI),S+Math.PI/2*e4(x*6),0);let C=Z(t,m.burnt+.5,m.wake,.2,.2)*.3*Math.max(0,Math.sin((t-m.burnt)*6)),w=x>0?.75*Math.sin((t-m.wake)*15):0;e.n(`craneL`).rotation.z=.25+C+w,e.n(`craneR`).rotation.z=-.25-C-w,i.uDissolve.value=X(t,m.dur-1,m.dur-.15),i.uGlow.value=1;let T=e.worldOf(`crane`,v9);a.glow(`craneGlow`,{color:l,intensity:1.2}).show(T,.8+.4*x,b*.45*(1-X(t,m.dur-1,m.dur-.2))),o.light(1,T,l,5*b*(1-X(t,m.dur-1,m.dur-.2)),4),a.burst(`lift`,{count:70,life:2,emit:1.6,radius:.3,radiusScale:[1,.1,1],dir:[0,1,0],spread:.4,speed:[.3,1.4],size:[.07,.05],color:2762276,color2:657673,intensity:1,shape:`shard`,swirl:3,turbulence:.5}).play(t-m.wake,g),n.cue(.3,`lantern`,1.2),n.cue(m.catch-.1,`burn`),n.cue(m.wake-.2,`crane`)},camera(e,t){let n=g9.copy(e.home),r=e.facing+.5;if(t<m.burnt-.2){let e=r+t*.13,i=3.9-.5*n4(Y(t,0,m.burnt));x9.pos.set(n.x+Math.sin(e)*i,.95,n.z+Math.cos(e)*i),x9.look.copy(n).setY(.85),x9.fov=40}else{let i=n4(Y(t,m.burnt-.2,m.wake)),a=n4(Y(t,m.wake,m.dur-.6)),o=r+m.burnt*.13+.25*i+.2*a,s=t4(2.2,1.35,i)+1.3*a;x9.pos.set(n.x+Math.sin(o)*s,.3+.1*a,n.z+Math.cos(o)*s),e.worldOf(`crane`,x9.look),x9.look.y+=.05,x9.fov=t4(34,30,i)+14*a}return x9.blend=Z(t,.05,m.dur,.5,1),x9.dof=.6,x9}}}}}var T9=new wr,E9=new z,eS=new z,tS=new z,nS=new z,rS=[`legFL`,`legFR`,`legBL`,`legBR`];function iS(e){let t=my(),n=a9(t,e),r=new Sb;r.node(`body`,null,[0,.64,0]),r.add(`body`,n.paper,h2(1),void 0,void 0,[.135,.155,.34]),r.add(`body`,n.red,h2(1),[0,0,-.02],void 0,[.142,.163,.15]),r.add(`body`,n.gold,h2(1),[0,0,-.02],void 0,[.147,.1,.05]),r.node(`neck`,`body`,[0,.07,.24],[.55,0,0]),r.add(`neck`,n.paper,r2([[.09,0],[.052,.44],[.001,.44]],4));for(let e=0;e<5;e++){let t=$([[0,0],[.15-e*.012,.05],[0,.12]]);t.rotateY(Math.PI/2),r.add(`neck`,n.red,t,[0,.04+e*.078,-.05+e*.006])}r.node(`head`,`neck`,[0,.44,0],[1.35,0,0]),r.add(`head`,n.paper,r2([[.001,-.05],[.078,.05],[.03,.27],[.001,.3]],4)),r.add(`head`,n.ink,r2([[.032,.265],[.001,.31]],4)),r.add(`head`,n.gold,K(.3,.032,.032),[0,.06,-.06],[-1.5,0,0]);for(let e of[-1,1])r.add(`head`,n.red,$([[0,0],[.05,.09],[-.01,.07]]),[e*.05,0,-.05],[-1.2,0,-e*.4]),r.add(`head`,n.ink,q(.013,6,5),[e*.056,.09,-.012]);for(let[e,t,i]of[[`legFL`,1,.2],[`legFR`,-1,.2],[`legBL`,1,-.22],[`legBR`,-1,-.22]])r.node(e,`body`,[t*.07,-.05,i]),r.add(e,n.paper,r2([[.055,0],[.03,-.3],[.014,-.52]],3,t>0?0:Math.PI)),r.add(e,n.ink,r2([[.016,-.5],[.022,-.585],[.001,-.585]],3,t>0?0:Math.PI));r.node(`tail`,`body`,[0,.06,-.32],[.7,0,0]);for(let e=-1;e<=1;e++)r.add(`tail`,n.red,$([[-.025,0],[.025,0],[0,-.42+Math.abs(e)*.06]]),void 0,[0,0,e*.3]);r.debris(`neck`,`legFL`,`legFR`,`legBL`,`legBR`,`tail`);let i=r.build(),a=(e,t)=>{let n=e.home.x*.9;e.n(`body`).position.y+=Math.sin(t*1.2+n)*.008;let r=Math.max(0,Math.sin(t*.6+n))**14;e.n(`legFR`).rotation.x=-.6*r*(.6+.4*Math.sin(t*10));let i=Math.max(0,Math.sin(t*.41+n+2))**10;e.n(`neck`).rotation.x=.55+Math.sin(t*.9+n)*.04-.35*i,e.n(`head`).rotation.set(1.35+.25*i,Math.sin(t*.5+n)*.2,0),e.n(`tail`).rotation.z=Math.sin(t*2.3+n)*.25},o=(e,t)=>{e.n(`legFL`).rotation.x=-1*t,e.n(`legFR`).rotation.x=-.85*t,e.n(`legBL`).rotation.x=.95*t,e.n(`legBR`).rotation.x=.8*t},s=(e,t)=>{e.n(`body`).rotation.x-=.6*t,e.n(`body`).position.y+=.14*t,e.n(`legFL`).rotation.x-=+t,e.n(`legFR`).rotation.x-=.7*t,e.n(`legBL`).rotation.x+=.55*t,e.n(`legBR`).rotation.x+=.55*t},c=(e,t,n,r,i)=>{e.root.position.lerpVectors(t,n,r);let a=Math.sin(r*Math.PI);e.root.position.y=a*i,e.n(`body`).rotation.x+=-.45*Math.cos(r*Math.PI)*a,o(e,a)},l=1.1,u={go:.38,land:.82,hit:.95,back:1.75,dur:2.4};return{rig:i,uniforms:t,attack:{kind:`pierce`,power:.55,impact:()=>u.hit},clips:{idle:{duration:9,apply:a},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));s(e,.45*n),e.n(`tail`).rotation.z=Math.sin(t*8)*.4,e.u.uGlow.value=1+n,e.ringBoost=n}},move:{duration:l,apply(e,t,r){tS.copy(r.to).sub(r.from),e.faceDir(tS,X(t,0,.22)*(1-X(t,.8800000000000001,l)));let i=Y(t,.26,.9),a=X(t,0,.24)*(1-Y(t,.24,.32));e.n(`body`).position.y-=.1*a+.07*Q(t,.9,10),o(e,.35*a),i>0?c(e,r.from,r.to,a4(i,1.3),1.35):e.place(r.from),e.ground=1-Z(t,.3,.9,.1,.1)*.8,e.n(`tail`).rotation.x=.7-.9*Math.sin(i*Math.PI),e.fx.burst(`dust`,{count:60,life:1.2,radius:.25,radiusScale:[1,.1,1],dir:[0,1,0],spread:.8,speed:[.5,2.2],gravity:[0,-2,0],drag:2,size:[.08,.06],color:n.c.paper,color2:n.c.red,intensity:.95,shape:`shard`,turbulence:.4}).play(t-.9,r.to),r.stage.shake(.12*Q(t,.9,12)),r.cue(.2,`gallop`),r.cue(.88,`hop`,1.2)}},attack:{duration:u.dur,apply(e,t,r){let i=e.fx,a=r.stage;if(nS.copy(r.target).addScaledVector(r.dir,-.78),e.faceDir(r.dir,X(t,0,.25)*(1-X(t,u.dur-.3,u.dur))),t<u.go)e.place(r.from),s(e,Z(t,0,u.go+.05,.25,.08));else if(t<u.land)c(e,r.from,nS,a4(Y(t,u.go,u.land),1.3),.75);else if(t<u.back){e.place(nS);let n=r4(Y(t,u.land,u.hit),2)*(1-X(t,u.hit+.15,u.hit+.55));e.root.position.addScaledVector(r.dir,.3*n),e.n(`neck`).rotation.x=.55+.85*n,e.n(`head`).rotation.x=1.35-.5*n,e.n(`body`).rotation.x+=.22*n,e.n(`body`).position.y-=.05*Q(t,u.land,10),s(e,.5*Z(t,u.hit+.5,u.back,.2,.25))}else{let n=Y(t,u.back,u.dur-.08);c(e,nS,r.to,a4(n,1.4),.3)}e.u.uGlow.value=1+2*Q(t,u.hit,5);let o=E9.copy(r.target).setY(.7);i.burst(`gore`,{count:130,life:.8,dir:[0,.35,1],spread:.55,speed:[1.5,6],gravity:[0,-8,0],size:[.07,.04],color:n.c.ink,color2:n.c.ink,intensity:1,shape:`shard`}).play(t-u.hit,o,{dir:r.dir}),i.burst(`goreScraps`,{count:180,life:1.8,dir:[0,.5,1],spread:.7,speed:[1,5],gravity:[0,-3,0],drag:1.6,size:[.1,.08],color:n.c.paper,color2:n.c.red,intensity:.95,shape:`shard`,turbulence:.5}).play(t-u.hit,o,{dir:r.dir}),i.glow(`glint`,{color:n.c.gold,intensity:2.5}).show(eS.copy(o).addScaledVector(r.dir,-.25),1.1*Q(t,u.hit,9),Q(t,u.hit,9)),i.ground(`blot`,{kind:`ink`,color:n.c.ink}).show(t,r.target,.8,Y(t,u.hit,u.hit+.4),+(t>u.hit)*(1-X(t,u.dur-.6,u.dur))),a.light(0,o,n.c.glow,22*Q(t,u.hit,6),6),a.shake(.2*Q(t,u.land,9)+.5*Q(t,u.hit,6)),a.post.chroma+=.005*Q(t,u.hit,5),r.cue(.05,`gallop`),r.cue(u.land-.02,`hop`,1.2),r.cue(u.hit-.04,`horn`),r.cue(u.back,`gallop`,.7)}},hit:{duration:.5,apply(e,t,n){db(e,t,n),s(e,.5*Q(t,0,5)),e.n(`tail`).rotation.z=.6*d4(t,0,20,5)}},death:{duration:2.5,apply(e,t,r){let i=X(t,.05,.55);rS.forEach((t,n)=>e.n(t).rotation.x=(n<2?1:-1)*1.45*i),e.n(`body`).position.y-=.45*i4(Y(t,.15,.6),2),e.n(`neck`).rotation.x=.55+.9*i,ub(e,r.kill.dir,.2*i),c9(e,t,r,n,{pop:.8,core:e.worldPoint(0,.5,0,E9),size:1.2,breakAt:.5})}}}}}var aS=new z,oS=new z,sS=new z,cS=new z,lS=new wr;function uS(e){let t=my(),n=a9(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.paper,r2([[.22,0],[.195,.05],[.075,.52],[.001,.52]],4)),r.add(`body`,n.red,r2([[.172,.17],[.152,.25]],4)),r.add(`body`,n.ink,r2([[.2,.05],[.207,.02],[.215,0]],4)),r.add(`body`,n.ink,$([[0,.05],[.035,0],[0,-.05],[-.035,0]]),[0,.36,.082],[-.17,0,0]),r.add(`body`,n.gold,$([[-.06,0],[.06,0],[.04,-.03],[-.04,-.03]]),[0,.52,.06],[-.17,0,0]),r.node(`head`,`body`,[0,.62,0]),r.add(`head`,n.paper,r2([[.085,-.03],[.07,-.12],[.001,-.12]],4)),r.add(`head`,n.ink,r2([[.001,.2],[.13,.07],[.165,0],[.12,-.04],[.001,-.04]],4)),r.add(`head`,n.gold,K(.14,.035,.01),[0,.07,.1],[.25,0,0]);for(let e of[-1,1])r.add(`head`,n.red,$([[0,0],[.17,.17],[.13,0]]),[e*.06,.07,.03],[0,e>0?-.3:Math.PI+.3,0]),r.add(`head`,n.lamp,q(.012,6,5),[e*.028,-.07,.056]);r.node(`spear`,`body`,[-.25,.42,.07]),r.add(`spear`,n.ink,r2([[.012,-.4],[.012,.44]],3)),r.add(`spear`,n.paper,$([[0,0],[.04,.1],[0,.28],[-.04,.1]]),[0,.44,0]),r.add(`spear`,n.paper,$([[0,0],[.04,.1],[0,.28],[-.04,.1]]),[0,.44,0],[0,Math.PI/2,0]),r.add(`spear`,n.red,$([[0,0],[.05,-.1],[0,-.07],[-.05,-.1]]),[0,.43,.012]),r.node(`flag`,`body`,[0,.46,-.13]),r.add(`flag`,n.ink,r2([[.008,0],[.008,.6]],3)),r.add(`flag`,n.red,$([[.01,.58],[.01,.24],[.17,.24],[.17,.58]])),r.add(`flag`,n.paper,$([[.06,.45],[.09,.41],[.12,.45],[.09,.49]],.016)),r.debris(`head`,`spear`,`flag`);let i=r.build(),a=(e,t)=>{let n=e.home.x*2.1+e.home.z*1.3,r=e.n(`body`);r.rotation.z=Math.sin(t*1.1+n)*.035,r.rotation.x=Math.sin(t*.8+n*2)*.025,e.n(`head`).rotation.y=Math.sin(t*.5+n)*.4,e.n(`head`).rotation.z=Math.sin(t*.9+n)*.06,e.n(`flag`).rotation.y=Math.sin(t*5+n)*.18+Math.sin(t*1.3+n)*.2,e.n(`spear`).rotation.z=Math.sin(t*.9+n)*.05},o=(e,t,n)=>{let r=Math.sin(e4(t)*Math.PI);e.root.position.y=r*n;let i=Math.max(0,1-Math.abs(t-1)*6)*.2;e.rig.root.scale.set(1+i,1-i+.08*r,1+i)};return{rig:i,uniforms:t,attack:{kind:`slash`,power:.3,impact:()=>.64},clips:{idle:{duration:7,apply:a},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.3));e.root.position.y=.05*n+.02*Math.abs(Math.sin(t*5)),e.n(`spear`).rotation.x=.5*n,e.n(`head`).rotation.x=-.15*n,e.u.uGlow.value=1+n,e.ringBoost=n}},move:{duration:e=>.45+e.dist*.3,apply(e,t,n){let r=.45+n.dist*.3,i=Math.max(1,Math.round(n.dist*2)),a=Y(t,0,r)*i;sb(e,n,Y(t,0,r)),o(e,a-Math.floor(Math.min(a,i-1e-4)),.16),e.faceDir(lb(n,sS),Z(t,0,r,.12,.18)),ub(e,sS,.14*Z(t,0,r,.1,.1)),e.n(`flag`).rotation.y+=.5*Z(t,0,r,.1,.2);for(let e=0;e<i;e++)n.cue(r*(e+.95)/i,`hop`,.6)}},attack:{duration:2.05,apply(e,t,r){let i=e.fx;cS.copy(r.target).addScaledVector(r.dir,-.62);let a=Y(t,.08,.5),s=Y(t,1.35,1.85);cb(e,r.from,cS,a4(a,1.6)),s>0&&cb(e,cS,r.to,a4(s,1.6)),o(e,a>0&&a<1?a:s>0&&s<1?s:1,a<1?.28:.14),e.faceDir(r.dir,X(t,0,.25)*(1-X(t,1.75,2.05)));let c=X(t,.1,.5)*(1-Y(t,.52,.66)),l=r4(Y(t,.52,.66),2)*(1-X(t,.95,1.3));lS.set(-1*c+1.5*l,0,-1.1*c+1.3*l),e.n(`spear`).rotation.copy(lS),e.n(`body`).rotation.x+=-.2*c+.35*l,e.n(`flag`).rotation.y+=.6*a*(1-l),e.u.uGlow.value=1+c+2*Q(t,.64,5);let u=aS.copy(r.target).setY(.55);lS.set(0,Math.atan2(r.dir.x,r.dir.z),Math.PI/2-.5),i.arc(`stroke`,{color:n.c.ink,color2:n.c.ink,intensity:1,inner:.25,sweep:2.8,additive:!1}).show(Y(t,.54,.72)*1.5,oS.copy(u).addScaledVector(r.dir,-.22),.66,lS,1-Y(t,.8,1.15),.7),i.burst(`cutScraps`,{count:90,life:1.6,radius:.15,dir:[0,.6,1],spread:.7,speed:[1,4],gravity:[0,-3,0],drag:1.8,size:[.09,.07],color:n.c.paper,color2:n.c.red,intensity:.95,shape:`shard`,turbulence:.4}).play(t-.64,u,{dir:r.dir}),i.burst(`cutInk`,{count:50,life:.7,radius:.1,dir:[0,.5,1],spread:.6,speed:[1.5,5],gravity:[0,-8,0],size:[.06,.03],color:n.c.ink,color2:n.c.ink,intensity:1,shape:`shard`}).play(t-.64,u,{dir:r.dir}),r.stage.light(0,u,n.c.glow,9*Q(t,.64,7),4),r.stage.shake(.22*Q(t,.64,7)),r.cue(.08,`hop`),r.cue(.56,`slash`),r.cue(1.8,`hop`,.6)}},hit:{duration:.45,apply(e,t,n){db(e,t,n),e.n(`head`).rotation.z=.3*d4(t,0,20,6),e.n(`flag`).rotation.y+=.8*Q(t,0,5)}},death:{duration:2.2,apply(e,t,r){e.n(`spear`).rotation.z=1.4*X(t,0,.4),e.n(`head`).rotation.x=-.6*X(t,0,.25),c9(e,t,r,n,{pop:.5,core:e.worldPoint(0,.4,0,aS),size:.8,breakAt:.12})}}}}}var dS=new z,fS=new z,pS=new z,mS=new z,hS=new z,gS=new wr,_S={pos:new z,look:new z,blend:0};function vS(e){let t=my(),n=a9(t,e),r=new Sb;r.node(`hover`,null),r.node(`body`,`hover`),r.add(`body`,n.paper,r2([[.32,.06],[.28,.14],[.13,.99],[.1,1.09],[.001,1.09]],5,Math.PI/2)),r.add(`body`,n.red,r2([[.335,.05],[.305,.17]],5,Math.PI/2)),r.add(`body`,n.gold,r2([[.308,.165],[.302,.185]],5,Math.PI/2)),r.add(`body`,n.red,r2([[.2,.56],[.176,.7]],5,Math.PI/2)),r.add(`body`,n.gold,r2([[.19,.615],[.186,.64]],5,Math.PI/2)),r.add(`body`,n.gold,h2(.07),[0,.63,-.17],[.3,.6,0]);for(let e of[-1,1])r.add(`body`,n.red,$([[-.02,0],[.03,0],[.15,-.4],[.1,-.4]]),[0,1.07,.1],[.13,0,0],[e,1,1]),r.add(`body`,n.gold,$([[-.03,0],[-.02,0],[.1,-.4],[.09,-.4]]),[0,1.07,.103],[.13,0,0],[e,1,1]);r.add(`body`,n.red,p2(.27,.27,.012,40),[0,1.36,-.13],[Math.PI/2,0,0]),r.add(`body`,n.gold,J(.275,.012,48,6),[0,1.36,-.13]),r.add(`body`,n.gold,f2(K(.1,.03,.01),12,0,{}).map((e,t)=>e.translate(0,.28,0).rotateZ(t/12*Math.PI*2).translate(0,1.36,-.13))),r.node(`tail`,`body`,[0,.6,-.2]);for(let e=-2;e<=2;e++){let t=.78-Math.abs(e)*.07,i=$([[-.04,0],[.04,0],[.062,-t*.82],[0,-t],[-.062,-t*.82]]),a=$([[.058,-t*.84],[0,-t-.004],[-.058,-t*.84],[0,-t*.72]],.018);for(let t of[i,a])t.rotateZ(e*.27),t.rotateX(.85);r.add(`tail`,n.paper,i),r.add(`tail`,n.ink,a)}r.node(`neck`,`body`,[0,1.09,.02],[.14,0,0]),r.add(`neck`,n.paper,r2([[.052,0],[.03,.4],[.001,.4]],4)),r.add(`neck`,n.ink,r2([[.054,0],[.045,.1]],4)),r.node(`head`,`neck`,[0,.4,0],[-.1,0,0]),r.add(`head`,n.paper,h2(1),void 0,void 0,[.05,.055,.078]);let i=r2([[.022,0],[.001,.26]],3,0);i.rotateX(Math.PI/2),r.add(`head`,n.gold,i,[0,-.005,.06]),r.add(`head`,n.red,$([[0,0],[.05,.03],[0,.11],[-.05,.03]],.02),[0,.045,-.035],[-1.15,0,0]);for(let e=-1;e<=1;e++)r.add(`head`,n.gold,K(.1-Math.abs(e)*.025,.022,.012),[e*.028,.05,-.03],[-.25,0,-e*.4]);for(let e of[-1,1])r.add(`head`,n.ink,q(.011,6,5),[e*.038,.01,.03]);for(let[e,t,i]of[[`wingL`,`tipL`,1],[`wingR`,`tipR`,-1]]){r.node(e,`body`,[i*.11,.99,-.07]),r.add(e,n.paper,$([[0,.05],[.5,.2],[.53,-.02],[.07,-.36]]),void 0,void 0,[i,1,1]),r.add(e,n.red,$([[.04,.045],[.49,.185],[.495,.15],[.05,.01]],.018),void 0,void 0,[i,1,1]);for(let t=0;t<4;t++)r.add(e,n.ink,$([[.1+t*.105,-.3+t*.075],[.19+t*.105,-.235+t*.075],[.13+t*.105,-.42+t*.08]],.018),void 0,void 0,[i,1,1]);r.node(t,e,[i*.5,.1,0]),r.add(t,n.paper,$([[0,.1],[.46,.03],[.03,-.12]]),void 0,void 0,[i,1,1]),r.add(t,n.ink,$([[.28,.06],[.47,.03],[.2,-.04]],.018),void 0,void 0,[i,1,1])}r.debris(`wingL`,`wingR`,`neck`,`tail`);let a=r.build(),o=(e,t,n=0,r=0)=>{for(let i of[1,-1]){let a=e.n(i>0?`wingL`:`wingR`),o=e.n(i>0?`tipL`:`tipR`);a.rotation.set(0,-i*r,i*(-1.15+1.5*t+n)),o.rotation.z=i*(-.9+1.15*t+n*.8)}},s=(e,t)=>{e.n(`hover`).position.y=.02+Math.sin(t*.9)*.02,e.n(`body`).rotation.z=Math.sin(t*.6)*.02;let n=Math.max(0,Math.sin(t*.33))**8;e.n(`neck`).rotation.set(.14+.5*n+Math.sin(t*.8)*.03,0,-.6*n),e.n(`head`).rotation.set(-.1+.6*n,Math.sin(t*.45)*.35*(1-n),0),o(e,.08+.04*Math.sin(t*1.1)+.2*n,0),e.n(`tail`).rotation.set(Math.sin(t*1.3)*.04,0,Math.sin(t*.7)*.06)},c={rise:.2,pour:1.2,hit:3,settle:3.8,leave:4.4,dur:5.8};return{rig:a,uniforms:t,attack:{kind:`slash`,power:1,impact:()=>c.hit,hits:()=>[2.55,2.8]},clips:{idle:{duration:14,apply:s},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.5));e.n(`hover`).position.y+=.1*n,o(e,.08+.75*n,.06*Math.sin(t*4)*n),e.n(`neck`).rotation.set(-.1*n+.14,0,0),e.u.uGlow.value=1+n,e.ringBoost=n}},move:{duration:e=>.8+e.dist*.18,apply(e,t,n){let r=.8+n.dist*.18,i=s4(t,0,r);sb(e,n,a4(Y(t,0,r),2.2)),e.faceDir(lb(n,mS),Z(t,0,r,.15,.22)),e.n(`hover`).position.y+=.3*i,ub(e,mS,.22*i),o(e,.1+.9*i,.3*Math.sin(Y(t,0,r)*Math.PI*4)*i,.2*i),e.n(`neck`).rotation.x=.14+.5*i,e.n(`tail`).rotation.x=-.4*i,n.cue(0,`flutter`),n.cue(r*.5,`flutter`,.6)}},attack:{duration:c.dur,apply(e,t,r){let i=e.fx,a=r.stage,s=r.target;sb(e,r,a4(Y(t,c.leave,c.dur-.2),2.2)),e.faceDir(r.dir,X(t,0,.4)*(1-X(t,c.dur-.4,c.dur)));let l=Z(t,c.rise,c.settle,.8,.6),u=s4(t,c.leave,c.dur-.2);e.n(`hover`).position.y+=.95*l+.25*u,o(e,.08+.95*l+.8*u,.14*Math.sin(t*7)*l+.3*Math.sin(t*9)*u,-.25*l),e.n(`neck`).rotation.set(.14-.5*l+.75*Q(t,c.hit-.3,2.5),0,0),e.n(`head`).rotation.x=-.1+.4*l,e.n(`tail`).rotation.x=-.5*l,ub(e,r.dir,-.12*l+.2*u),e.u.uGlow.value=1+l,a.dim(.5*Z(t,.4,c.settle+.3,.9,.8));let d=e.worldPoint(0,1.1+.95*l,0,dS);i.glow(`sun`,{color:n.c.red,intensity:1.5}).show(fS.copy(d).addScaledVector(r.dir,-.9),4.2*l,.55*l),a.light(1,d,n.c.glow,10*l,7);let f=pS.copy(s).setY(.75),p={life:1.5,lifeVar:.15,emit:1,radius:.7,radiusScale:[1.6,.7,.5],spread:1,speed:[1.2,3.4],swirl:3.2,turbulence:.6,turbFreq:.9,size:[.14,.11],shape:`shard`,additive:!1,attract:1};i.burst(`flock`,{...p,count:560,color:n.c.paper,color2:n.c.paper,intensity:1}).play(t-c.pour,d,{attract:f}),i.burst(`flockRed`,{...p,count:170,color:n.c.red,color2:n.c.red,intensity:1,seed:5}).play(t-c.pour-.1,d,{attract:f}),i.burst(`flockInk`,{...p,count:90,color:n.c.ink,color2:n.c.ink,intensity:1,seed:9}).play(t-c.pour-.2,d,{attract:f});for(let e=0;e<4;e++){let r=c.hit-.3+e*.13;gS.set(.5*Math.sin(e*2.1),e*1.7+.4,Math.PI/2+.7*Math.cos(e*1.3)),i.arc(`cut`+e,{color:n.c.ink,color2:n.c.ink,intensity:1,inner:.2,sweep:2.9,additive:!1}).show(Y(t,r,r+.14)*1.5,f,.75+e*.08,gS,1-Y(t,r+.2,r+.5),.7)}i.burst(`shred`,{count:620,life:2.6,emit:.35,radius:.3,radiusScale:[1,2,1],spread:1,dir:[0,1,0],speed:[1.5,7],gravity:[0,-2.6,0],drag:1.5,size:[.12,.09],color:n.c.paper,color2:n.c.red,intensity:1,shape:`shard`,turbulence:.8}).play(t-c.hit+.1,f),i.burst(`spatter`,{count:180,life:.9,radius:.25,spread:1,speed:[2,7],gravity:[0,-9,0],size:[.07,.04],color:n.c.ink,color2:n.c.ink,intensity:1,shape:`shard`}).play(t-c.hit,f),i.ground(`blot`,{kind:`ink`,color:n.c.ink}).show(t,s,1.25,Y(t,c.hit,c.hit+.45),+(t>c.hit)*(1-X(t,c.dur-.8,c.dur))),fS.copy(s).addScaledVector(hS.set(r.dir.z,0,-r.dir.x),.22).addScaledVector(r.dir,.18),i.ground(`seal`,{kind:`seal`,color:n.c.red,intensity:1.15,detail:9}).show(t,fS,.24+.3*Q(t,c.hit+.5,12),1,+(t>c.hit+.5)*(1-X(t,c.dur-.8,c.dur))),a.light(0,f,n.c.glow,26*Q(t,c.hit,4),7),a.shake(.25*Z(t,c.hit-.35,c.hit+.2,.1,.2)+.7*Q(t,c.hit,4)),a.post.chroma+=.007*Q(t,c.hit,4),a.post.zoomBlur=.3*Q(t,c.hit,6),r.cue(c.rise,`rise`),r.cue(c.pour,`cranes`),r.cue(c.hit-.3,`shred`),r.cue(c.hit+.48,`seal`),r.cue(c.leave,`flutter`)},camera(e,t,n){let r=n.dir;hS.set(r.z,0,-r.x);let i=Math.max(2,n.dist);if(t<c.pour+.15){let e=Y(t,0,c.pour);_S.pos.copy(n.from).addScaledVector(r,3.3-.4*e).addScaledVector(hS,1.2).setY(.5+.3*e),_S.look.copy(n.from).setY(1.2+.95*n4(e)),_S.fov=40}else if(t<c.hit-.45){let e=Y(t,c.pour+.15,c.hit-.45);_S.pos.copy(n.from).lerp(n.target,.5).addScaledVector(hS,-(4+i*.8)).setY(2.2+i*.2),_S.look.copy(n.from).lerp(n.target,.35+.3*e).setY(1.4),_S.fov=44}else{let e=Y(t,c.hit-.45,c.settle+.4);_S.pos.copy(n.target).addScaledVector(r,2.2+.7*e).addScaledVector(hS,1.7).setY(.6+.4*e),_S.look.copy(n.target).setY(.85),_S.fov=42}return _S.blend=Z(t,.05,c.settle+.7,.45,.9),_S.dof=.5,_S},rate:e=>c4(e,[[c.hit-.4,1],[c.hit-.2,.4],[c.hit+.25,.4],[c.hit+.7,1]])},hit:{duration:.5,apply(e,t,n){db(e,t,n),o(e,.1+.7*Q(t,0,5),0),e.n(`neck`).rotation.x=.14-.5*Q(t,0,6)}},death:{duration:3.2,apply(e,t,r){o(e,.6*(1-X(t,0,.9)),.3*Math.sin(t*16)*(1-Y(t,0,.8))),e.n(`neck`).rotation.set(.14+1.1*X(t,.2,1.1),0,.3*X(t,.2,1.1)),e.n(`hover`).position.y-=.02*X(t,0,1),e.fx.burst(`feathers`,{count:160,life:2.8,emit:1.2,radius:.5,radiusScale:[1.5,1.5,.6],spread:1,dir:[0,1,0],speed:[.3,1.6],gravity:[0,-1.2,0],drag:1.2,size:[.13,.1],color:n.c.paper,color2:n.c.red,intensity:1,shape:`shard`,turbulence:.9}).play(t-.1,e.worldPoint(0,1,0,fS)),c9(e,t,r,n,{pop:1.25,core:e.worldPoint(0,.8,0,dS),size:2,breakAt:.55})}}}}}var yS=new z,bS=new z,xS=new z,SS=[.13,.36,.29],CS=[1,.8,.62];function wS(e){let t=my(),n=a9(t,e),r=new Sb;r.node(`base`,null),r.add(`base`,n.ink,r2([[.38,0],[.38,.07],[.32,.13],[.001,.13]],4)),r.add(`base`,n.gold,r2([[.385,.06],[.385,.075]],4)),[`tier0`,`tier1`,`tier2`].forEach((e,t)=>{let i=CS[t];r.node(e,t===0?`base`:`tier`+(t-1),[0,SS[t],0]),r.add(e,n.red,r2([[.25*i,0],[.25*i,.22*i]],4)),r.add(e,n.paper,f2($([[-.1*i,.03*i],[.1*i,.03*i],[.1*i,.19*i],[-.1*i,.19*i]],.006),4,.25*i*.7071+.004)),r.add(e,n.lamp,f2($([[-.04*i,.06*i],[.04*i,.06*i],[.04*i,.16*i],[-.04*i,.16*i]],.004),4,.25*i*.7071+.009)),r.add(e,n.ink,f2($([[-.005*i,.03*i],[.005*i,.03*i],[.005*i,.19*i],[-.005*i,.19*i]],.004),4,.25*i*.7071+.012)),r.add(e,n.ink,r2([[.46*i,.2*i],[.31*i,.26*i],[.2*i,.36*i],[.001,.36*i]],4)),r.add(e,n.gold,f2(K(.13*i,.035*i,.02*i),4,.44*i,{y:.2*i,tilt:.95,start:Math.PI/4})),r.add(e,n.red,r2([[.465*i,.195*i],[.44*i,.208*i]],4))}),r.add(`tier2`,n.gold,K(.3,.04,.04),[0,.36*CS[2],0]),r.add(`tier2`,n.gold,r2([[.045,.3],[.06,.32],[.045,.34]],6,0)),r.add(`tier2`,n.gold,r2([[.03,.39],[.042,.41],[.03,.43]],6,0)),r.add(`tier2`,n.paper,f2(r2([[.03,0],[.03,.1],[.001,.1]],4),4,.2,{y:.26*CS[2],start:Math.PI/4})),r.debris(`tier0`,`tier1`);let i=r.build(),a=(e,t)=>{e.n(`tier0`).position.y=SS[0]*(1-.25*t),e.n(`tier1`).position.y=SS[1]*(1-.42*t),e.n(`tier2`).position.y=SS[2]*(1-.42*t),e.n(`base`).scale.set(1+.12*t,1-.2*t,1+.12*t)},o=(e,t)=>{let n=e.home.x*1.4;a(e,.06*Math.sin(t*1.3+n)),e.n(`tier1`).rotation.y=Math.sin(t*.5+n)*.1,e.n(`tier2`).rotation.y=Math.sin(t*.5+n+1.2)*.16,e.u.uGlow.value=.9+.15*Math.sin(t*7+n)*Math.sin(t*3.1)},s={leap:.5,land:1.18,dur:2.3};return{rig:i,uniforms:t,attack:{kind:`crush`,power:.75,impact:()=>s.land},clips:{idle:{duration:9,apply:o},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.35));a(e,-.3*n+.05*Math.sin(t*6)),e.n(`tier2`).rotation.y+=t*1.5,e.u.uGlow.value=1.2+.6*n,e.ringBoost=n}},move:{duration:e=>.5+e.dist*.42,apply(e,t,n){let r=.5+n.dist*.42,i=Math.max(1,Math.round(n.dist)),o=Y(t,0,r)*i,s=o-Math.floor(Math.min(o,i-1e-4));sb(e,n,(Math.floor(Math.min(o,i-1e-4))+a4(Y(s,.25,.85),1.5))/i),e.root.position.y=Math.sin(Y(s,.25,.85)*Math.PI)*.32,a(e,.7*(1-Y(s,0,.25))*Y(s,0,.12)+.9*Q(s,.85,12)-.5*Math.sin(Y(s,.25,.85)*Math.PI)),e.faceDir(lb(n,xS),Z(t,0,r,.12,.18)),n.stage.shake(.14*Q(s,.85,14));for(let e=0;e<i;e++)n.cue(r*(e+.2)/i,`spring`,.6),n.cue(r*(e+.85)/i,`hop`)}},attack:{duration:s.dur,apply(e,t,r){let i=e.fx,o=r.stage,c=Y(t,s.leap,s.land);e.root.position.lerpVectors(r.from,r.target,a4(c,1.4));let l=r.to.distanceToSquared(r.target)>.01?Y(t,1.6,2.2):0;l>0&&e.root.position.lerpVectors(r.target,r.to,a4(l,1.4)),e.faceDir(r.dir,X(t,0,.3)*(1-X(t,s.dur-.4,s.dur)));let u=2+r.dist*.18;e.root.position.y=Math.sin(e4(c)*Math.PI)*u+.12*Math.abs(Math.sin(Y(t,s.land,s.land+.4)*Math.PI))+.7*Math.sin(l*Math.PI),a(e,.85*X(t,.05,s.leap-.04)*(1-Y(t,s.leap-.04,s.leap+.05))-.5*Math.sin(e4(c)*Math.PI)+1*Q(t,s.land,9)-.25*d4(t,s.land+.1,16,5)),e.n(`base`).rotation.y=a4(c,2)*Math.PI*2,e.ground=1-Z(t,s.leap,s.land,.1,.05)*.8,e.u.uGlow.value=1+1.4*X(t,.05,s.leap)*(1-Y(t,s.land,s.land+.5))+2*Q(t,s.land,5);let d=r.victim;d&&t>=s.land&&d.root.scale.set(1.4,.05,1.4);let f=r.target,p=yS.copy(f).setY(.1),m=Q(t,s.land,3.2);i.ground(`mark`,{kind:`seal`,color:n.c.red,intensity:1.1,detail:3}).show(t,f,.62,t<s.land?.4:1,t<s.land?.4*X(t,.2,s.leap):1-X(t,s.dur-.5,s.dur)),i.ground(`blot`,{kind:`ink`,color:n.c.ink}).show(t,f,1.2,Y(t,s.land,s.land+.35),+(t>s.land)*(1-X(t,s.dur-.6,s.dur))),i.ground(`ring`,{kind:`ring`,color:n.c.red,color2:n.c.hot,intensity:2.6}).show(t,f,3,Y(t,s.land,s.land+.5),1-Y(t,s.land,s.land+.5)),i.burst(`scraps`,{count:320,life:2.2,radius:.4,radiusScale:[1,.1,1],dir:[0,1,0],spread:.75,speed:[1.5,6.5],gravity:[0,-3.5,0],drag:1.6,size:[.11,.08],color:n.c.paper,color2:n.c.red,intensity:.95,shape:`shard`,turbulence:.6}).play(t-s.land,p),i.burst(`spatter`,{count:120,life:.8,radius:.4,radiusScale:[1,.1,1],dir:[0,1,0],spread:.85,speed:[2,7],gravity:[0,-10,0],size:[.07,.04],color:n.c.ink,color2:n.c.ink,intensity:1,shape:`shard`}).play(t-s.land,p),o.light(0,bS.copy(f).setY(.6),n.c.glow,34*m,7),o.shake(+m),o.post.chroma+=.007*m,o.post.zoomBlur=.3*Q(t,s.land,6),r.cue(.1,`spring`),r.cue(s.land-.03,`stamp`)}},hit:{duration:.5,apply(e,t,n){db(e,t,n,.5),a(e,.5*Q(t,0,7)-.3*d4(t,.05,18,6))}},death:{duration:2.6,apply(e,t,r){e.n(`tier1`).rotation.z=.5*X(t,0,.5),e.n(`tier0`).rotation.z=-.25*X(t,.1,.6),a(e,.6*X(t,0,.5)),c9(e,t,r,n,{pop:.9,core:e.worldPoint(0,.6,0,yS),size:1.7,breakAt:.35})}}}}}var TS=(e,t,n,r=0)=>e.tone({freq:t,dur:.9,gain:n,delay:r,type:`triangle`,fm:[3,2.2],attack:.003,reverb:.55}),ES={id:`folded`,name:`The Folded Court`,tagline:`An empire of paper, ink and one red seal`,description:`Every one of them is a single sheet, folded: cream washi, black ink, vermilion and a little gold leaf. They cut, they stamp, they write you out. They burn beautifully.`,pieceNames:{p:`Ashigaru`,n:`Kirin`,b:`Calligrapher`,r:`Pagoda`,q:`Crane Empress`,k:`Lantern Emperor`},palette:function(e){return e===0?{primary:`#f1e7d2`,secondary:`#15131a`,glow:`#ff5a36`}:{primary:`#2c3760`,secondary:`#f0e9d8`,glow:`#58d6ff`}},createPiece(e,t){switch(e){case`p`:return uS(t.variant);case`n`:return iS(t.variant);case`b`:return h9(t.variant);case`r`:return wS(t.variant);case`q`:return vS(t.variant);case`k`:return w9(t.variant)}},arena:r9,sounds:{select:(e,t)=>{TS(e,392,.14*t),TS(e,587.3,.08*t,.09)},hop:(e,t)=>{e.tone({freq:900,dur:.04,gain:.12*t,type:`square`}),e.noise({dur:.06,gain:.08*t,filter:`highpass`,freq:3e3})},slide:(e,t)=>e.noise({dur:.7,gain:.07*t,filter:`highpass`,freq:4500,attack:.2}),tear:(e,t)=>{e.noise({dur:.28,gain:.26*t,filter:`highpass`,freq:2600,to:6e3}),e.noise({dur:.12,gain:.15*t,filter:`bandpass`,freq:1200,q:3,delay:.05})},flutter:(e,t)=>{for(let n=0;n<7;n++)e.noise({dur:.07,gain:.08*t,filter:`highpass`,freq:3500,delay:n*.09+Math.random()*.04})},slash:(e,t)=>{e.noise({dur:.2,gain:.24*t,filter:`bandpass`,freq:3e3,to:900,q:2}),TS(e,880,.05*t,.02)},spring:(e,t)=>e.tone({freq:180,to:520,dur:.4,gain:.12*t,type:`triangle`}),stamp:(e,t)=>{e.boom(.85*t,0,1.2),e.tone({freq:620,dur:.07,gain:.3*t,type:`square`}),e.noise({dur:.3,gain:.2*t,filter:`highpass`,freq:2500,delay:.03})},gallop:(e,t)=>{for(let n=0;n<3;n++)e.tone({freq:700-n*60,dur:.05,gain:.14*t,type:`square`,delay:n*.09})},horn:(e,t)=>{e.noise({dur:.16,gain:.25*t,filter:`highpass`,freq:2200}),TS(e,1174.7,.1*t)},chant:(e,t)=>e.chord([146.8,220,293.7],{dur:1,gain:.06*t,attack:.3,vibrato:[3,5],reverb:.8}),brush:(e,t)=>e.noise({dur:.35,gain:.2*t,filter:`bandpass`,freq:700,to:2400,q:1.5,attack:.05}),splat:(e,t)=>{e.noise({dur:.3,gain:.26*t,freq:900,to:150}),e.tone({freq:160,to:60,dur:.3,gain:.2*t})},seal:(e,t)=>{e.tone({freq:500,dur:.06,gain:.3*t,type:`square`}),e.tone({freq:90,to:50,dur:.4,gain:.3*t})},hit:(e,t)=>e.noise({dur:.12,gain:.2*t,filter:`highpass`,freq:2e3}),promote:(e,t)=>[293.7,392,440,587.3,784].forEach((n,r)=>TS(e,n,.1*t,r*.22)),alarm:(e,t)=>{e.boom(.6*t,0,.9),e.boom(.6*t,.28,.9)},rise:(e,t)=>{e.tone({freq:587.3,to:880,dur:1.6,gain:.08*t,attack:.5,vibrato:[8,5.5],reverb:.9}),[293.7,440].forEach((n,r)=>TS(e,n,.08*t,r*.3))},cranes:(e,t)=>{for(let n=0;n<26;n++)e.noise({dur:.06,gain:.07*t,filter:`highpass`,freq:3e3+Math.random()*3e3,delay:n*.07+Math.random()*.05});e.noise({dur:2.2,gain:.1*t,filter:`bandpass`,freq:1600,to:3600,q:1.5,attack:.8})},shred:(e,t)=>{for(let n=0;n<6;n++)e.noise({dur:.14,gain:.22*t,filter:`bandpass`,freq:2400+n*400,to:800,q:2,delay:n*.05});e.boom(.6*t,.1,1),TS(e,1568,.08*t,.2)},fan_open:(e,t)=>{for(let n=0;n<7;n++)e.tone({freq:1200+n*90,dur:.03,gain:.1*t,type:`square`,delay:n*.018})},gust:(e,t)=>{e.noise({dur:1.5,gain:.34*t,filter:`bandpass`,freq:500,to:2600,q:.8,attack:.04,reverb:.5}),e.boom(.7*t,0,1.2)},lantern:(e,t)=>e.noise({dur:1.2,gain:.16*t,filter:`bandpass`,freq:400,to:1200,q:1.2,attack:.3}),burn:(e,t)=>{e.noise({dur:3.6,gain:.2*t,filter:`bandpass`,freq:900,to:400,q:.7,attack:.8});for(let n=0;n<16;n++)e.noise({dur:.04,gain:.14*t,filter:`highpass`,freq:2600,delay:.3+n*.2+Math.random()*.1})},crane:(e,t)=>{[587.3,698.5,880,1174.7].forEach((n,r)=>e.tone({freq:n,dur:1.4,gain:.07*t,delay:r*.5,attack:.25,vibrato:[6,5],reverb:1}));for(let n=0;n<8;n++)e.noise({dur:.07,gain:.06*t,filter:`highpass`,freq:3600,delay:.2+n*.26})}}},eC={board:{style:`stone`,light:9406876,dark:1775140,inlay:0xa050ff,inlayGlow:1.6,roughness:[.78,.5],metalness:[0,.25]},sky:{zenith:197386,horizon:919840,glow:3416170},rim:{color:9067775,intensity:.65},ground:526093,buildBackdrop(e,t){let n=my();n.uTime=t.time;let r=new H(new lf(21,48,32),Ey(n,{kind:`plasma`,color:0xd6efe9,color2:2503758,intensity:.75,scale:.22,speed:.03}));r.position.set(22,30,160),e.add(r);let i=new Ss(new cs({map:tC(),color:new V(.09,.2,.24),blending:2,depthWrite:!1,fog:!1}));i.position.copy(r.position),i.scale.set(150,150,1),i.renderOrder=-5,e.add(i);let a=new Cf({color:657426,roughness:.18,metalness:.3,clearcoat:1,emissive:2756437,emissiveIntensity:.35}),o=new Sf({color:4933207,roughness:.95,flatShading:!0});for(let[t,n,r,i]of[[-6.8,6.4,5.5,.4],[6.9,6.8,6.5,-.5],[-9.6,10.5,9,.7],[9.4,11.5,8,-.3],[-13.5,16,13,.5],[13,17,12,-.7],[-4.5,15,7,-.2],[5,19,10,.3]]){let o=new H(G([[0,-1.2,0],[i*.4,r*.35,.2],[i*1.1,r*.7,-.2],[i*.6,r,.1]],e=>.42*(1-e*.96)+.02,24,7),a);o.position.set(t,0,n),o.castShadow=!0,e.add(o);for(let o=0;o<3;o++){let s=r*(.3+o*.2),c=o%2?1:-1,l=new H(G([[0,0,0],[c*.5,.3,.1],[c*.9,.9,0]],e=>.12*(1-e)+.01,10,6),a);l.position.set(t+i*(.4+o*.3),s,n),e.add(l)}}for(let t=0;t<20;t++){let n=-1.3+t/19*2.6+Math.sin(t*5.1)*.06,r=30+t*11.3%40,i=12+t*6.7%20,o=Math.sin(t*3.3),s=new H(G([[0,-1.5,0],[o*1.2,i*.4,.5],[o*2.6,i*.75,-.5],[o*1.4,i,.3]],e=>1.1*(1-e*.97)+.04,18,6),a);if(s.position.set(Math.sin(n)*r,0,Math.cos(n)*r),e.add(s),t%2==0){let t=new H(G([[0,0,0],[1.6*o,1.2,.3],[3.2*o,3.4,0]],e=>.3*(1-e)+.02,10,5),a);t.position.set(s.position.x+o*1.8,i*.55,s.position.z),e.add(t)}}let s=new nc({color:new V(.07,.16,.2),transparent:!0,opacity:.045,blending:2,depthWrite:!1,side:2,fog:!1});for(let t=0;t<4;t++){let n=new H(new hl(1.5+t*.6,4+t*1.5,50,14,1,!0),s);n.position.set(26-t*12,22,26+t*5%9),n.rotation.set(.3,0,-.2+t*.1),n.renderOrder=-4,e.add(n)}let c=[];for(let t=0;t<9;t++){let n=new H(_2(.7,1.1+t%3*.3,.16,.05),o),r=(t%2?1:-1)*(5.6+t*1.37%6),i=5.2+t*2.3%9,a=.6+t*.77%2.6;n.position.set(r,a,i),n.rotation.set(.2*Math.sin(t),t,.25*Math.cos(t*2)),n.castShadow=!0,e.add(n),c.push({g:n,y:a,ph:t*1.3})}let l=new b4({count:70,life:14,loop:!0,radius:15,radiusScale:[1.1,.04,.6],dir:[1,0,0],spread:.3,speed:[.1,.4],size:[5,8],color:3814224,color2:1709606,shape:`smoke`,opacity:.22}),u=new b4({count:110,life:8,loop:!0,radius:14,radiusScale:[1.2,.3,.7],dir:[0,1,0],spread:.6,speed:[.05,.4],size:[.12,.03],color:0xb070ff,color2:5300432,intensity:2.4,turbulence:1.4,turbFreq:.25});e.add(l,u);let d=new z;return t=>{for(let e of c)e.g.position.y=e.y+Math.sin(t*.4+e.ph)*.25,e.g.rotation.y+=8e-4;e.localToWorld(d.set(0,-.6,11)),l.play(t,d),e.localToWorld(d.set(0,2.5,11)),u.play(t,d)}}};function tC(){let e=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=Math.hypot((n+.5)/128*2-1,(t+.5)/128*2-1),i=Math.max(0,1-r)**2.6*255,a=(t*128+n)*4;e[a]=e[a+1]=e[a+2]=i,e[a+3]=255}let t=new Sc(e,128,128,T);return t.minFilter=s,t.magFilter=s,t.needsUpdate=!0,t}var nC=[{bone:0xd9ceb6,stain:3811908,glass:723219,cloth:1379870,hem:4202590,pale:0xcbc3d6,glow:0xa24dff,hot:0xecd0ff,deep:5903560,ghost:6742224},{bone:0xa7b0a4,stain:1848104,glass:463116,cloth:726802,hem:1923648,pale:0xbfd2c6,glow:4587414,hot:0xd8ffe8,deep:825932,ghost:0xffc86a}];function rC(e,t){let n=nC[t];return{c:n,bone:by(e,{color:n.bone,roughness:.72,pattern:`bone`,accent:n.stain,rim:n.glow,rimStrength:.3,rimPower:3}),glass:by(e,{color:n.glass,roughness:.1,metalness:.35,clearcoat:1,clearcoatRoughness:.08,pattern:`glass`,accent:n.glow,accentGlow:2.2,rim:n.glow,rimStrength:.9,rimPower:2.6,envMapIntensity:1.4}),stone:by(e,{color:5656927,roughness:.9,pattern:`stone`,accent:n.glow,accentGlow:1.1,rim:n.glow,rimStrength:.18,flatShading:!0}),iron:by(e,{color:2827826,roughness:.55,metalness:.85,pattern:`dark`}),void:by(e,{color:328714,roughness:1,rim:n.glow,rimStrength:.12}),cloth:Sy(e,{color:n.cloth,hemColor:n.hem,rim:n.glow,rimStrength:.5,sway:.05,ragged:.42}),pale:Sy(e,{color:n.pale,hemColor:n.hem,rim:n.glow,rimStrength:.35,sway:.06,ragged:.3,roughness:.8}),fire:Ey(e,{kind:`flame`,color:n.hot,color2:n.glow,intensity:3.2,scale:1.4,speed:1.2}),core:Ey(e,{kind:`core`,color:n.glow,color2:n.hot,intensity:5}),ghost:Ey(e,{kind:`ghost`,color:n.ghost,color2:n.glow,intensity:1.8,scale:1.2}),glow:new V(n.glow)}}function iC(e,t){let n=new gl(e,t,10,6,!0);return n.translate(0,t/2,0),n}function aC(e,t,n=Math.PI/4){let r=n2(e,t).toNonIndexed();return r.rotateY(n),r.computeVertexNormals(),r}function oC(e,t,n,r){for(let i of[e.cloth,e.pale])i.userData.extra.uGust.value.set(t,n,r)}var sC=new z,cC=new z,lC=new z;function uC(e,t,n,r,i){let a=n.kill,o=e.fx,s=i.size??1,c=a.kind===`blast`||a.kind===`crush`;db(e,t,n,1.1),e.rig.scatter(t-(i.breakAt??i.pop*.6),{dir:e.localDir(a.dir,sC),force:(i.force??.9)*pb(n),burst:c?.9:.4,stagger:i.stagger??.3,lift:c?.9:.35,spin:5}),e.u.uGlow.value=(1-Y(t,0,i.pop))*(.6+.4*Math.sin(t*43)*Math.sin(t*17))+2*Q(t,i.pop,5),e.u.uFade.value=1-Y(t,i.pop*.5,i.pop+.1);let l=i.core,u=t-i.pop;o.burst(`hSoul`,{count:90+90*s,life:1.8,emit:.7,radius:.22*s,dir:[0,1,0],spread:.25,speed:[.5,2.2],size:[.09,.015],color:r.c.ghost,color2:r.c.glow,intensity:3,turbulence:.35,swirl:2.5}).play(u,l),lC.copy(l).setY(l.y+Math.max(0,u)*1.6),o.glow(`hWisp`,{color:r.c.ghost,intensity:2.2}).show(lC,.5*s*Z(u,0,1.5,.1,1),Z(u,0,1.5,.1,1)),o.burst(`hDust`,{count:26+20*s,life:1.5,emit:.3,radius:.25*s,radiusScale:[1,.3,1],dir:[0,1,0],spread:.9,speed:[.2,.9],size:[.4,.9],color:3814208,color2:525836,shape:`smoke`,opacity:.4}).play(u+.05,cC.copy(e.root.position).setY(.15)),o.burst(`hChips`,{count:50+50*s,life:1,radius:.2*s,dir:[0,1,0],spread:.9,speed:[.5,3],gravity:[0,-7,0],size:[.06,.03],color:r.c.bone,color2:5589568,intensity:.5,shape:`shard`}).play(t-(i.breakAt??i.pop*.6),l),n.stage.light(2,l,a.color,14*s*Q(t,i.pop,5),5+s),fb(e,t,n,{at:i.pop+.15,dur:1.2,dir:-1}),n.cue(.02,`bones`,.5+.3*s),n.cue(i.pop,`wail`,.4+.3*s)}var dC=new z,fC=new z,pC=new z,mC=new z;function hC(e){let t=my(),n=rC(t,e),r=new Sb;r.node(`hover`,null),r.node(`body`,`hover`),r.add(`body`,n.cloth,a2(.07,.22,1,{yTop:1.04,flare:1.7})),r.add(`body`,n.cloth,a2(.11,.27,.55,{yTop:1.05,flare:1.2,arc:4.4,start:Math.PI-2.2})),r.add(`body`,n.void,n2([[.01,.2],[.1,.3],[.08,.8],[.05,1.02]],12)),r.add(`body`,n.pale,o2(.1,.62,.7),[0,1,.13],[-.1,0,0]),r.add(`body`,n.bone,K(.1,.05,.02),[0,.42,.2],[0,0,Math.PI]);for(let e=0;e<3;e++)for(let t of[-1,1])r.add(`body`,n.bone,G([[t*.015,.93-e*.055,.1],[t*.07,.91-e*.055,.085],[t*.1,.85-e*.055,.02]],.009,8,5));r.add(`body`,n.fire,iC(.045,.16),[0,.78,.05]),r.add(`body`,n.bone,f2(K(.26,.05,.02),7,.1,{y:1.02,tilt:.95,arc:3.6,start:Math.PI-1.8+.26})),r.add(`body`,n.bone,J(.085,.02,20,8),[0,1.04,0],[Math.PI/2,0,0]),r.node(`head`,`body`,[0,1.14,.01]),r.add(`head`,n.void,q(1,16,12),void 0,void 0,[.09,.1,.09]),r.add(`head`,n.cloth,a2(.03,.14,.24,{yTop:.12,flare:.7,arc:4.6,start:Math.PI-2.3,segments:22,rows:6}));for(let e of[-1,1])r.add(`head`,n.core,q(.014,8,6),[e*.032,0,.083]);let i=[[.012,0],[.1,.02],[.125,.16],[.07,.42],[.012,.56]];for(let e of[-1,1])r.add(`head`,n.glass,W(i,.1,.03),[0,.07,0],void 0,[e,1,1]),r.add(`head`,n.bone,W([[.012,0],[.026,.004],[.026,.5],[.012,.56]],.106,.003),[0,.07,0],void 0,[e,1,1]);r.add(`head`,n.bone,J(.1,.014,24,6),[0,.08,0],[Math.PI/2,0,0]),r.add(`head`,n.core,q(.018,8,6),[0,.3,0]),r.node(`staff`,`hover`,[-.26,.8,.1],[0,0,.06]),r.add(`staff`,n.iron,p2(.013,.016,1.3,8)),r.add(`staff`,n.bone,G([[0,.65,0],[.01,.78,0],[.09,.86,0],[.16,.8,0],[.15,.7,0],[.09,.67,0],[.065,.73,0]],e=>.018-.01*e,30,6),void 0,[0,-Math.PI/2,0]),r.add(`staff`,n.bone,q(.024,8,6),[0,.64,0]),r.add(`staff`,n.glass,K(.14,.03,.02),[0,-.65,0],[0,0,Math.PI]),r.node(`ember`,`staff`,[0,.74,.09]),r.add(`ember`,n.core,q(.026,10,8)),r.add(`ember`,n.fire,iC(.045,.2),[0,-.02,0]);for(let e=0;e<3;e++)r.node(`shard`+e,`hover`,[0,.8,0]),r.add(`shard`+e,n.glass,K(.24,.05,.022,.25),[0,.06,0],[0,0,Math.PI]),r.add(`shard`+e,n.glass,K(.08,.04,.018),[0,.06,0]);r.debris(`head`,`staff`,`shard0`,`shard1`,`shard2`);let a=r.build(),o=n.glow,s=(e,t,n=.42)=>{for(let r=0;r<3;r++){let i=-t*.6+r*Math.PI*2/3,a=e.n(`shard`+r);a.position.set(Math.sin(i)*n,.75+r*.2+Math.sin(t*1.1+r*2)*.04,Math.cos(i)*n),a.rotation.set(.25*Math.sin(t+r),i,.3)}},c=(e,t)=>{let r=e.home.x*.9;e.n(`hover`).position.y=.06+Math.sin(+t+r)*.035,e.n(`body`).rotation.x=.04+Math.sin(t*.6+r)*.025,e.n(`head`).rotation.set(.12+Math.sin(t*.5+r)*.05,Math.sin(t*.33+r)*.3,0),e.n(`staff`).rotation.z=.06+Math.sin(t*.8+r)*.03,e.n(`staff`).position.y+=Math.sin(+t+r+1)*.02,s(e,t+r),oC(n,0,0,0)},l={raise:.8,cast:1.05,land:1.3,drain:2.5,leave:2.6,dur:3.5};return{rig:a,uniforms:t,attack:{kind:`arcane`,power:.55,impact:()=>l.land},clips:{idle:{duration:9,apply:c},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.4));e.n(`hover`).position.y+=.1*n,e.n(`staff`).position.y+=.12*n,e.n(`head`).rotation.x=-.05*n,s(e,e.u.uTime.value*2.5,.42+.1*n),e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:e=>.6+e.dist*.2,apply(e,t,r){let i=.6+r.dist*.2,a=s4(t,0,i);sb(e,r,a4(Y(t,0,i),2.2)),e.faceDir(lb(r,mC),Z(t,0,i,.15,.2)),ub(e,mC,.2*a),e.localDir(mC,dC),oC(n,-dC.x*.16*a,.03*a,-dC.z*.16*a),r.cue(0,`drift`)}},attack:{duration:l.dur,apply(e,t,r){let i=e.fx,a=r.stage;sb(e,r,a4(Y(t,l.leave,l.dur-.15),2.2)),e.faceDir(r.dir,X(t,0,.35)*(1-X(t,l.dur-.4,l.dur)));let s=X(t,.1,l.raise)*(1-X(t,l.drain-.2,l.leave+.3)),c=r4(Y(t,l.raise,l.cast),2)*(1-X(t,l.drain-.2,l.leave+.3)),u=e.n(`staff`);u.position.y+=.28*s,u.position.z+=.1*c,u.rotation.x=-.35*s+1.1*c,e.n(`hover`).position.y+=.14*s,e.n(`head`).rotation.x=-.25*s+.3*c,e.n(`ember`).scale.setScalar(1+1.3*s+Q(t,l.cast,5)),ub(e,r.dir,-.12*s+.22*c),e.localDir(r.dir,dC),oC(n,dC.x*.12*Q(t,l.cast,2.5),.05*s,dC.z*.12*Q(t,l.cast,2.5)),e.u.uGlow.value=1+1.5*s+2*Q(t,l.cast,4);let d=e.worldOf(`ember`,fC),f=pC.copy(r.target).setY(.75);for(let r=0;r<3;r++){let a=e.n(`shard`+r),s=X(t,.2+r*.1,l.raise);a.position.lerp(dC.set((r-1)*.32,1.25+(r===1?.18:0),.25),s),a.rotation.set(-1.6*s,a.rotation.y*(1-s),.3*(1-s));let c=l.cast+r*.07,u=X(t,l.leave,l.leave+.5);a.visible=t<c||u>0,a.scale.setScalar(t<c?1:u);let d=e.worldOf(`shard`+r,dC),p=Y(t,c,c+.22);i.beam(`bolt`+r,{color:o,color2:n.c.hot,width:.09,intensity:4.5,taper:.5}).show(t+r,d,f,{opacity:t>=c&&t<c+.4?1-Y(t,c+.22,c+.4):0,head:p+.02,tail:Math.max(0,p-.35)})}i.burst(`gather`,{count:120,life:.7,emit:.6,radius:.9,shell:!0,speed:[0,.1],size:[.06,.01],color:n.c.hot,color2:o,intensity:3,shape:`spark`,attract:1}).play(t-.25,d,{attract:d}),i.glow(`emberGlow`,{color:o,intensity:1.8}).show(d,.5+.9*s+1.2*Q(t,l.cast,5),.5*s+.5*Q(t,l.cast,5)),i.burst(`stuck`,{count:150,life:.7,dir:[0,.3,1],spread:.7,speed:[1,5],drag:2.5,size:[.07,.01],color:n.c.hot,color2:o,intensity:4,shape:`spark`}).play(t-l.land,f,{dir:r.dir}),i.burst(`drain`,{count:260,life:.95,emit:1,radius:.35,radiusScale:[1,1.8,1],speed:[.2,1.2],spread:1,size:[.09,.02],color:n.c.ghost,color2:o,intensity:3.2,turbulence:.25,attract:1}).play(t-l.land-.05,f,{attract:d}),i.beam(`tether`,{color:n.c.ghost,color2:0xffffff,width:.06,intensity:2.5,jag:.05}).show(t,f,d,{opacity:Z(t,l.land,l.drain,.1,.3)*(.6+.4*Math.sin(t*30))}),i.ground(`hex`,{kind:`sigil`,color:o,color2:n.c.ghost,detail:3,intensity:2.6}).show(t,r.target,.9,Y(t,l.raise-.3,l.cast+.1),Z(t,l.raise-.3,l.drain,.1,.4)),a.light(0,f,o,26*Q(t,l.land,4)+8*Z(t,l.land,l.drain,.1,.3),6),a.light(1,d,o,8*s+10*Z(t,l.land,l.drain,.2,.3),5),a.shake(.3*Q(t,l.land,6)),r.cue(.15,`chant`),r.cue(l.cast-.02,`bolt`),r.cue(l.land,`drain`),r.cue(l.leave,`drift`)}},hit:{duration:.5,apply(e,t,r){db(e,t,r),e.n(`head`).rotation.x=-.4*Q(t,0,6),oC(n,r.kill.dir.x*.12*d4(t,0,14,5),0,0)}},death:{duration:2.5,apply(e,t,r){let i=r.kill;e.n(`staff`).rotation.z=.06+1.4*r4(Y(t,.05,.7),2),e.n(`head`).rotation.x=.7*X(t,0,.5);let a=r4(Y(t,.4,1.1),2);e.n(`hover`).position.y-=.06*a,e.n(`body`).scale.set(1+.3*a,1-.8*a,1+.3*a),ub(e,i.dir,.3*X(t,0,.6)*(1-a)),oC(n,0,-.15*a,0),uC(e,t,r,n,{pop:.85,core:e.worldPoint(0,.85,0,dC),size:1.2,breakAt:.3,stagger:.4})}}}}}var gC=new z,_C=new z,vC=new z,yC=new z,bC=new z,xC=new z,SC=new z;new yn;var CC=new mr,wC=new z,TC=new z,EC=new z,ew=new z(0,0,1),tw={pos:new z,look:new z,blend:0},nw=54,rw=10,iw=e=>.9+e.dist*.65;function aw(e){let t=my(),n=rC(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.cloth,a2(.17,.44,1.3,{yTop:1.36,flare:1.9,segments:60,rows:16})),r.add(`body`,n.cloth,a2(.2,.5,1,{yTop:1.4,flare:1.3,arc:3.9,start:Math.PI-1.95,segments:48,rows:12})),r.add(`body`,n.void,n2([[.01,.1],[.2,.2],[.16,.9],[.13,1.3]],14)),r.add(`body`,n.bone,f2(K(.3,.07,.03),9,.2,{y:1.36,tilt:1.05,arc:4.2,start:Math.PI-2.1+.23})),r.node(`torso`,`body`,[0,1.06,0]),r.add(`torso`,n.bone,n2([[.19,0],[.15,.1],[.19,.24],[.235,.36],[.14,.45],[.07,.5],[.06,.56]],24,!0),void 0,void 0,[1,1,.78]);for(let e=0;e<4;e++)r.add(`torso`,n.glass,J(.165+e*.016,.012,26,6),[0,.1+e*.065,0],[Math.PI/2,0,0],[1,.8,1]);r.add(`torso`,n.void,q(1,12,10),[0,.27,.13],void 0,[.075,.085,.04]),r.add(`torso`,n.fire,iC(.055,.17),[0,.2,.15]),r.add(`torso`,n.core,q(.026,10,8),[0,.22,.15]);for(let e of[-1,1])r.add(`torso`,n.stone,g2(.12,1),[e*.27,.4,0],[e,e*2,0],[1,.8,1]),r.add(`torso`,n.stone,g2(.06,0),[e*.34,.46,.04]),r.add(`torso`,n.stone,g2(.05,0),[e*.3,.48,-.07]),r.add(`torso`,n.bone,K(.2,.05,.04),[e*.31,.44,0],[0,0,-e*.9]),r.add(`torso`,n.bone,K(.13,.04,.03),[e*.25,.5,-.02],[0,0,-e*.35]);r.node(`head`,`torso`,[0,.57,.01]),r.add(`head`,n.glass,n2([[.075,0],[.098,.05],[.094,.15],[.06,.215],[.01,.235]],20,!0)),r.add(`head`,n.core,W([[-.062,0],[-.008,-.012],[-.008,.004],[-.066,.018]],.02,.002),[0,.105,.085]),r.add(`head`,n.core,W([[.062,0],[.066,.018],[.008,.004],[.008,-.012]],.02,.002),[0,.105,.085]),r.add(`head`,n.bone,W([[-.014,-.06],[.014,-.06],[.01,.13],[-.01,.13]],.014,.004),[0,.09,.094]),r.add(`head`,n.bone,G([[-.05,.02,.07],[-.03,-.05,.1],[0,-.08,.105],[.03,-.05,.1],[.05,.02,.07]],.014,14,6)),r.node(`crown`,null,[0,1.63+.19,.01]),r.add(`crown`,n.bone,J(.092,.016,28,8),void 0,[Math.PI/2,0,0]),r.add(`crown`,n.bone,f2(K(.17,.05,.02),8,.092,{tilt:.16})),r.add(`crown`,n.glass,f2(K(.09,.035,.018),8,.094,{tilt:.2,start:Math.PI/8})),r.add(`crown`,n.core,f2(q(.012,8,6),8,.105,{y:.02})),r.add(`crown`,n.iron,K(.36,.04,.04),[0,.02,0]),r.add(`crown`,n.iron,_2(.17,.034,.034,.008),[0,.24,0]),r.node(`arms`,`body`,[0,1.46,.02]);for(let e of[-1,1])r.add(`arms`,n.bone,G([[e*.25,0,0],[e*.27,-.18,.12],[e*.15,-.2,.28],[e*.035,-.12,.33]],e=>.034-.012*e,18,7)),r.add(`arms`,n.glass,q(1,10,8),[e*.26,-.19,.14],void 0,[.045,.045,.045]),r.add(`arms`,n.bone,q(.03,8,6),[e*.035,-.12,.33]);let i=[0,-.13,.34];r.add(`arms`,n.iron,p2(.016,.016,.3,8),[i[0],i[1]-.02,i[2]]),r.add(`arms`,n.bone,q(.035,10,8),[i[0],i[1]+.14,i[2]]),r.add(`arms`,n.bone,W([[-.17,0],[-.19,.035],[0,.02],[.19,.035],[.17,0],[0,-.03]],.035,.01),[i[0],i[1]-.17,i[2]]),r.add(`arms`,n.glass,c2(K(1.12,.1,.03,.06),[i[0],i[1]-.17,i[2]],[0,0,Math.PI])),r.add(`arms`,n.core,c2(K(.9,.014,.034,.06),[i[0],i[1]-.2,i[2]],[0,0,Math.PI])),r.debris(`head`,`torso`,`arms`);let a=r.build(),o=n.glow,s=new V(n.c.ghost),c=my(),l=Ey(c,{kind:`ghost`,color:n.c.ghost,color2:n.c.glow,intensity:1.15,scale:2.2,speed:1.2,opacity:.8}),u=Ey(c,{kind:`core`,color:0xffffff,color2:n.c.ghost,intensity:5}),d=new _i;a.root.add(d);let f=d2([c2(K(2.3,.45,.6),[0,.75,-.3],[-.75,0,0]),c2(K(1.2,.3,.3),[.8,-.1,0],[0,0,-1.3]),c2(K(1.2,.3,.3),[-.8,-.1,0],[0,0,1.3])]),p=new wo,m=new Float32Array(1815),h=new Float32Array(1815),g=new Float32Array(1210),_=[];for(let e=0;e<=nw;e++)for(let t=0;t<=rw;t++)if(g.set([t/rw,e/nw],(e*11+t)*2),e<nw&&t<rw){let n=e*11+t,r=n+rw+1;_.push(n,r,n+1,r,r+1,n+1)}p.setAttribute(`position`,new oo(m,3)),p.setAttribute(`normal`,new oo(h,3)),p.setAttribute(`uv`,new oo(g,2)),p.setIndex(_);let v=new H(p,l);v.renderOrder=12,v.frustumCulled=!1,d.add(v);let y=[];for(let e=0;e<nw;e++){let e=new H(f,l);e.renderOrder=12,e.frustumCulled=!1,d.add(e),y.push(e)}let b=new H(d2([W([[-.16,.1],[0,.14],[.2,.1],[.5,.02],[.52,-.04],[.2,-.06],[-.14,-.08]],.24,.06).rotateY(-Math.PI/2),...[-1,1].flatMap(e=>[G([[e*.09,.1,-.08],[e*.2,.26,-.3],[e*.16,.34,-.56]],e=>.04*(1-e)+.005,10,5),G([[e*.1,.02,-.1],[e*.26,.06,-.26],[e*.3,.02,-.44]],e=>.03*(1-e)+.004,10,5),c2(K(.14,.04,.03),[e*.07,-.05,.4],[Math.PI,0,0])])]),l),x=new H(d2([W([[-.1,-.02],[.46,-.02],[.44,-.07],[.1,-.11],[-.12,-.08]],.19,.04).rotateY(-Math.PI/2),...[-1,1].map(e=>c2(K(.12,.035,.03),[e*.06,-.03,.38]))]),l);x.position.set(0,-.07,-.08);let S=new H(d2([q(.035,8,6).translate(.115,.07,.16),q(.035,8,6).translate(-.115,.07,.16)]),u);b.add(x,S);for(let e of[b,x,S])e.renderOrder=12,e.frustumCulled=!1;d.add(b);let C={ext:0,rear:0,free:0,tight:0,jaw:0,fade:1,size:1,chain:1,target:new z},w=(e,t,n)=>{let r=t*.35+e*Math.PI*4.3,i=(.6-.14*e)*(1-.32*C.tight);n.set(Math.sin(r)*i,.22+e*1.7+C.rear*1.3*e*e+Math.sin(t*1.3+e*6)*.03,Math.cos(r)*i);let a=n4(Y(e,.72,1));if(bC.set(.22*Math.sin(t*.5),2.15+C.rear*1.5+.06*Math.sin(t*.9),.2+.25*C.rear),n.lerp(bC,a*.8),C.ext>0){let r=e4((e-.2)/.8);gC.set(0,1.5,0),vC.copy(gC).lerp(C.target,.5),vC.y+=1.6+.25*gC.distanceTo(C.target),bC.copy(gC).lerp(vC,r),yC.copy(vC).lerp(C.target,r),bC.lerp(yC,r),bC.x+=Math.sin(t*5+e*9)*.07*(1-r),n.lerp(bC,C.ext*n4(Y(e,.12,.4)))}if(C.free>0){let r=C.free,i=t*1.6+e*Math.PI*5,a=.5+1.1*r*(1-.3*e);bC.set(Math.sin(i)*a,.3+e*2.6+r*r*11*(.25+.75*e),Math.cos(i)*a),n.lerp(bC,n4(e4(r*2.5)))}return n},T=(e,t)=>{if(c.uTime.value=t,c.uFade.value=C.fade*(1-e.u.uDissolve.value),c.uGlow.value=e.u.uGlow.value,d.visible=c.uFade.value>.01,d.visible){for(let e=0;e<=nw;e++){let n=e/nw,r=w(n,t,wC);w(Math.min(1,n+.02),t,_C).sub(w(Math.max(0,n-.02),t,TC)),_C.normalize(),TC.set(0,1,0),Math.abs(_C.y)>.95&&TC.set(1,0,0),TC.cross(_C).normalize(),EC.crossVectors(_C,TC);let i=t4(.016,.075,n4(Y(n,0,.35)))*(1-.25*n)*(1+.1*Math.sin(n*60))*C.size;for(let t=0;t<=rw;t++){let n=t/rw*Math.PI*2,a=Math.cos(n),o=Math.sin(n),s=(e*11+t)*3,c=TC.x*a+EC.x*o,l=TC.y*a+EC.y*o,u=TC.z*a+EC.z*o;m[s]=r.x+c*i,m[s+1]=r.y+l*i,m[s+2]=r.z+u*i,h[s]=c,h[s+1]=l,h[s+2]=u}let a=y[e];a&&(a.visible=e%3==1,a.position.copy(r),a.quaternion.setFromUnitVectors(ew,_C),a.scale.setScalar(i*.9))}if(p.attributes.position.needsUpdate=!0,p.attributes.normal.needsUpdate=!0,w(1,t,b.position),w(.96,t,_C),_C.subVectors(b.position,_C),C.ext<.3&&C.free<.1&&_C.set(_C.x*.3,_C.y*.1-.25,_C.z*.3+.9),b.quaternion.setFromUnitVectors(ew,_C.normalize()),b.scale.setScalar(.62*C.size),x.rotation.x=.1+.75*C.jaw,C.chain>.01){e.root.updateMatrixWorld(!0),CC.copy(d.matrixWorld);let n=vC.copy(y[48].position).applyMatrix4(CC);e.fx.beam(`chain`,{color:s,color2:0xffffff,width:.03,intensity:2.6,jag:.012}).show(t,e.worldOf(`crown`,gC),n,{opacity:C.chain*(.7+.3*Math.sin(t*9))})}}},E=(e,t)=>(e.root.updateMatrixWorld(!0),t.copy(b.position).applyMatrix4(d.matrixWorld)),D=(e,t)=>{C.ext=0,C.rear=0,C.free=0,C.tight=0,C.jaw=.08+.08*Math.sin(t*.7),C.fade=1,C.size=1,C.chain=1;let r=e.n(`body`);r.position.y=Math.sin(t*.7)*.012,e.n(`torso`).rotation.x=Math.sin(t*.7+.5)*.02,e.n(`head`).rotation.set(.08+Math.sin(t*.33)*.04,Math.sin(t*.21)*.2,0),e.n(`crown`).position.y+=Math.sin(t*.7)*.004,oC(n,0,0,0)},O=(e,t)=>{e.n(`arms`).rotation.x=-1.28*t,e.n(`arms`).position.y+=.05*t},ee=(e,t,r,i,a,o)=>{let s=a4(e4(t/r),1.5);cb(e,a,o,s),SC.set(o.x-a.x,0,o.z-a.z);let c=SC.length();c>1e-4&&e.faceDir(SC,X(t,0,.35)*(1-X(t,r-.35,r)));let l=Math.max(2,Math.round(c*2)),u=s*l*Math.PI,d=Z(t,0,r,.15,.15),f=e.n(`body`);f.position.y+=Math.abs(Math.sin(u))*.04*d,f.rotation.z+=Math.sin(u)*.05*d,e.n(`arms`).rotation.x-=.12*d,e.localDir(SC.normalize(),gC),oC(n,-gC.x*.1*d,0,-gC.z*.1*d),i.stage.shake(.07*Math.abs(Math.cos(u))**10*d);for(let e=0;e<l;e++)i.cue(r*(e+.5)/l,`tread`,.6)},k={point:.8,rear:2,dive:2.25,hit:2.7,hold:3.8,back:4.6,walk:4.9},A={kneel:1.4,snap:1.5,crumble:3,gone:6.2,dur:8.8},te=new z(.95,.105,.75);return{rig:a,uniforms:t,tick:T,attack:{kind:`arcane`,power:1,impact:()=>k.hit},clips:{idle:{duration:12,apply:D},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.5));C.rear=.35*n,C.jaw=.3*n,O(e,.12*n),e.n(`head`).rotation.x=-.05*n,e.u.uGlow.value=1+.8*n,e.ringBoost=n}},move:{duration:iw,apply(e,t,n){ee(e,t,iw(n),n,n.from,n.to)}},threat:{duration:1.5,apply(e,t,n){let r=Z(t,0,1.5,.15,.6);C.tight=r,C.jaw=.9*r*(.7+.3*Math.sin(t*30)),C.rear=.2*r,O(e,.3*r),e.n(`head`).rotation.x=-.12*r,e.n(`body`).rotation.x=-.05*r,e.u.uGlow.value=1+r*(.8+.5*Math.sin(t*36)),e.u.uWash.value.set(.6,.04,.05,.22*r),n.stage.shake(.15*Q(t,.15,5)),n.cue(.05,`hiss`)}},attack:{duration:e=>k.walk+iw(e),apply(e,t,n){let r=e.fx,i=n.stage;t<k.walk?(e.place(n.from),e.faceDir(n.dir,X(t,0,.5))):(ee(e,t-k.walk,iw(n),n,n.from,n.to),t-k.walk<.35&&e.faceDir(n.dir,1));let a=X(t,.1,k.point)*(1-X(t,k.back-.3,k.walk));O(e,a),e.n(`head`).rotation.x=-.1*a,e.n(`body`).rotation.x=-.04*a,C.rear=X(t,.5,k.rear-.3)*(1-X(t,k.dive,k.dive+.25))+.2*Z(t,k.back,k.walk+.4,.2,.4),C.ext=r4(Y(t,k.dive,k.hit),1.8)*(1-X(t,k.hold,k.back)),C.jaw=Math.max(Z(t,k.rear-.45,k.rear+.1,.12,.2),Z(t,k.dive+.1,k.hold,.2,.4)*(.75+.25*Math.sin(t*22))),C.size=1+.35*Z(t,.6,k.back,.8,.6),e.root.updateMatrixWorld(!0),C.target.copy(n.target).setY(.75+.25*Math.sin(t*6)*Z(t,k.hit,k.hold,.1,.3)),d.worldToLocal(C.target),e.u.uGlow.value=1+1.2*a+1.5*Q(t,k.hit,3),i.dim(.5*Z(t,.4,k.back+.4,.9,.8));let c=_C.copy(n.target).setY(.7),l=Z(t,k.rear-.42,k.rear+.12,.08,.2),u=E(e,vC);r.burst(`roar`,{count:180,life:.7,emit:.4,radius:.12,dir:[0,-.2,1],spread:.3,speed:[2,7],drag:2,size:[.12,.02],color:s,color2:o,intensity:3,turbulence:.3}).play(t-(k.rear-.42),u,{dir:n.dir});let f=Z(t,k.hit,k.hold+.3,.08,.6);r.burst(`flood`,{count:520,life:1.3,emit:1.2,radius:.5,radiusScale:[1,2.2,1],spread:1,speed:[.3,1.6],size:[.13,.03],color:s,color2:o,intensity:2.8,swirl:5,turbulence:.35}).play(t-k.hit,c),r.burst(`spray`,{count:260,life:1,dir:[0,1,0],spread:.75,speed:[1.5,7],gravity:[0,-7,0],drag:1.2,size:[.09,.012],color:0xffffff,color2:s,intensity:4,shape:`spark`}).play(t-k.hit,c),r.pillar(`column`,{color:s,color2:o,intensity:1.1}).show(t,n.target,.55*f,4.5,f*.5),r.glow(`floodGlow`,{color:s,intensity:1}).show(c,2.2*f+1.5*Q(t,k.hit,5),.5*f+.5*Q(t,k.hit,5)),r.ground(`floodRing`,{kind:`ring`,color:s,color2:0xffffff,intensity:3.5}).show(t,n.target,3.2,Y(t,k.hit,k.hit+.6),1-Y(t,k.hit,k.hit+.6)),r.ground(`floodPool`,{kind:`pool`,color:s,intensity:2}).show(t,n.target,1.15,c4(t,[[k.hit,0],[k.hit+.25,1],[k.hold+.4,1],[k.back+.6,0]]),+(t>k.hit)),i.light(0,c,s,22*f+30*Q(t,k.hit,5),8),i.light(1,u,s,8*C.size,6),i.shake(.55*l+.8*Q(t,k.hit,3)+.15*f),i.post.zoomBlur=.35*l+.4*Q(t,k.hit,5),i.post.chroma+=.006*l+.008*Q(t,k.hit,3),i.post.flash+=.15*Q(t,k.hit,10),i.post.flashColor.copy(s),n.cue(.2,`command`),n.cue(k.rear-.45,`roar`),n.cue(k.dive,`dive`),n.cue(k.hit-.03,`flood`)},camera(e,t,n){let r=n.dir;xC.set(r.z,0,-r.x);let i=Math.max(1,n.dist);if(t<k.dive-.05){let e=Y(t,0,k.dive);tw.pos.copy(n.from).addScaledVector(r,1.5+.4*e).addScaledVector(xC,3-.4*e).setY(.6+.2*e),tw.look.copy(n.from).setY(1.55+1.3*n4(Y(t,.5,k.rear))),tw.fov=44}else{let e=Y(t,k.dive-.05,k.back+.5);tw.pos.copy(n.from).lerp(n.target,.55).addScaledVector(xC,-(4.4+i*.7+.5*e)).addScaledVector(r,-.5).setY(1.3+i*.2),tw.look.copy(n.from).lerp(n.target,.6).setY(1.2),tw.fov=44}return tw.blend=Z(t,.05,k.back+.7,.45,.9),tw.dof=.45,tw},rate:e=>c4(e,[[k.hit-.25,1],[k.hit-.06,.35],[k.hit+.2,.35],[k.hit+.7,1]])},hit:{duration:.55,apply(e,t,n){db(e,t,n,.5),C.tight=Q(t,0,4),C.jaw=.8*Q(t,0,4),e.n(`head`).rotation.x=-.3*Q(t,0,6)}},death:{duration:A.dur,apply(e,t,r){let i=r.kill,a=e.fx,c=r.stage;db(e,t,r,.7);let l=X(t,.15,A.kneel),u=e.n(`body`);u.position.y-=.3*l,u.rotation.x+=.2*l,e.n(`arms`).rotation.x=.18*l,e.n(`head`).rotation.x=.5*l+.08*d4(t,.2,14,3),e.n(`torso`).rotation.x=.14*l,oC(n,0,-.06*l-.25*X(t,A.crumble,A.crumble+1.5),0);let d=A.snap;C.chain=t<d?1+2*Y(t,d-.5,d)*(.5+.5*Math.sin(t*60)):0;let f=e.worldOf(`crown`,gC);a.burst(`links`,{count:160,life:1.1,spread:1,speed:[1,6],drag:2,gravity:[0,-5,0],size:[.08,.012],color:0xffffff,color2:s,intensity:4.5,shape:`spark`}).play(t-d,_C.copy(f).setY(f.y+.5)),C.rear=X(t,.3,d)*(1-Y(t,d,d+.6)),C.tight=.5*Z(t,.2,d,.3,.1),C.free=r4(Y(t,d,A.gone),1.7),C.size=1+1*X(t,d,d+1.6),C.jaw=Math.max(.2,Z(t,d+.9,d+1.9,.15,.4)*(.8+.2*Math.sin(t*24))),C.fade=1-X(t,A.gone-1.6,A.gone);let p=Z(t,d+.9,d+1.9,.12,.5),m=E(e,vC),h=yC.copy(e.root.position).setY(0);a.pillar(`ascent`,{color:s,color2:o,intensity:.9}).show(t,h,.7*Z(t,d,A.gone,.6,1.5),16,Z(t,d,A.gone,.5,1.6)*.28),a.burst(`scales`,{count:420,life:2.2,emit:A.gone-d,radius:1.2,radiusScale:[1,3.5,1],dir:[0,1,0],spread:.3,speed:[.5,3],size:[.1,.02],color:s,color2:o,intensity:2.6,swirl:2,turbulence:.5}).play(t-d,h),a.burst(`breath`,{count:200,life:.8,emit:.7,radius:.15,dir:[0,1,0],spread:.35,speed:[2,7],drag:1.5,size:[.14,.03],color:0xffffff,color2:s,intensity:3,turbulence:.3}).play(t-d-.9,m),a.ground(`freeRing`,{kind:`ring`,color:s,color2:0xffffff,intensity:3.5}).show(t,h,5,Y(t,d,d+.8),1-Y(t,d,d+.8));let g=A.crumble;e.rig.scatter(t-g,{dir:e.localDir(i.dir,SC),force:.75*(.7+.3*pb(r)),burst:.35,lift:.3,spin:3.5,stagger:.7});let _=r4(Y(t,g,g+1.3),2);u.scale.set(1+.25*_,1-.78*_,1+.25*_),e.u.uGlow.value=(1-Y(t,d,g+.8))*(.7+.3*Math.sin(t*31)),e.u.uFade.value=1-Y(t,g,g+1),a.burst(`ash`,{count:70,life:2.2,emit:1.3,radius:.45,radiusScale:[1,.4,1],dir:[0,1,0],spread:.8,speed:[.2,1],size:[.6,1.3],color:2761778,color2:394506,shape:`smoke`,opacity:.45}).play(t-g,_C.copy(h).setY(.4));let v=e.n(`crown`);v.position.y-=.42*l,v.position.z+=.3*l,v.rotation.x=.62*l;let y=t-(g+.15);if(y>0){let e=Math.min(1,y/.5),t=i4(Y(y,.5,4),2.6),n=t*3.6,r=y>.5?Math.abs(Math.sin((y-.5)*9))*.22*Math.exp(-(y-.5)*3.2):0;v.position.set(te.x*(.3*e+.7*t)+Math.sin(n)*.12*(1-t),t4(1.4,te.y,e*e)+r,t4(.31,te.z,.3*e+.7*t)+(1-Math.cos(n))*.1*(1-t));let i=n4(Y(y,3.3,4.5)),a=Math.sin(y*13)*.22*Z(y,3,4.7,.4,.6);v.rotation.set(t4(.62,1.5,n4(Y(y,.15,.6)))*(1-i)+a,n*4.2,a*.6)}c.dim(.35*X(t,.2,d)+.25*Z(t,d,A.dur,.3,2.5)),c.post.saturation*=1-.35*X(t,g,g+2)*(1-X(t,A.dur-1.2,A.dur)),c.light(0,m,s,24*C.size*C.fade,10),c.light(1,f,o,3*(1-Y(t,g+3,g+5)),3),c.shake(.9*Q(t,d,4)+.6*p),c.post.flash+=.35*Q(t,d,8),c.post.flashColor.copy(s),c.post.zoomBlur=.4*Q(t,d,5)+.3*p,c.post.chroma+=.01*Q(t,d,3)+.005*p,fb(e,t,r,{at:A.dur-2,dur:1.9,dir:0}),r.cue(.2,`kneel`),r.cue(d-.03,`chain_snap`),r.cue(d+.85,`roar`,1.3),r.cue(d+2.2,`ascend`),r.cue(g+.65,`crown_fall`)},camera(e,t){let n=gC.copy(e.home),r=e.facing,i=Math.sin(r),a=Math.cos(r);if(t<A.snap){let e=Y(t,0,A.snap),i=r+.55-.2*e;tw.pos.set(n.x+Math.sin(i)*(3.6-.5*e),.75,n.z+Math.cos(i)*(3.6-.5*e)),tw.look.copy(n).setY(1.35-.2*e),tw.fov=38}else if(t<A.crumble+1.2){let e=n4(Y(t,A.snap,A.crumble+1.2)),i=r+.35+.45*e;tw.pos.set(n.x+Math.sin(i)*(4.2+3.2*e),.8+.5*e,n.z+Math.cos(i)*(4.2+3.2*e)),tw.look.copy(n).setY(1.6+3.6*e),tw.fov=46}else{let r=n4(Y(t,A.crumble+1.2,A.dur-1)),o=e.worldOf(`crown`,vC);_C.copy(o).sub(n).setY(0),_C.lengthSq()<.01&&_C.set(i,0,a),_C.normalize(),tw.pos.copy(o).addScaledVector(_C,1.75).add(yC.set(-_C.z*.7,0,_C.x*.7)).setY(.3+.12*r),tw.look.copy(o).setY(.14),tw.fov=34-4*r}return tw.blend=Z(t,.05,A.dur,.5,1.1),tw.dof=.6,tw},rate:e=>c4(e,[[A.snap-.3,1],[A.snap-.08,.35],[A.snap+.25,.35],[A.snap+.8,1]])}}}}var ow=new z,sw=new z,cw=new z,lw=new z,uw=new z,dw=new wr,fw=[`legFL`,`legFR`,`legBL`,`legBR`];function pw(e){let t=my(),n=rC(t,e),r=new Sb;r.node(`body`,null,[0,.62,0]),r.add(`body`,n.bone,G([[0,.04,-.32],[0,.09,-.1],[0,.1,.1],[0,.17,.25]],.034,16,7));for(let e=0;e<7;e++)r.add(`body`,n.bone,q(.045,8,6),[0,.075+e*.012,-.28+e*.08],void 0,[1,.9,.6]);for(let e=0;e<5;e++){let t=-.14+e*.085,i=.13+.03*Math.sin(e/4*Math.PI);for(let e of[-1,1])r.add(`body`,n.bone,G([[0,.085,t],[e*i,.03,t+.01],[e*i*.9,-.13,t+.02],[e*.035,-.2,t+.03]],e=>.013-.005*e,12,5))}r.add(`body`,n.bone,q(1,12,10),[0,.03,-.3],void 0,[.11,.08,.09]),r.add(`body`,n.bone,q(1,12,10),[0,.06,.22],void 0,[.1,.09,.08]),r.add(`body`,n.fire,iC(.07,.2),[0,-.12,.03]),r.add(`body`,n.core,q(.03,10,8),[0,-.1,.03]),r.add(`body`,n.fire,iC(.05,.3),[0,.05,-.36],[-1.9,0,0]),r.node(`neck`,`body`,[0,.17,.25],[.15,0,0]),r.add(`neck`,n.bone,G([[0,0,0],[0,.2,.09],[0,.38,.12]],e=>.034-.008*e,12,7));for(let e=0;e<5;e++)r.add(`neck`,n.bone,q(.04,8,6),[0,.04+e*.075,.02+e*.024],void 0,[1,.6,1]);r.node(`head`,`neck`,[0,.4,.13],[.35,0,0]),r.add(`head`,n.bone,W([[-.07,.055],[.02,.085],[.14,.04],[.27,-.01],[.285,-.055],[.2,-.075],[.06,-.06],[-.06,-.04]],.05,.02),void 0,[0,-Math.PI/2,0]),r.add(`head`,n.bone,q(1,18,14),[0,.02,0],void 0,[.062,.062,.085]),r.add(`head`,n.bone,p2(.026,.05,.22,8),[0,-.012,.17],[Math.PI/2+.22,0,0],[1,1,.8]);for(let e of[-1,1])r.add(`head`,n.void,q(1,10,8),[e*.047,.03,.05],void 0,[.02,.026,.03]),r.add(`head`,n.bone,G([[e*.03,.06,0],[e*.065,.05,.06],[e*.045,0,.1]],.011,8,5)),r.add(`head`,n.bone,K(.05,.016,.012),[e*.022,-.055,.23],[Math.PI,0,0]);r.add(`head`,n.bone,W([[0,-.065],[.2,-.085],[.25,-.1],[.05,-.105]],.06,.012),void 0,[0,-Math.PI/2,0]);for(let e of[-1,1])r.add(`head`,n.core,q(.014,8,6),[e*.05,.03,.058]),r.add(`head`,n.glass,G([[e*.035,.07,-.03],[e*.13,.24,-.09],[e*.21,.42,-.04],[e*.17,.58,.05]],e=>.022*(1-e*.8)+.003,18,6)),r.add(`head`,n.glass,G([[e*.1,.19,-.07],[e*.19,.2,.02],[e*.24,.29,.09]],e=>.014*(1-e)+.002,10,5)),r.add(`head`,n.glass,G([[e*.18,.34,-.07],[e*.29,.4,-.04],[e*.33,.52,.02]],e=>.013*(1-e)+.002,10,5)),r.add(`head`,n.glass,G([[e*.2,.44,-.03],[e*.12,.52,-.1],[e*.1,.63,-.12]],e=>.011*(1-e)+.002,10,5));for(let[e,t,i]of[[`legFL`,1,.2],[`legFR`,-1,.2],[`legBL`,1,-.26],[`legBR`,-1,-.26]]){r.node(e,`body`,[t*.085,-.02,i]);let a=i<0?1:-1;r.add(e,n.bone,G([[0,0,0],[0,-.2,.05*a],[0,-.38,-.05*a],[0,-.52,0]],e=>.022-.01*e,16,6)),r.add(e,n.bone,q(.03,8,6),[0,-.2,.05*a]),r.add(e,n.glass,m2(.03,.08,8),[0,-.56,.005],[Math.PI,0,0])}r.node(`rider`,`body`,[0,.1,-.06]),r.add(`rider`,n.cloth,a2(.06,.25,.5,{yTop:.4,flare:1.3})),r.add(`rider`,n.cloth,a2(.09,.3,.62,{yTop:.36,flare:1.1,arc:2.6,start:Math.PI-1.3})),r.add(`rider`,n.void,q(1,14,12),[0,.5,.02],void 0,[.09,.1,.09]),r.add(`rider`,n.cloth,a2(.02,.13,.24,{yTop:.64,flare:.7,arc:4.7,start:Math.PI-2.35,segments:22,rows:6}));for(let e of[-1,1])r.add(`rider`,n.core,q(.013,8,6),[e*.03,.5,.105]),r.add(`rider`,n.bone,K(.17,.045,.03),[e*.1,.38,-.02],[.15,0,-e*.8]);r.node(`glaive`,`rider`,[-.17,.3,.06],[.12,0,.12]),r.add(`glaive`,n.iron,p2(.012,.014,1.15,8),[0,.1,0]),r.add(`glaive`,n.bone,J(.022,.008,10,5),[0,.6,0],[Math.PI/2,0,0]),r.add(`glaive`,n.glass,W([[0,0],[.05,.02],[.13,.2],[.1,.42],[0,.56],[.045,.4],[.05,.22]],.016,.006),[0,.6,0],[0,-Math.PI/2,0]),r.add(`glaive`,n.glass,K(.12,.03,.014),[0,-.48,0],[0,0,Math.PI]),r.debris(`neck`,`legFL`,`legFR`,`legBL`,`legBR`,`rider`);let i=r.build(),a=n.glow,o=(e,t)=>{let r=e.home.x*.7,i=e.n(`body`);i.position.y+=Math.sin(t*1.1+r)*.012;let a=Math.max(0,Math.sin(t*.55+r))**14;e.n(`legFL`).rotation.x=-.55*a*(.6+.4*Math.sin(t*9)),e.n(`legFL`).position.y+=.06*a;let o=Math.max(0,Math.sin(t*.37+r+2))**10;e.n(`neck`).rotation.x=.15+Math.sin(t*.8+r)*.05-.4*o,e.n(`head`).rotation.set(.35+.3*o+Math.sin(t*1.3)*.03,Math.sin(t*.45+r)*.25,0),e.n(`rider`).rotation.x=Math.sin(t*1.1+r+.5)*.04,e.n(`glaive`).rotation.z=.12+Math.sin(t*.7+r)*.04,oC(n,0,0,0)},s=(e,t)=>{e.n(`body`).rotation.x-=.6*t,e.n(`body`).position.y+=.16*t,e.n(`legFL`).rotation.x-=1.1*t,e.n(`legFR`).rotation.x-=.8*t,e.n(`legBL`).rotation.x+=.55*t,e.n(`legBR`).rotation.x+=.55*t,e.n(`neck`).rotation.x+=.35*t},c=(e,t)=>{e.n(`legFL`).rotation.x-=.9*t,e.n(`legFR`).rotation.x-=.7*t,e.n(`legBL`).rotation.x+=.9*t,e.n(`legBR`).rotation.x+=.7*t},l=(e,t,n,r,i)=>{e.fx.ground(t,{kind:`pool`,color:a,intensity:2.2}).show(i,n,.95,r,+(r>.01))},u=(e,t,r,i)=>{e.fx.burst(t+`S`,{count:46,life:1.1,emit:.2,radius:.4,radiusScale:[1,.1,1],dir:[0,1,0],spread:.7,speed:[.5,2.2],drag:1.5,size:[.4,1],color:1708582,color2:262920,shape:`smoke`,opacity:.6}).play(i,r),e.fx.burst(t+`F`,{count:130,life:.8,radius:.4,radiusScale:[1,.1,1],dir:[0,1,0],spread:.5,speed:[1,5],gravity:[0,-6,0],size:[.07,.01],color:n.c.hot,color2:a,intensity:3.5,shape:`spark`}).play(i,r)},d=(e,t,n,r,i)=>{e.place(r),e.faceDir(i,X(t,0,.25)),s(e,Z(t,0,.5,.3,.12));let a=r4(Y(t,.42,.7),2);e.root.position.y=-2*a,e.ground=1-Y(t,.4,.55),l(e,`poolA`,r,c4(t,[[0,0],[.38,1],[.75,1],[1.05,0]]),t),u(e,`in`,r,t-.5),n.cue(.1,`whinny`),n.cue(.42,`sink`)},f=1.6,p={up:1.14,strike:1.64,walk:2.6,dur:3.4};return{rig:i,uniforms:t,attack:{kind:`slash`,power:.55,impact:()=>p.strike},clips:{idle:{duration:9,apply:o},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.45));s(e,.4*n),e.n(`glaive`).rotation.x=.12-.5*n,e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:f,apply(e,t,r){if(cw.copy(r.to).sub(r.from),t<.78)d(e,t,r,r.from,cw);else{let i=t-.78;e.place(r.to),e.faceDir(cw,1-X(t,1.3,f));let a=i4(Y(i,.08,.4),2),o=r4(Y(i,.4,.62),2);e.root.position.y=-2*(1-a)+.45*a*(1-o),e.ground=Y(i,.3,.5),c(e,Z(i,.1,.62,.15,.12)),e.n(`body`).rotation.x-=.35*(1-Y(i,.1,.5))-.15*d4(i,.62,13,6),e.n(`body`).position.y-=.06*Q(i,.62,9),oC(n,0,.1*o,-.1*a*(1-o)),u(e,`out`,r.to,i-.08),r.cue(.8,`emerge`)}l(e,`poolB`,r.to,c4(t,[[.5,0],[.8,1],[1.2,1],[1.5,0]]),t)}},attack:{duration:p.dur,apply(e,t,r){let i=e.fx,o=r.stage;lw.copy(r.target).addScaledVector(r.dir,-1.75),uw.copy(r.target).addScaledVector(r.dir,-.62);let s=e.n(`glaive`);if(t<.78)d(e,t,r,r.from,r.dir);else if(t<p.walk){let i=t-.78,a=i4(Y(i,.06,.34),2),o=Y(t,p.up,p.strike+.06);e.root.position.lerpVectors(lw,uw,a4(o,1.6)),e.root.position.y=-2*(1-a)+.25*a*(1-o)+1.05*Math.sin(o*Math.PI),e.faceDir(r.dir,1),e.ground=Y(i,.2,.4),c(e,Z(t,p.up-.1,p.strike+.05,.15,.1)),e.n(`body`).rotation.x+=-.4*(1-o)+.35*o*(1-X(t,p.strike,p.strike+.3))-.12*d4(t,p.strike+.06,13,6);let l=X(t,.85,p.strike-.14),d=r4(Y(t,p.strike-.14,p.strike+.02),2),f=X(t,p.strike+.3,p.strike+.8);dw.set((.12-1.5*l+3*d)*(1-f)+.12*f,0,.12),s.rotation.copy(dw),e.n(`rider`).rotation.x=(-.3*l+.5*d)*(1-f),oC(n,0,.08*o,-.14*Z(t,p.up,p.strike+.2,.1,.2)),u(e,`out`,lw,i-.06)}else{let n=X(t,p.walk,p.dur-.1);e.root.position.lerpVectors(uw,r.to,n),e.faceDir(r.dir,1-X(t,p.dur-.35,p.dur));let i=n*Math.PI*4;fw.forEach((n,r)=>e.n(n).rotation.x=Math.sin(i+r%3*1.6)*.35*Z(t,p.walk,p.dur-.1,.1,.1)),e.n(`body`).position.y+=Math.abs(Math.sin(i))*.025}l(e,`poolB`,lw,c4(t,[[.5,0],[.8,1],[1.2,1],[1.5,0]]),t),e.u.uGlow.value=1+1.4*Z(t,.8,2.2,.2,.5)+2*Q(t,p.strike,5);let f=ow.copy(r.target).setY(.75);dw.set(0,Math.atan2(r.dir.x,r.dir.z),Math.PI/2+.3),i.arc(`reap`,{color:a,color2:0xffffff,intensity:4.5,inner:.3,sweep:3}).show(Y(t,p.strike-.14,p.strike+.1)*1.5,sw.copy(f).addScaledVector(r.dir,-.25),.95,dw,1-Y(t,p.strike+.1,p.strike+.4),.6),i.burst(`reapSparks`,{count:240,life:.9,dir:[0,.2,1],spread:.65,speed:[1.5,8],drag:2.2,gravity:[0,-5,0],size:[.08,.01],color:n.c.hot,color2:a,intensity:4.5,shape:`spark`}).play(t-p.strike,f,{dir:r.dir}),i.glow(`reapGlow`,{color:n.c.hot,intensity:2}).show(f,2.2*Q(t,p.strike,6),Q(t,p.strike,6)),o.light(0,f,a,36*Q(t,p.strike,6),7),o.shake(.5*Q(t,p.strike,5)+.2*Q(t,p.strike+.07,8)),o.post.chroma+=.006*Q(t,p.strike,5),r.cue(.8,`emerge`),r.cue(p.strike-.1,`slash`,1.3)},rate:e=>c4(e,[[p.strike-.3,1],[p.strike-.1,.35],[p.strike+.08,.35],[p.strike+.3,1]])},hit:{duration:.5,apply(e,t,n){db(e,t,n),s(e,.5*Q(t,0,5))}},death:{duration:2.6,apply(e,t,r){let i=r.kill,a=X(t,.05,.6);e.n(`legFL`).rotation.x=1.3*a,e.n(`legFR`).rotation.x=1.1*a;let o=e.n(`body`);o.rotation.x+=.45*a,o.position.y-=.3*X(t,.15,.75),e.n(`neck`).rotation.x+=.8*a,ub(e,i.dir,.25*a),e.n(`glaive`).rotation.z=.12+1.3*X(t,.1,.7),e.n(`rider`).position.y+=.5*r4(Y(t,.5,1.6),2),oC(n,0,-.2*Y(t,.5,1.4),0),uC(e,t,r,n,{pop:.8,core:e.worldOf(`rider`,ow,sw.set(0,.4,0)),size:1.2,breakAt:.55,stagger:.3})}}}}}var mw=new z,hw=new z,gw=new z,_w=new z,vw=new wr;function yw(e){let t=my(),n=rC(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.cloth,a2(.075,.25,.66,{yTop:.68,flare:1.4})),r.add(`body`,n.cloth,a2(.1,.2,.3,{yTop:.7,flare:1.2,arc:4.6,start:-2.3+Math.PI})),r.add(`body`,n.void,n2([[.02,.12],[.12,.2],[.09,.5],[.06,.66]],12)),r.add(`body`,n.bone,J(.085,.02,20,8),[0,.67,0],[Math.PI/2,0,0]);for(let e of[-1,1])r.add(`body`,n.bone,K(.2,.05,.03),[e*.1,.64,-.02],[.2,0,-e*.75]),r.add(`body`,n.bone,G([[e*.02,.6,.085],[e*.07,.57,.07],[e*.09,.5,.02]],.01,8,5)),r.add(`body`,n.bone,G([[e*.02,.54,.09],[e*.075,.51,.075],[e*.095,.44,.02]],.009,8,5));r.add(`body`,n.fire,iC(.04,.13),[0,.47,.04]),r.node(`hood`,`body`,[0,.78,.01]),r.add(`hood`,n.void,q(1,18,14),void 0,void 0,[.105,.115,.105]),r.add(`hood`,n.cloth,a2(.02,.15,.27,{yTop:.16,flare:.7,arc:4.7,start:Math.PI-2.35,segments:24,rows:6})),r.add(`hood`,n.bone,K(.12,.035,.02),[0,.12,-.05],[-.9,0,0]);for(let e of[-1,1])r.add(`hood`,n.core,q(.015,8,6),[e*.036,.005,.098]);r.node(`arm`,`body`,[-.14,.6,.04],[-.5,0,0]),r.add(`arm`,n.bone,G([[0,0,0],[-.02,-.12,.04],[0,-.22,.12]],e=>.018-.006*e,10,6)),r.add(`arm`,n.bone,q(.024,8,6)),r.node(`shard`,`arm`,[0,-.22,.12],[1.9,0,0]),r.add(`shard`,n.glass,K(.46,.075,.022,.3)),r.add(`shard`,n.glass,K(.16,.05,.02),[.02,.06,0],[0,0,-.9]),r.add(`shard`,n.iron,J(.022,.008,12,6),[0,.01,0],[Math.PI/2,0,0]),r.node(`wisp`,`body`,[.17,.5,.1]),r.add(`wisp`,n.iron,J(.036,.005,14,5),[0,0,0],[Math.PI/2,0,0]),r.add(`wisp`,n.iron,J(.036,.005,14,5)),r.add(`wisp`,n.iron,J(.036,.005,14,5),void 0,[0,Math.PI/2,0]),r.add(`wisp`,n.iron,G([[0,.036,0],[-.03,.1,-.03],[-.07,.12,-.06]],.004,6,4)),r.add(`wisp`,n.core,q(.017,8,6)),r.add(`wisp`,n.fire,iC(.026,.09),[0,-.01,0]),r.debris(`hood`,`arm`,`wisp`);let i=r.build(),a=n.glow,o=(e,t)=>{let r=e.home.x*1.9+e.home.z*1.1,i=e.n(`body`);i.rotation.z=Math.sin(t*.9+r)*.05,i.rotation.x=Math.sin(t*.7+r*2)*.04+.07;let a=e.n(`hood`),o=Math.max(0,Math.sin(t*.31+r))**10;a.rotation.x=.28-.5*o+Math.sin(t*1.3+r)*.03,a.rotation.y=Math.sin(t*.5+r)*.35,e.n(`arm`).rotation.x=-.5+Math.sin(t*1.1+r)*.06+.25*Math.max(0,Math.sin(t*.43+r*3))**20;let s=e.n(`wisp`);s.rotation.z=Math.sin(t*1.7+r)*.3,s.position.y+=Math.sin(t*1.7+r)*.012,oC(n,0,0,0)},s=(e,t,n)=>{vw.set(-.5-2.3*t+3.3*n,0,-.5*n),e.n(`arm`).rotation.copy(vw)};return{rig:i,uniforms:t,attack:{kind:`slash`,power:.3,impact:()=>.66},clips:{idle:{duration:8,apply:o},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.35));e.n(`hood`).rotation.x=-.1*n,e.n(`body`).rotation.x=-.03*n,s(e,.45*n,0),e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:e=>.6+e.dist*.32,apply(e,t,r){let i=.6+r.dist*.32,a=a4(Y(t,0,i),1.6);sb(e,r,a),e.faceDir(lb(r,gw),Z(t,0,i,.15,.2));let o=Math.max(2,Math.round(r.dist*2.5)),s=a*o,c=Z(t,0,i,.1,.12),l=e.n(`body`);l.position.y+=Math.abs(Math.sin(s*Math.PI))*.05*c,l.rotation.z+=Math.sin(s*Math.PI)*.16*c,l.rotation.x+=.16*c,e.n(`hood`).rotation.z=-Math.sin(s*Math.PI)*.2*c,e.localDir(gw,mw),oC(n,-mw.x*.09*c,0,-mw.z*.09*c);for(let e=0;e<o;e++)r.cue(i*(e+.5)/o,`shamble`,.5)}},attack:{duration:2.1,apply(e,t,r){let i=e.fx;_w.copy(r.target).addScaledVector(r.dir,-.6);let o=i4(Y(t,.4,.64),2.4),c=a4(Y(t,1.4,1.95),2);cb(e,r.from,_w,o),c>0&&cb(e,_w,r.to,c),e.faceDir(r.dir,X(t,0,.3)*(1-X(t,1.8,2.1)));let l=X(t,0,.42)*(1-Y(t,.56,.68)),u=r4(Y(t,.56,.68),2)*(1-X(t,1,1.4));s(e,l,u);let d=e.n(`body`);d.rotation.x+=-.25*l+.5*u,d.position.y+=.08*l,e.n(`hood`).rotation.x=-.3*l+.3*u,e.localDir(r.dir,mw),oC(n,-mw.x*.15*o*(1-c),0,-mw.z*.15*o*(1-c)),e.u.uGlow.value=1+l+2*Q(t,.66,5);let f=hw.copy(r.target).setY(.6);vw.set(0,Math.atan2(r.dir.x,r.dir.z),Math.PI/2-.35),i.arc(`cut`,{color:a,color2:0xffffff,intensity:4,inner:.35,sweep:2.6}).show(Y(t,.56,.74)*1.5,mw.copy(f).addScaledVector(r.dir,-.2),.62,vw,1-Y(t,.74,.95),.6),i.burst(`cutSparks`,{count:100,life:.6,dir:[0,.4,1],spread:.6,speed:[1,4.5],drag:2.5,gravity:[0,-4,0],size:[.07,.01],color:n.c.hot,color2:a,intensity:4,shape:`spark`}).play(t-.66,f,{dir:r.dir}),r.stage.light(0,f,a,12*Q(t,.66,7),4),r.stage.shake(.22*Q(t,.66,7)),r.cue(.56,`slash`),r.cue(1.45,`shamble`,.5)}},hit:{duration:.45,apply(e,t,r){db(e,t,r),e.n(`hood`).rotation.x=-.5*Q(t,0,6),oC(n,r.kill.dir.x*.1*d4(t,0,14,5),0,0)}},death:{duration:2.3,apply(e,t,r){let i=r.kill,a=c4(t,[[.15,0],[.75,1]],e=>e*e);e.n(`body`).scale.set(1+.5*a,1-.86*a,1+.5*a),ub(e,i.dir,.35*X(t,0,.5)*(1-a)),e.localDir(i.dir,mw),oC(n,mw.x*.2*Q(t,0,3),-.1*a,mw.z*.2*Q(t,0,3)),uC(e,t,r,n,{pop:.55,core:e.worldPoint(0,.5,0,hw),size:.8,breakAt:.2})}}}}}var bw=new z,xw=new z,Sw=new z,Cw=new z,ww=new z,Tw=new z,Ew=new z,eT={pos:new z,look:new z,blend:0};function tT(e){let t=my(),n=rC(t,e),r=new Sb;r.node(`hover`,null),r.node(`gown`,`hover`),r.add(`gown`,n.pale,a2(.09,.4,1.02,{yTop:1.08,flare:1.75,segments:56,rows:14})),r.add(`gown`,n.cloth,a2(.11,.46,.8,{yTop:1.09,flare:1.4,arc:4.5,start:Math.PI-2.25,segments:48,rows:12})),r.add(`gown`,n.cloth,a2(.12,.3,.38,{yTop:1.1,flare:1,segments:40,rows:8})),r.add(`gown`,n.void,n2([[.01,.25],[.13,.35],[.1,.8],[.07,1.06]],14)),r.add(`gown`,n.pale,o2(.5,1.15,.35,16,8),[0,1,-.14],[.62,0,0]),r.node(`torso`,`hover`,[0,1.07,0]),r.add(`torso`,n.bone,n2([[.1,0],[.075,.1],[.095,.24],[.12,.33],[.055,.41],[.038,.5]],24,!0),void 0,void 0,[1,1,.8]);for(let e=0;e<4;e++)r.add(`torso`,n.glass,J(.083+e*.004,.008,22,6),[0,.06+e*.045,0],[Math.PI/2,0,0],[1,.8,1]);r.add(`torso`,n.core,W([[0,.04],[.02,0],[0,-.05],[-.02,0]],.01,.002),[0,.29,.09]),r.add(`torso`,n.glass,f2(K(.4,.075,.018),7,.1,{y:.36,tilt:.5,arc:2.5,start:Math.PI-1.25+.18})),r.add(`torso`,n.bone,f2(K(.2,.04,.016),6,.12,{y:.35,tilt:.75,arc:2.2,start:Math.PI-1.1+.18}));for(let e of[-1,1])r.add(`torso`,n.bone,q(1,12,10),[e*.125,.345,0],void 0,[.05,.04,.05]);for(let[e,t]of[[`armL`,1],[`armR`,-1]]){r.node(e,`torso`,[t*.13,.34,0],[.25,0,t*.16]),r.add(e,n.bone,G([[0,0,0],[t*.02,-.16,-.01],[t*.02,-.3,0],[0,-.44,.07],[-t*.01,-.58,.14]],e=>.02-.009*e,20,6)),r.add(e,n.bone,q(.022,8,6),[t*.02,-.3,0]);for(let i=0;i<4;i++)r.add(e,n.bone,K(.15-Math.abs(i-1.5)*.02,.012,.012),[-t*.01+(i-1.5)*.014,-.58,.14],[1.25+(i-1.5)*.05,0,Math.PI+(i-1.5)*.22]);r.add(e,n.pale,o2(.16,.5,.25,10,4),[t*.02,-.28,-.01],[0,t*.4,0])}r.node(`head`,`torso`,[0,.57,.005]),r.add(`head`,n.bone,q(1,26,20),void 0,void 0,[.074,.108,.085]),r.add(`head`,n.core,W([[0,.07],[.006,.02],[.002,-.02],[.009,-.06],[0,-.085],[-.004,-.03],[-.007,.03]],.01,.001),[.012,.005,.081]),r.add(`head`,n.pale,o2(.34,.95,.5,14,6),[0,.08,-.07],[.3,0,0]),r.node(`crown`,`head`,[0,.085,-.005]),r.add(`crown`,n.glass,J(.07,.012,24,6),void 0,[Math.PI/2,0,0]);for(let e=0;e<9;e++){let t=e/9*Math.PI*2,i=.5-.5*Math.cos(t),a=.17+.3*i+e%2*.05;r.add(`crown`,n.glass,G([[Math.sin(t)*.07,0,Math.cos(t)*.07],[Math.sin(t)*.12,a*.5,Math.cos(t)*.12],[Math.sin(t+.25)*.1,a,Math.cos(t+.25)*.1-.05*i]],e=>.014*(1-e)+.002,12,5))}r.add(`crown`,n.core,q(.014,8,6),[0,.03,.072]),r.debris(`crown`,`head`);let i=r.build(),a=n.glow,o=new V(n.c.pale),s=(e,t,n=1,r=.7)=>{e.fx.burst(`court`,{count:46,life:5,loop:!0,radius:r,radiusScale:[1,1.3,1],speed:[.05,.3],spread:1,size:[.1,.1],color:o,color2:a,intensity:1.7,shape:`moth`,swirl:1.1,turbulence:.4,turbFreq:.8}).play(t,e.worldPoint(0,1.25,0,bw),{opacity:n})},c=(e,t)=>{e.n(`hover`).position.y=.05+Math.sin(t*.8)*.04,e.n(`gown`).rotation.y=Math.sin(t*.3)*.06,e.n(`torso`).rotation.x=Math.sin(t*.8+1)*.025,e.n(`head`).rotation.set(Math.sin(t*.41)*.05,Math.sin(t*.29)*.22,Math.sin(t*.23)*.07),e.n(`armL`).rotation.set(.25+Math.sin(t*.7)*.07,0,.16+Math.sin(t*.5)*.05),e.n(`armR`).rotation.set(.25+Math.sin(t*.7+2)*.07,0,-.16-Math.sin(t*.5+1)*.05),s(e,t),oC(n,0,0,0)},l={close:1.5,reach:2.4,take:3.3,done:5.3,leave:5.8},u=1.3,d=(e,t,n,r,i)=>r>1.75?i.copy(t).addScaledVector(n,-1.75):i.copy(e);return{rig:i,uniforms:t,attack:{kind:`arcane`,power:1,impact:()=>l.take,hits:()=>[2,2.55]},clips:{idle:{duration:12,apply:c},selected:{duration:1e9,apply(e,t){let r=o4(Y(t,0,.5));e.n(`hover`).position.y+=.12*r,e.n(`armL`).rotation.set(-.2*r+.25,0,.16+.75*r),e.n(`armR`).rotation.set(-.2*r+.25,0,-.16-.75*r),e.n(`head`).rotation.x=-.15*r,s(e,e.u.uTime.value*2.2,1,.9),oC(n,0,.05*r,0),e.u.uGlow.value=1+.9*r,e.ringBoost=r}},move:{duration:e=>.75+e.dist*.18,apply(e,t,r){let i=.75+r.dist*.18,s=s4(t,0,i);sb(e,r,a4(Y(t,0,i),2.3)),e.faceDir(lb(r,ww),Z(t,0,i,.15,.22)),ub(e,ww,.18*s),e.localDir(ww,bw),oC(n,-bw.x*.22*s,.04*s,-bw.z*.22*s),e.u.uDissolve.value=.32*s,e.u.uDissolveColor.value.copy(o),e.fx.burst(`wake`,{count:120,life:1.2,emit:i,radius:.35,radiusScale:[1,2,1],speed:[.1,.6],spread:1,size:[.1,.1],color:o,color2:a,intensity:1.8,shape:`moth`,turbulence:.5}).play(t,xw.set(0,1,0),{path:[r.from,r.to]}),r.cue(0,`drift`)}},attack:{duration:l.leave+u+.2,apply(e,t,r){let i=e.fx,c=r.stage,f=l.leave+u+.2;d(r.from,r.target,r.dir,r.dist,Ew),cb(e,r.from,Ew,a4(Y(t,.1,l.close),2.2)),t>l.leave&&cb(e,Ew,r.to,a4(Y(t,l.leave,l.leave+u),2.2)),e.faceDir(r.dir,X(t,0,.4)*(1-X(t,f-.4,f)));let p=X(t,l.close-.2,l.reach)*(1-X(t,l.done-.5,l.done+.3)),m=X(t,l.reach,l.take-.1)*(1-X(t,l.done-.5,l.done+.3)),h=r4(Y(t,l.take-.12,l.take+.05),2);e.n(`armR`).rotation.set(.25-1.55*p-.55*m,0,-.16-.1*p),e.n(`armL`).rotation.set(.25-.3*p,0,.16+.5*p),e.n(`hover`).position.y+=.2*p+.1*m,e.n(`head`).rotation.set(.12*p-.25*m,0,.12*m),ub(e,r.dir,.08*p-.16*m),e.localDir(r.dir,bw),oC(n,-bw.x*.1*m,.08*m+.1*Q(t,l.take,2),-bw.z*.1*m),e.u.uGlow.value=1+1.2*p+2*Q(t,l.take,3);let g=Z(t,.5,l.done+.3,1,.9);c.dim(.5*g),c.post.saturation*=1-.7*g,c.post.vignette+=.25*g;let _=r.victim,v=.55*m+.25*X(t,l.take,l.take+1.2);_&&(_.root.position.y=v,_.root.rotation.z=.12*m*Math.sin(t*7),_.ground=1-.7*m);let y=_?_.height:1,b=e.worldOf(`armR`,xw,Sw.set(0,-.72,.16));for(let e=0;e<5;e++){let n=v+y*(.2+.17*e);Cw.copy(r.target).setY(n),Tw.set(r.dir.z,0,-r.dir.x),Cw.addScaledVector(Tw,Math.sin(e*2.4)*.13);let a=Y(t,l.close+.2+e*.14,l.close+.75+e*.14),s=t>l.reach?.012*(1-m):.03;i.beam(`thread`+e,{color:o,color2:0xffffff,width:.018,intensity:3}).show(t+e*1.7,b,Cw,{opacity:+(a>0)*(1-Y(t,l.take+.05,l.take+.5)),head:a+.001,jag:s,width:.016+.014*m})}i.glow(`handGlow`,{color:o,intensity:1.5}).show(b,.3+.5*m+.8*Q(t,l.take,4),p*.6);let x=Cw.copy(r.target).setY(v+y*.5),S=e.worldOf(`crown`,bw);i.burst(`unravel`,{count:620,life:2.2,emit:1.3,radius:.3,radiusScale:[1,y*1.6,1],spread:1,speed:[.6,2.6],drag:.6,size:[.12,.11],color:o,color2:a,intensity:2.2,shape:`moth`,swirl:3.2,turbulence:.6,turbFreq:.9,attract:.85}).play(t-l.take,x,{attract:S}),i.burst(`lint`,{count:200,life:1.3,emit:.9,radius:.3,radiusScale:[1,y*1.5,1],spread:1,speed:[.2,1.5],size:[.05,.01],color:0xffffff,color2:o,intensity:3,shape:`spark`,turbulence:.4}).play(t-l.take,x),i.ground(`loom`,{kind:`sigil`,color:o,color2:a,detail:7,intensity:2.4}).show(t,r.target,1.05,Y(t,l.close,l.reach),Z(t,l.close,l.take+1.2,.2,.8)),c.light(0,x,o,10*m+28*Q(t,l.take,3),6),c.shake(.25*Q(t,l.take,5)),c.post.flash+=.12*Q(t,l.take,9),c.post.chroma+=.006*Q(t,l.take,3)+.002*h,s(e,r.time*(1+2*p),1,.7+.5*p),r.cue(.3,`hush`),r.cue(l.close+.2,`threads`),r.cue(l.take-.08,`unravel`),r.cue(l.leave,`drift`)},camera(e,t,n){let r=n.dir;Tw.set(r.z,0,-r.x),d(n.from,n.target,r,n.dist,Ew);let i=Math.min(1.75,Math.max(1,n.dist));if(t<l.reach+.1){let e=Y(t,0,l.reach);eT.pos.copy(Ew).addScaledVector(r,-2.9+.5*e).addScaledVector(Tw,1.9-.3*e).setY(1.85+.15*e),eT.look.copy(n.target).setY(.9),eT.fov=40}else{let e=Y(t,l.reach+.1,l.done+.3);eT.pos.copy(n.target).addScaledVector(r,-i*.45).addScaledVector(Tw,-(2.9+.5*e)).setY(.6+.5*e),eT.look.copy(n.target).addScaledVector(r,-i*.42).setY(1.1+.35*e),eT.fov=42}return eT.blend=Z(t,.05,l.done+.5,.5,.9),eT.dof=.55,eT},rate:e=>c4(e,[[l.take-.25,1],[l.take-.05,.3],[l.take+.3,.3],[l.take+.9,1]])},hit:{duration:.5,apply(e,t,n){db(e,t,n),e.n(`head`).rotation.x=-.4*Q(t,0,6),s(e,n.time*4,1,1)}},death:{duration:3.2,apply(e,t,r){let i=r.kill,a=e.fx;db(e,t,r,1.2),e.n(`armL`).rotation.set(.25-.9*X(t,0,.6),0,.16+.9*X(t,0,.6)),e.n(`armR`).rotation.set(.25-.9*X(t,0,.6),0,-.16-.9*X(t,0,.6)),e.n(`head`).rotation.x=-.6*X(t,0,.7),e.n(`hover`).position.y+=.25*X(t,0,1.4),ub(e,i.dir,.25*X(t,0,1)),oC(n,0,.25*Y(t,.2,1.6),0);let s=e.worldPoint(0,.9,0,bw);a.burst(`undone`,{count:520,life:2.4,emit:1.5,radius:.4,radiusScale:[1,2.2,1],spread:1,dir:[0,1,0],speed:[.4,2.2],gravity:[0,.6,0],drag:.5,size:[.12,.11],color:o,color2:i.color,intensity:2.2,shape:`moth`,swirl:2.2,turbulence:.8,turbFreq:.7}).play(t-.3,s),e.rig.scatter(t-1.5,{dir:e.localDir(i.dir,ww),force:.7,lift:.4,spin:4,stagger:.25}),e.u.uGlow.value=1-Y(t,.4,1.6),r.stage.light(2,s,i.color,12*Z(t,.3,1.8,.3,.8),6),fb(e,t,r,{at:.3,dur:2.3,dir:-1}),r.cue(.1,`unravel`,.8),r.cue(1.6,`bones`,.5)}}}}}var nT=new z,rT=new z,iT=new z,aT={legs:[`legL`,`legR`],offsets:[0,.5],cyclesPerUnit:1,lift:.1,swing:.34,body:`body`,bob:.05,sway:.09,shake:.2,sound:`stomp`},oT=.9,sT=e=>.45+Math.max(0,e.dist-oT)*.5,cT=e=>.6+e.dist*.55;function lT(e){let t=my(),n=rC(t,e),r=new Sb;r.node(`body`,null),r.add(`body`,n.stone,aC([[.4,.3],[.42,.36],[.36,.42],[.33,1.02],[.38,1.06],[.38,1.12],[.01,1.12]],4)),r.add(`body`,n.stone,aC([[.01,.3],[.4,.3]],4));for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]])r.add(`body`,n.stone,aC([[.07,.3],[.075,.9],[.05,1],[.005,1.2]],4,0),[e*.26,0,t*.26]),r.add(`body`,n.bone,K(.12,.03,.03),[e*.26,1.18,t*.26]);let i=[[-.11,0],[.11,0],[.11,.28],[.07,.4],[0,.46],[-.07,.4],[-.11,.28]];r.add(`body`,n.void,W(i,.03,.002),[0,.42,.245]),r.add(`body`,n.bone,W([[-.15,0],[.15,0],[.15,.3],[.09,.46],[0,.54],[-.09,.46],[-.15,.3]],.04,.012,[i]),[0,.4,.25]),r.add(`body`,n.fire,iC(.08,.34),[0,.43,.262]),r.add(`body`,n.core,W([[-.08,0],[.08,0],[.05,.03],[-.05,.03]],.02,.002),[0,.425,.262]);for(let e of[-1,1])r.add(`body`,n.core,_2(.02,.2,.012,.003),[e*.245,.75,0],[0,Math.PI/2,0]),r.add(`body`,n.bone,_2(.07,.03,.03,.006),[e*.25,.63,0],[0,Math.PI/2,0]);r.node(`roof`,`body`,[0,1.12,0]),r.add(`roof`,n.stone,aC([[.4,0],[.4,.06],[.36,.09],[.01,.09]],4)),r.add(`roof`,n.stone,f2(_2(.13,.17,.1,.02),4,.23,{y:.17})),r.add(`roof`,n.stone,f2(_2(.11,.2,.11,.02),4,.33,{y:.19,start:Math.PI/4})),r.add(`roof`,n.bone,f2(K(.1,.035,.035),4,.33,{y:.29,start:Math.PI/4}));for(let[e,t]of[[`legL`,1],[`legR`,-1]])r.node(e,`body`,[t*.16,.32,0]),r.add(e,n.stone,aC([[.13,0],[.15,-.2],[.19,-.27],[.19,-.32],[.01,-.32]],6,0)),r.add(e,n.iron,J(.15,.018,16,6),[0,-.12,0],[Math.PI/2,0,0]);for(let[e,t]of[[`armL`,1],[`armR`,-1]])r.node(e,`body`,[t*.37,.95,0]),r.add(e,n.iron,J(.07,.022,14,6),void 0,[0,Math.PI/2,0]),r.add(e,n.stone,_2(.15,.3,.17,.03),[t*.02,-.17,0]),r.add(e,n.iron,J(.1,.02,14,6),[t*.02,-.33,0],[Math.PI/2,0,0]),r.add(e,n.stone,_2(.24,.34,.27,.045),[t*.03,-.54,.01]),r.add(e,n.bone,f2(K(.09,.04,.04),4,.07,{y:-.71,tilt:Math.PI}).map(e=>e.translate(t*.03,0,.01))),r.add(e,n.core,_2(.16,.02,.02,.004),[t*.03,-.5,.15]);r.debris(`roof`,`armL`,`armR`,`legL`,`legR`);let a=r.build(),o=n.glow,s=(e,t)=>{let n=e.home.x*1.3,r=e.n(`body`);r.position.y=Math.sin(t*.8+n)*.012,r.rotation.z=Math.sin(t*.4+n)*.02,e.n(`armL`).rotation.x=Math.sin(t*.8+n)*.07,e.n(`armR`).rotation.x=-Math.sin(t*.8+n)*.07,e.n(`roof`).position.y+=Math.max(0,Math.sin(t*.5+n))**16*.03},c=(e,t,n)=>{let r=-2.75*t+1.45*n;e.n(`armL`).rotation.set(r,0,.25*t*(1-n)),e.n(`armR`).rotation.set(r,0,-.25*t*(1-n))};return{rig:a,uniforms:t,attack:{kind:`crush`,power:.75,impact:e=>sT(e)+.9},clips:{idle:{duration:10,apply:s},selected:{duration:1e9,apply(e,t){let n=o4(Y(t,0,.45));e.n(`body`).position.y+=.04*n,c(e,.14*n,0),e.n(`roof`).position.y+=.05*n,e.u.uGlow.value=1+.9*n,e.ringBoost=n}},move:{duration:cT,apply(e,t,n){let r=cT(n),i=gb(e,t,r,n,aT)*Math.max(1,Math.round(n.dist))*Math.PI*2,a=Z(t,0,r,.12,.12);e.n(`armL`).rotation.x=Math.sin(i)*.3*a,e.n(`armR`).rotation.x=-Math.sin(i)*.3*a}},attack:{duration:e=>sT(e)+2.3+.85,apply(e,t,r){let i=e.fx,a=r.stage,s=sT(r),l=t-s,u=.9;iT.copy(r.target).addScaledVector(r.dir,-Math.min(oT,r.dist)),t<s?gb(e,t,s,r,{...aT,to:iT}):l<2.3?(e.place(iT),e.faceDir(r.dir,1)):(gb(e,l-2.3,.85,r,{...aT,from:iT,cyclesPerUnit:1.2}),l-2.3<.3&&e.faceDir(r.dir,1)),t<s&&e.faceDir(r.dir,X(t,0,.3));let d=X(l,0,.62)*(1-Y(l,.78,u)),f=r4(Y(l,.78,u),2.5)*(1-X(l,1.5,2.2));c(e,X(l,0,.62)*(1-X(l,1.5,2.2)),f);let p=e.n(`body`);p.rotation.x=-.22*d+.42*f,p.position.y+=.07*d-.06*f,e.n(`roof`).position.y+=.06*d+.08*Q(l,u,6),e.u.uGlow.value=1+1.2*d+2.5*Q(l,u,4);let m=nT.copy(r.target).setY(.05),h=Q(l,u,3);i.ground(`slamRing`,{kind:`ring`,color:o,color2:n.c.hot,intensity:3.5}).show(t,r.target,3.2,Y(l,u,1.4500000000000002),1-Y(l,u,1.4500000000000002)),i.ground(`slamCracks`,{kind:`cracks`,color:o,color2:n.c.deep,intensity:3}).show(t,r.target,2,Y(l,u,1.15),+(l>u)*(1-X(l,1.6,3))),i.burst(`slamDust`,{count:80,life:1.6,emit:.15,radius:.5,radiusScale:[1,.1,1],dir:[0,1,0],spread:1,speed:[.6,2.4],drag:1.5,size:[.6,1.4],color:3946052,color2:525836,shape:`smoke`,opacity:.5}).play(l-u,m),i.burst(`slamRock`,{count:160,life:1.2,radius:.35,radiusScale:[1,.1,1],dir:[0,1,0],spread:.7,speed:[1.5,6],gravity:[0,-10,0],size:[.1,.05],color:6972532,color2:2762288,intensity:.6,shape:`shard`}).play(l-u,m),i.burst(`slamFire`,{count:200,life:.8,radius:.3,radiusScale:[1,.1,1],dir:[0,1,0],spread:.85,speed:[1,6],drag:2.4,size:[.09,.01],color:n.c.hot,color2:o,intensity:4,shape:`spark`}).play(l-u,m),a.light(0,rT.copy(m).setY(.6),o,45*h,8),a.shake(1.1*Q(l,u,3)),a.post.chroma+=.008*h,a.post.zoomBlur=.35*Q(l,u,6),r.cue(s+.1,`heave`),r.cue(s+u-.04,`slam`)}},hit:{duration:.5,apply(e,t,n){db(e,t,n,.5),e.n(`roof`).position.y+=.05*Q(t,0,8),e.n(`roof`).rotation.z=.06*d4(t,0,20,6)}},death:{duration:2.7,apply(e,t,r){let i=r.kill,a=X(t,.1,1),o=e.n(`body`);o.position.y-=.22*a,o.scale.set(1+.12*a,1-.3*a,1+.12*a),ub(e,i.dir,.3*a),e.n(`roof`).rotation.z=.35*X(t,0,.5),e.fx.burst(`fallDust`,{count:60,life:1.8,emit:.8,radius:.45,radiusScale:[1,.2,1],dir:[0,1,0],spread:.9,speed:[.3,1.4],size:[.7,1.5],color:3946052,color2:525836,shape:`smoke`,opacity:.45}).play(t-.2,rT.copy(e.root.position).setY(.2)),uC(e,t,r,n,{pop:1,core:e.worldPoint(0,.6,.1,nT),size:1.7,force:1.1,breakAt:.25,stagger:.5})}}}}}var uT=[n9,{id:`hollow`,name:`The Hollow Court`,tagline:`The undead nobility of a drowned moon`,description:`Bone, black glass, rotted cloth and witchfire. The Court has been dead a long time and has made its peace with it. It kills up close, and it keeps what it takes.`,pieceNames:{p:`Husk`,n:`Wraith Rider`,b:`Lich Hierophant`,r:`Grave Colossus`,q:`Pale Empress`,k:`Drowned King`},palette:function(e){return e===0?{primary:`#1c1428`,secondary:`#d9ceb6`,glow:`#a24dff`}:{primary:`#12241b`,secondary:`#a7b0a4`,glow:`#45ff96`}},createPiece(e,t){switch(e){case`p`:return yw(t.variant);case`n`:return pw(t.variant);case`b`:return hC(t.variant);case`r`:return lT(t.variant);case`q`:return tT(t.variant);case`k`:return aw(t.variant)}},arena:eC,sounds:{select:(e,t)=>{e.tone({freq:196,dur:.9,gain:.1*t,fm:[3.5,2.2],reverb:.7}),e.noise({dur:.5,gain:.05*t,filter:`bandpass`,freq:700,q:4,attack:.15})},shamble:(e,t)=>e.noise({dur:.18,gain:.1*t,freq:420,to:160}),drift:(e,t)=>e.noise({dur:.9,gain:.08*t,filter:`bandpass`,freq:500,to:900,q:3,attack:.3,reverb:.5}),slash:(e,t)=>{e.noise({dur:.2,gain:.25*t,filter:`bandpass`,freq:2600,to:700,q:2}),e.tone({freq:880,to:220,dur:.25,gain:.08*t,type:`triangle`})},stomp:(e,t)=>{e.tone({freq:62,to:34,dur:.3,gain:.4*t}),e.noise({dur:.2,gain:.15*t,freq:300})},tread:(e,t)=>e.tone({freq:70,to:40,dur:.25,gain:.25*t}),heave:(e,t)=>e.noise({dur:.8,gain:.15*t,filter:`bandpass`,freq:160,to:420,q:2,attack:.5}),slam:(e,t)=>{e.boom(.9*t,0,1.4),e.noise({dur:.9,gain:.3*t,freq:900,to:120,reverb:.5})},whinny:(e,t)=>e.tone({freq:620,to:310,dur:.6,gain:.08*t,type:`sawtooth`,vibrato:[40,13],reverb:.6}),sink:(e,t)=>{e.tone({freq:240,to:50,dur:.5,gain:.2*t}),e.noise({dur:.5,gain:.12*t,freq:1200,to:150})},emerge:(e,t)=>{e.tone({freq:60,to:300,dur:.35,gain:.2*t}),e.noise({dur:.45,gain:.16*t,freq:200,to:1800})},chant:(e,t)=>e.chord([98,147,196],{dur:1.2,gain:.07*t,type:`sawtooth`,attack:.4,vibrato:[3,5],reverb:.8}),bolt:(e,t)=>{for(let n=0;n<3;n++)e.tone({freq:1400-n*150,to:300,dur:.18,gain:.12*t,delay:n*.07,type:`square`})},drain:(e,t)=>{e.tone({freq:180,to:720,dur:1.2,gain:.1*t,vibrato:[20,9],reverb:.8}),e.noise({dur:1.2,gain:.1*t,filter:`bandpass`,freq:400,to:2400,q:5,reverb:.6})},bones:(e,t)=>{for(let n=0;n<7;n++)e.tone({freq:500+Math.random()*900,dur:.06,gain:.1*t,delay:n*.05+Math.random()*.03,type:`triangle`,fm:[2.7,3]});e.noise({dur:.3,gain:.1*t,freq:1500})},wail:(e,t)=>e.tone({freq:520,to:880,dur:1.4,gain:.07*t,vibrato:[18,6],attack:.3,reverb:1}),hit:(e,t)=>e.noise({dur:.14,gain:.2*t,freq:900}),promote:(e,t)=>e.chord([146.8,174.6,220,349.2],{dur:2.4,gain:.08*t,attack:.6,fm:[3.5,1.2],reverb:.9}),hush:(e,t)=>{e.noise({dur:3.5,gain:.09*t,filter:`bandpass`,freq:300,to:180,q:6,attack:1.2,reverb:.8}),e.chord([110,116.5,164.8],{dur:3.5,gain:.05*t,attack:1.5,vibrato:[2,4],reverb:1})},threads:(e,t)=>{for(let n=0;n<5;n++)e.tone({freq:1320*1.122**n,dur:.6,gain:.05*t,delay:n*.14,fm:[5.1,1.5],reverb:.8})},unravel:(e,t)=>{e.noise({dur:2.2,gain:.22*t,filter:`bandpass`,freq:3200,to:900,q:1.5,attack:.05,reverb:.7}),e.tone({freq:660,to:165,dur:1.8,gain:.1*t,vibrato:[25,11],reverb:.9}),e.boom(.4*t,0,.8)},command:(e,t)=>e.chord([73.4,110,146.8],{dur:1.6,gain:.1*t,type:`sawtooth`,attack:.5,reverb:.7}),roar:(e,t)=>{e.tone({freq:140,to:60,dur:1.2,gain:.3*t,type:`sawtooth`,vibrato:[18,27],attack:.08,reverb:.7}),e.noise({dur:1.2,gain:.3*t,filter:`bandpass`,freq:500,to:260,q:1.2,attack:.08,reverb:.7}),e.tone({freq:420,to:180,dur:1,gain:.1*t,type:`square`,vibrato:[30,31]})},dive:(e,t)=>e.noise({dur:.5,gain:.2*t,filter:`bandpass`,freq:2400,to:300,q:1.5}),flood:(e,t)=>{e.boom(.8*t,0,1.4),e.noise({dur:1.8,gain:.3*t,freq:1600,to:200,reverb:.8})},alarm:(e,t)=>e.tone({freq:98,dur:1.2,gain:.2*t,fm:[3.5,4],reverb:.8}),hiss:(e,t)=>e.noise({dur:.9,gain:.2*t,filter:`highpass`,freq:3500,attack:.05}),kneel:(e,t)=>{e.tone({freq:55,dur:1.6,gain:.25*t,attack:.3,reverb:.6}),e.noise({dur:.3,gain:.15*t,freq:500,delay:.9})},chain_snap:(e,t)=>{e.tone({freq:2200,dur:.6,gain:.25*t,fm:[1.41,6],reverb:.8}),e.tone({freq:3300,dur:.4,gain:.12*t,fm:[2.2,5],delay:.03,reverb:.8}),e.boom(.5*t,.02,.8)},ascend:(e,t)=>{e.chord([220,329.6,440,554.4],{dur:3.6,gain:.06*t,attack:1.2,vibrato:[3,5],reverb:1}),e.noise({dur:3.2,gain:.1*t,filter:`bandpass`,freq:700,to:3e3,q:3,attack:1,reverb:.9})},crown_fall:(e,t)=>{for(let n=0;n<6;n++)e.tone({freq:1250-n*40,dur:.5,gain:.16*t*.7**n,delay:n*(.3-n*.03),fm:[2.76,3],reverb:.7});e.noise({dur:2.6,gain:.04*t,filter:`bandpass`,freq:2400,q:8,delay:.5,attack:.3})}}},Sx,ES];function dT(e){let t=uT.find(t=>t.id===e);if(!t)throw Error(`Unknown set "${e}"`);return t}var fT=new z,pT=new z,mT=new z,hT={pos:new z,look:new z,blend:0};function gT(t,n,r){dT(t).sounds[n]?.(e,r)}function _T(e,t,n,r,i,a,o){let s=new z(o.x-i.x,0,o.z-i.z),c=s.length();return c>1e-5?s.multiplyScalar(1/c):s.set(0,0,e.color===`w`?-1:1),{time:t.time,from:i,to:a,target:o,dir:s,dist:c,stage:t.hooks,cue:n?(t,i,a=1)=>n.cue(r+t,()=>gT(e.setId,i,a)):()=>{}}}function vT(e,t){return!e||e.blend<=0?t&&t.blend>0?t:null:!t||t.blend<=0?e:t.blend>=e.blend?t:e}function yT(e,t,n,r){let i=t.def.clips.move,a=_T(t,e,null,0,n,r,r),o=mb(i.duration,a);return{duration:o,apply(a,s){let c=_T(t,e,s,0,n,r,r);c.time=e.time,i.apply(t,Math.min(a,o),c)},camera:e=>i.camera?.(t,e,a)??null}}function bT(e,t,n,r,i,a,o){let s=yT(e,t,n,r),c=yT(e,i,a,o),l=.25;return{duration:Math.max(s.duration,c.duration+l),apply(e,t){s.apply(Math.min(e,s.duration),t),e>=l&&c.apply(Math.min(e-l,c.duration),{hooks:t.hooks,cue:(e,n)=>t.cue(e+l,n)})}}}function xT(e,t,n,r,i,a,o={}){let s=t.def.clips.attack,c=n.def.clips.death,l=n.def.clips.hit,u=_T(t,e,null,0,r,i,a);u.victim=n;let d={kind:t.def.attack.kind,dir:u.dir.clone(),color:t.glow.clone(),power:t.def.attack.power,setId:t.setId,attackerType:t.type},f=_T(n,e,null,0,a,a,a);f.kill=d,f.attacker=t,f.dir.copy(d.dir);let p=mb(s.duration,u),m=mb(c.duration,f),h=mb(l.duration,f),g=t.def.attack.impact(u),_=t.def.attack.hits?.(u)??[],v=Math.max(p,g+m)+.1,y=!!s.camera||!!c.camera&&o.finale===!0||n.type===`k`,b=d.dir.clone().negate();return{duration:v,cinematic:y,skippable:!0,apply(o,u){if(n.place(a),o<p){let c=_T(t,e,u,0,r,i,a);c.victim=n,s.apply(t,o,c)}else t.place(i);if(o<g){n.faceDir(b,X(o,.05,.45)*.9);for(let r of _)if(o>=r&&o<r+h){let i=_T(n,e,u,r,a,a,a);i.kill=d,i.attacker=t,i.dir.copy(d.dir),l.apply(n,o-r,i)}}else{let r=o-g;if(r>=m)n.root.visible=!1;else{n.faceDir(b,.9);let i=_T(n,e,u,g,a,a,a);i.kill=d,i.attacker=t,i.dir.copy(d.dir),c.apply(n,r,i)}}},camera(i){let o=vT(i<p?s.camera?.(t,i,u):null,i>=g&&i-g<m?c.camera?.(n,i-g,f):null);if(o)return o;if(s.camera||c.camera)return null;fT.copy(r).lerp(a,.65).setY(.55),e.rig.orbitPosition(pT),mT.copy(pT).sub(fT);let l=Math.min(mT.length(),9.5);return hT.pos.copy(fT).addScaledVector(mT.normalize(),l),hT.look.copy(fT),hT.blend=Z(i,0,v,.45,.55)*.55,hT.fov=void 0,hT},rate(e){let t=1;return e<p&&s.rate&&(t=Math.min(t,s.rate(e,u))),e>=g&&c.rate&&(t=Math.min(t,c.rate(e-g,f))),t}}}function ST(e,t,n,r){let i=new z;return{duration:2.6,skippable:!0,apply(e,a){let o=n4(Y(e,0,1.1));t.place(r,o*.7),t.root.rotation.y=t.facing+o*o*9,t.u.uDissolveColor.value.copy(t.glow),t.u.uDissolveDir.value=-1,t.u.uDissolve.value=X(e,.6,1.3),t.u.uGlow.value=1+3*Y(e,0,1.1),t.u.uHit.value=Y(e,.4,1.1)*.8,t.ground=1-Y(e,.8,1.2),t.root.visible=e<1.35,n.root.visible=e>.95,n.place(r,(1-X(e,1,2.2))*.5),n.u.uDissolveColor.value.copy(n.glow),n.u.uDissolveDir.value=1,n.u.uDissolve.value=1-X(e,1,2),n.u.uGlow.value=1+2.5*(1-Y(e,1.2,2.5)),n.u.uHit.value=(1-Y(e,1,1.9))*.9;let s=.82+.18*n4(Y(e,1,1.9));n.root.scale.setScalar(s);let c=n.fx,l=n.glow;i.copy(r).setY(0),c.pillar(`promo`,{color:l,color2:0xffffff,intensity:3.5}).show(e,i,.42*Z(e,.2,2.3,.5,.6),14,Z(e,.2,2.3,.4,.7)),c.ground(`promoSigil`,{kind:`sigil`,color:l,color2:0xffffff,detail:5,intensity:3}).show(e,i,.95,Y(e,0,.7),Z(e,0,2.5,.2,.5)),c.burst(`promoUp`,{count:260,life:1.4,emit:1.6,radius:.42,radiusScale:[1,.1,1],dir:[0,1,0],spread:.08,speed:[1.5,4],size:[.07,.01],color:l,color2:0xffffff,intensity:3,shape:`spark`}).play(e-.15,i),c.burst(`promoPop`,{count:220,life:.9,radius:.2,spread:1,speed:[1.5,4.5],drag:3,size:[.1,.01],color:0xffffff,color2:l,intensity:4,shape:`spark`}).play(e-1.05,i.setY(.8)),c.ground(`promoRing`,{kind:`ring`,color:l,color2:0xffffff,intensity:3}).show(e,i.setY(0),2.2,Y(e,1.05,1.7),1-Y(e,1.05,1.7)),a.hooks.light(0,i.setY(1),l,26*Z(e,.2,2.2,.5,.5),8),a.hooks.shake(.25*Z(e,.95,1.4,.05,.3)),a.hooks.post.flash+=.25*Z(e,1,1.35,.05,.25),a.cue(.05,()=>gT(n.setId,`promote`,1))}}}function CT(e,t,n,r={}){let i=t.clip(n);if(!i)return{duration:.01,apply(){}};let a=_T(t,e,null,0,t.home,t.home,t.home);return a.kill=r.kill,r.kill&&a.dir.copy(r.kill.dir),{duration:mb(i.duration,a)*(r.loop??1),apply(n,a){let o=_T(t,e,a,0,t.home,t.home,t.home);o.kill=r.kill,r.kill&&o.dir.copy(r.kill.dir),i.apply(t,n,o)},camera:e=>i.camera?.(t,e,a)??null,rate:i.rate?e=>i.rate(e,a):void 0}}function wT(e,t,n,r,i,a=0){let o=dT(t),s=new E6(o.createPiece(n,{variant:a}),n,r,t,o.palette(a).glow);return s.square=i,w2(i,s.home),s.facing=r===`w`?Math.PI:0,e.addActor(s),s}var TT=class{stage;events;game;sets;variant;selected=-1;busy=!1;anim=`full`;turnBoard=!0;over=!1;lost={w:[],b:[]};board=new Map;records=[];overlays=[];frame;click;move;disposed=!1;constructor(e,t,n){this.stage=e,this.events=t,this.game=new x6(n.fen),this.sets={w:n.white,b:n.black},this.variant={w:0,b:+(n.white===n.black)},e.manual=!1,e.hold=null,e.clearActors(),e.setArena([dT(n.white).arena,dT(n.black).arena]);for(let t=0;t<64;t++){let n=this.game.state.board[t];n&&this.board.set(t,wT(e,this.sets[n.color],n.type,n.color,t,this.variant[n.color]))}e.rig.resetView(),e.rig.setTarget(0,.35,0,!0),e.rig.setView(0,.74,17.5,!0),this.frame=()=>this.onFrame(),e.onFrame.push(this.frame);let r=e.renderer.canvas;this.click=t=>{e.rig.dragged||this.onClick(e.pick(t.clientX,t.clientY))},this.move=t=>{if(this.busy||this.over)return void(r.style.cursor=``);let n=e.pick(t.clientX,t.clientY),i=n>=0&&this.game.state.board[n]?.color===this.game.state.turn,a=this.selected>=0&&this.game.movesFrom(this.selected).some(e=>e.to===n);r.style.cursor=i||a?`pointer`:``},r.addEventListener(`click`,this.click),r.addEventListener(`pointermove`,this.move),this.refreshMarks()}dispose(){this.disposed=!0;let e=this.stage.onFrame.indexOf(this.frame);e>=0&&this.stage.onFrame.splice(e,1);let t=this.stage.renderer.canvas;t.removeEventListener(`click`,this.click),t.removeEventListener(`pointermove`,this.move),t.style.cursor=``,this.stage.skip(),this.stage.clearActors(),this.stage.arena?.marks.clear()}get turn(){return this.game.state.turn}status(){return this.game.status()}setAnim(e){this.anim=e,this.stage.speed=e===`fast`?2.6:1,this.stage.fastCinematics=e===`fast`}onClick(t){if(this.busy||this.over||this.disposed)return;e.resume();let n=this.game.state;if(t<0)return this.select(-1);if(this.selected>=0){let e=this.game.movesFrom(this.selected).filter(e=>e.to===t);if(e.length)return void this.commit(e)}let r=n.board[t];this.select(r&&r.color===n.turn&&t!==this.selected?t:-1)}select(t){if(t===this.selected)return;this.selected=t,this.overlays=this.overlays.filter(e=>e.name!==`selected`);let n=this.board.get(t);n&&(this.overlays.push({actor:n,name:`selected`,t0:this.stage.time}),dT(n.setId).sounds.select?.(e,.7)),this.refreshMarks(),this.events.onChange()}async commit(e){let t=e[0];if(e.length>1){this.busy=!0;let n=await this.events.choosePromotion(t.color,this.sets[t.color]);if(this.busy=!1,this.disposed)return;t=e.find(e=>e.promotion===n)??t}await this.play(t)}async run(e){this.anim===`off`?e.onEnd?.():await this.stage.play(e)}async play(t){if(this.busy||this.over)return;this.busy=!0,this.overlays=[],this.selected=-1;let n=this.stage;n.arena.marks.clear();let r=this.game.play(t).move,i=this.board.get(r.from),a={mover:i,from:r.from,to:r.to},o=w2(r.from),s=w2(r.to);if(r.castle){let e=this.board.get(r.rookFrom);a.rook={actor:e,from:r.rookFrom,to:r.rookTo},await this.run(bT(n,i,o,s,e,w2(r.rookFrom),w2(r.rookTo))),this.board.delete(r.rookFrom),this.put(e,r.rookTo)}else if(r.captured){let e=this.board.get(r.capturedSquare);a.captured=e,a.capturedSquare=r.capturedSquare,await this.run(xT(n,i,e,o,s,w2(r.capturedSquare))),this.board.delete(r.capturedSquare),this.bury(e),this.lost[e.color].push(e.type)}else await this.run(yT(n,i,o,s));if(this.disposed)return;if(this.board.delete(r.from),this.put(i,r.to),r.promotion){let e=wT(n,this.sets[r.color],r.promotion,r.color,r.to,this.variant[r.color]);if(a.promoted={pawn:i,piece:e},await this.run(ST(n,i,e,s)),this.disposed)return;this.bury(i),this.put(e,r.to)}this.records.push(a);let c=this.game.status();if(c.checkmate)await this.finale(a,c);else if(c.check){let t=this.board.get(p6(this.game.state.board,c.turn));t?.clip(`threat`)&&this.anim!==`off`&&this.overlays.push({actor:t,name:`threat`,t0:n.time}),dT(this.sets[c.turn]).sounds.alarm?.(e,.8)}this.disposed||(this.busy=!1,c.over?(this.over=!0,this.events.onGameOver(c)):this.turnBoard&&n.rig.setView(this.turn===`w`?0:Math.PI),this.refreshMarks(),this.events.onChange())}async finale(e,t){let n=t.turn,r=r6(n),i=this.game.state.board,a=p6(i,n),o=this.board.get(a);if(!o)return;let s=[this.board.get(e.to),...this.board.values()].filter(e=>!!e&&e.color===r).find(e=>f6(i.map((t,n)=>t&&t.color===r&&n!==e.square?null:t),a,r));if(!s)return;let c=s.square;if(await new Promise(e=>setTimeout(e,this.anim===`off`?0:500)),this.disposed)return;let l=w2(c);await this.run(xT(this.stage,s,o,l,l,w2(a),{finale:!0})),this.disposed||(e.finale={king:o,kingSquare:a},this.board.delete(a),this.bury(o))}put(e,t){e.square=t,e.alive=!0,w2(t,e.home),this.board.set(t,e)}bury(e){e.alive=!1,e.square=-1}canUndo(){return!this.busy&&this.records.length>0}undo(){if(!this.canUndo())return;let e=this.records.pop();this.game.undo(),this.overlays=[],this.selected=-1,this.over=!1,e.finale&&this.put(e.finale.king,e.finale.kingSquare),e.promoted?(this.board.delete(e.to),this.stage.removeActor(e.promoted.piece)):this.board.delete(e.to),this.put(e.mover,e.from),e.rook&&(this.board.delete(e.rook.to),this.put(e.rook.actor,e.rook.from)),e.captured&&(this.put(e.captured,e.capturedSquare),this.lost[e.captured.color].pop()),this.turnBoard&&this.stage.rig.setView(this.turn===`w`?0:Math.PI),this.refreshMarks(),this.events.onChange()}onFrame(){if(this.stage.busy)return;let e=this.stage.time;this.overlays=this.overlays.filter(t=>{let n=t.actor.clip(t.name);if(!n||!t.actor.alive)return!1;let r=e-t.t0,i=rb(t.actor,e,this.stage.hooks);return t.name!==`selected`&&r>mb(n.duration,i)?!1:(n.apply(t.actor,r,i),!0)})}refreshMarks(){let e=this.stage.arena;if(!e)return;let t=e.marks;t.clear();let n=this.game.history[this.game.history.length-1];if(n&&(t.set(n.move.from,2,255),t.set(n.move.to,2,255)),e.setMoveColor(new V(dT(this.sets[this.turn]).palette(this.variant[this.turn]).glow)),this.over)return;let r=this.game.status();if(r.check&&t.set(p6(this.game.state.board,r.turn),3,255),this.selected>=0){t.set(this.selected,1,255);for(let e of this.game.movesFrom(this.selected))t.set(e.to,0,e.captured?255:128)}}},ET=[`p`,`n`,`b`,`r`,`q`,`k`],eE=[`idle`,`selected`,`threat`,`move`,`attack`,`death`,`promotion`,`lineup`,`roster`],tE={p:[n6(3,3),n6(4,4)],n:[n6(3,2),n6(4,4)],b:[n6(2,2),n6(5,5)],r:[n6(3,1),n6(3,5)],q:[n6(3,1),n6(3,5)],k:[n6(3,3),n6(3,4)]},nE=class{stage;root;onExit;state={set:uT[0].id,piece:`q`,clip:`idle`,vsSet:uT[uT.length-1].id,vsPiece:`p`,t:0,playing:!0,speed:1};seq=null;duration=8;arenaKey=``;panel;scrub;timeLabel;playBtn;sheetEl=null;tick;subject=null;constructor(e,t,n){this.stage=e,this.root=t,this.onExit=n,this.panel=document.createElement(`div`),this.panel.className=`kf-panel kf-showroom`,t.appendChild(this.panel),this.buildPanel(),e.manual=!0,e.speed=1,this.tick=e=>this.step(e),e.onTick.push(this.tick),this.rebuild()}dispose(){let e=this.stage.onTick.indexOf(this.tick);e>=0&&this.stage.onTick.splice(e,1),this.stage.manual=!1,this.stage.hold=null,this.stage.clearActors(),this.panel.remove(),this.sheetEl?.remove()}buildPanel(){let e=this.state,t=(e,t,n)=>`<option value="${e}"${e===n?` selected`:``}>${t}</option>`,n=e=>uT.map(n=>t(n.id,n.name,e)).join(``),r=(e,n)=>ET.map(r=>t(r,dT(e).pieceNames[r],n)).join(``);this.panel.innerHTML=`
      <div class="kf-title">Showroom</div>
      <label>Set<select data-k="set">${n(e.set)}</select></label>
      <label>Piece<select data-k="piece">${r(e.set,e.piece)}</select></label>
      <label>Animation<select data-k="clip">${eE.map(n=>t(n,n,e.clip)).join(``)}</select></label>
      <div class="kf-sub">Opponent (attack: the victim, death: the killer)</div>
      <label>Set<select data-k="vsSet">${n(e.vsSet)}</select></label>
      <label>Piece<select data-k="vsPiece">${r(e.vsSet,e.vsPiece)}</select></label>
      <div class="kf-row">
        <button data-a="play">Pause</button>
        <button data-a="restart">Restart</button>
        <select data-k="speed">${[.1,.25,.5,1,2].map(n=>t(String(n),n+`×`,String(e.speed))).join(``)}</select>
      </div>
      <input type="range" min="0" max="1000" value="0" data-a="scrub" />
      <div class="kf-time"></div>
      <div class="kf-row"><button data-a="sheet">Contact sheet</button><button data-a="exit">Back to menu</button></div>
    `,this.scrub=this.panel.querySelector(`[data-a="scrub"]`),this.timeLabel=this.panel.querySelector(`.kf-time`),this.playBtn=this.panel.querySelector(`[data-a="play"]`),this.panel.querySelectorAll(`select`).forEach(e=>e.addEventListener(`change`,()=>{let t=e.dataset.k;this.state[t]=t===`speed`?Number(e.value):e.value,t!==`speed`&&(this.state.t=0,this.buildPanel(),this.rebuild())})),this.playBtn.addEventListener(`click`,()=>this.setPlaying(!this.state.playing)),this.panel.querySelector(`[data-a="restart"]`).addEventListener(`click`,()=>{this.state.t=0,this.setPlaying(!0)}),this.scrub.addEventListener(`input`,()=>{this.setPlaying(!1),this.state.t=Number(this.scrub.value)/1e3*this.duration}),this.panel.querySelector(`[data-a="sheet"]`).addEventListener(`click`,()=>this.sheet()),this.panel.querySelector(`[data-a="exit"]`).addEventListener(`click`,()=>this.onExit()),this.playBtn.textContent=this.state.playing?`Pause`:`Play`}setPlaying(e){this.state.playing=e,this.playBtn.textContent=e?`Pause`:`Play`}show(e){let{az:t,el:n,dist:r,...i}=e,a=Object.keys(i).some(e=>e!==`t`&&e!==`playing`&&e!==`speed`&&this.state[e]!==i[e]);Object.assign(this.state,i),a&&(i.t===void 0&&(this.state.t=0),this.buildPanel(),this.rebuild()),(t!==void 0||n!==void 0||r!==void 0)&&this.stage.rig.setView(t??this.stage.rig.az,n??this.stage.rig.el,r??this.stage.rig.dist,!0),this.setPlaying(this.state.playing)}rebuild(){let e=this.state,t=this.stage;t.clearActors(),t.hold=null;let n=`${e.set}|${e.vsSet}`;n!==this.arenaKey&&(this.arenaKey=n,t.setArena([dT(e.set).arena,dT(e.vsSet).arena])),t.arena.marks.clear(),t.arena.setMoveColor(new V(dT(e.set).palette(0).glow));let r=+(e.set===e.vsSet),i=new z,a=7.5;if(this.seq=null,this.duration=8,e.clip===`lineup`)[`r`,`n`,`b`,`q`,`k`,`p`].forEach((n,i)=>{wT(t,e.set,n,`w`,n6(1+i,2)),wT(t,e.vsSet,n,`b`,n6(1+i,5),r)}),i.set(0,.7,0),a=13;else if(e.clip===`roster`)[`p`,`n`,`b`,`q`,`k`,`r`].forEach((n,r)=>wT(t,e.set,n,`w`,n6(1+r,3))),i.set(0,.85,.5),a=9;else if(e.clip===`idle`||e.clip===`selected`||e.clip===`threat`){let n=this.subject=wT(t,e.set,e.piece,`w`,n6(3,3));i.copy(n.home).setY(n.height*.55),a=4.2+n.height*1.6,e.clip!==`idle`&&(this.seq=CT(t,n,e.clip),this.duration=e.clip===`selected`?3:this.seq.duration,e.clip===`selected`&&(this.seq.duration=3))}else if(e.clip===`move`){let[n,r]=tE[e.piece],o=this.subject=wT(t,e.set,e.piece,`w`,n),s=w2(n),c=w2(r),l=yT(t,o,s,c);this.seq={...l,duration:l.duration+.6,apply:(e,t)=>e<l.duration?l.apply(e,t):o.place(c)},this.duration=this.seq.duration,i.copy(s).lerp(c,.5).setY(.7),a=9}else if(e.clip===`promotion`){let n=n6(3,4),r=wT(t,e.set,`p`,`w`,n),o=this.subject=wT(t,e.set,e.piece===`p`||e.piece===`k`?`q`:e.piece,`w`,n);this.seq=ST(t,r,o,w2(n));let s=this.seq;this.seq={...s,duration:s.duration+.8,apply:(e,t)=>{e<s.duration?s.apply(e,t):r.root.visible=!1}},this.duration=this.seq.duration,i.copy(o.home).setY(.9),a=8}else{let n=e.clip===`attack`,o=n?e.piece:e.vsPiece,s=n?e.vsPiece:e.piece,c=n?e.set:e.vsSet,l=n?e.vsSet:e.set,[u,d]=tE[o],f=wT(t,c,o,`w`,u,n?0:r),p=wT(t,l,s,`b`,d,n?r:0);this.subject=n?f:p;let m=w2(u),h=w2(d),g=s===`k`?m:h,_=xT(t,f,p,m,g,h,{finale:s===`k`});this.seq={..._,duration:_.duration+.8,apply:(e,t)=>{e<_.duration?_.apply(e,t):(f.place(g),p.root.visible=!1)},camera:e=>e<_.duration?_.camera?.(e)??null:null},this.duration=this.seq.duration,i.copy(m).lerp(h,n?.5:.85).setY(.8),a=n?10.5:8}t.rig.setTarget(i.x,i.y,i.z,!0),t.rig.setView(Math.PI-.5,.36,a,!0)}step(e){let t=this.state;if(t.playing){let n=this.seq?.rate?.(t.t)??1;t.t+=e*n*t.speed,t.t>this.duration+(this.seq?.4:0)&&(t.t=0)}let n=Math.min(t.t,this.duration);this.stage.time=n+3,this.stage.hold=this.seq?{seq:this.seq,t:n}:null,document.activeElement!==this.scrub&&(this.scrub.value=String(n/this.duration*1e3)),this.timeLabel.textContent=`${n.toFixed(2)}s / ${this.duration.toFixed(2)}s`}sheet(e={}){let t=e.frames??8,n=e.cols??4,r=Math.ceil(t/n),i=e.t0??0,a=e.t1??this.duration,o=this.state.playing;this.setPlaying(!1);let s=this.stage.renderer.canvas,c=document.createElement(`canvas`),l=Math.min(2400,window.innerWidth*2),u=Math.floor(l/n),d=Math.floor(u*(s.height/s.width));c.width=u*n,c.height=d*r;let f=c.getContext(`2d`),p=this.state.t;for(let e=0;e<t;e++){this.state.t=t===1?i:i+(a-i)*e/(t-1),this.stage.frame(1/60);let r=e%n*u,o=Math.floor(e/n)*d;f.drawImage(s,r,o,u,d),f.fillStyle=`rgba(0,0,0,0.6)`,f.fillRect(r,o,96,30),f.fillStyle=`#fff`,f.font=`20px ui-monospace, monospace`,f.fillText(this.state.t.toFixed(2)+`s`,r+8,o+22)}return this.state.t=p,this.setPlaying(o),this.sheetEl?.remove(),c.className=`kf-sheet`,c.addEventListener(`click`,()=>c.remove()),this.root.appendChild(c),this.sheetEl=c,`${t} frames from ${i.toFixed(2)}s to ${a.toFixed(2)}s`}clearSheet(){this.sheetEl?.remove(),this.sheetEl=null}},rE={p:`♟`,n:`♞`,b:`♝`,r:`♜`,q:`♛`,k:`♚`},iE=[`q`,`r`,`b`,`n`,`p`];function aE(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r}var oE=class{match;settings;events;root=aE(`div`,`kf-hud`);turn=aE(`div`,`kf-turn`);moves=aE(`div`,`kf-moves`);lost={w:aE(`div`,`kf-lost`),b:aE(`div`,`kf-lost`)};undoBtn=aE(`button`,``,`Undo`);skipBtn=aE(`button`,`kf-skip`,`Skip ▸▸ <span>space</span>`);modal=aE(`div`,`kf-modal`);settingsEl=aE(`div`,`kf-panel kf-settings`);constructor(e,t,n,r){this.match=t,this.settings=n,this.events=r;let i=aE(`div`,`kf-top`);i.append(this.turn);let a=aE(`div`,`kf-panel kf-side`),o=aE(`div`,`kf-names`);for(let e of[`w`,`b`]){let n=dT(t.sets[e]),r=n.palette(t.variant[e]),i=aE(`div`,`kf-name`,`<i style="background:${r.glow};box-shadow:0 0 12px ${r.glow}"></i><b>${e===`w`?`White`:`Black`}</b><span>${n.name}</span>`);o.append(i,this.lost[e===`w`?`b`:`w`])}a.append(o,aE(`div`,`kf-title`,`Moves`),this.moves);let s=aE(`div`,`kf-bar`),c=(e,t)=>{let n=aE(`button`,``,e);return n.addEventListener(`click`,t),s.append(n),n};this.undoBtn.addEventListener(`click`,()=>r.undo()),s.append(this.undoBtn),c(`Settings`,()=>this.settingsEl.classList.toggle(`open`)),c(`Showroom`,()=>r.showroom()),c(`Menu`,()=>r.menu()),this.skipBtn.addEventListener(`click`,()=>r.skip()),this.buildSettings(),this.root.append(i,a,s,this.settingsEl,this.skipBtn,this.modal),e.append(this.root),this.update()}dispose(){this.root.remove()}buildSettings(){let e=this.settings,t=(t,n,r)=>`<div class="kf-set"><span>${t}</span><div class="kf-seg" data-k="${n}">${r.map(([t,r])=>`<button data-v="${t}" class="${String(e[n])===t?`on`:``}">${r}</button>`).join(``)}</div></div>`;this.settingsEl.innerHTML=`<div class="kf-title">Settings</div>`+t(`Fight animations`,`anim`,[[`full`,`Full`],[`fast`,`Fast`],[`off`,`Off`]])+t(`Graphics`,`quality`,[[`auto`,`Auto`],[`high`,`High`],[`medium`,`Medium`],[`low`,`Low`]])+t(`Turn the board each move`,`turnBoard`,[[`true`,`On`],[`false`,`Off`]])+`<div class="kf-set"><span>Volume</span><input type="range" min="0" max="100" value="${Math.round(e.volume*100)}" /></div><div class="kf-hint">Drag to orbit, scroll to zoom, right-drag to pan.</div>`,this.settingsEl.querySelectorAll(`.kf-seg`).forEach(e=>{e.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;let r=e.dataset.k,i=n.dataset.v;this.settings[r]=r===`turnBoard`?i===`true`:i,e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===n)),this.events.settings(this.settings)})}),this.settingsEl.querySelector(`input`).addEventListener(`input`,e=>{this.settings.volume=Number(e.target.value)/100,this.events.settings(this.settings)})}update(){let e=this.match,t=e.status(),n=dT(e.sets[t.turn]),r=n.palette(e.variant[t.turn]),i=`${n.name} to move`;t.checkmate?i=`Checkmate. ${dT(e.sets[t.winner]).name} wins`:t.draw?i=`Draw: ${{stalemate:`stalemate`,threefold:`threefold repetition`,"fifty-move":`fifty-move rule`,insufficient:`insufficient material`}[t.draw]}`:t.check&&(i=`${n.name} is in check`),this.turn.innerHTML=`<i style="background:${r.glow};box-shadow:0 0 14px ${r.glow}"></i>${i}`,this.turn.classList.toggle(`check`,t.check&&!t.checkmate);let a=e.game.history,o=``;for(let e=0;e<a.length;e+=2)o+=`<div><span>${e/2+1}.</span><b>${a[e].san}</b><b>${a[e+1]?.san??``}</b></div>`;this.moves.innerHTML=o||`<em>No moves yet</em>`,this.moves.scrollTop=this.moves.scrollHeight;for(let t of[`w`,`b`]){let n=dT(e.sets[t]).palette(e.variant[t]),r=[...e.lost[t]].sort((e,t)=>iE.indexOf(e)-iE.indexOf(t));this.lost[t].innerHTML=r.map(e=>`<span style="color:${n.glow}">${rE[e]}</span>`).join(``)}this.undoBtn.disabled=!e.canUndo(),!e.over&&this.modal.dataset.kind===`over`&&this.modal.classList.remove(`open`)}tick(e){this.skipBtn.classList.toggle(`show`,e),this.undoBtn.disabled=!this.match.canUndo()}choosePromotion(e,t){let n=dT(t);return new Promise(e=>{this.modal.innerHTML=`<div class="kf-panel kf-dialog"><div class="kf-title">Promote to</div><div class="kf-choices">${[`q`,`r`,`b`,`n`].map(e=>`<button data-p="${e}"><span>${rE[e]}</span>${n.pieceNames[e]}</button>`).join(``)}</div></div>`,this.modal.dataset.kind=`promo`,this.modal.classList.add(`open`),this.modal.onclick=t=>{let n=t.target.closest(`button`);n&&(this.modal.classList.remove(`open`),this.modal.onclick=null,e(n.dataset.p))}})}gameOver(e){let t=this.match,n=e.checkmate?`Checkmate`:`Draw`,r=e.checkmate?`${dT(t.sets[e.winner]).name} takes the board.`:{stalemate:`Stalemate: no legal move, and no check.`,threefold:`The same position, three times.`,"fifty-move":`Fifty moves without a capture or a pawn move.`,insufficient:`Neither side has enough left to mate.`}[e.draw];this.modal.innerHTML=`<div class="kf-panel kf-dialog kf-over"><h1>${n}</h1><p>${r}</p><div class="kf-row"><button data-a="rematch">Rematch</button><button data-a="undo">Take back</button><button data-a="menu">Menu</button></div></div>`,this.modal.dataset.kind=`over`,this.modal.classList.add(`open`),this.modal.onclick=e=>{let t=e.target.closest(`button`);t&&(this.modal.classList.remove(`open`),this.modal.onclick=null,t.dataset.a===`rematch`?this.events.rematch():t.dataset.a===`undo`?this.events.undo():this.events.menu())}}},sE=class{stage;onStart;onShowroom;root=document.createElement(`div`);choice;tick;key=``;constructor(e,t,n,r,i){this.stage=t,this.onStart=r,this.onShowroom=i,this.choice={...n},this.root.className=`kf-menu`,e.append(this.root),t.manual=!1,t.hold=null,this.tick=e=>{t.rig.setView(t.rig.az+e*.12,.34,11.5)},t.onTick.push(this.tick),this.render(),this.preview()}dispose(){let e=this.stage.onTick.indexOf(this.tick);e>=0&&this.stage.onTick.splice(e,1),this.root.remove(),this.stage.clearActors()}render(){let e=e=>{let t=dT(this.choice[e]),n=e===`black`&&this.choice.white===this.choice.black,r=t.palette(+!!n);return`<div class="kf-panel kf-pick" data-side="${e}">
        <div class="kf-title">${e===`white`?`White · moves first`:`Black`}</div>
        <div class="kf-carousel"><button data-d="-1">‹</button><h2>${t.name}</h2><button data-d="1">›</button></div>
        <div class="kf-tag">${t.tagline}</div>
        <p>${t.description}</p>
        <div class="kf-swatches"><i style="background:${r.primary}"></i><i style="background:${r.secondary}"></i><i style="background:${r.glow};box-shadow:0 0 14px ${r.glow}"></i>${n?`<span>Mirror match: alternate colours</span>`:``}</div>
        <div class="kf-roster">${[`k`,`q`,`r`,`b`,`n`,`p`].map(e=>`<span>${t.pieceNames[e]}</span>`).join(``)}</div>
      </div>`};this.root.innerHTML=`<div class="kf-logo"><h1>KINGFALL</h1><span>chess, fought</span></div>
      <div class="kf-picks">${e(`white`)}${e(`black`)}</div>
      <div class="kf-start"><button class="kf-primary" data-a="start">Begin</button><button data-a="showroom">Showroom</button></div>`,this.root.querySelectorAll(`.kf-pick`).forEach(e=>{e.querySelectorAll(`button[data-d]`).forEach(t=>t.addEventListener(`click`,()=>{let n=e.dataset.side,r=uT.findIndex(e=>e.id===this.choice[n]);this.choice[n]=uT[(r+Number(t.dataset.d)+uT.length)%uT.length].id,this.render(),this.preview()}))}),this.root.querySelector(`[data-a="start"]`).addEventListener(`click`,()=>this.onStart({...this.choice})),this.root.querySelector(`[data-a="showroom"]`).addEventListener(`click`,()=>this.onShowroom())}preview(){let e=`${this.choice.white}|${this.choice.black}`;if(e===this.key)return;this.key=e;let t=this.stage;t.clearActors(),t.setArena([dT(this.choice.white).arena,dT(this.choice.black).arena]);let n=+(this.choice.white===this.choice.black);for(let[e,r]of[[`r`,1],[`n`,2],[`q`,3],[`k`,4],[`b`,5],[`p`,6]])wT(t,this.choice.white,e,`w`,n6(r,2)),wT(t,this.choice.black,e,`b`,n6(7-r,5),n);t.rig.setTarget(0,.9,0,!0)}},cE=document.getElementById(`stage`),lE=document.getElementById(`ui`),uE=new T3(cE),dE=`kingfall.settings.v2`,fE={anim:`full`,quality:matchMedia(`(pointer: coarse)`).matches?`medium`:`high`,volume:.7,turnBoard:!0,...function(){try{return JSON.parse(localStorage.getItem(dE)??`{}`)}catch{return{}}}()},pE={white:uT[0].id,black:uT[Math.min(1,uT.length-1)].id},mE=null,hE=null,gE=null,_E=null,vE=`high`;function yE(){try{localStorage.setItem(dE,JSON.stringify(fE))}catch{}e.setVolume(fE.volume),uE.setQuality(fE.quality===`auto`?vE:fE.quality),hE&&(hE.setAnim(fE.anim),hE.turnBoard=fE.turnBoard)}function bE(){mE?.dispose(),gE?.dispose(),hE?.dispose(),_E?.dispose(),mE=gE=hE=_E=null,uE.speed=1,uE.fastCinematics=!1}function xE(){bE(),mE=new sE(lE,uE,pE,SE,CE)}function SE(t,n){bE(),pE=t,e.resume();let r=hE=new TT(uE,{onChange:()=>gE?.update(),choosePromotion:(e,t)=>gE.choosePromotion(e,t),onGameOver:e=>gE?.gameOver(e)},{white:t.white,black:t.black,fen:n});gE=new oE(lE,r,fE,{undo:()=>r.undo(),menu:xE,rematch:()=>SE(pE),showroom:CE,skip:()=>uE.skip(),settings:yE}),yE()}function CE(){bE(),_E=new nE(uE,lE,xE)}window.addEventListener(`keydown`,e=>{e.code===`Space`||e.code===`Escape`?uE.inCinematic&&(uE.skip(),e.preventDefault()):(e.metaKey||e.ctrlKey)&&e.code===`KeyZ`&&hE?.undo()}),window.addEventListener(`pointerdown`,()=>e.resume(),{once:!0});var wE=0;uE.onFrame.push(e=>{gE?.tick(uE.inCinematic),fE.quality===`auto`&&!document.hidden&&document.hasFocus()&&(wE=uE.frameMs>21?wE+e:Math.max(0,wE-e*2))>3&&vE!==`low`&&(vE=vE===`high`?`medium`:`low`,wE=0,uE.setQuality(vE))});var TE=new URLSearchParams(location.search);yE(),TE.has(`showroom`)?CE():TE.has(`play`)?SE(pE,TE.get(`fen`)??void 0):xE(),uE.start(),window.__kf={stage:uE,get showroom(){return _E},get match(){return hE},start:SE};