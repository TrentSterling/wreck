var Y1=Object.defineProperty;var h=(i,t)=>Y1(i,"name",{value:t,configurable:!0});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cp=0,tu=1,Rp=2;var Vr=1,Pp=2,Uo=3,hs=0,Yn=1,mn=2,zi=0,lr=1,Gr=2,eu=3,nu=4,Ip=5;var Hr=100,Lp=101,Dp=102,Up=103,Np=104,Fp=200,Op=201,kp=202,zp=203,iu=204,su=205,Bp=206,Vp=207,Gp=208,Hp=209,Wp=210,Xp=211,qp=212,Yp=213,Zp=214,nc=0,ic=1,sc=2,_o=3,rc=4,oc=5,ac=6,lc=7,Ga=0,Oc=1,Kp=2,fs=0,ru=1,ou=2,au=3,lu=4,cu=5,hu=6,fu=7;var uu=300,Wr=301,No=302,kc=303,zc=304,dn=1e3,Fi=1001,cc=1002,Bn=1003,$p=1004;var Ha=1005;var We=1006,Bc=1007;var cn=1008;var di=1009,du=1010,pu=1011,Fo=1012,Vc=1013,Ci=1014,hi=1015,es=1016,Gc=1017,Hc=1018,Xr=1020,mu=35902,gu=35899,xu=1021,vu=1022,ei=1023,Ps=1026,Ds=1027,us=1028,Wc=1029,cr=1030,Xc=1031;var qc=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Yc=35840,Zc=35841,Kc=35842,$c=35843,jc=36196,Jc=37492,Qc=37496,th=37488,eh=37489,Za=37490,nh=37491,ih=37808,sh=37809,rh=37810,oh=37811,ah=37812,lh=37813,ch=37814,hh=37815,fh=37816,uh=37817,dh=37818,ph=37819,mh=37820,gh=37821,xh=36492,vh=36494,yh=36495,_h=36283,Mh=36284,Ka=36285,bh=36286;var pa=2300,hc=2301,tc=2302,Hf=2303,Wf=2400,Xf=2401,qf=2402;var jp=3200,yu=3201;var Oo=0,Jp=1,Us="",sn="srgb",ma="srgb-linear",ga="linear",qe="srgb";var ec=7680;var Qp=519,t0=512,e0=513,n0=514,_u=515,i0=516,s0=517,Mu=518,bu=519,Su=35044,Be=35048;var wu="300 es",Oi=2e3,Mo=2001;function Z1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}h(Z1,"arrayNeedsUint32");function K1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}h(K1,"isTypedArray");function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}h(xa,"createElementNS");function r0(){let i=xa("canvas");return i.style.display="block",i}h(r0,"createCanvasElement");var Xd={},bo=null;function va(...i){let t="THREE."+i.shift();bo?bo("log",t,...i):console.log(t,...i)}h(va,"log");function o0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}h(o0,"enhanceLogMessage");function ve(...i){i=o0(i);let t="THREE."+i.shift();if(bo)bo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}h(ve,"warn");function Me(...i){i=o0(i);let t="THREE."+i.shift();if(bo)bo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}h(Me,"error");function ha(...i){let t=i.join(" ");t in Xd||(Xd[t]=!0,ve(...i))}h(ha,"warnOnce");function a0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}h(r,"probe"),setTimeout(r,e)})}h(a0,"probeAsync");var l0={[nc]:nc,[sc]:ac,[rc]:rc,[_o]:oc,[ic]:ic,[ac]:sc,[lc]:lc,[oc]:_o},ls=class{static{h(this,"EventDispatcher")}addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,vo=Math.PI/180,So=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}h(hr,"generateUUID");function Pe(i,t,e){return Math.max(t,Math.min(e,i))}h(Pe,"clamp");function Tu(i,t){return(i%t+t)%t}h(Tu,"euclideanModulo");function $1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}h($1,"mapLinear");function j1(i,t,e){return i!==t?(e-i)/(t-i):0}h(j1,"inverseLerp");function fa(i,t,e){return(1-e)*i+e*t}h(fa,"lerp");function J1(i,t,e,n){return fa(i,t,1-Math.exp(-e*n))}h(J1,"damp");function Q1(i,t=1){return t-Math.abs(Tu(i,t*2)-t)}h(Q1,"pingpong");function tg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}h(tg,"smoothstep");function eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}h(eg,"smootherstep");function ng(i,t){return i+Math.floor(Math.random()*(t-i+1))}h(ng,"randInt");function ig(i,t){return i+Math.random()*(t-i)}h(ig,"randFloat");function sg(i){return i*(.5-Math.random())}h(sg,"randFloatSpread");function rg(i){i!==void 0&&(qd=i);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}h(rg,"seededRandom");function og(i){return i*vo}h(og,"degToRad");function ag(i){return i*So}h(ag,"radToDeg");function lg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}h(lg,"isPowerOfTwo");function cg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}h(cg,"ceilPowerOfTwo");function Au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}h(Au,"floorPowerOfTwo");function hg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),m=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),u=r((n-t)/2),M=o((n-t)/2);switch(s){case"XYX":i.set(a*m,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*m,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*m,a*l);break;case"XZX":i.set(a*m,c*M,c*u,a*l);break;case"YXY":i.set(c*u,a*m,c*M,a*l);break;case"ZYZ":i.set(c*M,c*u,a*m,a*l);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}h(hg,"setQuaternionFromProperEuler");function Sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}h(Sh,"getNormalizationScale");function Eu(i,t){if(t.constructor===Float32Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}h(Eu,"denormalize");function Cu(i,t){if(t.constructor===Float32Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}h(Cu,"normalize");var wh={DEG2RAD:vo,RAD2DEG:So,generateUUID:hr,clamp:Pe,euclideanModulo:Tu,mapLinear:$1,inverseLerp:j1,lerp:fa,damp:J1,pingpong:Q1,smoothstep:tg,smootherstep:eg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:rg,degToRad:og,radToDeg:ag,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:Au,setQuaternionFromProperEuler:hg,normalize:Cu,denormalize:Eu},oe=class{static{h(this,"Vector2")}static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class{static{h(this,"Quaternion")}constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],m=n[s+2],f=n[s+3],p=r[o+0],u=r[o+1],M=r[o+2],b=r[o+3];if(f!==b||c!==p||l!==u||m!==M){let d=c*p+l*u+m*M+f*b;d<0&&(p=-p,u=-u,M=-M,b=-b,d=-d);let g=1-a;if(d<.9995){let x=Math.acos(d),v=Math.sin(x);g=Math.sin(g*x)/v,a=Math.sin(a*x)/v,c=c*g+p*a,l=l*g+u*a,m=m*g+M*a,f=f*g+b*a}else{c=c*g+p*a,l=l*g+u*a,m=m*g+M*a,f=f*g+b*a;let x=1/Math.sqrt(c*c+l*l+m*m+f*f);c*=x,l*=x,m*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=m,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],m=n[s+3],f=r[o],p=r[o+1],u=r[o+2],M=r[o+3];return t[e]=a*M+m*f+c*u-l*p,t[e+1]=c*M+m*p+l*f-a*u,t[e+2]=l*M+m*u+a*p-c*f,t[e+3]=m*M-a*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),m=a(s/2),f=a(r/2),p=c(n/2),u=c(s/2),M=c(r/2);switch(o){case"XYZ":this._x=p*m*f+l*u*M,this._y=l*u*f-p*m*M,this._z=l*m*M+p*u*f,this._w=l*m*f-p*u*M;break;case"YXZ":this._x=p*m*f+l*u*M,this._y=l*u*f-p*m*M,this._z=l*m*M-p*u*f,this._w=l*m*f+p*u*M;break;case"ZXY":this._x=p*m*f-l*u*M,this._y=l*u*f+p*m*M,this._z=l*m*M+p*u*f,this._w=l*m*f-p*u*M;break;case"ZYX":this._x=p*m*f-l*u*M,this._y=l*u*f+p*m*M,this._z=l*m*M-p*u*f,this._w=l*m*f+p*u*M;break;case"YZX":this._x=p*m*f+l*u*M,this._y=l*u*f+p*m*M,this._z=l*m*M-p*u*f,this._w=l*m*f-p*u*M;break;case"XZY":this._x=p*m*f-l*u*M,this._y=l*u*f-p*m*M,this._z=l*m*M+p*u*f,this._w=l*m*f+p*u*M;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],m=e[6],f=e[10],p=n+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(m-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(m-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+m)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+m)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,m=e._w;return this._x=n*m+o*a+s*l-r*c,this._y=s*m+o*c+r*a-n*l,this._z=r*m+o*l+n*c-s*a,this._w=o*m-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),m=Math.sin(l);c=Math.sin(c*l)/m,e=Math.sin(e*l)/m,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{h(this,"Vector3")}static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),m=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*m,this.y=n+c*m+a*l-r*f,this.z=s+c*f+r*m-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vf.copy(this).projectOnVector(t),this.sub(vf)}reflect(t){return this.sub(vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new j,Yd=new we,be=class{static{h(this,"Matrix3")}static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let m=this.elements;return m[0]=t,m[1]=s,m[2]=a,m[3]=e,m[4]=r,m[5]=c,m[6]=n,m[7]=o,m[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],m=n[4],f=n[7],p=n[2],u=n[5],M=n[8],b=s[0],d=s[3],g=s[6],x=s[1],v=s[4],S=s[7],w=s[2],y=s[5],_=s[8];return r[0]=o*b+a*x+c*w,r[3]=o*d+a*v+c*y,r[6]=o*g+a*S+c*_,r[1]=l*b+m*x+f*w,r[4]=l*d+m*v+f*y,r[7]=l*g+m*S+f*_,r[2]=p*b+u*x+M*w,r[5]=p*d+u*v+M*y,r[8]=p*g+u*S+M*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],m=t[8];return e*o*m-e*a*l-n*r*m+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],m=t[8],f=m*o-a*l,p=a*c-m*r,u=l*r-o*c,M=e*f+n*p+s*u;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/M;return t[0]=f*b,t[1]=(s*l-m*n)*b,t[2]=(a*n-s*o)*b,t[3]=p*b,t[4]=(m*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=u*b,t[7]=(n*c-l*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yf.makeScale(t,e)),this}rotate(t){return ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yf.makeRotation(-t)),this}translate(t,e){return ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yf=new be,Zd=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let i={enabled:!0,workingColorSpace:ma,spaces:{},convert:h(function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qe&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qe&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},"convert"),workingToColorSpace:h(function(s,r){return this.convert(s,this.workingColorSpace,r)},"workingToColorSpace"),colorSpaceToWorking:h(function(s,r){return this.convert(s,r,this.workingColorSpace)},"colorSpaceToWorking"),getPrimaries:h(function(s){return this.spaces[s].primaries},"getPrimaries"),getTransfer:h(function(s){return s===Us?ga:this.spaces[s].transfer},"getTransfer"),getToneMappingMode:h(function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},"getToneMappingMode"),getLuminanceCoefficients:h(function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},"getLuminanceCoefficients"),define:h(function(s){Object.assign(this.spaces,s)},"define"),_getMatrix:h(function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},"_getMatrix"),_getDrawingBufferColorSpace:h(function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},"_getDrawingBufferColorSpace"),_getUnpackColorSpace:h(function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},"_getUnpackColorSpace")},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ma]:{primaries:t,whitePoint:n,transfer:ga,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:qe,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}h(fg,"createColorManagement");var Ne=fg();function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}h(Rs,"SRGBToLinear");function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}h(yo,"LinearToSRGB");var io,fc=class{static{h(this,"ImageUtils")}static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{io===void 0&&(io=xa("canvas")),io.width=t.width,io.height=t.height;let s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rs(e[n]/255)*255):e[n]=Rs(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ug=0,wo=class{static{h(this,"TextureSource")}constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_f(s[o].image)):r.push(_f(s[o]))}else r=_f(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _f(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}h(_f,"serializeImage");var dg=0,Mf=new j,ci=class i extends ls{static{h(this,"Texture")}constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=We,o=cn,a=ei,c=di,l=i.DEFAULT_ANISOTROPY,m=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=hr(),this.name="",this.source=new wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=uu;ci.DEFAULT_ANISOTROPY=1;var Ye=class{static{h(this,"Vector4")}static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],m=c[4],f=c[8],p=c[1],u=c[5],M=c[9],b=c[2],d=c[6],g=c[10];if(Math.abs(m-p)<.01&&Math.abs(f-b)<.01&&Math.abs(M-d)<.01){if(Math.abs(m+p)<.1&&Math.abs(f+b)<.1&&Math.abs(M+d)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,S=(u+1)/2,w=(g+1)/2,y=(m+p)/4,_=(f+b)/4,T=(M+d)/4;return v>S&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=y/n,r=_/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((d-M)*(d-M)+(f-b)*(f-b)+(p-m)*(p-m));return Math.abs(x)<.001&&(x=1),this.x=(d-M)/x,this.y=(f-b)/x,this.z=(p-m)/x,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends ls{static{h(this,"RenderTarget")}constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends uc{static{h(this,"WebGLRenderTarget")}constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends ci{static{h(this,"DataArrayTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends ci{static{h(this,"Data3DTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{h(this,"Matrix4")}static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,m,f,p,u,M,b,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,m,f,p,u,M,b,d)}set(t,e,n,s,r,o,a,c,l,m,f,p,u,M,b,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=m,g[10]=f,g[14]=p,g[3]=u,g[7]=M,g[11]=b,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/so.setFromMatrixColumn(t,0).length(),r=1/so.setFromMatrixColumn(t,1).length(),o=1/so.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),m=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*m,u=o*f,M=a*m,b=a*f;e[0]=c*m,e[4]=-c*f,e[8]=l,e[1]=u+M*l,e[5]=p-b*l,e[9]=-a*c,e[2]=b-p*l,e[6]=M+u*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*m,u=c*f,M=l*m,b=l*f;e[0]=p+b*a,e[4]=M*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*m,e[9]=-a,e[2]=u*a-M,e[6]=b+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*m,u=c*f,M=l*m,b=l*f;e[0]=p-b*a,e[4]=-o*f,e[8]=M+u*a,e[1]=u+M*a,e[5]=o*m,e[9]=b-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*m,u=o*f,M=a*m,b=a*f;e[0]=c*m,e[4]=M*l-u,e[8]=p*l+b,e[1]=c*f,e[5]=b*l+p,e[9]=u*l-M,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,u=o*l,M=a*c,b=a*l;e[0]=c*m,e[4]=b-p*f,e[8]=M*f+u,e[1]=f,e[5]=o*m,e[9]=-a*m,e[2]=-l*m,e[6]=u*f+M,e[10]=p-b*f}else if(t.order==="XZY"){let p=o*c,u=o*l,M=a*c,b=a*l;e[0]=c*m,e[4]=-f,e[8]=l*m,e[1]=p*f+b,e[5]=o*m,e[9]=u*f-M,e[2]=M*f-u,e[6]=a*m,e[10]=b*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,n){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),$s.crossVectors(n,wi),$s.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),$s.crossVectors(n,wi)),$s.normalize(),Al.crossVectors(wi,$s),s[0]=$s.x,s[4]=Al.x,s[8]=wi.x,s[1]=$s.y,s[5]=Al.y,s[9]=wi.y,s[2]=$s.z,s[6]=Al.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],m=n[1],f=n[5],p=n[9],u=n[13],M=n[2],b=n[6],d=n[10],g=n[14],x=n[3],v=n[7],S=n[11],w=n[15],y=s[0],_=s[4],T=s[8],A=s[12],E=s[1],L=s[5],P=s[9],B=s[13],N=s[2],U=s[6],F=s[10],k=s[14],J=s[3],G=s[7],Q=s[11],ot=s[15];return r[0]=o*y+a*E+c*N+l*J,r[4]=o*_+a*L+c*U+l*G,r[8]=o*T+a*P+c*F+l*Q,r[12]=o*A+a*B+c*k+l*ot,r[1]=m*y+f*E+p*N+u*J,r[5]=m*_+f*L+p*U+u*G,r[9]=m*T+f*P+p*F+u*Q,r[13]=m*A+f*B+p*k+u*ot,r[2]=M*y+b*E+d*N+g*J,r[6]=M*_+b*L+d*U+g*G,r[10]=M*T+b*P+d*F+g*Q,r[14]=M*A+b*B+d*k+g*ot,r[3]=x*y+v*E+S*N+w*J,r[7]=x*_+v*L+S*U+w*G,r[11]=x*T+v*P+S*F+w*Q,r[15]=x*A+v*B+S*k+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],m=t[2],f=t[6],p=t[10],u=t[14],M=t[3],b=t[7],d=t[11],g=t[15],x=c*u-l*p,v=a*u-l*f,S=a*p-c*f,w=o*u-l*m,y=o*p-c*m,_=o*f-a*m;return e*(b*x-d*v+g*S)-n*(M*x-d*w+g*y)+s*(M*v-b*w+g*_)-r*(M*S-b*y+d*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],m=t[10];return e*(o*m-a*l)-n*(r*m-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],m=t[8],f=t[9],p=t[10],u=t[11],M=t[12],b=t[13],d=t[14],g=t[15],x=e*a-n*o,v=e*c-s*o,S=e*l-r*o,w=n*c-s*a,y=n*l-r*a,_=s*l-r*c,T=m*b-f*M,A=m*d-p*M,E=m*g-u*M,L=f*d-p*b,P=f*g-u*b,B=p*g-u*d,N=x*B-v*P+S*L+w*E-y*A+_*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(a*B-c*P+l*L)*U,t[1]=(s*P-n*B-r*L)*U,t[2]=(b*_-d*y+g*w)*U,t[3]=(p*y-f*_-u*w)*U,t[4]=(c*E-o*B-l*A)*U,t[5]=(e*B-s*E+r*A)*U,t[6]=(d*S-M*_-g*v)*U,t[7]=(m*_-p*S+u*v)*U,t[8]=(o*P-a*E+l*T)*U,t[9]=(n*E-e*P-r*T)*U,t[10]=(M*y-b*S+g*x)*U,t[11]=(f*S-m*y-u*x)*U,t[12]=(a*A-o*L-c*T)*U,t[13]=(e*L-n*A+s*T)*U,t[14]=(b*v-M*w-d*x)*U,t[15]=(m*w-f*v+p*x)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,m=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,m*a+n,m*c-s*o,0,l*c-s*a,m*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,m=o+o,f=a+a,p=r*l,u=r*m,M=r*f,b=o*m,d=o*f,g=a*f,x=c*l,v=c*m,S=c*f,w=n.x,y=n.y,_=n.z;return s[0]=(1-(b+g))*w,s[1]=(u+S)*w,s[2]=(M-v)*w,s[3]=0,s[4]=(u-S)*y,s[5]=(1-(p+g))*y,s[6]=(d+x)*y,s[7]=0,s[8]=(M+v)*_,s[9]=(d-x)*_,s[10]=(1-(p+b))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=so.set(s[0],s[1],s[2]).length(),a=so.set(s[4],s[5],s[6]).length(),c=so.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qi.copy(this);let l=1/o,m=1/a,f=1/c;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=m,qi.elements[5]*=m,qi.elements[6]*=m,qi.elements[8]*=f,qi.elements[9]*=f,qi.elements[10]*=f,e.setFromRotationMatrix(qi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Oi,c=!1){let l=this.elements,m=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),M,b;if(c)M=r/(o-r),b=o*r/(o-r);else if(a===Oi)M=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Mo)M=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=m,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=M,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Oi,c=!1){let l=this.elements,m=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),u=-(n+s)/(n-s),M,b;if(c)M=1/(o-r),b=o/(o-r);else if(a===Oi)M=-2/(o-r),b=-(o+r)/(o-r);else if(a===Mo)M=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=m,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=M,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},so=new j,qi=new he,pg=new j(0,0,0),mg=new j(1,1,1),$s=new j,Al=new j,wi=new j,$d=new he,jd=new we,yn=class i{static{h(this,"Euler")}constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],m=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-m,u),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jd.setFromEuler(this),this.setFromQuaternion(jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ya=class{static{h(this,"Layers")}constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,Jd=new j,ro=new we,Ss=new he,El=new j,na=new j,xg=new j,vg=new we,Qd=new j(1,0,0),tp=new j(0,1,0),ep=new j(0,0,1),np={type:"added"},yg={type:"removed"},oo={type:"childadded",child:null},bf={type:"childremoved",child:null},Xn=class i extends ls{static{h(this,"Object3D")}constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new yn,n=new we,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}h(r,"onRotationChange");function o(){e.setFromQuaternion(n,void 0,!1)}h(o,"onQuaternionChange"),e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new be}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.multiply(ro),this}rotateOnWorldAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.premultiply(ro),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tp,t)}rotateZ(t){return this.rotateOnAxis(ep,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tp,t)}translateZ(t){return this.translateOnAxis(ep,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?El.copy(t):El.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(na,El,this.up):Ss.lookAt(El,na,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),ro.setFromRotationMatrix(Ss),this.quaternion.premultiply(ro.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(np),oo.child=t,this.dispatchEvent(oo),oo.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yg),bf.child=t,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(np),oo.child=t,this.dispatchEvent(oo),oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(h(r,"serialize"),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,m=c.length;l<m;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),m=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),M=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),m.length>0&&(n.images=m),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(a){let c=[];for(let l in a){let m=a[l];delete m.metadata,c.push(m)}return c}h(o,"extractFromCache")}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xn.DEFAULT_UP=new j(0,1,0);Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=class extends Xn{static{h(this,"Group")}constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},Ao=class{static{h(this,"WebXRController")}constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let d=e.getJointPose(b,n),g=this._getHandJoint(l,b);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let m=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=m.position.distanceTo(f.position),u=.02,M=.005;l.inputState.pinching&&p>u+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},js={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Sf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}h(Sf,"hue2rgb");var jt=class{static{h(this,"Color")}constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=Tu(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sf(o,r,t+1/3),this.g=Sf(o,r,t),this.b=Sf(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}h(n,"handleAlpha");let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=c0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Ne.workingToColorSpace(Qn.copy(this),t),Math.round(Pe(Qn.r*255,0,255))*65536+Math.round(Pe(Qn.g*255,0,255))*256+Math.round(Pe(Qn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Qn.copy(this),e);let n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,m=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=m<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=m,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=sn){Ne.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,n=Qn.g,s=Qn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(js),this.setHSL(js.h+t,js.s+e,js.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(js),t.getHSL(Cl);let n=fa(js.h,Cl.h,e),s=fa(js.s,Cl.s,e),r=fa(js.l,Cl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new jt;jt.NAMES=c0;var Lr=class i{static{h(this,"FogExp2")}constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Dr=class extends Xn{static{h(this,"Scene")}constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new j,ws=new j,wf=new j,Ts=new j,ao=new j,lo=new j,ip=new j,Tf=new j,Af=new j,Ef=new j,Cf=new Ye,Rf=new Ye,Pf=new Ye,Cs=class i{static{h(this,"Triangle")}constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yi.subVectors(s,e),ws.subVectors(n,e),wf.subVectors(t,e);let o=Yi.dot(Yi),a=Yi.dot(ws),c=Yi.dot(wf),l=ws.dot(ws),m=ws.dot(wf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(l*c-a*m)*p,M=(o*m-a*c)*p;return r.set(1-u-M,M,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ts.x),c.addScaledVector(o,Ts.y),c.addScaledVector(a,Ts.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cf.setScalar(0),Rf.setScalar(0),Pf.setScalar(0),Cf.fromBufferAttribute(t,e),Rf.fromBufferAttribute(t,n),Pf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cf,r.x),o.addScaledVector(Rf,r.y),o.addScaledVector(Pf,r.z),o}static isFrontFacing(t,e,n,s){return Yi.subVectors(n,e),ws.subVectors(t,e),Yi.cross(ws).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Yi.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ao.subVectors(s,n),lo.subVectors(r,n),Tf.subVectors(t,n);let c=ao.dot(Tf),l=lo.dot(Tf);if(c<=0&&l<=0)return e.copy(n);Af.subVectors(t,s);let m=ao.dot(Af),f=lo.dot(Af);if(m>=0&&f<=m)return e.copy(s);let p=c*f-m*l;if(p<=0&&c>=0&&m<=0&&c-m>0)return o=c/(c-m),e.copy(n).addScaledVector(ao,o);Ef.subVectors(t,r);let u=ao.dot(Ef),M=lo.dot(Ef);if(M>=0&&u<=M)return e.copy(r);let b=u*l-c*M;if(b<=0&&l>=0&&M<=0)return a=l/(l-M),e.copy(n).addScaledVector(lo,a);let d=m*M-u*f;if(d<=0&&f-m>=0&&u-M>=0)return ip.subVectors(r,s),a=(f-m)/(f-m+(u-M)),e.copy(s).addScaledVector(ip,a);let g=1/(d+b+p);return o=b*g,a=p*g,e.copy(n).addScaledVector(ao,o).addScaledVector(lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{static{h(this,"Box3")}constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),Pl.subVectors(this.max,ia),co.subVectors(t.a,ia),ho.subVectors(t.b,ia),fo.subVectors(t.c,ia),Js.subVectors(ho,co),Qs.subVectors(fo,ho),Er.subVectors(co,fo);let e=[0,-Js.z,Js.y,0,-Qs.z,Qs.y,0,-Er.z,Er.y,Js.z,0,-Js.x,Qs.z,0,-Qs.x,Er.z,0,-Er.x,-Js.y,Js.x,0,-Qs.y,Qs.x,0,-Er.y,Er.x,0];return!If(e,co,ho,fo,Pl)||(e=[1,0,0,0,1,0,0,0,1],!If(e,co,ho,fo,Pl))?!1:(Il.crossVectors(Js,Qs),e=[Il.x,Il.y,Il.z],If(e,co,ho,fo,Pl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new j,new j,new j,new j,new j,new j,new j,new j],Zi=new j,Rl=new ui,co=new j,ho=new j,fo=new j,Js=new j,Qs=new j,Er=new j,ia=new j,Pl=new j,Il=new j,Cr=new j;function If(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cr.fromArray(i,r);let a=s.x*Math.abs(Cr.x)+s.y*Math.abs(Cr.y)+s.z*Math.abs(Cr.z),c=t.dot(Cr),l=e.dot(Cr),m=n.dot(Cr);if(Math.max(-Math.max(c,l,m),Math.min(c,l,m))>a)return!1}return!0}h(If,"satForAxes");var Sn=new j,Ll=new oe,Mg=0,vn=class extends ls{static{h(this,"BufferAttribute")}constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.array)}};var _a=class extends vn{static{h(this,"Uint16BufferAttribute")}constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ma=class extends vn{static{h(this,"Uint32BufferAttribute")}constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends vn{static{h(this,"Float32BufferAttribute")}constructor(t,e,n){super(new Float32Array(t),e,n)}},bg=new ui,sa=new j,Lf=new j,Ai=class{static{h(this,"Sphere")}constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(Lf)),this.expandByPoint(sa.copy(t.center).sub(Lf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sg=0,Ni=new he,Df=new Xn,uo=new j,Ti=new ui,ra=new ui,kn=new j,Ae=class i extends ls{static{h(this,"BufferGeometry")}constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Z1(t)?Ma:_a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,n){return Ni.makeTranslation(t,e,n),this.applyMatrix4(Ni),this}scale(t,e,n){return Ni.makeScale(t,e,n),this.applyMatrix4(Ni),this}lookAt(t){return Df.lookAt(t),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(Ti.min,ra.min),Ti.expandByPoint(kn),kn.addVectors(Ti.max,ra.max),Ti.expandByPoint(kn)):(Ti.expandByPoint(ra.min),Ti.expandByPoint(ra.max))}Ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,m=a.count;l<m;l++)kn.fromBufferAttribute(a,l),c&&(uo.fromBufferAttribute(t,l),kn.add(uo)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new j,c[A]=new j;let m=new j,f=new j,p=new j,u=new oe,M=new oe,b=new oe,d=new j,g=new j;function x(A,E,L){l[A]=l[E]=l[L]=1,m.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),p.fromBufferAttribute(n,L),u.fromBufferAttribute(r,A),M.fromBufferAttribute(r,E),b.fromBufferAttribute(r,L),f.sub(m),p.sub(m),M.sub(u),b.sub(u);let P=1/(M.x*b.y-b.x*M.y);isFinite(P)&&(d.copy(f).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(P),g.copy(p).multiplyScalar(M.x).addScaledVector(f,-b.x).multiplyScalar(P),a[A].add(d),a[E].add(d),a[L].add(d),c[A].add(g),c[E].add(g),c[L].add(g))}h(x,"handleTriangle");let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,E=v.length;A<E;++A){let L=v[A],P=L.start,B=L.count;for(let N=P,U=P+B;N<U;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new j,w=new j,y=new j,_=new j;function T(A){y.fromBufferAttribute(s,A),_.copy(y);let E=a[A];S.copy(E),S.sub(y.multiplyScalar(y.dot(E))).normalize(),w.crossVectors(_,E);let P=w.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,P)}h(T,"handleVertex");for(let A=0,E=n.count;A<E;++A)l[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,m=new j,f=new j;if(t)for(let p=0,u=t.count;p<u;p+=3){let M=t.getX(p+0),b=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,d),m.subVectors(o,r),f.subVectors(s,r),m.cross(f),a.fromBufferAttribute(n,M),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,d),a.add(m),c.add(m),l.add(m),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),m.subVectors(o,r),f.subVectors(s,r),m.cross(f),n.setXYZ(p+0,m.x,m.y,m.z),n.setXYZ(p+1,m.x,m.y,m.z),n.setXYZ(p+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(a,c){let l=a.array,m=a.itemSize,f=a.normalized,p=new l.constructor(c.length*m),u=0,M=0;for(let b=0,d=c.length;b<d;b++){a.isInterleavedBufferAttribute?u=c[b]*a.data.stride+a.offset:u=c[b]*m;for(let g=0;g<m;g++)p[M++]=l[u++]}return new vn(p,m,f)}if(h(t,"convertBufferAttribute"),this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let m=0,f=l.length;m<f;m++){let p=l[m],u=t(p,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],m=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];m.push(u.toJSON(t.data))}m.length>0&&(s[c]=m,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let m=s[l];this.setAttribute(l,m.clone(e))}let r=t.morphAttributes;for(let l in r){let m=[],f=r[l];for(let p=0,u=f.length;p<u;p++)m.push(f[p].clone(e));this.morphAttributes[l]=m}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,m=o.length;l<m;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=class{static{h(this,"InterleavedBuffer")}constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=hr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}h(sp,"getArrayKey");var li=new j,ba=class i{static{h(this,"InterleavedBufferAttribute")}constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.data.array)}},Uf=new j,wg=new j,Tg=new be,Ki=class{static{h(this,"Plane")}constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uf.subVectors(n,e).cross(wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tg.getNormalMatrix(t),s=this.coplanarPoint(Uf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ag=0,$i=class extends ls{static{h(this,"Material")}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=lr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(h(s,"extractFromCache"),e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Es=new j,Nf=new j,Dl=new j,Ul=new j,er=class{static{h(this,"Ray")}constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nf.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),Ul.copy(this.origin).sub(Nf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=Ul.dot(this.direction),c=-Ul.dot(Dl),l=Ul.lengthSq(),m=Math.abs(1-o*o),f,p,u,M;if(m>0)if(f=o*c-a,p=o*a-c,M=r*m,f>=0)if(p>=-M)if(p<=M){let b=1/m;f*=b,p*=b,u=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-M?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l):p<=M?(f=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nf).addScaledVector(Dl,p),u}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let n=Es.dot(this.direction),s=Es.dot(Es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,m=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),m>=0?(r=(t.min.y-p.y)*m,o=(t.max.y-p.y)*m):(r=(t.max.y-p.y)*m,o=(t.min.y-p.y)*m),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,m=a.z,f=t.x-o.x,p=t.y-o.y,u=t.z-o.z,M=e.x-o.x,b=e.y-o.y,d=e.z-o.z,g=n.x-o.x,x=n.y-o.y,v=n.z-o.z,S=Math.abs(c),w=Math.abs(l),y=Math.abs(m),_,T,A,E,L,P,B,N,U,F,k,J;if(S>=w&&S>=y?(A=c,P=f,U=M,J=g,c>=0?(_=l,T=m,E=p,L=u,B=b,N=d,F=x,k=v):(_=m,T=l,E=u,L=p,B=d,N=b,F=v,k=x)):w>=y?(A=l,P=p,U=b,J=x,l>=0?(_=m,T=c,E=u,L=f,B=d,N=M,F=v,k=g):(_=c,T=m,E=f,L=u,B=M,N=d,F=g,k=v)):(A=m,P=u,U=d,J=v,m>=0?(_=c,T=l,E=f,L=p,B=M,N=b,F=g,k=x):(_=l,T=c,E=p,L=f,B=b,N=M,F=x,k=g)),A===0)return null;let G=_/A,Q=T/A,ot=1/A,ut=E-G*P,lt=L-Q*P,Y=B-G*U,nt=N-Q*U,ct=F-G*J,V=k-Q*J,D=ct*nt-V*Y,W=ut*V-lt*ct,K=Y*lt-nt*ut;if(s){if(D<0||W<0||K<0)return null}else if((D<0||W<0||K<0)&&(D>0||W>0||K>0))return null;let Z=D+W+K;if(Z===0)return null;let it=ot*(D*P+W*U+K*J);return(Z>0?it<0:it>0)?null:this.at(it/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends $i{static{h(this,"MeshBasicMaterial")}constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rp=new he,Rr=new er,Nl=new Ai,op=new j,Fl=new j,Ol=new j,kl=new j,Ff=new j,zl=new j,ap=new j,Bl=new j,Ee=class extends Xn{static{h(this,"Mesh")}constructor(t=new Ae,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let m=a[c],f=r[c];m!==0&&(Ff.fromBufferAttribute(f,t),o?zl.addScaledVector(Ff,m):zl.addScaledVector(Ff.sub(e),m))}e.add(zl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(Nl.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Nl,op)===null||Rr.origin.distanceToSquared(op)>(t.far-t.near)**2))&&(rp.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(rp),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,m=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,b=p.length;M<b;M++){let d=p[M],g=o[d.materialIndex],x=Math.max(d.start,u.start),v=Math.min(a.count,Math.min(d.start+d.count,u.start+u.count));for(let S=x,w=v;S<w;S+=3){let y=a.getX(S),_=a.getX(S+1),T=a.getX(S+2);s=Vl(this,g,t,n,l,m,f,y,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let M=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let d=M,g=b;d<g;d+=3){let x=a.getX(d),v=a.getX(d+1),S=a.getX(d+2);s=Vl(this,o,t,n,l,m,f,x,v,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let M=0,b=p.length;M<b;M++){let d=p[M],g=o[d.materialIndex],x=Math.max(d.start,u.start),v=Math.min(c.count,Math.min(d.start+d.count,u.start+u.count));for(let S=x,w=v;S<w;S+=3){let y=S,_=S+1,T=S+2;s=Vl(this,g,t,n,l,m,f,y,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let M=Math.max(0,u.start),b=Math.min(c.count,u.start+u.count);for(let d=M,g=b;d<g;d+=3){let x=d,v=d+1,S=d+2;s=Vl(this,o,t,n,l,m,f,x,v,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Eg(i,t,e,n,s,r,o,a){let c;if(t.side===Yn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===hs,a),c===null)return null;Bl.copy(a),Bl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bl);return l<e.near||l>e.far?null:{distance:l,point:Bl.clone(),object:i}}h(Eg,"checkIntersection$1");function Vl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Fl),i.getVertexPosition(c,Ol),i.getVertexPosition(l,kl);let m=Eg(i,t,e,n,Fl,Ol,kl,ap);if(m){let f=new j;Cs.getBarycoord(ap,Fl,Ol,kl,f),s&&(m.uv=Cs.getInterpolatedAttribute(s,a,c,l,f,new oe)),r&&(m.uv1=Cs.getInterpolatedAttribute(r,a,c,l,f,new oe)),o&&(m.normal=Cs.getInterpolatedAttribute(o,a,c,l,f,new j),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new j,materialIndex:0};Cs.getNormal(Fl,Ol,kl,p.normal),m.face=p,m.barycoord=f}return m}h(Vl,"checkGeometryIntersection");var Tn=class extends ci{static{h(this,"DataTexture")}constructor(t=null,e=1,n=1,s,r,o,a,c,l=Bn,m=Bn,f,p){super(null,o,a,c,l,m,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class extends vn{static{h(this,"InstancedBufferAttribute")}constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},po=new he,lp=new he,Gl=[],cp=new ui,Cg=new he,oa=new Ee,aa=new Ai,ze=class extends Ee{static{h(this,"InstancedMesh")}constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,po),cp.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,po),aa.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,po),lp.multiplyMatrices(n,po),oa.matrixWorld=lp,oa.raycast(t,Gl);for(let o=0,a=Gl.length;o<a;o++){let c=Gl[o];c.instanceId=r,c.object=this,e.push(c)}Gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(s*this.count),s,this.count,us,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new Ai,Rg=new oe(.5,.5),Hl=new j,nr=class{static{h(this,"Frustum")}constructor(t=new Ki,e=new Ki,n=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],m=r[4],f=r[5],p=r[6],u=r[7],M=r[8],b=r[9],d=r[10],g=r[11],x=r[12],v=r[13],S=r[14],w=r[15];if(s[0].setComponents(l-o,u-m,g-M,w-x).normalize(),s[1].setComponents(l+o,u+m,g+M,w+x).normalize(),s[2].setComponents(l+a,u+f,g+b,w+v).normalize(),s[3].setComponents(l-a,u-f,g-b,w-v).normalize(),n)s[4].setComponents(c,p,d,S).normalize(),s[5].setComponents(l-c,u-p,g-d,w-S).normalize();else if(s[4].setComponents(l-c,u-p,g-d,w-S).normalize(),e===Oi)s[5].setComponents(l+c,u+p,g+d,w+S).normalize();else if(e===Mo)s[5].setComponents(c,p,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(t){Pr.center.set(0,0,0);let e=Rg.distanceTo(t.center);return Pr.radius=.7071067811865476+e,Pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hl.x=s.normal.x>0?t.max.x:t.min.x,Hl.y=s.normal.y>0?t.max.y:t.min.y,Hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new he,pc=class i{static{h(this,"FrustumArray")}constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new nr),n[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new nr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Is=class extends $i{static{h(this,"LineBasicMaterial")}constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mc=new j,gc=new j,fp=new he,la=new er,Wl=new Ai,Of=new j,up=new j,Eo=class extends Xn{static{h(this,"Line")}constructor(t=new Ae,e=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)mc.fromBufferAttribute(e,s-1),gc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=mc.distanceTo(gc);t.setAttribute("lineDistance",new ce(n,1))}else ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;fp.copy(s).invert(),la.copy(t.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,m=n.index,p=n.attributes.position;if(m!==null){let u=Math.max(0,o.start),M=Math.min(m.count,o.start+o.count);for(let b=u,d=M-1;b<d;b+=l){let g=m.getX(b),x=m.getX(b+1),v=Xl(this,t,la,c,g,x,b);v&&e.push(v)}if(this.isLineLoop){let b=m.getX(M-1),d=m.getX(u),g=Xl(this,t,la,c,b,d,M-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),M=Math.min(p.count,o.start+o.count);for(let b=u,d=M-1;b<d;b+=l){let g=Xl(this,t,la,c,b,b+1,b);g&&e.push(g)}if(this.isLineLoop){let b=Xl(this,t,la,c,M-1,u,M-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(mc.fromBufferAttribute(a,s),gc.fromBufferAttribute(a,r),e.distanceSqToSegment(mc,gc,Of,up)>n)return;Of.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Of);if(!(l<t.near||l>t.far))return{distance:l,point:up.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}h(Xl,"checkIntersection");var dp=new j,pp=new j,Co=class extends Eo{static{h(this,"LineSegments")}constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dp.fromBufferAttribute(e,s),pp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dp.distanceTo(pp);t.setAttribute("lineDistance",new ce(n,1))}else ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ur=class extends ci{static{h(this,"CubeTexture")}constructor(t=[],e=Wr,n,s,r,o,a,c,l,m){super(t,e,n,s,r,o,a,c,l,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends ci{static{h(this,"CanvasTexture")}constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends ci{static{h(this,"DepthTexture")}constructor(t,e,n=Ci,s,r,o,a=Bn,c=Bn,l,m=Ps,f=1){if(m!==Ps&&m!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,m,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sa=class extends ji{static{h(this,"CubeDepthTexture")}constructor(t,e=Ci,n=Wr,s,r,o=Bn,a=Bn,c,l=Ps){let m={width:t,height:t,depth:1},f=[m,m,m,m,m,m];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends ci{static{h(this,"ExternalTexture")}constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class i extends Ae{static{h(this,"BoxGeometry")}constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],m=[],f=[],p=0,u=0;M("z","y","x",-1,-1,n,e,t,o,r,0),M("z","y","x",1,-1,n,e,-t,o,r,1),M("x","z","y",1,1,t,n,e,s,o,2),M("x","z","y",1,-1,t,n,-e,s,o,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(f,2));function M(b,d,g,x,v,S,w,y,_,T,A){let E=S/_,L=w/T,P=S/2,B=w/2,N=y/2,U=_+1,F=T+1,k=0,J=0,G=new j;for(let Q=0;Q<F;Q++){let ot=Q*L-B;for(let ut=0;ut<U;ut++){let lt=ut*E-P;G[b]=lt*x,G[d]=ot*v,G[g]=N,l.push(G.x,G.y,G.z),G[b]=0,G[d]=0,G[g]=y>0?1:-1,m.push(G.x,G.y,G.z),f.push(ut/_),f.push(1-Q/T),k+=1}}for(let Q=0;Q<T;Q++)for(let ot=0;ot<_;ot++){let ut=p+ot+U*Q,lt=p+ot+U*(Q+1),Y=p+(ot+1)+U*(Q+1),nt=p+(ot+1)+U*Q;c.push(ut,lt,nt),c.push(lt,Y,nt),J+=6}a.addGroup(u,J,A),u+=J,p+=k}h(M,"buildPlane")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ta=class i extends Ae{static{h(this,"CircleGeometry")}constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new j,m=new oe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),m.x=(o[p]/t+1)/2,m.y=(o[p+1]/t+1)/2,c.push(m.x,m.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qn=class i extends Ae{static{h(this,"CylinderGeometry")}constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let m=[],f=[],p=[],u=[],M=0,b=[],d=n/2,g=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(m),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(u,2));function x(){let S=new j,w=new j,y=0,_=(e-t)/n;for(let T=0;T<=r;T++){let A=[],E=T/r,L=E*(e-t)+t;for(let P=0;P<=s;P++){let B=P/s,N=B*c+a,U=Math.sin(N),F=Math.cos(N);w.x=L*U,w.y=-E*n+d,w.z=L*F,f.push(w.x,w.y,w.z),S.set(U,_,F).normalize(),p.push(S.x,S.y,S.z),u.push(B,1-E),A.push(M++)}b.push(A)}for(let T=0;T<s;T++)for(let A=0;A<r;A++){let E=b[A][T],L=b[A+1][T],P=b[A+1][T+1],B=b[A][T+1];(t>0||A!==0)&&(m.push(E,L,B),y+=3),(e>0||A!==r-1)&&(m.push(L,P,B),y+=3)}l.addGroup(g,y,0),g+=y}h(x,"generateTorso");function v(S){let w=M,y=new oe,_=new j,T=0,A=S===!0?t:e,E=S===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,d*E,0),p.push(0,E,0),u.push(.5,.5),M++;let L=M;for(let P=0;P<=s;P++){let N=P/s*c+a,U=Math.cos(N),F=Math.sin(N);_.x=A*F,_.y=d*E,_.z=A*U,f.push(_.x,_.y,_.z),p.push(0,E,0),y.x=U*.5+.5,y.y=F*.5*E+.5,u.push(y.x,y.y),M++}for(let P=0;P<s;P++){let B=w+P,N=L+P;S===!0?m.push(N,N+1,B):m.push(N+1,N,B),T+=3}l.addGroup(g,T,S===!0?1:2),g+=T}h(v,"generateCap")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class i extends qn{static{h(this,"ConeGeometry")}constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class i extends Ae{static{h(this,"PolyhedronGeometry")}constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),m(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new j,S=new j,w=new j;for(let y=0;y<e.length;y+=3)u(e[y+0],v),u(e[y+1],S),u(e[y+2],w),c(v,S,w,x)}h(a,"subdivide");function c(x,v,S,w){let y=w+1,_=[];for(let T=0;T<=y;T++){_[T]=[];let A=x.clone().lerp(S,T/y),E=v.clone().lerp(S,T/y),L=y-T;for(let P=0;P<=L;P++)P===0&&T===y?_[T][P]=A:_[T][P]=A.clone().lerp(E,P/L)}for(let T=0;T<y;T++)for(let A=0;A<2*(y-T)-1;A++){let E=Math.floor(A/2);A%2===0?(p(_[T][E+1]),p(_[T+1][E]),p(_[T][E])):(p(_[T][E+1]),p(_[T+1][E+1]),p(_[T+1][E]))}}h(c,"subdivideFace");function l(x){let v=new j;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(x),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}h(l,"applyRadius");function m(){let x=new j;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let S=d(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(S,1-w)}M(),f()}h(m,"generateUVs");function f(){for(let x=0;x<o.length;x+=6){let v=o[x+0],S=o[x+2],w=o[x+4],y=Math.max(v,S,w),_=Math.min(v,S,w);y>.9&&_<.1&&(v<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}h(f,"correctSeam");function p(x){r.push(x.x,x.y,x.z)}h(p,"pushVertex");function u(x,v){let S=x*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}h(u,"getVertexByIndex");function M(){let x=new j,v=new j,S=new j,w=new j,y=new oe,_=new oe,T=new oe;for(let A=0,E=0;A<r.length;A+=9,E+=6){x.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),y.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),w.copy(x).add(v).add(S).divideScalar(3);let L=d(w);b(y,E+0,x,L),b(_,E+2,v,L),b(T,E+4,S,L)}}h(M,"correctUVs");function b(x,v,S,w){w<0&&x.x===1&&(o[v]=x.x-1),S.x===0&&S.z===0&&(o[v]=w/2/Math.PI+.5)}h(b,"correctUV");function d(x){return Math.atan2(x.z,-x.x)}h(d,"azimuth");function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}h(g,"inclination")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ql=new j,Yl=new j,kf=new j,Zl=new Cs,Ea=class extends Ae{static{h(this,"EdgesGeometry")}constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(vo*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],m=["a","b","c"],f=new Array(3),p=new Map,u=[];for(let M=0;M<c;M+=3){o?(l[0]=o.getX(M),l[1]=o.getX(M+1),l[2]=o.getX(M+2)):(l[0]=M,l[1]=M+1,l[2]=M+2);let{a:b,b:d,c:g}=Zl;if(b.fromBufferAttribute(a,l[0]),d.fromBufferAttribute(a,l[1]),g.fromBufferAttribute(a,l[2]),Zl.getNormal(kf),f[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,f[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let v=(x+1)%3,S=f[x],w=f[v],y=Zl[m[x]],_=Zl[m[v]],T=`${S}_${w}`,A=`${w}_${S}`,E=p.get(A);E?(kf.dot(E.normal)<=r&&(u.push(y.x,y.y,y.z),u.push(_.x,_.y,_.z)),p.set(A,null)):p.has(T)||p.set(T,{index0:l[x],index1:l[v],normal:kf.clone()})}}for(let M of p.values())if(M){let{index0:b,index1:d}=M;ql.fromBufferAttribute(a,b),Yl.fromBufferAttribute(a,d),u.push(ql.x,ql.y,ql.z),u.push(Yl.x,Yl.y,Yl.z)}this.setAttribute("position",new ce(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ki=class{static{h(this,"Curve")}constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let m=n[s],p=n[s+1]-m,u=(o-m)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new oe:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new j,s=[],r=[],o=[],a=new j,c=new he;for(let u=0;u<=t;u++){let M=u/t;s[u]=this.getTangentAt(M,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,m=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);m<=l&&(l=m,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let M=Math.acos(Pe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,M))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Pe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let M=1;M<=t;M++)r[M].applyMatrix4(c.makeRotationAxis(s[M],u*M)),o[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ca=class extends ki{static{h(this,"EllipseCurve")}constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new oe){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let m=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*m-u*f+this.aX,l=p*f+u*m+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xc=class extends Ca{static{h(this,"ArcCurve")}constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return h(s,"init"),{initCatmullRom:h(function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},"initCatmullRom"),initNonuniformCatmullRom:h(function(r,o,a,c,l,m,f){let p=(o-r)/l-(a-r)/(l+m)+(a-o)/m,u=(a-o)/m-(c-o)/(m+f)+(c-a)/f;p*=m,u*=m,s(o,a,p,u)},"initNonuniformCatmullRom"),calc:h(function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a},"calc")}}h(Ru,"CubicPoly");var mp=new j,gp=new j,zf=new Ru,Bf=new Ru,Vf=new Ru,ir=class extends ki{static{h(this,"CatmullRomCurve3")}constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,m;this.closed||a>0?l=s[(a-1)%r]:(gp.subVectors(s[0],s[1]).add(s[0]),l=gp);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?m=s[(a+2)%r]:(mp.subVectors(s[r-1],s[r-2]).add(s[r-1]),m=mp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,M=Math.pow(l.distanceToSquared(f),u),b=Math.pow(f.distanceToSquared(p),u),d=Math.pow(p.distanceToSquared(m),u);b<1e-4&&(b=1),M<1e-4&&(M=b),d<1e-4&&(d=b),zf.initNonuniformCatmullRom(l.x,f.x,p.x,m.x,M,b,d),Bf.initNonuniformCatmullRom(l.y,f.y,p.y,m.y,M,b,d),Vf.initNonuniformCatmullRom(l.z,f.z,p.z,m.z,M,b,d)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(l.x,f.x,p.x,m.x,this.tension),Bf.initCatmullRom(l.y,f.y,p.y,m.y,this.tension),Vf.initCatmullRom(l.z,f.z,p.z,m.z,this.tension));return n.set(zf.calc(c),Bf.calc(c),Vf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}h(xp,"CatmullRom");function Pg(i,t){let e=1-i;return e*e*t}h(Pg,"QuadraticBezierP0");function Ig(i,t){return 2*(1-i)*i*t}h(Ig,"QuadraticBezierP1");function Lg(i,t){return i*i*t}h(Lg,"QuadraticBezierP2");function ua(i,t,e,n){return Pg(i,t)+Ig(i,e)+Lg(i,n)}h(ua,"QuadraticBezier");function Dg(i,t){let e=1-i;return e*e*e*t}h(Dg,"CubicBezierP0");function Ug(i,t){let e=1-i;return 3*e*e*i*t}h(Ug,"CubicBezierP1");function Ng(i,t){return 3*(1-i)*i*i*t}h(Ng,"CubicBezierP2");function Fg(i,t){return i*i*i*t}h(Fg,"CubicBezierP3");function da(i,t,e,n,s){return Dg(i,t)+Ug(i,e)+Ng(i,n)+Fg(i,s)}h(da,"CubicBezier");var vc=class extends ki{static{h(this,"CubicBezierCurve")}constructor(t=new oe,e=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new oe){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends ki{static{h(this,"CubicBezierCurve3")}constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y),da(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_c=class extends ki{static{h(this,"LineCurve")}constructor(t=new oe,e=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new oe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new oe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends ki{static{h(this,"LineCurve3")}constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends ki{static{h(this,"QuadraticBezierCurve")}constructor(t=new oe,e=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new oe){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(t,s.x,r.x,o.x),ua(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ki{static{h(this,"QuadraticBezierCurve3")}constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(t,s.x,r.x,o.x),ua(t,s.y,r.y,o.y),ua(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends ki{static{h(this,"SplineCurve")}constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new oe){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],m=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(xp(a,c.x,l.x,m.x,f.x),xp(a,c.y,l.y,m.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new oe().fromArray(s))}return this}},Og=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:ir,CubicBezierCurve:vc,CubicBezierCurve3:yc,EllipseCurve:Ca,LineCurve:_c,LineCurve3:Mc,QuadraticBezierCurve:bc,QuadraticBezierCurve3:Ra,SplineCurve:Sc});function kg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=h0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Hg(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let m=a,f=c;for(let p=e;p<s;p+=e){let u=i[p],M=i[p+1];u<a&&(a=u),M<c&&(c=M),u>m&&(m=u),M>f&&(f=M)}l=Math.max(m-a,f-c),l=l!==0?32767/l:0}return Pa(r,o,e,a,c,l,0),o}h(kg,"earcut");function h0(i,t,e,n,s){let r;if(s===tx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vp(o/n|0,i[o],i[o+1],r);return r&&Po(r,r.next)&&(La(r),r=r.next),r}h(h0,"linkedList");function Fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Po(e,e.next)||ln(e.prev,e,e.next)===0)){if(La(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}h(Fr,"filterPoints");function Pa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Bg(i,n,s,r):zg(i)){t.push(c.i,i.i,l.i),La(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Vg(Fr(i),t),Pa(i,t,e,n,s,r,2)):o===2&&Gg(i,t,e,n,s,r):Pa(Fr(i),t,e,n,s,r,1);break}}}h(Pa,"earcutLinked");function zg(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,m=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),u=Math.max(a,c,l),M=n.next;for(;M!==t;){if(M.x>=m&&M.x<=p&&M.y>=f&&M.y<=u&&ca(s,a,r,c,o,l,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}h(zg,"isEar");function Bg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ln(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,m=s.y,f=r.y,p=o.y,u=Math.min(a,c,l),M=Math.min(m,f,p),b=Math.max(a,c,l),d=Math.max(m,f,p),g=Yf(u,M,t,e,n),x=Yf(b,d,t,e,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=g&&S&&S.z<=x;){if(v.x>=u&&v.x<=b&&v.y>=M&&v.y<=d&&v!==s&&v!==o&&ca(a,m,c,f,l,p,v.x,v.y)&&ln(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=u&&S.x<=b&&S.y>=M&&S.y<=d&&S!==s&&S!==o&&ca(a,m,c,f,l,p,S.x,S.y)&&ln(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=g;){if(v.x>=u&&v.x<=b&&v.y>=M&&v.y<=d&&v!==s&&v!==o&&ca(a,m,c,f,l,p,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=x;){if(S.x>=u&&S.x<=b&&S.y>=M&&S.y<=d&&S!==s&&S!==o&&ca(a,m,c,f,l,p,S.x,S.y)&&ln(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}h(Bg,"isEarHashed");function Vg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Po(n,s)&&u0(n,e,e.next,s)&&Ia(n,s)&&Ia(s,n)&&(t.push(n.i,e.i,s.i),La(e),La(e.next),e=i=s),e=e.next}while(e!==i);return Fr(e)}h(Vg,"cureLocalIntersections");function Gg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jg(o,a)){let c=d0(o,a);o=Fr(o,o.next),c=Fr(c,c.next),Pa(o,t,e,n,s,r,0),Pa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}h(Gg,"splitEarcut");function Hg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=h0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push($g(l))}s.sort(Wg);for(let r=0;r<s.length;r++)e=Xg(s[r],e);return e}h(Hg,"eliminateHoles");function Wg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}h(Wg,"compareXYSlope");function Xg(i,t){let e=qg(i,t);if(!e)return t;let n=d0(e,i);return Fr(n,n.next),Fr(e,e.next)}h(Xg,"eliminateHole");function qg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Po(i,e))return e;do{if(Po(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,m=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&f0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ia(e,i)&&(f<m||f===m&&(e.x>o.x||e.x===o.x&&Yg(o,e)))&&(o=e,m=f)}e=e.next}while(e!==a);return o}h(qg,"findHoleBridge");function Yg(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}h(Yg,"sectorContainsSector");function Zg(i,t,e,n){let s=i;do s.z===0&&(s.z=Yf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}h(Zg,"indexCurve");function Kg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}h(Kg,"sortLinked");function Yf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}h(Yf,"zOrder");function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}h($g,"getLeftmost");function f0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}h(f0,"pointInTriangle");function ca(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&f0(i,t,e,n,s,r,o,a)}h(ca,"pointInTriangleExceptFirst");function jg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jg(i,t)&&(Ia(i,t)&&Ia(t,i)&&Qg(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||Po(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}h(jg,"isValidDiagonal");function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}h(ln,"area");function Po(i,t){return i.x===t.x&&i.y===t.y}h(Po,"equals");function u0(i,t,e,n){let s=$l(ln(i,t,e)),r=$l(ln(i,t,n)),o=$l(ln(e,n,i)),a=$l(ln(e,n,t));return!!(s!==r&&o!==a||s===0&&Kl(i,e,t)||r===0&&Kl(i,n,t)||o===0&&Kl(e,i,n)||a===0&&Kl(e,t,n))}h(u0,"intersects");function Kl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}h(Kl,"onSegment");function $l(i){return i>0?1:i<0?-1:0}h($l,"sign");function Jg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&u0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}h(Jg,"intersectsPolygon");function Ia(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}h(Ia,"locallyInside");function Qg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}h(Qg,"middleInside");function d0(i,t){let e=Zf(i.i,i.x,i.y),n=Zf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}h(d0,"splitPolygon");function vp(i,t,e,n){let s=Zf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}h(vp,"insertNode");function La(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}h(La,"removeNode");function Zf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}h(Zf,"createNode");function tx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}h(tx,"signedArea");var Kf=class{static{h(this,"Earcut")}static triangulate(t,e,n=2){return kg(t,e,n)}},Da=class i{static{h(this,"ShapeUtils")}static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yp(t),_p(n,t);let o=t.length;e.forEach(yp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,_p(n,e[c]);let a=Kf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}h(yp,"removeDupEndPts");function _p(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}h(_p,"addContour");var Ji=class i extends Ro{static{h(this,"IcosahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ua=class i extends Ae{static{h(this,"LatheGeometry")}constructor(t=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],m=1/e,f=new j,p=new oe,u=new j,M=new j,b=new j,d=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:d=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-d,u.z=g*0,b.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:d=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-d,u.z=g*0,M.copy(u),u.x+=b.x,u.y+=b.y,u.z+=b.z,u.normalize(),c.push(u.x,u.y,u.z),b.copy(M)}for(let x=0;x<=e;x++){let v=n+x*m*s,S=Math.sin(v),w=Math.cos(v);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*S,f.y=t[y].y,f.z=t[y].x*w,o.push(f.x,f.y,f.z),p.x=x/e,p.y=y/(t.length-1),a.push(p.x,p.y);let _=c[3*y+0]*S,T=c[3*y+1],A=c[3*y+0]*w;l.push(_,T,A)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let S=v+x*t.length,w=S,y=S+t.length,_=S+t.length+1,T=S+1;r.push(w,y,T),r.push(_,T,y)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Or=class i extends Ro{static{h(this,"OctahedronGeometry")}constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},An=class i extends Ae{static{h(this,"PlaneGeometry")}constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,m=c+1,f=t/a,p=e/c,u=[],M=[],b=[],d=[];for(let g=0;g<m;g++){let x=g*p-o;for(let v=0;v<l;v++){let S=v*f-r;M.push(S,-x,0),b.push(0,0,1),d.push(v/a),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let v=x+l*g,S=x+l*(g+1),w=x+1+l*(g+1),y=x+1+l*g;u.push(v,S,y),u.push(S,w,y)}this.setIndex(u),this.setAttribute("position",new ce(M,3)),this.setAttribute("normal",new ce(b,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},kr=class i extends Ae{static{h(this,"RingGeometry")}constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],m=[],f=t,p=(e-t)/s,u=new j,M=new oe;for(let b=0;b<=s;b++){for(let d=0;d<=n;d++){let g=r+d/n*o;u.x=f*Math.cos(g),u.y=f*Math.sin(g),c.push(u.x,u.y,u.z),l.push(0,0,1),M.x=(u.x/e+1)/2,M.y=(u.y/e+1)/2,m.push(M.x,M.y)}f+=p}for(let b=0;b<s;b++){let d=b*(n+1);for(let g=0;g<n;g++){let x=g+d,v=x,S=x+n+1,w=x+n+2,y=x+1;a.push(v,S,y),a.push(S,w,y)}}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ti=class i extends Ae{static{h(this,"SphereGeometry")}constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,m=[],f=new j,p=new j,u=[],M=[],b=[],d=[];for(let g=0;g<=n;g++){let x=[],v=g/n,S=o+v*a,w=t*Math.cos(S),y=Math.sqrt(t*t-w*w),_=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let A=T/e,E=s+A*r;f.x=-y*Math.cos(E),f.y=w,f.z=y*Math.sin(E),M.push(f.x,f.y,f.z),p.copy(f).normalize(),b.push(p.x,p.y,p.z),d.push(A+_,1-v),x.push(l++)}m.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let v=m[g][x+1],S=m[g][x],w=m[g+1][x],y=m[g+1][x+1];(g!==0||o>0)&&u.push(v,S,y),(g!==n-1||c<Math.PI)&&u.push(S,w,y)}this.setIndex(u),this.setAttribute("position",new ce(M,3)),this.setAttribute("normal",new ce(b,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Na=class i extends Ro{static{h(this,"TetrahedronGeometry")}constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fa=class i extends Ae{static{h(this,"TubeGeometry")}constructor(t=new Ra(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new j,c=new j,l=new oe,m=new j,f=[],p=[],u=[],M=[];b(),this.setIndex(M),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(u,2));function b(){for(let v=0;v<e;v++)d(v);d(r===!1?e:0),x(),g()}h(b,"generateBufferData");function d(v){m=t.getPointAt(v/e,m);let S=o.normals[v],w=o.binormals[v];for(let y=0;y<=s;y++){let _=y/s*Math.PI*2,T=Math.sin(_),A=-Math.cos(_);c.x=A*S.x+T*w.x,c.y=A*S.y+T*w.y,c.z=A*S.z+T*w.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=m.x+n*c.x,a.y=m.y+n*c.y,a.z=m.z+n*c.z,f.push(a.x,a.y,a.z)}}h(d,"generateSegment");function g(){for(let v=1;v<=e;v++)for(let S=1;S<=s;S++){let w=(s+1)*(v-1)+(S-1),y=(s+1)*v+(S-1),_=(s+1)*v+S,T=(s+1)*(v-1)+S;M.push(w,y,T),M.push(y,_,T)}}h(g,"generateIndices");function x(){for(let v=0;v<=e;v++)for(let S=0;S<=s;S++)l.x=v/e,l.y=S/s,u.push(l.x,l.y)}h(x,"generateUVs")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Og[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function qr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mp(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}h(qr,"cloneUniforms");function ni(i){let t={};for(let e=0;e<i.length;e++){let n=qr(i[e]);for(let s in n)t[s]=n[s]}return t}h(ni,"mergeUniforms");function Mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}h(Mp,"isThreeObject");function ex(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}h(ex,"cloneUniformsGroups");function Pu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}h(Pu,"getUnlitUniformColorSpace");var p0={clone:qr,merge:ni},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends $i{static{h(this,"ShaderMaterial")}constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=ex(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends Xe{static{h(this,"RawShaderMaterial")}constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qi=class extends $i{static{h(this,"MeshStandardMaterial")}constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ts=class extends $i{static{h(this,"MeshPhongMaterial")}constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new jt(16777215),this.specular=new jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var In=class extends $i{static{h(this,"MeshLambertMaterial")}constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Io=class extends $i{static{h(this,"MeshDepthMaterial")}constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends $i{static{h(this,"MeshDistanceMaterial")}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}h(mo,"convertArray");function jl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}h(jl,"hasTangents");var sr=class{static{h(this,"Interpolant")}constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends sr{static{h(this,"CubicInterpolant")}constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:r=t,a=2*e-n;break;case qf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xf:o=t,c=2*n-e;break;case qf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,m=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,m=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,M=(n-e)/(s-e),b=M*M,d=b*M,g=-p*d+2*p*b-p*M,x=(1+p)*d+(-1.5-2*p)*b+(-.5+p)*M+1,v=(-1-u)*d+(1.5+u)*b+.5*M,S=u*d-u*b;for(let w=0;w!==a;++w)r[w]=g*o[m+w]+x*o[l+w]+v*o[c+w]+S*o[f+w];return r}},Ec=class extends sr{static{h(this,"LinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,m=(n-e)/(s-e),f=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*m;return r}},Cc=class extends sr{static{h(this,"DiscreteInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rc=class extends sr{static{h(this,"BezierInterpolant")}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,m=this.inTangents,f=this.outTangents;if(!m||!f){let M=(n-e)/(s-e),b=1-M;for(let d=0;d!==a;++d)r[d]=o[l+d]*b+o[c+d]*M;return r}let p=a*2,u=t-1;for(let M=0;M!==a;++M){let b=o[l+M],d=o[c+M],g=u*p+M*2,x=f[g],v=f[g+1],S=t*p+M*2,w=m[S],y=m[S+1],_=rx(n,e,x,w,s);r[M]=m0(_,b,v,y,d)}return r}};function m0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}h(m0,"cubicBezier");function sx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}h(sx,"cubicBezierSlope");function rx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=m0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=sx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}h(rx,"solveBezierParameter");var Ei=class{static{h(this,"KeyframeTrack")}constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),jl(t.settings)&&(n.settings={inTangents:mo(t.settings.inTangents,Array),outTangents:mo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case hc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break;case Hf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return Hf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;jl(this.settings)&&(bp(this.settings.inTangents,t),bp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;jl(this.settings)&&(Sp(this.settings.inTangents,t),Sp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Me("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Me("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&K1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Me("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],m=t[a+1];if(l!==m&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,p=f-n,u=f+n;for(let M=0;M!==n;++M){let b=e[f+M];if(b!==e[p+M]||b!==e[u+M]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}h(bp,"shiftTangentTimes");function Sp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}h(Sp,"scaleTangentTimes");Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=hc;var rr=class extends Ei{static{h(this,"BooleanKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=pa;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Ei{static{h(this,"ColorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends Ei{static{h(this,"NumberKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};Ic.prototype.ValueTypeName="number";var Lc=class extends sr{static{h(this,"QuaternionLinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let m=l+a;l!==m;l+=4)we.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oa=class extends Ei{static{h(this,"QuaternionKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Ei{static{h(this,"StringKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=pa;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Ei{static{h(this,"VectorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="vector";var Uc=class{static{h(this,"LoadingManager")}constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(m){a++,r===!1&&s.onStart!==void 0&&s.onStart(m,o,a),r=!0},this.itemEnd=function(m){o++,s.onProgress!==void 0&&s.onProgress(m,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),c?c(m):m},this.setURLModifier=function(m){return c=m,this},this.addHandler=function(m,f){return l.push(m,f),this},this.removeHandler=function(m){let f=l.indexOf(m);return f!==-1&&l.splice(f,2),this},this.getHandler=function(m){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],M=l[f+1];if(u.global&&(u.lastIndex=0),u.test(m))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},g0=new Uc,Nc=class{static{h(this,"Loader")}constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends Xn{static{h(this,"Light")}static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zr=class extends Lo{static{h(this,"HemisphereLight")}constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gf=new he,wp=new j,Tp=new j,ka=class{static{h(this,"LightShadow")}constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wp.setFromMatrixPosition(t.matrixWorld),e.position.copy(wp),Tp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Mo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Gf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jl=new j,Ql=new we,as=new j,za=class extends Xn{static{h(this,"Camera")}constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jl,Ql,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Ql,as.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Jl,Ql,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Ql,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tr=new j,Ap=new oe,Ep=new oe,zn=class extends za{static{h(this,"PerspectiveCamera")}constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,e){return this.getViewBounds(t,Ap,Ep),e.subVectors(Ep,Ap)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $f=class extends ka{static{h(this,"PointLightShadow")}constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends Lo{static{h(this,"PointLight")}constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $f}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Br=class extends za{static{h(this,"OrthographicCamera")}constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=m*this.view.offsetY,c=a-m*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jf=class extends ka{static{h(this,"DirectionalLightShadow")}constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends Lo{static{h(this,"DirectionalLight")}constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cs=class extends Ae{static{h(this,"InstancedBufferGeometry")}constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var go=-90,xo=1,Do=class extends Xn{static{h(this,"CubeCamera")}constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(go,xo,t,e);s.layers=this.layers,this.add(s);let r=new zn(go,xo,t,e);r.layers=this.layers,this.add(r);let o=new zn(go,xo,t,e);o.layers=this.layers,this.add(o);let a=new zn(go,xo,t,e);a.layers=this.layers,this.add(a);let c=new zn(go,xo,t,e);c.layers=this.layers,this.add(c);let l=new zn(go,xo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,m]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,m),t.setRenderTarget(f,p,u),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Fc=class extends zn{static{h(this,"ArrayCamera")}constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Iu="\\[\\]\\.:\\/",ox=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",ax="[^"+Iu.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",Lu),cx=/(WCOD+)?/.source.replace("WCOD",ax),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),ux=new RegExp("^"+lx+cx+hx+fx+"$"),dx=["material","materials","bones","map"],Jf=class{static{h(this,"Composite")}constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{static{h(this,"PropertyBinding")}constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(t){let e=ux.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=h(function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},"searchNodeSubtree"),s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===l){l=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Jf;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NM=new Float32Array(1);var Ba=class extends dc{static{h(this,"InstancedInterleavedBuffer")}constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Qf=class{static{h(this,"Matrix2")}static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Va=class extends Co{static{h(this,"GridHelper")}constructor(t=10,e=10,n=4473924,s=8947848){n=new jt(n),s=new jt(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let p=0,u=0,M=-a;p<=e;p++,M+=o){c.push(-a,0,M,a,0,M),c.push(M,0,-a,M,0,a);let b=p===r?n:s;b.toArray(l,u),u+=3,b.toArray(l,u),u+=3,b.toArray(l,u),u+=3,b.toArray(l,u),u+=3}let m=new Ae;m.setAttribute("position",new ce(c,3)),m.setAttribute("color",new ce(l,3));let f=new Is({vertexColors:!0,toneMapped:!1});super(m,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Du(i,t,e,n){let s=px(n);switch(e){case xu:return i*t;case us:return i*t/s.components*s.byteLength;case Wc:return i*t/s.components*s.byteLength;case cr:return i*t*2/s.components*s.byteLength;case Xc:return i*t*2/s.components*s.byteLength;case vu:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case qc:return i*t*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:case $c:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Kc:return Math.max(i,8)*Math.max(t,8)/2;case jc:case Jc:case th:case eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qc:case Za:case nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xh:case vh:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ka:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}h(Du,"getByteLength");function px(i){switch(i){case di:case du:return{byteLength:1,components:1};case Fo:case pu:case es:return{byteLength:2,components:1};case Gc:case Hc:return{byteLength:2,components:4};case Ci:case Vc:case hi:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}h(px,"getTextureTypeByteLength");typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function k0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return h(s,"onAnimationFrame"),{start:h(function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},"start"),stop:h(function(){i!==null&&i.cancelAnimationFrame(n),t=!1},"stop"),setAnimationLoop:h(function(r){e=r},"setAnimationLoop"),setContext:h(function(r){i=r},"setContext")}}h(k0,"WebGLAnimation");function xx(i){let t=new WeakMap;function e(a,c){let l=a.array,m=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,m),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}h(e,"createBuffer");function n(a,c,l){let m=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,m);else{f.sort((u,M)=>u.start-M.start);let p=0;for(let u=1;u<f.length;u++){let M=f[p],b=f[u];b.start<=M.start+M.count+1?M.count=Math.max(M.count,b.start+b.count-M.start):(++p,f[p]=b)}f.length=p+1;for(let u=0,M=f.length;u<M;u++){let b=f[u];i.bufferSubData(l,b.start*m.BYTES_PER_ELEMENT,m,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}h(n,"updateBuffer");function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}h(s,"get");function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}h(r,"remove");function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=t.get(a);(!m||m.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return h(o,"update"),{get:s,remove:r,update:o}}h(xx,"WebGLAttributes");var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,c2=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,h2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p2=`PhysicalMaterial material;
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
#endif`,m2=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,g2=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,v2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,_2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E2=`#if defined( USE_POINTS_UV )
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
#endif`,C2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I2=`#if defined( USE_MORPHCOLORS )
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
#endif`,L2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D2=`#ifdef USE_MORPHTARGETS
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
#endif`,U2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B2=`#ifdef USE_NORMALMAP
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
#endif`,V2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`#include <common>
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
}`,wv=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Uv=`#define LAMBERT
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
}`,Nv=`#define MATCAP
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
}`,Fv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Bv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Zv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,$v=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:vx,alphahash_pars_fragment:yx,alphamap_fragment:_x,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:Sx,aomap_fragment:wx,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Ex,begin_vertex:Cx,beginnormal_vertex:Rx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Fx,color_fragment:Ox,color_pars_fragment:kx,color_pars_vertex:zx,color_vertex:Bx,common:Vx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:Kx,envmap_common_pars_fragment:$x,envmap_pars_fragment:jx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:c2,envmap_vertex:Qx,fog_vertex:t2,fog_pars_vertex:e2,fog_fragment:n2,fog_pars_fragment:i2,gradientmap_pars_fragment:s2,lightmap_pars_fragment:r2,lights_lambert_fragment:o2,lights_lambert_pars_fragment:a2,lights_pars_begin:l2,lights_toon_fragment:h2,lights_toon_pars_fragment:f2,lights_phong_fragment:u2,lights_phong_pars_fragment:d2,lights_physical_fragment:p2,lights_physical_pars_fragment:m2,lights_fragment_begin:g2,lights_fragment_maps:x2,lights_fragment_end:v2,lightprobes_pars_fragment:y2,logdepthbuf_fragment:_2,logdepthbuf_pars_fragment:M2,logdepthbuf_pars_vertex:b2,logdepthbuf_vertex:S2,map_fragment:w2,map_pars_fragment:T2,map_particle_fragment:A2,map_particle_pars_fragment:E2,metalnessmap_fragment:C2,metalnessmap_pars_fragment:R2,morphinstance_vertex:P2,morphcolor_vertex:I2,morphnormal_vertex:L2,morphtarget_pars_vertex:D2,morphtarget_vertex:U2,normal_fragment_begin:N2,normal_fragment_maps:F2,normal_pars_fragment:O2,normal_pars_vertex:k2,normal_vertex:z2,normalmap_pars_fragment:B2,clearcoat_normal_fragment_begin:V2,clearcoat_normal_fragment_maps:G2,clearcoat_pars_fragment:H2,iridescence_pars_fragment:W2,opaque_fragment:X2,packing:q2,premultiplied_alpha_fragment:Y2,project_vertex:Z2,dithering_fragment:K2,dithering_pars_fragment:$2,roughnessmap_fragment:j2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:Q2,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:ov,specularmap_fragment:av,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:hv,transmission_fragment:fv,transmission_pars_fragment:uv,uv_pars_fragment:dv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:vv,backgroundCube_vert:yv,backgroundCube_frag:_v,cube_vert:Mv,cube_frag:bv,depth_vert:Sv,depth_frag:wv,distance_vert:Tv,distance_frag:Av,equirect_vert:Ev,equirect_frag:Cv,linedashed_vert:Rv,linedashed_frag:Pv,meshbasic_vert:Iv,meshbasic_frag:Lv,meshlambert_vert:Dv,meshlambert_frag:Uv,meshmatcap_vert:Nv,meshmatcap_frag:Fv,meshnormal_vert:Ov,meshnormal_frag:kv,meshphong_vert:zv,meshphong_frag:Bv,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Hv,meshtoon_frag:Wv,points_vert:Xv,points_frag:qv,shadow_vert:Yv,shadow_frag:Zv,sprite_vert:Kv,sprite_frag:$v},ae={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},ps={basic:{uniforms:ni([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:ni([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:ni([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:ni([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:ni([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new jt(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:ni([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:ni([ae.points,ae.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:ni([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:ni([ae.common,ae.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:ni([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:ni([ae.sprite,ae.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:ni([ae.common,ae.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:ni([ae.lights,ae.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};ps.physical={uniforms:ni([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Th={r:0,b:0,g:0},jv=new he,z0=new be;z0.set(-1,0,0,0,1,0,0,0,1);function Jv(i,t,e,n,s,r){let o=new jt(0),a=s===!0?0:1,c,l,m=null,f=0,p=null;function u(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let S=x.backgroundBlurriness>0;v=t.get(v,S)}return v}h(u,"getBackground");function M(x){let v=!1,S=u(x);S===null?d(o,a):S&&S.isColor&&(d(S,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}h(M,"render");function b(x,v){let S=u(v);S&&S.isCubeTexture?(l===void 0&&(l=new Ee(new rn(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:qr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:h(function(){return this.uniforms.envMap.value},"get")}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(v.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(z0),l.material.toneMapped=Ne.getTransfer(S.colorSpace)!==qe,(m!==S||f!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,m=S,f=S.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ee(new An(2,2),new Xe({name:"BackgroundMaterial",uniforms:qr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:h(function(){return this.uniforms.t2D.value},"get")}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ne.getTransfer(S.colorSpace)!==qe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(m!==S||f!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,m=S,f=S.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}h(b,"addToRenderList");function d(x,v){x.getRGB(Th,Pu(i)),e.buffers.color.setClear(Th.r,Th.g,Th.b,v,r)}h(d,"setClear");function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return h(g,"dispose"),{getClearColor:h(function(){return o},"getClearColor"),setClearColor:h(function(x,v=1){o.set(x),a=v,d(o,a)},"setClearColor"),getClearAlpha:h(function(){return a},"getClearAlpha"),setClearAlpha:h(function(x){a=x,d(o,a)},"setClearAlpha"),render:M,addToRenderList:b,dispose:g}}h(Jv,"WebGLBackground");function Qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(L,P,B,N,U){let F=!1,k=f(L,N,B,P);r!==k&&(r=k,l(r.object)),F=u(L,N,B,U),F&&M(L,N,B,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(L,P,B,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}h(a,"setup");function c(){return i.createVertexArray()}h(c,"createVertexArrayObject");function l(L){return i.bindVertexArray(L)}h(l,"bindVertexArrayObject");function m(L){return i.deleteVertexArray(L)}h(m,"deleteVertexArrayObject");function f(L,P,B,N){let U=N.wireframe===!0,F=n[P.id];F===void 0&&(F={},n[P.id]=F);let k=L.isInstancedMesh===!0?L.id:0,J=F[k];J===void 0&&(J={},F[k]=J);let G=J[B.id];G===void 0&&(G={},J[B.id]=G);let Q=G[U];return Q===void 0&&(Q=p(c()),G[U]=Q),Q}h(f,"getBindingState");function p(L){let P=[],B=[],N=[];for(let U=0;U<e;U++)P[U]=0,B[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:N,object:L,attributes:{},index:null}}h(p,"createBindingState");function u(L,P,B,N){let U=r.attributes,F=P.attributes,k=0,J=B.getAttributes();for(let G in J)if(J[G].location>=0){let ot=U[G],ut=F[G];if(ut===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;k++}return r.attributesNum!==k||r.index!==N}h(u,"needsUpdate");function M(L,P,B,N){let U={},F=P.attributes,k=0,J=B.getAttributes();for(let G in J)if(J[G].location>=0){let ot=F[G];ot===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor));let ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),U[G]=ut,k++}r.attributes=U,r.attributesNum=k,r.index=N}h(M,"saveCache");function b(){let L=r.newAttributes;for(let P=0,B=L.length;P<B;P++)L[P]=0}h(b,"initAttributes");function d(L){g(L,0)}h(d,"enableAttribute");function g(L,P){let B=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;B[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),U[L]!==P&&(i.vertexAttribDivisor(L,P),U[L]=P)}h(g,"enableAttributeAndDivisor");function x(){let L=r.newAttributes,P=r.enabledAttributes;for(let B=0,N=P.length;B<N;B++)P[B]!==L[B]&&(i.disableVertexAttribArray(B),P[B]=0)}h(x,"disableUnusedAttributes");function v(L,P,B,N,U,F,k){k===!0?i.vertexAttribIPointer(L,P,B,U,F):i.vertexAttribPointer(L,P,B,N,U,F)}h(v,"vertexAttribPointer");function S(L,P,B,N){b();let U=N.attributes,F=B.getAttributes(),k=P.defaultAttributeValues;for(let J in F){let G=F[J];if(G.location>=0){let Q=U[J];if(Q===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let ot=Q.normalized,ut=Q.itemSize,lt=t.get(Q);if(lt===void 0)continue;let Y=lt.buffer,nt=lt.type,ct=lt.bytesPerElement,V=nt===i.INT||nt===i.UNSIGNED_INT||Q.gpuType===Vc;if(Q.isInterleavedBufferAttribute){let D=Q.data,W=D.isInterleavedBuffer===!0?D.stride:D.itemSize,K=Q.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)g(G.location+Z,D.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Z=0;Z<G.locationSize;Z++)d(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Z=0;Z<G.locationSize;Z++)v(G.location+Z,ut/G.locationSize,nt,ot,W*ct,(K+ut/G.locationSize*Z)*ct,V)}else{if(Q.isInstancedBufferAttribute){for(let D=0;D<G.locationSize;D++)g(G.location+D,Q.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let D=0;D<G.locationSize;D++)d(G.location+D);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let D=0;D<G.locationSize;D++)v(G.location+D,ut/G.locationSize,nt,ot,ut*ct,ut/G.locationSize*D*ct,V)}}else if(k!==void 0){let ot=k[J];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(G.location,ot);break;case 3:i.vertexAttrib3fv(G.location,ot);break;case 4:i.vertexAttrib4fv(G.location,ot);break;default:i.vertexAttrib1fv(G.location,ot)}}}}x()}h(S,"setupVertexAttributes");function w(){A();for(let L in n){let P=n[L];for(let B in P){let N=P[B];for(let U in N){let F=N[U];for(let k in F)m(F[k].object),delete F[k];delete N[U]}}delete n[L]}}h(w,"dispose");function y(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let B in P){let N=P[B];for(let U in N){let F=N[U];for(let k in F)m(F[k].object),delete F[k];delete N[U]}}delete n[L.id]}h(y,"releaseStatesOfGeometry");function _(L){for(let P in n){let B=n[P];for(let N in B){let U=B[N];if(U[L.id]===void 0)continue;let F=U[L.id];for(let k in F)m(F[k].object),delete F[k];delete U[L.id]}}}h(_,"releaseStatesOfProgram");function T(L){for(let P in n){let B=n[P],N=L.isInstancedMesh===!0?L.id:0,U=B[N];if(U!==void 0){for(let F in U){let k=U[F];for(let J in k)m(k[J].object),delete k[J];delete U[F]}delete B[N],Object.keys(B).length===0&&delete n[P]}}}h(T,"releaseStatesOfObject");function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}h(A,"reset");function E(){s.geometry=null,s.program=null,s.wireframe=!1}return h(E,"resetDefaultState"),{setup:a,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:d,disableUnusedAttributes:x}}h(Qv,"WebGLBindingStates");function ty(i,t,e){let n;function s(c){n=c}h(s,"setMode");function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}h(r,"render");function o(c,l,m){m!==0&&(i.drawArraysInstanced(n,c,l,m),e.update(l,n,m))}h(o,"renderInstances");function a(c,l,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,m);let p=0;for(let u=0;u<m;u++)p+=l[u];e.update(p,n,1)}h(a,"renderMultiDraw"),this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}h(ty,"WebGLBufferRenderer");function ey(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}h(r,"getMaxAnisotropy");function o(_){return!(_!==ei&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}h(o,"textureFormatReadable");function a(_){let T=_===es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==di&&_!==hi&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}h(a,"textureTypeReadable");function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}h(c,"getMaxPrecision");let l=e.precision!==void 0?e.precision:"highp",m=c(l);m!==l&&(ve("WebGLRenderer:",l,"not supported, using",m,"instead."),l=m);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:S,maxSamples:w,samples:y}}h(ey,"WebGLCapabilities");function ny(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ki,a=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||s;return s=p,n=f.length,u},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=m(f,p,0)},this.setState=function(f,p,u){let M=f.clippingPlanes,b=f.clipIntersection,d=f.clipShadows,g=i.get(f);if(!s||M===null||M.length===0||r&&!d)r?m(null):l();else{let x=r?0:n,v=x*4,S=g.clippingState||null;c.value=S,S=m(M,p,v,u);for(let w=0;w!==v;++w)S[w]=e[w];g.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}h(l,"resetGlobalState");function m(f,p,u,M){let b=f!==null?f.length:0,d=null;if(b!==0){if(d=c.value,M!==!0||d===null){let g=u+b*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<g)&&(d=new Float32Array(g));for(let v=0,S=u;v!==b;++v,S+=4)o.copy(f[v]).applyMatrix4(x,a),o.normal.toArray(d,S),d[S+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,d}h(m,"projectPlanes")}h(ny,"WebGLClipping");var Ja=class extends Wn{static{h(this,"WebGLCubeRenderTarget")}constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:zi});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===cn&&(e.minFilter=We),new Do(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},x0=256,iy=3,sy=20,B0=256,V0=16,ry=3,oy=new j,ay=new jt,Eh=class i{static{h(this,"PMREMGenerator")}constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Do(1,10,null),this._boxMesh=new Ee(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=oy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),m=this._getSourceTarget(!0);e>0&&(m.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,p=c.autoClearColor,u=c.autoClearDepth,M=c.autoClearStencil,b=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(t.background=c.getClearColor(ay));let d=new Do(n,s,m);return d.position.copy(a),d.update(c,t),c.autoClear=f,c.autoClearColor=p,c.autoClearDepth=u,c.autoClearStencil=M,t.background=b,e>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(x0,Au(t))}_fromTexture(t,e){t.mapping===Wr||t.mapping===No?this._setSize(t.image.length===0?x0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=v0(t,!1,!1),n=Math.log2(t)-iy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=v0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Wr||t.mapping===No?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ly(),this._integrationMaterial=cy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/V0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ry)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(B0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function v0(i,t,e){return new Ja(i,{minFilter:cn,generateMipmaps:t,type:es,colorSpace:ma,depthBuffer:e})}h(v0,"_createRenderTarget");function Qa(i,t,e){return new Xe({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:Yn,blending:zi,depthTest:!1,depthWrite:!1})}h(Qa,"_getMaterial");function ly(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B0}u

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
	`)}h(ly,"_getGGXMaterial");function cy(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V0}},`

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
	`)}h(cy,"_getIntegrationMaterial");function hy(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sy}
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
	`)}h(hy,"_getBlurMaterial");function y0(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}h(y0,"_getEquirectMaterial");function _0(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}h(_0,"_getCubemapMaterial");function fy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}h(s,"get");function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===kc||u===zc)if(t.has(p)){let M=t.get(p).texture;return a(M,p.mapping)}else{let M=p.image;if(M&&M.height>0){let b=new Ja(M.height);return b.fromEquirectangularTexture(i,p),t.set(p,b),p.addEventListener("dispose",l),a(b.texture,p.mapping)}else return null}}return p}h(r,"getCube");function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,M=u===kc||u===zc,b=u===Wr||u===No;if(M||b){let d=e.get(p),g=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new Eh(i)),d=M?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let x=p.image;return M&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Eh(i)),d=M?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",m),d.texture):null}}}return p}h(o,"getPMREM");function a(p,u){return u===kc?p.mapping=Wr:u===zc&&(p.mapping=No),p}h(a,"mapTextureMapping");function c(p){let u=0,M=6;for(let b=0;b<M;b++)p[b]!==void 0&&u++;return u===M}h(c,"isCubeTextureComplete");function l(p){let u=p.target;u.removeEventListener("dispose",l);let M=t.get(u);M!==void 0&&(t.delete(u),M.dispose())}h(l,"onCubemapDispose");function m(p){let u=p.target;u.removeEventListener("dispose",m);let M=e.get(u);M!==void 0&&(e.delete(u),M.dispose())}h(m,"onPMREMDispose");function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return h(f,"dispose"),{get:s,dispose:f}}h(fy,"WebGLEnvironments");function uy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return h(e,"getExtension"),{has:h(function(n){return e(n)!==null},"has"),init:h(function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},"init"),get:h(function(n){let s=e(n);return s===null&&ha("WebGLRenderer: "+n+" extension not supported."),s},"get")}}h(uy,"WebGLExtensions");function dy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(M=>delete s[M]);function a(M){c(M.target)}h(a,"onGeometryDispose");function c(M){M.index!==null&&t.remove(M.index);for(let d in M.attributes)t.remove(M.attributes[d]);M.removeEventListener("dispose",a),delete s[M.id],o.unregister(M);let b=r.get(M);b&&(t.remove(b),r.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}h(c,"destroyGeometry");function l(M,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}h(l,"get");function m(M){let b=M.attributes;for(let d in b)t.update(b[d],i.ARRAY_BUFFER)}h(m,"update");function f(M){let b=M.index,d=M.attributes.position,g=0;if(d===void 0)return;let x=b!==null?b.array.length:d.array.length/3-1,v=d.count>=65535?Ma:_a,S=new v(Math.ceil(x/3)*6,1),w=S.array;if(b!==null){let _=b.array;g=b.version;for(let T=0,A=0;T<x;T+=3){let E=_[T+0],L=_[T+1],P=_[T+2];w[A++]=E,w[A++]=L,w[A++]=L,w[A++]=P,w[A++]=P,w[A++]=E}}else{g=d.version;for(let _=0,T=0;_<x;_+=3){let A=_+0,E=_+1,L=_+2;w[T++]=A,w[T++]=E,w[T++]=E,w[T++]=L,w[T++]=L,w[T++]=A}}S.version=g;let y=r.get(M);y&&t.remove(y),r.set(M,S)}h(f,"updateWireframeAttribute");function p(M){let b=r.get(M);if(b){let d=M.index;d!==null&&b.version<d.version&&f(M)}else f(M);return r.get(M)}h(p,"getWireframeAttribute");function u(){for(let M in s){let b=s[M].deref();b!==void 0&&c(b)}}return h(u,"dispose"),{get:l,update:m,getWireframeAttribute:p,dispose:u}}h(dy,"WebGLGeometries");function py(i,t,e){let n;function s(f){n=f}h(s,"setMode");let r,o;function a(f){r=f.type,o=f.bytesPerElement}h(a,"setIndex");function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}h(c,"render");function l(f,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,f*o,u),e.update(p,n,u))}h(l,"renderInstances");function m(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let b=0;for(let d=0;d<u;d++)b+=p[d];e.update(b,n,1)}h(m,"renderMultiDraw"),this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=m}h(py,"WebGLIndexedBufferRenderer");function my(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Me("WebGLInfo: Unknown draw mode:",o);break}}h(n,"update");function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return h(s,"reset"),{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}h(my,"WebGLInfo");function gy(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,c){let l=o.morphTargetInfluences,m=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=m!==void 0?m.length:0,p=n.get(a);if(p===void 0||p.count!==f){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h(A,"disposeTexture"),p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;u===!0&&(v=1),M===!0&&(v=2),b===!0&&(v=3);let S=a.attributes.position.count*v,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*w*4*f),_=new Ir(y,S,w,f);_.type=hi,_.needsUpdate=!0;let T=v*4;for(let E=0;E<f;E++){let L=d[E],P=g[E],B=x[E],N=S*w*4*E;for(let U=0;U<L.count;U++){let F=U*T;u===!0&&(s.fromBufferAttribute(L,U),y[N+F+0]=s.x,y[N+F+1]=s.y,y[N+F+2]=s.z,y[N+F+3]=0),M===!0&&(s.fromBufferAttribute(P,U),y[N+F+4]=s.x,y[N+F+5]=s.y,y[N+F+6]=s.z,y[N+F+7]=0),b===!0&&(s.fromBufferAttribute(B,U),y[N+F+8]=s.x,y[N+F+9]=s.y,y[N+F+10]=s.z,y[N+F+11]=B.itemSize===4?s.w:1)}}p={count:f,texture:_,size:new oe(S,w)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let b=0;b<l.length;b++)u+=l[b];let M=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return h(r,"update"),{update:r}}h(gy,"WebGLMorphtargets");function xy(i,t,e,n,s){let r=new WeakMap;function o(l){let m=s.render.frame,f=l.geometry,p=t.get(l,f);if(r.get(p)!==m&&(t.update(p),r.set(p,m)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==m&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,m))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==m&&(u.update(),r.set(u,m))}return p}h(o,"update");function a(){r=new WeakMap}h(a,"dispose");function c(l){let m=l.target;m.removeEventListener("dispose",c),n.releaseStatesOfObject(m),e.remove(m.instanceMatrix),m.instanceColor!==null&&e.remove(m.instanceColor)}return h(c,"onInstancedMeshDispose"),{update:o,dispose:a}}h(xy,"WebGLObjects");var vy={[ru]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[lu]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function yy(i,t,e,n,s,r){let o=new Wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,m=new Ae;m.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new ce([0,2,0,0,2,0],2));let f=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ee(m,f),u=new Br(-1,1,1,-1,0,1),M=null,b=null,d=!1,g,x=null,v=[],S=!1;this.setSize=function(w,y){o.setSize(w,y),a!==null&&a.setSize(w,y),c!==null&&c.setSize(w,y);for(let _=0;_<v.length;_++){let T=v[_];T.setSize&&T.setSize(w,y)}},this.setEffects=function(w){v=w,S=v.length>0&&v[0].isRenderPass===!0;let y=o.width,_=o.height;v.length>0&&a===null&&(a=new Wn(y,_,{type:es,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(y,_,{type:es,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&v.some(A=>A.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new ji(y,_),r===!0&&(l.format=Ds,l.type=Xr)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let A=0;A<v.length;A++){let E=v[A];E.setSize&&E.setSize(y,_),T&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(w,y){if(d||w.toneMapping===fs&&v.length===0)return!1;if(x=y,y!==null){let _=y.width,T=y.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return S===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=fs,!0},this.hasRenderPass=function(){return S},this.end=function(w,y){w.toneMapping=g,d=!0;let _=o,T=a;for(let A=0;A<v.length;A++){let E=v[A];E.enabled!==!1&&(E.render(w,T,_,y),E.needsSwap!==!1&&(_=T,T=T===a?c:a))}if(M!==w.outputColorSpace||b!==w.toneMapping){M=w.outputColorSpace,b=w.toneMapping,f.defines={},Ne.getTransfer(M)===qe&&(f.defines.SRGB_TRANSFER="");let A=vy[b];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(p,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),m.dispose(),f.dispose()}}h(yy,"WebGLOutput");var G0=new ci,H0=new ji(1,1),W0=new Sa(1),X0=new Ir,q0=new To,Y0=new Ur,M0=[],b0=[],S0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function zo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=M0[s];if(r===void 0&&(r=new Float32Array(s),M0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}h(zo,"flatten");function Ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}h(Ln,"arraysEqual");function Dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}h(Dn,"copyArray");function Rh(i,t){let e=b0[t];e===void 0&&(e=new Int32Array(t),b0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}h(Rh,"allocTexUnits");function _y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}h(_y,"setValueV1f");function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;i.uniform2fv(this.addr,t),Dn(e,t)}}h(My,"setValueV2f");function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ln(e,t))return;i.uniform3fv(this.addr,t),Dn(e,t)}}h(by,"setValueV3f");function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;i.uniform4fv(this.addr,t),Dn(e,t)}}h(Sy,"setValueV4f");function wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;T0.set(n),i.uniformMatrix2fv(this.addr,!1,T0),Dn(e,n)}}h(wy,"setValueM2");function Ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;w0.set(n),i.uniformMatrix3fv(this.addr,!1,w0),Dn(e,n)}}h(Ty,"setValueM3");function Ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;S0.set(n),i.uniformMatrix4fv(this.addr,!1,S0),Dn(e,n)}}h(Ay,"setValueM4");function Ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}h(Ey,"setValueV1i");function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;i.uniform2iv(this.addr,t),Dn(e,t)}}h(Cy,"setValueV2i");function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;i.uniform3iv(this.addr,t),Dn(e,t)}}h(Ry,"setValueV3i");function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;i.uniform4iv(this.addr,t),Dn(e,t)}}h(Py,"setValueV4i");function Iy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}h(Iy,"setValueV1ui");function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;i.uniform2uiv(this.addr,t),Dn(e,t)}}h(Ly,"setValueV2ui");function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;i.uniform3uiv(this.addr,t),Dn(e,t)}}h(Dy,"setValueV3ui");function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;i.uniform4uiv(this.addr,t),Dn(e,t)}}h(Uy,"setValueV4ui");function Ph(i){return i.version===0&&(i.compareFunction=bu,i.needsUpdate=!0),i}h(Ph,"initShadowTexture");function Ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ph(H0):r=G0,e.setTexture2D(t||r,s)}h(Ny,"setValueT1");function Fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||q0,s)}h(Fy,"setValueT3D1");function Oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ph(W0):r=Y0,e.setTextureCube(t||r,s)}h(Oy,"setValueT6");function ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||X0,s)}h(ky,"setValueT2DArray1");function zy(i){switch(i){case 5126:return _y;case 35664:return My;case 35665:return by;case 35666:return Sy;case 35674:return wy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Cy;case 35668:case 35672:return Ry;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return ky}}h(zy,"getSingularSetter");function By(i,t){i.uniform1fv(this.addr,t)}h(By,"setValueV1fArray");function Vy(i,t){let e=zo(t,this.size,2);i.uniform2fv(this.addr,e)}h(Vy,"setValueV2fArray");function Gy(i,t){let e=zo(t,this.size,3);i.uniform3fv(this.addr,e)}h(Gy,"setValueV3fArray");function Hy(i,t){let e=zo(t,this.size,4);i.uniform4fv(this.addr,e)}h(Hy,"setValueV4fArray");function Wy(i,t){let e=zo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}h(Wy,"setValueM2Array");function Xy(i,t){let e=zo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}h(Xy,"setValueM3Array");function qy(i,t){let e=zo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}h(qy,"setValueM4Array");function Yy(i,t){i.uniform1iv(this.addr,t)}h(Yy,"setValueV1iArray");function Zy(i,t){i.uniform2iv(this.addr,t)}h(Zy,"setValueV2iArray");function Ky(i,t){i.uniform3iv(this.addr,t)}h(Ky,"setValueV3iArray");function $y(i,t){i.uniform4iv(this.addr,t)}h($y,"setValueV4iArray");function jy(i,t){i.uniform1uiv(this.addr,t)}h(jy,"setValueV1uiArray");function Jy(i,t){i.uniform2uiv(this.addr,t)}h(Jy,"setValueV2uiArray");function Qy(i,t){i.uniform3uiv(this.addr,t)}h(Qy,"setValueV3uiArray");function t3(i,t){i.uniform4uiv(this.addr,t)}h(t3,"setValueV4uiArray");function e3(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ph(H0):o=G0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}h(e3,"setValueT1Array");function n3(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||q0,r[o])}h(n3,"setValueT3DArray");function i3(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ph(W0):o=Y0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}h(i3,"setValueT6Array");function s3(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||X0,r[o])}h(s3,"setValueT2DArrayArray");function r3(i){switch(i){case 5126:return By;case 35664:return Vy;case 35665:return Gy;case 35666:return Hy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return Zy;case 35668:case 35672:return Ky;case 35669:case 35673:return $y;case 5125:return jy;case 36294:return Jy;case 36295:return Qy;case 36296:return t3;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return i3;case 36289:case 36303:case 36311:case 36292:return s3}}h(r3,"getPureArraySetter");var Fu=class{static{h(this,"SingleUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zy(e.type)}},Ou=class{static{h(this,"PureArrayUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r3(e.type)}},ku=class{static{h(this,"StructuredUniform")}constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function A0(i,t){i.seq.push(t),i.map[t.id]=t}h(A0,"addUniform");function o3(i,t,e){let n=i.name,s=n.length;for(Uu.lastIndex=0;;){let r=Uu.exec(n),o=Uu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){A0(e,l===void 0?new Fu(a,i,t):new Ou(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ku(a),A0(e,f)),e=f}}}h(o3,"parseUniform");var ko=class{static{h(this,"WebGLUniforms")}constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);o3(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function E0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}h(E0,"WebGLShader");var a3=37297,l3=0;function c3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}h(c3,"handleSource");var C0=new be;function h3(i){Ne._getMatrix(C0,Ne.workingColorSpace,i);let t=`mat3( ${C0.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}h(h3,"getEncodingComponents");function R0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+c3(i.getShaderSource(t),a)}else return r}h(R0,"getShaderErrors");function f3(i,t){let e=h3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}h(f3,"getTexelEncodingFunction");var u3={[ru]:"Linear",[ou]:"Reinhard",[au]:"Cineon",[lu]:"ACESFilmic",[hu]:"AgX",[fu]:"Neutral",[cu]:"Custom"};function d3(i,t){let e=u3[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}h(d3,"getToneMappingFunction");var Ah=new j;function p3(){Ne.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),t=Ah.y.toFixed(4),e=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}h(p3,"getLuminanceFunction");function m3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}h(m3,"generateVertexExtensions");function g3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}h(g3,"generateDefines");function x3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}h(x3,"fetchAttributeLocations");function ja(i){return i!==""}h(ja,"filterEmptyLine");function P0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}h(P0,"replaceLightNums");function I0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}h(I0,"replaceClippingPlaneNums");var v3=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(i){return i.replace(v3,y3)}h(zu,"resolveIncludes");function y3(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}h(y3,"includeReplacer");var _3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(i){return i.replace(_3,M3)}h(L0,"unrollLoops");function M3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}h(M3,"loopReplacer");function D0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}h(D0,"generatePrecision");var b3={[Vr]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function S3(i){return b3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}h(S3,"generateShadowMapTypeDefine");var w3={[No]:"ENVMAP_MODE_REFRACTION"};function T3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}h(T3,"generateEnvMapModeDefine");var A3={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[Oc]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function E3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A3[i.combine]||"ENVMAP_BLENDING_NONE"}h(E3,"generateEnvMapBlendingDefine");function C3(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=S3(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=T3(e),f=E3(e),p=m3(e),u=g3(r),M=s.createProgram(),b,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ja).join(`
`),b.length>0&&(b+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ja).join(`
`),d.length>0&&(d+=`
`)):(b=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),d=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+m:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?Re.tonemapping_pars_fragment:"",e.toneMapping!==fs?d3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,f3("linearToOutputTexel",e.outputColorSpace),p3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),o=zu(o),o=P0(o,e),o=I0(o,e),a=zu(a),a=P0(a,e),a=I0(a,e),o=L0(o),a=L0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,d=["#define varying in",e.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=g+b+o,v=g+d+a,S=E0(s,s.VERTEX_SHADER,x),w=E0(s,s.FRAGMENT_SHADER,v);s.attachShader(M,S),s.attachShader(M,w),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function y(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(w)||"",N=L.trim(),U=P.trim(),F=B.trim(),k=!0,J=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,w);else{let G=R0(s,S,"vertex"),Q=R0(s,w,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+G+`
`+Q)}else N!==""?ve("WebGLProgram: Program Info Log:",N):(U===""||F==="")&&(J=!1);J&&(E.diagnostics={runnable:k,programLog:N,vertexShader:{log:U,prefix:b},fragmentShader:{log:F,prefix:d}})}s.deleteShader(S),s.deleteShader(w),_=new ko(s,M),T=x3(s,M)}h(y,"onFirstUse");let _;this.getUniforms=function(){return _===void 0&&y(this),_};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(M,a3)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l3++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=w,this}h(C3,"WebGLProgram");var R3=0,Bu=class{static{h(this,"WebGLShaderCache")}constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{static{h(this,"WebGLShaderStage")}constructor(t){this.id=R3++,this.code=t,this.usedTimes=0}};function P3(i){return i===cr||i===Za||i===Ka}h(P3,"isPackedRGFormat");function I3(i,t,e,n,s,r){let o=new ya,a=new Bu,c=new Set,l=[],m=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return c.add(_),_===0?"uv":`uv${_}`}h(u,"getChannel");function M(_,T,A,E,L,P){let B=E.fog,N=L.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||U,F),J=p[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&ve("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=Q!==void 0?Q.length:0,ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let lt,Y,nt,ct;if(J){let O=ps[J];lt=O.vertexShader,Y=O.fragmentShader}else{lt=_.vertexShader,Y=_.fragmentShader;let O=a.getVertexShaderStage(_),tt=a.getFragmentShaderStage(_);a.update(_,O,tt),nt=O.id,ct=tt.id}let V=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),W=L.isInstancedMesh===!0,K=L.isBatchedMesh===!0,Z=!!_.map,it=!!_.matcap,pt=!!k,gt=pt&&k.isPMREMTexture===!0,Tt=!!_.aoMap,Ft=!!_.lightMap,ht=!!_.bumpMap&&_.wireframe===!1,At=!!_.normalMap,Gt=!!_.displacementMap,X=!!_.emissiveMap,mt=!!_.metalnessMap,Ct=!!_.roughnessMap,zt=_.anisotropy>0,q=_.clearcoat>0,ee=_.diffuseRoughness>0,Xt=_.dispersion>0,Zt=_.retroreflectivity>0,H=_.iridescence>0,st=_.sheen>0,wt=_.transmission>0,bt=zt&&!!_.anisotropyMap,I=q&&!!_.clearcoatMap,C=q&&!!_.clearcoatNormalMap,et=q&&!!_.clearcoatRoughnessMap,yt=ee&&!!_.diffuseRoughnessMap,vt=H&&!!_.iridescenceMap,Ot=H&&!!_.iridescenceThicknessMap,Bt=st&&!!_.sheenColorMap,It=st&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,Ht=!!_.specularColorMap,$=!!_.specularIntensityMap,Ut=wt&&!!_.transmissionMap,Pt=wt&&!!_.thicknessMap,Wt=!!_.gradientMap,Vt=!!_.alphaMap,qt=_.alphaTest>0,Qt=!!_.alphaHash,ge=!!_.extensions,$t=fs;_.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&($t=i.toneMapping);let fe=gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,_e={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:Y,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:K,batchingColor:K&&L._colorsTexture!==null,instancing:W,instancingColor:W&&L.instanceColor!==null,instancingMorph:W&&L.morphTexture!==null,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Z,matcap:it,envMap:pt,envMapMode:pt&&k.mapping,envMapPMREM:gt,envMapMaxLod:gt?fe.length-1:null,envMapSize:gt?fe[0].width:null,aoMap:Tt,lightMap:Ft,bumpMap:ht,normalMap:At,displacementMap:Gt,emissiveMap:X,normalMapObjectSpace:At&&_.normalMapType===Jp,normalMapTangentSpace:At&&_.normalMapType===Oo,packedNormalMap:At&&_.normalMapType===Oo&&P3(_.normalMap.format),metalnessMap:mt,roughnessMap:Ct,anisotropy:zt,anisotropyMap:bt,clearcoat:q,clearcoatMap:I,clearcoatNormalMap:C,clearcoatRoughnessMap:et,diffuseRoughness:ee,diffuseRoughnessMap:yt,dispersion:Xt,retroreflection:Zt,iridescence:H,iridescenceMap:vt,iridescenceThicknessMap:Ot,sheen:st,sheenColorMap:Bt,sheenRoughnessMap:It,specularMap:Lt,specularColorMap:Ht,specularIntensityMap:$,transmission:wt,transmissionMap:Ut,thicknessMap:Pt,gradientMap:Wt,opaque:_.transparent===!1&&_.blending===lr&&_.alphaToCoverage===!1,alphaMap:Vt,alphaTest:qt,alphaHash:Qt,combine:_.combine,mapUv:Z&&u(_.map.channel),aoMapUv:Tt&&u(_.aoMap.channel),lightMapUv:Ft&&u(_.lightMap.channel),bumpMapUv:ht&&u(_.bumpMap.channel),normalMapUv:At&&u(_.normalMap.channel),displacementMapUv:Gt&&u(_.displacementMap.channel),emissiveMapUv:X&&u(_.emissiveMap.channel),metalnessMapUv:mt&&u(_.metalnessMap.channel),roughnessMapUv:Ct&&u(_.roughnessMap.channel),anisotropyMapUv:bt&&u(_.anisotropyMap.channel),clearcoatMapUv:I&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:It&&u(_.sheenRoughnessMap.channel),specularMapUv:Lt&&u(_.specularMap.channel),specularColorMapUv:Ht&&u(_.specularColorMap.channel),specularIntensityMapUv:$&&u(_.specularIntensityMap.channel),transmissionMapUv:Ut&&u(_.transmissionMap.channel),thicknessMapUv:Pt&&u(_.thicknessMap.channel),alphaMapUv:Vt&&u(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(At||zt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Z||Vt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&At===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:D,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ut,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:P.filter(O=>O.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:Z&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===qe,decodeVideoTextureEmissive:X&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===Yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||K)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}h(M,"getParameters");function b(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)T.push(A),T.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(d(T,_),g(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}h(b,"getProgramCacheKey");function d(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}h(d,"getProgramCacheKeyParameters");function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}h(g,"getProgramCacheKeyBooleans");function x(_){let T=p[_.type],A;if(T){let E=ps[T];A=p0.clone(E.uniforms)}else A=_.uniforms;return A}h(x,"getUniforms");function v(_,T){let A=m.get(T);return A!==void 0?++A.usedTimes:(A=new C3(i,T,_,s),l.push(A),m.set(T,A)),A}h(v,"acquireProgram");function S(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),m.delete(_.cacheKey),_.destroy()}}h(S,"releaseProgram");function w(_){a.remove(_)}h(w,"releaseShaderCache");function y(){a.dispose()}return h(y,"dispose"),{getParameters:M,getProgramCacheKey:b,getUniforms:x,acquireProgram:v,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:y}}h(I3,"WebGLPrograms");function L3(){let i=new WeakMap;function t(o){return i.has(o)}h(t,"has");function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}h(e,"get");function n(o){i.delete(o)}h(n,"remove");function s(o,a,c){i.get(o)[a]=c}h(s,"update");function r(){i=new WeakMap}return h(r,"dispose"),{has:t,get:e,remove:n,update:s,dispose:r}}h(L3,"WebGLProperties");function D3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}h(D3,"painterSortStable");function U0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}h(U0,"reversePainterSortStable");function N0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}h(r,"init");function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}h(o,"materialVariant");function a(p,u,M,b,d,g){let x=i[t];return x===void 0?(x={id:p.id,object:p,geometry:u,material:M,materialVariant:o(p),groupOrder:b,renderOrder:p.renderOrder,z:d,group:g},i[t]=x):(x.id=p.id,x.object=p,x.geometry=u,x.material=M,x.materialVariant=o(p),x.groupOrder=b,x.renderOrder=p.renderOrder,x.z=d,x.group=g),t++,x}h(a,"getNextRenderItem");function c(p,u,M,b,d,g,x){x.reversedDepth===!0&&(d=-d);let v=a(p,u,M,b,d,g);M.transmission>0?n.push(v):M.transparent===!0?s.push(v):e.push(v)}h(c,"push");function l(p,u,M,b,d,g){let x=a(p,u,M,b,d,g);M.transmission>0?n.unshift(x):M.transparent===!0?s.unshift(x):e.unshift(x)}h(l,"unshift");function m(p,u){e.length>1&&e.sort(p||D3),n.length>1&&n.sort(u||U0),s.length>1&&s.sort(u||U0)}h(m,"sort");function f(){for(let p=t,u=i.length;p<u;p++){let M=i[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return h(f,"finish"),{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:m}}h(N0,"WebGLRenderList");function U3(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new N0,i.set(n,[o])):s>=r.length?(o=new N0,r.push(o)):o=r[s],o}h(t,"get");function e(){i=new WeakMap}return h(e,"dispose"),{get:t,dispose:e}}h(U3,"WebGLRenderLists");function N3(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new jt};break;case"SpotLight":e={position:new j,direction:new j,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e},"get")}}h(N3,"UniformsCache");function F3(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e},"get")}}h(F3,"ShadowUniformsCache");var O3=0;function k3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}h(k3,"shadowCastingAndTexturingLightsFirst");function z3(i){let t=new N3,e=F3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new he,o=new he;function a(l){let m=0,f=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,M=0,b=0,d=0,g=0,x=0,v=0,S=0,w=0,y=0,_=0,T=0,A=0,E=0;l.sort(k3);for(let P=0,B=l.length;P<B;P++){let N=l[P],U=N.color,F=N.intensity,k=N.distance,J=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===cr?J=N.shadow.map.texture:J=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)m+=U.r*F,f+=U.g*F,p+=U.b*F;else if(N.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(N.sh.coefficients[G],F);E++}else if(N.isSunLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,ot=e.get(N);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[M]=ot,n.sunShadowMap[M]=J;let ut=Q.getViewportCount();for(let lt=0;lt<ut;lt++)n.sunShadowMatrix[b+lt]=Q.getMatrix(lt),n.sunShadowCascade[b+lt]=Q._cascadeData[lt];b+=ut,M++}n.sun[u]=G,u++}else if(N.isDirectionalLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,ot=e.get(N);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,n.directionalShadow[d]=ot,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=N.shadow.matrix,w++}n.directional[d]=G,d++}else if(N.isSpotLight){let G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=k,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,n.spot[x]=G;let Q=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,Q.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[x]=Q.matrix,N.castShadow){let ot=e.get(N);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,n.spotShadow[x]=ot,n.spotShadowMap[x]=J,_++}x++}else if(N.isRectAreaLight){let G=t.get(N);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=G,v++}else if(N.isPointLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let Q=N.shadow,ot=e.get(N);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,ot.shadowCameraNear=Q.camera.near,ot.shadowCameraFar=Q.camera.far,n.pointShadow[g]=ot,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=G,g++}else if(N.isHemisphereLight){let G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(F),G.groundColor.copy(N.groundColor).multiplyScalar(F),n.hemi[S]=G,S++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=f,n.ambient[2]=p;let L=n.hash;(L.sunLength!==u||L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==v||L.hemiLength!==S||L.numSunShadows!==M||L.numDirectionalShadows!==w||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==E)&&(n.sun.length=u,n.directional.length=d,n.spot.length=x,n.rectArea.length=v,n.point.length=g,n.hemi.length=S,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,L.sunLength=u,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=v,L.hemiLength=S,L.numSunShadows=M,L.numDirectionalShadows=w,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=E,n.version=O3++)}h(a,"setup");function c(l,m){let f=0,p=0,u=0,M=0,b=0,d=0,g=m.matrixWorldInverse;for(let x=0,v=l.length;x<v;x++){let S=l[x];if(S.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(S.isSpotLight){let w=n.spot[M];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),M++}else if(S.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),d++}}}return h(c,"setupView"),{setup:a,setupView:c,state:n}}h(z3,"WebGLLights");function F0(i){let t=new z3(i),e=[],n=[],s=[];function r(f){m.camera=f,e.length=0,n.length=0,s.length=0}h(r,"init");function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}h(o,"pushLight");function a(f){n.push(f)}h(a,"pushShadow");function c(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}h(c,"setupLights");function l(f){t.setupView(e,f)}h(l,"setupLightsView");let m={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}h(F0,"WebGLRenderState");function B3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new F0(i),t.set(s,[a])):r>=o.length?(a=new F0(i),o.push(a)):a=o[r],a}h(e,"get");function n(){t=new WeakMap}return h(n,"dispose"),{get:e,dispose:n}}h(B3,"WebGLRenderStates");var V3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,H3=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],W3=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],O0=new he,$a=new j,Nu=new j;function X3(i,t,e){let n=new nr,s=new oe,r=new oe,o=new Ye,a=new Io,c=new Tc,l={},m=e.maxTextureSize,f={[hs]:Yn,[Yn]:hs,[mn]:mn},p=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:V3,fragmentShader:G3}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let M=new Ae;M.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ee(M,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let g=this.type;this.render=function(y,_,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===Pp&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(zi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let B=g!==this.type;B&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=y.length;N<U;N++){let F=y[N],k=F.shadow;if(k===void 0){ve("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let J=k.getFrameExtents();s.multiply(J),r.copy(k.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/J.x),s.x=r.x*J.x,k.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/J.y),s.y=r.y*J.y,k.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Uo){if(F.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Wn(s.x,s.y,{format:cr,type:es,minFilter:We,magFilter:We,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new ji(s.x,s.y,hi),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=Ps,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn}else F.isPointLight?(k.map=new Ja(s.x),k.map.depthTexture=new Sa(s.x,Ci)):(k.map=new Wn(s.x,s.y),k.map.depthTexture=new ji(s.x,s.y,Ci)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=Ps,this.type===Vr?(k.map.depthTexture.compareFunction=G?Mu:_u,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,T);let ot=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let ut=0;ut<Q;ut++){let lt=k.getCamera(ut);if(F.isPointLight){let Y=k.camera,nt=k.matrix,ct=F.distance||Y.far;ct!==Y.far&&(Y.far=ct,Y.updateProjectionMatrix()),$a.setFromMatrixPosition(F.matrixWorld),Y.position.copy($a),Nu.copy(Y.position),Nu.add(H3[ut]),Y.up.copy(W3[ut]),Y.lookAt(Nu),Y.updateMatrixWorld(),nt.makeTranslation(-$a.x,-$a.y,-$a.z),O0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(O0,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(ut);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(o)}n=k.getFrustum(ut),S(_,T,lt,F,ot,this.type)}k.isPointLightShadow!==!0&&this.type===Uo&&x(k,T),k.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(A,E,L)};function x(y,_){let T=t.update(b);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new Wn(s.x,s.y,{format:cr,type:es}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,T,p,b,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,T,u,b,null)}h(x,"VSMPass");function v(y,_,T,A){let E=null,L=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)E=L;else if(E=T.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=E.uuid,B=_.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let U=N[B];U===void 0&&(U=E.clone(),N[B]=U,_.addEventListener("dispose",w)),E=U}if(E.visible=_.visible,E.wireframe=_.wireframe,A===Uo?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:f[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=T}return E}h(v,"getDepthMaterial");function S(y,_,T,A,E,L){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Uo)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let N=t.update(y),U=y.material;if(Array.isArray(U)){let F=N.groups;for(let k=0,J=F.length;k<J;k++){let G=F[k],Q=U[G.materialIndex];if(Q&&Q.visible){let ot=v(y,Q,A,L);y.onBeforeShadow(i,y,_,T,N,ot,G),i.renderBufferDirect(T,null,N,ot,y,G),y.onAfterShadow(i,y,_,T,N,ot,G)}}}else if(U.visible){let F=v(y,U,A,L);y.onBeforeShadow(i,y,_,T,N,F,null),i.renderBufferDirect(T,null,N,F,y,null),y.onAfterShadow(i,y,_,T,N,F,null)}}let B=y.children;for(let N=0,U=B.length;N<U;N++)S(B[N],_,T,A,E,L)}h(S,"renderObject");function w(y){y.target.removeEventListener("dispose",w);for(let T in l){let A=l[T],E=y.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}h(w,"onMaterialDispose")}h(X3,"WebGLShadowMap");function q3(i,t){function e(){let $=!1,Ut=new Ye,Pt=null,Wt=new Ye(0,0,0,0);return{setMask:h(function(Vt){Pt!==Vt&&!$&&(i.colorMask(Vt,Vt,Vt,Vt),Pt=Vt)},"setMask"),setLocked:h(function(Vt){$=Vt},"setLocked"),setClear:h(function(Vt,qt,Qt,ge,$t){$t===!0&&(Vt*=ge,qt*=ge,Qt*=ge),Ut.set(Vt,qt,Qt,ge),Wt.equals(Ut)===!1&&(i.clearColor(Vt,qt,Qt,ge),Wt.copy(Ut))},"setClear"),reset:h(function(){$=!1,Pt=null,Wt.set(-1,0,0,0)},"reset")}}h(e,"ColorBuffer");function n(){let $=!1,Ut=!1,Pt=null,Wt=null,Vt=null;return{setReversed:h(function(qt){if(Ut!==qt){let Qt=t.get("EXT_clip_control");qt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Ut=qt;let ge=Vt;Vt=null,this.setClear(ge)}},"setReversed"),getReversed:h(function(){return Ut},"getReversed"),setTest:h(function(qt){qt?D(i.DEPTH_TEST):W(i.DEPTH_TEST)},"setTest"),setMask:h(function(qt){Pt!==qt&&!$&&(i.depthMask(qt),Pt=qt)},"setMask"),setFunc:h(function(qt){if(Ut&&(qt=l0[qt]),Wt!==qt){switch(qt){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case _o:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=qt}},"setFunc"),setLocked:h(function(qt){$=qt},"setLocked"),setClear:h(function(qt){Vt!==qt&&(Vt=qt,Ut&&(qt=1-qt),i.clearDepth(qt))},"setClear"),reset:h(function(){$=!1,Pt=null,Wt=null,Vt=null,Ut=!1},"reset")}}h(n,"DepthBuffer");function s(){let $=!1,Ut=null,Pt=null,Wt=null,Vt=null,qt=null,Qt=null,ge=null,$t=null;return{setTest:h(function(fe){$||(fe?D(i.STENCIL_TEST):W(i.STENCIL_TEST))},"setTest"),setMask:h(function(fe){Ut!==fe&&!$&&(i.stencilMask(fe),Ut=fe)},"setMask"),setFunc:h(function(fe,_e,O){(Pt!==fe||Wt!==_e||Vt!==O)&&(i.stencilFunc(fe,_e,O),Pt=fe,Wt=_e,Vt=O)},"setFunc"),setOp:h(function(fe,_e,O){(qt!==fe||Qt!==_e||ge!==O)&&(i.stencilOp(fe,_e,O),qt=fe,Qt=_e,ge=O)},"setOp"),setLocked:h(function(fe){$=fe},"setLocked"),setClear:h(function(fe){$t!==fe&&(i.clearStencil(fe),$t=fe)},"setClear"),reset:h(function(){$=!1,Ut=null,Pt=null,Wt=null,Vt=null,qt=null,Qt=null,ge=null,$t=null},"reset")}}h(s,"StencilBuffer");let r=new e,o=new n,a=new s,c={},l=new WeakMap,m={},f={},p={},u=new WeakMap,M=[],b=null,d=!1,g=null,x=null,v=null,S=null,w=null,y=null,_=null,T=new jt(0,0,0),A=0,E=!1,L=null,P=null,B=null,N=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=J>=2);let Q=null,ot={},ut=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),Y=new Ye().fromArray(ut),nt=new Ye().fromArray(lt);function ct($,Ut,Pt,Wt){let Vt=new Uint8Array(4),qt=i.createTexture();i.bindTexture($,qt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<Pt;Qt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(Ut+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return qt}h(ct,"createTexture");let V={};V[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(_o),ht(!1),At(tu),D(i.CULL_FACE),Tt(zi);function D($){m[$]!==!0&&(i.enable($),m[$]=!0)}h(D,"enable");function W($){m[$]!==!1&&(i.disable($),m[$]=!1)}h(W,"disable");function K($,Ut){return p[$]!==Ut?(i.bindFramebuffer($,Ut),p[$]=Ut,$===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Ut),$===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}h(K,"bindFramebuffer");function Z($,Ut){let Pt=M,Wt=!1;if($){Pt=u.get(Ut),Pt===void 0&&(Pt=[],u.set(Ut,Pt));let Vt=$.textures;if(Pt.length!==Vt.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,Qt=Vt.length;qt<Qt;qt++)Pt[qt]=i.COLOR_ATTACHMENT0+qt;Pt.length=Vt.length,Wt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(Pt)}h(Z,"drawBuffers");function it($){return b!==$?(i.useProgram($),b=$,!0):!1}h(it,"useProgram");let pt={[Hr]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Dp]:i.FUNC_REVERSE_SUBTRACT};pt[Up]=i.MIN,pt[Np]=i.MAX;let gt={[Fp]:i.ZERO,[Op]:i.ONE,[kp]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[su]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[Vp]:i.ONE_MINUS_DST_ALPHA,[Xp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Zp]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt($,Ut,Pt,Wt,Vt,qt,Qt,ge,$t,fe){if($===zi){d===!0&&(W(i.BLEND),d=!1);return}if(d===!1&&(D(i.BLEND),d=!0),$!==Ip){if($!==g||fe!==E){if((x!==Hr||w!==Hr)&&(i.blendEquation(i.FUNC_ADD),x=Hr,w=Hr),fe)switch($){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",$);break}else switch($){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",$);break}v=null,S=null,y=null,_=null,T.set(0,0,0),A=0,g=$,E=fe}return}Vt=Vt||Ut,qt=qt||Pt,Qt=Qt||Wt,(Ut!==x||Vt!==w)&&(i.blendEquationSeparate(pt[Ut],pt[Vt]),x=Ut,w=Vt),(Pt!==v||Wt!==S||qt!==y||Qt!==_)&&(i.blendFuncSeparate(gt[Pt],gt[Wt],gt[qt],gt[Qt]),v=Pt,S=Wt,y=qt,_=Qt),(ge.equals(T)===!1||$t!==A)&&(i.blendColor(ge.r,ge.g,ge.b,$t),T.copy(ge),A=$t),g=$,E=!1}h(Tt,"setBlending");function Ft($,Ut){$.side===mn?W(i.CULL_FACE):D(i.CULL_FACE);let Pt=$.side===Yn;Ut&&(Pt=!Pt),ht(Pt),$.blending===lr&&$.transparent===!1?Tt(zi):Tt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Wt=$.stencilWrite;a.setTest(Wt),Wt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),X($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}h(Ft,"setMaterial");function ht($){L!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),L=$)}h(ht,"setFlipSided");function At($){$!==Cp?(D(i.CULL_FACE),$!==P&&($===tu?i.cullFace(i.BACK):$===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),P=$}h(At,"setCullFace");function Gt($){$!==B&&(k&&i.lineWidth($),B=$)}h(Gt,"setLineWidth");function X($,Ut,Pt){$?(D(i.POLYGON_OFFSET_FILL),(N!==Ut||U!==Pt)&&(N=Ut,U=Pt,o.getReversed()&&(Ut=-Ut,Pt=-Pt),i.polygonOffset(Ut,Pt))):W(i.POLYGON_OFFSET_FILL)}h(X,"setPolygonOffset");function mt($){$?D(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}h(mt,"setScissorTest");function Ct($){$===void 0&&($=i.TEXTURE0+F-1),Q!==$&&(i.activeTexture($),Q=$)}h(Ct,"activeTexture");function zt($,Ut,Pt){Pt===void 0&&(Q===null?Pt=i.TEXTURE0+F-1:Pt=Q);let Wt=ot[Pt];Wt===void 0&&(Wt={type:void 0,texture:void 0},ot[Pt]=Wt),(Wt.type!==$||Wt.texture!==Ut)&&(Q!==Pt&&(i.activeTexture(Pt),Q=Pt),i.bindTexture($,Ut||V[$]),Wt.type=$,Wt.texture=Ut)}h(zt,"bindTexture");function q(){let $=ot[Q];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}h(q,"unbindTexture");function ee(){try{i.compressedTexImage2D(...arguments)}catch($){Me("WebGLState:",$)}}h(ee,"compressedTexImage2D");function Xt(){try{i.compressedTexImage3D(...arguments)}catch($){Me("WebGLState:",$)}}h(Xt,"compressedTexImage3D");function Zt(){try{i.texSubImage2D(...arguments)}catch($){Me("WebGLState:",$)}}h(Zt,"texSubImage2D");function H(){try{i.texSubImage3D(...arguments)}catch($){Me("WebGLState:",$)}}h(H,"texSubImage3D");function st(){try{i.compressedTexSubImage2D(...arguments)}catch($){Me("WebGLState:",$)}}h(st,"compressedTexSubImage2D");function wt(){try{i.compressedTexSubImage3D(...arguments)}catch($){Me("WebGLState:",$)}}h(wt,"compressedTexSubImage3D");function bt(){try{i.texStorage2D(...arguments)}catch($){Me("WebGLState:",$)}}h(bt,"texStorage2D");function I(){try{i.texStorage3D(...arguments)}catch($){Me("WebGLState:",$)}}h(I,"texStorage3D");function C(){try{i.texImage2D(...arguments)}catch($){Me("WebGLState:",$)}}h(C,"texImage2D");function et(){try{i.texImage3D(...arguments)}catch($){Me("WebGLState:",$)}}h(et,"texImage3D");function yt($){return f[$]!==void 0?f[$]:i.getParameter($)}h(yt,"getParameter");function vt($,Ut){f[$]!==Ut&&(i.pixelStorei($,Ut),f[$]=Ut)}h(vt,"pixelStorei");function Ot($){Y.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Y.copy($))}h(Ot,"scissor");function Bt($){nt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),nt.copy($))}h(Bt,"viewport");function It($,Ut){let Pt=l.get(Ut);Pt===void 0&&(Pt=new WeakMap,l.set(Ut,Pt));let Wt=Pt.get($);Wt===void 0&&(Wt=i.getUniformBlockIndex(Ut,$.name),i.uniformBlockBinding(Ut,Wt,Wt),Pt.set($,Wt))}h(It,"updateUBOMapping");function Lt($,Ut,Pt){let Vt=l.get(Ut).get($);c[Vt]!==Pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Vt,Pt),c[Vt]=Pt)}h(Lt,"uniformBlockBinding");function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},f={},Q=null,ot={},p={},c={},u=new WeakMap,M=[],b=null,d=!1,g=null,x=null,v=null,S=null,w=null,y=null,_=null,T=new jt(0,0,0),A=0,E=!1,L=null,P=null,B=null,N=null,U=null,Y.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return h(Ht,"reset"),{buffers:{color:r,depth:o,stencil:a},enable:D,disable:W,bindFramebuffer:K,drawBuffers:Z,useProgram:it,setBlending:Tt,setMaterial:Ft,setFlipSided:ht,setCullFace:At,setLineWidth:Gt,setPolygonOffset:X,setScissorTest:mt,activeTexture:Ct,bindTexture:zt,unbindTexture:q,compressedTexImage2D:ee,compressedTexImage3D:Xt,texImage2D:C,texImage3D:et,pixelStorei:vt,getParameter:yt,updateUBOMapping:It,uniformBlockBinding:Lt,texStorage2D:bt,texStorage3D:I,texSubImage2D:Zt,texSubImage3D:H,compressedTexSubImage2D:st,compressedTexSubImage3D:wt,scissor:Ot,viewport:Bt,reset:Ht}}h(q3,"WebGLState");function Y3(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,m=new WeakMap,f=new Set,p,u=new WeakMap,M=new Set,b=new FinalizationRegistry(I=>M.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,C){return d?new OffscreenCanvas(I,C):xa("canvas")}h(g,"createCanvas");function x(I,C,et){let yt=1,vt=bt(I);if((vt.width>et||vt.height>et)&&(yt=et/Math.max(vt.width,vt.height)),yt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ot=Math.floor(yt*vt.width),Bt=Math.floor(yt*vt.height);p===void 0&&(p=g(Ot,Bt));let It=C?g(Ot,Bt):p;return It.width=Ot,It.height=Bt,It.getContext("2d").drawImage(I,0,0,Ot,Bt),ve("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Ot+"x"+Bt+")."),It}else return"data"in I&&ve("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),I;return I}h(x,"resizeImage");function v(I){return I.generateMipmaps}h(v,"textureNeedsGenerateMipmaps");function S(I){i.generateMipmap(I)}h(S,"generateMipmap");function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}h(w,"getTargetType");function y(I,C,et,yt,vt,Ot=!1){if(I!==null){if(i[I]!==void 0)return i[I];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Bt;yt&&(Bt=t.get("EXT_texture_norm16"),Bt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let It=C;if(C===i.RED&&(et===i.FLOAT&&(It=i.R32F),et===i.HALF_FLOAT&&(It=i.R16F),et===i.UNSIGNED_BYTE&&(It=i.R8),et===i.UNSIGNED_SHORT&&Bt&&(It=Bt.R16_EXT),et===i.SHORT&&Bt&&(It=Bt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(It=i.R8UI),et===i.UNSIGNED_SHORT&&(It=i.R16UI),et===i.UNSIGNED_INT&&(It=i.R32UI),et===i.BYTE&&(It=i.R8I),et===i.SHORT&&(It=i.R16I),et===i.INT&&(It=i.R32I)),C===i.RG&&(et===i.FLOAT&&(It=i.RG32F),et===i.HALF_FLOAT&&(It=i.RG16F),et===i.UNSIGNED_BYTE&&(It=i.RG8),et===i.UNSIGNED_SHORT&&Bt&&(It=Bt.RG16_EXT),et===i.SHORT&&Bt&&(It=Bt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(It=i.RG8UI),et===i.UNSIGNED_SHORT&&(It=i.RG16UI),et===i.UNSIGNED_INT&&(It=i.RG32UI),et===i.BYTE&&(It=i.RG8I),et===i.SHORT&&(It=i.RG16I),et===i.INT&&(It=i.RG32I)),C===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(It=i.RGB8UI),et===i.UNSIGNED_SHORT&&(It=i.RGB16UI),et===i.UNSIGNED_INT&&(It=i.RGB32UI),et===i.BYTE&&(It=i.RGB8I),et===i.SHORT&&(It=i.RGB16I),et===i.INT&&(It=i.RGB32I)),C===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(It=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(It=i.RGBA16UI),et===i.UNSIGNED_INT&&(It=i.RGBA32UI),et===i.BYTE&&(It=i.RGBA8I),et===i.SHORT&&(It=i.RGBA16I),et===i.INT&&(It=i.RGBA32I)),C===i.RGB&&(et===i.UNSIGNED_SHORT&&Bt&&(It=Bt.RGB16_EXT),et===i.SHORT&&Bt&&(It=Bt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(It=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(It=i.R11F_G11F_B10F)),C===i.RGBA){let Lt=Ot?ga:Ne.getTransfer(vt);et===i.FLOAT&&(It=i.RGBA32F),et===i.HALF_FLOAT&&(It=i.RGBA16F),et===i.UNSIGNED_BYTE&&(It=Lt===qe?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Bt&&(It=Bt.RGBA16_EXT),et===i.SHORT&&Bt&&(It=Bt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(It=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(It=i.RGB5_A1)}return(It===i.R16F||It===i.R32F||It===i.RG16F||It===i.RG32F||It===i.RGBA16F||It===i.RGBA32F)&&t.get("EXT_color_buffer_float"),It}h(y,"getInternalFormat");function _(I,C){let et;return I?C===null||C===Ci||C===Xr?et=i.DEPTH24_STENCIL8:C===hi?et=i.DEPTH32F_STENCIL8:C===Fo&&(et=i.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ci||C===Xr?et=i.DEPTH_COMPONENT24:C===hi?et=i.DEPTH_COMPONENT32F:C===Fo&&(et=i.DEPTH_COMPONENT16),et}h(_,"getInternalDepthFormat");function T(I,C){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bn&&I.minFilter!==We?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}h(T,"getMipLevels");function A(I){let C=new WeakRef(I);n.get(I).__ref=C,M.add(C),b.register(I,C,C)}h(A,"track");function E(I){let C=n.get(I).__ref;C!==void 0&&(M.delete(C),b.unregister(C))}h(E,"untrack");function L(I){B(I.target)}h(L,"onTextureDispose");function P(I){N(I.target)}h(P,"onRenderTargetDispose");function B(I){I.removeEventListener("dispose",L),E(I),F(I),I.isVideoTexture&&m.delete(I),I.isHTMLTexture&&f.delete(I)}h(B,"destroyTexture");function N(I){I.removeEventListener("dispose",P),E(I),J(I)}h(N,"destroyRenderTarget");function U(){for(let I of M){let C=I.deref();C!==void 0&&(C.isRenderTarget===!0?N(C):B(C))}M.clear(),f.clear()}h(U,"dispose");function F(I){let C=n.get(I);if(C.__webglInit===void 0)return;let et=I.source,yt=u.get(et);if(yt){let vt=yt[C.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&k(I),Object.keys(yt).length===0&&u.delete(et)}n.remove(I)}h(F,"deallocateTexture");function k(I){let C=n.get(I);i.deleteTexture(C.__webglTexture);let et=I.source,yt=u.get(et);delete yt[C.__cacheKey],o.memory.textures--}h(k,"deleteTexture");function J(I){let C=n.get(I);C.__depthDisposeCallback&&C.__depthDisposeCallback();let et=I.depthTexture;if(et&&et.renderTarget===I&&B(et),I.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(C.__webglFramebuffer[vt]))for(let Ot=0;Ot<C.__webglFramebuffer[vt].length;Ot++)i.deleteFramebuffer(C.__webglFramebuffer[vt][Ot]);else i.deleteFramebuffer(C.__webglFramebuffer[vt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[vt])}else{if(Array.isArray(C.__webglFramebuffer))for(let vt=0;vt<C.__webglFramebuffer.length;vt++)i.deleteFramebuffer(C.__webglFramebuffer[vt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let vt=0;vt<C.__webglColorRenderbuffer.length;vt++)C.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[vt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let yt=I.textures;for(let vt=0,Ot=yt.length;vt<Ot;vt++){let Bt=n.get(yt[vt]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),o.memory.textures--),n.remove(yt[vt])}n.remove(I)}h(J,"deallocateRenderTarget");let G=0;function Q(){G=0}h(Q,"resetTextureUnits");function ot(){return G}h(ot,"getTextureUnits");function ut(I){G=I}h(ut,"setTextureUnits");function lt(){let I=G;return I>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}h(lt,"allocateTextureUnit");function Y(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.mipmapsAutoUpdate),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}h(Y,"getTextureCacheKey");function nt(I,C){let et=n.get(I);if(I.isVideoTexture&&st(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&et.__version!==I.version){let yt=I.image;if(yt===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(et,I,C);return}}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+C)}h(nt,"setTexture2D");function ct(I,C){let et=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){Ft(et,I,C);return}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+C)}h(ct,"setTexture2DArray");function V(I,C){let et=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){Ft(et,I,C);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+C)}h(V,"setTexture3D");function D(I,C){let et=n.get(I);if(I.version>0&&et.__version!==I.version){ht(et,I,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+C)}h(D,"setTextureCube");let W={[dn]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[cc]:i.MIRRORED_REPEAT},K={[Bn]:i.NEAREST,[$p]:i.NEAREST_MIPMAP_NEAREST,[Ha]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[Bc]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Z={[t0]:i.NEVER,[bu]:i.ALWAYS,[e0]:i.LESS,[_u]:i.LEQUAL,[n0]:i.EQUAL,[Mu]:i.GEQUAL,[i0]:i.GREATER,[s0]:i.NOTEQUAL};function it(I,C){if(C.type===hi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===We||C.magFilter===Bc||C.magFilter===Ha||C.magFilter===cn||C.minFilter===We||C.minFilter===Bc||C.minFilter===Ha||C.minFilter===cn)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,W[C.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,W[C.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,W[C.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,K[C.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,K[C.minFilter]),C.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Z[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Bn||C.minFilter!==Ha&&C.minFilter!==cn||C.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}h(it,"setTextureParameters");function pt(I,C){let et=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",L),A(C));let yt=C.source,vt=u.get(yt);vt===void 0&&(vt={},u.set(yt,vt));let Ot=Y(C);if(Ot!==I.__cacheKey){vt[Ot]===void 0&&(vt[Ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),vt[Ot].usedTimes++;let Bt=vt[I.__cacheKey];Bt!==void 0&&(vt[I.__cacheKey].usedTimes--,Bt.usedTimes===0&&k(C)),I.__cacheKey=Ot,I.__webglTexture=vt[Ot].texture}return et}h(pt,"initTexture");function gt(I,C,et){return Math.floor(Math.floor(I/et)/C)}h(gt,"getRow");function Tt(I,C,et,yt){let Ot=I.updateRanges;if(Ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,et,yt,C.data);else{Ot.sort(($,Ut)=>$.start-Ut.start);let Bt=0;for(let $=1;$<Ot.length;$++){let Ut=Ot[Bt],Pt=Ot[$],Wt=Ut.start+Ut.count,Vt=gt(Pt.start,C.width,4),qt=gt(Ut.start,C.width,4);Pt.start<=Wt+1&&Vt===qt&&gt(Pt.start+Pt.count-1,C.width,4)===Vt?Ut.count=Math.max(Ut.count,Pt.start+Pt.count-Ut.start):(++Bt,Ot[Bt]=Pt)}Ot.length=Bt+1;let It=e.getParameter(i.UNPACK_ROW_LENGTH),Lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let $=0,Ut=Ot.length;$<Ut;$++){let Pt=Ot[$],Wt=Math.floor(Pt.start/4),Vt=Math.ceil(Pt.count/4),qt=Wt%C.width,Qt=Math.floor(Wt/C.width),ge=Vt,$t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(i.TEXTURE_2D,0,qt,Qt,ge,$t,et,yt,C.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,It),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht)}}h(Tt,"updateTexture");function Ft(I,C,et){let yt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(yt=i.TEXTURE_3D);let vt=pt(I,C),Ot=C.source;e.bindTexture(yt,I.__webglTexture,i.TEXTURE0+et);let Bt=n.get(Ot);if(Ot.version!==Bt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let $t=Ne.getPrimaries(Ne.workingColorSpace),fe=C.colorSpace===Us?null:Ne.getPrimaries(C.colorSpace),_e=C.colorSpace===Us||$t===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let Lt=x(C.image,!1,s.maxTextureSize);Lt=wt(C,Lt);let Ht=r.convert(C.format,C.colorSpace),$=r.convert(C.type),Ut=y(C.internalFormat,Ht,$,C.normalized,C.colorSpace,C.isVideoTexture);it(yt,C);let Pt,Wt=C.mipmaps,Vt=C.isVideoTexture!==!0,qt=Bt.__version===void 0||vt===!0,Qt=Ot.dataReady,ge=T(C,Lt);if(C.isDepthTexture)Ut=_(C.format===Ds,C.type),qt&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ut,Lt.width,Lt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,Lt.width,Lt.height,0,Ht,$,null));else if(C.isDataTexture)if(Wt.length>0){Vt&&qt&&e.texStorage2D(i.TEXTURE_2D,ge,Ut,Wt[0].width,Wt[0].height);for(let $t=0,fe=Wt.length;$t<fe;$t++)Pt=Wt[$t],Vt?Qt&&e.texSubImage2D(i.TEXTURE_2D,$t,0,0,Pt.width,Pt.height,Ht,$,Pt.data):e.texImage2D(i.TEXTURE_2D,$t,Ut,Pt.width,Pt.height,0,Ht,$,Pt.data);C.generateMipmaps=!1}else Vt?(qt&&e.texStorage2D(i.TEXTURE_2D,ge,Ut,Lt.width,Lt.height),Qt&&Tt(C,Lt,Ht,$)):e.texImage2D(i.TEXTURE_2D,0,Ut,Lt.width,Lt.height,0,Ht,$,Lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Vt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ut,Wt[0].width,Wt[0].height,Lt.depth);for(let $t=0,fe=Wt.length;$t<fe;$t++)if(Pt=Wt[$t],C.format!==ei)if(Ht!==null)if(Vt){if(Qt)if(C.layerUpdates.size>0){let _e=Du(Pt.width,Pt.height,C.format,C.type);for(let O of C.layerUpdates){let tt=Pt.data.subarray(O*_e/Pt.data.BYTES_PER_ELEMENT,(O+1)*_e/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$t,0,0,O,Pt.width,Pt.height,1,Ht,tt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$t,0,0,0,Pt.width,Pt.height,Lt.depth,Ht,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$t,Ut,Pt.width,Pt.height,Lt.depth,0,Pt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?Qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$t,0,0,0,Pt.width,Pt.height,Lt.depth,Ht,$,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$t,Ut,Pt.width,Pt.height,Lt.depth,0,Ht,$,Pt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Vt&&qt&&e.texStorage2D(i.TEXTURE_2D,ge,Ut,Wt[0].width,Wt[0].height);for(let $t=0,fe=Wt.length;$t<fe;$t++)Pt=Wt[$t],C.format!==ei?Ht!==null?Vt?Qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,$t,0,0,Pt.width,Pt.height,Ht,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,$t,Ut,Pt.width,Pt.height,0,Pt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?Qt&&e.texSubImage2D(i.TEXTURE_2D,$t,0,0,Pt.width,Pt.height,Ht,$,Pt.data):e.texImage2D(i.TEXTURE_2D,$t,Ut,Pt.width,Pt.height,0,Ht,$,Pt.data)}else if(C.isDataArrayTexture)if(Vt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ut,Lt.width,Lt.height,Lt.depth),Qt)if(C.layerUpdates.size>0){let $t=Du(Lt.width,Lt.height,C.format,C.type);for(let fe of C.layerUpdates){let _e=Lt.data.subarray(fe*$t/Lt.data.BYTES_PER_ELEMENT,(fe+1)*$t/Lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,Lt.width,Lt.height,1,Ht,$,_e)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,Ht,$,Lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,Lt.width,Lt.height,Lt.depth,0,Ht,$,Lt.data);else if(C.isData3DTexture)Vt?(qt&&e.texStorage3D(i.TEXTURE_3D,ge,Ut,Lt.width,Lt.height,Lt.depth),Qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,Ht,$,Lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,Lt.width,Lt.height,Lt.depth,0,Ht,$,Lt.data);else if(C.isFramebufferTexture){if(qt)if(Vt)e.texStorage2D(i.TEXTURE_2D,ge,Ut,Lt.width,Lt.height);else{let $t=Lt.width,fe=Lt.height;for(let _e=0;_e<ge;_e++)e.texImage2D(i.TEXTURE_2D,_e,Ut,$t,fe,0,Ht,$,null),$t>>=1,fe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let $t=i.canvas;if($t.hasAttribute("layoutsubtree")||$t.setAttribute("layoutsubtree","true"),Lt.parentNode!==$t){$t.appendChild(Lt),f.add(C),$t.onpaint=fe=>{let _e=fe.changedElements;for(let O of f)_e.includes(O.image)&&(O.needsUpdate=!0)},$t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Lt);else{let _e=i.RGBA,O=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_e,O,tt,Lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(Vt&&qt){let $t=bt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,ge,Ut,$t.width,$t.height)}for(let $t=0,fe=Wt.length;$t<fe;$t++)Pt=Wt[$t],Vt?Qt&&e.texSubImage2D(i.TEXTURE_2D,$t,0,0,Ht,$,Pt):e.texImage2D(i.TEXTURE_2D,$t,Ut,Ht,$,Pt);C.generateMipmaps=!1}else if(Vt){if(qt){let $t=bt(Lt);e.texStorage2D(i.TEXTURE_2D,ge,Ut,$t.width,$t.height)}Qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,$,Lt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,Ht,$,Lt);v(C)&&C.mipmapsAutoUpdate===!0&&S(yt),Bt.__version=Ot.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}h(Ft,"uploadTexture");function ht(I,C,et){if(C.image.length!==6)return;let yt=pt(I,C),vt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+et);let Ot=n.get(vt);if(vt.version!==Ot.__version||yt===!0){e.activeTexture(i.TEXTURE0+et);let Bt=Ne.getPrimaries(Ne.workingColorSpace),It=C.colorSpace===Us?null:Ne.getPrimaries(C.colorSpace),Lt=C.colorSpace===Us||Bt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Ht=C.isCompressedTexture||C.image[0].isCompressedTexture,$=C.image[0]&&C.image[0].isDataTexture,Ut=[];for(let O=0;O<6;O++)!Ht&&!$?Ut[O]=x(C.image[O],!0,s.maxCubemapSize):Ut[O]=$?C.image[O].image:C.image[O],Ut[O]=wt(C,Ut[O]);let Pt=Ut[0],Wt=r.convert(C.format,C.colorSpace),Vt=r.convert(C.type),qt=y(C.internalFormat,Wt,Vt,C.normalized,C.colorSpace),Qt=C.isVideoTexture!==!0,ge=Ot.__version===void 0||yt===!0,$t=vt.dataReady,fe=T(C,Pt);it(i.TEXTURE_CUBE_MAP,C);let _e;if(C.isDepthTexture){if(qt=_(C.format===Ds,C.type),ge)if(Qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,qt,Pt.width,Pt.height);else for(let O=0;O<6;O++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,qt,Pt.width,Pt.height,0,Wt,Vt,null)}else if(Ht){Qt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,qt,Pt.width,Pt.height);for(let O=0;O<6;O++){_e=Ut[O].mipmaps;for(let tt=0;tt<_e.length;tt++){let ft=_e[tt];C.format!==ei?Wt!==null?Qt?$t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt,0,0,ft.width,ft.height,Wt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt,qt,ft.width,ft.height,0,ft.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt,0,0,ft.width,ft.height,Wt,Vt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt,qt,ft.width,ft.height,0,Wt,Vt,ft.data)}}}else{if(_e=C.mipmaps,Qt&&ge){_e.length>0&&fe++;let O=bt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,qt,O.width,O.height)}for(let O=0;O<6;O++)if($){Qt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Ut[O].width,Ut[O].height,Wt,Vt,Ut[O].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,qt,Ut[O].width,Ut[O].height,0,Wt,Vt,Ut[O].data);for(let tt=0;tt<_e.length;tt++){let Mt=_e[tt].image[O].image;Qt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt+1,0,0,Mt.width,Mt.height,Wt,Vt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt+1,qt,Mt.width,Mt.height,0,Wt,Vt,Mt.data)}}else{Qt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Wt,Vt,Ut[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,qt,Wt,Vt,Ut[O]);for(let tt=0;tt<_e.length;tt++){let ft=_e[tt];Qt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt+1,0,0,Wt,Vt,ft.image[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,tt+1,qt,Wt,Vt,ft.image[O])}}}v(C)&&C.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ot.__version=vt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}h(ht,"uploadCubeTexture");function At(I,C,et,yt,vt,Ot){let Bt=r.convert(et.format,et.colorSpace),It=r.convert(et.type),Lt=y(et.internalFormat,Bt,It,et.normalized,et.colorSpace),Ht=n.get(C),$=n.get(et);if($.__renderTarget=C,!Ht.__hasExternalTextures){let Ut=Math.max(1,C.width>>Ot),Pt=Math.max(1,C.height>>Ot);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Ot,Lt,Ut,Pt,C.depth,0,Bt,It,null):e.texImage2D(vt,Ot,Lt,Ut,Pt,0,Bt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),H(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,vt,$.__webglTexture,0,Zt(C)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,vt,$.__webglTexture,Ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}h(At,"setupFrameBufferTexture");function Gt(I,C,et){if(i.bindRenderbuffer(i.RENDERBUFFER,I),C.depthBuffer){let yt=C.depthTexture,vt=yt&&yt.isDepthTexture?yt.type:null,Ot=_(C.stencilBuffer,vt),Bt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;H(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(C),Ot,C.width,C.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(C),Ot,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,I)}else{let yt=C.textures;for(let vt=0;vt<yt.length;vt++){let Ot=yt[vt],Bt=r.convert(Ot.format,Ot.colorSpace),It=r.convert(Ot.type),Lt=y(Ot.internalFormat,Bt,It,Ot.normalized,Ot.colorSpace);H(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(C),Lt,C.width,C.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(C),Lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}h(Gt,"setupRenderBufferStorage");function X(I,C,et){let yt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(C.depthTexture);vt.__renderTarget=C;let Ot=yt?C.depthTexture.image[0]:C.depthTexture.image;(!vt.__webglTexture||Ot.width!==C.width||Ot.height!==C.height)&&(Ot.width=C.width,Ot.height=C.height,C.depthTexture.needsUpdate=!0),yt?D(C.depthTexture,0):nt(C.depthTexture,0);let Bt=vt.__webglTexture,It=Zt(C),Lt=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Ht=C.depthTexture.format===Ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ps)H(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,Lt,Bt,0,It):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,Lt,Bt,0);else if(C.depthTexture.format===Ds)H(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,Lt,Bt,0,It):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,Lt,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}h(X,"setupDepthTexture");function mt(I){let C=n.get(I),et=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let yt=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),yt){let vt=h(()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,yt.removeEventListener("dispose",vt)},"disposeEvent");yt.addEventListener("dispose",vt),C.__depthDisposeCallback=vt}C.__boundDepthTexture=yt}if(I.depthTexture&&!C.__autoAllocateDepthBuffer)if(et)for(let yt=0;yt<6;yt++)X(C.__webglFramebuffer[yt],I,yt);else I.texture.mipmaps.length>0?X(C.__webglFramebuffer[0],I,0):X(C.__webglFramebuffer,I,0);else if(et){C.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[yt]),C.__webglDepthbuffer[yt]===void 0)C.__webglDepthbuffer[yt]=i.createRenderbuffer(),Gt(C.__webglDepthbuffer[yt],I,!1);else{let vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=C.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ot)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Gt(C.__webglDepthbuffer,I,!1);else{let vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}h(mt,"setupDepthRenderbuffer");function Ct(I,C,et){let yt=n.get(I);C!==void 0&&At(yt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&mt(I)}h(Ct,"rebindTextures");function zt(I){let C=I.texture,et=n.get(I),yt=n.get(C);I.addEventListener("dispose",P),A(I);let vt=I.textures,Ot=I.isWebGLCubeRenderTarget===!0,Bt=vt.length>1;if(Bt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=C.version,o.memory.textures++),Ot){et.__webglFramebuffer=[];for(let It=0;It<6;It++)if(C.mipmaps.length>0){et.__webglFramebuffer[It]=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)et.__webglFramebuffer[It][Lt]=i.createFramebuffer()}else et.__webglFramebuffer[It]=i.createFramebuffer()}else{if(C.mipmaps.length>0){et.__webglFramebuffer=[];for(let It=0;It<C.mipmaps.length;It++)et.__webglFramebuffer[It]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let It=0,Lt=vt.length;It<Lt;It++){let Ht=n.get(vt[It]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&H(I)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let It=0;It<vt.length;It++){let Lt=vt[It];et.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[It]);let Ht=r.convert(Lt.format,Lt.colorSpace),$=r.convert(Lt.type),Ut=y(Lt.internalFormat,Ht,$,Lt.normalized,Lt.colorSpace,I.isXRRenderTarget===!0),Pt=Zt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Ut,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,et.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(et.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ot){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),it(i.TEXTURE_CUBE_MAP,C);for(let It=0;It<6;It++)if(C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)At(et.__webglFramebuffer[It][Lt],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Lt);else At(et.__webglFramebuffer[It],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);v(C)?S(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let It=0,Lt=vt.length;It<Lt;It++){let Ht=vt[It],$=n.get(Ht),Ut=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,$.__webglTexture),it(Ut,Ht),At(et.__webglFramebuffer,I,Ht,i.COLOR_ATTACHMENT0+It,Ut,0),v(Ht)&&S(Ut)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,yt.__webglTexture),it(It,C),C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)At(et.__webglFramebuffer[Lt],I,C,i.COLOR_ATTACHMENT0,It,Lt);else At(et.__webglFramebuffer,I,C,i.COLOR_ATTACHMENT0,It,0);v(C)?S(It):C.mipmaps.length>0&&i.texParameteri(It,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&mt(I)}h(zt,"setupRenderTarget");function q(I){let C=I.textures;for(let et=0,yt=C.length;et<yt;et++){let vt=C[et];if(v(vt)&&vt.mipmapsAutoUpdate===!0){let Ot=w(I),Bt=n.get(vt).__webglTexture;e.bindTexture(Ot,Bt),S(Ot),e.unbindTexture()}}}h(q,"updateRenderTargetMipmap");let ee=[];function Xt(I){if(I.samples>0){if(H(I)===!1){let C=I.textures,et=I.width,yt=I.height,vt=i.COLOR_BUFFER_BIT,Ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(I),It=C.length>1;if(It)for(let Ht=0;Ht<C.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ht=0;Ht<C.length;Ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ht]);let $=n.get(C[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,et,yt,0,0,et,yt,vt,i.NEAREST),c===!0&&(ee.length=0,ee.push(i.COLOR_ATTACHMENT0+Ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ee.push(Ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let Ht=0;Ht<C.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ht]);let $=n.get(C[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let C=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}h(Xt,"updateMultisampleRenderTarget");function Zt(I){return Math.min(s.maxSamples,I.samples)}h(Zt,"getRenderTargetSamples");function H(I){let C=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}h(H,"useMultisampledRTT");function st(I){let C=o.render.frame;m.get(I)!==C&&(m.set(I,C),I.update())}h(st,"updateVideoTexture");function wt(I,C){let et=I.colorSpace,yt=I.format,vt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||et!==ma&&et!==Us&&(Ne.getTransfer(et)===qe?(yt!==ei||vt!==di)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",et)),C}h(wt,"verifyColorSpace");function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}h(bt,"getDimensions"),this.allocateTextureUnit=lt,this.resetTextureUnits=Q,this.getTextureUnits=ot,this.setTextureUnits=ut,this.setTexture2D=nt,this.setTexture2DArray=ct,this.setTexture3D=V,this.setTextureCube=D,this.rebindTextures=Ct,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=H,this.dispose=U}h(Y3,"WebGLTextures");function Z3(i,t){function e(n,s=Us){let r,o=Ne.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===es)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===vu)return i.RGB;if(n===ei)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===us)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===cr)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===Kc||n===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Jc||n===Qc||n===th||n===eh||n===Za||n===nh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Jc)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===th)return r.COMPRESSED_R11_EAC;if(n===eh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===fh||n===uh||n===dh||n===ph||n===mh||n===gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ih)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ah)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ch)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ph)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xh||n===vh||n===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xh)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===Mh||n===Ka||n===bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return h(e,"convert"),{convert:e}}h(Z3,"WebGLUtils");var K3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$3=`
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

}`,Gu=class{static{h(this,"WebXRDepthSensing")}constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:K3,fragmentShader:$3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends ls{static{h(this,"WebXRManager")}constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,m=null,f=null,p=null,u=null,M=null,b=typeof XRWebGLBinding<"u",d=new Gu,g={},x=e.getContextAttributes(),v=null,S=null,w=[],y=[],_=new oe,T=null,A=null,E=new zn;E.viewport=new Ye;let L=new zn;L.viewport=new Ye;let P=[E,L],B=new Fc,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=w[Y];return nt===void 0&&(nt=new Ao,w[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=w[Y];return nt===void 0&&(nt=new Ao,w[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=w[Y];return nt===void 0&&(nt=new Ao,w[Y]=nt),nt.getHandSpace()};function F(Y){let nt=y.indexOf(Y.inputSource);if(nt===-1)return;let ct=w[nt];ct!==void 0&&(ct.update(Y.inputSource,Y.frame,l||o),ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}h(F,"onSessionEvent");function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<w.length;Y++){let nt=y[Y];nt!==null&&(y[Y]=null,w[Y].disconnect(nt))}N=null,U=null,d.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(v),u=null,p=null,f=null,s=null,S=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}h(k,"onSessionEnd"),this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,V=null,D=null;x.depth&&(D=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?Ds:Ps,V=x.stencil?Xr:Ci);let W={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(W),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new Wn(p.textureWidth,p.textureHeight,{format:ei,type:di,depthTexture:new ji(p.textureWidth,p.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Wn(u.framebufferWidth,u.framebufferHeight,{format:ei,type:di,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(Y){for(let nt=0;nt<Y.removed.length;nt++){let ct=Y.removed[nt],V=y.indexOf(ct);V>=0&&(y[V]=null,w[V].disconnect(ct))}for(let nt=0;nt<Y.added.length;nt++){let ct=Y.added[nt],V=y.indexOf(ct);if(V===-1){for(let W=0;W<w.length;W++)if(W>=y.length){y.push(ct),V=W;break}else if(y[W]===null){y[W]=ct,V=W;break}if(V===-1)break}let D=w[V];D&&D.connect(ct)}}h(J,"onInputSourcesChange");function G(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}h(G,"updateCamera"),this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,ct=Y.far;d.texture!==null&&(d.depthNear>0&&(nt=d.depthNear),d.depthFar>0&&(ct=d.depthFar)),B.near=L.near=E.near=nt,B.far=L.far=E.far=ct,(N!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,U=B.far),B.layers.mask=Y.layers.mask|6,E.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let V=Y.parent,D=B.cameras;G(B,V);for(let W=0;W<D.length;W++)G(D[W],V);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,B,V)};function Q(Y,nt,ct){ct===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=So*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}h(Q,"updateUserCamera"),this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(Y){c=Y,p!==null&&(p.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(B)},this.getCameraTexture=function(Y){return g[Y]};let ot=null;function ut(Y,nt){if(m=nt.getViewerPose(l||o),M=nt,m!==null){let ct=m.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let V=!1;ct.length!==B.cameras.length&&(B.cameras.length=0,V=!0);for(let Z=0;Z<ct.length;Z++){let it=ct[Z],pt=null;if(u!==null)pt=u.getViewport(it);else{let Tt=f.getViewSubImage(p,it);pt=Tt.viewport,Z===0&&(t.setRenderTargetTextures(S,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(S))}let gt=P[Z];gt===void 0&&(gt=new zn,gt.layers.enable(Z),gt.viewport=new Ye,P[Z]=gt),gt.matrix.fromArray(it.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(it.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(pt.x,pt.y,pt.width,pt.height),Z===0&&(B.matrix.copy(gt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),V===!0&&B.cameras.push(gt)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Z=f.getDepthInformation(ct[0]);Z&&Z.isValid&&Z.texture&&d.init(Z,s.renderState)}if(D&&D.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<ct.length;Z++){let it=ct[Z].camera;if(it){let pt=g[it];pt||(pt=new wa,g[it]=pt);let gt=f.getCameraImage(it);pt.sourceTexture=gt}}}}for(let ct=0;ct<w.length;ct++){let V=y[ct],D=w[ct];V!==null&&D!==void 0&&D.update(V,nt,l||o)}ot&&ot(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),M=null}h(ut,"onAnimationFrame");let lt=new k0;lt.setAnimationLoop(ut),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}},j3=new he,Z0=new be;Z0.set(-1,0,0,0,1,0,0,0,1);function J3(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}h(e,"refreshTransformUniform");function n(d,g){g.color.getRGB(d.fogColor.value,Pu(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}h(n,"refreshFogUniforms");function s(d,g,x,v,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),f(d,g)):g.isMeshPhongMaterial?(r(d,g),m(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),p(d,g),g.isMeshPhysicalMaterial&&u(d,g,S)):g.isMeshMatcapMaterial?(r(d,g),M(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),b(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?c(d,g,x,v):g.isSpriteMaterial?l(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}h(s,"refreshMaterialUniforms");function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===Yn&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===Yn&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let x=t.get(g),v=x.envMap,S=x.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(j3.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Z0),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}h(r,"refreshUniformsCommon");function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}h(o,"refreshUniformsLine");function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}h(a,"refreshUniformsDash");function c(d,g,x,v){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*x,d.scale.value=v*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}h(c,"refreshUniformsPoints");function l(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}h(l,"refreshUniformsSprites");function m(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}h(m,"refreshUniformsPhong");function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}h(f,"refreshUniformsToon");function p(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}h(p,"refreshUniformsStandard");function u(d,g,x){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}h(u,"refreshUniformsPhysical");function M(d,g){g.matcap&&(d.matcap.value=g.matcap)}h(M,"refreshUniformsMatcap");function b(d,g){let x=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return h(b,"refreshUniformsDistance"),{refreshFogUniforms:n,refreshMaterialUniforms:s}}h(J3,"WebGLMaterials");function Q3(i,t,e,n){let s={},r={};function o(x,v){let S=v.program;n.uniformBlockBinding(x,S,s[x.id])}h(o,"bind");function a(x,v){let S=s[x.id];S===void 0&&(M(x),S=c(x),s[x.id]=S,x.addEventListener("dispose",d));let w=v.program;n.updateUBOMapping(x,w);let y=t.render.frame;r[x.id]!==y&&(l(x),r[x.id]=y)}h(a,"update");function c(x){let v=i.createBuffer(),S=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}h(c,"createBuffer");function l(x){let v=s[x.id],S=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let y=0,_=S.length;y<_;y++){let T=S[y];if(Array.isArray(T))for(let A=0,E=T.length;A<E;A++)m(T[A],y,A,w);else m(T,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}h(l,"updateBufferData");function m(x,v,S,w){if(p(x,v,S,w)===!0){let y=x.__offset,_=x.value;if(Array.isArray(_)){let T=0;for(let A=0;A<_.length;A++){let E=_[A],L=b(E,!0);f(E,x.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}h(m,"updateUniform");function f(x,v,S){typeof x=="number"||typeof x=="boolean"?v[S]=x:x.isMatrix3?(v[S]=x.elements[0],v[S+1]=x.elements[1],v[S+2]=x.elements[2],v[S+3]=0,v[S+4]=x.elements[3],v[S+5]=x.elements[4],v[S+6]=x.elements[5],v[S+7]=0,v[S+8]=x.elements[6],v[S+9]=x.elements[7],v[S+10]=x.elements[8],v[S+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-S),S):x.toArray(v,S)}h(f,"writeUniformValue");function p(x,v,S,w){let y=x.value,_=v+"_"+S;if(Array.isArray(y)){w[_]===void 0&&(w[_]=[]);let T=w[_],A=!1;for(let E=0;E<y.length;E++)u(y[E],T,E)===!0&&(A=!0);return A}return u(y,w,_)}h(p,"hasUniformChanged");function u(x,v,S){if(v[S]===void 0)return typeof x=="number"||typeof x=="boolean"?v[S]=x:ArrayBuffer.isView(x)?v[S]=x.slice():v[S]=x.clone(),!0;{let w=v[S];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return v[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}h(u,"hasValueChanged");function M(x){let v=x.uniforms,S=0,w=16;for(let _=0,T=v.length;_<T;_++){let A=Array.isArray(v[_])?v[_]:[v[_]];for(let E=0,L=A.length;E<L;E++){let P=A[E],B=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(v[_])||Array.isArray(P.value),U=S;for(let k=0,J=B.length;k<J;k++){let G=B[k],Q=b(G,N),ot=S%w,ut=ot%Q.boundary,lt=ot+ut;S+=ut,lt!==0&&w-lt<Q.storage&&(S+=w-lt),k===0&&(U=S),S+=Q.storage}let F=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new F((S-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let y=S%w;return y>0&&(S+=w-y),x.__size=S,x.__cache={},this}h(M,"prepareUniformsGroup");function b(x,v){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}h(b,"getUniformSize");function d(x){let v=x.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}h(d,"onUniformsGroupsDispose");function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return h(g,"dispose"),{bind:o,update:a,dispose:g}}h(Q3,"WebGLUniformsGroups");var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function e_(){return ds===null&&(ds=new Tn(t_,16,16,cr,es),ds.name="DFG_LUT",ds.minFilter=We,ds.magFilter=We,ds.wrapS=Fi,ds.wrapT=Fi,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}h(e_,"getDFGLUT");var Ch=class{static{h(this,"WebGLRenderer")}constructor(t={}){let{canvas:e=r0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=di}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=o;let b=u,d=new Set([qc,Xc,Wc]),g=new Set([di,Ci,Fo,Xr,Gc,Hc]),x=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,y=null,_=[],T=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,P=null,B=null,N=null,U=null;this._outputColorSpace=sn;let F=0,k=0,J=null,G=-1,Q=null,ot=new Ye,ut=new Ye,lt=null,Y=new jt(0),nt=0,ct=e.width,V=e.height,D=1,W=null,K=null,Z=new Ye(0,0,ct,V),it=new Ye(0,0,ct,V),pt=!1,gt=new nr,Tt=new pc,Ft=!1,ht=!1,At=new he,Gt=new j,X=new Ye,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function zt(){return J===null?D:1}h(zt,"getTargetPixelRatio");let q=n;function ee(z,at){return e.getContext(z,at)}h(ee,"getContext");let Xt,Zt,H,st,wt,bt,I,C,et,yt,vt,Ot,Bt,It,Lt,Ht,$,Ut,Pt,Wt,Vt,qt,Qt;try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:m,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",_e,!1),e.addEventListener("webglcontextcreationerror",O,!1),q===null){let at="webgl2";if(q=ee(at,z),q===null)throw ee(at)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(z){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",O,!1),Me("WebGLRenderer: "+z.message),z}function ge(){Xt=new uy(q),Xt.init(),Vt=new Z3(q,Xt),Zt=new ey(q,Xt,t,Vt),H=new q3(q,Xt),Zt.reversedDepthBuffer&&p&&H.buffers.depth.setReversed(!0),B=q.createFramebuffer(),N=q.createFramebuffer(),U=q.createFramebuffer(),st=new my(q),wt=new L3,bt=new Y3(q,Xt,H,wt,Zt,Vt,st),I=new fy(E),C=new xx(q),qt=new Qv(q,C),et=new dy(q,C,st,qt),yt=new xy(q,et,C,qt,st),Ut=new gy(q,Zt,bt),Lt=new ny(wt),vt=new I3(E,I,Xt,Zt,qt,Lt),Ot=new J3(E,wt),Bt=new U3,It=new B3(Xt),$=new Jv(E,I,H,yt,M,c),Ht=new X3(E,yt,Zt),Qt=new Q3(q,st,Zt,H),Pt=new ty(q,Xt,st),Wt=new py(q,Xt,st),st.programs=vt.programs,E.capabilities=Zt,E.extensions=Xt,E.properties=wt,E.renderLists=Bt,E.shadowMap=Ht,E.state=H,E.info=st}h(ge,"initGLContext"),b!==di&&(A=new yy(b,e.width,e.height,a,s,r));let $t=new Hu(E,q);this.xr=$t,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let z=Xt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Xt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(z){z!==void 0&&(D=z,this.setSize(ct,V,!1))},this.getSize=function(z){return z.set(ct,V)},this.setSize=function(z,at,Nt=!0){if($t.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=z,V=at,e.width=Math.floor(z*D),e.height=Math.floor(at*D),Nt===!0&&(e.style.width=z+"px",e.style.height=at+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,z,at)},this.getDrawingBufferSize=function(z){return z.set(ct*D,V*D).floor()},this.setDrawingBufferSize=function(z,at,Nt){ct=z,V=at,D=Nt,e.width=Math.floor(z*Nt),e.height=Math.floor(at*Nt),this.setViewport(0,0,z,at)},this.setEffects=function(z){if(b===di){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let at=0;at<z.length;at++)if(z[at].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(ot)},this.getViewport=function(z){return z.copy(Z)},this.setViewport=function(z,at,Nt,Rt){z.isVector4?Z.set(z.x,z.y,z.z,z.w):Z.set(z,at,Nt,Rt),H.viewport(ot.copy(Z).multiplyScalar(zt()).round())},this.getScissor=function(z){return z.copy(it)},this.setScissor=function(z,at,Nt,Rt){z.isVector4?it.set(z.x,z.y,z.z,z.w):it.set(z,at,Nt,Rt),H.scissor(ut.copy(it).multiplyScalar(zt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(z){H.setScissorTest(pt=z)},this.setOpaqueSort=function(z){W=z},this.setTransparentSort=function(z){K=z},this.getClearColor=function(z){return z.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(z=!0,at=!0,Nt=!0){let Rt=0;if(z){let Dt=!1;if(J!==null){let se=J.texture.format;Dt=d.has(se)}if(Dt){let se=J.texture.type,ue=g.has(se),ie=$.getClearColor(),le=$.getClearAlpha(),me=ie.r,Te=ie.g,De=ie.b;ue?(x[0]=me,x[1]=Te,x[2]=De,x[3]=le,q.clearBufferuiv(q.COLOR,0,x)):(v[0]=me,v[1]=Te,v[2]=De,v[3]=le,q.clearBufferiv(q.COLOR,0,v))}else Rt|=q.COLOR_BUFFER_BIT}at&&(Rt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Nt&&(Rt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Rt!==0&&q.clear(Rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),P=z},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",O,!1),$.dispose(),Bt.dispose(),It.dispose(),bt.dispose(),wt.dispose(),I.dispose(),yt.dispose(),et.dispose(),qt.dispose(),Qt.dispose(),vt.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",xt),$t.removeEventListener("sessionend",dt),_t.stop()};function fe(z){z.preventDefault(),va("WebGLRenderer: Context Lost."),L=!0}h(fe,"onContextLost");function _e(){va("WebGLRenderer: Context Restored."),L=!1;let z=st.autoReset,at=Ht.enabled,Nt=Ht.autoUpdate,Rt=Ht.needsUpdate,Dt=Ht.type;ge(),st.autoReset=z,Ht.enabled=at,Ht.autoUpdate=Nt,Ht.needsUpdate=Rt,Ht.type=Dt}h(_e,"onContextRestore");function O(z){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}h(O,"onContextCreationError");function tt(z){let at=z.target;at.removeEventListener("dispose",tt),ft(at)}h(tt,"onMaterialDispose");function ft(z){Mt(z),wt.remove(z)}h(ft,"deallocateMaterial");function Mt(z){let at=wt.get(z).programs;at!==void 0&&(at.forEach(function(Nt){vt.releaseProgram(Nt)}),z.isShaderMaterial&&vt.releaseShaderCache(z))}h(Mt,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(z,at,Nt,Rt,Dt,se){at===null&&(at=mt);let ue=Dt.isMesh&&Dt.matrixWorld.determinantAffine()<0,ie=Pn(z,at,Nt,Rt,Dt);H.setMaterial(Rt,ue);let le=Nt.index,me=1;if(Rt.wireframe===!0){if(le=et.getWireframeAttribute(Nt),le===void 0)return;me=2}let Te=Nt.drawRange,De=Nt.attributes.position,de=Te.start*me,Ue=(Te.start+Te.count)*me;se!==null&&(de=Math.max(de,se.start*me),Ue=Math.min(Ue,(se.start+se.count)*me)),le!==null?(de=Math.max(de,0),Ue=Math.min(Ue,le.count)):De!=null&&(de=Math.max(de,0),Ue=Math.min(Ue,De.count));let bn=Ue-de;if(bn<0||bn===1/0)return;qt.setup(Dt,Rt,ie,Nt,le);let je,$e=Pt;if(le!==null&&(je=C.get(le),$e=Wt,$e.setIndex(je)),Dt.isMesh)Rt.wireframe===!0?(H.setLineWidth(Rt.wireframeLinewidth*zt()),$e.setMode(q.LINES)):$e.setMode(q.TRIANGLES);else if(Dt.isLine){let $n=Rt.linewidth;$n===void 0&&($n=1),H.setLineWidth($n*zt()),Dt.isLineSegments?$e.setMode(q.LINES):Dt.isLineLoop?$e.setMode(q.LINE_LOOP):$e.setMode(q.LINE_STRIP)}else Dt.isPoints?$e.setMode(q.POINTS):Dt.isSprite&&$e.setMode(q.TRIANGLES);if(Dt.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))$e.renderMultiDraw(Dt._multiDrawStarts,Dt._multiDrawCounts,Dt._multiDrawCount);else{let $n=Dt._multiDrawStarts,pe=Dt._multiDrawCounts,ai=Dt._multiDrawCount,He=le?C.get(le).bytesPerElement:1,Tr=wt.get(Rt).currentProgram.getUniforms();for(let jn=0;jn<ai;jn++)Tr.setValue(q,"_gl_DrawID",jn),$e.render($n[jn]/He,pe[jn])}else if(Dt.isInstancedMesh)$e.renderInstances(de,bn,Dt.count);else if(Nt.isInstancedBufferGeometry){let $n=Nt._maxInstanceCount!==void 0?Nt._maxInstanceCount:1/0,pe=Math.min(Nt.instanceCount,$n);$e.renderInstances(de,bn,pe)}else $e.render(de,bn)};function Et(z,at,Nt,Rt){P!==null&&z.isNodeMaterial&&P.setObject(Rt,z),Ft===!0&&Lt.setState(z,Nt,!1),z.transparent===!0&&z.side===mn&&z.forceSinglePass===!1?(z.side=Yn,z.needsUpdate=!0,re(z,at,Rt),z.side=hs,z.needsUpdate=!0,re(z,at,Rt),z.side=mn):re(z,at,Rt)}h(Et,"prepareMaterial"),this.compile=function(z,at,Nt=null){Nt===null&&(Nt=z),P!==null&&P.renderStart(z,at,Nt),y=It.get(Nt),y.init(at),T.push(y),Nt.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(at.layers)&&(y.pushLight(Dt),Dt.castShadow&&y.pushShadow(Dt))}),z!==Nt&&z.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(at.layers)&&(y.pushLight(Dt),Dt.castShadow&&y.pushShadow(Dt))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),ht=this.localClippingEnabled,Ft=Lt.init(this.clippingPlanes,ht),Ft===!0&&Lt.setGlobalState(this.clippingPlanes,at),P!==null&&Ht.render(y.state.shadowsArray,Nt,at);let Rt=new Set;return z.traverse(function(Dt){if(!(Dt.isMesh||Dt.isPoints||Dt.isLine||Dt.isSprite))return;let se=Dt.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let ie=se[ue];Et(ie,Nt,at,Dt),Rt.add(ie)}else Et(se,Nt,at,Dt),Rt.add(se)}),y=T.pop(),P!==null&&P.renderEnd(),Rt},this.compileAsync=function(z,at,Nt=null){let Rt=this.compile(z,at,Nt);return new Promise(Dt=>{function se(){if(Rt.forEach(function(ue){let le=wt.get(ue).currentProgram;(le===void 0||le.isReady())&&Rt.delete(ue)}),Rt.size===0){Dt(z);return}setTimeout(se,10)}h(se,"checkMaterialsReady"),Xt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let R=null;function rt(z){R&&R(z)}h(rt,"onAnimationFrame");function xt(){_t.stop()}h(xt,"onXRSessionStart");function dt(){_t.start()}h(dt,"onXRSessionEnd");let _t=new k0;_t.setAnimationLoop(rt),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(z){R=z,$t.setAnimationLoop(z),z===null?_t.stop():_t.start()},$t.addEventListener("sessionstart",xt),$t.addEventListener("sessionend",dt),this.render=function(z,at){if(at!==void 0&&at.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(z,at);let Nt=$t.enabled===!0&&$t.isPresenting===!0,Rt=A!==null&&(J===null||Nt)&&A.begin(E,J);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&($t.cameraAutoUpdate===!0&&$t.updateCamera(at),at=$t.getCamera()),z.isScene===!0&&z.onBeforeRender(E,z,at,J),y=It.get(z,T.length),y.init(at),y.state.textureUnits=bt.getTextureUnits(),T.push(y),At.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),at.isArrayCamera?Tt.setFromArrayCamera(at):gt.setFromProjectionMatrix(At,Oi,at.reversedDepth),ht=this.localClippingEnabled,Ft=Lt.init(this.clippingPlanes,ht),w=Bt.get(z,_.length),w.init(),_.push(w),this.info.render.frame++,$t.enabled===!0&&$t.isPresenting===!0){let ue=E.xr.getDepthSensingMesh();ue!==null&&St(ue,at,-1/0,E.sortObjects)}St(z,at,0,E.sortObjects),w.finish(),P!==null&&P.updateLights(y.state.lightsArray),E.sortObjects===!0&&w.sort(W,K),Ct=$t.enabled===!1||$t.isPresenting===!1||$t.hasDepthSensing()===!1,Ct&&$.addToRenderList(w,z),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&Lt.beginShadows();let Dt=y.state.shadowsArray;if(Ht.render(Dt,z,at),Ft===!0&&Lt.endShadows(),(Rt&&A.hasRenderPass())===!1){let ue=w.opaque,ie=w.transmissive;if(y.setupLights(),at.isArrayCamera){let le=at.cameras;if(ie.length>0)for(let me=0,Te=le.length;me<Te;me++){let De=le[me];Yt(ue,ie,z,De)}Ct&&$.render(z);for(let me=0,Te=le.length;me<Te;me++){let De=le[me];kt(w,z,De,De.viewport)}}else ie.length>0&&Yt(ue,ie,z,at),Ct&&$.render(z),kt(w,z,at)}J!==null&&k===0&&(bt.updateMultisampleRenderTarget(J),bt.updateRenderTargetMipmap(J)),Rt&&A.end(E),z.isScene===!0&&z.onAfterRender(E,z,at),qt.resetDefaultState(),G=-1,Q=null,T.pop(),T.length>0?(y=T[T.length-1],bt.setTextureUnits(y.state.textureUnits),Ft===!0&&Lt.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,P!==null&&P.renderEnd()};function St(z,at,Nt,Rt){if(z.visible===!1)return;if(z.layers.test(at.layers)){if(z.isGroup)Nt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(at);else if(z.isLight)y.pushLight(z),z.castShadow&&y.pushShadow(z);else if(z.isSprite){let ue=at.isArrayCamera?Tt:gt;if(!z.frustumCulled||z.intersectsFrustum(ue)){Rt&&X.setFromMatrixPosition(z.matrixWorld).applyMatrix4(At);let ie=yt.update(z),le=z.material;le.visible&&w.push(z,ie,le,Nt,X.z,null,at)}}else if(z.isMesh||z.isLine||z.isPoints){let ue=at.isArrayCamera?Tt:gt;if(!z.frustumCulled||z.intersectsFrustum(ue)){let ie=yt.update(z),le=z.material;if(Rt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),X.copy(z.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),X.copy(ie.boundingSphere.center)),X.applyMatrix4(z.matrixWorld).applyMatrix4(At)),Array.isArray(le)){let me=ie.groups;for(let Te=0,De=me.length;Te<De;Te++){let de=me[Te],Ue=le[de.materialIndex];Ue&&Ue.visible&&w.push(z,ie,Ue,Nt,X.z,de,at)}}else le.visible&&w.push(z,ie,le,Nt,X.z,null,at)}}}let se=z.children;for(let ue=0,ie=se.length;ue<ie;ue++)St(se[ue],at,Nt,Rt)}h(St,"projectObject");function kt(z,at,Nt,Rt){let{opaque:Dt,transmissive:se,transparent:ue}=z;y.setupLightsView(Nt),Ft===!0&&Lt.setGlobalState(E.clippingPlanes,Nt),Rt&&H.viewport(ot.copy(Rt)),Dt.length>0&&te(Dt,at,Nt),se.length>0&&te(se,at,Nt),ue.length>0&&te(ue,at,Nt),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}h(kt,"renderScene");function Yt(z,at,Nt,Rt){if((Nt.isScene===!0?Nt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Rt.id]===void 0){let de=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Rt.id]=new Wn(1,1,{generateMipmaps:!0,type:de?es:di,minFilter:cn,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let se=y.state.transmissionRenderTarget[Rt.id],ue=Rt.viewport||ot;se.setSize(ue.z*E.transmissionResolutionScale,ue.w*E.transmissionResolutionScale);let ie=E.getRenderTarget(),le=E.getActiveCubeFace(),me=E.getActiveMipmapLevel();E.setRenderTarget(se),E.getClearColor(Y),nt=E.getClearAlpha(),nt<1&&E.setClearColor(16777215,.5),E.clear(),Ct&&$.render(Nt);let Te=E.toneMapping;E.toneMapping=fs;let De=Rt.viewport;if(Rt.viewport!==void 0&&(Rt.viewport=void 0),y.setupLightsView(Rt),Ft===!0&&Lt.setGlobalState(E.clippingPlanes,Rt),te(z,Nt,Rt),bt.updateMultisampleRenderTarget(se),bt.updateRenderTargetMipmap(se),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ue=0,bn=at.length;Ue<bn;Ue++){let je=at[Ue],{object:$e,geometry:$n,material:pe,group:ai}=je;if(pe.side===mn&&$e.layers.test(Rt.layers)){let He=pe.side;pe.side=Yn,pe.needsUpdate=!0,ne($e,Nt,Rt,$n,pe,ai),pe.side=He,pe.needsUpdate=!0,de=!0}}de===!0&&(bt.updateMultisampleRenderTarget(se),bt.updateRenderTargetMipmap(se))}E.setRenderTarget(ie,le,me),E.setClearColor(Y,nt),De!==void 0&&(Rt.viewport=De),E.toneMapping=Te}h(Yt,"renderTransmissionPass");function te(z,at,Nt){let Rt=at.isScene===!0?at.overrideMaterial:null;for(let Dt=0,se=z.length;Dt<se;Dt++){let ue=z[Dt],{object:ie,geometry:le,group:me}=ue,Te=ue.material;Te.allowOverride===!0&&Rt!==null&&(Te=Rt),ie.layers.test(Nt.layers)&&ne(ie,at,Nt,le,Te,me)}}h(te,"renderObjects");function ne(z,at,Nt,Rt,Dt,se){P!==null&&Dt.isNodeMaterial&&P.setObject(z,Dt),z.onBeforeRender(E,at,Nt,Rt,Dt,se),z.modelViewMatrix.multiplyMatrices(Nt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Dt.onBeforeRender(E,at,Nt,Rt,z,se),Dt.transparent===!0&&Dt.side===mn&&Dt.forceSinglePass===!1?(Dt.side=Yn,Dt.needsUpdate=!0,E.renderBufferDirect(Nt,at,Rt,Dt,z,se),Dt.side=hs,Dt.needsUpdate=!0,E.renderBufferDirect(Nt,at,Rt,Dt,z,se),Dt.side=mn):E.renderBufferDirect(Nt,at,Rt,Dt,z,se),z.onAfterRender(E,at,Nt,Rt,Dt,se)}h(ne,"renderObject");function Jt(z){let at=0;for(let Nt of z)Nt.texture!==null&&at++;return at}h(Jt,"countLightProbeGrids");function re(z,at,Nt){at.isScene!==!0&&(at=mt);let Rt=wt.get(z),Dt=y.state.lights,se=y.state.shadowsArray,ue=Dt.state.version,ie=vt.getParameters(z,Dt.state,se,at,Nt,y.state.lightProbeGridArray),le=vt.getProgramCacheKey(ie),me=Rt.programs;Rt.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?at.environment:null,Rt.fog=at.fog;let Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;Rt.envMap=I.get(z.envMap||Rt.environment,Te),Rt.envMapRotation=Rt.environment!==null&&z.envMap===null?at.environmentRotation:z.envMapRotation,me===void 0&&(z.addEventListener("dispose",tt),me=new Map,Rt.programs=me,Rt.programVariants=new Map);let De=me.get(le);if(De!==void 0){if(Rt.currentProgram===De&&Rt.lightsStateVersion===ue)return Ke(z,ie),De}else ie.uniforms=vt.getUniforms(z),P!==null&&z.isNodeMaterial&&P.build(z,Nt,ie),z.onBeforeCompile(ie,E),De=vt.acquireProgram(ie,le),me.set(le,De),Rt.uniforms=ie.uniforms;let de=Rt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(de.clippingPlanes=Lt.uniform),Ke(z,ie),Rt.needsLights=no(z),Rt.lightsStateVersion=ue,Rt.needsLights&&(de.ambientLightColor.value=Dt.state.ambient,de.lightProbe.value=Dt.state.probe,de.sunLights.value=Dt.state.sun,de.sunLightShadows.value=Dt.state.sunShadow,de.directionalLights.value=Dt.state.directional,de.directionalLightShadows.value=Dt.state.directionalShadow,de.spotLights.value=Dt.state.spot,de.spotLightShadows.value=Dt.state.spotShadow,de.rectAreaLights.value=Dt.state.rectArea,de.ltc_1.value=Dt.state.rectAreaLTC1,de.ltc_2.value=Dt.state.rectAreaLTC2,de.pointLights.value=Dt.state.point,de.pointLightShadows.value=Dt.state.pointShadow,de.hemisphereLights.value=Dt.state.hemi,de.sunShadowMatrix.value=Dt.state.sunShadowMatrix,de.sunShadowCascade.value=Dt.state.sunShadowCascade,de.directionalShadowMatrix.value=Dt.state.directionalShadowMatrix,de.spotLightMatrix.value=Dt.state.spotLightMatrix,de.spotLightMap.value=Dt.state.spotLightMap,de.pointShadowMatrix.value=Dt.state.pointShadowMatrix),Rt.numLightProbeGrids=Jt(y.state.lightProbeGridArray),Rt.currentProgram=De,Rt.uniformsList=null,De}h(re,"getProgram");function Le(z,at,Nt,Rt,Dt){let se=wt.get(z),ue=se.currentProgram.id+","+Rt+","+Dt,ie=se.programVariants.get(ue);return ie===void 0?(ie=re(z,at,Nt),se.programVariants.set(ue,ie)):(se.currentProgram=ie,se.uniformsList=null,se.outputColorSpace=Rt,se.toneMapping=Dt),ie}h(Le,"getProgramVariant");function Ge(z){if(z.uniformsList===null){let at=z.currentProgram.getUniforms();z.uniformsList=ko.seqWithValue(at.seq,z.uniforms)}return z.uniformsList}h(Ge,"getUniformList");function Ke(z,at){let Nt=wt.get(z);Nt.outputColorSpace=at.outputColorSpace,Nt.batching=at.batching,Nt.batchingColor=at.batchingColor,Nt.instancing=at.instancing,Nt.instancingColor=at.instancingColor,Nt.instancingMorph=at.instancingMorph,Nt.skinning=at.skinning,Nt.morphTargets=at.morphTargets,Nt.morphNormals=at.morphNormals,Nt.morphColors=at.morphColors,Nt.morphTargetsCount=at.morphTargetsCount,Nt.numClippingPlanes=at.numClippingPlanes,Nt.numIntersection=at.numClipIntersection,Nt.vertexAlphas=at.vertexAlphas,Nt.vertexTangents=at.vertexTangents,Nt.toneMapping=at.toneMapping}h(Ke,"updateCommonMaterialProperties");function Pn(z,at,Nt,Rt,Dt){at.isScene!==!0&&(at=mt),bt.resetTextureUnits();let se=at.fog,ue=Rt.isMeshStandardMaterial||Rt.isMeshLambertMaterial||Rt.isMeshPhongMaterial?at.environment:null,ie=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ne.workingColorSpace,le=Rt.isMeshStandardMaterial||Rt.isMeshLambertMaterial&&!Rt.envMap||Rt.isMeshPhongMaterial&&!Rt.envMap,me=I.get(Rt.envMap||ue,le),Te=Rt.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,De=!!Nt.attributes.tangent&&(!!Rt.normalMap||Rt.anisotropy>0),de=!!Nt.morphAttributes.position,Ue=!!Nt.morphAttributes.normal,bn=!!Nt.morphAttributes.color,je=fs;Rt.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(je=E.toneMapping);let $e=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,$n=$e!==void 0?$e.length:0,pe=wt.get(Rt),ai=y.state.lights;if(Ft===!0&&(ht===!0||z!==Q)){let an=z===Q&&Rt.id===G;Lt.setState(Rt,z,an)}let He=!1,Tr=!1;Rt.version===pe.__version?pe.needsLights&&pe.lightsStateVersion!==ai.state.version||Dt.isBatchedMesh&&pe.batching===!1||!Dt.isBatchedMesh&&pe.batching===!0||Dt.isBatchedMesh&&pe.batchingColor===!0&&Dt._colorsTexture===null||Dt.isBatchedMesh&&pe.batchingColor===!1&&Dt._colorsTexture!==null||Dt.isInstancedMesh&&pe.instancing===!1||!Dt.isInstancedMesh&&pe.instancing===!0||Dt.isSkinnedMesh&&pe.skinning===!1||!Dt.isSkinnedMesh&&pe.skinning===!0||Dt.isInstancedMesh&&pe.instancingColor===!0&&Dt.instanceColor===null||Dt.isInstancedMesh&&pe.instancingColor===!1&&Dt.instanceColor!==null||Dt.isInstancedMesh&&pe.instancingMorph===!0&&Dt.morphTexture===null||Dt.isInstancedMesh&&pe.instancingMorph===!1&&Dt.morphTexture!==null||pe.envMap!==me||Rt.fog===!0&&pe.fog!==se||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Lt.numPlanes||pe.numIntersection!==Lt.numIntersection)||pe.vertexAlphas!==Te||pe.vertexTangents!==De||pe.morphTargets!==de||pe.morphNormals!==Ue||pe.morphColors!==bn||pe.morphTargetsCount!==$n||pe.numLightProbeGrids!==Jt(y.state.lightProbeGridArray)?He=!0:(pe.outputColorSpace!==ie||pe.toneMapping!==je)&&(Tr=!0):(He=!0,pe.__version=Rt.version);let jn=pe.currentProgram;(He===!0||Tr===!0)&&(jn=Tr===!0?Le(Rt,at,Dt,ie,je):re(Rt,at,Dt),P&&Rt.isNodeMaterial&&P.onUpdateProgram(Rt,jn,pe));let Tl=!1,Ks=!1,Ar=!1,ke=jn.getUniforms(),Hn=pe.uniforms;if(H.useProgram(jn.program)&&(Tl=!0,Ks=!0,Ar=!0),Rt.id!==G&&(G=Rt.id,Ks=!0),Tl||Q!==z){H.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),ke.setValue(q,"projectionMatrix",z.projectionMatrix),ke.setValue(q,"viewMatrix",z.matrixWorldInverse);let On=ke.map.cameraPosition;On!==void 0&&On.setValue(q,Gt.setFromMatrixPosition(z.matrixWorld)),Zt.logarithmicDepthBuffer&&ke.setValue(q,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Rt.isMeshPhongMaterial||Rt.isMeshToonMaterial||Rt.isMeshLambertMaterial||Rt.isMeshBasicMaterial||Rt.isMeshStandardMaterial||Rt.isShaderMaterial)&&ke.setValue(q,"isOrthographic",z.isOrthographicCamera===!0),Q!==z&&(Q=z,Ks=!0,Ar=!0)}if(pe.needsLights&&(ai.state.sunShadowMap.length>0&&ke.setValue(q,"sunShadowMap",ai.state.sunShadowMap,bt),ai.state.directionalShadowMap.length>0&&ke.setValue(q,"directionalShadowMap",ai.state.directionalShadowMap,bt),ai.state.spotShadowMap.length>0&&ke.setValue(q,"spotShadowMap",ai.state.spotShadowMap,bt),ai.state.pointShadowMap.length>0&&ke.setValue(q,"pointShadowMap",ai.state.pointShadowMap,bt)),Dt.isSkinnedMesh){ke.setOptional(q,Dt,"bindMatrix"),ke.setOptional(q,Dt,"bindMatrixInverse");let an=Dt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ke.setValue(q,"boneTexture",an.boneTexture,bt))}Dt.isBatchedMesh&&(ke.setOptional(q,Dt,"batchingTexture"),ke.setValue(q,"batchingTexture",Dt._matricesTexture,bt),ke.setOptional(q,Dt,"batchingIdTexture"),ke.setValue(q,"batchingIdTexture",Dt._indirectTexture,bt),ke.setOptional(q,Dt,"batchingColorTexture"),Dt._colorsTexture!==null&&ke.setValue(q,"batchingColorTexture",Dt._colorsTexture,bt));let Xi=Nt.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&Ut.update(Dt,Nt,jn),(Ks||pe.receiveShadow!==Dt.receiveShadow)&&(pe.receiveShadow=Dt.receiveShadow,ke.setValue(q,"receiveShadow",Dt.receiveShadow)),(Rt.isMeshStandardMaterial||Rt.isMeshLambertMaterial||Rt.isMeshPhongMaterial)&&Rt.envMap===null&&at.environment!==null&&(Hn.envMapIntensity.value=at.environmentIntensity),Hn.dfgLUT!==void 0&&(Hn.dfgLUT.value=e_()),Ks){if(ke.setValue(q,"toneMappingExposure",E.toneMappingExposure),pe.needsLights&&Fn(Hn,Ar),se&&Rt.fog===!0&&Ot.refreshFogUniforms(Hn,se),Ot.refreshMaterialUniforms(Hn,Rt,D,V,y.state.transmissionRenderTarget[z.id]),pe.needsLights&&pe.numLightProbeGrids>0){let an=S,On=0;for(let bs of y.state.lightProbeGridArray)bs.texture!==null&&(an.textures[On]=bs.texture,an.min[On]=bs.boundingBox.min,an.max[On]=bs.boundingBox.max,an.resolution[On]=bs.resolution,On++);for(let bs in an)an[bs].length=On;Hn.probesSH.value=an.textures,Hn.probesMin.value=an.min,Hn.probesMax.value=an.max,Hn.probesResolution.value=an.resolution}ko.upload(q,Ge(pe),Hn,bt)}if(Rt.isShaderMaterial&&Rt.uniformsNeedUpdate===!0&&(ko.upload(q,Ge(pe),Hn,bt),Rt.uniformsNeedUpdate=!1),Rt.isSpriteMaterial&&ke.setValue(q,"center",Dt.center),ke.setValue(q,"modelViewMatrix",Dt.modelViewMatrix),ke.setValue(q,"normalMatrix",Dt.normalMatrix),ke.setValue(q,"modelMatrix",Dt.matrixWorld),Rt.uniformsGroups!==void 0){let an=Rt.uniformsGroups;for(let On=0,bs=an.length;On<bs;On++){let Wd=an[On];Qt.update(Wd,jn),Qt.bind(Wd,jn)}}return jn}h(Pn,"setProgram");function Fn(z,at){z.ambientLightColor.needsUpdate=at,z.lightProbe.needsUpdate=at,z.sunLights.needsUpdate=at,z.sunLightShadows.needsUpdate=at,z.directionalLights.needsUpdate=at,z.directionalLightShadows.needsUpdate=at,z.pointLights.needsUpdate=at,z.pointLightShadows.needsUpdate=at,z.spotLights.needsUpdate=at,z.spotLightShadows.needsUpdate=at,z.rectAreaLights.needsUpdate=at,z.hemisphereLights.needsUpdate=at}h(Fn,"markUniformsLightsNeedsUpdate");function no(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}h(no,"materialNeedsLights"),this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(z,at,Nt){let Rt=wt.get(z);Rt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,Rt.__autoAllocateDepthBuffer===!1&&(Rt.__useRenderToTexture=!1),wt.get(z.texture).__webglTexture=at,wt.get(z.depthTexture).__webglTexture=Rt.__autoAllocateDepthBuffer?void 0:Nt,Rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,at){let Nt=wt.get(z);Nt.__webglFramebuffer=at,Nt.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(z,at=0,Nt=0){J=z,F=at,k=Nt;let Rt=null,Dt=!1,se=!1;if(z){let ie=wt.get(z);if(ie.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(q.FRAMEBUFFER,ie.__webglFramebuffer),ot.copy(z.viewport),ut.copy(z.scissor),lt=z.scissorTest,H.viewport(ot),H.scissor(ut),H.setScissorTest(lt),G=-1;return}else if(ie.__webglFramebuffer===void 0)bt.setupRenderTarget(z);else if(ie.__hasExternalTextures)bt.rebindTextures(z,wt.get(z.texture).__webglTexture,wt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Te=z.depthTexture;if(ie.__boundDepthTexture!==Te){if(Te!==null&&wt.has(Te)&&(z.width!==Te.image.width||z.height!==Te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(z)}}let le=z.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(se=!0);let me=wt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(me[at])?Rt=me[at][Nt]:Rt=me[at],Dt=!0):z.samples>0&&bt.useMultisampledRTT(z)===!1?Rt=wt.get(z).__webglMultisampledFramebuffer:Array.isArray(me)?Rt=me[Nt]:Rt=me,ot.copy(z.viewport),ut.copy(z.scissor),lt=z.scissorTest}else ot.copy(Z).multiplyScalar(D).floor(),ut.copy(it).multiplyScalar(D).floor(),lt=pt;if(Nt!==0&&(Rt=B),H.bindFramebuffer(q.FRAMEBUFFER,Rt)&&H.drawBuffers(z,Rt),H.viewport(ot),H.scissor(ut),H.setScissorTest(lt),Dt){let ie=wt.get(z.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+at,ie.__webglTexture,Nt)}else if(se){let ie=at;for(let le=0;le<z.textures.length;le++){let me=wt.get(z.textures[le]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+le,me.__webglTexture,Nt,ie)}}else if(z!==null&&Nt!==0){let ie=wt.get(z.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ie.__webglTexture,Nt)}G=-1};function Wi(z){let at=wt.get(z);return(at.__readFormat!==z.format||at.__readType!==z.type)&&(at.__readFormat=z.format,at.__readType=z.type,at.__formatReadable=Zt.textureFormatReadable(z.format),at.__typeReadable=Zt.textureTypeReadable(z.type)),at}h(Wi,"getReadableState"),this.readRenderTargetPixels=function(z,at,Nt,Rt,Dt,se,ue,ie=0){if(!(z&&z.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=wt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ue!==void 0&&(le=le[ue],Array.isArray(le)&&(le=le[0])),le){H.bindFramebuffer(q.FRAMEBUFFER,le);try{let me=z.textures[ie],Te=me.format,De=me.type;z.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ie);let de=Wi(me);if(de.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=z.width-Rt&&Nt>=0&&Nt<=z.height-Dt&&q.readPixels(at,Nt,Rt,Dt,Vt.convert(Te),Vt.convert(De),se)}finally{let me=J!==null?wt.get(J).__webglFramebuffer:null;H.bindFramebuffer(q.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(z,at,Nt,Rt,Dt,se,ue,ie=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=wt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ue!==void 0&&(le=le[ue],Array.isArray(le)&&(le=le[0])),le)if(at>=0&&at<=z.width-Rt&&Nt>=0&&Nt<=z.height-Dt){H.bindFramebuffer(q.FRAMEBUFFER,le);let me=z.textures[ie],Te=me.format,De=me.type;z.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ie);let de=Wi(me);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ue),q.bufferData(q.PIXEL_PACK_BUFFER,se.byteLength,q.STREAM_READ),q.readPixels(at,Nt,Rt,Dt,Vt.convert(Te),Vt.convert(De),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let bn=J!==null?wt.get(J).__webglFramebuffer:null;H.bindFramebuffer(q.FRAMEBUFFER,bn);let je=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await a0(q,je,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ue),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,se),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ue),q.deleteSync(je),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,at=null,Nt=0){let Rt=Math.pow(2,-Nt),Dt=Math.floor(z.image.width*Rt),se=Math.floor(z.image.height*Rt),ue=at!==null?at.x:0,ie=at!==null?at.y:0;bt.setTexture2D(z,0),q.copyTexSubImage2D(q.TEXTURE_2D,Nt,0,0,ue,ie,Dt,se),H.unbindTexture()},this.copyTextureToTexture=function(z,at,Nt=null,Rt=null,Dt=0,se=0){let ue,ie,le,me,Te,De,de,Ue,bn,je=z.isCompressedTexture?z.mipmaps[se]:z.image;if(Nt!==null)ue=Nt.max.x-Nt.min.x,ie=Nt.max.y-Nt.min.y,le=Nt.isBox3?Nt.max.z-Nt.min.z:1,me=Nt.min.x,Te=Nt.min.y,De=Nt.isBox3?Nt.min.z:0;else{let ke=Math.pow(2,-Dt);ue=Math.floor(je.width*ke),ie=Math.floor(je.height*ke),z.isDataArrayTexture?le=je.depth:z.isData3DTexture?le=Math.floor(je.depth*ke):le=1,me=0,Te=0,De=0}Rt!==null?(de=Rt.x,Ue=Rt.y,bn=Rt.z):(de=0,Ue=0,bn=0);let $e=Vt.convert(at.format),$n=Vt.convert(at.type),pe;at.isData3DTexture?(bt.setTexture3D(at,0),pe=q.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(bt.setTexture2DArray(at,0),pe=q.TEXTURE_2D_ARRAY):(bt.setTexture2D(at,0),pe=q.TEXTURE_2D),H.activeTexture(q.TEXTURE0),H.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,at.flipY),H.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),H.pixelStorei(q.UNPACK_ALIGNMENT,at.unpackAlignment);let ai=H.getParameter(q.UNPACK_ROW_LENGTH),He=H.getParameter(q.UNPACK_IMAGE_HEIGHT),Tr=H.getParameter(q.UNPACK_SKIP_PIXELS),jn=H.getParameter(q.UNPACK_SKIP_ROWS),Tl=H.getParameter(q.UNPACK_SKIP_IMAGES);H.pixelStorei(q.UNPACK_ROW_LENGTH,je.width),H.pixelStorei(q.UNPACK_IMAGE_HEIGHT,je.height),H.pixelStorei(q.UNPACK_SKIP_PIXELS,me),H.pixelStorei(q.UNPACK_SKIP_ROWS,Te),H.pixelStorei(q.UNPACK_SKIP_IMAGES,De);let Ks=z.isDataArrayTexture||z.isData3DTexture,Ar=at.isDataArrayTexture||at.isData3DTexture;if(z.isDepthTexture){let ke=wt.get(z),Hn=wt.get(at),Xi=wt.get(ke.__renderTarget),an=wt.get(Hn.__renderTarget);H.bindFramebuffer(q.READ_FRAMEBUFFER,Xi.__webglFramebuffer),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let On=0;On<le;On++)Ks&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,wt.get(z).__webglTexture,Dt,De+On),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,wt.get(at).__webglTexture,se,bn+On)),q.blitFramebuffer(me,Te,me+ue,Te+ie,de,Ue,de+ue,Ue+ie,q.DEPTH_BUFFER_BIT,q.NEAREST);H.bindFramebuffer(q.READ_FRAMEBUFFER,null),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Dt!==0||z.isRenderTargetTexture||wt.has(z)){let ke=wt.get(z),Hn=wt.get(at);H.bindFramebuffer(q.READ_FRAMEBUFFER,N),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,U);for(let Xi=0;Xi<le;Xi++)Ks?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ke.__webglTexture,Dt,De+Xi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ke.__webglTexture,Dt),Ar?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Hn.__webglTexture,se,bn+Xi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Hn.__webglTexture,se),Dt!==0?q.blitFramebuffer(me,Te,me+ue,Te+ie,de,Ue,de+ue,Ue+ie,q.COLOR_BUFFER_BIT,q.NEAREST):Ar?q.copyTexSubImage3D(pe,se,de,Ue,bn+Xi,me,Te,ue,ie):q.copyTexSubImage2D(pe,se,de,Ue,me,Te,ue,ie);H.bindFramebuffer(q.READ_FRAMEBUFFER,null),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ar?z.isDataTexture||z.isData3DTexture?q.texSubImage3D(pe,se,de,Ue,bn,ue,ie,le,$e,$n,je.data):at.isCompressedArrayTexture?q.compressedTexSubImage3D(pe,se,de,Ue,bn,ue,ie,le,$e,je.data):q.texSubImage3D(pe,se,de,Ue,bn,ue,ie,le,$e,$n,je):z.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,se,de,Ue,ue,ie,$e,$n,je.data):z.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,se,de,Ue,je.width,je.height,$e,je.data):q.texSubImage2D(q.TEXTURE_2D,se,de,Ue,ue,ie,$e,$n,je);H.pixelStorei(q.UNPACK_ROW_LENGTH,ai),H.pixelStorei(q.UNPACK_IMAGE_HEIGHT,He),H.pixelStorei(q.UNPACK_SKIP_PIXELS,Tr),H.pixelStorei(q.UNPACK_SKIP_ROWS,jn),H.pixelStorei(q.UNPACK_SKIP_IMAGES,Tl),se===0&&at.generateMipmaps===!0&&at.mipmapsAutoUpdate===!0&&q.generateMipmap(pe),H.unbindTexture()},this.initRenderTarget=function(z){wt.get(z).__webglFramebuffer===void 0&&bt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?bt.setTextureCube(z,0):z.isData3DTexture?bt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?bt.setTexture2DArray(z,0):bt.setTexture2D(z,0),H.unbindTexture()},this.resetState=function(){F=0,k=0,J=null,H.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var K0=new he().makeScale(0,0,0),n_=new j(1,1,1),$0=[10795832,9483597,4684847,7118406,13153856,6389819,10997315],Ih=620,Lh=class{static{h(this,"SceneryView")}constructor(t,e=[]){let n=this.street=t.getObjectByName("Sycamore Avenue");this.screened=[],this.foliage=[];for(let o=0;o<e.length;o++){let a=e[o];(a.kind==="trunk"||a.kind==="limb")&&this.foliage.push(o)}this.parts=e,this.cache=[],this.changed=new Set,this.gone=new Set,this.dark=new Set,this.dirty=new Map,this.copies=new Map,this.batches=new Map(n.children.map(o=>[o.name.slice(10),o])),this.slabs=[0,1].map(o=>this.batches.get("slab "+o)),this.turn=new he,this.matrix=new he,this.world=new he,this.pos=new j,this.rot=new we,this.size=new j,this.euler=new yn;let s=new Ae;s.setAttribute("position",new ce([-.39,0,0,0,.15,1,0,0,-1,0,.15,1,.39,0,0,0,0,-1],3)),s.computeVertexNormals();let r=this.leaves=new ze(s,new In({side:mn}),Ih);for(let o=0;o<Ih;o++)r.setColorAt(o,new jt($0[o%$0.length]));r.name="Loose leaves",r.frustumCulled=!1,r.instanceMatrix.setUsage(Be),r.count=0,n.add(r)}refs(t){if(!this.cache[t]){let e=this.parts[t];this.cache[t]=this.street.userData.pieces[t].map(([n,s])=>{let r=this.batches.get(n),o=new he;r.getMatrixAt(s,o);let a=o.clone();return a.elements[12]-=e.x,a.elements[13]-=e.y,a.elements[14]-=e.z,{key:n,i:s,mesh:r,original:o,local:a}})}return this.cache[t]}put(t,e,n){t.setMatrixAt(e,n);let s=this.dirty.get(t);s?(s[0]=Math.min(s[0],e),s[1]=Math.max(s[1],e)):this.dirty.set(t,[e,e])}flush(){for(let[t,[e,n]]of this.dirty){let s=t.instanceMatrix,r=s.updateRanges[0],o=r?Math.min(e*16,r.start):e*16,a=r?Math.max((n+1)*16,r.start+r.count):(n+1)*16;s.clearUpdateRanges(),s.addUpdateRange(o,a-o),s.needsUpdate=!0}this.dirty.clear()}original(t,e=!1){for(let{mesh:n,i:s,original:r}of this.refs(t))this.put(n,s,e?K0:r)}copy(t,e){let{mesh:n,i:s}=t,r=t.key.split("@",1)[0];if(!this.copies.has(r)){let c=r==="twigs"||r==="flowers"||r==="pipe"||r==="tubes"?2048:512,l=new ze(n.geometry,n.material,c);l.castShadow=n.castShadow,l.receiveShadow=n.receiveShadow,l.frustumCulled=!1,l.count=0,this.copies.set(r,l),this.street.add(l)}let o=this.copies.get(r),a=o.count;a>=o.instanceMatrix.count||(o.setColorAt(a,new jt().fromBufferAttribute(n.instanceColor,s)),o.instanceColor.needsUpdate=!0,o.material=n.material,this.put(o,a,e),o.count++)}flutter(t,e,n){if(n>165||this.leaves.count>=Ih)return;let s=n/60;for(let r=0;r<17&&this.leaves.count<Ih;r++){let o=t*.87+r*2.4,a=o+Math.sin(s*3+r)*.53,c=(.25+Math.abs(Math.cos(r*11.1))*.84)*(e.w*.46+s*1.85),l=Math.max(.055,this.pos.y+.14+s*1.14+Math.sin(o)*.67-1.22*s*s+.13*Math.sin(o+s*4)),m=(.063+.036*(1+Math.sin(o*8)))*Math.min(1,(165-n)/32);this.matrix.makeRotationFromEuler(this.euler.set(o+s*5,a*3,s*4+r)),this.matrix.scale(this.size.set(m*1.24,m,m)),this.matrix.setPosition(this.pos.x+Math.sin(a)*c,l,this.pos.z+Math.cos(a)*c),this.leaves.setMatrixAt(this.leaves.count++,this.matrix)}}screen(t,e){let[n,s,r]=e.position,o=n-t.x,a=s+.9-t.y,c=r-t.z,l=o*o+a*a+c*c;if(!(l<1)){for(let m of this.foliage){let f=this.parts[m],p=f.x-t.x,u=f.z-t.z;if(p*p+u*u>l+60||this.gone.has(m)||this.changed.has(m))continue;let M=f.y-t.y,b=Math.max(0,Math.min(.92,(o*p+a*M+c*u)/l)),d=Math.max(f.w,f.h,f.d)*.78+.85;(p-o*b)**2+(M-a*b)**2+(u-c*b)**2>d*d||(this.original(m,!0),this.screened.push(m))}this.flush()}}update(t,e){for(let m of this.screened)this.original(m);if(this.screened.length=0,!t)return;let{poses:n,gone:s,dark:r=[]}=t,o=new Set(r),a=h((m,f)=>{let p=this.refs(m).find(u=>u.key==="bulbs");p.mesh.setColorAt(p.i,new jt(f?16773048:3753048)),p.mesh.instanceColor.needsUpdate=!0},"light");for(let m of o)this.dark.has(m)||a(m,!1);for(let m of this.dark)o.has(m)||a(m,!0);this.dark=o,this.leaves.count=0;for(let m of this.slabs)m.count=0;for(let m of this.copies.values())m.count=0;let c=new Set,l=new Set(s);for(let m of this.gone)l.has(m)||this.original(m);for(let m of l)this.gone.has(m)||this.original(m,!0);this.gone=l;for(let m=0;m<n.length;m+=9){let f=n[m],p=f%this.parts.length,u=this.parts[p],M=n[m+8],b=f!==p;if(b||c.add(p),this.pos.fromArray(n,m+1),this.rot.fromArray(n,m+4),this.world.compose(this.pos,this.rot,n_),u.kind==="tile"||u.kind==="split"){this.changed.has(p)||this.original(p,!0);let g=this.slabs[+(u.kind==="split")];g.count<g.instanceMatrix.count&&this.put(g,g.count++,this.world.multiply(this.turn.makeRotationY(u.turn)));continue}let d=u.kind==="limb"||u.kind==="shrub";for(let g of this.refs(p)){let{mesh:x,key:v,i:S,local:w}=g;if(v==="contact"){!b&&!this.changed.has(p)&&this.put(x,S,K0);continue}if(this.matrix.multiplyMatrices(this.world,w),d&&v!=="tubes"&&!v.startsWith("tubes@")){let y=Math.max(u.kind==="shrub"?.52:.04,1-M/75);this.matrix.scale(this.size.set(y,y,y));for(let _=12;_<15;_++)this.matrix.elements[_]=this.world.elements[_]+y*(this.matrix.elements[_]-this.world.elements[_])}b?this.copy(g,this.matrix):this.put(x,S,this.matrix)}d&&this.flutter(f,u,M)}for(let m of this.changed)!c.has(m)&&!l.has(m)&&this.original(m);this.changed=c,this.leaves.count&&(this.leaves.instanceMatrix.needsUpdate=!0),this.flush()}reset(){this.update({poses:[],gone:[]},0)}};var Wu=new Map;function Xu(i){if(Wu.has(i))return Wu.get(i);let t=i==="car",e=i==="bus",n=i==="truck",s=[],r=[],o=h((l,m,f,p,u,M,b,d,g,x,v,S=0)=>s.push({tag:l,x:m,y:f,z:p,w:u,h:M,d:b,nx:d,ny:g,nz:x,mass:v,rx:S}),"panel"),a=h((l,m,f,p,u,M,b=0,d=0)=>r.push({x:l,y:m,z:f,w:p,h:u,d:M,rx:b,rz:d}),"pane");if(t||e||n){let l=t?2.12:n?3.02:4.52,m=t?.95:n?1.13:1.21;if(o("bumper",0,-.106,-l,m*1.89,.105,.17,0,0,-1,19),o("rear",0,-.135,l,m*1.97,.158,.18,0,0,1,21),t){o("hood",0,.284,-1.51,1.774,.151,1.22,0,1,0,23,.07),o("trunk",0,.284,1.736,1.774,.146,.79,0,1,0,18);for(let f of[-1,1])for(let p of[-.4,.457])o("door",f*.916,.081,p,.086,.43,.83,f,0,0,32);a(0,.586,-.916,1.64,.694,.04,.807),a(0,.586,1.147,1.64,.682,.04,-.656);for(let f of[-1,1])a(f*.824,.601,-.26,.044,.528,.828,0,f*.266),a(f*.824,.601,.58,.044,.528,.782,0,f*.266)}else{let f=e?9:2,p=e?l*2:2.04;a(0,1.261,-l,2*m-.206,.78,.074,.068),e&&a(0,1.255,l,1.816,.73,.075);for(let u of[-1,1]){for(let M=0;M<f;M++)a(m*u,1.29,-l+(M+.5)*p/f,.055,.741,p/f-.067);for(let M=0;M<(e?5:1);M++)o("side",u*m,.554,-l+.828+1.682*M,.068,.597,1.641,u,0,0,24)}o("grille",0,.558,-l-.008,1.32,.423,.086,0,0,-1,14)}}else{let l=i==="dozer"?0:-.61;for(let m of[-1,1])a(l+.505*m,1.532,-.286,.036,1.033,1.32),a(l,1.532,-.286+m*.675,.968,1.033,.036),o("cover",m*1.118,1.079,1.104,.079,.634,1.224,m,0,0,43);o("guard",0,1.018,1.762,2.135,.39,.088,0,0,1,32),o("roof",l,2.145,-.294,1.141,.151,1.51,0,1,0,34)}let c={parts:s,windows:r};return Wu.set(i,c),c}h(Xu,"panels");var j0=new j(0,1,0),i_=new jt(7629665);function J0(i,t,e,n){let s=i.tip&&i.kind!=="dozer"?i.swing:0,r=i.marks.map(([x,v,S,w,y,_])=>({center:new j(x,v,S).applyAxisAngle(j0,s),push:new j().setComponent(w,y).applyAxisAngle(j0,s),s:_,r:.425+.592*_})),o=[],a=[],c=[],l=[],m=[],f=new j,p=f.clone(),u=f.clone(),M=new jt,b=new jt,d=new he;for(let x of t){let[v,S,w,y]=x;if(v!==e&&v!==n||y===3){o.push(x);continue}u.setFromMatrixScale(w),d.copy(w).invert();let _=r.filter(({center:N,r:U})=>(f.copy(N).applyMatrix4(d),Math.hypot(...["x","y","z"].map(F=>Math.max(0,Math.abs(f[F])-.5)*u[F]))<U));if(!_.length){o.push(x);continue}let T=h(N=>Math.max(1,Math.min(46,Math.ceil(N/.151))),"seg"),A=new rn(1,1,1,T(u.x),T(u.y),T(u.z)),{position:E,normal:L,uv:P}=A.attributes,B=a.length/3;b.set(S);for(let N=0;N<E.count;N++){if(f.fromBufferAttribute(E,N),v===n){let k=f.x,J=f.z,G=Math.max(0,Math.abs(k)+Math.abs(J)-.93);f.x=(k-.5*Math.sign(k)*G)*(1-.042*(f.y+.5)),f.z=(J-.5*Math.sign(J)*G)*(1-.046*(f.y+.5))}f.applyMatrix4(w),p.set(0,0,0);let U=0,F=0;for(let{center:k,push:J,s:G,r:Q}of _){let ot=f.distanceToSquared(k)/(Q*Q);if(ot>=1)continue;let ut=(1-ot)**2,lt=Math.max(0,1-Math.abs(ot-.54)*4.7),Y=Math.sin(21*f.y+10*f.z-13*f.x)*Math.sin(13*f.y+17*f.z+9*f.x);p.addScaledVector(J,(.068+.32*G)*ut-.052*G*lt+.129*G*Y*(1-ot)),p.y+=.073*G*Y*ut,U=Math.max(U,ut*G),F=Math.max(F,Math.abs(Y)*G*(1-ot))}f.add(p.clampLength(0,.61)),a.push(f.x,f.y,f.z),M.copy(b).multiplyScalar(.94-Math.min(.82,U*.71)),M.lerp(i_,Math.min(.89,Math.max(0,F-.22)*2.1)),l.push(M.r,M.g,M.b),m.push(P.getX(N)*(L.getX(N)?u.z:u.x),P.getY(N)*(L.getY(N)?u.z:u.y))}for(let N of A.index.array)c.push(B+N);A.dispose()}if(!a.length)return{keep:o};let g=new Ae;for(let[x,v,S]of[["position",a,3],["color",l,3],["uv",m,2]])g.setAttribute(x,new ce(v,S));return g.setIndex(c),g.computeVertexNormals(),{keep:o,geometry:g}}h(J0,"crumple");var ye=h((...i)=>new j(...i),"v"),fr=h(()=>new he,"M"),Zr=h(()=>new we,"Q"),Q0=new jt,s_=ye(1,0,0),im=ye(0,1,0),r_=ye(0,0,1),Ri=Zr(),xn=h(i=>Zr().setFromAxisAngle(s_,i),"rx"),tl=h(i=>Zr().setFromAxisAngle(im,i),"ry"),pi=h(i=>Zr().setFromAxisAngle(r_,i),"rz"),sm=ye(1,1,1),mi=Math.PI/2,En=[-1,1],xe=2107704,Vn=1053723,Oe=8885927,Ns=14147811,qu=2443097,o_=7183272,Yr=16445134,Fs=16757002,el=16724512,Bo=h((i,t,e,n=Ri)=>fr().compose(ye(i,t,e),n,sm),"tx"),Yu=h(i=>fr().compose(ye().fromArray(i),Zr().fromArray(i,3),sm),"pose"),Zu={car:[.82,-.315,.355,[-1.31,1.29]],truck:[1,-.41,.46,[-1.89,.95,2.12]],bus:[1.08,-.42,.48,[-2.83,2.91]],dozer:[1.17,-.21,.44,[-1.52,0,1.52]],crane:[1.21,-.24,.44,[-1.58,0,1.58]],excavator:[1.13,-.21,.44,[-1.32,0,1.32]]};function tm(i){let t=new Ae,e=[],n=[],s=[],r=h((a,c,l,m=0)=>[[-.5,-.443],[-.5,.443],[-.434,.5],[.434,.5],[.5,.443],[.5,-.443],[.434,-.5],[-.434,-.5]].map(([f,p])=>[f*c,a,p*l+m]),"ring"),o=i?[r(-.5,1,1),r(.46,.845,.641,.038),r(.5,.817,.623,.038)]:[r(-.5,.969,.973),r(-.423,1,1),r(.398,.968,.961),r(.5,.928,.923)];for(let a=0;a<o.length-1;a++){let c=o[a],l=o[a+1];for(let m=0;m<8;m++){let f=e.length/3,p=(m+1)%8;e.push(...c[m],...c[p],...l[p],...l[m]);let u=c[m][1]+.5,M=l[m][1]+.5;n.push(0,u,1,u,1,M,0,M),s.push(f,f+1,f+2,f+2,f+3,f)}}for(let a of[o[0].slice().reverse(),o.at(-1)]){let c=e.length/3;for(let l of a)e.push(...l),n.push(l[0]+.5,l[2]+.5);for(let l=1;l<7;l++)s.push(c,c+l,c+l+1)}return t.setAttribute("position",new ce(e,3)),t.setAttribute("uv",new ce(n,2)),t.setIndex(s),t.computeVertexNormals(),t}h(tm,"profile");function a_(){let t=new Uint8Array(262144),e=h(a=>a*a*(3-2*a),"s"),n=h(a=>Math.min(255,Math.max(0,255*a)),"byte"),s=h((a,c)=>{let l=Math.imul(a+21,374761393)^Math.imul(c+657,668265263);return l=Math.imul(l^l>>>13,1274126177),((l^l>>>16)>>>0)/4294967296},"hash");function r(a,c,l,m=l){let f=a*l,p=c*m,u=f|0,M=p|0,b=e(f-u),d=e(p-M),g=(u+1)%l,x=(M+1)%m;return(s(u,M)*(1-b)+s(g,M)*b)*(1-d)+(s(u,x)*(1-b)+s(g,x)*b)*d}h(r,"field");for(let a=0;a<256;a++)for(let c=0;c<256;c++){let l=4*(c+a*256),m=c/256,f=a/256,p=s(c,a),u=r(m,f,101,5),M=r(m,f,21,25),b=r(m,f,48,74),d=r(m,f,8,5);t[l]=n(.41*d+.25*M+.2*u+.14*p),t[l+1]=n(.44*b+.29*M+.12*d+.15*p),t[l+2]=n(.39*b+.46*p+.15*r(m,f,43,127)),t[l+3]=n(.61*u+.23*d+.16*p)}for(let a=0;a<102;a++){let c=s(a,11)*256,l=s(33,a)*256,m=5+s(a,42)**3*43,f=(s(22,a)-.5)*(a%4?.5:2);for(let p=0;p<m;p++){let u=4*((c+p&255)+256*(l+f*p&255));s(a,p)>.21&&(t[u+1]=n(.74+.26*s(p,99)))}}let o=new Tn(t,256,256);return o.generateMipmaps=!0,o.needsUpdate=!0,o.wrapS=o.wrapT=dn,o.minFilter=cn,o.magFilter=We,o}h(a_,"finishMap");function l_(i,t,e){i.customProgramCacheKey=()=>e?"fleet-curved":"fleet-flat",i.onBeforeCompile=n=>{n.uniforms.fleetWear={value:t};let s=`varying vec4 vCoat; varying vec4 vBorder;
`;n.vertexShader=s+`attribute vec3 fleetFinish;
`+n.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vec3 sizeM=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec2 spanM=vec2(abs(normal.x)>.6?sizeM.z:sizeM.x,abs(normal.y)>.6?sizeM.z:sizeM.y);
   ${e?"spanM=abs(normal.y)>.5?vec2(sizeM.x*2.):vec2(sizeM.x*6.283,sizeM.y);":""}
   vCoat=vec4(uv*spanM*.81+fleetFinish.z*vec2(.741,.247),fleetFinish.x,fleetFinish.y+position.y*sizeM.y);
   vBorder=vec4(uv,1.-uv)*spanM.xyxy;
   ${e?"vBorder.xz=vec2(1.);":""}
  `),n.fragmentShader=s+`uniform sampler2D fleetWear;
`+n.fragmentShader.replace("#include <metalnessmap_fragment>",`
   #include <metalnessmap_fragment>
   vec4 patina=texture2D(fleetWear,vCoat.xy);
   vec2 footprint=max(fwidth(vBorder.xy),vec2(.0001));
   vec4 lip=1.-smoothstep(vec4(.0),vec4(.013)+footprint.xyxy,vBorder);
   lip*=min(vec2(1.),.033/footprint).xyxy;
   float top=max(lip.x,lip.w),bottom=max(lip.z,lip.y),rolled=max(top,bottom);
   float chassis=1.-smoothstep(-.54,1.35,vCoat.w);
   float grime=clamp(.13+.54*chassis+.53*(patina.r-.5)+.34*(patina.a-.5),0.,.92);
   float pits=smoothstep(.65,.86,patina.g+.21*rolled);
   float mud=chassis*smoothstep(.53,.89,patina.b+grime*.19);
   diffuseColor.rgb*=.98+.4*(patina.r-.5)+.29*(patina.b-.5)-.43*grime+.31*top-.32*bottom;
   if(vCoat.z<.5){
    // Exposed primer and bare metal along chipped margins of painted steel.
    float rust=smoothstep(.64,.84,patina.g+.2*rolled);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.135,.054,.024),.86*rust);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.245,.182),pits*pits*.93);
    metalnessFactor=mix(metalnessFactor,.48,pits);
    roughnessFactor=.43+.41*grime;
   }else if(vCoat.z<1.5){
    roughnessFactor=.89;
    diffuseColor.rgb*=.83+.51*patina.b;
   }else if(vCoat.z<2.5){
    roughnessFactor=.25+.42*grime;
    metalnessFactor=.49;
    diffuseColor.rgb*=.87+.33*patina.a;
   }else if(vCoat.z<3.5){
    roughnessFactor=.19+.24*(1.-patina.a);metalnessFactor=.23;
    diffuseColor.rgb*=.68+.61*(vBorder.y/(vBorder.y+vBorder.w+.001));
   }
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.14,.087,.043),mud*.61);
   diffuseColor.rgb+=vec3(.078,.073,.061)*top;
  `).replace("#include <opaque_fragment>",`
   if(vCoat.z>2.5&&vCoat.z<3.5){
    vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float sky=smoothstep(-.21,.62,refl.y);
    float haze=smoothstep(.0,.48,abs(refl.y-.15*refl.x));
    float stripe=1.-smoothstep(.015,.082,abs(refl.y-.47+.18*refl.x));
    float fres=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
    outgoingLight+=vec3(.33,.57,.83)*(.045+.183*sky+.11*(1.-haze)+.12*stripe+.33*fres)*(.79+.31*patina.a);
   }else if(vCoat.z>=3.5)outgoingLight+=diffuseColor.rgb*.28;
   #include <opaque_fragment>
  `)}}h(l_,"coat");function c_(){let i=new An(1,1).rotateX(-mi),t=new Xe({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; varying float vAmount;
   void main(){vP=uv*2.-1.;vAmount=instanceColor.r;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec2 vP; varying float vAmount;
   void main(){
    vec2 a=vP*vP;float d=dot(a,a);
    gl_FragColor=vec4(.023,.018,.016,vAmount*(1.-smoothstep(.06,.99,d)));
    #include <colorspace_fragment>
   }`}),e=new ze(i,t,40);return e.count=0,e.setColorAt(0,new jt),e.frustumCulled=!1,e.instanceMatrix.setUsage(Be),e.instanceColor.setUsage(Be),e}h(c_,"contacts");var Dh=fr(),em=ye(),nm=ye(),Uh=class{static{h(this,"FleetView")}constructor(t,e){this.camera=e,this.scene=t,this.batches=[],this.coating=a_(),this.bentMat=new Qi({vertexColors:!0,roughness:.69,metalness:.23,flatShading:!0,side:mn,map:this.coating}),this.bentMat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
    vec4 patina=texture2D(map,vMapUv);
    diffuseColor.rgb*=.57+.39*patina.b+.32*patina.r;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.093,.046),smoothstep(.69,.91,patina.g)*.78);
   `)};let n=h((s,r,o=.63,a=.1)=>{let c=new Qi({roughness:o,metalness:a});l_(c,this.coating,s.type==="CylinderGeometry"||s.type==="IcosahedronGeometry"),s.setAttribute("fleetFinish",new pn(new Float32Array(r*3),3).setUsage(Be));let l=new ze(s,c,r);return l.count=0,l.setColorAt(0,new jt),l.instanceMatrix.setUsage(Be),l.instanceColor.setUsage(Be),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.batches.push(l),t.add(l),l},"batch");this.rect=n(new rn,8600),this.tube=n(new qn(1,1,1,12),3600),this.shell=n(tm(!1),590,.39,.26),this.roof=n(tm(!0),150,.3,.26),this.sphere=n(new Ji(1,1),48,.48,.48),this.contact=c_(),this.batches.push(this.contact),t.add(this.contact),this.cache=new Map}clearBent(t){t?.bent&&(this.scene.remove(t.bent),t.bent.geometry.dispose(),t.bent=null)}reset(){for(let t of this.cache.values())this.clearBent(t);for(let t of this.batches)t.count=0;this.cache.clear(),this.last=null}dispose(){this.reset(),this.bentMat.dispose(),this.coating.dispose();for(let t of this.batches)this.scene.remove(t),t.material.dispose(),t.geometry.dispose(),t.dispose()}draw(t,e,n,s,r,o,a,c,l=Ri){let m=Dh.compose(nm.set(n,s,r),l,em.set(o,a,c)).premultiply(this.frame),f=e===qu?3:e===Vn||e===xe?1:e===Oe||e===Ns?2:e===Yr||e===el||e===Fs?4:0;this.parts.push([t,e,m.clone(),f,m.elements[13],this.parts.length*.413])}box(t,e,n,s,r,o,a,c=Ri,l=this.rect){this.draw(l,t,e,n,s,r,o,a,c)}tubeAt(t,e,n,s,r,o,a=Ri){this.draw(this.tube,t,e,n,s,r,o,r,a)}rod(t,e,n,s,r=0){let o=n.clone().sub(e),a=e.clone().lerp(n,.5),c=o.length();c<.002||this.draw(r?this.rect:this.tube,t,a.x,a.y,a.z,r||s,c,s,Zr().setFromUnitVectors(im,o.normalize()))}panel(t,e,n=!1){let s=this.frame,r=Math.sign(t.x),o=t.tag;n||(this.frame=s.clone().multiply(Bo(t.x,t.y,t.z,xn(t.rx))));let a=o==="bumper"?Oe:["rear","guard","grille"].includes(o)?xe:e;if(this.box(a,0,0,0,t.w,t.h,t.d,Ri,["hood","trunk","roof"].includes(o)?this.shell:this.rect),o==="door"&&this.box(Ns,r*.044,.135,.24,.036,.04,.17),(o==="bumper"||o==="rear")&&this.box(Yr,0,.036,t.nz*(t.d*.5+.01),.39,.135,.024),o==="trunk"){this.box(xe,0,.129,.216,1.55,.063,.22);for(let c of En)this.box(xe,.55*c,.08,.216,.079,.139,.1)}if(o==="guard")for(let c=-5;c<=5;c++)this.box(Fs,c*.174,0,.058,.073,.36,.04,pi(-.43));if(o==="cover")for(let c=-2;c<=2;c++)this.box(xe,r*.041,0,c*.188,.035,.445,.083);if(o==="grille")for(let c=-2;c<=2;c++)this.box(Oe,0,c*.083,-.059,1.256,.023,.043);if(o==="side"&&(this.box(xe,r*.038,.176,0,.025,.071,t.d),this.box(Yr,r*.038,-.206,0,.025,.078,t.d)),o==="roof"){this.tubeAt(xe,0,.097,.456,.13,.059),this.tubeAt(Fs,0,.202,.456,.101,.161),this.tubeAt(Yr,0,.283,.456,.081,.021);for(let c of En)this.box(Yr,c*.416,.006,-.77,.194,.114,.092)}this.frame=s}skins(t){let{parts:e,windows:n}=Xu(t.kind);e.forEach((s,r)=>{t.peeled>>r&1||this.panel(s,t.paint)}),n.forEach((s,r)=>{t.shattered>>r&1||this.box(qu,s.x,s.y,s.z,s.w,s.h,s.d,xn(s.rx).multiply(pi(s.rz)))})}body(t){this.skinStart=0,this.skinEnd=void 0;let e=t.paint,n=t.kind,s=this.box.bind(this),r=this.tubeAt.bind(this),o=this.rod.bind(this),a=n==="car",c=n==="bus",l=n==="truck";if(this.frame=fr(),a||l||c){let x=a?.95:l?1.13:1.21,v=a?2.12:l?3.02:4.52,S=-v,w=v,y=2*v,_=0;this.skins(t),s(xe,0,-.216,_,2*x-.16,.17,y-.08),s(e,0,.03,_,x*2-(a?.19:.08),.46,y,Ri,this.shell),s(xe,0,.014,_,x*2-(a?.176:.05),.072,y-.05),s(Vn,0,.08,S,.9,.21,.052);for(let T=0;T<3;T++)s(Oe,0,.015+T*.07,S-.032,.81,.018,.018);for(let T of En)if(s(Yr,T*(x-.32),.13,S,.39,.137,.068),s(Fs,T*(x-.12),.126,S,.086,.14,.08),s(t.brake?16740420:el,T*(x-.294),.13,w,.43,.16,.058),s(xe,T*x,-.16,.1,.08,.097,a?1.84:l?2:4.7),a){for(let A of[-1.485,1.487])s(e,T*.857,.125,A,.096,.3,1.205);t.peeled&1<<(T<0?4:6)||(s(xe,T*.98,.391,-.78,.25,.12,.176,tl(T*.32),this.shell),s(o_,T*1.01,.393,-.689,.16,.079,.016,tl(T*.32)))}else s(xe,T*(x+.051),1.1,S+.32,.19,.29,.13),s(Oe,T*x,.962,S+.32,.28,.045,.052);if(a){if(s(xe,0,.314,.106,1.798,.079,2.337),s(e,0,.863,.201,1.538,.096,1.685,Ri,this.shell),t.shattered)for(let T of En)s(xe,T*.411,.479,.001,.49,.418,.13,xn(.17)),s(Vn,T*.411,.69,.04,.302,.148,.129);if(t.peeled&4){s(xe,0,.275,-1.581,1.461,.099,.894),s(Vn,0,.342,-1.58,.864,.117,.616);for(let T=-2;T<=2;T++)s(Oe,T*.138,.412,-1.58,.077,.059,.533)}t.peeled&8&&s(Vn,0,.272,1.748,1.446,.064,.582);for(let T of En)o(e,ye(.875*T,.35,-1.136),ye(.735*T,.846,-.605),.077,.064),o(e,ye(.875*T,.35,1.347),ye(.735*T,.846,.986),.136,.096),s(xe,T*.83,.574,.17,.063,.51,.081,pi(T*.26));s(el,0,.79,1.068,.47,.037,.037)}else{let T=c?y:2.04,A=S+T*.5;s(t.peeled?4542299:e,0,.555,A,x*2-.095,.704,T-.045),s(e,0,.865,A,x*2-.031,.077,T-.02),s(c?Yr:e,0,1.83,A,x*2-.062,.22,T-.05,Ri,this.shell),l&&s(xe,0,1.286,S+T-.06,x*2-.11,.915,.121),s(xe,0,1.269,S-.032,.06,.82,.066,xn(.068));for(let E of En){let L=c?9:2;for(let P=0;P<=L;P++)s(xe,E*(x-.019),1.29,S+P*T/L,.082,.867,.073),t.shattered&&P<L&&s(xe,E*(x-.462),1.038,S+(P+.8)*T/L,.624,.417,.102,xn(.19));if(c){for(let P of[S+.756,.53])s(xe,E*x,.916,P,.069,1.67,.082);for(let P=0;P<4;P++)s(Oe,E*x,.574,w-.37-P*.19,.048,.114,.128)}for(let P=0;P<3;P++)s(Fs,E*(.48+P*.24),1.818,S,.094,.087,.087)}s(xe,0,1.695,S-.038,2*x-.13,.073,.16);for(let E of En)o(Vn,ye(E*.29,.87,S-.086),ye(E*.65,1.072,S-.1),.016),o(Vn,ye(E*.32,1.04,S-.109),ye(E*.93,1.117,S-.112),.018),s(el,E*(x-.148),.546,w-.015,.108,.328,.088);if(c){for(let E of En){s(Oe,E*(x+.028),.911,A,.039,.032,T-.097),s(Oe,E*(x+.028),1.533,A,.038,.027,T-.112);for(let L of[S+.11,w-.11])s(Fs,E*(x+.04),.48,L,.047,.1,.142)}s(xe,0,.572,w-.01,1.76,.311,.085);for(let E=0;E<3;E++)s(Oe,0,.456+E*.105,w+.044,1.69,.028,.035);s(Ns,0,1.968,.31,1.37,.21,2.66,Ri,this.shell);for(let E=0;E<6;E++)s(xe,0,2.085,-.58+E*.31,1.11,.033,.095)}else{this.skinEnd=this.parts.length;let E=Math.max(t.arm,t.bucket)*.94;o(Oe,ye(0,.29,-.3),ye(0,.41+Math.sin(E)*2.72,2.8-Math.cos(E)*2.72),.11),this.frame=Bo(0,.34,2.8,xn(E)),s(Oe,0,.012,-1.78,2.18,.144,3.56);for(let L of En){s(e,L*1.055,.56,-1.78,.12,1.075,3.55),s(xe,L*1.05,1.092,-1.78,.2,.112,3.66);for(let P=0;P<6;P++)s(Fs,L*1.134,.56,-P*.663-.12,.068,.96,.129,xn(.093))}for(let L of[0,-3.5])s(e,0,.56,L,2.08,1.06,.105);for(let L=-3;L<4;L++)s(xe,L*.31,.55,.067,.065,.97,.044)}}return}let[m,f,p,u]=Zu[n],M=u[2];s(xe,0,-.036,0,m*2,.533,2*M+.67);for(let x of En){s(Vn,x*(m-.09),f,0,.524,.754,M*2+.5);for(let v of En){s(xe,x*(m-.095),f+v*.336,0,.561,.114,M*2+.38);for(let S=-6;S<=6;S++)s(Oe,x*(m-.095),f+v*.38,M*S/6,.585,.062,.063);for(let S=0;S<5;S++){let w=(S-2)*.504;s(6643799,x*(m-.09),f+Math.sin(w)*.431,v*(M+Math.cos(w)*.431),.573,.135,.064,xn(-v*w))}r(Oe,x*(m+.185),f,v*M*.53,.205,.078,pi(mi)),r(xe,x*(m+.221),f,v*M*.53,.122,.085,pi(mi))}}let b=tl(n==="dozer"?0:t.swing);this.skinStart=this.parts.length,this.frame=Bo(0,0,0,b),this.skins(t),r(Oe,0,.226,0,1.02,.19),r(xe,0,.297,0,1.096,.08);for(let x of En){let v=x*1.117;s(xe,v,.545,-.18,.241,.277,1.68);for(let S of[-.83,-.36,.11,.58])s(6444100,v+x*.127,.555,S,.035,.207,.381),s(Ns,v+x*.154,.603,S-.107,.022,.028,.085);s(Oe,v,.38,-.409,.459,.064,1.337);for(let S=0;S<6;S++)s(xe,v+x*.141,.424,S*.192-.856,.159,.025,.087);if(x===-1||n==="dozer"){let S=ye(x*1.163,.783,-.892),w=ye(x*1.163,1.472,-.806),y=ye(x*1.163,1.472,.169),_=ye(x*1.163,.778,.226);o(Oe,S,w,.031),o(Oe,w,y,.031),o(Oe,y,_,.031)}}s(e,0,.568,.117,2.419,.452,M*2+.62,Ri,this.shell),s(e,0,1.069,1.089,2.17,.718,1.307,Ri,this.shell),s(Oe,0,.811,1.791,2.17,.071,.128),s(xe,0,1.331,1.735,1.958,.131,.126);for(let x=-3;x<=3;x++)r(Oe,.294*x,1.341,1.809,.028,.041,xn(mi));s(Vn,-.148,1.435,1.079,1.091,.038,.767);for(let x=0;x<7;x++)s(Oe,-.148,1.465,.775+.101*x,1.02,.031,.029);let d=n==="dozer"?0:-.61;s(xe,d,.926,-.281,1.021,.302,1.349),s(xe,d,1.304,.041,.582,.626,.145,xn(.117)),s(Vn,d,1.598,.069,.383,.228,.168);for(let x of En)for(let v of[-.958,.382])s(e,d+x*.496,1.488,v,.092,1.349,.098);s(xe,d,1.232,-.286,1.076,.055,1.413),s(Vn,d,2.023,-.279,1.072,.067,1.415);for(let x of[d-.524,d+.524])s(xe,x,1.549,-.01,.033,.932,.063),s(Ns,x,1.119,.201,.072,.052,.151);o(Vn,ye(d-.24,1.278,-.987),ye(d+.193,1.785,-.989),.018),o(Vn,ye(d-.145,1.669,-.997),ye(d+.353,1.759,-.997),.017),s(Oe,d,1.011,.409,.793,.078,.036);for(let x of En)s(xe,d+x*.582,1.843,-.884,.219,.046,.06),s(Oe,d+x*.691,1.809,-.884,.081,.23,.147);r(xe,.83,1.512,.95,.112,1.218),r(Oe,.83,2.123,.95,.134,.124),r(Vn,.83,2.183,.95,.102,.026);for(let x=0;x<3;x++)r(6708819,.83,1.576+.127*x,.95,.124,.062);for(let x of En)s(el,.845*x,.645,M+.32,.28,.132,.074);if(this.skinEnd=this.parts.length,n==="dozer"){let x=ye(...t.tip);for(let v of En){let S=x.clone().add(ye(v*1.19,0,.14));o(xe,ye(v*1.292,0,.22),S,.217,.176);let w=ye(v*.78,.77,-1.285);o(Ns,w,S,.077),o(13010963,w,w.clone().lerp(S,.57),.135),o(xe,w.clone().lerp(S,.54),w.clone().lerp(S,.61),.144)}this.frame=Bo(...t.tip,xn(t.angle).multiply(tl(t.swing*.4))),s(e,0,0,0,3.337,1.217,.266),s(Oe,0,-.557,-.161,3.389,.192,.226,xn(.257)),s(e,0,.571,-.125,3.374,.24,.295,xn(-.38));for(let v=-5;v<=5;v++)r(xe,.287*v,-.54,-.286,.038,.047,xn(mi));for(let v of En)s(e,1.667*v,.035,-.19,.115,1.297,.62);return}let g=ye(...t.tip).applyQuaternion(b.clone().invert());if(n==="excavator"){let x=ye(...t.elbow).applyQuaternion(b.clone().invert()),v=ye(.296,1.02,-.72);x.x=.202,o(e,v,x,.4,.37),o(e,x,g,.321,.312);let S=h((T,A)=>{let E=h(L=>T.clone().lerp(A,L),"at");o(Ns,T,A,.069),o(4277323,T,E(.55),.104),o(13337880,E(.02),E(.49),.111),o(xe,E(.49),E(.57),.12);for(let L of[T,A])r(Oe,...L.toArray(),.091,.255,pi(mi))},"ram"),w=v.clone().lerp(x,.63).add(ye(.169,-.195,.04));S(ye(.49,.837,-1.294),w);let y=x.clone().add(ye(.054,.392,-.112));o(e,x,y,.229,.245),S(v.clone().lerp(x,.22).add(ye(.041,.19,0)),y);let _=g.clone().add(ye(.051,.08,.523).applyQuaternion(xn(t.angle)));S(x.clone().lerp(g,.12).add(ye(.139,.052,.149)),_),o(xe,_,g,.142,.118);for(let T of[0,.083]){let A=[v.clone().add(ye(.227,.14+T,.01)),x.clone().add(ye(.253,.241+T,.199)),x.clone().add(ye(.286,.33+T,-.119)),x.clone().add(ye(.252,.058,-.358-T)),x.clone().lerp(g,.88).add(ye(.207,.05,-.12-T)),g.clone().add(ye(.224,.033,.06))];for(let E=1;E<A.length;E++)o(Vn,A[E-1],A[E],.029)}for(let T of[v,x,g])r(xe,...T.toArray(),.249,.459,pi(mi)),r(Oe,...T.toArray(),.132,.49,pi(mi));this.frame.multiply(Bo(...g.toArray(),xn(t.angle))),s(xe,0,-.398,.126,1.272,.17,1.044),s(Oe,0,-.083,-.415,1.267,.856,.214,xn(-.181));for(let T of En)s(xe,T*.584,-.096,.024,.145,.766,1.032,xn(-.195));for(let T=-2;T<=2;T++)s(7562064,T*.259,-.377,.688,.163,.145,.422,xn(.196)),s(Oe,T*.259,-.394,.916,.142,.119,.22,xn(.29),this.shell)}else{let x=ye(.3,1.07,-.76),v=x.clone().lerp(g,.65);o(xe,x,g,.354,.349),o(e,x,v,.515,.491),o(xe,ye(.3,1.02,1.071),g,.04),o(Oe,ye(.323,.664,-1.45),v,.093),o(xe,ye(.323,.664,-1.45),x.clone().lerp(g,.314),.152);for(let S=0;S<4;S++)o(xe,x.clone().lerp(g,.478+.051*S),x.clone().lerp(g,.503+.051*S),.521,.5);r(Fs,...g.toArray(),.313,.411,pi(mi)),r(xe,...g.toArray(),.191,.46,pi(mi))}}distant(t){let e=t.kind,n=e==="car",s=e==="bus",r=e==="truck",[o,a,c,l]=Zu[e],m=n?2.11:s?4.5:r?3.01:l[2]+.4;this.frame=fr(),this.box(xe,0,-.19,0,2*o,.28,2*m),this.box(t.paint,0,.16,0,2*o+.22,n?.39:1.06,2*m,Ri,this.shell),this.box(qu,0,n?.58:1.23,r?-1.95:0,o*2,n?.51:1,n?2.51:s?8.84:2,Ri,n?this.roof:this.shell),this.box(t.paint,0,n?.857:1.79,r?-1.95:0,o*1.92,.11,n?1.68:s?8.84:2),r&&this.box(t.paint,0,.82,1.02,2.09,1.07,3.56);for(let f of En)for(let p of[l[0],l[l.length-1]])this.box(Vn,f*o,a,p,.31,2*c,2*c)}tyre(t,e){this.frame=fr();let n=this.tubeAt.bind(this),s=t?.46:.288;if(n(Vn,0,0,0,e,s,pi(mi)),n(t?xe:Oe,0,0,0,e*.702,s+.026,pi(mi)),n(t?Oe:xe,0,0,0,e*.511,s+.035,pi(mi)),n(t?Fs:Ns,0,0,0,e*.267,s+.073,pi(mi)),!t)for(let r=0;r<3;r++)this.box(Ns,0,0,0,s+.052,e*.17,e*1.196,xn(r*Math.PI/3))}add(t,e){for(let[n,s,r,o,a,c]of t){if(n.count>=n.instanceMatrix.count)continue;let l=n.count++;n.setMatrixAt(l,Dh.multiplyMatrices(e,r)),n.setColorAt(l,Q0.set(s)),n.geometry.attributes.fleetFinish.setXYZ(l,o,a,c+this.seed)}}update(t){if(!t||t===this.last)return;this.last=t;for(let n of this.batches)n.count=0;let e=new Set;for(let n of this.cache.values())n.bent&&(n.bent.visible=!1);for(let n of t.vehicles){e.add(n.id);let s=this.camera?nm.fromArray(n.pose).distanceToSquared(this.camera.position):0;if(s>14400)continue;let r=Yu(n.pose),[o,a,c,l]=Zu[n.kind],m=!!n.tip;if(this.seed=n.id*.251,n.pose[1]<2.3){let[b,d,g]=n.pose,x=r.elements,v=n.kind==="bus"?10.33:n.kind==="truck"?7.03:5.38,S=(m?.73:.59)*Math.max(0,Math.min(1,(2.3-d)*.8)),w=this.contact.count++;this.contact.setMatrixAt(w,Dh.makeRotationY(Math.atan2(x[8],x[10])).scale(em.set(o*2.94,1,v)).setPosition(b,.082,g)),this.contact.setColorAt(w,Q0.setRGB(S,0,0))}let f=this.cache.get(n.id);if((!f||f.kind!==n.kind)&&(this.clearBent(f),this.parts=[],this.tyre(m,c),this.cache.set(n.id,f={kind:n.kind,tyres:this.parts})),s>2025&&!m&&!n.loose.length&&!n.damage){f.low||(this.parts=[],this.distant(n),f.low=this.parts),this.add(f.low,r);continue}let p=[n.paint,n.shattered,n.peeled,n.marks].join(),u=[p,n.arm,n.swing,n.bucket,n.brake].join(),M=m&&n.kind!=="dozer"?n.swing:0;if(f.state!==u){if(this.parts=[],this.body(n),f.body=this.parts,f.state=u,f.damage!==p&&(this.clearBent(f),f.damage=p,f.skip=null,n.marks?.length)){let b=this.parts.slice(this.skinStart,this.skinEnd),{keep:d,geometry:g}=J0(n,b,this.rect,this.shell);if(g){let x=new Set(d);f.skip=b.map(S=>!x.has(S)),M&&g.rotateY(-M);let v=f.bent=new Ee(g,this.bentMat);v.receiveShadow=v.castShadow=!0,v.matrixAutoUpdate=!1,this.scene.add(v)}}f.skip&&(f.body=this.parts.filter((b,d)=>!f.skip[d-this.skinStart]))}f.bent&&(f.bent.visible=!0,f.bent.matrix.copy(r),f.bent.matrixWorldNeedsUpdate=!0,M&&f.bent.matrix.multiply(Dh.makeRotationY(M))),this.add(f.body,r);for(let b=0;b<l.length*2;b++){let d=tl(!m&&b<2?n.steer*.44:0).multiply(xn(n.spin)),g=n.loose[b]?Yu(n.loose[b]):Bo(o*En[b%2],a,l[b>>1],d).premultiply(r);this.add(f.tyres,g)}if(n.ball){let b=ye(...n.tip).applyMatrix4(r),d=ye().fromArray(n.ball),g=d.clone().lerp(b,.15);this.parts=[],this.frame=fr(),this.rod(Vn,b,d,.041),this.rod(Oe,g,d,.107),this.draw(this.sphere,xe,...d.toArray(),.879,.879,.879,Zr().fromArray(n.ball,3)),this.add(this.parts,this.frame)}}for(let n of t.parts||[])this.seed=n.owner*.251,this.parts=[],this.frame=fr(),this.panel(Xu(n.kind).parts[n.index],n.paint,!0),this.add(this.parts,Yu(n.pose));for(let[n,s]of this.cache)e.has(n)||(this.clearBent(s),this.cache.delete(n));for(let n of this.batches){n.visible=!!n.count;for(let s of[n.instanceMatrix,n.instanceColor,n.geometry.attributes.fleetFinish])!s||!n.count||(s.clearUpdateRanges(),s.addUpdateRange(0,n.count*s.itemSize),s.needsUpdate=!0)}}};var h_=`
attribute vec3 center;
attribute vec4 dims;
attribute vec3 info;
varying vec2 st;
varying vec3 fx;
void main(){
  st=uv;fx=info;
  vec4 p=modelViewMatrix*vec4(center,1.);
  vec2 offset=position.xy*dims.xy;
  p.xy+=mat2(dims.w,dims.z,-dims.z,dims.w)*offset;
  gl_Position=projectionMatrix*p;
}`,f_=`
uniform float time;
varying vec2 st;
varying vec3 fx;
void main(){
 vec2 p=st*2.-1.;
 float r=length(p);
 float t=fx.z+time*6.;
 float k=fx.x, a=fx.y;
 vec3 c;
 if(k<.5){
   float noise=.082*sin(p.x*8.+p.y*4.+t)+.055*sin(p.x*6.-p.y*9.-t*.52);
   float f=1.-smoothstep(.17,.93,r+noise);
   c=mix(vec3(.43,.39,.38),vec3(.123,.119,.14),f);
   a*=f;
 }else if(k<1.5){
   float h=st.y;
   float wave=sin(t-h*7.)*.24+sin(t*1.27-h*14.)*.10;
   float width=.78*(1.-h*h)+.075*sin(h*18.-t);
   float f=1.-abs(p.x-wave*h)/max(.01,width);
   f=min(f,1.-h*.86+.1*sin(t+h*5.));
   float burn=smoothstep(.02,.22,f)*smoothstep(0.,.13,h)*(1.-smoothstep(.79,1.,h));
   c=mix(vec3(.99,.166,.017),vec3(1.,.68,.04),smoothstep(.05,.5,f));
   c=mix(c,vec3(1.,.986,.692),smoothstep(.4,.81,f));
   a*=burn;
 }else if(k<2.5){
   a*=pow(max(0.,1.-r),2.7);
   c=vec3(1.,.41,.04);
 }else if(k<3.5){
   c=vec3(1.,.66,.13);a*=1.-smoothstep(.3,1.,r);
 }else if(k<4.5){
   c=mix(vec3(.44,.85,1.),vec3(.97,1.,1.),1.-r);
   a*=1.-smoothstep(.39,1.,r);
 }else if(k<5.5){
   c=mix(vec3(.13,.48,.78),vec3(.86,.97,1.),st.x);
   a*=1.-smoothstep(.52,1.,r);
 }else{
   c=mix(vec3(.1,.49,1.),vec3(1.),1.-r);a*=1.-smoothstep(.15,1.,r);
 }
 if(a<.012)discard;
 gl_FragColor=vec4(c,a);
}`,u_=`
varying vec3 loc;
void main(){
 loc=position;
 vec3 point=position;
 point.y=0.5-smoothstep(.72,1.,length(position.xz));
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(point,1.);
}`,d_=`
varying vec3 loc;
uniform float time;
void main(){
 vec2 p=loc.xz;
 float r=length(p);
 float a=sin(12.*p.x+time*1.25)*sin(14.*p.y-time*.91);
 float w=sin(49.*r-9.*time+a*1.4);
 float ripple=max(0.,w-.74)*2.1;
 float edge=smoothstep(.91,1.,r);
 float foam=clamp(.095*a+edge*.4+ripple*.85,0.,.84);
 vec3 c=mix(vec3(.094,.526,.732),vec3(.87,1.,1.),foam);
 gl_FragColor=vec4(c,.48+.33*foam);
}`,Os=h(i=>i-Math.floor(i),"frac"),p_=new jt(2169109),rm=3600,Nh=class{static{h(this,"HazardsView")}constructor(t,e){this.houses=e,this.time={value:0};let n=new An,s=new cs;s.setIndex(n.index),s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv);let r=h((a,c)=>{let l=new pn(new Float32Array(rm*c),c).setUsage(Be);return s.setAttribute(a,l),l},"attr");this.center=r("center",3),this.dims=r("dims",4),this.info=r("info",3);let o=h((a,c)=>new Xe({uniforms:{time:this.time},vertexShader:a,fragmentShader:c,depthWrite:!1,transparent:!0,toneMapped:!1}),"material");this.sprites=new Ee(s,o(h_,f_)),this.pools=new ze(new kr(0,1,56,16).rotateX(-Math.PI/2),o(u_,d_),10),this.pools.instanceMatrix.setUsage(Be),this.sprites.frustumCulled=this.pools.frustumCulled=!1,this.sprites.renderOrder=15,this.pools.renderOrder=12,this.light=new Ls(16742937,0,7.5,1.4),this.mat=new he,this.tint=new jt,this.original=new Map,this.grid=[],this.disconnected=new Set,this.charred=new Map;for(let a of e?.byId||[])a&&(a.p.mat==="glass"||a.p.lamp)&&(this.grid[a.p.lot]??=[]).push(a.p.id);t.add(this.light,this.sprites,this.pools),this.reset()}dye(t,e){let n=this.houses?.byId[t];if(n?.mesh&&(this.original.has(t)||this.original.set(t,n.p.color),n.p.color=e,n.idx>=0&&!n.hidden)){n.mesh.setColorAt(n.idx,this.tint.set(e));let s=n.mesh.instanceColor;n.mesh.tintLo=Math.min(n.mesh.tintLo??n.idx,n.idx),n.mesh.tintHi=Math.max(n.mesh.tintHi??n.idx,n.idx);let r=s.updateRanges[0],o=Math.min(r?.start??1/0,n.mesh.tintLo*3),a=Math.max(r?r.start+r.count:0,(n.mesh.tintHi+1)*3);s.clearUpdateRanges(),s.addUpdateRange(o,a-o),s.needsUpdate=!0}}reset(){for(let[t,e]of this.original)this.dye(t,e);this.original.clear(),this.charred.clear(),this.disconnected.clear(),this.sprites.geometry.instanceCount=this.pools.count=this.light.intensity=0,this.sprites.visible=this.pools.visible=!1,this.time.value=0,this.clock=0}sprite(t,e,n,s,r,o,a,c=0,l=0){if(this.n>=rm)return;let m=this.n++;this.center.setXYZ(m,t,e,n),this.dims.setXYZW(m,s,r,Math.sin(c),Math.cos(c)),this.info.setXYZ(m,o,a,l)}update(t,e,n=!1){if(!t)return;this.xray=n;let{fires:s,water:r,power:o,sparks:a,chars:c}=t;t.clock<this.clock&&this.reset(),this.clock=t.clock;let l=this.time.value=this.houses?.tape?.active?t.clock/60:this.time.value+e;for(let f of o)if(!this.disconnected.has(f)){this.disconnected.add(f);for(let p of this.grid[f]||[])this.dye(p,923688)}for(let[f,p]of c)if(this.charred.get(f)!==p){this.charred.set(f,p);let u=this.original.get(f)??this.houses?.byId[f]?.p.color;this.dye(f,this.tint.set(u).lerp(p_,Math.min(.985,p*.115)).getHex())}if(this.n=0,this.sprites.visible=!!(s.length||a.length||r.some(f=>f.jet>0)),this.pools.visible=!!r.length,this.light.intensity=0,!this.sprites.visible&&!this.pools.visible)return;let m=a[0]||s[0];m&&(this.light.position.set(m.x,m.y+.72,m.z),this.light.color.set(a.length?9234175:16740375),this.light.intensity=a.length?Math.max(0,Math.sin(l*59))*31:12+3*Math.sin(l*24)+2*Math.sin(l*56));for(let f of s){let{x:p,y:u,z:M,age:b,id:d}=f,g=.74+Math.min(1,b*.05)*.7;for(let x=0;x<6;x++){let v=d*.81+x*3.14,S=Os(l*.445+x/6+v*.036),w=S*4.5;if(w>b*.29+.72)continue;let y=g*(.93+S*1.63);this.sprite(p+w*.36+.29*Math.sin(v+l),u+g*.79+w,M+.34*Math.cos(v+l)+w*.045,y,y*1.11,0,.69*(1-S),v*.6+l*.21,v)}}for(let{x:f,y:p,z:u,age:M,id:b}of s){let d=.73+Math.min(1,M*.062)*.7;this.sprite(f,p+.53*d,u,2.7*d,2.6*d,2,.85);for(let g=0;g<5;g++){let x=b*2.51+g*2.36,v=d*(.57+.11*Math.sin(x+l*6)),S=d*(.65+.34*Math.sin(x+l*9)+(g===0?.7:0));this.sprite(f+.26*Math.sin(x),p+S*.44-.07,u+.27*Math.cos(x),v,S,1,.93,-.08*Math.sin(x+3*l),x)}for(let g=0;g<8;g++){let x=b+g*2.34,v=Os(l*(.75+.23*Math.sin(x))+x);this.sprite(f+.32*Math.sin(x+l*3)+v*.94,p+v*2.8,u+.62*Math.cos(x),.042,.14,3,1-v*.8,-.36+.3*Math.sin(x+l))}}for(let{x:f,y:p,z:u,t:M}of a){let b=Os(M*4.6);this.sprite(f,p,u,2.5,2.5,6,.9*b);for(let d=0;d<64;d++){let g=d*2.397,x=Os(d*.271+l*2.62),v=x*(1+.86*Os(g));this.sprite(f+v*Math.cos(g),p+(v+.49)*Math.sin(g)-x*x+.4,u+v*Math.sin(g*2.4),.039,.32,4,1-x*.8,g-1.57)}}this.pools.count=r.length,r.forEach(({x:f,y:p,z:u,r:M,level:b,jet:d},g)=>{if(this.mat.makeScale(M,b,M).setPosition(f,b*.5,u),this.pools.setMatrixAt(g,this.mat),!d)return;let v=4.12*(Math.min(1,d)*(.94+.07*Math.sin(l*9)));this.sprite(f,p+v*.45,u,.43,v*1.16,5,.91);for(let S=0;S<138;S++){let w=S*2.41,y=Os(l*(.67+.09*Math.cos(w))+.619*S),_=(.42+2.75*Os(S*.397))*y,T=Math.sin(w)*_,A=Math.cos(w)*_,E=4*y*(1-y)*v*(.56+.48*Os(w*.573)),L=.052+.16*(1-y);this.sprite(f+T,p+(b-p)*y+E,u+A,L,L*(2+Math.abs(y-.5)*7),S%3?4:5,.82,-Math.atan2(Math.sin(w),3.5-7*y))}for(let S=0;S<25;S++){let w=S*2.4,y=Os(l*.52+w)*2.75;this.sprite(f+Math.cos(w)*y,b+.04,u+Math.sin(w)*y,.44,.17,4,.58)}}),this.pools.count&&(this.pools.instanceMatrix.needsUpdate=!0),this.sprites.geometry.instanceCount=this.n;for(let f of[this.center,this.dims,this.info])this.n&&(f.clearUpdateRanges(),f.addUpdateRange(0,this.n*f.itemSize),f.needsUpdate=!0)}};function m_(i){let e=new Uint8Array(65536),n=new Float32Array(256*256);for(let o=0;o<n.length;o++)n[o]=i();let s=h(o=>o*o*(3-2*o),"cubic");for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=0;for(let l=4,m=.48;l<=128;l*=2,m*=.53){let f=a*l/256,p=o*l/256,u=Math.floor(f),M=Math.floor(p),b=s(f-u),d=s(p-M),g=(u+1)%l,x=(M+1)%l;c+=m*((1-d)*(n[M*l+u]*(1-b)+n[M*l+g]*b)+d*(n[x*l+u]*(1-b)+n[x*l+g]*b))}e[o*256+a]=Math.min(255,Math.round(c*255))}let r=new Tn(e,256,256,us);return r.wrapS=r.wrapT=dn,r.magFilter=We,r.minFilter=cn,r.generateMipmaps=!0,r.needsUpdate=!0,r}h(m_,"cloudNoise");var Ku=`
 uniform float stormTime, intensity;
 const float tau=6.283185307;
 vec2 bend(float h){
  return (vec2(sin(h*7.+stormTime*.84),cos(h*9.+stormTime*.69))*2.5
          +vec2(4.,-2.)*h)*smoothstep(0.,.5,h);
 }
 float widthAt(float h){
  return (1.75+.57*cos(8.*h+stormTime*1.78)+8.*h+25.*pow(h,6.))
         *(.4+.6*intensity);
 }
`,Oh=`
 gl_FragColor=vec4(rgb,alpha);
 #include <colorspace_fragment>
`,g_=Ku+`
 varying vec2 st;
 varying float sunlit,edge;
 void main(){
  float h=uv.y;
  float a=uv.x*tau;
  vec2 r=vec2(cos(a),sin(a));
  float phase=a+h*6.-stormTime*1.32;
  float radius=widthAt(h)*(1.+.07*sin(phase*3.)+.055*cos(phase*5.+h*10.));
  vec2 center=bend(h)+r*radius;
  vec3 p=vec3(center.x,h*39.-.4+.56*h*sin(phase*2.),center.y);
  vec4 w=modelMatrix*vec4(p,1.);
  vec3 n=normalize(vec3(r.x,-.17-3.8*pow(h,5.),r.y));
  edge=abs(dot(n,normalize(cameraPosition-w.xyz)));
  sunlit=.5+.5*dot(r,vec2(-.707,.707));
  st=vec2(uv.x,h);
  gl_Position=projectionMatrix*viewMatrix*w;
 }`,x_=`
 uniform sampler2D mist;
 uniform float intensity,stormTime;
 varying vec2 st;
 varying float sunlit,edge;
 void main(){
  float h=st.y;
  vec2 flow=vec2(st.x*2.-stormTime*.49+2.2*h,h*3.7-stormTime*.47);
  float q=texture2D(mist,flow).r;
  float n=texture2D(mist,vec2(flow.x*1.5,flow.y*3.4+q*.3)).r;
  float curl=texture2D(mist,vec2(flow.x*2.,flow.y*8.+q*.6+n*.17)).r;
  float density=.51*q+.32*n+.17*curl;
  float bright=clamp(.21+.38*sunlit+1.35*(density-.5)+.23*(1.-edge),.0,1.);
  vec3 rgb=mix(vec3(.035,.06,.092),vec3(.8,.88,.91),bright*bright);
  rgb=mix(vec3(.31,.2,.124)*(.5+bright),rgb,smoothstep(.015,.19,h));
  float alpha=intensity*(.58+.39*smoothstep(.29,.59,density))*
     smoothstep(.0,.34,edge+.78*(density-.5))*(1.-smoothstep(.72,1.,h));
  ${Oh}
 }`,v_=Ku+`
 attribute vec4 seed;
 varying vec2 tile;
 varying vec4 shade;
 varying vec2 pUV;
 void main(){
  pUV=uv;
  float base=step(.65,seed.w);
  float high=step(.93,seed.w);
  float life=fract(seed.x+stormTime*mix(.073,.28,base)*(1.-.9*high));
  float h=mix(.035+.72*life,.003+.103*life,base)+.72*high;
  float a=seed.y*tau+stormTime*(2.38-1.87*h)*(1.+.25*seed.x);
  vec2 r=vec2(cos(a),sin(a));
  vec2 pt=bend(h)+r*widthAt(h)*(.8+.45*seed.z+base*(1.-high)*1.75*(1.-life));
  float size=(2.5+4.7*seed.z)*(1.+h*1.34)*(.5+.5*intensity);
  vec4 center=modelViewMatrix*vec4(pt.x,h*39.,pt.y,1.);
  float ca=cos(a*.74),sa=sin(a*.74);
  center.xy+=mat2(ca,sa,-sa,ca)*position.xy*size;
  float light=dot(r,vec2(-.707,.707))*.22+.76;
  vec3 rgb=mix(vec3(.49,.325,.175),vec3(.51,.62,.72),smoothstep(.012,.24,h));
  shade=vec4(rgb*light,smoothstep(.0,.22,life)*(1.-smoothstep(.56,1.,life))*
    intensity*smoothstep(.65,4.,-center.z)*(.45+.24*base));
  tile=uv+seed.xy*5.;
  gl_Position=projectionMatrix*center;
 }`,y_=`
 uniform sampler2D mist;
 varying vec2 tile;
 varying vec4 shade;
 varying vec2 pUV;
 void main(){
   vec2 diff=pUV-.5;
   float n=texture2D(mist,tile).r;
   float alpha=shade.a*smoothstep(.0,.16,.13-dot(diff,diff)+(n-.41)*.33);
   vec3 rgb=shade.rgb*(.52+n);
   ${Oh}
 }`,__=Ku+`
 attribute vec4 seed;
 varying vec3 tint;
 void main(){
  float life=fract(seed.x+stormTime*(.118+.11*seed.w));
  float h=.005+.67*life*life;
  float a=seed.y*tau+stormTime*(1.19+seed.w*1.2);
  vec2 pt=bend(h)+vec2(cos(a),sin(a))*(widthAt(h)+.96+seed.z*7.);
  vec3 local=position*vec3(.03+.48*seed.w*seed.w,.05+.12*seed.z,.048);
  float b=a*(1.+floor(seed.y*7.)),c=cos(b),s=sin(b);
  local.xy=mat2(c,s,-s,c)*local.xy;
  local.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*local.xz;
  float fade=smoothstep(.0,.065,life)*(1.-smoothstep(.77,1.,life));
  vec3 pos=vec3(pt.x,39.*h+.48*sin(b),pt.y)+local*fade*intensity;
  tint=mix(vec3(.047,.048,.045),vec3(.73,.44,.21),seed.z*seed.z);
  if(seed.y>.7)tint=vec3(.12,.17,.032);
  if(seed.y<.13)tint=vec3(.8,.81,.78);
  tint*=.68+.32*c;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,M_=`
 varying vec3 tint;
 void main(){
  vec3 rgb=tint;
  float alpha=1.;
  ${Oh}
 }`,b_=`
 varying vec2 st;
 void main(){
  st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,S_=`
 varying vec2 st;
 uniform float intensity;
 void main(){
  vec3 rgb=vec3(.012,.019,.037);
  float alpha=.58*(1.-smoothstep(.0,.25,dot(st,st)))*intensity;
  ${Oh}
 }`,Fh=class{static{h(this,"TwisterView")}constructor(t){let e=this.group=new wn;t.add(e),e.visible=!1,e.name="Twister";let n=223,s=h(()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),"random"),r=this.uniforms={mist:{value:m_(s)},stormTime:{value:0},intensity:{value:0}};function o(l,m){let f=new cs;f.index=l.index,f.attributes=l.attributes;let p=new Float32Array(m*4);for(let u=0;u<p.length;u++)p[u]=s();return f.setAttribute("seed",new pn(p,4)),f.instanceCount=m,f}h(o,"instances");function a(l,m,f,p,u=!1){let M=new Xe({uniforms:r,vertexShader:m,fragmentShader:f,transparent:!u,depthWrite:u,side:p===3?mn:hs,toneMapped:!1});M.forceSinglePass=!0;let b=new Ee(l,M);return b.frustumCulled=!1,b.renderOrder=p,e.add(b),b}h(a,"draw");let c=a(new An(32,32),b_,S_,2);c.rotation.x=-Math.PI/2,c.position.y=.035,c.material.polygonOffset=!0,c.material.polygonOffsetFactor=-1,a(new An(1,1,64,86),g_,x_,3),a(o(new An,98),v_,y_,4),a(o(new Na(1),260),__,M_,1,!0)}update(t,e){if(!t)return this.reset();this.group.visible=!0,this.group.position.set(t.x,0,t.z),this.uniforms.stormTime.value=t.t,this.uniforms.intensity.value=t.power}reset(){this.group.visible=!1}};var ur=h(()=>new j,"V"),w_=ur().set(0,1,0),$u=ur(),T_=ur(),om=ur(),am=new we,A_=new he,lm=new jt,Je=ur(),Cn=ur(),ii=ur(),gi=ur(),kh=16758056,nl=2569540,zh=16580607,Bh=5701617,Vh=class{static{h(this,"RigView")}constructor(t){this.scene=t,this.time=0,this.batches=[];let e=h((n,s)=>{let r=new _n({toneMapped:!1}),o=new ze(n,r,s);return o.instanceMatrix.setUsage(Be),o.setColorAt(0,lm.set(zh)),o.instanceColor.setUsage(Be),o.frustumCulled=!1,o.count=0,o.visible=!1,this.batches.push(o),t.add(o),o},"batch");this.lines=e(new qn(1,1,1,8),1024),this.pins=e(new Ji(1,0),512),this.jets=e(new qn(.05,1,1,9),64)}reset(){for(let t of this.batches)t.count=0,t.visible=!1}dispose(){for(let t of this.batches)this.scene.remove(t),t.geometry.dispose(),t.material.dispose(),t.dispose()}draw(t,e,n,s,r){let o=t.count++;t.setMatrixAt(o,A_.compose(e,n,s)),t.setColorAt(o,lm.set(r))}pin(t,e,n){this.draw(this.pins,t,am.identity(),om.setScalar(e),n)}rod(t,e,n,s,r=this.lines){$u.subVectors(e,t);let o=$u.length();o<1e-5||this.draw(r,T_.lerpVectors(t,e,.5),am.setFromUnitVectors(w_,$u.divideScalar(o)),om.set(n,o,n),s)}update(t,e=1/60){if(this.reset(),!!t?.length){this.time+=e;for(let[n,s,r,o]of t){if(Je.fromArray(s),n==="ice"){this.pin(Je,.125,4243455),this.pin(Je,.092,zh);for(let a=0;a<3;a++)this.rod(ii.copy(Je).setComponent(a,Je.getComponent(a)-.205),gi.copy(Je).setComponent(a,Je.getComponent(a)+.205),.02,12779519);continue}if(Cn.fromArray(r),n==="jet"){if(this.rod(Je,ii.copy(Je).addScaledVector(Cn,.24),.112,nl),this.rod(ii.copy(Je).addScaledVector(Cn,.05),gi.copy(Je).addScaledVector(Cn,.165),.12,kh),this.rod(ii.copy(Je).addScaledVector(Cn,.215),gi.copy(Je).addScaledVector(Cn,.3),.135,o?Bh:nl),o){let a=.93+Math.sin(this.time*57)*.13;this.rod(gi,ii.copy(Je).addScaledVector(Cn,a),.117,2017791,this.jets),this.rod(gi,ii.copy(Je).addScaledVector(Cn,a*.77),.126,zh,this.jets)}continue}if(n==="pick"){this.pin(Je,.14+.025*Math.sin(this.time*9),Bh),this.pin(Cn,.082,zh);let a=Math.min(36,Math.ceil(Je.distanceTo(Cn)*3));for(let c=0;c<a;c++)this.rod(ii.lerpVectors(Je,Cn,c/a),gi.lerpVectors(Je,Cn,(c+.55)/a),.015,Bh);continue}if(this.pin(Je,.097,kh),this.pin(Cn,.097,kh),n==="rope"){let a=.42*Math.sqrt(Math.max(0,o*o-Je.distanceToSquared(Cn)));ii.copy(Je);for(let c=1;c<=12;c++){let l=c/12;gi.lerpVectors(Je,Cn,l),gi.y-=4*l*(1-l)*a,this.rod(ii,gi,.026,c%2?15054432:11763774),ii.copy(gi)}}else this.rod(Je,Cn,.036,nl),n==="hinge"?(ii.fromArray(o).multiplyScalar(.22),gi.copy(Cn).sub(ii),ii.add(Cn),this.rod(ii,gi,.069,Bh),this.pin(ii,.085,nl),this.pin(gi,.085,nl)):this.rod(ii.lerpVectors(Je,Cn,.36),gi.lerpVectors(Je,Cn,.64),.047,kh)}for(let n of this.batches)n.count&&(n.instanceMatrix.needsUpdate=n.instanceColor.needsUpdate=!0,n.visible=!0)}}};var hn=h(i=>document.getElementById(i),"$");function cm(i,t,e,n,s){let r=!0,o=0,a=0,c=-1,l=0,m=.5,f=!1,p,u=new Set,M=new j,b=new j,d=new j(0,1,0),g=62,x=0,v=hn("timeline");function S(F){f=F,hn("run").textContent=F?"Pause":"Play"}h(S,"setRun");function w(F){l=Math.min(i.end,Math.max(i.start,F)),l>=i.end&&S(!1),v.value=l-i.start,hn("stamp").textContent=(l-i.end).toFixed(1)+" s"}h(w,"seek");function y(F){r=F,hn("follow").textContent=r?"Free cam":"Follow"}h(y,"setFollow");function _(){g=t.fov,b.copy(s.position),hn("lens").value=Math.round(g),hn("azimuth").value=0,y(!0),i.open(),document.body.classList.add("replaying"),hn("replay").hidden=!1,v.max=i.end-i.start,c=-1,w(i.start),S(!0);let{cam:F}=i.seek(l);M.fromArray(F),o=F[3],a=F[4]}h(_,"open");function T(){x=0,s.position.copy(b),t.fov=g,t.updateProjectionMatrix(),u.clear(),p=null,i.close(),hn("replay").hidden=!0,document.body.classList.remove("replaying"),e.shadowMap.needsUpdate=!0,n()}h(T,"close");function A(){l>=i.end&&w(i.start),S(!f)}h(A,"play");function E(){m=m===1?.25:m*2,hn("rate").textContent=m===1?"1\xD7":m===.5?"\xBD\xD7":"\xBC\xD7"}h(E,"speed");function L(F){S(!1),i.seek(l);let k=Math.max(0,Math.min(i.frames.length-1,i.cursor+F));w(i.frames[k].t)}h(L,"step"),hn("prevFrame").onclick=()=>L(-1),hn("nextFrame").onclick=()=>L(1),hn("azimuth").oninput=()=>{s.position.copy(b).sub(s.target.position).applyAxisAngle(d,+hn("azimuth").value*Math.PI/180).add(s.target.position),e.shadowMap.needsUpdate=!0},hn("photo").onclick=()=>{S(!1),x=+hn("resolution").value};function P(F){if(!x)return F();let k=e.getSize(new oe),J=e.getPixelRatio(),G=t.aspect,Q=Math.min(x,e.capabilities.maxTextureSize),ot=Math.round(Q*9/16);x=0;try{t.aspect=Q/ot,t.updateProjectionMatrix(),e.setDrawingBufferSize(Q,ot,1),F(),e.domElement.toBlob(ut=>{if(!ut){hn("photo").textContent="Retry PNG";return}let lt=document.createElement("a");lt.href=URL.createObjectURL(ut),lt.download="wreck-"+Date.now()+".png",lt.click(),setTimeout(()=>URL.revokeObjectURL(lt.href),3e4)})}catch(ut){console.warn(ut),hn("photo").textContent="Retry PNG"}finally{e.setRenderTarget(null),e.setDrawingBufferSize(k.x,k.y,J),t.aspect=G,t.updateProjectionMatrix(),F()}}h(P,"render");function B(F){if(F.code==="Comma"||F.code==="Period"){L(F.code==="Comma"?-1:1);return}F.code==="KeyY"||F.code==="Escape"?T():F.code==="KeyT"?E():F.code==="KeyP"?A():F.code==="KeyF"?y(!r):(u.add(F.code),["KeyW","KeyA","KeyS","KeyD","KeyC","Space"].includes(F.code)&&y(!1)),F.code==="Space"&&F.preventDefault()}h(B,"down"),hn("follow").onclick=()=>y(!r),hn("live").onclick=T,hn("run").onclick=A,hn("rate").onclick=E,v.oninput=()=>{S(!1),w(i.start+Number(v.value))};let N=hn("view");N.addEventListener("pointerdown",F=>{i.active&&(y(!1),p=[F.clientX,F.clientY],N.setPointerCapture(F.pointerId))}),N.addEventListener("pointermove",F=>{p&&(o-=(F.clientX-p[0])*.005,a=Math.max(-1.55,Math.min(1.55,a-(F.clientY-p[1])*.005)),p=[F.clientX,F.clientY])}),window.addEventListener("pointerup",()=>p=null),window.addEventListener("keyup",F=>u.delete(F.code));function U(F,k=F){t.fov=+hn("lens").value,t.updateProjectionMatrix(),f&&w(l+Math.min(k,2)*m);let J=i.seek(l);i.cursor!==c&&(c=i.cursor,e.shadowMap.needsUpdate=!0),r&&(M.fromArray(J.cam),o=J.cam[3],a=J.cam[4]),t.rotation.set(a,o,0),t.position.copy(M);let G=F*(u.has("ShiftLeft")?21:7);return t.translateZ((u.has("KeyS")-u.has("KeyW"))*G),t.translateX((u.has("KeyD")-u.has("KeyA"))*G),t.position.y=Math.max(.25,t.position.y+(u.has("Space")-u.has("KeyC"))*G),M.copy(t.position),[J.extras,f?F*m:0]}return h(U,"draw"),{open:_,down:B,draw:U,render:P,get follow(){return r}}}h(cm,"playback");var E_={hero:"M12 2 3 6l2 10 7 6 7-6 2-10zM13 6l-4 6h6l-4 6",tornado:"M2 5q8-4 20-1M3 9q9-4 17-2M5 12l13-2M7 15l9-2M9 18l5-2M12 19l-3 3",fire:"M9 21Q0 18 7 8q0 5 3 4 5-5 1-10 11 6 8 15-1 3-5 4 3-4-2-7 1 4-3 7Z",water:"M12 2Q4 12 5 16a7 7 0 0 0 14 0Q20 12 12 2ZM9 15q0 3 3 3",blackout:"M14 2 4 14h7l-1 8 10-12h-7Z",clear:"M3 7h10a2.5 2.5 0 1 0-2.5-2.5M2 12h17a2.5 2.5 0 1 1-2.5 2.5M4 17h6a2.5 2.5 0 1 1-2.5 2.5",weld:"M5 19l-3-3 8-8 3 3-8 8Zm9-13 2-4m1 6 5-2m-5 5 4 2m-7 1 1 4M3 22h18",rope:"M5 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm14 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 7q0 14 7 14 7 0 7-8",hinge:"M10 3h4v18h-4zM9 5H2v14h7m6-14h7v14h-7M6 9v1m0 4v1m12-6v1m0 4v1M10 9h4m-4 6h4",freeze:"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m0 16-3-3-3 3M3 11l4-2-1-4m12 0-1 4 4 2M3 13l4 2-1 4m12 0-1-4 4-2",duplicate:"M9 9h12v12H9zM6 15H3V3h12v3",thruster:"M8 13 16 3l5 5-10 8zM7 9l8 8m-9-3-4 5m7-2-3 5m-2-11-2 2",car:"M2 15v-4l4-1 4-4h6l4 5 2 1v4h-2m-5 0H9m-5 0H2M6 10h13m-5-4v4M4 16a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",truck:"M2 7h11v7H3zM13 14V6h5l4 6v4h-1m-5 0H9m-5 0H2M16 7v4h5M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m12 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",bus:"M2 16V5h18l2 7v4h-2m-5 0H9m-5 0H2m0-5h19M7 6v5m5-5v5m5-5v5M4 16a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",excavator:"M4 17h8a2 2 0 1 1 0 4H4a2 2 0 0 1 0-4zM2 15v-4h4V7h4l2 8zM11 10l5-7 5 9m-3-2-3-4m7 7-3 4-3-3 3-1z",dozer:"M4 16h8a2 2 0 1 1 0 4H4a2 2 0 0 1 0-4zM3 14V6h8v4l5 1v3zM2 5h10m2 13h5m-1-8q0 9 4 10h-4l-2-4",crane:"M4 17h7a2 2 0 1 1 0 4H4a2 2 0 0 1 0-4zM3 15V9h5l2 6zM9 10l9-8 2 2-10 10m9-9v8m-3 3a3 3 0 1 0 6 0 3 3 0 1 0-6 0"},dr=["hammer","launcher","grabber","hero","tornado","fire","water","blackout","weld","rope","hinge","freeze","duplicate","thruster"],Gh={hammer:"Hammer",launcher:"Launcher",grabber:"Grabber",hero:"Superhuman",tornado:"Tornado",fire:"Ignite",water:"Water main",blackout:"Blackout",clear:"Clear storm",car:"Coupe",truck:"Dump truck",bus:"City bus",excavator:"Excavator",dozer:"Bulldozer",crane:"Wrecking ball",weld:"Weld",rope:"Rope",hinge:"Hinge",freeze:"Freeze",duplicate:"Duplicate",thruster:"Thruster"},hm={hero:"Click to punch \xB7 Right click to lift \xB7 B to slam \xB7 Shift to ram",tornado:"Click to send a tornado \xB7 Right click to clear",fire:"Click dry wood to ignite",water:"Click to flood an area and put out fire",blackout:"Click to cut power to a block",weld:"Pick two parts to weld",rope:"Pick two anchors for a rope",hinge:"Pick two parts to hinge",freeze:"Click to freeze or thaw",duplicate:"Click a part to clone it",thruster:"Click to attach or remove thrust"},ju=h(i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+E_[i]+'"/></svg>',"glyph");function fm(i){let t=document.getElementById("cards");for(let[e,n]of[["Powers & events",["hero","tornado","fire","water","blackout","clear"]],["Garage",["car","truck","bus","excavator","dozer","crane"]],["Physics tools",dr.slice(8)]]){let s=document.createElement("section");s.innerHTML="<h3>"+e+"</h3>";for(let r of n){let o=dr.indexOf(r),a=document.createElement("button");a.innerHTML=ju(r)+"<span>"+Gh[r]+"</span>"+(o>=3&&o<8?"<kbd>"+(o+1)+"</kbd>":""),a.dataset.choice=r,a.onclick=()=>i(r),s.append(a)}t.append(s)}}h(fm,"palette");function um(i,t){if(i.at(-1)?.[0]==="trajectories"){let n=i.pop()[1];for(let s=0;s<i.length;s++){let r=i[s];if(typeof r!="number")continue;let o=n[r++],a=Array.from(n.subarray(r,r+o));r+=o;let c=i[s]=["drift",a,[n[r],n[r+1],n[r+2]],[n[r+3],n[r+4],n[r+5]],[n[r+6],n[r+7],n[r+8],n[r+9]],[n[r+10],n[r+11],n[r+12]],[n[r+13],n[r+14],n[r+15]]];n[r+16]>=0&&c.push(!!n[r+16])}}if(!t)return;let e=0;for(let n of i)if(n[0]==="extra"){let s=n[1],r=t[e++];s.faces=new Array(r);for(let o=0;o<r;o++){let a=t[e++],c=e+Math.abs(a);s.faces[o]={cut:a<0,xyz:t.subarray(e,c)},e=c}}}h(um,"unpackFaces");var il=["Oak","Pine","Cedar","Sycamore","Maple","Ash"],Qe=[],dm=["villa","ranch","ranch","villa","ranch","villa","shop"];function pm(i,t,e){for(let n=-1;n<=1;n++){let s=Qe.length,r=Math.imul(s+9,1664525)+1013904223>>>0,o=i*60+15*n,a=t*56+(e<0?-24:0),c=t===-1&&Math.abs(i)<=1||i===1&&t===0,l;s<3?l="house":i===-1&&t===-2&&e===1&&n<=0?l=n===0?"foundry":"gantry":i===-1&&t===-2&&e===-1&&n===0?l="pier":c?l=i===0&&t===-1&&n===0||n===(e===1?-1:1)&&i!==1?"apartment":r%4===0?"shop":"tower":t===-2||i===-2&&t<1?l=["warehouse","shop","warehouse","warehouse","apartment"][((r>>>7)+s)%5]:i===0&&t===0||t===1&&i===1||i===2&&t===-1?l=["apartment","shop","apartment","shop","ranch"][(r>>>6)%5]:l=dm[(r>>>3)%dm.length];let m=il[t+(e===1?3:2)],f=100*(i+3)+50+24*n+(e<0?1:0)+" "+m+" St";Qe.push({id:s,x:o,z:a,kind:l,facing:e,i,j:t,seed:r,address:f}),s===65&&(Qe[s].lab=!0)}}h(pm,"buildRow");pm(0,0,1);for(let i=-2;i<=2;i++)for(let t=-2;t<=2;t++)for(let e of[1,-1])(t||i||e!==1)&&pm(t,i,e);var sl={pier:"North Quay",foundry:"Foundry 5",gantry:"Shipyard crane",house:"Bungalow",villa:"Villa",ranch:"Ranch",tower:"High-rise",shop:"Storefront",warehouse:"Warehouse",apartment:"Apartments"};function C_(i){if(i.faces)return"Fragment";if(i.tier)return i.tier===1?"Gallery support":"Upper deck support";if(i.span)return i.span.level===1?"Gallery slab":"Upper deck slab";let t=Qe[i.lot],e=(i.z-t.z)*t.facing;return i.shape==="ball"?"Wrecking ball":i.shape==="cable"?"Hoist cable":["pier","foundry","gantry","shop","warehouse","apartment","tower"].includes(t.kind)?i.role==="foundation"?"Foundation":i.role==="floor"?i.rx||i.rz?"Stair":"Floor slab":i.role==="roof"?i.rz||i.rx?"Rafter":"Roof deck":i.h>Math.max(i.w,i.d)?"Column":"Beam":i.role==="foundation"?i.mat==="concrete"?"Footing":"Post":i.role==="floor"?e>4?"Porch deck":i.h>.15?"Floor joist":"Floorboard":i.role==="roof"?i.rz?"Rafter":i.h>i.w?"Truss web":e>5?"Porch beam":"Rafter tie":i.mat==="brick"?e>5?"Pier":"Chimney":e>5?i.h>1?"Porch post":i.y>2?"Capital":"Plinth":i.h>i.w&&i.h>i.d?"Stud":i.y>3.3?"Top plate":i.y>2?"Header":"Window sill"}h(C_,"memberName");function mm(i,t){let e=i.getObjectByName("Sycamore Avenue"),n=i.background,s=i.fog,r=new Va(108,108,4498894,2647435);r.material.transparent=!0,r.material.opacity=.41,r.material.depthWrite=!1,r.position.y=.025,r.visible=!1,i.add(r);let o=new Xe({vertexShader:`
 varying vec3 shade;varying vec3 localPos;varying vec3 side;varying float range;
 void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   vec3 n=normalize(mat3(instanceMatrix)*normal);
   localPos=position;side=abs(normal);
   range=distance(p.xyz,cameraPosition);
   shade=instanceColor*(.42+.47*dot(n,normalize(vec3(-.35,.68,.57))));
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,fragmentShader:`
 varying vec3 shade;varying vec3 localPos;varying vec3 side;varying float range;
 void main(){
   vec3 gaps=(vec3(.5)-abs(localPos)+side)/max(fwidth(localPos),vec3(.00001));
   float border=1.-smoothstep(.12,1.12,min(gaps.x,min(gaps.y,gaps.z)));
   float fade=1.-smoothstep(4.,36.,range);
   vec3 c=shade*(.18+.46*fade)+vec3(.002,.011,.036);
   c+=border*(.6+.6*fade)*(shade+.055);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`});t.structure.material.dispose(),t.structure.material=o;let a=new _n({color:1190464}),c=[];e.traverse(S=>{S.isMesh&&c.push([S,S.material,S.visible])});let l=new Co(new Ea(new rn(1.016,1.016,1.016)),new Is({color:16775075,transparent:!0,opacity:.98,depthTest:!1,depthWrite:!1}));l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=55,l.visible=!1,i.add(l);let m=new Ee(new rn(1.005,1.005,1.005),new _n({color:16773529,transparent:!0,opacity:.27,depthWrite:!1,depthTest:!1}));m.visible=!1,m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.renderOrder=54,i.add(m);let f=new ze(new Or(.065),new _n({color:16776363,transparent:!0,depthWrite:!1,depthTest:!1}),64);f.visible=!1,f.frustumCulled=!1,f.renderOrder=56,i.add(f);let p=!1,u=null,M=-1,b=!1,d=new Int32Array(0),g=new Map;function x(){let S=t.sockets;M=S.revision,g.clear(),d.length<S.length*2&&(d=new Int32Array(S.length*3));for(let w=S.length-1;w>=0;--w){let{a:y,b:_}=S[w],T=w*2;d[T]=g.get(y)??-1,g.set(y,T),d[T+1]=g.get(_)??-1,g.set(_,T+1)}}h(x,"indexSockets");let v=document.getElementById("scanTarget");return{toggle(S){p=S,u=null,v.hidden=!0,l.visible=!1,document.body.classList.toggle("scan",p),r.visible=p;let w=i.getObjectByName("Outer harbor");w&&(w.visible=!p);for(let[y,_,T]of c)y.visible=p?!_.isShaderMaterial&&!_.transparent&&!_.alphaTest:T,y.material=p?a:_;i.background=p?new jt(464677):n,i.fog=p?new Lr(663604,.046):s,t.setX(p)},update(S){if(!p)return;let w=S?t.byId[S.id]:null,y=w&&M!==t.sockets.revision;if(y&&x(),w!==u||y||b!==S?.loose){if(b=S?.loose,u=w,f.count=0,u&&!S.loose)for(let L=g.get(S.id)??-1;L>=0&&f.count<64;L=d[L]){let P=t.sockets[L>>1],B=t.byId[P.a===S.id?P.b:P.a];B.detached||B.hidden||f.setMatrixAt(f.count++,P.pose)}f.instanceMatrix.needsUpdate=!0}if(v.hidden!==!u&&(v.hidden=!u),!u)return;let _=C_(u.p),T=S.pinned?"Pivoting on rear beam":S.loose?"Detached":S.strain?"Overloaded":S.health+"% intact",A=_+" \xB7 "+S.range.toFixed(1)+" m",E=T+(S.loose?"":"  /  "+S.links+" joint"+(S.links===1?"":"s"));v.firstChild.textContent!==A&&(v.firstChild.textContent=A),v.lastChild.textContent!==E&&(v.lastChild.textContent=E)},draw(S){if(p&&(r.position.x=Math.round(S.x),r.position.z=Math.round(S.z)),l.visible=p&&!!u&&!u.hidden&&!u.shard,m.visible=l.visible,f.visible=l.visible&&!u.detached&&f.count>0,l.visible)for(let w of[m,l])w.matrix.copy(u.current),w.matrixWorldNeedsUpdate=!0}}}h(mm,"scanner");var gm=performance.now();async function pr(i=!1){!i&&performance.now()-gm<7||(globalThis.scheduler?.yield?await scheduler.yield():await new Promise(t=>setTimeout(t,0)),gm=performance.now())}h(pr,"breathe");async function Ju(i){for(let t;;){if(t=i.next(),t.done)return t.value;await pr()}}h(Ju,"drain");function xm(i){let t=i.getExtension("EXT_disjoint_timer_query_webgl2"),e=null,n=!1,s=null,r=0,o=0,a=0;return{begin(){if(o=performance.now(),!!t){if(e){let c=i.getQueryParameter(e,i.QUERY_RESULT_AVAILABLE),l=i.getParameter(t.GPU_DISJOINT_EXT);if(l&&(s=null),!l&&!c)return;l||(s=i.getQueryParameter(e,i.QUERY_RESULT)/1e6),i.deleteQuery(e),e=null}++r%12||(e=i.createQuery(),e&&(i.beginQuery(t.TIME_ELAPSED_EXT,e),n=!0))}},end(){n&&(i.endQuery(t.TIME_ELAPSED_EXT),n=!1);let c=performance.now()-o;a=a?a*.85+c*.15:c},get sample(){return s},get line(){return"Main frame  "+a.toFixed(1)+` ms
GPU sample  `+(s==null?t?"pending":"unavailable":s.toFixed(1)+" ms")}}}h(xm,"meter");function vm(i=1800){let t=["timeMs","rafMs","renderCpuMs","receiveMs","workerBatchMs","snapshotMs","physicsMs","gpuSampleMs","tick","active","broken","fractures","changes","backpressure","xray","toggle","shadow","calls","triangles","width","height","pendingDents","pendingChips"],e=t.length,n=new Float64Array(i*e),s=0,r=0,o=0,a=0;return{received(c,l){r+=c,o+=l.changes.length,a=l.tick},push(c,l,m,f,p,u,M,b,d,g,x,v,S=0){let w=s++%i*e;n[w++]=c,n[w++]=l,n[w++]=m,n[w++]=r,n[w++]=f[2],n[w++]=f[3],n[w++]=p[4],n[w++]=u??NaN,n[w++]=a,n[w++]=p[3],n[w++]=p[1],n[w++]=p[7],n[w++]=o,n[w++]=f[4],n[w++]=+M,n[w++]=+b,n[w++]=+d,n[w++]=g.calls,n[w++]=g.triangles,n[w++]=x.width,n[w++]=x.height,n[w++]=v,n[w++]=S,r=o=0},dump(){let c=[];for(let l=Math.max(0,s-i);l<s;l++){let m=l%i*e;c.push(Array.from(n.subarray(m,m+e),f=>Number.isFinite(f)?Math.round(f*100)/100:null))}return{version:"6.0.3",columns:t,frames:c}},download(){let c=document.createElement("a"),l=URL.createObjectURL(new Blob([JSON.stringify(this.dump())],{type:"application/json"}));c.href=l,c.download="wreck-6.0.3-frames.json",c.click(),setTimeout(()=>URL.revokeObjectURL(l),3e4)}}}h(vm,"frameHistory");function ym(i,t){function e(f,...p){let u=i(...p);return t(f,u),u}h(e,"put");function n(f,p,u,M){return i(f,.08,p,u,.16,M,"concrete",8881538,"foundation")}h(n,"pad");let s=[];for(let f of[-1,1]){let p=6.43*f,u=5.85,M=e(n(p,u,.77,.77),p,1.88,u,.36,3.44,.36,"metal",1913920,"frame");s.push(M);for(let d=0;d<3;d++)e(M,p,.52+d*.34,u+.193,.353,.155,.026,"paint",16755736,"trim");let b=e(n(f*5.46,4.5,1.75,.62),f*5.46,1.56,4.5,1.68,2.8,.095,"glass",10344414,"glass");e(b,f*5.46,2.99,4.5,1.71,.06,.105,"metal",16755736,"trim")}let r=e(s[0],0,3.74,5.85,13.34,.28,.49,"metal",1913920,"frame");t(s[1],r),e(r,0,3.692,6.11,13.18,.079,.03,"paint",16755736,"trim");let o=e(r,0,4.52,5.85,6.96,1.28,.205,"metal",1913920,"skin"),a=[[0,.38,.59,.092],[.25,.19,.092,.28],[.25,-.19,.092,.28],[0,-.38,.59,.092],[-.25,-.19,.092,.28],[-.25,.19,.092,.28],[0,0,.59,.092]];for(let[f,p]of["345","012456","0123456","012345","023456"].entries()){let u=(f-2)*.82+(f<3?-.18:.18);for(let M of p){let[b,d,g,x]=a[M];e(o,u+b,4.52+d,5.979,g,x,.053,"paint",f<3?16315364:16755736,"trim")}}for(let f of[-1,1]){for(let g=0;g<3;g++)e(o,f*(2.53+g*.27),4.52,5.979,.147,.83,.053,"paint",16755736,"trim",-.31);let p=f*6.43,u=e(n(p,3.84,.52,.52),p,1.88,3.84,.205,3.44,.205,"metal",1913920,"frame"),M=e(u,f*3.8,3.71,3.84,5.61,.22,.22,"metal",1913920,"frame");for(let g=0;g<=5;g++){let x=e(M,f*(1.08+g*1.08),3.71,4.7775,.075,.14,1.655,"metal",1913920,"frame");if(t(x,r),g<5){let v=e(x,f*(1.62+g*1.08),3.798,4.7775,1.072,.036,1.65,"glass",8828110,"glass");t(v,r),t(v,M)}}e(M,f*3.7,3.594,3.84,5.13,.012,.14,"paint",16315364,"trim");let b=f*2.55,d=n(b,4.5,2.95,.7);if(f<0)e(d,b,1.56,4.5,2.8,2.8,.3,"concrete",11972774,"skin");else{let g=i(b,1.56,4.6,2.8,2.8,.04,"plaster",16315364,"skin"),x=i(b,1.56,4.39,2.8,2.8,.06,"siding",3309433,"skin");for(let v of[-1.34,-.38,.38,1.34]){let S=e(d,b+v,1.56,4.5,.085,2.8,.16,"wood",13209422,"frame");t(S,g),t(S,x)}}e(d,b,.09,4.867,2.91,.081,.034,"paint",16755736,"trim")}function c(f,p,u,M,b=.18){let d=f*5.72,g=n(d,p,.82,2.93),x=e(g,d,1.56,p,b,2.8,2.78,u,M,"skin");e(x,d,3.01,p,b+.065,.1,2.8,"metal",1913920,"trim"),e(g,d-f*.427,.09,p,.034,.081,2.89,"paint",16755736,"trim")}h(c,"bay"),c(-1,1.94,"brick",11227188,.26),c(1,1.94,"metal",4752787,.08),c(-1,-1.36,"wood",11301695,.15),c(1,-1.36,"concrete",1337449,.21),c(-1,-4.66,"roof",3687508,.18),c(1,-4.66,"fabric",14647882,.14),c(-1,-7.96,"concrete",9119287,.21),c(1,-7.96,"paint",16755736,.12);let l=i(-3.74,.255,-1.36,2.28,.15,2.92,"wood",12223836,"floor");for(let f of[-2.64,-.08]){let p=n(-3.74,f,2.26,.18),u=e(p,-3.74,.17,f,2.25,.02,.17,"metal",1913920,"frame");t(u,l)}let m=n(0,-6.56,4.74,4.9);for(let f=0;f<2;f++){let p=.16+f*3.36,u=i(0,p+3.23,-6.56,4.74,.26,4.9,"concrete",12367272,f?"roof":"floor");for(let M of[-1.65,1.65])for(let b of[-4.61,-8.51]){let d=e(m,M,p+1.55,b,.54,3.1,.54,"concrete",f?9119287:1337449,"frame");t(d,u);for(let g of[.22,2.86])e(d,M,p+g,b+.285,.53,.103,.03,"paint",16755736,"trim")}e(u,0,p+3.23,-4.09,4.72,.15,.04,"metal",16755736,"trim");for(let M of[-2.26,2.26])e(u,M,p+3.82,-6.56,.079,.92,4.84,"glass",10012373,"glass");m=u}}h(ym,"lab");function _m(i,t,e=()=>{}){let u=h((U,F)=>(t(U,F),U),"tie"),M=h((U,F,k,J,G,Q,ot,ut,lt,Y="trim",nt=0,ct=0)=>{let V=i(F,k,J,G,Q,ot,ut,lt,Y,nt,ct);return U!=null&&t(V,U),V},"put"),b=h((U,F,k,J,G,Q,ot,ut=1388859,lt)=>M(U,F,k,J,G,Q,ot,"metal",ut,lt),"steel"),d=h((U,F,k,J,G,Q,ot,ut=15195595,lt="frame")=>M(U,F,k,J,G,Q,ot,"concrete",ut,lt),"pour"),g=[-6.6,-3.6,0,3.6,6.6],x=[-5.4,-1.35,3.95],v=[],S=[],w=[];for(let U=0;U<4;U++){let F=(g[U]+g[U+1])/2,k=g[U+1]-g[U];v.push(d(null,F,.075,-.16,k-.005,.15,12.38,12367272,"foundation"))}for(let U=0;U<3;U++){S[U]=[],w[U]=[];for(let F=0;F<5;F++){if(F===2&&U!==1)continue;let k=g[F],J=x[U],G=F===2?.56:.46,Q=d(v[Math.min(3,F)],k,1.803,J,G,3.3,G,U===1?9119287:1337449);S[U][F]=Q;for(let[ot,ut,lt]of[[.222,.134,1388859],[3.372,.155,1388859],[3.228,.094,16757299]])b(Q,k,ot,J,G+.042,ut,G+.042,lt)}for(let F=0;F<4;F++){let k=(g[F]+g[F+1])/2,J=g[F+1]-g[F],G=S[U][F]??S[U][1],Q=S[U][F+1]??S[U][3],ot=d(G,k,3.643,x[U],J-.008,.375,.534);if(F===1&&U!==1?u(ot,S[U][3]):F===2&&U!==1?u(ot,w[U][1]):u(ot,Q),w[U][F]=ot,U!==1){let ut=U-1;b(ot,k,3.607,x[U]+ut*.29,J-.03,.248,.039,1388859),b(ot,k,3.521,x[U]+ut*.32,J-.04,.043,.017,16757299)}}}let y=d(v[1],0,1.772,3.95,6.72,3.16,.21,16116955,"skin");u(y,v[2]),u(y,S[2][1]),u(y,S[2][3]),b(y,0,.17,3.95,6.69,.036,.257),b(y,0,3.405,3.95,6.69,.098,.253);function _(U,F,k,J,G,Q=!1){let ot=J/G;function ut(lt,Y,nt,ct,V,D,W="metal",K=1388859){return M(lt,F+(Q?0:Y),nt,k+(Q?Y:0),Q?D:ct,V,Q?ct:D,W,K,W==="glass"?"glass":"trim")}h(ut,"part");for(let lt=0;lt<=G;lt++){let Y=(lt-G*.5)*ot,nt=ut(U,Y,1.797,.056,3.278,.126);if(lt===G)continue;let ct=Y+ot/2;ut(nt,ct,.223,ot-.059,.124,.119),ut(nt,ct,2.728,ot-.059,.064,.112),ut(nt,ct,1.49,ot-.061,2.404,.04,"glass",8958137),ut(nt,ct,3.095,ot-.061,.663,.04,"glass",8958137)}}h(_,"curtain");for(let U of[-1,1]){let F=U===-1?0:3;for(let k of[0,2])_(w[k][F],U*5.1,x[k],2.45,2);for(let k=0;k<2;k++){let J=(x[k]+x[k+1])/2,G=x[k+1]-x[k];_(S[k][U===-1?0:4],U*6.6,J,G-.55,k+2,!0)}}let T=[];for(let U=0;U<2;U++)for(let F=0;F<4;F++){let k=(g[F]+g[F+1])/2,J=g[F+1]-g[F],G=(x[U]+x[U+1])/2,Q=x[U+1]-x[U],ot=!U&&F>0&&F<3,ut=ot?S[1][2]:w[1][F],lt=d(ut,k,3.956,G,J-.009,.242,Q-.009,12367272,"floor");if(T.push(lt),ot||u(lt,w[U*2][F]),ot){let nt=d(lt,k,5.559,-4.95,.46,2.956,.46,1337449);d(nt,k,7.165,G,J-.02,.248,Q-.035,12367272,"roof"),b(lt,k,4.169,-1.44,J-.01,.166,.083);let ct=b(null,k,5.081,-1.44,J-.01,.066,.076,11955767);for(let V=-1;V<=1;V++){let D=b(lt,k+V*1.65,4.564,-1.44,.046,.968,.066);u(ct,D)}for(let V of[-1,1])M(ct,k+V*.825,4.637,-1.44,1.59,.766,.024,"glass",8958137,"glass")}let Y=b(lt,k,3.737,G,.155,.106,Q-.56);for(let nt=-5;nt<=5;nt++)M(Y,k+nt*J/11,3.61,G,J/11-.036,.143,Q-.58,"wood",nt%2===0?11495232:9523766);for(let nt of[-1,1]){let ct=b(Y,k+nt*J*.289,3.481,G,.131,.088,Q*.515);M(ct,k+nt*J*.289,3.423,G,.094,.025,Q*.484,"paint",16776669)}}for(let U=0;U<4;U++){if(U===1||U===2)continue;let F=g[U+1]-g[U],k=g[U]+F/2,J=w[2][U],G=b(J,k,3.904,6.217,F-.012,.127,.127,1388859,"roof");for(let Q=0;Q<3;Q++){let ot=k+F*(Q-1)/3,ut=u(b(J,ot-F/6+.03,3.895,5.119,.058,.108,2.059,1388859,"roof"),G);M(ut,ot+.03,3.939,5.124,F/3-.065,.054,2.038,"glass",8629692,"glass")}b(G,k,3.958,6.301,F-.03,.041,.032,16757299)}let A=d(null,0,.059,8.16,6.95,.118,4.24,12367272,"foundation"),E=[];for(let U of[-1,1]){let F=U*3.21,k=d(T[U<0?5:6],F,5.38,-.89,.406,2.594,.406,1337449);E.push(k);let J=d(T[U<0?5:6],U*3.38,5.49,1.13,.165,2.812,3.402,14931644,"skin");b(J,U*3.38,6.944,1.13,.208,.087,3.42);for(let G=0;G<3;G++){let Q=T[U<0?4:7],ot=.84+G,ut=b(Q,U*5.98,4.64,ot,.084,1.123,.09);M(ut,U*5.98,4.644,ot-.491,.04,.89,.878,"glass",8958137,"glass"),b(ut,U*5.98,5.234,ot-.488,.107,.058,.996,11955767)}}let L=u(d(E[0],0,6.856,-.89,6.84,.36,.45),E[1]);d(L,0,7.165,-1.047,6.75,.248,.56,12367272,"roof");function P(U,F,k,J,G,Q,ot,ut,lt){let Y=(F+k)/2,nt=k-F,ct=.246,V=ot.map((K,Z)=>{let it=(Z?1:-1)*(G/2+.38),pt=J-ct-lt-.01,gt=d(K,it,lt+pt/2,ut,.506,pt,.506,1337449);return b(gt,it*.89,J-ct-.066,ut,1.056,.118,.555,1388859),b(gt,it,lt+.072,ut,.544,.14,.544,1388859),b(gt,it,lt+.231,ut,.525,.063,.525,16757299),gt}),D=d(Q,0,J-ct/2,Y,G,ct,nt,12367272,"roof");for(let K of V)u(D,K);let W=d(D,0,J-.12,k+.081,G-.01,.238,.154,15195595,"trim");b(W,0,J-.156,k+.169,G-.018,.067,.019,16757299);for(let K of[-1,1]){let Z=K*(G/2-.154);b(D,Z,J-.314,Y,.112,.125,nt-.89,1388859),b(D,Z,J+.009,Y,.09,.015,nt-.06,16757299),M(D,K*.92,J-.271,Y,.093,.042,nt-.92,"paint",16776669)}e(D,Q,V,W,U,U===2?E:[])}h(P,"span"),P(1,4.344,10.81,4.077,3.64,w[2][1],[A,A],9.81,.122),P(2,-.635,3.69,7.289,3.59,L,[T[5],T[6]],3.38,4.08),d(w[2][1],0,3.956,4.139,5,.242,.378,12367272,"floor");for(let U of[-1,1])for(let F of[.52,-3.57]){let k=U*5.071,J=[-.81,.81].map(G=>b(v[U===1?3:0],k,.348,F+G,.55,.386,.084,7419698,"prop"));for(let G=-2;G<=2;G++)u(M(J[0],k+G*.12,.589,F,.113,.082,2.16,"wood",13929802,"prop"),J[1]);for(let G of[-1,1])b(J[G>0?1:0],k+U*.329,.846,F+G*.81,.067,.699,.072,11955767);for(let G=0;G<4;G++)u(M(J[0],k+U*.252,.749+G*.126,F,.071,.116,2.16,"wood",13334848,"prop"),J[1])}let B=b(v[3],5.1,.467,2.785,2.415,.616,.688,1388859,"prop");for(let U of[-1,1])b(B,5.1+U*1.143,1.85,2.762,.132,1.932,.741,11955767,"prop");M(B,5.1,.832,2.7,2.458,.097,.929,"wood",14318906,"prop");let N=b(B,5.1,2.921,2.75,2.61,.204,.965,1337449,"prop");b(N,5.1,2.91,2.244,2.56,.038,.039,16757299);for(let U=-6;U<=6;U++){let F=M(N,5.1+U*.164,1.852,2.75,.158,1.92,.061,"wood",U%2?1613207:1018246,"skin");M(F,5.1+U*.164,2.467,2.706,.155,.036,.018,"paint",16757299)}}h(_m,"pier");function Mm(i,t){let M=[9458488,11956546,8934200,10970423],b=[-6.25,-2.15,2.15,6.25],d=[-6.5,-2.9,.7,4.3],g=[-1,1],x=h((V,D,W,K,Z,it,pt,gt,Tt,Ft="trim",ht=0,At=0)=>{let Gt=i(D,W,K,Z,it,pt,gt,Tt,Ft,ht,At);return V!=null&&t(V,Gt),Gt},"put"),v=h((V,D,W,K,Z,it,pt,gt,Tt,Ft,ht)=>x(V,D,W,K,Z,it,pt,"metal",gt,Tt,Ft,ht),"metal"),S=h((V,D)=>(t(V,D),V),"bind"),w=[],y=[],_=[],T=[],A=[],E=h((V,D)=>w[(V<-2.15?0:V>2.15?2:1)+3*(D<-2.9?0:D>.7?2:1)],"base");for(let V=0;V<3;V++)for(let D=0;D<3;D++){let W=b[D]-(D===0?.25:0),K=b[D+1]+(D===2?.25:0),Z=d[V]-(V===0?.25:0),it=d[V+1]+(V===2?.25:0);w.push(i((W+K)/2,.09,(Z+it)/2,K-W-.005,.18,it-Z-.005,"concrete",12367272,"foundation"))}function L(V,D,W,K){let Z=v(V,D,.89,W,.401,1.024,.047,1582890);for(let it=0;it<4;it++)x(Z,D,.521+it*.244,W+.032,.404,.113,.021,"paint",16752919,"trim",K*.49)}h(L,"hazard");for(let V of d){let D=[];y.push(D);for(let W of b){let K=Math.abs(W)<3&&V<4.3&&V>-6.5,Z=K?.265:.436,it=E(W,V),pt=x(it,W,.322,V,Z+.038,.284,Z+.038,"concrete",K?10919568:1337449,"frame"),gt=x(pt,W,3.283,V,Z,5.638,Z,K?"metal":"concrete",1337449,"frame");if(D.push(gt),x(gt,W,5.92,V,Z+.101,.316,Z+.114,"concrete",15391937),K){for(let Tt of g)v(gt,W,3.281,V+Tt*.15,.34,5.61,.031,2310474);L(gt,W,V+.193,Math.sign(W))}}}for(let V=0;V<4;V++){_[V]=[],T[V]=[],A[V]=[];for(let D=0;D<3;D++){let W=b[D+1]-b[D],K=(b[D+1]+b[D])/2,Z=d[V],it=S(x(y[V][D],K,6.297,Z,W-.006,.39,.444,"concrete",15391937,"frame"),y[V][D+1]);A[V][D]=it;let pt=v(it,K,6.551,Z,W-.012,.116,.23,2310474,"roof");T[V][D]=pt;let gt=v(null,K,7.354,Z,W-.014,.126,.194,1337449,"roof");for(let Tt=0;Tt<5;Tt++){let Ft=v(pt,K+(Tt-2)*W/5,6.953,Z,Math.hypot(W/5,.702),.089,.109+.008*(Tt%2),1337449,"roof",(Tt%2?-1:1)*Math.atan2(.702,W/5));t(Ft,gt)}if(_[V][D]=gt,V===0||V===3){let Tt=V===0?-1:1,Ft=x(it,K,6.944,Z+.239*Tt,W-.008,.894,.142,"concrete",15391937,"skin");v(Ft,K,7.303,Z+.322*Tt,W-.012,.091,.033,16749068),v(it,K,6.17,Z+.245*Tt,W-.016,.071,.041,1582890);let ht=v(gt,K,7.517,Z+.206*Tt,W-.006,.198,.412,1582890);v(ht,K,7.655,Z+.266*Tt,W-.013,.077,.369,2310474)}}}for(let V=0;V<3;V++)for(let D=0;D<3;D++){let W=d[V]+1.8,K=(b[D]+b[D+1])/2,Z=b[D+1]-b[D];if(!D||D===2){let pt=D===0?-1:1,gt=D===0?0:3,Tt=S(v(y[V][gt],b[gt],6.27,W,.358,.31,3.148,1337449,"frame"),y[V+1][gt]),Ft=x(Tt,pt*6.25,6.929,W,.179,1.002,3.243,"concrete",15391937,"skin");v(Ft,pt*6.371,7.303,W,.068,.091,3.252,16749068)}let it=[];for(let pt of g)it.push(S(v(_[V][D],K+pt*Z*.33,7.476,W,.137,.117,3.596,1582890,"roof"),_[V+1][D]));for(let pt=0;pt<3;pt++){let gt=D===1&&pt===1,Tt=D===0&&pt===0?-1:D===2&&pt===2?1:0,Ft=K+(pt-1)*Z/3+Tt*.185,ht=Z/3+Math.abs(Tt)*.37,At=x(it[pt===2?1:0],Ft,7.603,W,ht-.007,.136,3.592,gt?"glass":"metal",gt?10211290:4744041,gt?"glass":"roof");pt===1&&t(At,it[1]);for(let Gt of g)v(At,Ft+Gt*(ht*.5-.063),7.704,W,.045,.069,3.574,gt?1582890:6324362)}}function P(V,D,W=!1){let K=!W&&V===3,Z=V?1:-1,it=W?d[D]+1.8:(b[D]+b[D+1])/2,pt=(W?3.6:b[D+1]-b[D])-.448,gt=W?b[V]:d[V],Tt=W?y[D][V]:y[V][D],Ft=W?y[D+1][V]:y[V][D+1],ht=h((X,mt,Ct,zt,q,ee,Xt,Zt,H,st="trim")=>W?x(X,gt+Z*zt,Ct,it+mt,Xt,ee,q,Zt,H,st):x(X,it+mt,Ct,gt+Z*zt,q,ee,Xt,Zt,H,st),"place"),At=S(ht(Tt,0,3.637,0,pt,.357,.323,"concrete",15391937,"frame"),Ft);K||ht(At,0,3.525,.203,pt-.015,.083,.079,"metal",16749068);function Gt(X,mt,Ct,zt,q){let ee=(Ct-mt)/q,Xt=pt/zt;for(let Zt=0;Zt<=zt;Zt++){let H=(Zt-zt*.5)*Xt,st=ht(X,H,(mt+Ct)/2,.025,.043,Ct-mt-.006,.125,"metal",1582890);if(Zt!==zt)for(let wt=0;wt<q;wt++){let bt=H+Xt/2;ht(st,bt,mt+(wt+.5)*ee+.021,-.015,Xt-.047,ee-.047,.031,"glass",8103077,"glass"),ht(st,bt,mt+wt*ee+.021,.019,Xt-.048,.042,.108,"metal",1582890)}}}if(h(Gt,"wallLights"),K&&D===1){let X=ht(At,0,3.945,.12,pt-.006,.25,.398,"metal",1582890,"skin");for(let Ct of g)ht(X,Ct*(pt*.5-.053),1.82,.077,.1,3.268,.207,"metal",1582890),ht(At,Ct*1.436,3.352,.113,.696,.155,.242,"metal",1582890),ht(At,Ct*1.436,3.253,.112,.64,.037,.157,"paint",16776669);let mt=ht(X,0,5.079,.095,pt,2.004,.253,"concrete",15391937,"skin");for(let Ct of g)for(let zt=0;zt<2;zt++)ht(mt,Ct*(1.235+zt*.333),5.052,.239,.294,.102,.027,"metal",16749068);for(let Ct of[0,1]){let zt=Ct?.515:-.515,q=h((ee,Xt,Zt,H)=>ht(mt,zt+ee,5.052+Xt,.238,Zt,H,.027,"paint",1195842),"stroke");for(let ee of g)q(0,ee*.66,.803,.166);if(Ct){q(0,0,.803,.153);for(let ee of g)q(ee*.32,-ee*.328,.163,.494)}else for(let ee of g)q(ee*.32,0,.163,1.15)}return}if(Gt(At,3.824,6.096,3,1),K&&D===0){for(let X=0;X<8;X++){let mt=.392+X*.408;if(X===5){for(let zt=-1;zt<=1;zt++){let q=ht(zt<1?Tt:Ft,zt*pt/3,mt,.02,pt/3-.044,.348,.045,"glass",8103077,"glass");ht(q,zt*pt/3,mt,.078,.052,.344,.057,"metal",1582890)}continue}let Ct=ht(X%2?Tt:Ft,0,mt,.019,pt-.006,.399,.118,"metal",X===0?2310474:1337449,"skin");ht(Ct,0,mt-.152,.098,pt-.012,.058,.047,"metal",2310474),X===2&&ht(Ct,0,mt+.056,.098,pt-.023,.093,.041,"paint",16749068),X===3&&ht(Ct,-.49,mt-.018,.133,.431,.071,.11,"metal",1582890)}for(let X of g)ht(X>0?Ft:Tt,X*(pt*.5-.053),1.812,.162,.111,3.245,.143,"metal",2310474)}else if(W&&V===3&&D>0){let X=ht(Tt,0,1.818,0,pt,3.267,.202,"concrete",14931644,"skin");t(X,Ft),t(X,E(gt,it))}else{let X=K?1.011:W?.489:D===1?2.062:.49,mt=ht(Tt,0,(.183+X)/2,0,pt,X-.183,.116,"brick",11096888,"skin");t(mt,Ft),t(mt,W?E(gt,it):E(it,gt));let Ct=ht(mt,0,X+.059,.008,pt-.009,.118,.279,"concrete",15391937);Gt(Ct,X+.125,3.454,3,1)}}h(P,"bay");for(let V of[0,3])for(let D=0;D<3;D++)P(V,D),P(V,D,!0);let B=b.map((V,D)=>{let W=v(y[3][D],V,3.583,5.57,.234,.426,2.1,1582890,"frame");return v(W,V,3.312,4.827,.184,.146,.86,1337449,"trim",0,.829),W});for(let V=0;V<3;V++){let D=(b[V]+b[V+1])/2,W=b[V+1]-b[V],K=h((gt,Tt,Ft,ht,At,Gt)=>S(x(B[V],D,Gt,gt,W-.239,At,Tt,Ft,ht,"roof"),B[V+1]),"cassette"),Z=K(5.055,1.051,"concrete",15391937,.312,3.648),it=K(6.103,1.026,"concrete",15391937,.312,3.648),pt=x(it,D,3.559,6.724,W-.008,.473,.194,"concrete",15391937,"skin");if(v(pt,D,3.476,6.839,W-.013,.082,.032,16749068),v(pt,D,3.335,6.84,W-.01,.061,.035,1582890),v(pt,D,3.818,6.728,W-.014,.037,.226,10919568),V!==1){let gt=V===0?-1:1,Tt=x(B[V?3:0],6.467*gt,3.559,5.57,.189,.473,2.101,"concrete",15391937);v(Tt,gt*6.581,3.477,5.57,.032,.082,2.102,16749068)}for(let gt=0;gt<2;gt++){let Tt=gt?it:Z;for(let Ft=0;Ft<8;Ft++){let ht=4.599+gt*1.056+Ft*.128;if(!gt&&Ft===5){let At=v(Tt,D,3.431,ht,W-.243,.12,.112,1582890);x(At,D,3.357,ht,2.674,.025,.087,"paint",16776669)}else x(Tt,D,3.418,ht,W-.246,.143,.11,"wood",M[(Ft+gt+V)%4])}}}for(let V=0;V<3;V++)for(let D of[0,2]){let W=(b[D]+b[D+1])/2,K=b[D+1]-b[D],Z=g.map(it=>S(v(A[V][D],W+it*1.455,6.379,d[V]+1.8,.083,.104,3.146,1582890),A[V+1][D]));for(let it=0;it<15;it++){let pt=d[V]+.336+it*.209,gt=x(Z[0],W,6.216,pt,K-.474,.218,.153,"wood",M[(it+D*2+V)%4]);t(gt,Z[1])}}function N(V,D,W){let K=g.map(Z=>{let it=V+Z*.752,pt=v(E(it,D),it,W+.038,D,.157,.076,.557,1582890,"prop"),gt=v(pt,it,W+.202,D,.105,.252,.12,1337449,"prop");return v(gt,it,W+.366,D,.095,.076,.531,1582890,"prop")});for(let Z=0;Z<5;Z++){let it=x(K[0],V,W+.435,D+.111*(Z-2),2.094,.061,.102,"wood",M[(Z+1)%4],"prop");t(it,K[1]);for(let pt of g)v(it,V+pt*.752,W+.47,D+.111*(Z-2),.027,.008,.027,10919568)}}h(N,"bench"),N(4.2,5.159,.012),N(-3.178,-4.455,.18);function U(V,D,W,K){let Z=x(E(V,D),V,W+.203,D,.483,.406,.483,"concrete",6644568,"prop");v(Z,V,W+.439,D,.512,.062,.512,1582890);let it=x(Z,V,W+.472,D,.438,.012,.438,"wood",4797987),pt=[5735474,4683572,3037480,7842106,3233572];for(let gt=-3;gt<=3;gt++)for(let Tt=0;Tt<2;Tt++){if(!gt&&Tt)continue;let Ft=.34*gt+.061*K,ht=.875-Math.abs(gt)*.071+.065*Math.sin(Tt+gt+K),At=Math.sin(Ft)*ht*.5,Gt=Math.cos(Ft)*ht*.5,X=pt[(gt+5+K+2*Tt)%5],mt=V+(Tt?gt*.031:At),Ct=D+(Tt?At:gt*.033),zt=x(it,mt,W+.477+Gt,Ct,Tt?.101:.03,ht,Tt?.03:.097,"leaf",X,"prop",Tt?0:-Ft,Tt?Ft:0),q=Ft*1.45;Math.abs(gt)>1&&x(zt,mt+(Tt?0:At+.084*Math.sin(q)),W+.477+2*Gt+.084*Math.cos(q),Ct+(Tt?At+.084*Math.sin(q):0),Tt?.076:.026,.168,Tt?.026:.076,"leaf",X,"prop",Tt?0:-q,Tt?q:0)}}h(U,"planter"),U(5.679,5.139,.016,0),U(-1.567,3.131,.18,1),U(-5.39,-4.661,.18,2);let F=Math.atan2(3.3,6.4),k=Math.hypot(3.3,6.4),J=v(E(-3.75,2.27),-3.75,1.768,-.93,1.48,.109,k,2310474,"floor",0,F);for(let V=0;V<19;V++){let D=(V+.5)/19;v(J,-3.75,.18+3.3*D,2.27-6.4*D,1.466,.019,k/19-.01,V%4===0?16752919:10919568,"trim",0,F)}for(let V of g){let D=-3.75+V*.77,W=v(J,D,1.877,-.93,.081,.196,k-.081,2310474,"trim",0,F);for(let K=0;K<7;K++)v(W,D,.728+K*.539,2.204-K*1.046,.055,1.014,.053,16752919);v(W,D,2.833,-.93,.07,.064,k-.063,16752919,"trim",0,F)}function G(V,D,W,K,Z=!1){let it=h((ht,At,Gt,X,mt,Ct)=>Z?v(V,D,At,W+ht,mt,X,Gt,Ct):v(V,D+ht,At,W,Gt,X,mt,Ct),"section"),pt=it(0,3.571,K,.182,.075,2310474);V=null;let gt=it(0,4.54,K,.074,.068,16752919),Tt=it(0,4.027,K,.044,.042,16752919),Ft=Math.ceil(K/1.42);for(let ht=0;ht<=Ft;ht++){let At=it((K-.07)*(ht/Ft-.5),4.071,.049,.951,.051,16752919);t(pt,At),t(At,Tt),t(At,gt)}}h(G,"railing");let Q=[];for(let V=0;V<3;V++){let D=V===0?-5.986:b[V],W=V===2?5.986:b[V+1],K=(D+W)/2,Z=W-D,it=S(v(y[0][V],K,3.206,-6.111,Z-.014,.223,.288,1337449,"frame"),y[0][V+1]),pt=v(it,K,3.403,-5.154,Z-.009,.154,2.024,10919568,"floor");Q.push(pt),v(pt,K,3.283,-4.22,Z-.016,.085,.102,2310474),V?V===1?G(pt,0,-4.19,4.214):G(pt,3.235,-4.19,2.124):(t(J,pt),G(pt,-5.285,-4.19,1.363),G(pt,-2.524,-4.19,.662))}for(let V=0;V<3;V++){let D=V===0?-4.134:d[V],W=V===2?4.023:d[V+1],K=(D+W)/2,Z=S(v(y[V][3],5.883,3.174,d[V]+1.8,.302,.248,3.342,1337449,"frame"),y[V+1][3]),it=v(Z,5.168,3.405,K,1.627,.15,W-D-.009,10919568,"floor");v(it,4.467,3.227,K,.135,.205,W-D-.046,1582890),G(it,4.405,K,W-D-.049,!0),V===2&&G(it,5.205,3.952,1.487)}for(let V=0;V<5;V++){let D=-.74+V*.81,W=v(Q[D<2?1:2],D,4.452,-5.736,.794,1.944,.678,2310474,"prop"),K=v(W,D,4.438,-5.379,.749,1.833,.038,1337449,"prop");v(K,D,4.918,-5.337,.433,.26,.055,1582890);for(let Z=0;Z<3;Z++)v(K,D-.128+Z*.128,4.908,-5.296,.068,.073,.028,Z===V%3?15556648:16752919),v(K,D,3.847+Z*.064,-5.339,.454,.033,.042,2310474);v(K,D-.274,4.365,-5.311,.044,.223,.101,16774357)}for(let V of g){let D=V===1?2:1,W=S(v(y[1][D],V*1.961,5.767,-1.1,.195,.231,3.878,16752919,"frame"),y[2][D]);v(W,V*1.96,5.637,-1.1,.278,.055,3.921,1582890)}let ot=S(v(y[2][1],0,5.465,.7,4.046,.271,.281,16752919,"frame"),y[2][2]);for(let V of g)v(ot,0,5.467+V*.15,.7,4.095,.051,.316,15556648);let ut=v(ot,.974,5.151,.7,.77,.297,.54,2310474,"prop"),lt=v(null,.974,4.105,.7,.541,.261,.245,15556648,"prop");for(let V of g)S(v(ut,.974+V*.221,4.618,.7,.033,.776,.032,1582890),lt),v(ut,.974+V*.232,5.157,.991,.097,.211,.049,16752919);for(let V=-1;V<=1;V++)x(lt,.974+V*.141,4.111,.836,.065,.231,.032,"paint",1582890,"trim",-.43);let Y=v(lt,.974,3.881,.7,.079,.211,.087,1582890),nt=v(Y,1.047,3.757,.7,.204,.076,.094,1582890);v(nt,1.131,3.844,.7,.052,.141,.083,1582890);for(let V=0;V<3;V++)for(let D=0;D<3;D++){let W=(b[D]+b[D+1])/2,K=d[V]+1.8,Z=5.635+(V===1&&D===1?.32:0),it=S(v(T[V][D],W,6.51,K,.109,.16,3.573,2310474,"roof"),T[V+1][D]),pt=v(null,W,Z,K,.351,.107,2.113,1582890);for(let gt of g)S(v(pt,W,(6.43+Z)/2,K+gt*.907,.033,6.43-Z,.035,1582890),it),x(pt,W+gt*.079,Z-.077,K,.102,.054,2.021,"paint",16776669)}{let D=[];for(let W of g)for(let K of g){let Z=4.965+W*.513,it=-2.662+K*1.418;D.push(v(E(Z,it),Z,1.508,it,.086,2.656,.082,1337449,"prop"))}for(let W=0;W<3;W++){let K=.394+W*.837,Z=v(D[0],4.965,K,-2.662,1.083,.089,2.788,10919568,"prop");for(let it of D.slice(1))t(Z,it);v(Z,4.397,K,-2.662,.063,.148,2.78,15556648);for(let it=0;it<4;it++){let pt=.36+.061*((W+2*it)%4),gt=-2.662+(it-1.5)*.666,Tt=x(Z,4.929,K+.045+pt*.5,gt,.854,pt,.611,it%2?"wood":"paint",[13739382,16752919,10897968,2310474][(it+W)%4],"prop");v(Tt,4.479,K+.052+pt*.63,gt,.052,.076,.179,1582890)}}}function ct(V,D,W,K,Z){let it=x(V,D,W+Z*.5,K,Z,Z,Z,"wood",12684116,"prop");for(let pt of g){let gt=Z*.5+.022;x(it,D,W+Z*(.5+pt*.417),K+gt,Z-.01,.099,.044,"wood",15977351),x(it,D+pt*(Z*.5-.066),W+Z*.5,K+gt,.117,Z-.243,.041,"wood",15977351),v(it,D+pt*.32*Z,W+Z+.015,K,.051,.028,Z-.021,1582890)}return x(it,D,W+Z*.5,K+Z*.5+.046,Z*1.035,.094,.055,"wood",15250546,"trim",.767),it}h(ct,"crate"),ct(E(-5.32,4.39),-5.32,.021,4.984,.807);for(let[V,D]of[[-3.26,3.357],[3.079,3.097],[3.278,-1.167],[-1.486,-5.362],[1.148,-5.319],[-5.278,-2.084]]){let W=ct(E(V,D),V,.18,D,1.029);D<1&&ct(W,V,.18+1.058,D,.826)}for(let V of g)for(let D=0;D<3;D++){let W=d[D]+1.8;x(E(0,W),V*1.62,.192,W,.073,.009,3.54,"paint",16752919)}}h(Mm,"foundry");function bm(i,t){function p(D,W,K,Z,it,pt,gt,Tt=16740633,Ft="trim",ht=0,At=0,Gt="metal",X){let mt=i(W,K,Z,it,pt,gt,Gt,Tt,Ft,ht,At,X);return D!=null&&t(D,mt),mt}h(p,"piece");let u=h((D,W,...K)=>{let Z=p(D,...K);return W!=null&&t(Z,W),Z},"span"),M=h((D,W,K,Z,it,pt,gt,Tt,Ft,ht,At="frame",Gt)=>u(D,W,(K+it)/2,(Z+pt)/2,gt,Math.hypot(it-K,pt-Z),Tt,Ft,ht,At,Math.atan2(pt-Z,it-K),0,"metal",Gt),"xy"),b=h((D,W,K,Z,it,pt,gt,Tt,Ft,ht,At="frame")=>u(D,W,gt,(Z+pt)/2,(K+it)/2,Tt,Math.hypot(it-K,pt-Z),Ft,ht,At,0,Math.atan2(it-K,pt-Z)),"zy"),d=[],g=[];for(let D of[-4,4]){let W=[],K=[];for(let gt of[-1,1]){let Tt=1.05+gt*3.15,Ft=p(null,D,.13,Tt,1.31,.26,1.74,10459789,"foundation",0,0,"concrete"),ht=p(Ft,D,.455,Tt,.94,.386,1.39,3160388,"frame");W.push(ht);for(let X of[-1,1]){let mt=p(ht,D+X*.51,.48,Tt,.098,.365,.38,5529706,"trim",0,.78);p(mt,D+X*.59,.48,Tt,.065,.218,.225,1647148)}let At=p(ht,D,.862,Tt,.815,.43,1.094,16740633,"frame");for(let X=-1;X<=1;X++)p(At,D+X*.24,.86,Tt+gt*.558,.134,.399,.04,1647148,"trim",-.42);let Gt=b(At,null,Tt,1.056,1.05+gt*.8,12.09,D,.594,.63,16740633);K.push(Gt);for(let X of[-1,1])b(Gt,null,Tt+X*.32,1.09,1.05+gt*.8+X*.32,12.02,D,.704,.069,X>0?16750128:11878420,"trim");if(D<0&&gt===1){let X=p(Gt,D,1.569,Tt+.32,.62,.82,.424,3160388,"prop"),mt=p(X,D,1.65,Tt+.55,.546,.56,.073,16760614);p(mt,D,1.65,Tt+.657,.354,.355,.168,15607574,"trim",0,0,"paint","switch");for(let Ct=0;Ct<2;Ct++)p(X,D-.145+Ct*.29,1.3,Tt+.539,.215,.067,.039,Ct?13107092:16772027)}}u(W[0],W[1],D,.556,1.05,.56,.29,5.02,11878420,"frame");let Z=u(K[0],K[1],D,12.15,1.05,.942,.399,2.86,11878420,"frame");d.push(Z),g.push(K);let it=u(K[0],K[1],D,4.225,1.05,.455,.25,4.97,16740633,"frame"),pt=u(K[0],K[1],D,8.44,1.05,.457,.252,3.22,16750128,"frame");for(let gt of[-1,1]){b(it,pt,1.05+gt*2.49,4.25,1.05,8.34,D,.307+gt*.006,.223,16740633),b(pt,Z,1.05+gt*1.603,8.51,1.05,11.99,D,.31+gt*.006,.207,16740633);let Tt=12.088,Ft=1.05+gt*1.5,ht=p(Z,D,Tt,Ft,.744,.737,.22,16750128,"trim",.785),At=p(ht,D,Tt,Ft+gt*.143,.528,.52,.126,3160388);p(At,D,Tt,Ft+gt*.245,.267,.256,.107,16772027,"trim",.785)}}let x=-2.35/11.034,v=h(D=>1.05+3.505+x*(D-1.056),"ladderZ"),S=[-.271,.271].map(D=>b(g[1][1],null,v(1.08),1.08,v(11.91),11.91,4+D,.07,.063,3160388,"trim"));for(let D=0;D<25;D++){let W=1.32+D*.432;u(...S,4,W,v(W)+.027,.514,.049,.053,D%5?5529706:16760614)}let w=[],y=[],_=-5.84,T=1.94,A=10;for(let D=0;D<A;D++){let W=_+D*T,K=W+T/2,Z=[],it=[];for(let Tt of[0,1]){let Ft=Tt?1:-1,ht=1.05+Ft*.782,At=D===0?d[0]:D===5?d[1]:null,Gt=p(At,K,12.55,ht,T-.004,.407,.346,16740633,"frame"),X=p(null,K,14.157,ht,T-.005,.299,.281,16750128,"frame");Z.push(Gt),it.push(X),D&&(t(Gt,w[D-1][Tt]),t(X,y[D-1][Tt]));let mt=D%2?14.05:12.704,Ct=D%2?12.704:14.05;M(Gt,X,W+.055,mt,W+T-.055,Ct,ht,.18,.193,Tt?16750128:11878420),u(Gt,X,W+.038,13.382,ht,.158,1.335,.226,16740633,"frame");let zt=p(Gt,W+.079,12.592,ht+Ft*.196,.282,.284,.067,11878420,"trim",.785);Tt&&p(zt,W+.079,12.592,ht+.249,.105,.106,.047,16772027,"trim",.785)}w.push(Z),y.push(it),u(...Z,K,12.531,1.05,.274,.306,1.262,5529706,"frame"),u(...it,K,14.163,1.05,.169,.187,1.336,16740633,"frame");let pt=p(it[1],K,14.328,1.05+1.008,T-.009,.101,.671,3160388),gt=p(pt,W+.065,14.79,1.05+1.289,.057,.84,.061,16760614);for(let Tt of[0,.4])p(gt,K,14.79+Tt,1.05+1.303,T-.011,.052,.071,16760614)}let E=_+A*T;for(let D=0;D<2;D++){let W=1.05+(D?1:-1)*.782;u(w.at(-1)[D],y.at(-1)[D],E-.065,13.38,W,.17,1.317,.23,16740633,"frame"),M(g[0][D],w[2][D],-4,10.26,-1.77,12.42,W,.308,.27,16740633),M(g[1][D],w[6][D],4,10.26,6.22,12.42,W,.309,.271,16740633)}let L=u(...w[0],-5.05,12.017,1.05,1.748,.747,1.841,16740633,"frame"),P=L;for(let D=0;D<4;D++)P=p(P,-5.05,11.51-D*.254,1.05,1.677,.238,1.657,D%2?5529706:3160388);for(let D=-2;D<3;D++)p(L,-5.05+D*.27,11.97,1.05+.95,.154,.51,.069,1647148,"trim",-.395);let B=p(null,3.8,17.085,1.05,.59,.488,1.935,16740633,"frame");for(let D of[0,1]){let W=1.05+(D?1:-1)*.782;M(y[4][D],B,2.46,14.236,3.77,17.102,W,.253,.242,16740633),M(y[5][D],B,5.06,14.236,3.83,17.102,W,.243,.247,16740633),M(B,y[0][D],3.66,17.21,-5.47,14.209,W,.067,.07,1647148),M(B,y[9][D],3.92,17.2,13.13,14.216,W,.069,.074,1647148),M(B,y[8][D],3.89,17.01,10.77,14.286,W,.061,.063,5529706)}let N=p(B,3.8,17.42,1.05,.304,.19,.295,3160388);p(N,3.8,17.62,1.05,.219,.226,.22,16724244,"trim",0,0,"paint");let U=p(w[6][1],7.01,12.2,1.05+1.42,1.864,.286,1.909,16740633,"frame"),F=p(U,7.01,11.093,1.05+.597,1.663,1.992,.181,11878420,"frame"),k=p(F,7.01,10.14,1.05+1.396,1.702,.26,1.577,3160388,"frame"),J=p(k,7.01,10.46,1.05+2.136,1.693,.416,.123,16750128);for(let D of[-1,1])p(U,7.01+D*.774,11.364,1.05+1.397,.089,1.35,1.397,3696769,"glass",0,0,"glass"),p(k,7.01+D*.791,10.441,1.05+1.384,.113,.39,1.358,16740633),b(U,J,1.05+2.142,10.624,1.05+2.323,12.069,7.01+D*.77,.112,.101,16750128,"trim"),p(U,7.01+D*.367,11.366,1.05+2.231,.682,1.416,.058,3696769,"glass",0,.125,"glass"),p(U,7.01+D*.61,12.101,1.05+2.421,.291,.125,.092,16772027);b(U,J,1.05+2.149,10.638,1.05+2.327,12.058,7.01,.078,.089,3160388,"trim"),p(U,7.01,12.316,1.05+1.938,2.006,.1,1.129,16750128);let G=12.35,Q=u(...w[9],G,12.218,1.05,1.715,.33,2.11,3160388,"frame"),ot=1.05+2.27,ut=[];for(let D of[-1,1]){let W=p(Q,G+D*.55,12.22,3.04,.23,.31,1.88,16740633,"frame");ut.push(W),b(Q,W,1.05+.69,12.118,1.05+1.75,12.082,G+D*.55,.114,.126,11878420,"trim")}let lt=u(...ut,G,11.969,ot,1.325,.215,.925,16760614,"frame"),Y=p(null,G,11.387,ot,.732,.421,.463,16760614,"frame");for(let D of[-1,1])M(lt,Y,G+D*.448,11.924,G+D*.214,11.544,ot,.077,.079,1647148,"frame","cable"),p(ut[D>0?1:0],G+D*.584,12.387,ot+.655,.283,.284,.124,5529706,"trim",.785),p(Y,G+D*.181,11.387,ot+.251,.13,.388,.051,1647148,"trim",-.41);let nt=p(Y,G+.074,11.055,ot,.14,.28,.148,3160388,"frame"),ct=p(nt,G+.012,10.91,ot,.322,.126,.136,5529706,"frame",.14);p(ct,G-.132,10.98,ot,.093,.184,.117,5529706,"trim",-.32);let V=p(ct,G,10.799,ot,.231,.197,.217,3160388,"frame",0,0,"metal","cable");p(V,G,9.88,ot,1.72,1.72,1.72,4147539,"frame",0,0,"metal","ball")}h(bm,"gantry");function Sm(i,t,e){let[n,s,r,o,a,c,l]=[[6329516,16774623,2837338,13395e3,3425361,10441280,11896406],[15509831,16775656,2442819,11809318,3555659,11951682,12089156],[10925713,16773594,4674636,3631478,7818042,9983294,12684900]][i],m=2700087,f=13354163,p=8434633,u=13998941,M=14394709,b=.54,d=3.66,g=[.59,.49,.37][i];function x(X,...mt){let Ct=t(...mt);return X!==null&&e(X,Ct),Ct}h(x,"put");function v(X,mt){return X!==mt&&e(X,mt),X}h(v,"pair");let S=h((X,mt,Ct)=>Math.max(mt,Math.min(Ct,X)),"clamp"),w=h((X,mt)=>Array.from({length:X},(Ct,zt)=>mt(zt)),"record"),y=h((X,mt)=>(X.find(Ct=>mt<=Ct.end+.001)??X.at(-1)).id,"near"),_=h((X,mt)=>S((X>>16)+mt,0,255)<<16|S((X>>8&255)+mt,0,255)<<8|S((X&255)+mt,0,255),"raised"),T=w(5,X=>w(4,mt=>x(null,2*X-4,.138,2*mt-3,1.995,.276,1.995,"concrete",f,"foundation"))),A=h((X,mt)=>T[S(Math.floor((X+5)/2),0,4)][S(Math.floor((mt+4)/2),0,3)],"footing"),E=w(11,X=>w(4,mt=>x(A(X-4.98,2*mt-3),S(X-5,-4.95,4.95),.368,mt*2-3,.095,.184,1.99,"wood",u,"floor"))),L=w(5,X=>w(16,mt=>{let Ct=x(E[2*X][mt>>2],X*2-4,.5,mt*.5-3.75,1.996,.08,.496,"wood",_(l,(mt*13+X*7)%17-8),"floor");return v(Ct,E[2*X+1][mt>>2]),v(Ct,E[2*X+2][mt>>2]),Ct})),P=h((X,mt)=>L[S(Math.floor((X+5)/2),0,4)][S(Math.floor((mt+4)*2),0,15)],"deck"),B=[];function N(X,mt){let Ct=!X&&mt===1,zt=X?5:4,q=X?[-3.87,-3.16,-1.66,0,1.66,3.16,3.87]:[-5,-4.25,-2.55,-.95,.95,2.55,4.25,5],ee=h(st=>X?P(mt*4.9,st):P(st,mt*3.9),"support"),Xt=h((st,wt,bt,I,C,et,yt,vt,Ot,Bt="trim")=>X?x(st,mt*(zt+I),bt,wt,yt,et,C,vt,Ot,Bt):x(st,wt,bt,mt*(zt+I),C,et,yt,vt,Ot,Bt),"at"),Zt=q.map(st=>Xt(ee(st),st,1.995,0,.094,2.91,.15,"wood",u,"frame")),H=[];for(let st=0;st<q.length-1;st++){let wt=q[st],bt=q[st+1],I=(wt+bt)/2,C=bt-wt,et=st===1||st===q.length-3||!Ct&&!X&&st===3,yt=Ct&&st===3,vt=Xt(Zt[st],I,3.555,0,C-.004,.21,.15,"wood",u,"frame");v(vt,Zt[st+1]),H.push({end:bt,id:vt});let Ot=yt||et?null:Xt(ee(I),I,1.995,0,.085,2.91,.15,"wood",u,"frame");Ot!==null&&v(vt,Ot);let Bt=h((Pt,Wt,Vt)=>{for(let Qt=0;Qt<Wt;Qt++){let ge=(Qt*3+st*5)%7-3,$t=Xt(Vt,I,Pt+(Qt+.5)*.195,.117,C-.003,.192,.082,"siding",_(n,ge),"skin");Ct&&Qt===9&&Math.abs(I)===1.75&&B.push($t)}let qt=Math.ceil(Wt/7);for(let Qt=0;Qt<qt;Qt++)Xt(Vt,I+(!X&&wt===-5?.066:!X&&bt===5?-.066:0),Pt+(Qt+.5)*Wt*.195/qt,-.1,C-.012-(!X&&(wt===-5||bt===5)?.132:0),Wt*.195/qt-.007,.05,"plaster",15655369,"skin")},"fill");if(!et&&!yt){Bt(b,16,Ot);continue}let It=Xt(Zt[st],I,2.965,0,C-.097,.17,.15,"wood",u,"frame");v(It,Zt[st+1]);let Lt=Xt(It,I,3.25,0,.096,.4,.142,"wood",u,"frame");if(v(Lt,vt),Bt(2.88,4,Lt),yt){let Pt=Xt(Zt[st],0,1.697,.028,1.184,2.306,.1,"paint",o,"skin"),Wt=Xt(Pt,0,2.387,.092,.916,.62,.026,"glass",p,"glass");for(let qt of[-.158,.158])Xt(Wt,qt,2.387,.12,.028,.61,.025,"paint",o);Xt(Wt,0,2.387,.149,.91,.03,.025,"paint",o);for(let qt of[-.254,.254])for(let Qt of[1.025,1.71]){let ge=Xt(Pt,qt,Qt,.094,.425,.56,.032,"paint",_(o,-30));Xt(ge,qt,Qt,.13,.373,.506,.039,"paint",_(o,6))}let Vt=Xt(Pt,.505,1.52,.115,.088,.264,.062,"metal",M);Xt(Vt,.505,1.54,.195,.092,.084,.096,"metal",M);for(let qt of[-1,1]){let Qt=Xt(Zt[st+(qt>0?1:0)],qt*.936,1.706,.154,.12,2.348,.15,"paint",s);Xt(Qt,qt*.634,1.706,.105,.08,2.348,.16,"paint",s),Xt(Qt,qt*.773,1.713,.052,.205,2.31,.045,"glass",p,"glass");for(let ge of[1.07,1.66,2.25])Xt(Qt,qt*.773,ge,.115,.205,.042,.07,"paint",s)}Xt(It,0,2.922,.177,2.076,.14,.174,"paint",s);continue}let Ht=Xt(Zt[st],I,1.256,0,C-.097,.128,.15,"wood",u,"frame");v(Ht,Zt[st+1]);let $=Xt(Ht,I,.866,0,.096,.652,.141,"wood",u,"frame");Bt(b,4,$);let Ut=Xt(Ht,I,2.1,.035,C-.118,1.554,.04,"glass",p,"glass");for(let Pt of[-1,1]){let Wt=Xt(Zt[st+(Pt>0?1:0)],I+Pt*(C/2-.01),2.1,.148,.13,1.584,.166,"paint",s);if(Xt(Wt,I+Pt*(C/2-.085),2.1,.082,.043,1.56,.056,"paint",s),Ct){let Vt=I+Pt*(C*.5+.292),qt=Xt(Wt,Vt,2.11,.198,.409,1.69,.07,"wood",r);for(let Qt of[-1,1])Xt(qt,Vt+Qt*.169,2.11,.248,.052,1.686,.04,"paint",_(r,10));for(let Qt=-4;Qt<=4;Qt++)Xt(qt,Vt,2.11+Qt*.18,.254,.283,.053,.038,"paint",_(r,12))}}if(Xt(It,I,2.928,.177,C+.24,.139,.166,"paint",s),Xt(It,I,3.019,.202,C+.32,.041,.2,"paint",s),Xt(Ht,I,1.282,.188,C+.22,.122,.217,"paint",s),Xt(Ut,I,2.101,.128,C-.115,.074,.095,"paint",s),Xt(Ut,I,2.1,.116,.049,1.53,.061,"paint",s),Xt(Ut,I,2.483,.11,C-.115,.034,.036,"paint",s),Ct){let Pt=Xt(Ht,I,1.119,.35,C+.07,.254,.342,"wood",_(r,10),"prop");Xt(Pt,I,1.22,.533,C+.13,.075,.05,"paint",s);for(let Wt=0;Wt<10;Wt++){let Vt=I+C*(Wt-4.5)/10,qt=Xt(Pt,Vt,1.29+Wt%3*.03,.352+Wt%2*.053,.181,.142,.195,"leaf",Wt%2?5403443:7049020,"prop");Xt(qt,Vt,1.355+Wt%3*.046,.426,.108,.108,.112,"leaf",[15812675,16766039,16776159,14834288][Wt%4],"prop")}}}if(!X)for(let st of[-1,1])Xt(Zt[st===1?Zt.length-1:0],st*5.005,2.1,.177,.314,3.11,.145,"paint",s);for(let st=0;st<q.length-1;st++){let wt=(q[st]+q[st+1])/2,bt=Xt(ee(wt),wt,.264,.045,q[st+1]-q[st]-.003,.51,.083,"brick",c,"skin");e(bt,X?A(mt*4.9,wt):A(wt,mt*3.9)),Xt(ee(wt),wt,.55,.208,q[st+1]-q[st]-.003,.083,.093,"paint",s)}return H}h(N,"wall");let U=N(!1,1),F=N(!1,-1),k=N(!0,-1),J=N(!0,1),G=Math.atan(g),Q=Math.hypot(1,g),ot=d+5*g;for(let X=0;X<9;X++){let mt=4-X,Ct=X===0||X===8,zt=X===0?U:F,q=[];for(let H of[-1,1]){let st=Ct?y(zt,3.4*H):y(H<0?k:J,mt),wt=x(st,H*4.04,ot-4.04*g+.12,mt,3.065*Q,.206,.144,"wood",u,"roof",-H*G),bt=x(wt,H*1.278,ot-1.278*g+.12,mt,2.444*Q-.012,.206,.144,"wood",u,"roof",-H*G),I=x(Ct?y(zt,1.75*H):st,H*2.5,3.748,mt,4.992,.174,.125,"wood",u,"roof");if(!Ct)for(let yt of[1.249,3.658])x(I,yt*H,3.633,mt,2.397,.046,.994,"plaster",s,"skin");let C=x(I,H*2.503,d+1.25*g+.094,mt,.101,2.5*g-.21,.118,"wood",u,"roof");v(C,bt);let et=[];for(let yt=0;yt<4;yt++){let vt=yt===0?.032:0,Ot=(yt+.5)*1.4+vt/2,Bt=x(yt<2?bt:wt,H*Ot,ot-Ot*g+.292,mt,(1.4-vt)*Q-.008,.092,.997,"roof",_(a,(yt*4+X*3)%9-4),"skin",-H*G);et.push(Bt),x(Bt,H*Ot,ot-Ot*g+.241,mt,(1.4-vt)*Q-.012,.024,.993,"wood",9463107,"skin",-H*G)}x(wt,H*5.596,ot-5.596*g+.119,mt,.144,.318,.985,"paint",s,"trim"),x(wt,H*5.717,ot-5.596*g+.191,mt,.095,.102,.997,"metal",r,"trim"),X%2===0&&x(wt,H*5.302,d-.238,mt,.573,.105,.132,"paint",s,"trim",H*.643),q.push({outer:wt,inner:bt,tie:I,sheets:et})}if(v(q[0].inner,q[1].inner),v(q[0].tie,q[1].tie),x(q[0].inner,0,ot+.338,mt,.236,.091,.982,"metal",a,"trim"),!Ct)continue;let ee=X===0?1:-1,Xt=d+g*2.666,Zt;for(let H of[-1,1]){let st=q[H<0?0:1],wt=Math.round(5*g/.173),bt=[];for(let I of[.084,.8,1.7,2.65,3.6,4.5]){let C=(5-I)*g-.176;C>.045&&bt.push({x:I,id:x(st.tie,H*I,d+.175+C/2,ee*4,.095,C,.122,"wood",u,"frame")})}for(let I=0;I<wt;I++){let C=5*(wt-I-.5)/wt,et=5*g/wt,yt=I===0?st.tie:bt.reduce((Ot,Bt)=>Math.abs(Bt.x-C/2)<Math.abs(Ot.x-C/2)?Bt:Ot).id,vt=x(yt,H*C/2,d+(I+.5)*et,ee*4.125,C-.006,et-.004,.099,"siding",_(n,-7),"skin");H<0&&I===Math.floor((Xt-d)/et)&&(Zt=vt)}x(st.tie,2.512*H,3.687,ee*4.234,5.017,.163,.11,"paint",s,"trim");for(let I of[1.432,4.191]){let C=st.sheets[I<2?1:2];x(C,H*I,ot-I*g+.131,ee*4.476,(I<2?2.7:2.783)*Q,.241,.124,"paint",s,"trim",-H*G),x(C,H*I,ot-I*g+.312,ee*4.54,(I<2?2.709:2.787)*Q,.078,.149,"paint",r,"trim",-H*G)}for(let I=0;I<4;I++){let C=1.45+I*1.026;x(C<2.5?st.inner:st.outer,H*C,ot-C*g-.056,ee*4.295,.128,.143,.246,"paint",s,"trim",-H*G)}}if(i===0){let H=x(Zt,0,Xt,ee*4.206,1.56,1.169,.06,"glass",p,"glass");for(let st of[-.78,0,.78])x(H,st,Xt,ee*4.261,.082,1.242,.065,"paint",s,"trim");for(let st of[-.584,0,.584])x(H,0,Xt+st,ee*4.271,1.653,.081,.062,"paint",s,"trim")}else{let H=x(Zt,0,Xt,ee*4.205,1.049,.735,.046,"metal",m,"trim");for(let st of[-1,1])x(H,st*.541,Xt,ee*4.254,.099,.72,.127,"paint",s,"trim"),x(H,0,Xt+st*.411,ee*4.254,1.18,.101,.123,"paint",s,"trim");for(let st=-3;st<=3;st++)x(H,0,Xt+st*.098,ee*4.277,.983,.05,.14,"paint",14999245,"trim",0,.26*ee)}}let ut=P(3.38,-1.44),lt=Math.ceil((ot+.08-b)/.413);for(let X=0;X<lt;X++)ut=x(ut,3.38,b+(X+.5)*.413,-1.44,.779,.41,.887,"brick",c,"frame");let Y=x(ut,3.38,b+lt*.413+.088,-1.44,.966,.176,1.078,"concrete",f,"trim");for(let X of[-1.674,-1.213])x(Y,3.38,b+lt*.413+.31,X,.296,.285,.297,"brick",12542526,"trim");let nt=[1.53,2.18,4.68][i],ct=5.847,V=w(Math.ceil(nt),X=>x(null,-nt+nt*(2*X+1)/Math.ceil(nt),.188,5.02,2*nt/Math.ceil(nt)-.006,.376,1.726,"brick",c,"foundation")),D=w(8,X=>x(V[Math.floor(X*V.length/8)],-nt+(X+.5)*nt*.25,.458,5.029,nt*.25-.007,.164,1.759,"wood",l,"floor"));for(let X=0;X<2;X++)x(null,0,.09*(2-X),6.052+X*.309,2.035+X*.23,.18*(2-X),.301,"concrete",f,"foundation");let W=[];for(let X of[-1,1]){let mt=D[X===1?7:0],Ct=X*(nt-.23),zt=x(mt,Ct,.835,5.666,.423,.59,.42,"brick",c,"frame"),q=x(zt,Ct,1.187,5.666,.496,.114,.485,"paint",s,"frame"),ee=x(q,Ct,2.092,5.666,.222,1.699,.222,"paint",s,"frame"),Xt=x(ee,Ct,3.005,5.666,.334,.136,.344,"paint",s,"frame");x(ee,Ct,1.294,5.666,.28,.098,.28,"paint",s,"trim"),x(ee,Ct,2.895,5.666,.265,.081,.265,"paint",s,"trim"),x(zt,Ct,.875,4.846,.086,.086,1.226,"paint",s,"trim"),x(q,Ct,1.323,4.846,.137,.074,1.226,"wood",l,"trim");for(let et=0;et<7;et++)x(mt,Ct,.913,4.264+et*.185,.057,.742,.056,"paint",s,"trim");if(nt>2){let et=x(D[Math.floor((X*1.116+nt)*4/nt)],X*1.116,.929,5.666,.143,.778,.144,"paint",s,"trim");W.push(et);let yt=nt-1.641;x(et,X*1.116,1.361,5.666,.211,.087,.211,"wood",l,"trim");let vt=x(et,X*(1.19+yt*.5),.697,5.666,yt,.079,.107,"paint",s,"trim");x(et,X*(1.19+yt*.5),1.226,5.666,yt,.079,.107,"wood",l,"trim");for(let Ot=0;Ot<Math.ceil(yt/.16);Ot++)x(vt,X*(1.19+(Ot+.5)*yt/Math.ceil(yt/.16)),.965,5.666,.058,.473,.058,"paint",s,"trim")}let Zt=x(Xt,X*nt*.5,3.166,5.666,nt-.002,.187,.231,"paint",s,"roof");if(x(Zt,X*nt*.5,3.211,5.823,nt-.004,.067,.074,"wood",l,"trim"),x(Zt,X*(nt-.481),2.893,5.664,.488,.097,.128,"paint",s,"trim",-X*.787),i===2){let et=Zt;for(let yt=3;yt>=0;yt--)et=x(et,X*(nt*.5+.061),3.666-.14*yt,4.349+yt*.504,nt+.11,.124,.52,"roof",a,"skin",0,.271),yt===3&&x(et,X*nt*.5,3.236,6.099,nt-.002,.175,.123,"paint",s,"trim");continue}let H=i===1?.92:1.038,st=H/nt,wt=Math.atan(st),bt=x(Zt,X*(nt+.042)*.5,3.271+(nt-.042)*.5*st,5.66,(nt-.042)*Math.hypot(1,st),.114,.144,"wood",u,"roof",-X*wt),I=nt+.178,C=bt;for(let et=1;et>=0;et--)C=x(C,X*(I+.046)*.5,3.413+H-(I+.046)*.5*st,4.591+et*.945,(I-.046)*Math.hypot(1,st)-.008,.139,.941,"roof",a,"skin",-X*wt);for(let et=0;et<6;et++){let yt=nt*(1-(et+.5)/6);x(bt,X*yt*.5,3.267+H*(et+.5)/6,5.836,yt-.002,H/6-.003,.083,"siding",n,"skin")}x(bt,X*(I+.062)*.5,3.278+H-(I+.062)*.5*st,6.026,(I-.062)*Math.hypot(1,st),.194,.153,"paint",s,"trim",-X*wt),x(bt,X*(I+.024)*.5,3.416+H-(I+.024)*.5*st,6.115,(I-.024)*Math.hypot(1,st),.061,.16,"paint",r,"trim",-X*wt),x(bt,X*(nt-.2)*.223,3.251+H*.229,5.929,Math.hypot((nt-.2)*.445,H*.46)-.105,.093,.095,"paint",s,"trim",-X*Math.atan2(H*.46,(nt-.2)*.445)),X===1&&(x(bt,0,3.427+H,5.069,.162,.103,1.914,"metal",r,"trim"),x(bt,0,3.32+H,6.128,.171,.218,.162,"paint",s,"trim")),X===1&&x(bt,0,3.255+H*.5,5.927,.113,H,.074,"paint",s,"trim")}if(i===2)for(let X of[-1,1])x(W[X>0?1:0],X*1.12,2.236,5.666,.196,1.66,.197,"paint",s,"trim");for(let X of[-1,1]){let mt=B[X<0?0:1],Ct=1.311*X,zt=x(mt,Ct,2.362,4.21,.143,.246,.106,"metal",m,"trim");x(zt,Ct,2.38,4.365,.153,.226,.176,"glass",16768398,"glass");for(let q of[-1,1])x(zt,Ct,2.38+q*.148,4.365,.216,.072,.208,"metal",m,"trim")}let K=h((X,mt,Ct,zt,q,ee,Xt,Zt,H)=>x(X,mt,Ct,zt,q,ee,Xt,Zt,H,"prop"),"prop"),Z=4548970,it=[];for(let X=0;X<8;X++){let mt=-4.13+1.18*X;if(X===1||X===5)continue;let Ct=x(P(mt,-.83),mt,2.024,-.83,.099,2.967,.099,"wood",u,"frame");for(let zt of[-1,1])for(let q of[0,1]){let ee=x(Ct,mt,1.31+1.54*q,-.83+zt*.078,1.176,1.535,.054,"plaster",zt>0?15655106:11323329,"skin");q&&zt>0&&mt>0&&it.push({x:mt,board:ee})}K(Ct,mt,.616,-.699,1.177,.153,.047,"paint",s)}for(let X=0;X<3;X++){let mt=-3.94+X*.769,Ct=K(P(mt,-.08),mt,.77,-.08,.762,.376,.91,"fabric",2644057);K(Ct,mt,1.028,.031,.757,.198,.692,"fabric",5081476),K(Ct,mt,1.25,-.423,.762,.581,.216,"fabric",5013627),X!==1&&x(Ct,mt,1.331,-.132,.434,.395,.168,"fabric",X?16044698:13592887,"prop",X?-.17:.21)}for(let X of[-4.416,-1.923])K(P(X,-.08),X,.978,-.08,.19,.795,.913,"fabric",3234908);let pt=K(P(-3.19,1.58),-3.19,.555,1.58,3.012,.025,1.986,"fabric",13075287),gt=[-1,1].map(X=>K(pt,-3.19+X*.65,.761,1.592,.102,.395,.636,"metal",m)),Tt=K(gt[0],-3.19,1.013,1.592,1.737,.106,.782,"wood",l);v(Tt,gt[1]);for(let X=0;X<3;X++)K(Tt,-3.52,1.095+X*.056,1.57,.343,.055,.294,"paint",[2445139,15975811,11295044][X]);for(let X=0;X<4;X++){let mt=1.38+X*.763,Ct=K(P(mt,-.317),mt,.985,-.317,.755,.885,.693,"paint",Z);K(Ct,mt,1.482,-.317,.762,.105,.784,"concrete",s);for(let q of[.824,1.22]){let ee=K(Ct,mt,q,.055,.713,.355,.037,"paint",7443347);K(ee,mt,q+.1,.099,.223,.03,.042,"metal",M)}let zt=K(it.reduce((q,ee)=>Math.abs(ee.x-mt)<Math.abs(q.x-mt)?ee:q).board,mt,2.65,-.467,.759,.909,.512,"wood",l);K(zt,mt,2.65,-.184,.718,.834,.048,"paint",s)}let Ft=K(P(4.37,-.245),4.37,1.576,-.245,.819,2.056,.816,"metal",11121843);for(let X of[1.186,2.223])K(Ft,4.37,X,.204,.813,X>2?.718:1.283,.074,"metal",14081755),K(Ft,4.067,X,.275,.042,.483,.059,"metal",m);let ht=K(null,2.71,1.297,1.879,1.873,.095,1.048,"wood",l);for(let X of[-1,1])for(let mt of[-1,1]){let Ct=2.71+.713*X,zt=1.879+.387*mt;v(ht,K(P(Ct,zt),Ct,.896,zt,.093,.715,.092,"wood",l));let q=K(null,Ct,.992,zt+.407*mt,.502,.106,.495,"wood",l);K(q,Ct,1.273,zt+.643*mt,.493,.484,.068,"paint",Z);for(let ee of[-1,1])v(q,K(P(Ct+.174*ee,zt+.407*mt),Ct+.174*ee,.738,zt+.407*mt,.064,.396,.411,"wood",l))}let At=K(P(-2.518,-2.536),-2.518,.735,-2.536,2.092,.386,2.254,"wood",l),Gt=K(At,-2.518,1.056,-2.536,2.028,.249,2.203,"fabric",s);K(Gt,-2.518,1.241,-2.19,2.06,.12,1.539,"fabric",6785684);for(let X of[-1,1]){K(Gt,-2.518+X*.492,1.27,-3.303,.879,.171,.47,"fabric",s);let mt=-2.518+X*1.444,Ct=K(P(mt,-3.31),mt,.891,-3.31,.603,.71,.635,"wood",l),zt=K(Ct,mt,1.449,-3.31,.073,.383,.074,"metal",M);K(zt,mt,1.683,-3.31,.411,.269,.381,"fabric",s)}for(let X=0;X<4;X++){let mt=1.264+.704*X,Ct=K(P(mt,-1.259),mt,1.658,-1.259,.7,2.221,.098,"wood",l);for(let zt=0;zt<5;zt++){let q=K(Ct,mt,.689+zt*.471,-1.493,.698,.065,.37,"wood",l);for(let ee=0;ee<3;ee++)K(q,mt-.211+ee*.211,.878+zt*.471,-1.463,.186,.304,.233,"fabric",[11355957,3037276,14990192,9215627][(X+ee+zt)%4])}}}h(Sm,"buildHouse");var Qu=new Set(["foundation","floor","frame","roof"]);function wm(){let i=[],t=[],e=[];for(let n=0;n<3;n++){let o=function(f,p,u,M,b,d,g,x,v,S=0,w=0){let y=i.length;if(!(M>0&&b>0&&d>0&&Number.isFinite(f+p+u+w+S)))throw Error("Bad element "+y);return i.push({id:y,x:f+s,y:p,z:u,w:M,h:b,d,mat:g,color:x,role:v,rz:S,rx:w,lot:n,core:Qu.has(v)}),y};h(o,"add");let s=(n-1)*15,r=i.length,a=h((f,p)=>{if(f!==p){if(!i[f]||!i[p])throw Error("Bad joint "+f+" "+p);t.push(f,p)}},"link");Sm(n,o,a);let c=-3.2,l=o(c,.51,9.85,.115,1.04,.115,"wood",14134904,"foundation"),m=o(c,1.13,9.88,.29,.26,.53,"metal",n===1?2701379:9844778,"prop");a(m,l),a(m,o(c,1.135,10.16,.25,.2,.033,"metal",4740961,"trim")),a(m,o(c+.16,1.3,9.94,.025,.29,.04,"metal",15156259,"trim")),a(m,o(c+.16,1.42,9.98,.03,.077,.13,"metal",16728353,"trim"));for(let f=0;f<(n===2?2:1);f++){let p=f?7.45:-7.45;for(let u=0;u<6;u++){let M=-6+u*2.24,b=o(p,.71,M,.135,1.42,.135,"paint",15721931,"foundation"),d=o(p,.85,M+1.12,.075,.12,2.21,"wood",14204052,"prop");a(d,b),a(b,o(p,.32,M+1.12,.075,.1,2.21,"wood",14204052,"prop"));for(let g=0;g<11;g++)a(d,o(p+.065,.64,M+.15+g*.194,.055,1.16,.153,"paint",16248792,"trim"))}}td(i,o,a),e.push([r,i.length])}return{nodes:i,edges:new Uint32Array(t),lots:e}}h(wm,"streetPlan");function td(i,t,e){function r(u,M,b,d,g,x,v,S,w){let y=t(M,b,6.67+d,g,x,v,"metal",S,"prop");return w&&(i[y].utility=w),e(u,y),y}h(r,"mount");let o=t(4.94,.06,6.67,.684,.12,.525,"concrete",11841442,"foundation"),a=r(o,4.94,.553,0,.51,.866,.352,4217195,"blackout");r(a,4.94,.995,0,.578,.062,.416,2703952);let c=r(a,4.94,.581,.194,.461,.713,.036,7770510,"blackout");r(c,4.94,.696,.226,.33,.164,.035,1583158);let l=r(c,4.94,.697,.249,.255,.074,.014,7798733,"blackout");i[l].lamp=!0;for(let u=0;u<3;u++)r(c,4.94,.344+u*.052,.223,.289,.024,.022,2177351);let m=t(-4.94,.061,6.67,.376,.122,.364,"concrete",12760740,"foundation"),f=r(m,-4.94,.473,0,.158,.702,.155,1672622,"water"),p=r(f,-4.94,.756,.064,.219,.217,.323,1468039,"water");r(p,-4.94,.756,.263,.187,.186,.075,9946319),r(p,-4.94,.909,0,.072,.094,.077,8493480),r(p,-4.94,.982,0,.371,.054,.099,15813412,"water")}h(td,"utilities");function Tm(i,t,e,n){let s=i==="villa",r=[-1,1],[o,a,c]=[[7514542,12995646,3428709],[15846776,3827296,7688261],[13591890,3361112,3751505],[8890757,9584687,5720392],[7508667,2440260,3688280],[14856350,4413777,5783104],[15918019,3243397,11621941],[6722185,8925742,3753309]][(t>>>8)%8],l=16774619,m=12420178,f=t%3?11163201:9660242,p=2701129,u=13288116,M=7380401,b=(s?4.13:4.98)+t%4*.148,d=3.74+(t>>>4)%3*.198,g=.38,x=2.84,v=b*.4,S=g+x+(s?x+.16:0),w=(s?.56:.29)+(t>>>3)%4*.027,y=h((ht,At)=>Array.from({length:ht},(Gt,X)=>At(X)),"step");function _(ht,...At){let Gt=e(...At);return ht!==null&&n(ht,Gt),Gt}h(_,"put");function T(ht,At){return n(ht,At),ht}h(T,"attach");let A=[],E=[];for(let ht=0;ht<5;ht++){let At=(ht-2)*v;E[ht]=[],A.push(r.map(Gt=>{let X=_(null,At,.124,Gt*d*.5,v-.006,.248,d-.005,"concrete",u,"foundation");return E[ht].push(X),_(X,At,.314,Gt*d*.5,v-.008,.132,d-.006,"wood",m,"floor")}))}let L=h((ht,At,Gt=A)=>Gt[Math.max(0,Math.min(4,Math.floor((ht+b)/v)))][At>0?1:0],"deck"),P=s?"plaster":(t>>>12)%5?"siding":"brick";function B(ht,At,Gt,X){let mt=g+(X?x+.16:0),Ct=!Gt&&At>0,zt=Gt?d-.146:b,q=Gt?3:5,ee=Gt?b:d,Xt=2*zt/q,Zt=h((wt,bt,I,C,et,yt,vt,Ot,Bt,It="trim")=>Gt?_(wt,At*(ee+C),mt+I,bt,vt,yt,et,Ot,Bt,It):_(wt,bt,mt+I,At*(ee+C),et,yt,vt,Ot,Bt,It),"at"),H=y(q+1,wt=>{let bt=wt*Xt-zt,I=Gt?L(At*b,bt,ht):L(bt,At*d,ht);return Zt(I,bt,(x-.18)*.5,0,.124,x-.18,.147,"wood",m,"frame")}),st=y(q,wt=>{let bt=(wt+.5)*Xt-zt,I=Xt-.007,C=T(Zt(H[wt],bt,x-.09,0,I-.007,.18,.157,"wood",m,"frame"),H[wt+1]),et=Ct&&wt===2&&!X,yt=Gt?wt===1:wt===1||wt===3||(!Ct||X)&&wt===2,vt=X?"siding":P,Ot=vt==="brick"?f:X?l:o,Bt=h((Lt,Ht)=>{let $=Zt(H[wt],bt,(Lt+Ht)*.5,.127,I,Ht-Lt-.004,.105,vt,Ot,"skin");return vt==="brick"&&(n($,H[wt+1]),Lt||n($,Gt?L(At*b,bt,E):L(bt,At*d,E))),$},"panel");if(!yt&&!et){if(Bt(0,x),Ct&&!X&&vt!=="brick"){let Lt=Zt(H[wt],bt,.279,.21,I,.55,.061,"brick",f,"skin");n(Lt,H[wt+1]),n(Lt,L(bt,At*d,E))}return C}let It=Zt(C,bt,2.53,.123,I,.61,.114,vt,Ot,"skin");if(Zt(It,bt,2.244,.218,Xt-.015,.136,.095,"paint",l),et){let Lt=Zt(H[wt],bt,1.109,.077,I-.085,2.21,.139,"paint",a,"skin");Zt(Lt,bt,1.616,.16,I*.64,.764,.036,"glass",M,"glass"),Zt(Lt,bt,.608,.169,I*.71,.714,.056,"paint",a),Zt(Lt,bt+I*.393,.969,.206,.105,.137,.135,"metal",15384172)}else{let Lt=Bt(0,.835),Ht=Zt(H[wt],bt,1.527,.049,I-.106,1.381,.037,"glass",M,"glass"),$=Zt(Lt,bt,.828,.22,I-.016,.105,.18,"paint",l);if(Ct&&!X&&!s){let Ut=Zt($,bt,.73,.397,I*.815,.268,.261,"wood",a,"prop");for(let Pt=0;Pt<5;Pt++){let Wt=bt+(Pt-2)*I*.151,Vt=Zt(Ut,Wt,.93,.395,I*.146,.181,.211,"leaf",Pt%2?5601593:6457668,"prop");Zt(Vt,Wt,.998+.021*(Pt%3),.456,.124,.128,.141,"leaf",Pt%2?16499524:15558474,"prop")}}if(Zt(Ht,bt,1.53,.105,.065,1.38,.074,"paint",l),Ct){Zt(Ht,bt,1.617,.144,I-.105,.052,.062,"paint",l);for(let Ut of r)Zt(Ht,bt+Ut*(I*.5-.119),1.526,.154,.201,1.373,.125,"paint",X?a:l)}}return C});if(Ct)for(let wt of r)Zt(H[wt>0?q:0],wt*b,x*.5,.213,.174,x-.014,.131,"paint",l);return st}h(B,"wall");function N(ht,At){return{ends:r.map(Gt=>B(ht,Gt,!1,At)),flanks:r.map(Gt=>B(ht,Gt,!0,At))}}h(N,"storey");let U=N(A,!1),F=U,k=y(5,ht=>{let At=s&&ht===0?-b+.154:(ht-2)*v,Gt=_(L(At,-.02),At,g+x*.5,-.021,.116,x,.133,"wood",m,"frame");return ht!==1&&ht!==3&&(!s||ht!==0)&&_(Gt,At,g+1.392,-.126,v-.008,2.777,.075,"plaster",14930347,"skin"),Gt}),J;s&&(J=y(5,ht=>r.map((At,Gt)=>{if(ht===0&&At<0){let mt=_(U.ends[Gt][ht],-b+.118,g+x+.08,-d*.5,.224,.16,d-.005,"wood",m,"floor");T(mt,k[0]);let Ct=(d-.634)/12,zt=A[0][0];for(let q=0;q<12;q++)zt=_(zt,-2*v+.107,g+(q+.5)*.25,-(11.5-q)*Ct,v-.301,.25,Ct-.004,"wood",m,"floor");return mt}let X=_(U.ends[Gt][ht],(ht-2)*v,g+x+.08,At*d*.5,v-.005,.16,d-.005,"wood",m,"floor");return T(X,k[ht])})),F=N(J,!0));let G=Math.atan(w),Q=Math.hypot(1,w),ot=S+b*w,ut=5,lt=b+.42;for(let ht=0;ht<ut;ht++){let At=d*(ht/2-1),Gt=ht===0||ht===ut-1,X=ht===0?0:1,mt=X?1:-1,Ct=r.map((zt,q)=>{let ee=Gt?F.ends[X][q*4]:F.flanks[q][ht-1],Xt=lt-.068,Zt=(lt+.068)*.5,H=_(ee,zt*b*.5,S+.082,At,b-.008,.164,.133,"wood",m,"roof"),st=_(H,zt*Zt,ot+.107-Zt*w,At,Xt*Q,.196,.14,"wood",m,"roof",-zt*G),wt=d*.5-.008,bt;for(let I=0;I<2;I++){let C=.051+(I+.5)*(lt-.051)/2;bt=_(st,zt*C,ot+.287-C*w,At,(lt-.051)*Q/2-.006,.143,wt,"roof",c,"skin",-zt*G)}if(_(st,zt*lt,ot+.162-lt*w,At,.138,.298,wt-.003,"paint",l,"trim"),Gt){for(let I=0;I<6;I++){let C=b*(I+.5)/6,et=(b-C)*w;_(H,zt*C,S+.065+et*.5,At+.126*mt,b/6-.007,et,.103,"siding",s?o:l,"skin")}_(bt,zt*Zt,ot+.121-Zt*w,At+.25*d*mt,Xt*Q-.012,.232,.145,"paint",l,"trim",-zt*G)}return st});_(Ct[0],0,ot+.309,At,.24,.143,d*.5-.015,"metal",c,"trim"),T(Ct[0],Ct[1])}let Y=s?2.32:3.68+t%3*.38;for(let ht of r){let At=_(null,ht*Y*.5,.135,d+1.252,Y-.012,.27,1.962,"brick",f,"foundation"),Gt=_(At,ht*Y*.5,.325,d+1.232,Y-.008,.11,1.988,"wood",m,"floor"),X=ht*(Y-.239),mt=d+1.962,Ct=_(Gt,X,.734,mt,.451,.708,.466,"brick",f,"frame"),zt=_(Ct,X,1.897,mt,.218,1.618,.219,"paint",l,"frame"),q=_(zt,ht*Y*.5,2.801,mt,Y-.005,.19,.241,"paint",l,"roof"),ee=_(q,ht*Y*.5,3.051,d+1.303,Y-.002,.184,2.194,"roof",c,"skin",0,s?0:.185);if(_(ee,ht*Y*.5,s?3.012:2.805,d+2.39,Y-.007,.158,.137,"paint",l,"trim"),s){let Xt=_(ee,ht*(Y-.171),3.622,d+2.225,.103,.96,.098,"paint",l,"trim"),Zt=_(Xt,ht*Y*.5,4.109,d+2.225,Y-.006,.092,.135,"paint",a,"trim");for(let H=0;H<6;H++)_(Zt,ht*(H+.41)*.339,3.61,d+2.225,.063,.935,.071,"paint",l,"trim")}else{let Xt=_(Ct,ht*(Y*.5+.32),1.033,mt,Y-1.042,.092,.109,"wood",m,"trim");for(let Zt=0;Zt<7;Zt++)_(Xt,ht*(.751+(Y-1.313)*Zt/6),.693,mt,.07,.615,.074,"paint",l,"trim")}}_(null,0,.096,d+2.461,2.24,.192,.437,"concrete",u,"foundation");let nt=h((ht,...At)=>_(ht,...At,"prop"),"prop"),ct=nt(L(-2,1.269),-2,.586,1.269,2.381,.412,.93,"fabric",3234136);nt(ct,-2,1.05,.93,2.372,.522,.261,"fabric",5537400);for(let ht of r)nt(ct,-2+ht*.585,.9,1.405,1.157,.214,.615,"fabric",7509902),nt(ct,-2+ht*1.267,.728,1.27,.151,.696,.917,"fabric",3432282);let V=nt(L(-2,2.357),-2,.396,2.666,3.112,.032,1.706,"fabric",a),D=nt(V,-2,.623,2.467,1.428,.422,.728,"wood",m);nt(D,-2,.873,2.467,1.61,.079,.842,"wood",14919266);for(let ht=0;ht<3;ht++){let At=1.163+ht*.824,Gt=nt(L(At,.5),At,.821,.5,.815,.882,.814,"paint",3495787);nt(Gt,At,1.311,.5,.819,.098,.891,"concrete",l),nt(Gt,At,.858,.94,.742,.725,.053,"paint",o)}let W=nt(L(3.6,.523),3.6,1.392,.523,.714,2.024,.852,"metal",11977669);nt(W,3.345,1.345,.99,.054,.707,.093,"metal",p);let K=s?g+x+.16:g,Z=s?.781:-1.943,it=nt(L(Z,-1.972,J||A),Z,K+.224,-1.972,2.088,.448,2.392,"wood",m),pt=nt(it,Z,K+.56,-1.972,2.026,.224,2.308,"fabric",o);for(let ht of r)nt(pt,Z+ht*.487,K+.766,-2.719,.858,.188,.54,"fabric",l);let gt=L(.57*b,-.54*d),Tt=Math.ceil((S+w*b*.43+.7-g)/.81);for(let ht=0;ht<Tt;ht++)gt=_(gt,.57*b,g+.405+ht*.81,-.54*d,.729,.806,.777,"brick",f,"frame");let Ft=_(gt,.57*b,g+.81*Tt+.072,-.54*d,.891,.144,.928,"concrete",u,"trim");_(Ft,.57*b,g+.81*Tt+.268,-.54*d,.38,.248,.39,"brick",11163446,"trim")}h(Tm,"buildCottage");var Am=[[11490876,16772036,12990257,2701125,6458543],[13408078,16773846,957577,2243651,5608856],[7950930,16769714,15765804,3025717,5400708],[13658696,15134448,2644649,2241608,5015213],[11839373,16772817,15947844,2307381,4560534],[9004113,16047550,6860356,4603973,8163751]],Em=["CAFE","DELI","OPEN","FOOD","BANK","BAR","MART","BIKE","POST","PIZZA"],R_={A:"04 10 24,02 22",B:"04 00 20 22 02,22 24 04",C:"20 00 04 24",D:"04 00 10 21 23 14 04",E:"20 00 04 24,02 22",F:"20 00 04,02 22",I:"00 20,10 14,04 24",K:"00 04,20 02 24",L:"00 04 24",M:"04 00 12 20 24",N:"04 00 24 20",O:"00 20 24 04 00",P:"04 00 20 22 02",R:"04 00 20 22 02,12 24",S:"20 00 02 22 24 04",T:"00 20,10 14",Z:"00 20 04 24"};function Cm(i,t,e,n){let s=i==="tower",r=i==="shop",o=i==="warehouse",a=i==="apartment",c=(Math.imul(t,2654435761)^8752455)>>>0,l=h(ct=>Math.floor((c=Math.imul(c,1664525)+1013904223>>>0)/4294967296*ct),"rand"),[m,f,p,u,M]=Am[l(Am.length)],b=s?5+l(6):a?2+l(3):1,d=s?3.22:a?3.04:o?5.46:4.18,g=s?[2307920,3823460,4679546,15264997][l(4)]:f,x=o?10242866:m,v=s?[2320020,3644312,4553624,5468822,4813954][l(5)]:M,S=5.1,w=4.8,y=S*2/3,_=.32,T=.21,A=T+b*d,E=4409169,L=13881022,P=h((ct,...V)=>{let D=e(...V);return ct!=null&&n(ct,D),D},"attach");function B(ct,V,D,W,K,Z,it){let pt=P(ct,D,W,K,Z,it,.16,"paint",p,"trim");for(let Ft of[-1,1])P(pt,D,W+Ft*(it*.5-.047),K+.109,Z-.036,.069,.066,"paint",f,"trim");let gt=Math.min(it/6.25,Z/(V.length*3.45)),Tt=0;for(let Ft=0;Ft<V.length;Ft++){let ht=D+(Ft-(V.length-1)/2)*3.46*gt;for(let At of R_[V[Ft]].split(",")){let Gt=At.split(" ");for(let X=1;X<Gt.length;X++){let[mt,Ct]=Gt[X-1].split("").map(Number),[zt,q]=Gt[X].split("").map(Number),ee=Math.atan2(Ct-q,zt-mt);P(pt,ht+(mt+zt-2)*gt*.5,W+(4-Ct-q)*gt*.5,K+.109+Tt++%7*.004,gt*(Math.hypot(zt-mt,q-Ct)+.22),gt*(.41+.018*(Tt%5)),.067,"paint",16775126,"trim",ee)}}}}h(B,"sign");let N=h((ct,V)=>(V<0?0:3)+Math.max(0,Math.min(2,Math.floor((ct+S)/y))),"index"),U=[],F=[],k=[],J,G=[],Q=h((ct,V)=>U[N(ct,V)],"floorAt"),ot=h(ct=>-S+ct*y,"px"),ut=h(ct=>(ct-1)*w,"pz"),lt=2.54;function Y(ct){let V=ct===0,D=T+ct*d,W=ct===b,K=V?"foundation":W?"roof":"floor",Z=V?12958638:W?E:a?11301953:13750982;U=[],F=[];for(let it=0;it<2;it++)for(let pt=0;pt<3;pt++){let gt=(pt-1)*y,Tt=(it*2-1)*w*.5,Ft=y+(pt!==1?.18:0),ht=gt+(pt-1)*.09,At=!V&&pt===2&&!W,Gt=w+.18-(At?lt:0),X=Tt+(it*2-1)*(.09+(At?lt*.5:0)),mt=e(ht,D-T/2,X,Ft-.006,T,Gt-.006,V?"concrete":W?"roof":a?"wood":"concrete",Z,K);if(U.push(mt),V||(n(mt,G[it*3+pt]),At||n(mt,k[4+pt+(pt===2?1:0)])),At){let Ct=P(mt,1.83,D-T/2,(it-.5)*lt,.25,T,lt-.009,"wood",Z,K);n(Ct,k[6]);let zt=P(mt,5.106,D-T/2,(it-.5)*lt,.335,T,lt-.009,"wood",Z,K);n(zt,k[7]),it===1&&(F=[Ct,zt])}}}h(Y,"floor"),Y(0);let nt=U;for(let ct=0;ct<b;ct++){let V=T+ct*d,D=d-T,W=ct===0,K=.28;k=[],G=[];for(let Z=0;Z<3;Z++)for(let it=0;it<4;it++){let pt=ot(it),gt=ut(Z),Tt=Z!==1,Ft=s||o?"metal":Tt?"brick":"wood",ht=s?g:o?u:Tt?x:10315839,At=Tt?D-K:D,Gt=P(Z===1&&it>=2&&ct?F[it-2]:Q(pt,gt),pt,V+At*.5,gt,_,At,_,Ft,ht,"frame");k.push(Gt)}for(let Z=0;Z<4;Z++){let it=Z>1,pt=Z===1,gt=Z%2?1:-1,Tt=it?w:y,Ft=it?S:w;for(let ht=0;ht<(it?2:3);ht++){let At=it?(ht-.5)*w:(ht-1)*y,Gt=Tt-_-.008,X=it?ht*4+(Z===2?0:3):ht+Z*8,mt=k[X],Ct=k[X+(it?4:1)],zt=h((C,et,yt,vt,Ot,Bt,It,Lt,Ht,$="trim")=>{let Ut=gt*(Ft+vt);return it?P(C,Ut,V+yt,et,It,Bt,Ot,Lt,Ht,$):P(C,et,V+yt,Ut,Ot,Bt,It,Lt,Ht,$)},"panel"),q=W&&pt&&ht===1,ee=W&&!it&&Z===0&&ht===1,Xt;if(it)Xt=zt(mt,At,D-K*.5,0,Gt-.016,K,.286,s||o?"metal":"concrete",s?g:o?u:f,"frame"),n(Xt,Ct);else{let C=ht===0?-.157:0,et=ht===2?.157:0;Xt=zt(mt,At+(C+et)*.5,D-K*.5,0,Tt+et-C-.006,K,.331,s||o?"metal":"concrete",s?g:o?u:f,"frame"),n(Xt,Ct),G.push(Xt),pt&&ht===1&&(J=Xt)}let Zt=D-K;if(q||ee){let C=o?3.5:2.34,et=zt(Xt,At,(C+Zt)*.5,0,Gt,Zt-C,.14,o?"metal":"glass",o?p:v,"skin");if(zt(et,At,C+.058,.093,Gt-.014,.093,.076,"metal",u),!o)for(let yt of[-1,1]){let vt=zt(et,yt*1.158,C*.5,.021,.112,C,.192,"metal",u);zt(vt,yt*1.374,C*.5,-.015,.316,C-.012,.07,"glass",M,"glass")}if(pt&&!r&&!o){let yt=zt(et,At,2.585,.751,3.74,.146,1.378,"metal",p);zt(yt,At,2.548,1.453,3.757,.172,.068,"paint",f)}continue}let wt=o&&(!pt||ht===2)?2.66:o?1.84:r&&!pt&&(it||ht===0)?1.42:r?.41:s?.31:.84,bt=zt(mt,At,wt*.5,0,Gt,wt,.226,s?"metal":"brick",s?g:x,"skin");s||(n(bt,Ct),n(bt,it?Q(gt*Ft,At):Q(At,gt*Ft)));let I=zt(bt,At,(wt+Zt)*.5,-.023,Gt,Zt-wt,.06,"glass",v,"glass");if((!s||pt)&&zt(I,At,(wt+Zt)*.5,.031,.072,Zt-wt-.018,.068,"metal",u),s||zt(bt,At,wt-.048,.151,Gt-.004,.105,.133,"concrete",f),(a&&!it||r||o)&&zt(I,At,Zt-(Zt-wt)*.34,.101,Gt-.016,.086,.09,"metal",u),o||r)for(let C of[-1,1])zt(I,At+C*Gt*.275,(wt+Zt)*.5,.036,.066,Zt-wt-.012,.065,"metal",u);if(a&&pt&&ct>0&&ht!==1){let C=zt(bt,At,.039,.786,Gt+.04,.15,1.346,"concrete",f),et=zt(C,At,.593,1.409,Gt,.949,.067,"metal",u);zt(et,At,1.1,1.409,Gt+.04,.086,.086,"paint",p);for(let yt of[-1,1])zt(C,At+yt*(Gt-.106)*.5,.574,.731,.079,.91,1.24,"glass",M)}s&&pt&&zt(mt,At-Tt*.5,(D-K)*.5,.319,.126,D-K-.018,.317,"metal",ht===1?p:f)}}if(ct+1<b){let Z=(ct%2===0?1:-1)*Math.atan2(d,lt*2),it=ct%2===0?2.694:4.198,pt=P(Q(it,Math.sign(Z)*3),it,V+d*.5-.068,0,1.372,.127,Math.hypot(d,lt*2)+.14,"wood",12093265,"floor",0,Z);for(let gt of[-1,1])P(pt,it+gt*.699,V+d*.5+.031,0,.072,.24,Math.hypot(d,lt*2)-.16,"metal",u,"trim",0,Z)}if(!o&&!r){let Z=P(Q(-3.5,-2.1),-3.47,V+1.315,-1.87,2.924,2.63,.093,"plaster",ct%2?f:L,"skin"),it=P(Q(-3.7,-2.5),-3.52,V+.445,-2.312,2.59,.89,.755,"wood",9592895,"prop");if(P(it,-3.52,V+.941,-2.312,2.745,.102,.798,"paint",f,"trim"),a){let pt=P(Q(-3,2.4),-3.26,V+.222,2.87,2.68,.445,.923,"fabric",p,"prop");P(pt,-3.26,V+.71,3.173,2.653,.532,.27,"fabric",p,"prop");for(let gt of[-1,1])P(pt,-3.26+gt*1.19,V+.601,2.721,.31,.312,.611,"fabric",p,"prop");P(Z,-3.47,V+1.49,-1.8,1.54,.868,.057,"paint",u,"trim"),P(Q(-3,1.5),-3.26,V+.2,1.62,1.418,.398,.622,"wood",10844489,"prop")}}o||Y(ct+1)}if(o){let ct=.308+l(4)*.055,V=Math.atan(ct),D=Math.hypot(1,ct),W=A-T,K=[];for(let it=0;it<3;it++){let pt=ut(it),gt=it===1?k[4]:G[it===0?0:3],Tt=P(gt,0,W+.107,pt,10.458,.214,.252,"metal",u,"roof");n(Tt,it===1?k[7]:G[it===0?2:5]);let Ft=P(Tt,0,W+.214+2.55*ct,pt,.155,5.1*ct,.21,"metal",p,"roof");K[it]=[];for(let ht=0;ht<2;ht++){let At=ht===0?-1:1,Gt=P(Tt,At*2.57,W+.279+2.53*ct,pt,5.124*D,.172,.18+ht*.008,"metal",u,"roof",-At*V);n(Gt,Ft),K[it][ht]=Gt;for(let X=0;X<4;X++){let mt=.68+X*1.25,Ct=(5.1-mt-.606)*ct-.117;Ct>.06&&P(Tt,mt*At,W+.221+Ct/2,pt,1.22,Ct,.096,"glass",v,"glass")}}}let Z=[];for(let it=0;it<2;it++){Z[it]=[];for(let pt=0;pt<2;pt++){let gt=P(K[pt][it],(it===0?-1:1)*2.7,W+.361+2.4*ct,(pt-.5)*w,.127,.147,w-.041,"metal",u,"roof");n(gt,K[pt+1][it]),Z[it].push(gt)}}for(let it=0;it<2;it++)for(let pt=0;pt<6;pt++){let gt=(pt-2.5)*1.74,Tt=it===0?-1:1,Ft=P(Z[it][pt<3?0:1],Tt*2.761,W+.449+2.339*ct,gt,5.512*D,.141,1.733-it*.008,"roof",E,"skin",-Tt*V);for(let ht of[-1,1])P(Ft,Tt*2.792,W+.541+2.308*ct,gt+.717*ht,5.519*D,.081,.065,"metal",u,"trim",-Tt*V)}for(let it=0;it<2;it++){let pt=3.36+it*1.09,gt=3.52-it*1.14,Tt=P(K[0][1],pt,W+.451+(5.1-pt)*ct+gt*.5,-4.71,.706,gt,.718,"brick",x,"trim");P(Tt,pt,W+.531+(5.1-pt)*ct+gt,-4.71,.82,.16,.834,"metal",u,"trim")}B(J,"POST",0,W-.23,5.044,4.38,.982);for(let it=0;it<3;it++)for(let pt=0;pt<4;pt++){let gt=(it===2?1:-1)*(2.32+pt*.648),Tt=-3.78+1.71*it,Ft=Q(gt,Tt),ht=1+l(4);for(let At=0;At<ht;At++){let Gt=P(Ft,gt,T+.32+At*.644,Tt,.642,.64,1.101,"wood",14788964,"prop");P(Gt,gt,T+.32+At*.644,Tt+.574,.111,.618,.057,"metal",u,"trim"),Ft=Gt}}}else{for(let V=0;V<2;V++){let D=V*2-1;for(let W=0;W<3;W++){let K=(W-1)*y,Z=P(U[V*3+W],K,A+.16,D*4.81,y-.007,.32,.316,s?"metal":"brick",s?g:x,"skin");P(Z,K,A+.386,D*4.81,y-.012,.132,.47,"concrete",f,"trim")}for(let W=0;W<2;W++)P(U[V*2+W*3],D*5.03,A+.168,(W-.5)*w,.273,.336,w-.354,"concrete",f,"trim")}let ct=P(U[0],-3.374,A+.458,-2.12,2.023,.916,1.745,"metal",9017246,"trim");P(ct,-3.374,A+.978,-2.12,2.111,.124,1.879,"metal",u,"trim");for(let V=0;V<5;V++)P(ct,-3.374,A+.161+V*.149,-1.226,1.628,.057,.062,"metal",u,"trim");if(s){let V=1.77+l(5)*.384,D=P(U[1],0,A+V*.5,-.664,3.27,V,4.18,"concrete",g,"skin");n(D,U[4]);let W=P(D,0,A+V+.14,-.664,3.548,.28,4.446,"metal",p,"trim");for(let K of[-1,1]){P(D,K*1.707,A+V*.5,-.664,.143,V-.023,4.079,"metal",u,"trim");let Z=P(W,K*.928,A+V+1.89,-.696,.157,3.237,.167,"metal",u,"trim");K===1&&P(Z,K*.928,A+V+4.76,-.696,.074,2.566,.073,"metal",f,"trim"),P(Z,K*.928,A+V+3.618,-.696,.212,.221,.215,"paint",16733220,"trim")}for(let K=0;K<7;K++)P(D,0,A+.313+K*(V-.56)/6,1.499,2.746,.074,.164,"metal",f,"trim")}if(r){let V=Em[l(Em.length)];B(U[4],V,0,A+.301,5.052,5.79,1.338);for(let K of[-1,1]){let Z=P(G[K===-1?3:5],K*y,3.792,5.041,3.844,.329,.198,"metal",u,"trim");for(let it=-4;it<=4;it++){let pt=K*y+.417*it,gt=it%2?p:f,Tt=P(Z,pt,3.414,5.705,.414,.078,1.329,"fabric",gt,"trim",0,.409);P(Tt,pt,3.037,6.319,.411,.222,.058,"fabric",gt,"trim")}}let D=P(nt[1],-.675,T+.521,-2.257,5.782,1.042,1.034,"wood",12352325,"prop"),W=P(D,-.675,T+1.112,-2.257,5.994,.14,1.16,"concrete",f,"prop");for(let K=0;K<4;K++)P(W,-2.722+K*.445,T+1.324,-2.047,.312,.284,.364,"paint",K%2?f:p,"prop");P(W,1.486,T+1.365,-2.045,.765,.366,.474,"metal",u,"prop");for(let K of[-1,1]){let Z=K*4.394,it=P(nt[N(Z,2)],Z,T+.905,1.535,.802,1.81,3.753,"wood",12154690,"prop");for(let pt=0;pt<3;pt++){let gt=P(it,Z-K*.555,T+.32+pt*.559,1.535,.343,.064,3.678,"wood",9921598,"prop");for(let Tt=0;Tt<7;Tt++){let Ft=.21+l(4)*.042;P(gt,Z-K*.556,T+.352+pt*.559+Ft*.5,.04+Tt*.488,.292,Ft,.352,"paint",[p,f,14924088,5612191,13190202][l(5)],"prop")}}}}}}h(Cm,"buildUrban");function*Rm(){let i=wm(),{nodes:t,lots:e}=i,n=Array.from(i.edges);for(let s=3;s<Qe.length;s++){let p=function(b,d,g,x,v,S,w,y,_,T=0,A=0,E){let L=t.length;if(!(x>0&&v>0&&S>0&&Number.isFinite(b+d+g+A+T)))throw Error("Bad member "+L+" at "+r.address);return t.push({id:L,x:b*f+a,y:d,z:c+g*f,w:x,h:v,d:S,mat:w,color:y,role:_,rz:T*f,rx:A*f,lot:s,shape:E,core:Qu.has(_)}),L};h(p,"add"),s%4===0&&(yield);let r=Qe[s],o=t.length,{x:a,z:c,kind:l,seed:m,facing:f}=r,u=h((b,d)=>{if(b<o||d<o||!t[b]||!t[d])throw Error("Bad joint in "+r.address);b!==d&&n.push(b,d)},"link"),M=l==="ranch"||l==="villa"?Tm:Cm;if(l==="foundry"?Mm(p,u):l==="pier"?_m(p,u,(b,d,g,x,v,S)=>{t[b].span={seat:d,posts:g,nose:x,level:v};for(let w of[d,...S])t[w].reinforced=!0;for(let w of g)t[w].tier=v}):l==="gantry"?bm(p,u):r.lab?ym(p,u):M(l,m,p,u),l==="pier")for(let b=o;b<t.length;b++){let d=t[b];d.role==="frame"&&d.h>2&&d.w===.56&&(d.galleryPost=!0)}td(t,p,u),e.push([o,t.length])}return{nodes:t,edges:new Uint32Array(n),lots:e,sites:Qe}}h(Rm,"citySteps");var Vo=h(i=>document.getElementById(i),"$");function Pm(i,t,e){let n=Vo("mapGrid"),s=[],r={pier:"dock",gantry:"dock",foundry:"dock",ranch:"home",villa:"home",house:"home",apartment:"apt",shop:"retail",tower:"tall",warehouse:"factory"},o=h(c=>{let[l,m]=i.lots[c.id],f=Math.round(100*t[c.id]/(m-l));Vo("selection").textContent=c.address+"  \xB7  "+(c.lab?"Materials Lab":sl[c.kind]),Vo("condition").textContent=f?f+"% destroyed":"Intact"},"describe");for(let c=-2;c<3;c++)for(let l=-2;l<3;l++){let m=document.createElement("div");m.className="block";for(let f of[-1,1]){let p=Qe.filter(u=>u.i===l&&u.j===c&&u.facing===f);for(let u of p){let M=document.createElement("button");M.title=(u.lab?"Materials Lab":sl[u.kind])+" \xB7 "+u.address,M.setAttribute("aria-label",M.title),M.className=r[u.kind],u.lab&&(M.style.boxShadow="inset 0 0 0 2px #ffc337",M.style.backgroundColor="#a56c17"),M.onmouseenter=M.onfocus=()=>o(u),M.onclick=()=>e(u),m.append(M),s[u.id]=M}}n.append(m)}for(let c of il){let l=document.createElement("span");l.textContent=c,Vo("roadLabels").append(l)}let a=Vo("you");return(c,l)=>{for(let m of Qe){let[f,p]=i.lots[m.id];s[m.id].classList.toggle("damaged",t[m.id]>0),s[m.id].classList.toggle("ruin",t[m.id]>.6*(p-f))}o(l),a.style.left=100*(c.x+150)/300+"%",a.style.top=100*(c.z+152)/280+"%",Vo("cityMap").showModal()}}h(Pm,"cityMap");function Im(i,t){let e=new wn;e.name="Outer harbor",i.add(e);let n=h((...y)=>new j(...y),"V"),s=h(y=>new jt(y),"C"),r=73165,o=h((y=0,_=1)=>y+(_-y)*((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296),"r"),a=h(y=>y[Math.floor(o(0,y.length))],"pick"),c=[],l=n(0,1,0),m=h((y,_,T,A,E,L,P,B=new we)=>{c.push([new he().compose(n(y,_,T),B,n(A,E,L)),s(P)])},"cube"),f=h((y,_,T,A)=>{let E=y.clone().lerp(_,.5),L=_.clone().sub(y);m(E.x,E.y,E.z,T,L.length(),T,A,new we().setFromUnitVectors(l,L.normalize()))},"strut");m(0,-1.2,-243,508,3.7,20,4737100);for(let y=-244;y<244;y+=4.5)m(y,-.53,-232.9,.61,3.19,1.1,2634298);let p=[];for(let y=0;y<2;y++)for(let _=-227;_<220;){let T=o(8,19),A=o(-268,-253)-y*24,E=o(8,26)+y*o(5,23),L=o(10,18),P=a([5859449,7891045,10004908,4084575,8945529,7370617]);p.push([new he().makeScale(T,E,L).setPosition(_,E/2,A),s(P)]),m(_,E+.15,A,T+.45,.43,L+.55,4410715),m(_-1,E+1,A,T*.48,2,L*.48,6648443),E>20&&m(_+1,E+2,A,.156,5,.156,3159878),_+=T+o(.3,4.9)}let u=new In;u.onBeforeCompile=y=>{y.vertexShader=`varying vec2 bay;
`+y.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec3 offset=instanceMatrix[3].xyz;
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    bay=vec2((abs(normal.x)>.5?p.z:p.x)*.73,(p.y-offset.y*2.)*.38);`),y.fragmentShader=`varying vec2 bay;
`+y.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 q=fract(bay);
   float pane=step(.22,q.y)*step(q.y,.93)*step(.13,q.x);
   float cell=fract(52.982*fract(dot(floor(bay),vec2(.06711056,.00583715))));
   vec3 win=mix(vec3(.016,.032,.052),vec3(.24,.35,.41),cell*cell);
   diffuseColor.rgb=mix(diffuseColor.rgb,win,pane*.84);`)};let M=new rn,b=h((y,_)=>{let T=new Map;for(let A of y){let E=A[0].elements,L=Math.hypot(E[0],E[1],E[2])>100?"span":Math.floor(E[12]/80);T.has(L)||T.set(L,[]),T.get(L).push(A)}for(let A of T.values())d(A,_)},"mesh"),d=h((y,_)=>{let T=new ze(M,_,y.length);return y.forEach(([A,E],L)=>{T.setMatrixAt(L,A),T.setColorAt(L,E)}),T.computeBoundingSphere(),e.add(T),T},"batch");b(p,u);let g=13587239,x=2306364,v=14538952;for(let y=-195;y<202;y+=29){let _=-241+o(-1,1),T=Math.floor(o(1,3));for(let A=0;A<T;A++){let E=o(3.7,7.2);m(y,E/2,_-A*4,20,E,3.84,a([9653298,4676966,3697779,9602169])),m(y,E,_-A*4,20.4,.27,4.1,x)}}for(let y of[-132,-104,-41,-13,64,98,149]){let T=o(10,14),A=y<-63||y>47?1:-1;for(let P of[-1,1])for(let B of[-1,1])f(n(y+P*3,0,-235+1.5*B),n(y+P,T,-235+.6*B),.61,x),f(n(y+P*3,0,-235+1.5*B),n(y-P,T,-235+.6*B),.22,g);m(y,T,-235,7.2,1.34,3.6,g),m(y-A*2,T+1.38,-235,3.1,1.57,2.34,v);let E=n(y-2*A,T+7,-235),L=n(y+17*A,T+10,-235);f(n(y+2*A,T,-235),E,.44,g),f(n(y-3*A,T,-235),E,.48,g),f(E,L,.115,x);for(let P of[-.55,.55])f(n(y+A,T+P,-235),n(L.x,L.y+P,-235),.28,g);for(let P=0;P<14;P++){let B=n(y+A,T,-235).lerp(L,P/14),N=n(y+A,T,-235).lerp(L,(P+1)/14);B.y+=P%2?-.55:.55,N.y+=P%2?.55:-.55,f(B,N,.124,g)}m(L.x,L.y-5.25,-235,.073,10.5,.073,x),m(L.x,L.y-10.5,-235,.72,.44,.73,x)}let S=-207;m(66,7.8,S,191,1.14,5.55,v),m(66,7.16,S,191,.21,4.8,x);for(let y=-20;y<170;y+=20)m(y,2.62,S,1.14,9.04,3.1,v);for(let y of[0,80])for(let _ of[-1,1]){f(n(y,-1,S+3*_),n(y,32,S+_*.39),1.13,v);for(let T of[-1,1])for(let A=0;A<10;A++)f(n(y,31.5-A*.87,S+_*(.39+.068*A)),n(y+T*(29-A*2.45),8.41,S+_*2.67),.104,v)}m(0,-.71,-156.3,308,1.42,.61,6643812);for(let y=-150;y<=152;y+=6){m(y,.151,-156.21,.37,.34,.43,x),m(y,.338,-156.21,.65,.104,.535,15113255),m(y,-.482,-156.69,.62,1.5,.29,x);for(let _=1;_<6;_++)m(y+_,.013,-156.06,.978,.024,.196,_%2?x:15969579)}b(c,new In);let w=new Ee(new An(511,81),new Xe({uniforms:{map:{value:t},seconds:{value:0}},vertexShader:`varying vec3 P;void main(){
   vec4 p=modelMatrix*vec4(position,1.);P=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:`varying vec3 P;uniform sampler2D map;uniform float seconds;
   void main(){
    vec3 E=normalize(cameraPosition-P);
    float d=length(cameraPosition-P),t=seconds;
    vec2 uv=P.xz*vec2(.075,.204);
    vec2 n=vec2(texture2D(map,uv+vec2(.012,.04)*t).r,
                texture2D(map,mat2(.61,.53,-.47,.67)*uv+vec2(-.025,.016)*t).r)-.5;
    n+=.55*(texture2D(map,vec2(.017,.049)*P.xz-.013*t).rr-.5);
    n+=.24*(texture2D(map,(uv+vec2(-.016,.05)*t)*3.04).rr-.5);
    vec3 N=normalize(vec3(.27*n.y,1.,.45*n.x+.23*n.y));
    vec3 refl=reflect(-E,N);
    float sky=smoothstep(.038,.19,refl.y+.053*sin(refl.x*34.));
    float f=pow(1.-clamp(dot(E,N),0.,1.),4.);
    vec3 deep=vec3(.009,.115,.142)+.044*n.y;
    vec3 reflection=mix(vec3(.024,.091,.113),vec3(.24,.418,.54),sky);
    vec3 c=mix(deep,reflection,.145+.66*f);
    c+=vec3(1.,.81,.52)*pow(max(dot(refl,normalize(vec3(-17.,33.,-51.))),0.),260.)*2.4;
    c=mix(c,vec3(.45,.52,.62),smoothstep(43.,176.,d)*.61);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}));w.renderOrder=9,w.rotation.x=-Math.PI/2,w.position.set(0,-1.23,-196.5),w.onBeforeRender=()=>{w.material.uniforms.seconds.value=performance.now()*.001},e.add(w)}h(Im,"waterfront");function*Lm(i,t){let e=592715,n=h((O=0,tt=1)=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296*(tt-O)+O,"rand"),s=h(O=>O[Math.floor(n(0,O.length))],"pick"),r=h((...O)=>new j(...O),"V"),o=h(O=>new jt(O),"C"),a=new wn;a.name="Sycamore Avenue",i.add(a);function c(O){let tt;do tt=O.next();while(!tt.done);return tt.value}h(c,"finish");function l(...O){return c(m(...O))}h(l,"bitmap");function*m(O,tt,ft,Mt=!1){let Et=document.createElement("canvas");Et.width=O,Et.height=tt;let R=Et.getContext("2d"),rt=ft(R,O,tt);rt?.next&&(yield*rt);let xt=new Nr(Et);return xt.wrapS=xt.wrapT=dn,Mt||(xt.colorSpace=sn),xt.anisotropy=4,xt}h(m,"bitmapSteps");let f=256,p=Float32Array.from({length:f*f},()=>n());function u(O,tt,ft=256){let Mt=Math.floor(O),Et=Math.floor(tt),R=O-Mt,rt=tt-Et;R*=R*(3-2*R),rt*=rt*(3-2*rt);let xt=Mt&ft-1,dt=Mt+1&ft-1,_t=(Et&ft-1)*f,St=(Et+1&ft-1)*f;return(p[_t+xt]*(1-R)+p[_t+dt]*R)*(1-rt)+(p[St+xt]*(1-R)+p[St+dt]*R)*rt}h(u,"noise");function M(...O){c(b(...O))}h(M,"pixels");function*b(O,tt,ft,Mt){let Et=O.createImageData(tt,O.canvas.height),R=Et.data;for(let rt=0,xt=0;rt<O.canvas.height;rt++){rt&&!(rt%32)&&tt>=512&&(yield);for(let dt=0;dt<tt;dt++,xt+=4)R[xt]=R[xt+1]=R[xt+2]=ft(dt,rt),R[xt+3]=255,Mt&&Mt(dt,rt,R,xt)}O.putImageData(Et,0,0)}h(b,"pixelsSteps");let d=yield*m(512,512,(O,tt)=>b(O,tt,(ft,Mt)=>{let Et=ft+36*(u(ft/32+3.7,Mt/32,16)-.5)+10*(u(ft/8,Mt/8,64)-.5),R=Mt+36*(u(ft/32,Mt/32+7.1,16)-.5)+10*(u(ft/8+17,Mt/8,64)-.5);return 255*(.48*u(Et/64,R/64,8)+.24*u(Et/32,R/32,16)+.14*u(Et/16,R/16,32)+.079*u(Et/8,R/8,64)+.04*u(Et/4,R/4,128)+.021*u(ft/2,Mt/2,256))}),!0),g=new Ee(new ti(1,32,16),new Xe({side:Yn,depthWrite:!1,uniforms:{cloud:{value:d},horizon:{value:i.fog?.color||o(13098993)}},vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,fragmentShader:`varying vec3 dir;
      uniform sampler2D cloud;
      uniform vec3 horizon;
      void main(){
        vec3 d=normalize(dir),sun=normalize(vec3(-17.,33.,-51.));
        float h=max(0.,d.y),mu=clamp(dot(d,sun),0.,1.);
        float air=smoothstep(.0,.43,h);
        vec3 skyBlue=mix(vec3(.084,.202,.396),vec3(.022,.081,.217),smoothstep(.16,.94,h));
        vec3 sky=mix(horizon,skyBlue,pow(air,.46));
        sky+=vec3(.31,.185,.07)*pow(mu,8.0)*(.4+.6*air);
        // Project toward two shallow domes to compress clouds at the skyline.
        vec2 wisps=mat2(.8,.6,-.6,.8)*d.xz*vec2(.108,.53)/(.30+h)+vec2(.15,.31);
        float veil=smoothstep(.515,.74,texture2D(cloud,wisps).r);
        sky=mix(sky,vec3(.87,.926,.986),veil*air*.32);
        vec2 uv=d.xz*.236/(.19+h)+vec2(.145,.15);
        float body=texture2D(cloud,uv).r;
        float shade=texture2D(cloud,uv+sun.xz*.033).r;
        float fleck=texture2D(cloud,uv*3.71+.348).r;
        float density=body+.14*(fleck-.5);
        float cover=smoothstep(.499,.614,density)*smoothstep(.038,.27,h);
        // Warm light catches the thin rim. The side facing away from
        // the sun stays cool and darker than the upper, illuminated lobes.
        float rim=1.-smoothstep(.548,.664,density);
        float light=smoothstep(-.093,.132,body-shade+.38*(density-.57)+.12*(fleck-.5));
        vec3 puff=mix(vec3(.248,.288,.366),vec3(.949,.862,.759),light);
        puff=mix(puff,vec3(1.,.953,.842),rim*(.23+.7*mu*mu));
        vec3 rgb=mix(sky,puff,.97*cover);
        float chord=length(d-sun);
        float disc=1.-smoothstep(.010,.010+max(.0005,fwidth(chord)),chord);
        float halo=(.19*pow(mu,62.)+.48*exp(-chord*24.))*(1.-.66*cover);
        rgb=mix(rgb,vec3(1.,.913,.726),halo);
        rgb=mix(rgb,vec3(1.,.989,.902),disc*(1.-.83*cover));
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`,toneMapped:!1}));g.frustumCulled=!1,g.renderOrder=100,a.add(g);let x=446610,v=h((O=0,tt=1)=>(x=Math.imul(1664525,x)+1013904223>>>0)/4294967296*(tt-O)+O,"wear"),S=h(O=>Math.max(0,Math.min(1,O)),"sat");function w(O,tt,ft,Mt,Et,R,rt=!0){O.beginPath(),O.moveTo(tt,ft);let xt=[];for(let dt=0;dt<Et;dt++){let _t=Mt+v(-.72,.72),St=v(2,7);Mt+=v(-.23,.23),tt+=Math.cos(_t)*St,ft+=Math.sin(_t)*St,O.lineTo(tt,ft),rt&&dt%10===5&&xt.push([tt,ft,_t+(v()<.5?-1:1)*v(.6,1.35)])}O.strokeStyle="#4636273d",O.lineWidth=R*3,O.stroke(),O.strokeStyle="#231e1baa",O.lineWidth=R,O.stroke();for(let[dt,_t,St]of xt)w(O,dt,_t,St,Math.floor(v(4,14)),R*.54,!1)}h(w,"crack"),yield;let y=yield*m(512,512,function*(O,tt){yield*b(O,tt,(ft,Mt)=>128+60*u(ft/64,Mt/64,8)+27*u(ft/16,Mt/16,32)+27*u(ft/4,Mt/4,128)+n(-32,32)+7*Math.sin(4*Math.PI*ft/tt),(ft,Mt,Et,R)=>{let rt=u((ft+72)/32,(Mt-45)/32,16)*.64+u(ft/8,Mt/8,64)*.23+v()*.13,xt=S((rt-.54)*4.4),dt=S((rt-.69)*6);Et[R]+=39*xt-29*dt,Et[R+1]-=22*xt+57*dt,Et[R+2]+=9*xt+16*dt});for(let ft=0;ft<11500;ft++){ft%2048||(yield),O.strokeStyle=n()<.5?"#f9ffc54a":"#183e1538";let Mt=n(0,tt),Et=n(0,tt);O.beginPath(),O.moveTo(Mt,Et),O.lineTo(Mt+n(-2,2),Et-n(1,5)),O.stroke()}for(let ft=0;ft<155;ft++){let Mt=v(0,tt),Et=v(0,tt);O.fillStyle=v()<.57?"#89632893":"#cfb351a3",O.beginPath(),O.ellipse(Mt,Et,v(1.1,3),v(.45,1.4),v(0,3.14),0,6.284),O.fill()}});yield;let _=yield*m(768,512,function*(O,tt){yield*b(O,tt,(ft,Mt)=>{let Et=ft/tt,R=Mt/512,rt=u(Et*128,R*128,128),xt=n(-51,47),dt=Math.abs(Math.abs(Mt%256-128)-55),_t=S(1-dt/29);return 150+39*u(Et*8,R*8,8)+19*u(32*Et,32*R,32)+37*rt+xt-_t*35*(.64+u(Et*4,R*4,4)*.46)-(xt<-35&&rt<.5?52:0)},(ft,Mt,Et,R)=>{let rt=ft/tt,xt=Mt/512,_t=S((Math.abs(xt-.5)-.39)*10)*(.6+u(rt*64,xt*64,64))*(.45+v());Et[R]-=10*_t,Et[R+1]-=36*_t,Et[R+2]-=54*_t;let St=u(16*rt,16*xt,16)*.76+u(64*rt,64*xt,64)*.18+v(-.04,.04),kt=S((St-.759)*12)*.35;Et[R]*=1-kt,Et[R+1]*=1-kt,Et[R+2]*=1-.86*kt});for(let ft=0;ft<18;ft++){let Mt=n(0,768),Et=n(0,512),R=n(0,6.28);O.lineWidth=n(.45,2.1),O.strokeStyle="#221f21a6",O.beginPath(),O.moveTo(Mt,Et);for(let rt=0;rt<16;rt++)R+=n(-.66,.66),Mt+=Math.cos(R)*n(1,6),Et+=Math.sin(R)*n(1,6),O.lineTo(Mt,Et);O.stroke()}for(let ft=0;ft<12;ft++)O.fillStyle="#fffceb19",O.fillRect(n(0,768),n(0,510),n(5,117),n(.4,2.4));for(let ft=0;ft<5;ft++)w(O,v(52,701),v(85,435),v(0,6.28),Math.floor(v(22,39)),v(1.1,2.15));for(let[ft,Mt,Et]of[[208,92,-.085],[435,299,.19]])for(let R=0;R<16;R++)O.beginPath(),O.moveTo(ft+v(-44,21),Mt+R),O.quadraticCurveTo(ft+75,Mt+R+Et*31,ft+v(105,183),Mt+R+Et*153),O.strokeStyle="#100f1624",O.lineWidth=v(.5,2),O.stroke()});yield;let T=l(128,128,(O,tt)=>M(O,tt,(ft,Mt)=>173+58*u(ft/16,Mt/16,8)+22*u(ft/4,Mt/4,32)+n(-42,25))),A=l(128,128,(O,tt)=>M(O,tt,(ft,Mt)=>{let Et=u(ft/4,Mt/32,4);return 224+v(-14,21)+24*u(ft/16,Mt/16,8)-S((Et-.6)*4)*53-(v()<.027?74:0)})),E=l(256,256,(O,tt)=>M(O,tt,()=>v(170,255),(ft,Mt,Et,R)=>{let rt=.48*u(ft/16,Mt/16,16)+.33*u(ft/4,Mt/4,64)+.19*v();Et[R+3]=rt<.29?0:255})),L=l(64,64,O=>{let tt=O.createRadialGradient(32,32,1,32,32,32);tt.addColorStop(0,"#101610a9"),tt.addColorStop(.55,"#172b2148"),tt.addColorStop(1,"#16271c00"),O.fillStyle=tt,O.fillRect(0,0,64,64)});yield;let P=l(256,256,(O,tt)=>{M(O,tt,(ft,Mt)=>{let Et=Math.min(ft,Mt,tt-1-ft,tt-1-Mt),R=S(1-Et/23)*u(ft/8,Mt/8,32);return 170+63*u(ft/32,Mt/32,8)+24*u(ft/4,Mt/4,64)+n(-23,20)-R*89-(v()<.024?v(35,114):0)},(ft,Mt,Et,R)=>{let rt=S((u(ft/16,Mt/16,16)+v(-.14,.07)-.73)*3);Et[R]-=16*rt,Et[R+1]-=40*rt,Et[R+2]-=64*rt}),O.fillStyle="#413c3382",O.fillRect(0,0,3,tt),O.fillRect(0,tt-3,tt,3),O.fillStyle="#fff6e976",O.fillRect(3,0,1,tt),O.fillRect(0,tt-4,tt,1),O.fillStyle="#675f5336",O.fillRect(0,0,tt,4),O.fillRect(tt-5,0,5,tt);for(let ft=0;ft<115;ft++){O.fillStyle=v()<.5?"#5d544572":"#87817067";let Mt=v(0,tt),Et=v(.4,4);O.fillRect(Mt,tt-Et*1.65,v(.5,3),Et),O.fillRect(0,Mt,Et,v(.5,2))}w(O,2,47,.53,16,1.05)}),B=new Map;function N(O,tt,ft,Mt,Et,R,rt,xt,dt=0,_t=!1){B.has(O)||B.set(O,{v:[],uv:[],rgb:[],index:[]});let{v:St,uv:kt,rgb:Yt,index:te}=B.get(O),ne=St.length/3,Jt=o(tt);St.push(ft-Et/2,dt,Mt+R/2,ft+Et/2,dt,Mt+R/2,ft+Et/2,dt,Mt-R/2,ft-Et/2,dt,Mt-R/2),_t?kt.push(rt,0,rt,xt,0,xt,0,0):kt.push(0,0,rt,0,rt,xt,0,xt);for(let re=0;re<4;re++)Yt.push(Jt.r,Jt.g,Jt.b);te.push(ne,ne+1,ne+2,ne+2,ne+3,ne)}h(N,"patch");let U=new rn,F=new An,k=new qn(.44,.55,1,6);yield;let J=new Ji(1,1),G=new ti(1,7,4),Q=new Or(1,0),ot=new In,ut=new In({map:A}),lt=new In({map:T}),Y=new _n({map:L,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-.5,polygonOffsetUnits:-2}),nt=new In({map:E,alphaTest:.43,polygonOffset:!0,polygonOffsetFactor:-.5,polygonOffsetUnits:-2});nt.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv=(instanceMatrix*vec4(position,1.)).xz*.38;`)};let ct=new Map,V=[],D=[];a.userData.pieces=D;let W=-1;function K(O,tt,ft,Mt,Et,R,rt,xt=-1){return W=V.length,V.push({kind:O,x:tt,y:ft,z:Mt,w:Et,h:R,d:rt,parent:xt}),D.push([]),W}h(K,"part");function Z(O,tt,ft,Mt,Et,R,rt,xt,dt,_t=0,St=ot,kt=!0){(O==="walk"||O==="grass"||O==="canopies"||O==="tubes"||O==="pipe"||O==="flowers"||O==="twigs")&&(O+="@"+Math.floor((ft+150)/100)+","+Math.floor((Et+152)/94)),ct.has(O)||ct.set(O,{geo:tt,mat:St,shadows:kt,entries:[]});let Yt=_t?.isQuaternion?_t:new we().setFromAxisAngle(r(0,1,0),_t);W>=0&&D[W].push([O,ct.get(O).entries.length]),ct.get(O).entries.push([new he().compose(r(ft,Mt,Et),Yt,r(R,rt,xt)),o(dt)])}h(Z,"add");let it=new we().setFromAxisAngle(r(1,0,0),-Math.PI/2),pt=h((O,tt,ft,Mt,Et=.009)=>Z("contact",F,O,Et,tt,ft,Mt,1,16777215,it,Y,!1),"ao"),gt=h((O,tt,ft,Mt,Et,R,rt)=>Z("furniture",U,O,tt,ft,Mt,Et,R,rt,0,ut),"box"),Tt=h((O,tt,ft,Mt,Et,R=.004)=>Z("paint",F,O,R,tt,ft,Mt,1,Et,it,nt,!1),"mark");function Ft(O,tt,ft,Mt=6637108){let Et=tt.clone().sub(O),R=tt.clone().add(O).multiplyScalar(.5);Z("tubes",k,R.x,R.y,R.z,ft,Et.length(),ft,Mt,new we().setFromUnitVectors(r(0,1,0),Et.normalize()),ut)}h(Ft,"branch");let ht=15657177,At=16762965;function Gt(O,tt,ft){let Mt=ft?56:60,Et=h((rt,xt,dt,_t,St)=>ft?Tt(O+xt,tt+rt,_t,dt,St):Tt(O+rt,tt+xt,dt,_t,St),"paint"),R=ft?10:11;for(let rt=0;rt<R;rt++)Et((rt-(R-1)/2)*4.02,0,2.24,.105,At);for(let rt of[-1,1]){let xt=Mt/2-5.11;for(let dt=-4;dt<=4;dt++)Et(xt*rt,dt*.842,1.78,.41,ht);Et((xt-1.56)*rt,(ft?-1:1)*rt*1.91,.25,3.63,ht),Et(0,3.76*rt,Mt-13,.064,ht)}}h(Gt,"lanes");for(let O=-2;O<=3;O++){let tt=60*O-30,ft=56*O-40;N(_,7698820,0,ft,308,8,28,1);for(let Mt=-2;Mt<=2;Mt++){let Et=60*Mt,R=56*Mt-12;N(_,7567746,tt,R,8,48,4.5,1,0,!0),Gt(Et,ft,!1),Gt(tt,R,!0)}}let X=10144353,mt=15854039,Ct=15328476,zt=new In({map:P}),q=[[-1,1],[-1,-1],[-.36,-1],[-.1,-.42],[.105,-.25],[0,0],[-.105,.25],[.1,.42],[.36,1]];function ee(O){let tt=q.map(([rt,xt])=>new oe(rt*O,xt*O)),ft=[],Mt=[];function Et(rt,xt,dt,_t,St=_t,kt=_t){for(let[Yt,te]of[[rt,_t],[xt,St],[dt,kt]]){let ne=tt[Yt];ft.push(ne.x*.999,te*.038,ne.y*.999),Mt.push((ne.x+1)/2,(ne.y+1)/2)}}h(Et,"face");for(let[rt,xt,dt]of Da.triangulateShape(tt,[]))Et(dt,xt,rt,1),Et(rt,xt,dt,-1);for(let rt=0;rt<tt.length;rt++){let xt=(rt+1)%tt.length;Et(rt,xt,xt,-1,1,-1),Et(rt,rt,xt,-1,1,1)}let R=new Ae;return R.setAttribute("position",new ce(ft,3)),R.setAttribute("uv",new ce(Mt,2)),R.computeVertexNormals(),R}h(ee,"slabGeometry");for(let O of[0,1]){let tt=new ze(ee(O?-1:1),zt,384);tt.name="Scenery / slab "+O;for(let ft=0;ft<tt.count;ft++)tt.setColorAt(ft,o(mt));tt.instanceMatrix.setUsage(Be),tt.frustumCulled=!1,tt.count=0,tt.receiveShadow=!0,a.add(tt)}function Xt(O,tt,ft,Mt){N(_,10126443,O,tt,ft,Mt,ft/2,Mt/2,-.004);for(let Et=1-ft/2;Et<ft/2;Et+=2)for(let R=1-Mt/2;R<Mt/2;R+=2){let rt=O+Et,xt=tt+R,dt=K("tile",rt,.031,xt,2,.076,2),_t=(rt+xt/2&3)*Math.PI/2;V[dt].turn=_t,Z("walk",U,rt,.031,xt,1.998,.076,1.998,o(mt).multiplyScalar(v(.84,1.035)),_t,zt,!1),K("split",rt,.031,xt,2,.076,2,dt),V[W].turn=_t,W=-1}}h(Xt,"paving");let Zt=h((O,tt,ft,Mt)=>Z("edging",U,O,.033,tt,ft,.094,Mt,Ct,0,lt,!1),"ledge");for(let O=-2;O<=2;O++)for(let tt=-2;tt<=2;tt++){tt===-2&&(yield);let ft=O*60,Mt=tt*56-12;N(_,11381153,ft,Mt,48,4,6,.5);for(let Et of[-1,1]){Xt(ft,Mt+Et*23,52,2),Xt(ft+Et*25,Mt,2,44),Zt(ft,Mt+23.9*Et,51.99,.19),Zt(ft+25.9*Et,Mt,.19,47.57),Zt(ft,Mt+22.044*Et,48,.085),Zt(ft+24.044*Et,Mt,.085,43.98);for(let R=0;R<9;R++)Tt(ft+12.2*Et+R*.061,Mt+24.113*Et,.039,.185,3488836)}if((O+tt)%2===0)for(let Et of[-1,1])Tt(ft+23.8*Et,Mt,.12,3.34,ht)}yield,Im(i,d);for(let O of[-1,1]){O>0&&N(y,X,0,-12+O*226,506,164,63,20),N(y,X,203.5*O,-12,99,288,12,36);for(let tt=-7;tt<=7;tt++){let ft=tt*25+n(-6,6),Mt=n(17,32),Et=-12+O*n(175,202),R=n(18,43),rt=s([6588017,7442540,7639678]);O>0&&Z("ridges",J,ft,-9,Et,Mt*1.6,R,Mt,rt,0,ot,!1),Z("ridges",J,O*n(185,214),-9,ft-12,Mt,n(17,39),Mt*1.6,s([6588017,7442540,7639678]),0,ot,!1)}}let H=["1st Ave","2nd Ave","3rd Ave","4th Ave","5th Ave","6th Ave",...il.map(O=>O+" St")];yield;let st=l(512,1536,O=>{O.font="bold 76px sans-serif",O.textBaseline="middle",O.textAlign="center",H.forEach((tt,ft)=>{O.fillStyle=ft<6?"#0d5361":"#0b6b57",O.fillRect(0,ft*128,512,128),O.strokeStyle="#dbfaed",O.lineWidth=4,O.strokeRect(7,ft*128+7,498,114),O.fillStyle="#f6fff5",O.fillText(tt,256,ft*128+66,444)})});st.wrapS=st.wrapT=Fi;let wt=new In({map:st}),bt=new An,I=[];wt.onBeforeCompile=O=>{O.vertexShader=`attribute float labelRow;
`+O.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv.y=(11.0-labelRow+vMapUv.y*.984+.008)/12.0;`)};function C(O,tt,ft,Mt,Et){gt(O,tt,ft,Et?.08:1.74,.435,Et?1.74:.08,4016982);for(let R of[-1,1]){let rt=Et?R*Math.PI/2:R<0?Math.PI:0;Z("signs",bt,O+(Et?R*.046:0),tt,ft+(Et?0:R*.046),1.745,.438,1,16777215,rt,wt,!1),I.push(Mt)}}h(C,"blade");function et(O,tt,ft,Mt,Et){K("lamp",O,6.83/2,tt,.19,6.83,.19),Ft(r(O,0,tt),r(O,6.83,tt),.154,3754837),Ft(r(O,6.83,tt),r(O,6.83+.61,tt+ft*.88),.103,5070442),Ft(r(O,6.83+.61,tt+ft*.88),r(O,6.83+.61,tt+ft*2.23),.095,5070442),Ft(r(O,.04,tt),r(O,.78,tt),.245,3687756),gt(O,6.83+.56,tt+ft*2.34,.39,.165,.84,3424592),Z("bulbs",U,O,6.83+.451,tt+ft*2.35,.334,.06,.733,16773048);let rt=1/0;for(let xt of Qe){let dt=(xt.x-O)**2+(xt.z-tt)**2;dt<rt&&(rt=dt,V[W].lot=xt.id)}pt(O,tt,1,1,.073),Mt!==void 0&&(C(O,3.42,tt,Et+6,!1),C(O,3.895,tt,Mt,!0)),V[W].arm=ft,W=-1}h(et,"lamp");for(let O=0;O<6;O++)for(let tt=0;tt<6;tt++){let ft=60*O-150,Mt=56*tt-152,Et=O===5?-1:1,R=tt===5?-1:1;et(ft+Et*5.17,Mt+R*4.58,-R,O,tt),O!==5&&tt!==0&&et(ft+19.35,Mt-4.45,1)}let yt=new qn(.5,.5,1,12),vt=new ti(1,10,6);function Ot(O,tt,ft){K("hydrant",O,.49,tt,.45,.86,.42);let Mt=14038056,Et=16039230,R=4804177,rt=h((xt,dt,_t,St)=>Z("pipe",yt,O,xt,tt,dt,_t,dt,St,0,ut),"ring");rt(.14,.405,.14,R),rt(.44,.32,.54,Mt),rt(.73,.38,.088,Et),Z("pipe dome",vt,O,.77,tt,.183,.146,.183,Mt),rt(.926,.11,.072,R);for(let xt of[-1,1])Ft(r(O+xt*.12,.55,tt),r(O+xt*.257,.55,tt),.169,Mt),Ft(r(O+xt*.237,.55,tt),r(O+xt*.287,.55,tt),.184,Et),Ft(r(O+xt*.28,.55,tt),r(O+xt*.316,.55,tt),.074,R);Ft(r(O,.43,tt+.11*ft),r(O,.43,tt+.224*ft),.202,Et),Ft(r(O,.43,tt+.22*ft),r(O,.43,tt+.256*ft),.118,R),pt(O,tt,.94,.94,.072),W=-1}h(Ot,"hydrant");function Bt(O,tt){K("pole",O,7.95/2,tt,.245,7.95,.245),Ft(r(O,.038,tt),r(O,7.95,tt),.25,7425074);for(let Mt=0;Mt<3;Mt++)Ft(r(O,1.4+Mt*.154,tt),r(O,1.55+Mt*.154,tt),.267,Mt%2?2632757:15706159);gt(O,7.95-.37,tt,2.22,.154,.13,10185536);for(let Mt of[-1,1]){Ft(r(O,7.95-1.26,tt),r(O+.89*Mt,7.95-.38,tt),.066,5858666);for(let Et of[.58,.94]){Ft(r(O+Et*Mt,7.95-.3,tt),r(O+Et*Mt,7.95,tt),.065,5662831);for(let R=0;R<3;R++)Z("pipe",yt,O+Et*Mt,7.95-.13+R*.069,tt,.139,.055,.139,9881019)}}Z("pipe",yt,O-.29,7.95-1.56,tt,.436,.73,.436,9084578);for(let Mt of[7.95-1.92,7.95-1.2])Z("pipe",yt,O-.29,Mt,tt,.464,.062,.464,4941423);pt(O,tt,1,1,.073),W=-1}h(Bt,"powerPole");for(let O=-2;O<=2;O++)for(let tt=-2;tt<=2;tt++){for(let ft of[-1,1])Ot(60*O+ft*4.75,56*tt-12+ft*23.52,ft);Bt(60*O+20.35,56*tt+11.51)}bt.setAttribute("labelRow",new pn(new Float32Array(I),1)),yield;let It=l(128,128,(O,tt)=>{M(O,tt,(ft,Mt)=>172+81*u(ft/16,Mt/16,8)+n(-6,5));for(let ft=0;ft<720;ft++)O.fillStyle=n()<.45?"#37472759":"#fffdeea2",O.beginPath(),O.ellipse(n(0,tt),n(0,tt),n(1.6,3.4),n(.65,1.56),n(-3,3),0,Math.PI*2),O.fill()});It.repeat.set(3,2),It.anisotropy=1;let Lt=new In({map:It,vertexColors:!0}),Ht=G.attributes.position,$=[];for(let O=0;O<Ht.count;O++){let tt=Ht.getX(O),ft=Ht.getY(O),Mt=Ht.getZ(O),Et=1+.087*Math.sin(tt*17+ft*9)*Math.cos(Mt*22+tt*8);Ht.setXYZ(O,tt*Et,ft*Et,Mt*Et);let R=.99+ft*.32;$.push(R,R+.018,R)}G.setAttribute("color",new ce($,3)),G.computeVertexNormals();let Ut=G.attributes.normal;for(let O=0;O<Ht.count;O++){let tt=r().fromBufferAttribute(Ut,O).lerp(r().fromBufferAttribute(Ht,O).normalize(),.76).normalize();Ut.setXYZ(O,tt.x,tt.y,tt.z)}let Pt=l(96,96,O=>{for(let tt=0;tt<54;tt++){let ft=n(0,6.283),Mt=Math.sqrt(n())*39,Et=48+Math.sin(ft)*Mt,R=48+Math.cos(ft)*Mt,rt=n(3,9);O.fillStyle=s(["#f5eebc","#f9ffd6","#b8d794","#efffc6","#cbdc9f"]),O.beginPath(),O.ellipse(Et,R,rt,rt*.5,ft+n(-.7,.7),0,Math.PI*2),O.fill()}});Pt.anisotropy=1;let Wt=new In({map:Pt,alphaTest:.47,side:mn}),Vt=[5865777,7577400,6391859,8888892,4093764,5407807,9609791,6064447,13210674];function qt(O,tt,ft,Mt,Et,R,rt=0){let xt=n(.87,1.15);Z("canopies",G,O,tt,ft,Mt*xt,Et,Mt/xt,R,n(0,6.28),Lt);for(let dt=0;dt<rt;dt++){let _t=n(-.88,.88),St=dt*2.4+n(-.2,.2),kt=Math.sqrt(1-_t*_t),Yt=r(kt*Math.cos(St),_t,kt*Math.sin(St)),te=new we().setFromUnitVectors(r(0,0,1),Yt);te.multiply(new we().setFromEuler(new yn(n(-.73,.73),n(-.74,.74),n(0,6.28))));let ne=n(.6,1)*Mt;Z("twigs",F,O+Yt.x*Mt,tt+Yt.y*Et,ft+Yt.z*Mt,ne,ne,1,o(R).multiplyScalar(1.35+.33*_t),te,Wt,!1)}}h(qt,"crown");let Qt=new Aa(.5,1,4);function ge(O,tt,ft,Mt=!1){let Et=ft*n(.185,.25),R=ft*.7,rt=o(s(Mt?Vt.slice(0,6):Vt)),xt=r(O,ft*.43,tt),dt=r(O,.59,tt),_t=ft*.053,St=K("trunk",O,.295,tt,_t,.59,_t);Ft(r(O,-.06,tt),dt,_t*1.18);for(let ne=0;ne<8;ne++){let Jt=ne*2.4,re=_t*(.38+.24*Math.sin(Jt));Z("fibers",Qt,O+Math.sin(Jt)*_t*.29,.56+re*.35,tt+Math.cos(Jt)*_t*.29,_t*.29,re,_t*.18,ne%2?15776889:12355150,Jt)}for(let ne=0;ne<5;ne++){let Jt=ne*1.256637+.37,re=Math.sin(Jt)*_t,Le=Math.cos(Jt)*_t;Ft(r(O+re,-.018,tt+Le),r(O+re*.22,.26,tt+Le*.22),_t*.39)}pt(O,tt,1.42,1.42);let kt=K("trunk",O,(xt.y+.59)*.5,tt,_t,xt.y-.59,_t,St);Ft(dt,xt,_t),pt(O,tt,Et*3,Et*2.7),K("limb",O,R+.26*Et,tt,Et*1.55,Et*1.52,Et*1.55,kt),Ft(xt,r(O,R+.19*Et,tt),_t*.68),qt(O,R+.26*Et,tt,Et*.91,Et,rt,5);let Yt=Mt?9:5,te=n(0,6);for(let ne=0;ne<Yt;ne++){let Jt=te+ne*2.4,re=n(.64,.93)*Et,Le=n(-.45,.5),Ge=r(O+Math.sin(Jt)*re,R+Le*Et,tt+Math.cos(Jt)*re);K("limb",Ge.x,Ge.y,Ge.z,Et*.99,Et*1.15,Et*.99,kt),Ft(xt,Ge,ft*(ne<3?.028:.018));let Ke=rt.clone().multiplyScalar(n(.83,1.18)+Le*.32);qt(Ge.x,Ge.y,Ge.z,Et*n(.48,.75),Et*n(.61,.85),Ke,Mt?11:4)}W=-1}h(ge,"tree");let $t=new Ae,fe=new In({side:mn});$t.setAttribute("position",new ce([-.31,0,0,.17,0,0,.34,.84,.1,-.42,0,0,0,0,.14,-.33,.64,-.07,.2,0,.09,.4,0,0,.62,.56,0],3)),$t.computeVertexNormals();function _e(O,tt,ft,Mt){let Et=n(.31,.58),R=n(.38,.59);K("shrub",O,Et*.79,tt,R*1.63,Et*1.55,R*1.54),pt(O,tt,R*3.1,R*2.86),Mt?qt(O,Et*.63,tt,R,Et,o(ft),6):Z("hedge",Q,O,Et*.67,tt,R,Et,R*.88,ft,n(0,6.28));let rt=s([16741419,16764745,16748190,16775917,15749210]);for(let xt=0;xt<(Mt?9:3);xt++){let dt=n(0,6.28),_t=n(.2,.9),St=n(.041,.097);Z("flowers",Q,O+Math.cos(dt)*_t*R,Et*(.68+Math.sqrt(1-_t*_t)),tt+Math.sin(dt)*_t*R,St,St*.73,St,rt,0,ot,!1)}W=-1}h(_e,"flowerBed");for(let{x:O,z:tt,kind:ft,facing:Mt,i:Et,id:R}of Qe){R%16===0&&(yield);let rt=Math.sign(O-Et*60),xt=rt?16.5:15,dt=O+rt*.75,_t=ft==="ranch"||ft==="villa"||ft==="house",St=R<3;if(_t){N(y,o(X).multiplyScalar(n(.91,1.04)),dt,tt,xt,20,2,2.55),N(P,16247513,O,tt+Mt*7.95,1.97,4.1,1,3,.012),(St||n()<.56)&&N(P,14342350,O+Mt*6.18,tt+Mt*7.88,2.46,4.24,1,2,.012);for(let kt of[-1,1]){let Yt=St?2.75:2.37,te=St?.56:.79,ne=s([4285747,5406009,6325811,7968305]);for(let Jt=0;Jt<(St?5:3);Jt++){let re=O+kt*(Yt+Jt*te);_e(re,tt+Mt*((St?5.14:7.02)+n(-.22,.24)),ne,St)}}(St||n()<.86)&&ge(O+Mt*n(-6.96,-6.57),tt+Mt*n(7.84,8.96),n(6.7,9.3),St),(St||n()<.46)&&ge(O+n(-4,5),tt-Mt*8.41,n(7.1,11.9),St),St&&R===2&&ge(O+6.93,tt+4.5,8.7,!0);for(let kt=0;kt<(St?385:23);kt++){let Yt=n(-7.2,7.2),te=n(6.11,9.99);if(Math.abs(Yt)<1.06||Yt>4.88)continue;let ne=n(.06,.17);Z("grass",$t,O+Mt*Yt,.004,tt+Mt*te,ne*.75,ne,ne,s([8496705,8034622,11516238,5799990]),n(0,6.28),fe,!1)}}else{let kt=["warehouse","foundry","gantry","pier"].includes(ft);if(N(kt?_:P,kt?9605008:14079183,dt,tt,xt,20,kt?2:9,kt?2.5:11),kt){for(let Yt=0;Yt<9;Yt++)Tt(O+Mt*(1+Yt*.56),tt+Mt*7.65,.26,1.06,At);for(let Yt of[-1,1])Tt(O+Yt*5.75,tt+Mt*8.77,.094,2.41,At)}else if(n()<.83){let Yt=O-5.79*Mt,te=tt+8.14*Mt;N(y,X,Yt,te,2.29,2.04,.35,.34,.006),ge(Yt,te,n(5.42,7.18));for(let ne of[-1,1])_e(Yt+ne*.64,te+Mt*.57,5800502,!1)}}}yield;for(let[O,{v:tt,uv:ft,rgb:Mt,index:Et}]of B){let R=new Ae;R.setAttribute("position",new ce(tt,3)),R.setAttribute("color",new ce(Mt,3)),R.setAttribute("uv",new ce(ft,2)),R.setIndex(Et),R.computeVertexNormals();let rt=new In({vertexColors:!0,map:O}),xt=new Ee(R,rt);xt.receiveShadow=!0,a.add(xt)}yield;for(let[O,{geo:tt,mat:ft,entries:Mt,shadows:Et}]of ct){let R=new ze(tt,ft,Mt.length);if(R.name="Scenery / "+O,Mt.forEach(([rt,xt],dt)=>{R.setMatrixAt(dt,rt),R.setColorAt(dt,xt)}),R.castShadow=Et,R.receiveShadow=O!=="ridges"&&O!=="contact",R.computeBoundingSphere(),O.includes("@")&&!O.startsWith("walk@")&&!O.startsWith("grass@")){let rt=new Ai;R.setMatrixAt=function(xt,dt){ze.prototype.setMatrixAt.call(this,xt,dt),(dt.elements[0]||dt.elements[1]||dt.elements[2])&&this.boundingSphere.union(rt.copy(tt.boundingSphere).applyMatrix4(dt))}}a.add(R)}return V}h(Lm,"buildStreetSteps");function Dm(i,t,e,n,s=!1){let r=[i.w,i.h,i.d],o=r.indexOf(Math.min(...r)),a=(o+1)%3,c=(o+2)%3,l=r[a],m=r[c],f=r[o],p=h(()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,"rand"),u=h((_,T)=>Math.max(-T,Math.min(T,_)),"clamp"),M=[u(t.getComponent(a),.47*l),u(t.getComponent(c),.47*m)],b=[[-l/2,-m/2],[l/2,-m/2],[l/2,m/2],[-l/2,m/2]],d=[],g=[],x=h((_,T,A)=>[_[0]+(T[0]-_[0])*A,_[1]+(T[1]-_[1])*A],"lerp");for(let _=0;_<4;_++){let T=b[_],A=b[(_+1)%4],E=s?1:e?3:2;for(let L=0;L<E;L++)d.push(x(T,A,L?(L+(p()-.5)*.74)/E:0))}function v(_,T=!1){let A=1/0,E=1/0,L=-1/0,P=-1/0,B=0,N=_.length;for(let ut=0;ut<N;ut++){let[lt,Y]=_[ut],nt=_[(ut+1)%N];A=Math.min(A,lt),L=Math.max(L,lt),E=Math.min(E,Y),P=Math.max(P,Y),B+=lt*nt[1]-Y*nt[0]}let U=B*.5*f;if(U<1e-10)return;let F=new j().setComponent(a,(A+L)/2).setComponent(c,(E+P)/2),k=[0,0,0];k[o]=f,k[a]=L-A,k[c]=P-E;let J=[],G=[],Q=[{xyz:J,cut:!1},{xyz:G,cut:!1}],ot=[0,0,0];for(let[ut,lt]of _)ot[a]=ut-F.getComponent(a),ot[c]=lt-F.getComponent(c),ot[o]=f*.5,J.push(...ot),ot[o]=-f*.5,G.unshift(...ot);for(let ut=0;ut<N;ut++){let lt=(ut+1)%N,Y=ut*3,nt=lt*3,ct=(N-ut-1)*3,V=(N-lt-1)*3,D=_[ut][0]===_[lt][0]&&Math.abs(_[ut][0])===l/2||_[ut][1]===_[lt][1]&&Math.abs(_[ut][1])===m/2;Q.push({cut:!D,xyz:[...G.slice(ct,ct+3),...G.slice(V,V+3),...J.slice(nt,nt+3),...J.slice(Y,Y+3)]})}g.push({w:k[0],h:k[1],d:k[2],offset:F,faces:Q,hull:J.concat(G),volume:U,rim:T})}h(v,"cell");let S=Math.min(.34,Math.min(l,m)*.33),w=e&&d.map((_,T)=>{let A=S*(.56+p()*.6+(T%3===1?.48:0));return x(M,_,Math.min(.87,A/Math.hypot(_[0]-M[0],_[1]-M[1])))}),y=Math.floor(p()*4);for(let _=0;_<d.length;_++){let T=(_+1)%d.length,A=d[_],E=d[T];if(e){let L=w[_],P=w[T];v([M,L,P]),(_+y)%4===0?(v([L,A,P]),v([A,E,P],!0)):v([L,A,E,P],!0)}else if(!s&&_%4===y){let L=x(M,A,.22+p()*.47),P=x(M,E,.16+p()*.55);v([M,L,P]),v([L,A,E,P])}else v([M,A,E])}return g}h(Dm,"splitPane");var Go=h(i=>"all(lessThan(abs(tint-vec3("+new jt(i).toArray().map(t=>t.toFixed(6)).join(",")+")),vec3(.0021)))","matches"),ed=`
uniform sampler2D muralAtlas;
float glazeLevel=0.;
float relief=0.;
vec3 firedSurface(vec3 base,vec3 tint,vec2 st,float height,float texel,vec4 wear) {
  bool teal=${Go(1337449)};
  bool red=${Go(9119287)};
  bool floorStone=${Go(12367272)};
  bool panel=${Go(14931644)};
  bool mural=${Go(16116955)};
  if(!(teal||red||floorStone||panel||mural))return base;
  // The mural uses local projection so each surviving triangle retains
  // exactly its portion of the art when the rest of the wall is removed.
  vec2 metres=st*1.50;
  if(mural)base=texture2D(muralAtlas,metres/vec2(6.72,3.16)).rgb*(.48+.56*texel);
  bool pier=teal||red;
  bool wainscot=panel&&height<1.08;
  bool glazed=pier||wainscot||mural;
  vec2 size=pier?vec2(.14533,.145):panel?vec2(1.049,1.0867):mural?vec2(6.72,3.16)*23./vec2(2048.,960.):vec2(.652,.612);
  vec2 uv=metres/size;
  if(mural)uv.y-=960./23.;
  vec2 footprint=max(fwidth(metres),vec2(.0001));
  float aa=max(.001,fwidth(height));
  if(pier||panel){
    float ed=panel?abs(height-1.05)-.030:min(abs(height-.405),abs(height-2.955))-.055;
    float stripe=1.-smoothstep(-aa*.5,aa*.5,ed);
    vec3 body=panel?mix(vec3(.007,.138,.141),tint,smoothstep(1.047,1.053,height)):tint;
    base=mix(body,vec3(1.,.345,.024),stripe)*(.68+.39*texel);
  }
  // Recessed grout with a bright return on the upper and left lips.
  // Limit coverage to the projected width as each cell becomes subpixel.
  vec2 centre=fract(uv)-.5;
  vec2 edge=size*(.5-abs(centre));
  float joint=(glazed?.0018:.0027)*(.84+.32*wear.b);
  vec2 reveal=clamp((joint-edge)/footprint+.5,0.,1.)*min(vec2(1.),2.*joint/footprint);
  vec2 lip=clamp((joint+.0023-edge)/footprint+.5,0.,1.)*min(vec2(1.),.005/footprint);
  float grout=max(reveal.x,reveal.y);
  float rim=dot(max(vec2(0.),lip-reveal),sign(centre)*vec2(-1.,1.));
  vec2 cell=floor(uv);
  float kiln=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))))-.5;
  base*=1.+kiln*(glazed?.161:.082)+.28*rim;
  base+=max(0.,rim)*vec3(.068,.075,.078);
  vec3 fill=glazed?vec3(.046,.049,.047):vec3(.094,.077,.062);
  base=mix(base,fill*(.78+.37*wear.r),.85*grout);
  glazeLevel=glazed?(1.-grout)*(.76+.24*kiln-.3*wear.a):.0;
  relief=.00038*rim-.0024*grout;
  return base;
}`,Um=`
  if(${Go(16776669)})totalEmissiveRadiance+=vec3(1.65,1.19,.76);
`;function Nm(){let i=document.createElement("canvas"),t=i.width=2048,e=i.height=960,n=i.getContext("2d"),s=new Nr(i);if(s.colorSpace=sn,s.anisotropy=8,!n.createLinearGradient)return s;let r=279113,o=h(()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,"rand"),a=h((f,...p)=>{n.fillStyle=f,n.fillRect(...p)},"rect"),c=h((f,...p)=>{n.fillStyle=f,n.beginPath(),n.moveTo(p[0],p[1]);for(let u=2;u<p.length;u+=2)n.lineTo(p[u],p[u+1]);n.closePath(),n.fill()},"poly"),l=h((f,p,u,M)=>{n.fillStyle=f,n.beginPath(),n.arc(p,u,M,0,Math.PI*2),n.fill()},"disk"),m=h((f,p,u,M)=>{let b=n.createLinearGradient(0,u,0,M);return b.addColorStop(0,f),b.addColorStop(1,p),b},"gradient");a("#7e2638",0,0,t,e),a("#123743",0,0,t,812),a("#efae43",0,65,t,16),a("#efae43",0,787,t,10),a(m("#54a8b6","#ffdf9a",89,510),0,90,t,682),l("#ffd36b",1290,374,223),l("#fa9d38",1290,374,201);for(let f=0;f<20;f++)a("#fff0c276",400+o()*1100,155+o()*257,20+o()*219,4+o()*9);for(let f=0;f<3;f++)for(let p=-50;p<t;p+=150){let u=365+51*f+o()*53-135*Math.abs(p-1190)/1190;c(["#6d9e9d","#397d83","#225a66"][f],p-270,534,p,u,p+105,u+33,p+310,534)}a(m("#178d96","#0a3449",490,776),0,490,t,286);for(let f=0;f<360;f++){let p=o()*t,u=o()*281+490;a(Math.abs(p-1250)<o()*220+50?"#ffe799ae":o()<.57?"#6dcaba80":"#16324c70",p,u,13+o()*99,2+o()*6)}c("#f36d39",389,517,1073,517,1017,560,460,560),c("#122a3c",335,441,763,441,1165,391,1080,525,408,525),c("#f7e2b8",451,441,451,357,874,357,874,427,763,441),a("#fdf0c8",540,308,255,54);for(let f=466;f<857;f+=33)a("#1c4d59",f,370,20,26);for(let f=553;f<787;f+=33)a("#163551",f,320,19,21);for(let f of[562,674])c("#c64131",f,308,f-20,231,f+44,231,f+63,308),c("#162e43",f-20,231,f-25,209,f+39,209,f+44,231);for(let f=482;f<1040;f+=39)l("#ffc14b",f,467,7);c("#ecf5d5",947,563,1178,488,1121,538,1492,549,1282,565),c("#82d1bf",44,585,494,541,621,567,794,578);for(let[f,p,u]of[[1505,228,60],[1645,268,40],[1434,307,32],[237,194,51]])c("#123341",f-u,p,f-u*.55,p+2,f,p+u*.28,f+u*.62,p-u*.19,f+u,p-u*.14,f+u*.5,p,f,p+u*.55);for(let f=0;f<t;f+=23)for(let p=0;p<e;p+=23)a(o()>.5?"rgba(245,221,177,"+o()*.157+")":"rgba(12,35,41,"+o()*.127+")",f,p,23,23),a("#251f246c",f,p,1.6,23),a("#251f2473",f,p,23,1.6),a("#ffffea59",f+2,p+2,1,20),a("#ffffea42",f+2,p+2,20,1),o()<.15&&a("#2520236a",f+o()*21,p+o()*21,1+o()*2,1+o()*2);return s}h(Nm,"muralTexture");var Vi=h(i=>i-Math.floor(i),"fract"),Fm=h(i=>i*i*(3-2*i),"smooth");function ns(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}h(ns,"hash");function Ce(i,t,e,n=e){let s=Vi(i)*e,r=Vi(t)*n,o=s|0,a=r|0,c=Fm(s-o),l=Fm(r-a),m=(o+1)%e,f=(a+1)%n;return(1-l)*((1-c)*ns(o,a)+c*ns(m,a))+l*((1-c)*ns(o,f)+c*ns(m,f))}h(Ce,"noise");var Bi=h(i=>Math.min(1,Math.max(0,i)),"clamp");function nd(i,t,e,n,s=!0){let r=new Tn(new Uint8Array(i.buffer),t,t);return s&&(r.colorSpace=sn),r.wrapS=r.wrapT=dn,r.magFilter=We,r.minFilter=cn,r.generateMipmaps=!0,r.repeat.set(1/e,1/n),r.anisotropy=2,r.needsUpdate=!0,r}h(nd,"tile");function*ms(i,t,e,n){let s=new Uint8ClampedArray(i*i*4);for(let r=0;r<i;r++)for(let o=0;o<i;o++){o===0&&r%32===0&&(yield);let a=(o+r*i)*4,c=n((o+.5)/i,(r+.5)/i,ns(o,r)-.5);s[a]=s[a+1]=s[a+2]=c,s[a+3]=255}return nd(s,i,t,e)}h(ms,"texture");function*P_(){let t=new Uint8ClampedArray(1048576);for(let e=0;e<512;e++)for(let n=0;n<512;n++){n===0&&e%32===0&&(yield);let s=(n+e*512)*4,r=(n+.5)/512,o=(e+.5)/512,a=ns(n,e)-.5,c=Ce(r,o,5,4),l=Ce(r+.3,o,13,12),m=Ce(r,o,171,146),f=Ce(r+.1,o,47,34),p=m*.58+f*.42+a*.36,u=r+.005*(l-.5)+.001*(m-.5),M=Ce(u,o,57,5),b=Ce(u,o,251,8),d=.46*c+.31*l+.23*p,g=.47*M+.32*b+.21*p;t[s]=255*Bi((d-.31)*2.5),t[s+1]=255*Bi((g-.54)*3.45),t[s+2]=255*Bi((.49*p+.36*f+.15*l-.45)*2.7),t[s+3]=255*Bi((.35*l+.28*m+.27*f+.1*b+.11*a-.62)*6)}return nd(t,512,1,1,!1)}h(P_,"weatherMap");function*I_(){let t=new Uint8ClampedArray(1048576);for(let e=0;e<512;e++)for(let n=0;n<512;n++){n===0&&e%32===0&&(yield);let s=(n+e*512)*4,r=(n+.5)/512,o=(e+.5)/512,a=ns(n,e)-.5,c=Ce(r,o,114,137),l=Ce(r,o,42,49),m=Ce(r+.3,o,16,13),f=o*16,p=f|0,u=Vi(f),M=(c-.53)*.057+.025*a,b=Bi((c*.6+l*.4+a*.14-.67)*5),d=Math.max(.026,.049+M+.065*b),g=152+l*44+c*27+m*23+a*39-67*b-(a<-.46?23:0);for(let x=0;x<2;x++){let v=r*8+(x?0:p%2*.5),S=Vi(v),w=Math.min(Math.min(S,1-S)*(x?1.38:2.75),u,1-u),y=w<d,_=u>.78&&u<.94?13:0,T=w<d+.047?u<.33||S>.81?-42:15:0;t[s+x*2]=y?139+l*46+a*30+(u>.84?23:0):g+ns((v|0)%8,p)*42+T+_,t[s+x*2+1]=y?0:255}}return nd(t,512,1.76,1.28)}h(I_,"masonryMap");function L_(){let i=[];for(let n=0;n<6;n++){let s=document.createElement("canvas");s.width=s.height=192;let r=s.getContext("2d"),o=r.createImageData(192,192),a=o.data;for(let c=0;c<36864;c++){let l=(c%192+.5)*2/192-1,m=((c/192|0)+.5)*2/192-1,f=-(n===0?1:n===1?-1:n===5?-l:l),p=n===2?1:n===3?-1:-m,u=n===0?-l:n===1?l:n===2?m:n===3?-m:n===4?1:-1,M=Math.sqrt(f*f+p*p+u*u),b=Vi(Math.atan2(f,u)/(2*Math.PI)),d=p/M,g=Bi((-17*f+33*p-51*u)/(63.1*M)),x=1-Math.max(d,0),v=x*x,S=g**8,y=Bi((Ce(b,d,15,5)*.63+Ce(b,d,71,13)*.25+Ce(b,d,233,62)*.12-.46)*5)*(1-v),_=52+158*v+160*y+114*S,T=104+122*v+122*y+87*S,A=154+86*v+86*y+59*S,E=b*47,L=E|0,P=ns(L,0),B=Vi(E),N=.031+.18*P**3+.026*Ce(b,d,10,3);if(d<N){let F=Vi(B*7)>.25&&Vi(d*51)>.32?32+ns(L*7+(B*7|0),51*d|0)*56:0,k=B<.29?12:0,J=45+F+k+25*P;_=J*.82,T=J,A=J*1.15}if(d<.014+.041*Ce(b,d,87,32)){let U=22+Ce(b,d,520,71)*38;_=U*.68,T=U,A=U*.85}if(d<-.044){let U=40+Ce(b,d,32,15)*21+S*52+(d<-.18?21:0);_=U,T=U*1.05,A=U*1.07}a[c*4]=Math.min(255,_),a[c*4+1]=Math.min(255,T),a[c*4+2]=Math.min(255,A),a[c*4+3]=255}r.putImageData(o,0,0),i.push(s)}let e=new Ur(i);return e.colorSpace=sn,e.needsUpdate=!0,e}h(L_,"probe");function id(i,t,e){return`
    #ifdef USE_ENVMAP
      vec3 eyeDir=normalize(vViewPosition);
      vec3 reflected=reflect(-eyeDir,normal);
      vec3 direction=transformNormalByInverseViewMatrix(reflected,viewMatrix);
      vec3 harbor=textureCube(envMap,envMapRotation*direction).rgb;
      float cosTheta=abs(dot(eyeDir,normal));
      float grazing=1.-cosTheta;
      float fresnel=.19+.62*grazing*grazing*grazing;
      float dustFilm=clamp(${i},0.,1.);
      float fractureEdge=${e};
      float rimLight=${t};
      float glint=0.;
      #if NUM_DIR_LIGHTS > 0
        glint=pow(max(dot(reflected,directionalLights[0].direction),0.),143.);
      #endif
      float scatter=.28+.23*rimLight+.51*fractureEdge+.2*dustFilm;
      diffuseColor.a=min(.98,scatter+fresnel+.47*glint);
      outgoingLight=(outgoingLight*vec3(.54,.63,.68)*scatter+harbor*vec3(.84,.96,1.)*fresnel)/diffuseColor.a;
      outgoingLight+=vec3(.21,.49,.63)*fractureEdge+vec3(2.5,2.13,1.8)*glint;
    #endif
  `}h(id,"glazing");var D_=`
  bool alongX=dim.x>=dim.z;
  bool bed=abs(normal.y)>.5;
  bool header=!bed && (alongX?abs(normal.x)>.5:abs(normal.z)>.5);
  vec3 f=panelPosition+.5;
  float columns=max(1.,floor(max(dim.x,dim.z)/.22+.5));
  float headers=max(1.,floor(min(dim.x,dim.z)/.11+.5));
  float rows=max(1.,floor(dim.y/.08+.5));
  float wide=alongX?f.x:f.z;
  float thin=alongX?f.z:f.x;
  vec2 cells=vec2(header?thin*headers:wide*columns,bed?thin*headers:f.y*rows);
  if(bed)cells.x+=.5*mod(clamp(floor(f.y*rows+.5)-step(0.,normal.y),0.,rows-1.),2.);
  vAligned=(header||bed)?1.:0.;
  vMapUv=cells/vec2(8.,16.);
`,U_=`
  // The rest-space projection prevents projected damp marks from sliding over
  // detached panels. Changing the camera's instance packing never changes them.
  vec3 source=restOrigin+panelPosition*dim;
  bool flatFace=abs(normal.y)>.5;
  vec2 facade=vec2(abs(normal.x)>.5?source.z:source.x,flatFace?source.z:source.y);
  vec2 offset=abs(normal.x)>.5?vec2(restOrigin.x,0.):vec2(restOrigin.z,0.);
  if(flatFace)offset=vec2(0.,restOrigin.y);
  vWeather=vec3(facade*vec2(.237,.307)+offset*.173,source.y);
`,N_=`
  #ifdef COURSE_UNIT
    vec3 cell=dim;
    #ifdef LOOSE_UNIT
      cell+=vec3(.004);
    #endif
    panelPosition=(cellOffset+clamp(position,-.5,.5)*cell)/wallSize;
    dim=wallSize;
    vec3 f0=panelPosition+.5;
    vec2 outerUV=abs(normal.y)>.5?vec2(f0.x,normal.y>0.?1.-f0.z:f0.z):
      abs(normal.x)>.5?vec2(normal.x>0.?1.-f0.z:f0.z,f0.y):vec2(normal.z>0.?f0.x:1.-f0.x,f0.y);
    vec2 panelSpan=vec2(abs(normal.x)>.5?dim.z:dim.x,abs(normal.y)>.5?dim.z:dim.y);
    float plane=abs(normal.y)>.5?panelPosition.y:(abs(normal.x)>.5?panelPosition.x:panelPosition.z);
    vSection=1.-step(.4998,abs(plane));
    if(vSection<.5) vEdgeMetres=vec4(outerUV,1.-outerUV)*panelSpan.xyxy;
  #endif
`;function Hh(i){let e=Object.keys(i).map((n,s)=>["wood","siding","metal","concrete","plaster","paint","roof"].includes(n)?"if(kind=="+s+".) {"+Om(n)+"}":"").join(`
`);return`
 ${ed}
 uniform sampler2D weatherAtlas;
 vec3 oldSurface(vec3 base,float kind,float texel,vec3 at,vec2 coatingUV,vec3 tint){
  vec3 vWeather=at;
  vec4 sampledDiffuseColor=vec4(texel);
  vec4 diffuseColor=vec4(base,1.);
  vec4 wear=texture2D(weatherAtlas,at.xy);
  float blotch=smoothstep(.45,.98,wear.r);
  float trickle=wear.g*(.42+.76*wear.r);
  float groundDirt=1.-smoothstep(.04,.67,at.z+.39*(.5-wear.r)-.18*wear.b);
  float nearEdge=0.;
  float salt=wear.a*(.34+.64*wear.r);
  ${e}
  float soil=clamp(.39*blotch+.33*trickle+.47*groundDirt,0.,.84);
  return diffuseColor.rgb*(vec3(1.065)-soil*vec3(.97,1.015,1.102));
 }`}h(Hh,"remainingFinish");function Om(i){switch(i){case"wood":return`
      diffuseColor.gb*=vec2(.77,.55)+vec2(.26,.48)*sampledDiffuseColor.r;
      diffuseColor.rgb+=vec3(.11,.09,.054)*salt;
    `;case"paint":case"siding":return`
      float peel=smoothstep(.76,.94,wear.b+.42*nearEdge+.22*wear.a+.10*trickle);
      peel=max(peel,1.-smoothstep(.19,.33,sampledDiffuseColor.r));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.196,.094)*(.53+.53*wear.r),peel*.84);
      diffuseColor.rgb*=1.-.35*trickle;
      diffuseColor.rgb+=vec3(.096,.082,.057)*salt;
    `;case"metal":return`
      // Rust blooms at wet edges and runs in streaks onto the finish.
      float metalWear=wear.b+.41*nearEdge+.22*trickle;
      float oxide=smoothstep(.74,.98,metalWear);
      float stain=smoothstep(.51,.83,metalWear)*trickle;
      diffuseColor.rgb*=1.-vec3(.07,.25,.37)*stain;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.21,.073,.024)*(.41+.69*wear.r),oxide*.86);
    `;case"concrete":case"brick":case"plaster":return`
      ${i==="concrete"?"diffuseColor.rgb=firedSurface(diffuseColor.rgb,tint,coatingUV,vWeather.z,sampledDiffuseColor.r,wear);":""}
      float tide=groundDirt*(1.-groundDirt)*wear.a*wear.b;
      diffuseColor.rgb+=vec3(.18,.16,.123)*salt*(.33+groundDirt)+vec3(.17,.15,.128)*tide;
      diffuseColor.rgb*=1.-vec3(.18,.071,.24)*groundDirt*wear.b;
    `;case"roof":return`
      diffuseColor.rgb+=vec3(.05,.059,.018)*smoothstep(.55,.94,wear.r)*wear.b;
      diffuseColor.rgb*=1.-.24*trickle;
    `;case"glass":return`
      diffuseColor.rgb+=vec3(.11,.15,.17)*seam+vec3(.06,.05,.029)*trickle;
      diffuseColor.a=min(.97,diffuseColor.a+.16*trickle);
    `;default:return""}}h(Om,"finish");var sd=`
  uniform sampler2D plankMap;
  vec3 plankFinish(vec3 base,vec2 st){
    float row=floor(st.y),t=fract(st.y);
    // Quantize to the same 8-bit tint stored on loose pieces. Otherwise
    // adjacent floor panels would all start at the exact same knot.
    float panel=floor(base.r*255.+.5);
    vec3 seed=fract((row+1.+panel)*vec3(.618034,.754878,.414214));
    vec2 uv0=st*vec2(.5263158,.3203125);
    float grain=textureGrad(plankMap,uv0+seed.xy,dFdx(uv0),dFdy(uv0)).r;
    vec3 wood=base*grain*mix(vec3(.83,.72,.66),vec3(1.13,1.18,1.23),seed.z);
    wood.gb*=vec2(.77,.55)+vec2(.26,.48)*grain;
    vec2 px=max(vec2(.0001),fwidth(st)*vec2(1.,.205));
    float edge=min(t,1.-t)*.205;
    float bevel=clamp((.0055-edge)/px.y+.5,0.,1.)*min(1.,.011/px.y);
    float gap=clamp((.002-edge)/px.y+.5,0.,1.)*min(1.,.004/px.y);
    float dirt=(1.-smoothstep(.001,.022,edge))*(.31-.18*grain);
    wood*=max(.045,1.-dirt-.82*gap);
    wood+=vec3(.12,.089,.054)*step(.5,t)*bevel*(1.-gap);
    // Paired, recessed nail heads with a dark rim and a worn highlight.
    float nailX=fract((st.x+.21+.013*seed.x)/.48)-.5;
    vec2 pin=vec2(.48*nailX,edge-.022-.008*seed.y);
    float d=length(pin),aa=max(px.x,px.y);
    float mask=clamp((.006-d)/aa+.5,0.,1.)*min(1.,.012/aa);
    float glint=clamp((.0038-length(pin+vec2(.0006,.001)))/aa+.5,0.,1.);
    return mix(wood,vec3(.029,.018,.011)+vec3(.24,.20,.15)*glint,mask);
  }
`;function F_(i,t,e,n={}){let s=new ts({map:t,specular:592137,shininess:6,...n});s.name=i,s.customProgramCacheKey=()=>"weathered-"+i;let r=["wood","metal","paint"].includes(i),o=i==="brick",a=i==="clay",c=i==="wood",l=!a&&i!=="fabric"&&i!=="leaf";s.weatherMap=l?e:null;let m={brick:7,clay:3,plaster:12,roof:7,concrete:14,glass:9,siding:5,paint:5}[i]||6,f=i==="concrete",p=i==="paint";return f&&(s.muralAtlas=Nm()),s.onBeforeCompile=u=>{f&&rl(u,{concrete:s});let M=`varying vec4 vEdgeMetres;
`+(o?`varying float vAligned;
#ifdef COURSE_UNIT
 varying float vSection;
#endif
`:"")+(l?`varying vec3 vWeather;
`:"")+(c?`varying vec2 vPlank;
`:"");l&&(u.uniforms.weatherAtlas={value:e}),c&&(u.uniforms.plankMap={value:t}),u.vertexShader=M+(c?`attribute float boardCount;
`:"")+(o?`#ifdef COURSE_UNIT
 attribute vec3 cellOffset, wallSize;
#endif
`:"")+(l?`attribute vec3 restOrigin;
`:"")+u.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      ${c?"vPlank=vec2(-1.);":""}
      #ifdef USE_INSTANCING
        vec3 dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec2 span=vec2(abs(normal.x)>.5 ? dim.z:dim.x,abs(normal.y)>.5 ? dim.z:dim.y);
        vec2 local=(vec2(abs(normal.x)>.5?position.z:position.x,abs(normal.y)>.5?position.z:position.y)+.5)*span;
        vEdgeMetres=vec4(uv,1.-uv)*span.xyxy;
        ${r?"if(span.y>span.x) local=local.yx;":i==="roof"?"if(abs(normal.y)>.5) local=local.yx;":""}
        vMapUv=(mapTransform * vec3(local,1.)).xy;
        ${c?`
          if(boardCount>.5 && abs(normal.y)>.5){
            // Prevent a rotating square panel from flipping grain direction.
            vec2 along=dim.z>dim.x+.00001?position.zx:position.xz;
            vPlank=(along+.5)*vec2(max(dim.x,dim.z),boardCount);
          }
        `:""}
        vec3 panelPosition=position;
        ${o?N_+D_:""}
        ${a?"vMapUv=(mapTransform*vec3(uv*span,1.)).xy;":""}
        ${l?U_:""}
      #else
        vEdgeMetres=vec4(1.);
        ${o?"vAligned=0.;":""}
        ${l?"vWeather=vec3(uv,1.);":""}
      #endif
    `),c&&(u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
      vec4 sampledDiffuseColor=vec4(1.);
      if(vPlank.x<0.) {
        sampledDiffuseColor=texture2D(map,vMapUv);
        diffuseColor*=sampledDiffuseColor;
      }
    `)),o&&(u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
      vec4 tile=texture2D(map,vMapUv);
      vec2 bond=mix(tile.rg,tile.ba,vAligned);
      diffuseColor.rgb*=bond.x;
    `)),u.fragmentShader=M+(f?ed:"")+(c?sd:"")+(l?`uniform sampler2D weatherAtlas;
`:"")+u.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${f||p?`
        vec3 tint=diffuse;
        #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
          tint*=vColor.rgb;
        #endif
        ${f?"vec2 coatingUV=vMapUv;":Um}
      `:""}
      ${c?"if(vPlank.x>=0.) {diffuseColor.rgb=plankFinish(diffuseColor.rgb,vPlank);} else {":""}
      ${o?"diffuseColor.rgb=mix(vec3(.56,.5,.413)*bond.x,diffuseColor.rgb,bond.y);":""}
      vec2 px=max(vec2(.0001),fwidth(vEdgeMetres.xy));
      vec2 band=vec2(${(m/1e3).toFixed(3)})+px*.57;
      vec4 bevel=clamp((band.xyxy-vEdgeMetres)/px.xyxy,0.,1.);
      bevel*=min(vec2(1.),${(m/600).toFixed(4)}/px).xyxy;
      float top=max(bevel.x,bevel.w);
      float bottom=max(bevel.y,bevel.z);
      vec2 rim=min(vEdgeMetres.xy,vEdgeMetres.zw);
      float seam=1.-smoothstep(.0,${(m/180).toFixed(4)},min(rim.x,rim.y));
      diffuseColor.rgb*=1.-.17*seam-.23*bottom+.27*top;
      diffuseColor.rgb+=vec3(1.,.93,.82)*(.047*top);
      ${l?`
        vec4 wear=texture2D(weatherAtlas,vWeather.xy);
        float blotch=smoothstep(.45,.98,wear.r);
        float trickle=wear.g*(.42+.76*wear.r);
        float groundDirt=1.-smoothstep(.04,.67,vWeather.z+.39*(.5-wear.r)-.18*wear.b);
        float nearEdge=seam*(.44+.73*wear.b);
        float salt=wear.a*(.34+.64*wear.r);
        ${Om(i)}
        #ifdef COURSE_UNIT
          // An exposed return keeps a little of the pale mortar bed.
          float scuff=smoothstep(.38,.92,wear.b+.2*wear.a);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.405,.281)*(.43+.52*bond.x),vSection*(.095+.29*scuff));
        #endif
        float soil=clamp(.39*blotch+.33*trickle+.47*groundDirt+.18*nearEdge,0.,.84);
        diffuseColor.rgb*=vec3(1.065)-soil*vec3(.97,1.015,1.102);
      `:""}
      ${a?`
        float chip=seam*(1.-smoothstep(.28,.72,sampledDiffuseColor.r));
        diffuseColor.rgb+=vec3(.12,.063,.039)*chip;
        float traces=(1.-smoothstep(.001,.0055,min(rim.x,rim.y)))*smoothstep(.45,.84,sampledDiffuseColor.r);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.225,.181),.58*traces);
      `:""}
      ${c?"}":""}
    `),i==="glass"&&(u.fragmentShader=u.fragmentShader.replace("#include <envmap_fragment>",id("trickle+.12*wear.a","seam","0.")));let b={concrete:3.1,brick:2.9,clay:1.6,metal:.7,wood:1.2,paint:.65,siding:1.2,plaster:1.8}[i];b&&(u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      float heightField=${o?"bond.x+.58*bond.y":"sampledDiffuseColor.r"}*${b*.001}${f?"+relief":""};
      vec3 dX=-dFdx(vViewPosition),dY=-dFdy(vViewPosition);
      vec3 cX=cross(dY,normal),cY=cross(normal,dX);
      float area=dot(dX,cX);
      vec3 gradient=(dFdx(heightField)*cX+dFdy(heightField)*cY)*sign(area)/max(.00000001,abs(area));
      normal=normalize(normal-clamp(gradient,-.34,.34));
    `))},s}h(F_,"surface");function*km(){let i=yield*P_(),t=h((u,M,b)=>F_(u,M,i,b),"build"),e=yield*ms(512,1.9,.64,(u,M,b)=>{let d=(u<.5?u-.228:u-.77)*2.15,g=M-(u<.5?.635:.31),x=d*d+g*g,v=Math.max(0,1-x*18),S=Ce(u,M,4,6),w=M+.028*S+.005*Ce(u,M,8,21)-g*v*v*.84,y=Ce(u,w,9,164),_=Ce(u,w,3,21),T=Vi(w*39+_*1.72+Ce(u,w,6,12)*.39),A=x<.007?Math.max(0,1-x*144)*(68+42*Math.cos(Math.sqrt(x)*300+S*4)):0,E=Bi((.48*_+.52*y-.7)*7);return 177+35*S+46*_+39*y-65*T**6+b*26-A-(y<.112?37:0)-(T<.1?E*103:0)}),n=yield*I_(),s=yield*ms(256,.42,.26,(u,M,b)=>{let d=Ce(u,M,25,32),g=Ce(u,M,6,8),x=Ce(u,M,91,76),v=Bi((.55*d+.45*x+.13*b-.66)*6);return 176+g*41+d*18+x*39+b*37-v*73-(b<-.447?36:0)}),r=yield*ms(512,2.1,1.36,(u,M,b)=>{let d=M*8,g=u*7+(d|0)%2*.5,x=Vi(d),v=Vi(g),S=ns((g|0)%7,d|0),w=Ce(u,M,44,33),y=.038*w+.018*b;return 176+S*58+b*61+w*39-(v<.016+y?105:0)-119*x**5+(x<.021+y?32:0)-(w+.21*b<.15?64:0)}),o=yield*ms(256,1.5,1.5,(u,M,b)=>{let d=Ce(u,M,7),g=Ce(u,M,93),x=Ce(u,M,36),S=Math.abs(.68*d+.32*x-.37+.074*(g-.5))<.011&&x<.51?64:0;return 176+48*d+22*x+24*g+b*43-(b<-.462?43:0)-(g<.18?67:g<.225?-17:0)-S}),a=yield*ms(256,1.32,.76,(u,M,b)=>{let d=Ce(u,M,6,7),g=Ce(u,M,7,101),x=Ce(u,M,3,205),v=d*.57+x*.34+g*.09+b*.09;return(v<.19?101:v<.214?224:208)+27*d+23*g+12*x+b*18-(d>.705&&x<.13?66:0)}),c=yield*ms(128,.25,.25,(u,M,b)=>211+20*Math.cos(u*201.062)+16*Math.sin(M*201.062)+b*26+Ce(u,M,9)*13),l=yield*ms(512,1.6,1.536,(u,M,b)=>{let d=Vi(M*8),g=Ce(u,M+.006*Ce(u,M,5,13),5,189),x=Ce(u,M,110,8),v=Ce(u,M,6,9),S=Bi((.3-x)*4)*Bi(1.45*d+.72*v-.72),w=Bi((g*.52+x*.21+v*.27+.14*b-.78)*14);return 204+32*g+21*v+12*x+b*16-95*d**8+(d<.056?26:0)-S*58-w*99}),m=yield*ms(128,.5,.5,(u,M,b)=>{let d=Ce(u,M,3,111),g=Ce(u,M,7,4);return 189+42*d+b*23+g*34-(d<.14&&g<.43?56:0)}),f=yield*ms(256,1.25,1.25,(u,M,b)=>{let d=Ce(u,M,5),g=Ce(u,M,82);return 207+23*d+19*Ce(u,M,28)+17*g+b*29-(g<.09&&d<.42?61:0)}),p=yield*ms(128,1,1,(u,M,b)=>228+Ce(u,M,48,2)*22+b*6+Ce(u,M,13,3)*11);return{wood:t("wood",e),siding:t("siding",l),brick:t("brick",n),clay:t("clay",s),concrete:t("concrete",o),roof:t("roof",r),paint:t("paint",a,{specular:1184274,shininess:21}),metal:t("metal",m,{specular:6513766,shininess:38}),glass:t("glass",p,{specular:14540253,shininess:105,envMap:L_(),combine:Oc,reflectivity:.52,transparent:!0,opacity:.76,depthWrite:!1}),fabric:t("fabric",c),plaster:t("plaster",f),leaf:t("leaf",o,{specular:855309})}}h(km,"materialSteps");function rl(i,t){i.uniforms.muralAtlas={value:t.concrete?.muralAtlas??null},i.fragmentShader=i.fragmentShader.replace("#include <lights_phong_fragment>",`
    #include <lights_phong_fragment>
    material.specularColor+=glazeLevel*vec3(.18,.19,.2);
    material.specularShininess+=glazeLevel*53.;
  `)}h(rl,"finishUniforms");var gs,Wh=h(i=>Math.max(0,Math.min(i,1)),"unit");function O_(){if(gs)return gs;let i=256,t=16,e=i/t,n=new Uint8Array(i*i*4),s=72971,r=h(()=>((s=Math.imul(s,1664525)+1013904223)>>>0)/4294967296,"rand"),o=Array.from({length:t*t},()=>({x:.08+.84*r(),y:.08+.84*r(),tint:r(),value:r(),lift:r(),dx:r()-.5,dy:r()-.5}));for(let a=0;a<i;a++)for(let c=0;c<i;c++){let l=9,m=9,f,p,u,M=(r()-.5)*.078,b=(r()-.5)*.078,d=(c+.5)/e+b,g=(a+.5)/e+M;for(let T=(a>>4)-1;T<=(a>>4)+1;T++)for(let A=(c>>4)-1;A<=(c>>4)+1;A++){let E=o[(T&15)*t+(A&15)],L=d-A-E.x,P=g-T-E.y,B=L*L+P*P;B<l?(m=l,l=B,f=E,p=L,u=P):m=Math.min(m,B)}let x=Math.sqrt(m)-Math.sqrt(l),v=Wh((x-.037)*7),S=r()-.5,w=p*f.dx+u*f.dy,y=S<-.464?-.28:S>.473?.18:0,_=(a*i+c)*4;n[_]=255*Wh(.21+v*(.11+.44*f.value+.28*w)+S*.22+y),n[_+1]=255*Wh(.15+v*(.19+.33*f.lift+.47*w)+S*.11+y*.32),n[_+2]=255*f.tint,n[_+3]=255*Wh(x)}return gs=new Tn(n,i,i),gs.wrapS=gs.wrapT=dn,gs.magFilter=We,gs.minFilter=cn,gs.generateMipmaps=!0,gs.needsUpdate=!0,gs}h(O_,"gravelAtlas");var k_=`
 uniform sampler2D gravelMap;
 float chipHeight=0.,burnish=0.;
 // New faces expose the substrate. Centimetre pores in fired clay have a
 // red body with pale inclusions, gypsum has much finer chalky pinholes.
 vec3 coreFinish(vec3 tint,vec2 st,bool clay){
   vec4 gritCell=texture2D(gravelMap,st*(clay?5.8:12.4));
   float pores=(1.-smoothstep(.04,.29,gritCell.r))*smoothstep(.48,.74,gritCell.b);
   float lime=smoothstep(.78,1.,gritCell.b)*smoothstep(.21,.8,gritCell.a);
   chipHeight+=(gritCell.g-.45-pores*.63)*(clay?.0036:.0017);
   vec3 dustColor=mix(tint,vec3(.85,.78,.66),lime*(clay?.68:.2));
   return dustColor*(.58+.84*gritCell.r-.39*pores);
 }
 vec3 aggregateFinish(vec2 pt,float weight){
   vec4 rock=texture2D(gravelMap,pt*2.45);
   vec4 sand=texture2D(gravelMap,mat2(5.9,4.6,-4.6,5.9)*pt);
   float cavity=smoothstep(.018,.14,rock.a+.095*(sand.r-.5));
   vec3 grain=mix(vec3(.73,.79,.89),vec3(1.13,1.025,.88),rock.b);
   float albedo=(.14+.86*rock.r)*(.26+.74*sand.r)*(.44+.56*cavity);
   chipHeight+=weight*(.008*(rock.g-.5)+.0025*(sand.g-.5));
   // Small specular facets, darker seams and a thin dust line where
   // individual stones part from the binder.
   float facet=smoothstep(.48,.86,rock.g)*cavity;
   burnish=max(burnish,.19*facet*weight);
   float paste=(1.-abs(2.*cavity-1.))*sand.r;
   return grain*(albedo+.111*paste+.068*facet);
 }`;function Xh(i){i.uniforms.gravelMap={value:O_()},i.fragmentShader=k_+`
`+i.fragmentShader.replace("#include <lights_phong_fragment>",`
   #include <lights_phong_fragment>
   material.specularColor+=burnish*vec3(.38,.402,.43);
   material.specularShininess+=burnish*55.;
 `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec2 chipSlope=vec2(dFdx(chipHeight),dFdy(chipHeight));
   vec3 chipDx=dFdx(-vViewPosition),chipDy=dFdy(-vViewPosition);
   if(chipHeight!=0.){
     vec3 a=cross(chipDy,normal),b=cross(normal,chipDx);
     float denom=dot(chipDx,a);
     vec3 slope=(chipSlope.x*a+chipSlope.y*b)*sign(denom)/max(1.e-10,abs(denom));
     normal=normalize(normal-slope*inversesqrt(1.+dot(slope,slope)));
   }
 `)}h(Xh,"stoneFinish");var rd=h((i,t,e)=>Math.min(e,Math.max(t,i)),"clamp"),z_=h((i,t,e)=>{let n=Math.sin(i*131.27+t*318.15+e*291.78)*4817.07;return n-Math.floor(n)},"noise"),qh=h(i=>4*Math.abs(i-Math.floor(i)-.5)-1,"ridge");function B_(i,t,e){let n=qh(3.39*i+4.17*t-1.63*e+.43),s=qh(5.31*e-3.07*i+1.61*t+.69),r=qh(8.16*i-3.23*t+9.29*e+.15*n),o=qh(4.38*i+9.67*t-4.93*e+.17*s);return rd(.26*n+.25*s+.21*r+.17*o,-.5,.5)}h(B_,"concreteGrain");function od(i,t,e,n,s=i.slice()){let r=e==="metal",o=e==="concrete"||e==="plaster";s[0]=i[0],s[1]=i[1],s[2]=i[2];for(let a of n){let c=i[0]-a[0],l=i[1]-a[1],m=i[2]-a[2],f=a[3],p=a[4],u=a[5],M=i[f]-a[f],b=r&&t[f]<p*.72,d=c*c+l*l+m*m-(b?M*M:0);if(d>=p*p)continue;let g=Math.sqrt(Math.max(0,d))/p;if(g>=1)continue;let x=a[f]>0?1:-1,v;if(r){let w=Math.atan2(i[(f+1)%3]-a[(f+1)%3],i[(f+2)%3]-a[(f+2)%3]),y=Math.sin(5*w+.8)+.57*Math.sin(9*w-g*4),_=rd(g+y*.077*Math.sin(Math.PI*g),0,1);v=.38*Math.pow(1-_*_,3.4)-.058*Math.exp(-Math.pow((_-.77)*8.4,2))}else{let w=e==="concrete"?B_(i[0],i[1],i[2]):z_(i[0],i[1],i[2])-.5,y=rd(1-g*1.47+w*.34,0,1);v=(o?.38:.18)*Math.pow(y,.68)}let S=p*u*v;if(!b){let w=t[f]*.44-x*(i[f]-s[f]);S=Math.min(S,Math.max(0,w)*.72)}s[f]-=x*S}return s}h(od,"dentPoint");function ad(i,t,e){return i.map((n,s)=>{let r=[];for(let a of t){let c=a[4]*1.07;for(let l=-e;l<=e;l++){let m=a[s]+c*(l+.013*(s+1))/e;m>-.5*n+.003&&m<.5*n-.003&&r.push(m)}}r.sort((a,c)=>a-c);let o=[-n*.5];for(let a of r)a-o.at(-1)>.011&&o.push(a);return o.push(n*.5),o})}h(ad,"dentSamples");function zm(i,t,e=12,n=!1){let s=[i.w,i.h,i.d],r=ad(s,t,e),o=0,a=0;for(let x=0;x<3;x++){let v=r[x].length,S=r[(x+1)%3].length;o+=2*v*S,a+=12*(v-1)*(S-1)}let c=new Float32Array(o*3),l=n?null:new Float32Array(o*3),m=n?null:new Float32Array(o*2),f=n||o>65535?new Uint32Array(a):new Uint16Array(a),p=[0,0,0],u=[0,0,0],M=i.mat==="metal"||i.mat==="wood"||i.mat==="paint",b=0,d=0;for(let x=0;x<3;x++)for(let v=-1;v<=1;v+=2){let S=(x+1)%3,w=(x+2)%3,y=r[S],_=r[w],T=x===0?2:0,A=x===1?2:1;M&&s[A]>s[T]&&([T,A]=[A,T]),p[x]=v*s[x]*.5;for(let E=0;E<_.length;E++)for(let L=0;L<y.length;L++,b++)if(p[S]=y[L],p[w]=_[E],n||(l[b*3]=p[0],l[b*3+1]=p[1],l[b*3+2]=p[2],m[b*2]=p[T]+s[T]*.5,m[b*2+1]=p[A]+s[A]*.5),od(p,s,i.mat,t,u),c[b*3]=u[0],c[b*3+1]=u[1],c[b*3+2]=u[2],L&&E){let P=b-1,B=b-y.length,N=B-1;f[d++]=N,f[d++]=v>0?B:b,f[d++]=v>0?b:B,f[d++]=N,f[d++]=v>0?b:P,f[d++]=v>0?P:b}}let g=new Ae;if(g.setAttribute("position",new vn(c,3)),g.setIndex(new vn(f,1)),!n){g.setAttribute("rest",new vn(l,3)),g.setAttribute("uv",new vn(m,2));let x=new Float32Array(o*3);for(let v=0;v<d;v+=3){let S=f[v]*3,w=f[v+1]*3,y=f[v+2]*3,_=c[y]-c[w],T=c[y+1]-c[w+1],A=c[y+2]-c[w+2],E=c[S]-c[w],L=c[S+1]-c[w+1],P=c[S+2]-c[w+2],B=T*P-A*L,N=A*E-_*P,U=_*L-T*E;x[S]+=B,x[w]+=B,x[y]+=B,x[S+1]+=N,x[w+1]+=N,x[y+1]+=N,x[S+2]+=U,x[w+2]+=U,x[y+2]+=U}for(let v=0;v<x.length;v+=3){let S=x[v],w=x[v+1],y=x[v+2],_=1/(Math.sqrt(S*S+w*w+y*y)||1);x[v]*=_,x[v+1]*=_,x[v+2]*=_}g.setAttribute("normal",new vn(x,3))}return g}h(zm,"deformGeometry");var V_=h((i,t,e)=>{let n=Math.sin(i*131.27+t*318.15+e*291.78)*4817.07;return n-Math.floor(n)},"noise"),cd=h(i=>i==="metal"?1:i==="concrete"?-1:i==="plaster"?-2:i==="wood"||i==="paint"||i==="siding"?2:0,"response"),Yh=`
 varying vec3 vRest;
 uniform vec4 footprint[6];
 uniform vec3 impactAxis[6];
 uniform int scarCount;
 uniform float ductile,grainAxis;
 float grit(vec3 p){
   p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float irregular(vec3 p){
   vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   vec3 x=vec3(1,0,0),y=x.zxy,z=x.yzx;
   return mix(mix(mix(grit(i),grit(i+x),f.x),mix(grit(i+y),grit(i+x+y),f.x),f.y),
     mix(mix(grit(i+z),grit(i+x+z),f.x),mix(grit(i+y+z),grit(i+x+y+z),f.x),f.y),f.z);
 }
`,hd=`
 // Defer the three 3D noise fields until a real footprint reaches
 // this pixel. The unmarked part of a wall needs none of them.
 float crumb=0.,block=0.,coarse=0.,dust=0.;
 bool noiseReady=false;

 float shade=1.,chip=0.,fissure=0.;
 float spall=0.,powder=0.;
 vec2 chipPlane=vRest.xy;
 for(int j=0;j<6;j++){
  if(j>=scarCount)break;
  vec3 axis=abs(impactAxis[j]);
  vec3 d=(vRest-footprint[j].xyz)/footprint[j].w;
  float t=length(d);
  if(t>1.66)continue;
  if(!noiseReady){
   crumb=irregular(vRest*73.);block=irregular(vRest*24.);
   coarse=irregular(vRest*11.);dust=grit(floor(vRest*390.));
   noiseReady=true;
  }
  float power=length(axis);
  float fall=clamp(power*1.65,0.,1.);
  float edge=t+.29*(coarse-.5)+.24*(block-.5)+.15*(crumb-.5);
  if(ductile>1.5){
   // Fibre checks run along the original member, even after a split.
   vec2 fibre=axis.x>.01?d.yz:axis.y>.01?d.xz:d.xy;
   if(grainAxis>1.5||(grainAxis>.5&&axis.z>.01))fibre=fibre.yx;
   float line=fibre.y+.075*(block-.5)+.039*(crumb-.5);
   float split=1.-smoothstep(.006,.045,abs(line));
   float reach=1.-smoothstep(.46,1.58,t+.19*(coarse-.5));
   fissure=max(fissure,fall*split*reach);
   float ellipse=length(vec2(.92*fibre.x,1.69*line))+.22*(crumb-.5);
   chip=max(chip,fall*reach*(1.-smoothstep(.34,.5,ellipse)));
   shade=min(shade,1.-fall*.44*(1.-smoothstep(.05,.74,t)));
  }else if(ductile>.5){
   float worn=(1.-smoothstep(.15,.27,edge))*(.76+.24*dust);
   float tear=1.-smoothstep(.0,.044,abs(edge-.64));
   chip=max(chip,fall*max(worn,tear*smoothstep(.46,.72,crumb)));
   shade*=1.-.61*(1.-smoothstep(.0,.61,t))*fall;
  }else{
   vec2 plane=axis.x>.01?d.yz:axis.y>.01?d.xz:d.xy;
   float a=atan(plane.y,plane.x+.00001);
   float jag=(coarse-.5)*1.5+(block-.5)*.81+(crumb-.5)*.36;
   float branches=abs(sin(a*4.+jag+.48*sin(a*5.+t*3.)));
   float fork=abs(sin(a*8.+jag+.85*t));
   float f=(1.-smoothstep(.014,.099,branches*max(t,.3)))*(1.-smoothstep(.54,1.62,t+.42*(coarse-.5)));
   f+=.52*(1.-smoothstep(.015,.11,fork))*(1.-smoothstep(.2,.8,t));
   if(ductile<-.5){
    // Crushed mortar in the core, a broken pale rim and tapered, branched
    // hairlines beyond. The same grain follows the member after a split.
    float phase=grit(footprint[j].xyz*100.)*6.283;
    float path=3.*a+phase+.78*jag+.52*sin(5.*a+2.2*t+phase);
    float hair=abs(sin(path))*max(.31,t);
    float forkLine=abs(sin(path-.87*t+.61+block*.35))*max(.36,t);
    float split=1.-smoothstep(.003,.053,hair);
    split=max(split,.75*(1.-smoothstep(.001,.032,forkLine))*(1.-smoothstep(.7,1.22,t)));
    split*=1.-smoothstep(.69,1.52,t+.25*sin(a*2.+phase)+.28*(coarse-.5));
    fissure=max(fissure,fall*split);
    float chipped=(1.-smoothstep(.52,.575,edge))*fall;
    if(chipped>chip)chipPlane=axis.x>.01?vRest.yz:axis.y>.01?vRest.xz:vRest.xy;
    chip=max(chip,chipped);
    spall=max(spall,fall*(1.-smoothstep(.575,.633,edge)));
    powder=max(powder,fall*(1.-smoothstep(.63,.96,edge)));
    shade=min(shade,1.-fall*.6*(1.-smoothstep(.06,.72,edge)));
   }else{
    fissure=max(fissure,min(1.,f)*fall);
    chip=max(chip,(1.-smoothstep(.53,.58,edge))*fall);
    shade*=1.-fall*.71*(1.-smoothstep(0.,.78,edge));
   }
  }
 }
 vec3 raw=ductile>.5?vec3(.69,.72,.75)*(.46+.54*crumb):vec3(.38,.318,.264)*(.24+.86*crumb+.44*dust);
 if(ductile>1.5){
  raw=vec3(.81,.53,.268)*(.39+.44*crumb+.22*dust);
  chipHeight+=.0015*chip*(crumb-.4)-.0026*fissure;
 }else if(ductile>.5){
  burnish=max(burnish,.82*chip);
  chipHeight+=chip*(dust-.45)*.0015;
 }else if(ductile<-.5){
  if(chip>0.){
   if(ductile< -1.5)raw=coreFinish(vec3(.82,.76,.65),chipPlane,false);
   else raw=aggregateFinish(chipPlane,chip)*(.42+.53*block+.34*dust);
  }
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.48,.406)*(.51+.82*crumb),powder*(.21+.13*dust));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.485,.398)*(.58+.52*dust),spall);
  chipHeight+=.002*(spall-chip)-.0013*fissure;
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,raw,chip)*max(.14,shade)*(1.-.89*fissure);
`;function ld(i,t,e){let n=new ts({map:e[i.mat].map,color:i.color,specular:i.mat==="metal"?9803415:1052688,shininess:i.mat==="metal"?34:6,flatShading:i.mat==="concrete"}),s=[],r=[];for(let c=0;c<6;c++){let l=t[c]||[0,0,0,0,1,0];s.push(new Ye(...l.slice(0,3),l[4])),r.push(new j().setComponent(l[3],l[5]))}n.customProgramCacheKey=()=>"plastic-scar-gravel-"+i.mat,n.onBeforeCompile=c=>{Object.assign(c.uniforms,{footprint:{value:s},impactAxis:{value:r},scarCount:{value:t.length},ductile:{value:cd(i.mat)},grainAxis:{value:[i.w,i.h,i.d].indexOf(Math.max(i.w,i.h,i.d))}}),c.vertexShader=`attribute vec3 rest; varying vec3 vRest;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=rest;`),c.fragmentShader=Yh+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+hd),Xh(c),e[i.mat].weatherMap&&(rl(c,e),c.uniforms.weatherAtlas={value:e[i.mat].weatherMap},c.uniforms.home={value:new j(i.x,i.y,i.z)},c.vertexShader=`uniform vec3 home; varying vec3 vOld;
`+c.vertexShader.replace("vRest=rest;",`
    vRest=rest;
    vec3 src=home+rest;
    bool side=abs(normal.x)>.5,top=abs(normal.y)>.5;
    vec2 facade=vec2(side?src.z:src.x,top?src.z:src.y);
    vec2 delta=top?vec2(0.,home.y):vec2(side?home.x:home.z,0.);
    vOld=vec3(facade*vec2(.237,.307)+delta*.173,src.y);
   `),c.fragmentShader=`varying vec3 vOld;
`+Hh(e)+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=oldSurface(diffuseColor.rgb,`+Object.keys(e).indexOf(i.mat)+`.,sampledDiffuseColor.r,vOld,vMapUv,diffuse);
`),i.mat==="concrete"&&(c.fragmentShader=c.fragmentShader.replace("#include <alphamap_fragment>",`
    glazeLevel*=1.-spall;
    chipHeight+=(relief+.0031*sampledDiffuseColor.r)*(1.-spall);
    #include <alphamap_fragment>
   `)))};let o=t.some(c=>c[5]>.95),a=new Ee(zm(i,t,o?13:6),n);return i.mat==="concrete"&&i.core&&o&&G_(a,i,t),a}h(ld,"surface");function G_(i,t,e){let n=[t.w,t.h,t.d],s=n.indexOf(Math.max(...n)),r=e[0],o=r[3];if(s===o||n[o]<.24||n[s]<.7||Math.min(...n)<.08)return;let a=3-s-o,c=new ts({color:7225648,specular:12685681,shininess:14}),l=[],m=Math.min(94,Math.ceil(n[s]/.018));for(let b=0;b<=m;b++)l.push(new oe(.0097+b%2*.002,(b/m-.5)*n[s]));let f=new Ua(l,8),p=new we().setFromUnitVectors(new j(0,1,0),new j().setComponent(s,1)),u=new ze(f,c,4),M=0;for(let b of[-1,1])for(let d of[-1,1]){let g=new j().setComponent(a,d*Math.min(.092,n[a]*.31)).setComponent(o,b*(n[o]*.5-.056));u.setMatrixAt(M++,new he().makeRotationFromQuaternion(p).setPosition(g))}u.receiveShadow=!0,i.add(u)}h(G_,"reinforce");function H_(i){let t=new ti(.5,100,64),e=new jt,n=[],s=t.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o),c=Math.abs(s.getY(o)),l=s.getZ(o),m=c<.115&&c>.09||c<.079&&Math.sin(Math.atan2(a,l)*11+s.getY(o)*20)>0;e.set(m?16161817:3490124).multiplyScalar(.58+.74*V_(a,c,l)),n.push(e.r,e.g,e.b),c<.1&&s.setXYZ(o,a*1.018,s.getY(o),l*1.018)}t.setAttribute("color",new ce(n,3));let r=new ts({map:i.metal.map,vertexColors:!0,shininess:22,specular:9868944});return new Ee(t,r)}h(H_,"ball");function Bm(i,t){let e=new Map,n=new he,s=!1;function r(l){let m=e.get(l);m&&(i.remove(m),m.traverse(f=>{f.geometry.dispose(),f.material.dispose(),f.isInstancedMesh&&f.dispose()}),e.delete(l))}h(r,"free");function o(l,m,f=!1){let p=l.p.shape==="ball",u=l.revision||0;if(!p&&!u&&!e.has(l))return!1;let M=e.get(l);if(l.hidden||m||!p&&!u||l.idx<0)return M&&(M.visible=!1),!1;if(f&&!M)return!1;if(!M||!f&&M.version!==u){if(r(l),!p&&e.size>=256){for(let[d,g]of e)if(d.p.shape!=="ball"&&(d.hidden||d.idx<0&&!g.visible)&&r(d),e.size<220)break}let b=l.p;M=p?H_(t):ld(b,l.history.get(u),t),M.matrixAutoUpdate=!1,M.version=u,M.castShadow=M.receiveShadow=!0,e.set(l,M),i.add(M)}return M.matrix.copy(l.current),p||M.matrix.multiply(n.makeScale(1/l.p.w,1/l.p.h,1/l.p.d)),M.matrixWorldNeedsUpdate=!0,M.visible=!s,!0}h(o,"show");function a(l,m){l.history||(l.history=new Map),l.revision=(l.revision||0)+1,l.history.set(l.revision,m)}h(a,"stain");function c(l){for(let m of["concrete","metal","plaster","paint","wood","siding","roof"])if(t[m]){if(m==="concrete"){let f=ld({mat:m,core:!0,x:0,y:0,z:0,w:.51,h:3.7,d:.51,color:1337449},[[0,0,.255,2,.35,1]],t);f.castShadow=f.receiveShadow=!0,l.add(f)}l.add(ld({mat:m,x:0,y:0,z:0,w:.22,h:.22,d:.08,color:16777215},[[0,0,.04,2,.3,.6]],t))}}return h(c,"warm"),{show:o,stain:a,warm:c,setX(l){s=l;for(let[m,f]of e)f.visible=!l&&m.idx>=0&&!m.hidden&&!!(m.revision||m.p.shape==="ball")},cull(l=!1){for(let[m,f]of e)(m.idx<0||m.hidden)&&(f.visible=!1,(m.hidden||!l&&e.size>224)&&r(m))},reset(){for(let l of e.keys())r(l)}}}h(Bm,"damageView");function Zh(i){let t=i.w>=i.d,e=t?i.w:i.d,n=t?i.d:i.w,s=Math.max(1,Math.round(e/.22)),r=Math.max(1,Math.round(i.h/.08)),o=Math.max(1,Math.round(n/.11)),a=e/s,c=i.h/r,l=n/o,m=[],f=[];for(let p=0;p<r;p++)for(let u=0;u<o;u++){let M=[];f.push(M);let b=p&1,d=s+b;for(let g=0;g<d;g++){if(u>0&&u<o-1&&p!==r-1&&g>0&&g<d-1)continue;let x=Math.max(0,2*g-b),v=Math.min(s*2,2*g-b+2),S=(x+v)*a*.25-e*.5,w=(u+.5)*l-n*.5,y=(v-x)*a*.5,_={i:m.length,lo:x,hi:v,row:p,lane:u,x:i.x+(t?S:w),y:i.y+(p+.5)*c-i.h*.5,z:i.z+(t?w:S),w:(t?y:l)-.004,h:c-.004,d:(t?l:y)-.004,lot:i.lot,core:i.core,role:i.role,color:i.color,mat:"brick",clay:!0,parent:i.id};M.push(_),m.push(_)}}return{p:i,alongX:t,L:e,D:n,a,b:c,c:l,rows:r,cols:s,depth:o,lanes:f,bricks:m,live:new Uint8Array(m.length).fill(1),colliders:[]}}h(Zh,"courses");var is=h((i=0,t=0,e=0)=>new j(i,t,e),"V"),Vm=[is(1),is(0,1),is(0,0,1)],pd=h(i=>(i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),(i^i>>>16)>>>0),"hash");function Gm(i,t){let e=i+42,n=h(()=>pd(++e)/4294967296,"rnd"),s=[],r=[],o=[.212,.071,.101];for(let d=0;d<8;d++){let g=d===(i*3+2)%8||i>1&&d===i,x=o.map(v=>(g?.006+.012*n():.0019+.0024*n())/v);r.push(g),s.push(Vm.map((v,S)=>{let w=is();for(let y=0;y<3;y++)w.setComponent(y,(d&1<<y?1:-1)*(.5-(S===y?0:x[y])));return w}))}let a=[],c=[],l=[],m=[],f=[],p=[];function u(d,g,x,v=0){if(d.length<3)return;let S=a.length/3,w=Math.abs(g.x),y=Math.abs(g.y),_=Math.abs(g.z),T=w>=y&&w>=_,A=!T&&y>=_;for(let E of d){a.push(E.x,E.y,E.z),c.push(g.x,g.y,g.z),l.push((T?E.z:E.x)+.5,(A?E.z:E.y)+.5);let L=pd(Math.round(E.x*8113+E.y*15233+E.z*30853))/4294967296,P=t&&!x?1:(.88+.14*L)*(.9+.18*E.y)*(.96+.08*g.y);m.push(P*(1+x*.47),P*(1+x*.79),P*(1+x*.59)),f.push(v*(.68+.32*L))}for(let E=1;E<d.length-1;E++)p.push(S,S+E,S+E+1)}h(u,"polygon");function M(d,g){for(let x=1;x<d.length-1;x++){let v=d[0],S=d[x],w=d[x+1],y=is().crossVectors(S.clone().sub(v),w.clone().sub(v)).normalize();y.dot(v)<0?u([v,w,S],y.negate(),g):u([v,S,w],y,g)}}h(M,"shell");for(let d=0;d<3;d++)for(let g of[0,1<<d]){let x=1<<(d+1)%3,v=1<<(d+2)%3,S=[g,g|x,g|x|v,g|v].map(w=>s[w][d]);u(g?S:S.reverse(),Vm[d].clone().multiplyScalar(g?1:-1),0)}for(let d=0;d<8;d++){M(s[d],r[d]?1:.48);for(let g=0;g<3;g++)if(!(d&1<<g)){let x=d|1<<g,v=(g+1)%3,S=(g+2)%3;M([s[d][v],s[x][v],s[x][S],s[d][S]],r[d]||r[x]?.64:.24)}}if(i!==0){let d=i===2,g=i===1?-1:1,x=h((y,_,T)=>d?is(g*(.5+T),y,g*_):is(y,g*(.5+T),-g*_),"point"),v=[],S=x(.09,.036,d?.011:.032),w=8;for(let y=0;y<w;y++){let _=y*Math.PI*2/w,T=.095+(.19+n()*.16)*Math.cos(_),A=.043+(.16+n()*.24)*Math.sin(_);v.push(x(T,A,-.002))}for(let y=0;y<w;y++){let _=(y+1)%w,T=is().crossVectors(v[_].clone().sub(v[y]),S.clone().sub(v[y])).normalize();u([v[y],v[_],S],T,0,.91)}}let b=new Ae;for(let[d,g,x]of[["position",a,3],["normal",c,3],["uv",l,2],["color",m,3],["brickMask",f,1]])b.setAttribute(d,new ce(g,x));return b.setIndex(p),b}h(Gm,"firedClay");function Hm(){let i=[],t=[],e=[];function n(r,o){let a=h((f,p,u=.5)=>r===2?is(f,p,o*u):r===0?is(o*u,p,f):is(f,o*u,p),"at"),l=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([f,p])=>a(o*f,o*p,.5));if(r!==1)for(let[f,p]of[[-.471,-.429],[.466,-.429],[.466,.332],[.417,.422],[-.471,.422]])l.push(a(o*f,o*p,.511));function m(...f){let p=i.length/3,[u,M,b]=f.map(d=>l[d]);M.clone().sub(u).cross(b.clone().sub(u)).getComponent(r)*o<0&&f.reverse();for(let d of f){let g=l[d];i.push(g.x,g.y,g.z),t.push((r===0?g.z:g.x)+.5,(r===1?g.z:g.y)+.5)}for(let d=1;d<f.length-1;d++)e.push(p,p+d,p+d+1)}if(h(m,"polygon"),r===1){m(0,1,2,3);return}m(0,1,5,4),m(1,2,6,5),m(2,7,6),m(2,3,8,7),m(3,0,4,8),m(4,5,6,7,8)}h(n,"face");for(let r=0;r<3;r++)for(let o of[-1,1])n(r,o);let s=new Ae;return s.setAttribute("position",new ce(i,3)),s.setAttribute("uv",new ce(t,2)),s.setIndex(e),s.computeVertexNormals(),s}h(Hm,"inBond");function fd(i,t,e=!1,n=!1){let s=i.clone();return s.vertexColors=!n,e&&(s.defines={...i.defines,COURSE_UNIT:1,...n?{}:{LOOSE_UNIT:1}}),s.customProgramCacheKey=()=>i.customProgramCacheKey()+(n?"-bonded":"-clay-skin"),s.onBeforeCompile=(r,o)=>{i.onBeforeCompile(r,o),!n&&(r.uniforms.showMortar=t,r.vertexShader=`attribute float brickMask; varying float vMortar;
`+r.vertexShader.replace("#include <color_vertex>",`
   #include <color_vertex>
   #if defined(USE_MAP) && defined(USE_INSTANCING_COLOR) && !defined(COURSE_UNIT)
    // Per-unit UV offset stays with the brick even as GPU slots compact.
    vMapUv+=fract(instanceColor.rg*vec2(58.817,42.411));
   #endif
   vMortar=brickMask;`),r.fragmentShader=`varying float vMortar; uniform float showMortar;
`+r.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   #ifdef USE_MAP
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.535,.42)*${e?"bond.x":"sampledDiffuseColor.r"},vMortar*showMortar);
   #endif`))},s}h(fd,"materialFor");function Wm(i,t,e=!1){i.lo=Math.min(t,i.lo),i.hi=Math.max(t,i.hi),i.paint=i.paint||e}h(Wm,"changed");function ud(i,t,e){let n=i.updateRanges[0],s=i.itemSize,r=n?Math.min(n.start,t*s):t*s,o=n?Math.max(n.start+n.count,(e+1)*s):(e+1)*s;i.clearUpdateRanges(),i.addUpdateRange(r,o-r),i.needsUpdate=!0}h(ud,"upload");var dd=["restOrigin","cellOffset","wallSize"];function Xm(i,t,e){let n={value:1},s=fd(t.clay,n),r=[],o=e&&t.brick,a=o&&fd(o,n,!0,!0),c=o&&fd(o,n,!0),l=0,m,f,p=!1,u=new he,M=new he;function b(y){let _=y.mesh,T=_?_.instanceMatrix.count*2:64;if(y.wall){let E=y.geometry;_&&E.dispose();for(let L of dd){let P=new pn(new Float32Array(T*3),3).setUsage(Be);_&&P.array.set(E.getAttribute(L).array),E.setAttribute(L,P)}}let A=y.mesh=new ze(y.geometry,y.wall?y.standing?a:c:s,T);A.visible=!p||y.core,A.name="Loose clay "+y.index,A.instanceMatrix.setUsage(Be),A.instanceColor=new pn(new Float32Array(3*T),3).setUsage(Be),A.frustumCulled=!1,A.receiveShadow=A.castShadow=!0,A.count=0,_&&(A.instanceMatrix.array.set(_.instanceMatrix.array),A.instanceColor.array.set(_.instanceColor.array),A.count=_.count,i.remove(_),_.dispose()),i.add(A)}h(b,"grow");function d(y){let _=o&&e[y.parent],T=!!_&&y.id<0;if(_&&y.bonded){m!==_&&(m=_,f=Zh(_).bricks);let B=[];for(let N of y.bonded){let U=f[N],F=new he().makeScale(U.w/y.w,U.h/y.h,U.d/y.d).setPosition((U.x-y.x)/y.w,(U.y-y.y)/y.h,(U.z-y.z)/y.d);B.push({ref:d({...U,id:-1}),local:F})}return{clay:!0,bonded:B,generation:l}}let A=pd(_?_.id*4096+y.i+71:(y.looseKey??y.id)+71),E=(y.core?9:0)+(T?4:(_?5:0)+(A&3)),L=r[E]??={index:E,core:!!y.core,wall:!!_,standing:T,geometry:T?Hm():Gm(A&3,!!_),mesh:null,refs:[],lo:1/0,hi:-1,paint:!1},P=new jt(y.color);return _||(P.multiplyScalar(.8+.3*(A>>>8)/16777216),P.g*=.89+.24*(A>>2&63)/63,P.b*=.86+.25*(A>>16&255)/255),{batch:L,slot:-1,clay:!0,tint:P,visible:!1,generation:l,paint:null,p:_?y:null,parent:_}}h(d,"add");function g(y,_,T,A,E=!1){if(y.bonded&&y.generation===l){if(!A&&!E){let F=u.copy(_).elements;F[13]=Math.max(F[13],.003+.5*(Math.abs(F[1])+Math.abs(F[5])+Math.abs(F[9])))}for(let F of y.bonded)!A&&!E&&M.multiplyMatrices(u,F.local),g(F.ref,M,T,A,E);E&&(y.bonded=null);return}let L=y.batch;if(!L||y.generation!==l)return;let P=L.refs;if(A||E){if(y.visible){let F=y.slot,k=P.pop(),J=L.mesh;if(k!==y){if(J.instanceMatrix.array.copyWithin(16*F,16*k.slot,16*k.slot+16),J.instanceColor.array.copyWithin(3*F,3*k.slot,3*k.slot+3),L.wall)for(let G of dd)J.geometry.getAttribute(G).array.copyWithin(3*F,3*k.slot,3*k.slot+3);P[F]=k,k.slot=F,Wm(L,F,!0)}J.count=P.length,y.visible=!1,y.slot=-1,y.paint=null}E&&(y.batch=null);return}if(!y.visible&&((!L.mesh||P.length===L.mesh.instanceMatrix.count)&&b(L),y.slot=P.length,P.push(y),L.mesh.count=P.length,y.visible=!0,L.wall)){let{p:F,parent:k,slot:J}=y,G=L.geometry.attributes;G.restOrigin.setXYZ(J,k.x,k.y,k.z),G.cellOffset.setXYZ(J,F.x-k.x,F.y-k.y,F.z-k.z),G.wallSize.setXYZ(J,k.w,k.h,k.d)}let B=T||y.tint;n.value=p||T?0:1,B!==y.paint&&L.mesh.setColorAt(y.slot,B);let N=L.mesh.instanceMatrix.array,U=y.slot*16;if(_.toArray(N,U),L.standing){let F=y.p,k=1+.004/F.w,J=1+.004/F.h,G=1+.004/F.d;for(let Q=U;Q<U+3;Q++)N[Q]*=k,N[Q+4]*=J,N[Q+8]*=G}Wm(L,y.slot,B!==y.paint),y.paint=B}h(g,"set");function x(){for(let y of r)if(y?.mesh&&y.hi>=0){if(ud(y.mesh.instanceMatrix,y.lo,y.hi),y.paint&&ud(y.mesh.instanceColor,y.lo,y.hi),y.paint&&y.wall)for(let _ of dd)ud(y.geometry.getAttribute(_),y.lo,y.hi);y.lo=1/0,y.hi=-1,y.paint=!1}}h(x,"flush");function v(){l++,m=f=null;for(let y of r)y&&(y.mesh&&(i.remove(y.mesh),y.mesh.dispose()),y.geometry.dispose());r.length=0,s.dispose(),a?.dispose(),c?.dispose()}h(v,"reset");function S(y){p=y,n.value=y?0:1;for(let _ of r)_?.mesh&&(_.mesh.visible=!y||_.core)}h(S,"setX");function w(y){for(let _ of[s,a,c]){if(!_)continue;let T=_===a?Hm():Gm(0,_===c),A=new ze(T,_.clone(),1);A.material.onBeforeCompile=_.onBeforeCompile,A.material.customProgramCacheKey=_.customProgramCacheKey,A.material.defines=_.defines,A.setColorAt(0,new jt),A.receiveShadow=!0,y.add(A)}}return h(w,"warm"),{add:d,set:g,flush:x,reset:v,setX:S,warm:w}}h(Xm,"brickRenderer");var ol=648,Ho=13,W_=new j(0,1,0),Kh=new we,qm=new j;function Ym(i,t){let e=Math.abs(i-60*Math.round(i/60)),n=Math.abs(t+12-56*Math.round((t+12)/56));return e<26&&n<24&&(e>=24||n>=22)?.069:.002}h(Ym,"ground");function Zm({p:i,q:{x:t,y:e,z:n,w:s}}){return i.w*Math.abs(t*e+n*s)+i.h*Math.abs(.5-t*t-n*n)+i.d*Math.abs(e*n-t*s)}h(Zm,"extent");function X_(i){let t=i.q,e=i.p.w>i.p.d?Math.atan2(t.w*t.y-t.x*t.z,.5-t.y*t.y-t.z*t.z):Math.atan2(t.w*t.y+t.x*t.z,.5-t.x*t.x-t.y*t.y);i.flat=new we().setFromAxisAngle(W_,e),t.x*t.x+t.z*t.z>.5&&(i.p.w>i.p.d?Kh.set(1,0,0,0):Kh.set(0,0,1,0),i.flat.multiply(Kh))}h(X_,"flatten");function q_(i,t){let{pos:e,v:n,q:s}=i;e.addScaledVector(n,t),e.y-=6.75*t*t,n.y-=13.5*t,s.premultiply(Kh.setFromAxisAngle(i.axis,t*i.speed));let r=Ym(e.x,e.z)+Zm(i);if(e.y>r||n.y>0)return;if(e.y=r,i.hops>=2||n.y>-1.65){X_(i);return}i.hops++;let o=.08*n.y;n.x=.46*n.x+o*i.axis.z,n.z=.46*n.z-o*i.axis.x,n.y*=-.24,i.speed*=.51}h(q_,"advance");function Km(i,t){let e=[],n=new Map,s=new Float32Array(ol*Ho),r=0,o=0,a=ol,c=!1,l=5137,m=h(()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,"random");function f(T){let A=Math.floor(a);if(A)for(let E=0;E+Ho<=T.length;E+=Ho){let L=++o<=A?o-1:Math.floor(m()*o);if(!(L>=A))for(let P=0;P<Ho;P++)s[L*Ho+P]=T[E+P]}}h(f,"add");function p(T){let A=s,E={id:--r,clay:!0,mat:"brick",w:A[T+3],h:A[T+4],d:A[T+5],color:A[T+6]},L=new j().fromArray(A,T),P=new we,B=new j().fromArray(A,T+7),N=new j().fromArray(A,T+10),U=Math.min(14,N.length()),F=new he().compose(L,P,qm.set(E.w,E.h,E.d)),k={p:E,rest:F,current:F.clone(),shard:i.add(E),hidden:!1,detached:!0,idx:-1};e.push({p:E,item:k,pos:L,q:P,v:B,axis:N.normalize(),speed:U,hops:0,age:0,flat:null,level:0})}h(p,"spawn");function u(T){T.hidden=!0,t.mark(T),i.set(T.shard,T.current,null,!0)}h(u,"hide");let M=new er,b=new er,d=new we,g=new ui,x=new j;function v(T,A,E){if(t.active||c||!e.length||!(E>0)||!A.lengthSq())return null;M.origin.copy(T),M.direction.copy(A).normalize();let L=null,P=E;for(let Q of e){if(Q.age<.075||Q.item.hidden||!Q.item.shard.visible)continue;let{w:ot,h:ut,d:lt}=Q.p;if(M.distanceSqToPoint(Q.pos)>(ot*ot+ut*ut+lt*lt)*.25||(d.copy(Q.q).invert(),b.origin.subVectors(T,Q.pos).applyQuaternion(d),b.direction.copy(M.direction).applyQuaternion(d),g.max.set(ot*.5,ut*.5,lt*.5),g.min.copy(g.max).negate(),!b.intersectBox(g,x)))continue;let Y=x.distanceTo(b.origin);Y<=P&&(L=Q,P=Y)}if(!L)return null;let{p:{id:B,w:N,h:U,d:F,color:k},pos:J,q:G}=L;return{key:B,distance:P,point:M.at(P,x).toArray(),pos:J.toArray(),q:G.toArray(),w:N,h:U,d:F,color:k}}h(v,"pick");function S(T){if(t.active)return!1;let A=e.findIndex(E=>E.p.id===T);return A<0?!1:(u(e[A].item),e.splice(A,1),!0)}h(S,"take");function w(T,A){if(t.active)return;let E=Math.min(o,Math.floor(a));if(!E&&T<=0)return;let L=Math.max(0,e.length+E-ol);if(L&&A){for(let B of e)B.rank=(B.flat?30:0)+Math.min(20,B.age)+Math.min(100,B.pos.distanceToSquared(A)*.035);e.sort((B,N)=>N.rank-B.rank)}for(let B=0;B<E;B++)p(B*Ho);o=0,a=Math.min(ol,a-E+T*235),n.clear();let P=0;for(let B=0;B<e.length;B++){let N=e[B],{p:U,item:F,pos:k,q:J}=N;if(N.age+=T,B<L){u(F);continue}if(e[P++]=N,!N.flat){let G=Math.min(5,Math.ceil(T*45));for(let Q=0;Q<G&&!N.flat;Q++)q_(N,T/G)}if(N.flat){let G=Math.floor(k.x*7)*4096+Math.floor(k.z*7),Q=n.get(G)||0;n.set(G,Math.min(.21,Q+U.h*.9));let ot=Ym(k.x,k.z)+Q;if(N.level===1&&Math.abs(k.y-ot-U.h*.5)<1e-4)continue;let ut=N.level;N.level=Math.min(1,ut+T*6),ut<1&&J.slerp(N.flat,(N.level-ut)/(1-ut));let lt=ot+Zm(N);k.y+=Math.max(-T*1.9,Math.min(T*1.9,lt-k.y))}F.current.compose(k,J,qm.set(U.w,U.h,U.d)),t.mark(F),i.set(F.shard,F.current,null,!1)}e.length=P}h(w,"update");function y(T){c=T,i.setX(T)}h(y,"setX");function _(){e.length=0,n.clear(),r=o=0,a=ol,l=5137}return h(_,"reset"),{add:f,update:w,pick:v,take:S,setX:y,reset:_,get count(){return e.length}}}h(Km,"brickRain");var $h=class{static{h(this,"Tape")}constructor(t,e){this.bake=t,this.retire=e,this.reset()}reset(){this.frames=[],this.pending={size:0,list:[],token:Symbol()},this.cursor=-1,this.count=0,this.last=-1,this.active=!1,this.mergeAt=0,this.mergeEnd=0}mark(t){let e=this.pending;this.active||t.pendingToken===e.token||(t.pendingToken=e.token,e.list[e.size++]=t)}read(t,e,n){e[n]=t.hidden|t.detached<<1|t.stressed<<2|(t.revision||0)<<3,this.pack(t.current,e,n)}pack(t,e,n){let s=t.elements;for(let r=0;r<16;r+=4)e[++n]=s[r],e[++n]=s[r+1],e[++n]=s[r+2]}write(t,e,n){let s=e[n];t.revision=s>>3,t.hidden=!!(s&1),t.detached=!!(s&2),t.stressed=!!(s&4),t.current===t.rest&&(t.current=t.rest.clone());let r=t.current.elements;for(let o=0;o<16;o+=4)r[o]=e[++n],r[o+1]=e[++n],r[o+2]=e[++n];this.bake(t,!0)}sample(t,e,n,s=!1){if(this.active)return;this.mergeEnd&&this.compactPair();let r=this.count>235e3?.099:this.count>15e4?.066:.049;if(!s&&t-this.last<r)return;this.last=t;let o=this.pending.list,a=new Float32Array(o.length*26);this.pending={size:0,list:[],token:Symbol()};let c=0;for(let l of o)l.record||(l.record=new Float32Array(13),l.record[0]=l.shard?1:0,this.pack(l.rest,l.record,0),l.refs=0),a.set(l.record,c),this.read(l,l.record,0),a.set(l.record,c+13),c+=26,l.refs++;for(this.frames.push({t,list:o,data:a,extras:e,cam:n}),this.count+=o.length;this.frames.length>1&&this.frames[1].t<=t-15;)this.expire();!this.mergeEnd&&this.count>3e5&&this.frames.length>22&&(this.mergeAt=1,this.mergeEnd=t)}expire(){this.mergeAt>1&&this.mergeAt--;let t=this.frames.shift();this.count-=t.list.length;for(let e of t.list)--e.refs===0&&e.shard&&e.hidden&&e.pendingToken!==this.pending.token&&this.retire(e)}compactPair(){let t=this.mergeAt,e=this.frames[t],n=this.frames[t+1];if(!n||n.t>this.mergeEnd){this.mergeEnd=0;return}this.mergeAt++;let s=e.list.slice(),r=Symbol();for(let a=0;a<s.length;a++){let c=s[a];c.mergeToken=r,c.mergeSlot=a}for(let a of n.list)a.mergeToken!==r&&(a.mergeSlot=s.length,s.push(a));let o=new Float32Array(s.length*26);o.set(e.data);for(let a=0;a<n.list.length;a++){let c=n.list[a],l=c.mergeSlot,m=l<e.list.length;m&&(c.refs--,this.count--);let f=m?13:0;for(let p=f;p<26;p++)o[l*26+p]=n.data[a*26+p]}this.frames.splice(t,2,{...n,list:s,data:o})}get end(){return this.frames.at(-1)?.t||0}get start(){return Math.max(this.frames[0]?.t||0,this.end-15)}open(){this.active=!0,this.cursor=this.frames.length-1}seek(t){let e=this.frames;if(!this.active)return;let n=this.cursor;for(;this.cursor>0&&e[this.cursor].t>t;)this.cursor--;for(;this.cursor<e.length-1&&e[this.cursor+1].t<=t;)this.cursor++;let s=this.cursor<n,r=s?1:-1,o=Symbol();for(let a=s?this.cursor+1:this.cursor;a!==(s?n+1:n);a+=r){let{list:c,data:l}=e[a];for(let m=0;m<c.length;m++){let f=c[m];f.visitToken!==o&&(f.visitToken=o,this.write(f,l,m*26+(s?0:13)))}}return e[this.cursor]}close(){this.seek(this.end),this.active=!1}};function Y_(i){let t=[];for(let{xyz:e,steel:n}of i)if(!n)for(let s=3;s+5<e.length;s+=3){let r=e[s]-e[0],o=e[s+1]-e[1],a=e[s+2]-e[2],c=e[s+3]-e[0],l=e[s+4]-e[1],m=e[s+5]-e[2],f=o*m-a*l,p=a*c-r*m,u=r*l-o*c,M=Math.hypot(f,p,u);if(!(M<1e-10)){t.push([f/M,p/M,u/M,(f*e[0]+p*e[1]+u*e[2])/M]);break}}return t}h(Y_,"planes");var al=6,Z_=Array.from({length:al},(i,t)=>[Math.cos(t*Math.PI*2/al),Math.sin(t*Math.PI*2/al)]);function $m(i){let t=[],e=i.scars,n=i.originalSize;if(!i.core||i.mat!=="concrete"||!n||!i.faces||!e?.some(M=>M[5]>.95))return t;let s=n.indexOf(Math.max(...n)),r=e[0][3],o=3-s-r;if(s===r||n[r]<.24||n[s]<.7||Math.min(...n)<.08)return t;let a=(s+1)%3,c=(s+2)%3,l=n[s]/2,m=i.uvOffset||[0,0,0],f=Math.min(94,Math.ceil(n[s]/.018)),p=n[s]/f,u=Y_(i.faces);if(u.length<4)return t;for(let M of[-1,1])for(let b of[-1,1]){let d=[0,0,0];d[o]=b*Math.min(.092,n[o]*.31),d[r]=M*(n[r]*.5-.056);let g=d[a]-m[a],x=d[c]-m[c],v=-l,S=l;for(let P of u){let B=P[3]-P[a]*g-P[c]*x;if(Math.abs(P[s])<1e-8){if(B<-1e-7||Math.abs(B)<=1e-7&&(Math.abs(P[a])>1e-5?P[a]:P[c])<0){v=S;break}}else{let N=m[s]+B/P[s];P[s]>0?S=Math.min(S,N):v=Math.max(v,N)}if(v>=S)break}if(S-v<.021)continue;let w=b*M*(M>0?.044:.034),y=h(P=>P+w*Math.min(1,(l-Math.abs(P))*7),"split"),_=y(v)+.001,T=y(S)-.001;if(Math.min(S,T)-Math.max(v,_)<.018)continue;let A=[[_,.0097],[T,.0097]];for(let P=1;P<f;P++){let B=P*p-l;B<=_+.002||B>=T-.002||(B-_<.055||T-B<.055||e.some(N=>(N[s]-B)**2+(N[a]-d[a])**2+(N[c]-d[c])**2<N[4]**2))&&A.push([B,.0097+P%2*.002])}let E=w>0?T-S:v-_;if(E>.012){let P=w>0?S:v;for(let B of[0,.012,.022]){let N=P+Math.sign(w)*B;B<E-.002&&!A.some(U=>Math.abs(U[0]-N)<.003)&&A.push([N,B===.012?.0117:.0097])}}A.sort((P,B)=>P[0]-B[0]);let L;for(let[P,B]of A){let N=Math.max(v-P,P-S,0)/.044,U=Z_.map(([F,k])=>{let J=[0,0,0];return J[s]=P-m[s],J[a]=g+F*B,J[c]=x+k*B,J[r]-=M*.012*N*N,J});if(!L)t.push({cut:!0,steel:!0,steelTip:!0,xyz:U.slice().reverse().flat()});else for(let F=0;F<al;F++){let k=(F+1)%al;t.push({cut:!0,steel:!0,xyz:[...L[F],...L[k],...U[k],...U[F]]})}L=U}t.push({cut:!0,steel:!0,steelTip:!0,xyz:L.flat()})}return t}h($m,"rodSegments");function K_(i,t,e,n){let s=e.some(u=>u[5]>.95),r=s?13:6,o=ad(i,e,r),a=[...e].sort((u,M)=>M[5]-u[5]),c=a[0],l=s&&e.every(u=>Math.hypot(u[0]-c[0],u[1]-c[1],u[2]-c[2])<u[4]*.35),m=n?.255:l?.15:(s?.19:.42)*Math.min(1.55,1+.12*(e.length-1)),f=Math.min(...e.map(u=>u[4]))*m,p=n?[0,13,-13,4,-4,8,-8]:l?[0,13,-13,2,-2,4,-4,6,-6,8,-8,10,-10]:s?[0,13,-13,3,-3,6,-6,9,-9]:[0,6,-6,3,-3];return o.map((u,M)=>{if(t==="metal"&&e.every(d=>d[3]===M&&i[M]<d[4]*.72))return[u[0],u.at(-1)];let b=new Set([u[0],u.at(-1)]);for(let d of p)for(let g of a){let x=g[M]+g[4]*1.07*(d+.013*(M+1))/r;if(x<=u[0]+.003||x>=u.at(-1)-.003)continue;let v=u.includes(x)?x:u.find(w=>Math.abs(w-x)<.0111);if(v==null||b.has(v))continue;let S=!1;for(let w of b)if(Math.abs(w-v)<f){if(Math.abs(d)===r&&(w-v)*d<0&&Math.abs(w-g[M])<g[4])continue;S=!0;break}S||b.add(v)}return[...b].sort((d,g)=>d-g)})}h(K_,"stations");var fi=1e-7;function jh(i,t,e,n=-1,s=0){let r=i.at(-1),o=r[t]-e-(n<0?0:s*r[n]),a=[],c=[],l=!1,m=!1;for(let f of i){let p=f[t]-e-(n<0?0:s*f[n]);if(o<-fi&&p>fi||o>fi&&p<-fi){let u=o/(o-p),M=[r[0]+(f[0]-r[0])*u,r[1]+(f[1]-r[1])*u,r[2]+(f[2]-r[2])*u];a.push(M),c.push(M)}p<-fi&&(l=!0),p>fi&&(m=!0),p<=fi&&a.push(f),p>=-fi&&c.push(f),r=f,o=p}return!l||!m?null:[a,c]}h(jh,"split");function Jm(i){let t=i.originalSize,e=i.uvOffset;if(i.mat!=="concrete"||!t||!e||Math.max(...t)<.4||Math.min(...t)<.065)return i.faces;let n=t.indexOf(Math.max(...t)),s=(n+1)%3,r=(n+2)%3,o=t[n]*.5,a=.713,c=t[s]+a*t[r],l=Math.max(.041,c/(i.scars?.length?4:i.core?11:8)),m=Math.min(.024,c*.04),f=h(M=>{let b=Math.imul(2654435761,M+297);return b=Math.imul(b^b>>>16,2221713035),(b^b>>>16)/2147483648*m},"noise"),p=[];function u(M,b,d){let g=d*l,x=f(d),v=(f(d+1)-x)/l,S=x-g*v,w=[M];if(M.some(y=>Math.abs(y[1])>o-m/.45))for(let y of[-o,o])for(let _ of[-.45,.45])for(let T=w.length-1;T>=0;T--){let A=jh(w[T],1,y+S/_,0,v/_);A&&(w[T]=A[0],w.push(A[1]))}for(let y of w){let _=[];for(let[T,A,E]of y){let L=_.length,P=.45*Math.max(0,o-Math.abs(A));_[L+s]=T-a*E-e[s],_[L+r]=E-e[r],_[L+n]=A+Math.min(P,Math.max(-P,S+T*v))-e[n]}p.push({xyz:_,cut:b})}}h(u,"strip");for(let M of i.faces){let{xyz:b,cut:d}=M,g=1/0,x=-1/0,v=[];for(let w=0;w<b.length;w+=3){let y=b[w+r]+e[r],_=b[w+s]+e[s]+a*y;g=Math.min(g,_),x=Math.max(x,_),v.push([_,b[w+n]+e[n],y])}if(v.every(w=>w[1]>=o-fi)||v.every(w=>w[1]<=-o+fi)){p.push(M);continue}let S=Math.floor((g+fi)/l);for(;l*(S+1)<x-fi;S++){let w=jh(v,0,l*(S+1));w&&(u(w[0],d,S),v=w[1])}u(v,d,S)}return p}h(Jm,"roughFaces");var jm=new WeakMap;function Qm(i,t=i.faces){let e=i.scars,n=i.originalSize,s=i.uvOffset||[0,0,0],r=h(g=>({xyz:g.xyz,rest:g.xyz,cut:g.cut}),"plain");if(!e?.length||!n)return t.map(r);let o=i.mat==="concrete"&&i.role==="frame"&&n[1]>1.8*Math.max(n[0],n[2])&&e.length>=3,a=o&&jm.get(e),c=a&&a.dims.every((g,x)=>g===n[x])&&a.count===e.length,l=[],m=i.mat==="metal",f=c?a.cache:new Map;function p(g,x,v,S=!1){for(let w of e){let y=0;for(let _=0;_<3;_++){if(m&&w[3]===_&&n[_]<w[4]*.72)continue;let T=Math.max(0,g[_]-w[_],w[_]-x[_]);y=S?Math.max(y,T*T):y+T*T}if(y<(w[4]*v)**2)return!0}return!1}h(p,"near");let u=c?a.grid:null;function M(g,x,v){let S=[],w=[];for(let y of g){let _=y[0]-s[0],T=y[1]-s[1],A=y[2]-s[2];if(S.push(_,T,A),!v)continue;let E=v(y);w.push(_+E[0],T+E[1],A+E[2])}l.push({xyz:v?w:S,rest:S,cut:x})}h(M,"emit");function b(g,x,v,S,w){let y=[],_=!1;for(let P=0;P<8;P++){let B=v[0]+(P&1),N=v[1]+(P>>1&1),U=v[2]+(P>>2),F=(B*u[1].length+N)*u[2].length+U,k=f.get(F);if(!k){let J=[u[0][B],u[1][N],u[2][U]];k=od(J,n,i.mat,e);for(let G=0;G<3;G++)k[G]-=J[G];f.set(F,k)}y.push(k),(k[0]||k[1]||k[2])&&(_=!0)}if(!_)return M(g,x);let T=w.map((P,B)=>P-S[B]),A=[1,2,4],E=[g];for(let P=0;P<3;P++)for(let B=P+1;B<3;B++){let N=A[P],U=A[B],F=7-N-U;if(y[0].every((G,Q)=>Math.abs(G+y[N+U][Q]-y[N][Q]-y[U][Q])<1e-9&&Math.abs(y[F][Q]+y[7][Q]-y[F+N][Q]-y[F+U][Q])<1e-9))continue;let k=T[P]/T[B],J=S[P]-k*S[B];for(let G=E.length-1;G>=0;G--){let Q=jh(E[G],P,J,B,k);Q&&(E[G]=Q[0],E.push(Q[1]))}}function L(P){let B=(P[0]-S[0])/T[0],N=(P[1]-S[1])/T[1],U=(P[2]-S[2])/T[2],F=B>=N?B>=U?0:2:N>=U?1:2,k=B<N?B<U?0:2:N<U?1:2,J=[B,N,U],G=y[0],Q=y[A[F]],ot=y[7-A[k]],ut=y[7],lt=3-F-k;return[0,1,2].map(Y=>G[Y]+(Q[Y]-G[Y])*J[F]+(ot[Y]-Q[Y])*J[lt]+(ut[Y]-ot[Y])*J[k])}h(L,"deform");for(let P of E)M(P,x,L)}h(b,"warp");function d(g,x,v,S){let w=v.map((N,U)=>u[U][N]),y=S.map((N,U)=>u[U][N]);if(!p(w,y,m?1:.8))return M(g,x);let _=-1,T=1;for(let N=0;N<3;N++)S[N]-v[N]>T&&(T=S[N]-v[N],_=N);if(_<0)return b(g,x,v,w,y);let A=v[_]+(T>>1),E=u[_][A],L=v.slice(),P=S.slice();L[_]=A,P[_]=A;let B=jh(g,_,E);B?(d(B[0],x,v,P),d(B[1],x,L,S)):g.some(N=>N[_]>E+fi)?d(g,x,L,S):d(g,x,v,P)}h(d,"visit");for(let g of t){let{xyz:x,cut:v}=g,S=[],w=[1/0,1/0,1/0],y=[-1/0,-1/0,-1/0];for(let A=0;A<x.length;A+=3){let E=[x[A]+s[0],x[A+1]+s[1],x[A+2]+s[2]];for(let L=0;L<3;L++)w[L]=Math.min(w[L],E[L]),y[L]=Math.max(y[L],E[L]);S.push(E)}if(!p(w,y,1.19,!0)){l.push(r(g));continue}u||(u=K_(n,i.mat,e,o),o&&jm.set(e,{cache:f,dims:n,grid:u,count:e.length}));let _=[],T=[];for(let A=0;A<3;A++){let E=u[A],L=0,P=E.length-1;for(;L<P-1&&E[L+1]<=w[A]+fi;)L++;for(;P>L+1&&E[P-1]>=y[A]-fi;)P--;_.push(L),T.push(P)}d(S,v,_,T)}return l.concat($m(i))}h(Qm,"scarFaces");var $_=h((i,t,e)=>Math.min(e,Math.max(t,i)),"clamp");var R5=2*Math.PI;var Wo=h(i=>({p:i,cut:!1}),"skin"),P5=[Wo([0,4,6,2]),Wo([1,3,7,5]),Wo([0,1,5,4]),Wo([2,6,7,3]),Wo([0,2,3,1]),Wo([4,5,7,6])];function Jh(i){if(i.mat!=="wood"||i.role!=="floor")return!1;let[t,e,n]=i.originalSize||[i.w,i.h,i.d];return Math.min(t,n)>=Math.max(.32,e*1.75)}h(Jh,"isPlankFloor");function Qh(i){let[t,,e]=i.originalSize||[i.w,i.h,i.d];return $_(Math.round(Math.min(t,e)/.205),1,17)}h(Qh,"boardCount");var j_=Yh.slice(Yh.indexOf("float grit"))+`
varying vec3 vRest; flat varying int scarRow; uniform highp sampler2D scars;
`,J_=hd.replaceAll("impactAxis[j]","texelFetch(scars,ivec2(2+2*j,scarRow),0).xyz").replaceAll("footprint[j]","texelFetch(scars,ivec2(1+2*j,scarRow),0)"),ll=h(()=>new j,"vector"),Xo=ll(),md=ll(),gd=ll(),xi=ll(),mr=new jt,t1=new jt,e1=h(i=>(Math.imul(i,1664525)+1013904223>>>0)/4294967296,"mulberry");function n1(i){return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}h(n1,"aggregate");var Q_={wood:16766096,siding:15978136,roof:11772557,brick:15314565,metal:15265265,concrete:15063239,plaster:16775399,glass:14483455,paint:15847065,fabric:15127743},tM=new we,Un=256;function eM(i){let t=Object.values(i),e=new Uint8Array(Un*Un*(t.length+2));for(let r=0;r<t.length;r++){let o=t[r].map.image,a=o.width/Un;for(let c=0;c<Un;c++)for(let l=0;l<Un;l++){let m=((c*a|0)*o.width+(l*a|0))*4,f=o.data[m];a===2&&(f=(f+o.data[m+4]+o.data[m+o.width*4]+o.data[m+o.width*4+4])*.25),e[r*Un*Un+c*Un+l]=f*f/255}}let n=t.length*Un*Un;for(let r=0;r<Un;r++)for(let o=0;o<Un;o++){let a=o/Un,c=r/Un,l=o+r*Un,m=n1(l),f=n1(93155+(o>>2)+(r>>2)*64),p=(Math.sin(a*6.283)*.86+Math.cos(c*6.283)*1.24+.034*Math.sin((a-c)*18.85))*31,u=Math.max(0,Math.sin(p))**4;e[n+l]=195+51*m-79*u-(m<.044?72:0),e[n+Un*Un+l]=91+94*m+68*f-(m<.08?48:0)-(f<.12?40:0)}let s=new Ir(e,Un,Un,t.length+2);return s.format=us,s.wrapS=s.wrapT=dn,s.magFilter=We,s.minFilter=cn,s.generateMipmaps=!0,s.needsUpdate=!0,s}h(eM,"makeArray");function i1(i,t,e,n=!1,s=!1,r,o,a){i.customProgramCacheKey=()=>n?"wreckDepth2":s?"wreckGlass6":o?"wreckCrater6":"wreckSkin6",i.onBeforeCompile=c=>{if(c.uniforms.wreckPose={value:t},c.uniforms.wreckScan=a,c.vertexShader=`
    uniform highp sampler2D wreckPose;
    uniform bool wreckScan;
    attribute vec2 slotLayer;
    varying vec3 vTile;
  `+c.vertexShader.replace("#include <uv_vertex>",`
    #include <uv_vertex>
    int row=int(slotLayer.x);
    vec4 a0=texelFetch(wreckPose,ivec2(0,row),0);
    vec4 a1=texelFetch(wreckPose,ivec2(1,row),0);
    vec4 a2=texelFetch(wreckPose,ivec2(2,row),0);
    vec4 a3=texelFetch(wreckPose,ivec2(3,row),0);
    if(!wreckScan)a0.w=0.;
    mat3 basis=mat3(a0.xyz,a1.xyz,a2.xyz);
    vTile=vec3(uv,slotLayer.y${s?" + (a0.w > 0.0 ? 64.0 : 0.0)":" + (a0.w > 0.0 ? 128.0 : 0.0)"});
  `).replace("#include <beginnormal_vertex>",`
    #include <beginnormal_vertex>
    objectNormal=basis*objectNormal;
  `).replace("#include <begin_vertex>",`
    vec3 transformed=basis*position+a3.xyz;
  `),!n){if(c.vertexShader=c.vertexShader.replace("#include <color_vertex>",`
    #include <color_vertex>
    if(a0.w>0.)vColor.rgb=vec3(a0.w,a1.w,a2.w);
  `),c.uniforms.wreckTiles={value:e},c.fragmentShader=`uniform highp sampler2DArray wreckTiles; varying vec3 vTile;
`+c.fragmentShader,s){c.fragmentShader=c.fragmentShader.replace("#include <envmap_fragment>",`if(vTile.z<64.){
`+id("0.","0.","step(32.,vTile.z)")+`
}`).replace("#include <map_fragment>","diffuseColor.rgb*=texture(wreckTiles,vec3(vTile.xy,mod(vTile.z,32.))).rrr;");return}rl(c,r),c.uniforms.plankMap={value:r.wood.map},c.uniforms.weatherAtlas={value:r.wood.weatherMap},c.vertexShader=`attribute vec3 oldUV; varying vec3 vOld;
`+c.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vOld=oldUV/512.;`),c.fragmentShader=`varying vec3 vOld;
`+Hh(r)+sd+c.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float kind=floor(vTile.z+.5);
    if(kind==80.)diffuseColor.rgb=aggregateFinish(vTile.xy,1.)*diffuseColor.rgb;
    else if(kind==64.)diffuseColor.rgb=plankFinish(diffuseColor.rgb,vTile.xy);
    else if(kind==81.||kind==82.)diffuseColor.rgb=coreFinish(diffuseColor.rgb,vTile.xy,kind==82.);
    else if(kind<128.){
     vec3 originalTint=diffuseColor.rgb;
     float texel=texture(wreckTiles,vec3(vTile.xy,mod(kind,32.))).r;
     diffuseColor.rgb*=texel;
     if(kind==32.+${Object.keys(r).indexOf("metal")}.||kind==96.+${Object.keys(r).indexOf("metal")}.){
       chipHeight+=.0018*texel;
       burnish=.31+.58*texel;
     }else if(kind==32.+${Object.keys(r).indexOf("wood")}.||kind==32.+${Object.keys(r).length}.){
       chipHeight+=.0029*texel;
       diffuseColor.gb*=vec2(.78,.58)+vec2(.25,.5)*texel;
     }
     if(kind<16.)diffuseColor.rgb=oldSurface(diffuseColor.rgb,kind,texel,vOld,vTile.xy,originalTint);
     if(kind==${Object.keys(r).indexOf("concrete")}.)chipHeight=relief+.0031*texel;
    }
  `),Xh(c),o&&(c.uniforms.scars={value:o},c.vertexShader=`attribute vec3 rest; varying vec3 vRest; flat varying int scarRow;
`+c.vertexShader.replace("int row=int(slotLayer.x);","int row=int(slotLayer.x); vRest=rest; scarRow=slotLayer.y>=96. ? -1 : row;").replace("if(a0.w>0.)vColor.rgb","if(a0.w>0.)scarRow=-1; if(a0.w>0.)vColor.rgb"),c.fragmentShader=j_+c.fragmentShader.replace("#include <alphamap_fragment>",`if(scarRow>=0){ vec3 meta=texelFetch(scars,ivec2(0,scarRow),0).xyz; float grainAxis=meta.z; int scarCount=int(meta.x); float ductile=meta.y; float originalHeight=chipHeight;
`+J_+`
 glazeLevel*=1.-spall;chipHeight-=originalHeight*spall;
}
#include <alphamap_fragment>`))}}}h(i1,"patch");var Kr=768;function s1(i,t,e,n,s,r){let o=new Float32Array(Kr*16),a=new Tn(o,4,Kr,ei,hi);a.needsUpdate=!0;let c=new Ae,l=h((E,L,P=Float32Array,B=!1)=>{let N=new vn(new P(s*L),L,B);return c.setAttribute(E,N),N},"attr"),m=l("position",3),f=l("normal",3,Int8Array,!0),p=l("uv",2),u=l("color",3,Uint8Array,!0),M=l("slotLayer",2,Uint16Array),b=n?null:l("oldUV",3,Int16Array),d=r?l("rest",3):null,g=r?new Tn(new Float32Array(Kr*52),13,Kr,ei,hi):null,x=n?t.glass.clone():new ts({shininess:8,specular:723721});x.map=null,x.vertexColors=!0;let v={value:!1};i1(x,a,e,!1,n,t,g,v);let S=new Ee(c,x),w=new ui,y=c.boundingSphere=new Ai,_=new Float32Array(Kr),T=new Uint32Array(Kr+1),A=new vn(s>65535?new Uint32Array(s*2):new Uint16Array(s*2),1).setUsage(Be);return c.setIndex(A),c.setDrawRange(0,0),S.visible=!1,S.receiveShadow=!0,S.castShadow=!n,n||(S.customDepthMaterial=new Io({depthPacking:yu}),i1(S.customDepthMaterial,a,e,!0,!1,null,null,v)),i.add(S),{mesh:S,poses:a,data:o,radii:_,scan:v,starts:T,reindex:!0,oldUV:b,rest:d,scars:g,position:m,normal:f,uv:p,color:u,slotLayer:M,capacity:s,used:0,count:0,uploaded:0,visible:0,live:0,normalCount:0,scanCount:0,select(E){v.value=E,c.setDrawRange(E?s:0,E?this.scanCount:this.normalCount),S.visible=c.drawRange.count>0},flush(){if(this.reindex){let P=0,B=0;for(let N=0;N<this.count;N++){if(!o[N*16+15])continue;let U=T[N+1];for(let F=T[N];F<U;F++)A.array[P++]=F;if(o[N*16+3])for(let F=T[N];F<U;F++)A.array[s+B++]=F}A.clearUpdateRanges(),P&&(A.addUpdateRange(0,P),B&&A.addUpdateRange(s,B),A.needsUpdate=!0),this.normalCount=P,this.scanCount=B,this.select(v.value),this.reindex=!1}if(!this.normalCount)return;let E=w.min,L=w.max;w.makeEmpty();for(let P=0;P<this.count;P++){let B=16*P;if(!o[B+15])continue;let N=_[P],U=o[B+12],F=o[B+13],k=o[B+14];E.x=Math.min(E.x,U-N),E.y=Math.min(E.y,F-N),E.z=Math.min(E.z,k-N),L.x=Math.max(L.x,U+N),L.y=Math.max(L.y,F+N),L.z=Math.max(L.z,k+N)}if(w.getBoundingSphere(y),a.needsUpdate=!0,this.used!==this.uploaded){for(let P of Object.values(c.attributes))P.addUpdateRange(this.uploaded*P.itemSize,(this.used-this.uploaded)*P.itemSize),P.needsUpdate=!0;this.uploaded=this.used}},dispose(){i.remove(S),a.dispose(),g?.dispose(),c.dispose(),x.dispose(),S.customDepthMaterial?.dispose()}}}h(s1,"page");function r1(i,t){let e=Object.keys(t),n=new Set,s=new Set,r=eM(t),o=!1,a=Array(8).fill(null),c=[];function l(d){if(d.capacity>32768||c.length>=2){d.dispose();return}i.remove(d.mesh),d.mesh.visible=!1,d.normalCount=d.scanCount=d.used=d.uploaded=d.live=d.count=d.visible=0,d.data.fill(0),d.oldUV&&d.oldUV.array.fill(0),d.scars&&d.scars.image.data.fill(0);for(let g of Object.values(d.mesh.geometry.attributes))g.clearUpdateRanges();c.push(d)}h(l,"recycle");function m(d){let g=d.lips?.length?[...d.scars||[],...d.lips].slice(-6):d.scars,x=d.mat==="glass",v=!x&&!!g?.length,S=Jh(d)?Qh(d):0,w=Jm(d),y=d.scars?.length?Qm(d,w):w,_=y.reduce((F,k)=>F+Math.max(0,k.xyz.length-6),0),T=(d.transient?2:0)+(x?1:0)+(v?4:0),A=a[T];if(!A||A.count>=Kr||A.used+_>A.capacity){let F=c.findIndex(k=>(k.key&5)===(T&5)&&k.capacity>=_);F<0?A=s1(i,t,r,x,Math.max(_,x?16384:32768),v):(A=c.splice(F,1)[0],i.add(A.mesh)),A.scan.value=o,A.reindex=!0,A.key=T,a[T]=A,n.add(A)}A.live++;let E=A.count++,L=d.originalSize||[d.w,d.h,d.d],P=d.uvOffset||[0,0,0],B=ll().fromArray(P).applyQuaternion(d.r||tM).negate().add(d),N=e1(Math.imul(d.id,275327));if(v){let F=A.scars.image.data,k=E*52;F[k]=g.length,F[k+1]=cd(d.mat),F[k+2]=L.indexOf(Math.max(...L)),g.forEach(([J,G,Q,ot,ut,lt],Y)=>{let nt=k+4+Y*8;F[nt]=J,F[nt+1]=G,F[nt+2]=Q,F[nt+3]=ut,F[nt+4+ot]=lt}),A.scars.needsUpdate=!0}let U=0;for(let{xyz:F,cut:k,steel:J,steelTip:G,rest:Q=F}of y){if(F.length<9)continue;let ot=J?"metal":k&&!x&&d.mat!=="metal"?["wood","siding","paint"].includes(d.mat)?"wood":"concrete":d.mat,ut=t[ot].map.repeat;Xo.fromArray(Q);for(let Tt=3;Tt<F.length-3&&(md.fromArray(Q,Tt).sub(Xo),gd.fromArray(Q,Tt+3).sub(Xo),xi.crossVectors(md,gd),!(xi.lengthSq()>1e-15));Tt+=3);if(xi.lengthSq()<=1e-15)continue;xi.normalize();let lt=Math.abs(xi.x)>Math.abs(xi.y)?Math.abs(xi.x)>Math.abs(xi.z)?0:2:Math.abs(xi.y)>Math.abs(xi.z)?1:2,Y=lt===0?2:0,nt=lt===1?2:1;((ot==="wood"||ot==="metal"||ot==="paint")&&L[nt]>L[Y]||ot==="roof"&&lt===1)&&([Y,nt]=[nt,Y]);let ct=k&&ot==="wood"&&L[lt]>L[Y],V=k&&!J&&d.mat==="concrete",D=k&&ot==="concrete"||ot==="brick",W=S&&lt===1&&!k,K=d.mat==="clay"||d.mat==="brick",Z=k&&!J&&(K||d.mat==="plaster"),it=V?80:Z?K?82:81:W?64:J?96+e.indexOf(ot):ct?e.length:D?e.length+1:e.indexOf(ot);mr.set(d.color),J?mr.set(G?14854778:8929575):V?mr.set(13420225).multiplyScalar(.85+.23*N):Z&&K?mr.lerp(t1.set(14124115),.54):k&&mr.lerp(t1.set(Q_[d.mat]||16045483),x?.96:.78).multiplyScalar(.89+N*.2);let pt=V||Z?1:ct?3.4:D?2.6:ut.x*(k?2.8:1),gt=V||Z?1:ct?3.4:D?2.6:ut.y*(k?2.1:1);for(let Tt=3;Tt<F.length-3;Tt+=3)for(let Ft=0;Ft<3;Ft++){let ht=Ft===0?0:Tt+3*(Ft-1),At=A.used++;v&&(A.rest.setXYZ(At,Q[ht]+P[0],Q[ht+1]+P[1],Q[ht+2]+P[2]),Ft===0&&Q!==F&&(Xo.fromArray(F),xi.crossVectors(md.fromArray(F,Tt).sub(Xo),gd.fromArray(F,Tt+3).sub(Xo)).normalize())),U=Math.max(U,F[ht]**2+F[ht+1]**2+F[ht+2]**2),A.position.setXYZ(At,F[ht],F[ht+1],F[ht+2]),A.normal.setXYZ(At,xi.x,xi.y,xi.z);let Gt=(Q[ht+Y]+P[Y]+L[Y]*.5)*(W?1:pt),X=(Q[ht+nt]+P[nt]+L[nt]*.5)*(W?S/L[nt]:gt);if(A.uv.setXY(At,Gt,X),!x&&!W&&!k){let Ct=B.y+Q[ht+1]+P[1],zt=(lt===0?B.z+Q[ht+2]+P[2]:B.x+Q[ht]+P[0])*.237+(lt===1?0:lt===0?B.x:B.z)*.173,q=lt===1?(B.z+Q[ht+2]+P[2])*.307+B.y*.173:Ct*.307;A.oldUV.setXYZ(At,Math.round(512*zt),Math.round(512*q),Math.round(512*Ct))}let mt=k&&!V?.72+.44*e1(Math.imul(ht+17*d.id,85297)):1;A.color.setXYZ(At,Math.min(1,mr.r*mt),Math.min(1,mr.g*mt),Math.min(1,mr.b*mt)),A.slotLayer.setXY(At,E,it+(k&&!J&&!V&&!Z?32:0))}}return A.starts[E+1]=A.used,A.radii[E]=Math.sqrt(U)+.005,{batch:A,slot:E,visible:!1}}h(m,"add");function f(d,g,x,v,S=!1){let{batch:w,slot:y}=d;if(!w)return;let _=!v;if(d.visible!==_&&(w.reindex=!0,d.visible=_,w.visible+=_?1:-1),S&&(d.batch=null,--w.live===0)){s.delete(w),n.delete(w),l(w),a[w.key]===w&&(a[w.key]=null);return}let T=16*y,A=w.data;v?A.fill(0,T,T+16):(g.toArray(A,T),x&&(A[T+3]=x.r,A[T+7]=x.g,A[T+11]=x.b)),s.add(w)}h(f,"set");function p(){for(let d of s)d.flush();s.clear()}h(p,"flush");function u(){for(let d of c)d.dispose();c.length=0;for(let d of n)d.dispose();n.clear(),a.fill(null),s.clear()}h(u,"reset");function M(d){o=d;for(let g of n)g.select(d)}h(M,"setX");function b(d){for(let g of[0,1,4]){let x=s1(d,t,r,g===1,3,g===4);x.mesh.visible=!0,x.mesh.geometry.setDrawRange(0,3),x.scars&&(x.scars.needsUpdate=!0)}}return h(b,"warm"),{add:m,set:f,flush:p,reset:u,setX:M,warm:b}}h(r1,"shardRenderer");var fn=h((...i)=>new j(...i),"V"),ss=h(()=>new he,"M"),xs=h(()=>new we,"Q"),o1=fn(1,1,1),a1=ss().makeScale(0,0,0),nM=ss(),iM=ss();async function l1(i,t,e){let n=sM(i,t),s=n.next();for(;!s.done;)await e(),s=n.next();return s.value}h(l1,"buildRendererAsync");function*sM(i,t){let e=yield*km(),n=new rn,s={},r=[],o=new Set,a=new Map,c=new Map;yield;let l=Bm(i,e),m=new Set,f=new Set;function p(R){if(!m.size)return;let rt=R.position,xt=performance.now(),dt=h(_t=>{m.delete(_t),!_t.hidden&&_t.idx>=0&&yt(_t)},"finish");if(m.size>3&&!g.active)for(let _t of m){let St=_t.current.elements;(St[12]-rt.x)**2+(St[13]-rt.y)**2+(St[14]-rt.z)**2<36&&dt(_t)}for(let _t of m)if(dt(_t),!g.active&&performance.now()-xt>3.5)break}h(p,"finishDents");let u=r1(i,e),M=Xm(i,e,t.nodes),b=new Map,d=new Map;yield;let g=new $h((R,rt)=>{R.p.core&&(D=W=!0),!R.shard&&R.idx<0!=!!R.hidden&&(Q=!0,ot.add(R.p.lot)),yt(R,rt)},R=>{if((R.shard.clay?M:u).set(R.shard,R.current,null,!0,!0),R.p.id<0){S.delete(R);return}S.delete(R),r[R.p.id]={p:{mat:R.p.mat,color:R.p.color},hidden:!0}}),x=Km(M,g),v=[],S=new Set,w=new Uint32Array(t.lots.length),y=new Int8Array(t.lots.length).fill(-1),_=fn(),T=xs(),A=fn(0,1,0),E=fn(),L=[],P=new Map,B=new Map,N=0,U=!1,F=0;function k(R,rt,xt){let dt=nM.compose(rt,xt,o1).elements,_t=R.off.elements;dt[12]+=dt[0]*_t[12]+dt[4]*_t[13]+dt[8]*_t[14],dt[13]+=dt[1]*_t[12]+dt[5]*_t[13]+dt[9]*_t[14],dt[14]+=dt[2]*_t[12]+dt[6]*_t[13]+dt[10]*_t[14];for(let St of R.items){let kt=St.current.elements,Yt=St.rest.elements;for(let te=0;te<16;te+=4){let ne=Yt[te],Jt=Yt[te+1],re=Yt[te+2];kt[te]=dt[0]*ne+dt[4]*Jt+dt[8]*re,kt[te+1]=dt[1]*ne+dt[5]*Jt+dt[9]*re,kt[te+2]=dt[2]*ne+dt[6]*Jt+dt[10]*re}kt[12]+=dt[12],kt[13]+=dt[13],kt[14]+=dt[14],g.mark(St),yt(St)}}h(k,"transform");let J=h((R,rt)=>Math.floor(R/3)*4096+Math.floor(rt/3),"tileKey");for(let R of t.nodes)if(!(R.role!=="floor"&&R.role!=="foundation"||R.rx||R.rz||Math.min(R.w,R.d)<.29))for(let rt=Math.floor((R.x-R.w/2)/3);rt<=Math.floor((R.x+R.w/2)/3);rt++)for(let xt=Math.floor((R.z-R.d/2)/3);xt<=Math.floor((R.z+R.d/2)/3);xt++){let dt=rt*4096+xt;P.has(dt)||P.set(dt,[]),P.get(dt).push(R)}let G=0,Q=!0,ot=new Set,ut=new Set,lt=t.lots.map(()=>[]),Y=t.lots.map(()=>[]),nt=new ze(n,new _n,Math.max(1,t.nodes.reduce((R,rt)=>R+(rt.core?1:0),0)));nt.name="X-ray structural frame",nt.instanceMatrix.setUsage(Be),nt.instanceColor=new pn(new Float32Array(nt.instanceMatrix.count*3),3).setUsage(Be),nt.count=0,nt.visible=!1,nt.frustumCulled=!1,i.add(nt);let ct=new Int8Array(t.lots.length),V=0,D=!0,W=!0,K=!1,Z=t.lots.map(()=>[]);for(let R=0;R<t.edges.length;R+=2)Z[t.nodes[t.edges[R]].lot].push(R);yield;let it=new Map,pt=new jt(12119807),gt=new jt(6653370),Tt=new jt(16728870),Ft=new jt(16750148),ht=new Map,At=[];function Gt(R){let rt=ht.get(R);return rt||(rt=new jt(R),ht.set(R,rt)),rt}h(Gt,"pigment");let X=new _n({color:4390900,depthTest:!0,toneMapped:!1});X.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    // Pull the depth a few centimetres toward the eye through the joint casing.
    vec4 face=projectionMatrix*vec4(mvPosition.xy,mvPosition.z+.09,1.);
    if(face.w>.12)gl_Position.z=face.z*gl_Position.w/face.w;
  `)};let mt=!1,Ct=new ze(new Ji(.041,0),X,Math.min(9e3,t.edges.length/2));Ct.renderOrder=25,Ct.frustumCulled=!1,i.add(Ct);for(let[R,rt]of Object.entries(e)){if(R==="clay")continue;let xt=t.nodes.filter(St=>St.mat===R).length,dt=new ze(n.clone(),rt,Math.max(24,xt+64));dt.items=[];let _t=new pn(new Float32Array(dt.instanceMatrix.count*3),3);if(dt.geometry.setAttribute("restOrigin",_t.setUsage(Be)),R==="wood"){let St=new pn(new Uint8Array(dt.instanceMatrix.count),1);dt.geometry.setAttribute("boardCount",St.setUsage(Be))}dt.castShadow=R!=="glass",dt.receiveShadow=!0,dt.count=0,dt.frustumCulled=!1,dt.instanceMatrix.setUsage(Be),i.add(dt),s[R]=dt}function zt(){if(!f.size)return;let R=performance.now(),rt=0;for(let xt of f)if(f.delete(xt),!xt.hidden&&(xt.shard=u.add(xt.p),xt.p.faces=!0,yt(xt,!0),!g.active&&++rt>=96&&!(rt%16)&&performance.now()-R>2.5))break}h(zt,"stageChips");function q(R,rt=!1,xt=!1,dt=!1){let _t=dt?{waiting:!0}:R.clay?M.add(R):R.faces?u.add(R):null,St=_t?null:s[R.mat],kt=-1;_t&&!R.clay&&!dt&&(R.faces=!0);let Yt=R.r?xs().copy(R.r):xs().setFromEuler(new yn(R.rx,0,R.rz)),te=ss().compose(fn(R.x,R.y,R.z),Yt,_t&&!R.clay?o1:fn(R.w,R.h,R.d)),ne=R.w*R.d*R.h,Jt=R.core||R.mat==="glass"||R.role==="skin"||ne>.055?3:ne>.013?2:1,re=!_t&&Jh(R)?Qh(R):0,Le={mesh:St,idx:kt,scanIdx:-1,shard:_t,rest:te,current:te,p:R,hidden:!1,detached:rt,stressed:!1,lod:Jt,boards:re,pendingToken:null,mergeToken:null,mergeSlot:0,visitToken:null,record:null,refs:0};return R.id>=0&&(r[R.id]=Le),_t?(xt||(g.mark(Le),R.clay&&R.core&&S.add(Le)),dt?f.add(Le):yt(Le,!0)):(lt[R.lot].push(Le),R.core&&Y[R.lot].push(Le)),Le}h(q,"put");let ee=t.nodes.filter(R=>R.mat==="brick"&&R.role==="skin"&&R.h>.7&&Math.max(R.w,R.d)>1.25),Xt=fn(1/0,1/0,1/0);function Zt(R,rt,xt){return Zh(t.nodes[R]).bricks.map((dt,_t)=>!rt||rt[_t]?q({...dt,id:-(1+R*4096+_t)},!1,xt):null)}h(Zt,"cells");function H(R,rt){d.delete(R);for(let xt of rt)M.set(xt.shard,xt.current,null,!0,!0);yt(r[R])}h(H,"retireDetail");function st(R){let rt=R.position;if(!Q&&rt.distanceToSquared(Xt)<.16)return;Xt.copy(rt);let xt=[];if(!g.active)for(let St of ee){let kt=r[St.id];if(y[St.lot]!==1||kt.hidden||kt.detached||kt.current!==kt.rest)continue;let Yt=Math.max(0,Math.abs(rt.x-St.x)-St.w*.5),te=Math.max(0,Math.abs(rt.z-St.z)-St.d*.5),ne=Yt*Yt+te*te+(rt.y-St.y)**2,Jt=d.has(St.id);ne<(Jt?61:39)&&xt.push({id:St.id,rank:ne-(Jt?4:0)})}xt.sort((St,kt)=>St.rank-kt.rank);let dt=new Map,_t=0;for(let{id:St}of xt){let kt=r[St].p,Yt=d.get(St)?.length??(Math.round(Math.max(kt.w,kt.d)/.22)+1)*Math.round(kt.h/.08)*Math.round(Math.min(kt.w,kt.d)/.11);_t+Yt>1550||(dt.set(St,1),_t+=Yt)}for(let[St,kt]of d)dt.has(St)||H(St,kt);for(let St of dt.keys())d.has(St)||(d.set(St,Zt(St,null,!0)),yt(r[St]))}h(st,"nearby");function wt(R,rt){let xt=b.get(R);if(!xt&&rt){if(xt=d.get(R),xt){d.delete(R);for(let St=0;St<xt.length;St++){let kt=xt[St];rt[St]?(kt.p.core&&S.add(kt),g.mark(kt)):(M.set(kt.shard,kt.current,null,!0,!0),xt[St]=null)}}else xt=Zt(R,rt,!1);b.set(R,xt),xt.culled=!1,bt(R,xt)}if(!xt)return;let dt=t.nodes[R],_t=dt.w>=dt.d;for(let St=0;St<xt.length;St++){let kt=xt[St];if(kt){if(!rt?.[St]){kt.hidden=!0,g.mark(kt),yt(kt),xt[St]=null;continue}if(rt[St]>1&&kt.current===kt.rest){let Yt=rt[St]===2?-1:1,te=.009+.016*(St*197%31)/31,ne=Yt*(St*137%19-9)*.009;kt.current=ss().makeRotationFromEuler(new yn(_t?ne:0,ne*.91,_t?0:ne)).scale(fn(kt.p.w,kt.p.h,kt.p.d)).setPosition(kt.p.x+(_t?0:Yt*te),kt.p.y,kt.p.z+(_t?Yt*te:0)),g.mark(kt),yt(kt)}}}rt||b.delete(R)}h(wt,"bond");function bt(R,rt){let xt=y[t.nodes[R].lot]===0;if(rt.culled!==xt){rt.culled=xt;for(let dt of rt)dt&&yt(dt)}}h(bt,"visibility");let I=h(R=>R.detached?Ft:R.stressed?Tt:R.p.role==="foundation"?gt:pt,"scanTint");function C(R){nt.setMatrixAt(R.scanIdx,R.hidden?a1:R.current),nt.setColorAt(R.scanIdx,I(R)),K=!0}h(C,"scanPose");function et(R,rt){if(mt){if(D){V++,nt.count=0;for(let xt=0;xt<Y.length;xt++){let dt=ct[xt];if(!(!dt&&!ut.has(xt)))for(let _t of Y[xt]){let St=_t.current.elements;_t.hidden||!dt&&(!_t.detached||(R-St[12])**2+(rt-St[14])**2>3025)||(_t.scanGeneration=V,_t.scanIdx=nt.count++,C(_t))}}D=!1}W&&(Ot(),W=!1)}}h(et,"scanFrame");function yt(R,rt=!1){let{mesh:xt,idx:dt,p:_t}=R,St=R.hidden||_t.parent!=null&&_t.id<0&&y[_t.lot]===0;if(R.shard){if(R.shard.waiting)if(g.active&&!R.hidden)f.delete(R),R.shard=u.add(_t),_t.faces=!0;else return;R.shard.clay?M.set(R.shard,R.current,mt&&_t.core?I(R):null,St):u.set(R.shard,R.current,_t.core?I(R):null,St);return}mt&&_t.core&&(R.scanGeneration===V&&!D?C(R):!R.hidden&&ct[_t.lot]&&(D=!0));let kt=(R.revision||_t.shape==="ball"||R.history)&&l.show(R,!1,!g.active&&m.has(R));dt<0||(xt.setMatrixAt(dt,St||kt||d.has(_t.id)?a1:R.current),xt.lo=Math.min(xt.lo??dt,dt),xt.hi=Math.max(xt.hi??dt,dt),o.add(xt),rt&&(xt.setColorAt(dt,Gt(_t.color)),xt.tintLo=Math.min(xt.tintLo??dt,dt),xt.tintHi=Math.max(xt.tintHi??dt,dt)))}h(yt,"bake");function vt(R){let rt=[],xt=t.edges,dt=fn(),_t=fn(),St=fn(-.5,-.5,-.5),kt=fn(.5,.5,.5),Yt=h((te,ne)=>te.applyMatrix4(iM.copy(ne).invert()).clamp(St,kt).applyMatrix4(ne),"closest");for(let te of Z[R]){let ne=r[xt[te]],Jt=r[xt[te+1]];if(!(!ne.p.core||!Jt.p.core)){_t.copy(Jt.p);for(let re=0;re<2;re++)Yt(dt.copy(_t),ne.rest),Yt(_t.copy(dt),Jt.rest);dt.distanceToSquared(_t)<.1089&&rt.push({a:xt[te],b:xt[te+1],pose:ss().makeTranslation(dt.lerp(_t,.5))})}}return it.set(R,rt),rt}h(vt,"buildSockets");function Ot(){if(Ct.visible=mt,!!mt){At.length=0,At.revision=(At.revision||0)+1;for(let R=0;R<y.length;R++)ct[R]===1&&At.push(...it.get(R)||vt(R));Ct.count=0;for(let R of At){let rt=r[R.a],xt=r[R.b];if(!(rt.hidden||xt.hidden||rt.detached||xt.detached)){if(Ct.count>=Ct.instanceMatrix.count)break;Ct.setMatrixAt(Ct.count++,R.pose)}}Ct.count&&(Ct.instanceMatrix.clearUpdateRanges(),Ct.instanceMatrix.addUpdateRange(0,Ct.count*16),Ct.instanceMatrix.needsUpdate=!0)}}h(Ot,"nails");function Bt(){m.clear(),f.clear(),l.reset(),g.reset(),x.reset(),M.reset(),d.clear(),Xt.setScalar(1/0),b.clear(),u.reset(),c.clear(),a.clear(),S.clear(),r.length=t.nodes.length,v.length=0,L.length=N=F=0,B.clear(),U=!1,w.fill(0),y.fill(-1),Q=!0,nt.count=0,D=W=!0,ct.fill(0),ut.clear(),ot.clear(),G=0,o.clear();for(let R of Object.values(s))R.count=0,R.items.length=0,R.lo=R.hi=R.tintLo=R.tintHi=R.from=R.to=void 0;for(let R of r)R.idx=R.scanIdx=-1,R.current=R.rest,R.hidden=R.detached=R.stressed=!1,R.history=R.record=null,R.refs=R.revision=R.scanGeneration=0;Ot()}h(Bt,"reset");function It(R,rt){R.getWorldDirection(_);let xt=R.position.x,dt=R.position.z,_t=Math.hypot(_.x,_.z),St=Math.tan(R.fov*Math.PI/360),kt=Math.cos(Math.atan(St*R.aspect)+.26),Yt=rt==="lite"?103:rt==="balanced"?137:173;for(let te of t.sites){let ne=te.x-xt,Jt=te.z-dt,re=Math.hypot(ne,Jt),Le=y[te.id],Ke=(_t<.52||re<39||ne*_.x+Jt*_.z>_t*(kt*re-(Le>0?27:18)))&&re<Yt+(Le>0?5:0)?re<43+(Le===1?5:0)?1:re<76+(Le===2?5:0)?2:3:0;if(mt){let Pn=Ke&&re<78+(ct[te.id]?5:0)?Ke:0;Pn!==ct[te.id]&&(ct[te.id]=Pn,D=!0)}Ke!==Le&&(y[te.id]=Ke,ot.add(te.id),Q=W=!0)}if(st(R),et(xt,dt),!!Q){for(let[te,ne]of b)bt(te,ne);for(let te of ut)ot.add(te);for(let te of ot){let ne=y[te];for(let Jt of lt[te]){let re=Jt.mesh,Le=Jt.current.elements,Ge=!Jt.hidden&&(ne&&Jt.lod>=ne||Jt.detached&&(xt-Le[12])**2+(dt-Le[14])**2<=3025),Ke=Jt;if(Ge)if(Jt.idx<0)Jt.idx=re.count++,G++;else continue;else{if(Jt.idx<0)continue;let Fn=Jt.idx;if(Jt.idx=-1,G--,Ke=re.items.pop(),Fn===--re.count)continue;Ke.idx=Fn}let Pn=Ke.idx;re.items[Pn]=Ke,re.geometry.attributes.restOrigin.setXYZ(Pn,Ke.p.x,Ke.p.y,Ke.p.z),re===s.wood&&re.geometry.attributes.boardCount.setX(Pn,Ke.boards),re.from=Math.min(re.from??Pn,Pn),re.to=Math.max(re.to??Pn,Pn),yt(Ke,!0)}}ot.clear();for(let te of Object.values(s))if(te.from!=null){for(let ne of[te.geometry.attributes.restOrigin,te.geometry.attributes.boardCount])ne&&O(ne,te.from,te.to);te.from=te.to=void 0}l.cull(),Q=!1}}h(It,"cull");function Lt(R){for(let rt of R.items)g.mark(rt),rt.hidden=!0,yt(rt),!rt.shard&&rt.idx>=0&&(Q=!0,ot.add(rt.p.lot))}h(Lt,"retire");function Ht(R,rt,xt,dt,_t,St,kt=!1){let Yt=R.map(at=>r[at]),te=fn(...St),ne=te.length(),Jt=ss().makeTranslation(-rt[0],-rt[1],-rt[2]),re=Yt[0].p,Le=re.r?xs().copy(re.r):xs().setFromEuler(new yn(re.rx,0,re.rz)),Ge=fn(re.w,re.h,re.d),Ke=fn(),Pn=0;for(let at of Yt)at.current===at.rest&&(at.current=ss()),Pn+=at.p.volume||at.p.w*at.p.h*at.p.d;if(Yt.length>1){let at=Le.clone().invert(),Nt=fn(1/0,1/0,1/0),Rt=fn(-1/0,-1/0,-1/0);for(let{p:Dt}of Yt)E.copy(Dt).addScaledVector(Ke.fromArray(rt),-1).applyQuaternion(at),Ge.set(Dt.w,Dt.h,Dt.d).multiplyScalar(.5),Nt.min(E.sub(Ge)),Rt.max(E.addScaledVector(Ge,2));Ge.subVectors(Rt,Nt),Ke.addVectors(Rt,Nt).multiplyScalar(.5)}let Fn=Math.min(Ge.x,Ge.y,Ge.z),no=fn().setComponent(Fn===Ge.y?1:Fn===Ge.x?0:2,1).applyQuaternion(Le),Wi=Math.sqrt(Pn)*(re.mat==="wood"&&Math.max(Ge.x,Ge.y,Ge.z)>.5?2:1),z={p:fn(...xt),q:xs().fromArray(dt),v:fn(..._t),axis:te.normalize(),speed:ne,items:Yt,off:Jt,frame:Le,size:Ge,mid:Ke,normal:no,born:N,priority:Wi,flat:null,bounced:kt,wait:0,base:null,surface:0};z.height=$(z),kt?(z.surface=Ut(z,z.p.y-z.height+.08),z.fixed=!0,z.v.set(0,0,0),z.speed=0,Vt(z),L.push(z)):v.push(z)}h(Ht,"drift");function $(R){let{x:rt,y:xt,z:dt,w:_t}=T.multiplyQuaternions(R.q,R.frame),St=2*(rt*xt+dt*_t),kt=1-2*(rt*rt+dt*dt),Yt=2*(xt*dt-rt*_t);return .5*(R.size.x*Math.abs(St)+R.size.y*Math.abs(kt)+R.size.z*Math.abs(Yt))-(R.mid.x*St+R.mid.y*kt+R.mid.z*Yt)}h($,"extent");function Ut(R,rt){let{x:xt,z:dt}=R.p,_t=Math.round(xt/60),St=Math.round((dt+12)/56),kt=Math.abs(xt-_t*60),Yt=Math.abs(dt+12-St*56),te=Math.abs(_t)<=2&&Math.abs(St)<=2&&kt<26&&Yt<24&&(kt>=24||Yt>=22)?.069:.002;R.base=null;let ne=P.get(J(xt,dt));if(ne)for(let Jt of ne){let re=Jt.y+Jt.h*.5;if(re>rt+.025||re<=te||Math.abs(xt-Jt.x)>Jt.w*.5||Math.abs(dt-Jt.z)>Jt.d*.5)continue;let Le=r[Jt.id];!Le.hidden&&!Le.detached&&(te=re,R.base=Le)}return te}h(Ut,"ground");function Pt(R){return R.base&&(R.base.hidden||R.base.detached)}h(Pt,"unsupported");function Wt(R,rt=!0){if(R.fixed)return R.p.y;let xt=(Math.floor(R.p.x*6)*8192+Math.floor(R.p.z*6))*1024+Math.floor(R.surface*16),dt=B.get(xt)||0;return rt&&B.set(xt,Math.min(.35,dt+Math.min(.17,Math.min(R.size.x,R.size.y,R.size.z)*.88))),R.surface+dt+R.height}h(Wt,"restHeight");function Vt(R){k(R,R.p,R.q)}h(Vt,"pose");function qt(R){E.copy(R.normal).applyQuaternion(R.q),E.y<0&&E.negate(),R.flat=xs().setFromUnitVectors(E,A).multiply(R.q),R.roll=.22,R.v.set(0,0,0),R.speed=0}h(qt,"land");function Qt(R,rt){if(R.flat&&Pt(R)&&(R.flat=null,R.base=null),R.flat){R.q.slerp(R.flat,Math.min(1,rt/R.roll)),R.roll-=rt,R.height=$(R);let _t=R.surface+R.height,St=Wt(R,!1);return R.p.y=Math.max(_t,R.p.y+(St-R.p.y)*Math.min(1,rt/(R.roll+rt))),R.roll>0?!1:(R.p.y=Wt(R),!0)}let xt=R.p.y-R.height;if(R.p.addScaledVector(R.v,rt),R.p.y-=6.75*rt*rt,R.v.y-=13.5*rt,R.q.premultiply(T.setFromAxisAngle(R.axis,R.speed*rt)),R.height=$(R),R.v.y>0)return!1;R.surface=Ut(R,xt);let dt=Wt(R,!1);return R.p.y>dt||(R.p.y=dt,R.bounced||R.v.y>-2?qt(R):(R.bounced=!0,R.v.multiplyScalar(.39),R.v.y*=-.61,R.speed*=.45)),!1}h(Qt,"advance");function ge(R){let rt=U;if(U=!1,L.length>3200&&(N>=F||L.length>4352)){F=N+2;for(let St of L){E.subVectors(St.p,R.position);let kt=E.length(),Yt=E.dot(_)<-2,te=N-St.born;St.rank=St.priority/((1+kt*.04)*(1+te*.035))*(Yt?.07:1),!Yt&&kt<38&&te<20&&(St.rank+=10)}let dt=L.slice().sort((St,kt)=>St.rank-kt.rank),_t=L.length;for(let St of dt){if(_t<=2900||_t<=4e3&&St.rank>=10)break;Lt(St),St.expired=!0,_t--,rt=!0}}if(!rt)return;B.clear();let xt=0;for(let dt of L){if(dt.expired)continue;if(Pt(dt)){dt.flat=null,dt.fixed=!1,dt.base=null,v.push(dt);continue}L[xt++]=dt;let _t=Wt(dt);Math.abs(_t-dt.p.y)>.001&&(dt.p.y=_t,Vt(dt))}L.length=xt}h(ge,"trim");function $t(R,rt){if(R<=0||g.active)return;if(ge(rt),v.length>2560){for(let _t of v)E.subVectors(_t.p,rt.position),_t.rank=_t.priority/(1+E.length()*.055),E.dot(_)<-2&&(_t.rank*=.065),_t.born<N&&(_t.rank+=.095);for(v.sort((_t,St)=>St.rank-_t.rank);v.length>2380;)Lt(v.pop())}N+=R;let xt=v.length>1100,dt=0;for(let _t of v){if(_t.wait+=R,xt&&N-_t.born>R&&_t.priority<.09&&_t.wait<.036&&(_t.items[0].p.id+Math.floor(N*60))%3){v[dt++]=_t;continue}let St=Math.min(5,Math.ceil(_t.wait*35)),kt=!1;for(let Yt=0;Yt<St&&!kt;Yt++)kt=Qt(_t,_t.wait/St);_t.wait=0,Vt(_t),kt?L.push(_t):v[dt++]=_t}v.length=dt}h($t,"tumble");function fe(R,rt,xt,dt){let _t=t.nodes[R],St=xs().setFromEuler(new yn(_t.rx,0,_t.rz)),kt=fn(...xt),Yt=kt.clone().sub(_t).applyQuaternion(St.clone().invert()),te=Dm(_t,Yt,!1,R,!0);for(let ne=0;ne<te.length;ne++){let{offset:Jt,w:re,h:Le,d:Ge,faces:Ke,volume:Pn}=te[ne],Fn=Jt.clone().applyQuaternion(St).add(_t),no={..._t,id:rt+ne,w:re,h:Le,d:Ge,volume:Pn,parent:R,r:St,faces:Ke,transient:!0,x:Fn.x,y:Fn.y,z:Fn.z,originalSize:[_t.w,_t.h,_t.d],uvOffset:Jt.toArray()};q(no,!0);let Wi=Fn.clone().sub(kt),z=Wi.length();Wi.normalize().multiplyScalar(.63+Math.min(7,dt/(1+z)));let at=(R*7+ne)*2.39996;Wi.x+=Math.sin(at)*.53,Wi.z+=Math.cos(at)*.53,Wi.y+=.35,Ht([no.id],Fn.toArray(),Fn.toArray(),[0,0,0,1],Wi.toArray(),[Math.cos(at)*3,1.73,Math.sin(at)*4])}}h(fe,"paneFall");function _e(R,rt,xt){let dt;for(let St of R)if(St[0]==="drift"){dt??=new Set;for(let kt of St[1])dt.add(kt)}let _t=0;for(let St of R){let[kt,Yt,te,ne]=St;if(kt==="paneFall"&&fe(...St.slice(1)),kt==="drift"&&Ht(...St.slice(1)),kt==="gone")for(let Jt of Yt){let re=r[Jt];Jt<t.nodes.length&&(w[re.p.lot]++,ut.add(re.p.lot),(re.p.role==="floor"||re.p.role==="foundation")&&(U=!0)),g.mark(re),re.detached=!0,re.p.core&&(mt||re.shard)&&yt(re,!0)}if(kt==="scar"){let Jt=r[Yt];g.mark(Jt),l.stain(Jt,te),m.add(Jt)}if(kt==="bond"&&wt(Yt,te),kt==="brick"&&q(Yt,!0),kt==="brickDust"&&x.add(Yt),kt==="takeBrick"&&x.take(Yt),kt==="extra"){Yt.transient=!!dt?.has(Yt.id);let Jt=Yt.transient&&!Yt.anchored&&dt.size>240&&++_t>80;q(Yt,!Yt.anchored,!1,Jt)}if(kt==="hide"){let Jt=r[Yt];Yt<t.nodes.length&&(Jt.p.role==="floor"||Jt.p.role==="foundation")&&(U=!0),g.mark(Jt),Jt.hidden=!0,yt(Jt),!Jt.shard&&Jt.idx>=0&&(Q=!0,ot.add(Jt.p.lot))}if(kt==="strain"&&(g.mark(r[Yt]),r[Yt].stressed=!0,yt(r[Yt],!0)),kt==="sag"){let Jt=r[Yt];if(Jt&&!Jt.hidden&&!Jt.detached){let[re,Le,Ge,Ke,Pn]=te,Fn=Jt.p;Jt.current===Jt.rest&&(Jt.current=ss()),Jt.current.makeRotationFromEuler(new yn(Ke,0,Pn)).multiply(Jt.rest).setPosition(Fn.x+re,Fn.y+Le,Fn.z+Ge),g.mark(Jt),yt(Jt)}}if(kt==="body"){let Jt={p:fn(),q:xs(),pos:fn(),quat:xs(),off:ss().makeTranslation(-ne[0],-ne[1],-ne[2]),items:te.map(re=>r[re]),fresh:!0};for(let re of Jt.items)re.current===re.rest&&(re.current=ss());c.set(Yt,Jt)}kt==="drop"&&(a.delete(Yt),c.delete(Yt))}if(R.length){for(let[St,kt]of d){let Yt=r[St];(Yt.hidden||Yt.detached||Yt.current!==Yt.rest)&&H(St,kt)}R.some(St=>St[0]==="gone"||St[0]==="hide")&&(W=!0)}for(let St=0;St<xt;St+=8){let kt=rt[St],Yt=c.get(kt);Yt&&(!Yt.fresh&&Yt.p.x===rt[St+1]&&Yt.p.y===rt[St+2]&&Yt.p.z===rt[St+3]&&Yt.q.x===rt[St+4]&&Yt.q.y===rt[St+5]&&Yt.q.z===rt[St+6]&&Yt.q.w===rt[St+7]||(Yt.p.fromArray(rt,St+1),Yt.q.fromArray(rt,St+4),Yt.fresh&&(Yt.pos.copy(Yt.p),Yt.quat.copy(Yt.q),Yt.fresh=!1),a.set(kt,Yt)))}}h(_e,"accept");function O(R,rt,xt){let dt=R.updateRanges[0],_t=R.itemSize,St=dt?Math.min(dt.start,rt*_t):rt*_t,kt=dt?Math.max(dt.start+dt.count,(xt+1)*_t):(xt+1)*_t;R.clearUpdateRanges(),R.addUpdateRange(St,kt-St),R.needsUpdate=!0}h(O,"upload");function tt(R,rt,xt,dt){It(rt,xt),p(rt),$t(dt,rt);let _t=1-Math.exp(-R*74);if(!g.active)for(let[St,kt]of a)kt.pos.lerp(kt.p,_t),kt.quat.slerp(kt.q,_t),kt.pos.distanceToSquared(kt.p)<1e-7&&Math.abs(kt.quat.dot(kt.q))>.9999999&&(a.delete(St),kt.pos.copy(kt.p),kt.quat.copy(kt.q)),k(kt,kt.pos,kt.quat);if(zt(),K){for(let St of[nt.instanceMatrix,nt.instanceColor])St.clearUpdateRanges(),nt.count&&(St.addUpdateRange(0,nt.count*St.itemSize),St.needsUpdate=!0);K=!1}for(let St of o)St.tintLo!=null&&(O(St.instanceColor,St.tintLo,St.tintHi),St.tintLo=St.tintHi=void 0),O(St.instanceMatrix,St.lo,St.hi),St.lo=St.hi=void 0;o.clear(),u.flush(),x.update(dt,rt.position),M.flush()}h(tt,"draw"),yield;let ft=performance.now();for(let R=0;R<t.nodes.length;R++)q(t.nodes[R]),(R&1023)===1023&&performance.now()-ft>6&&(yield,ft=performance.now());for(let R=0;R<Z.length;R++)vt(R),performance.now()-ft>6&&(yield,ft=performance.now());Ot();let Mt=!1;function Et(){if(Mt)return;Mt=!0;let R=new wn;return R.name="Damage program cache",R.visible=!1,l.warm(R),u.warm(R),M.warm(R),R.traverse(rt=>{rt.frustumCulled=!1}),i.add(R),R}return h(Et,"warm"),{warm:Et,reset:Bt,accept:_e,draw:tt,tape:g,get pendingDents(){return m.size},get pendingChips(){return f.size},pickBrick:x.pick,byId:r,pins:Ct,sockets:At,batches:s,structure:nt,loss:w,get visible(){return mt?nt.count:G},get drifting(){return v.length+x.count},get settled(){return L.length},get visualBricks(){return x.count},setX(R){if(R!==mt){mt=R;for(let rt of Object.values(s))rt.visible=!R;nt.visible=Ct.visible=R,D=W=!0,l.setX(R),u.setX(R),x.setX(R);for(let rt of S)rt.hidden||yt(rt,!0)}}}}h(sM,"build");function rM(){let t=new Uint8Array(4096),e=190943;for(let s=0;s<t.length;s++)t[s]=(e=Math.imul(e,1664525)+1013904223)>>>24;let n=new To(t,16,16,16);return n.format=us,n.wrapS=n.wrapT=n.wrapR=dn,n.minFilter=n.magFilter=We,n.needsUpdate=!0,n}h(rM,"turbulence");var oM=`
 varying vec2 vUv;
 uniform highp sampler2D zMap;
 uniform highp sampler2DShadow sunDepth;
 uniform sampler2D image;
 uniform vec2 invLens,clipPlanes,px;
 uniform mat4 worldFromEye,lightFromWorld;
 uniform vec3 sunDir;
 uniform vec4 cloud[4],density;
 uniform bool highDetail,hasPlume;
 uniform highp sampler3D turbulenceMap;
 uniform float wind;
 float jitter(){
   return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 }
 float highlight(vec2 uv){
   vec3 c=texture2D(image,uv).rgb;
   float brightness=dot(c,vec3(.33,.58,.09));
   return smoothstep(.68,1.,brightness);
 }
 void main(){
   vec3 ray=mat3(worldFromEye)*vec3((vUv*2.-1.)*invLens,-1.);
   vec3 origin=worldFromEye[3].xyz;
   float depth=clipPlanes.x/(1.-texture2D(zMap,vUv).x*clipPlanes.y);
   float path=min(26.,depth*length(ray));
   ray=normalize(ray);
   float dl=path/(highDetail?24.:12.);
   float bias=jitter();
   vec3 offset=ray*dl;
   vec3 q=origin+offset*bias;
   vec3 shadow=(lightFromWorld*vec4(q,1.)).xyz;
   vec3 ds=mat3(lightFromWorld)*offset;
   float light=0.,haze=0.;
   vec3 drift=vec3(.25,.47,.0625)*wind;
   for(int i=0;i<24;i++){
     if(!highDetail&&i>=12)break;
     vec2 boundary=smoothstep(vec2(.0),vec2(.055),min(shadow.xy,1.-shadow.xy));
     float lit=mix(.63,texture(sunDepth,vec3(shadow.xy,shadow.z-.00016)),boundary.x*boundary.y);
     float dust=0.;
     if(hasPlume)for(int j=0;j<4;j++){
       if(density[j]<=0.)continue;
       vec3 dv=(q-cloud[j].xyz)*cloud[j].w;
       float fall=max(0.,1.-dot(dv,dv));
       dust+=density[j]*fall*fall;
     }
     if(highDetail&&dust>.0001){
       vec3 st=(q-drift)*.09765625;
       float curl=textureLod(turbulenceMap,st,0.).r;
       float grit=textureLod(turbulenceMap,st.zxy*2.+.076*curl,0.).r;
       dust*=.27+1.58*smoothstep(.13,.87,.71*curl+.29*grit);
       lit*=1.-min(.32,dust*1.3);
     }
     float thick=.0044*(1.-.66*smoothstep(2.,17.,q.y))+min(.24,dust*1.52);
     float tau=thick*dl;
     // Rational half-step approximation to 1-exp(-tau). Near dust
     // attenuates the illumination of the more distant billows.
     float veil=(1.-haze)*tau/(1.+.5*tau);
     light+=veil*lit;
     haze+=veil;
     q+=offset;shadow+=ds;
   }
   float angle=clamp(.5+.5*dot(ray,sunDir),0.,1.);
   float scatter=.39+.42*angle*angle+1.57*pow(angle,18.);
   // Bloom seed is separate from haze. A bright window never changes
   // how much of the room is in shadow.
   vec2 r=px*2.4;
   float glare=(highlight(vUv+r)+highlight(vUv-r)+highlight(vUv+vec2(r.x,-r.y))+highlight(vUv+vec2(-r.x,r.y)))*.25;
   gl_FragColor=vec4(min(1.,scatter*light*3.),min(1.,haze*2.),min(1.,depth/26.),glare);
 }`,c1=`
 uniform sampler2D airMap;
 uniform vec2 fogPixel;
 uniform bool hasAir;
 vec3 atmosphere(vec3 base,float depth){
   if(!hasAir)return base;
   float d=min(1.,depth/26.);
   vec2 p=vUv/fogPixel-.5,f=fract(p);
   p=(floor(p)+.5)*fogPixel;
   vec4 scatter=vec4(0.);
   float weight=0.;
   for(int i=0;i<4;i++){
    vec2 side=vec2(float(i%2),float(i/2));
    vec4 s=texture2D(airMap,p+side*fogPixel);
    vec2 w=mix(1.-f,f,side);
    float b=(w.x*w.y+.06)/(1.+abs(s.b-d)*225.);
    scatter+=b*s;weight+=b;
   }
   scatter/=max(weight,.0001);
   vec2 x=vec2(fogPixel.x,0.),y=vec2(0.,fogPixel.y);
   float halo=(texture2D(airMap,vUv+x*1.8).a+texture2D(airMap,vUv-x*1.8).a+
     texture2D(airMap,vUv+y*1.8).a+texture2D(airMap,vUv-y*1.8).a)*.25;
   vec3 radiant=vec3(1.,.843,.617)*scatter.r*.265+vec3(.11,.145,.18)*scatter.g*.36;
   vec3 soft=vec3(1.,.876,.65)*(.073*halo+.019*scatter.a);
   return base*(1.-scatter.g*.38)+radiant+soft;
 }`;function h1(i,t,e,n,s){let r=new Wn(1,1,{depthBuffer:!1,generateMipmaps:!1}),o=Array.from({length:4},()=>new Ye),a=new Ye(0,0,0,0),c=Array.from({length:4},()=>({p:new j,life:0,age:0,strength:0})),l={...n,sunDepth:{value:null},worldFromEye:{value:null},lightFromWorld:{value:null},turbulenceMap:{value:rM()},wind:{value:0},hasPlume:{value:!1},cloud:{value:o},density:{value:a},sunDir:{value:new j}};Object.assign(n,{hasAir:{value:!1},airMap:{value:r.texture},fogPixel:{value:new oe}});let m=new Xe({vertexShader:e,fragmentShader:oM,uniforms:l,depthWrite:!1,depthTest:!1,blending:zi,toneMapped:!1}),f=new Ee(t,m);f.frustumCulled=!1;function p(b,d){let g=null,x=1/0;for(let v of c){if(v.life>v.age&&v.p.distanceToSquared(b)<4){v.strength=Math.min(1.3,Math.max(v.strength,d)+d*.1),v.p.lerp(b,.15),v.age=Math.min(v.age,.52),v.life=2.25+v.strength*3.35;return}let S=Math.max(0,v.life-v.age)*v.strength;S<x&&(x=S,g=v)}g.p.copy(b),g.age=0,g.strength=d,g.life=2.25+d*3.35}h(p,"burst");function u(b){l.wind.value=(l.wind.value+b)%8192,l.hasPlume.value=!1;for(let d=0;d<4;d++){let g=c[d],x=g.age+=b;if(x>=g.life){a.setComponent(d,0);continue}l.hasPlume.value=!0;let v=.46+g.strength*1.56+Math.sqrt(x)*1.31;o[d].set(g.p.x+x*.28,g.p.y+Math.sqrt(x)*.71,g.p.z+x*.08,1/v),a.setComponent(d,g.strength*.138*(1-x/g.life)**2)}}h(u,"advance");function M(b,d,g){let x=s?.shadow,v=x?.map?.depthTexture;if(n.hasAir.value=!!v?.compareFunction,!n.hasAir.value)return;let S=n.highDetail.value?.333:.235;r.setSize(Math.max(1,Math.ceil(b.x*S)),Math.max(1,Math.ceil(b.y*S))),n.fogPixel.value.set(1/r.width,1/r.height),l.sunDepth.value=v,l.lightFromWorld.value=x.matrix,l.sunDir.value.subVectors(s.position,s.target.position).normalize(),l.worldFromEye.value=d.matrixWorld,i.setRenderTarget(r),i.render(f,g)}return h(M,"render"),{burst:p,advance:u,render:M,reset(){for(let b of c)b.life=0;a.setScalar(0),l.hasPlume.value=!1,l.wind.value=0},dispose(){l.turbulenceMap.value.dispose(),m.dispose(),r.dispose()}}}h(h1,"airPass");function f1(i=!1){let t=["high","high","balanced","balanced","lite","lite"],e=i?2:0,n=0,s=0;function r(){n=s=0}h(r,"reset");function o(c){if(!c.length)return!1;let l=c[Math.floor(c.length*.6)],m=e<3?28:e===3?40:80;if(n=l>m?n+(l>68?2:1):0,s=l<17.6&&c[Math.floor(c.length*.9)]<23?s+1:0,n>=6&&e<t.length-1)e++;else if(s>=12&&e>0)e--;else return!1;return r(),!0}h(o,"observe");function a(c,l,m){let f=Math.min(Math.sqrt(28e5/l),m,1.5),p=Math.min(Math.sqrt(165e4/l),f,1),u=Math.min(Math.sqrt(85e4/l),p,.72);return c==="economy"?Math.min(u,.58,Math.sqrt(49e4/l)):c!=="auto"?c==="high"?f:c==="balanced"?p:u:[f,Math.sqrt(f*p),p,Math.sqrt(p*u),u,Math.min(u,.55)][e]}return h(a,"ratio"),{get mode(){return t[e]},observe:o,ratio:a,reset:r}}h(f1,"adaptiveQuality");var xd=`
 varying vec2 vUv;
 void main(){
   gl_Position=vec4(position.xy,0.,1.);
   vUv=position.xy*.5+.5;
 }`,aM=`
 uniform sampler2D image;
 uniform highp sampler2D zMap;
 uniform vec2 px,invLens;
 uniform vec2 clipPlanes;
 uniform bool highDetail;
 varying vec2 vUv;
 ${c1}

 // Positive view-space depth. Three uses the standard perspective projection.
 float viewDepth(vec2 uv){
   float d=texture2D(zMap,uv).r;
   return clipPlanes.x/(1.-d*clipPlanes.y);
 }
 vec3 offsetAt(vec2 stepPx,vec3 eyeRay,float centerZ){
   vec2 dv=stepPx*px;
   float z=viewDepth(vUv+dv);
   return eyeRay*(z-centerZ)+vec3(2.*dv*invLens*z,0.);
 }
 // The shorter of two one-sided tangents stays on the current surface at
 // cutouts and broken edges. This avoids outlining silhouettes against sky.
 vec3 tangentAt(vec2 stepPx,vec3 ray,float z){
   vec3 a=offsetAt(stepPx,ray,z);
   vec3 b=-offsetAt(-stepPx,ray,z);
   return dot(a,a)<dot(b,b)?a:b;
 }
 float blocker(vec2 dir,vec3 normalV,vec3 ray,float z,float radius){
   vec2 offsetPx=floor(dir*radius+.5);
   vec3 v=offsetAt(offsetPx,ray,z);
   float r2=dot(v,v);
   float invD=inversesqrt(max(1.e-7,r2));
   float a=max(0.,(dot(normalV,v)-.0012)*invD-.086);
   // Finite support keeps a distant building from darkening foreground rubble.
   return a*max(0.,1.-r2*1.6);
 }
 float obscurance(){
   float z=viewDepth(vUv);
   if(z>48.)return 0.;
   vec3 ray=vec3((2.*vUv-1.)*invLens,-1.);
   vec3 tx=tangentAt(vec2(1.,0.),ray,z);
   vec3 ty=tangentAt(vec2(0.,1.),ray,z);
   vec3 n=cross(tx,ty);
   n*=inversesqrt(max(dot(n,n),1.e-22));
   float width=2.*px.y*invLens.y*z;
   float radius=clamp(.48/width,2.4,26.);
   // Three pairs at two radii. Slight subpixel interleaving hides repeating
   // rings. No animated noise or temporal history during impact or rewind.
   float phase=fract(dot(floor(gl_FragCoord.xy),vec2(.25,.5)))-.375;
   vec2 dir=normalize(vec2(1.,.26+phase*.72));
   const mat2 rotate60=mat2(.5,.8660254,-.8660254,.5);
   const mat2 rotate30=mat2(.8660254,.5,-.5,.8660254);
   float o=0.;
   for(int i=0;i<3;i++){
     // Reuse the nearest pair for tight seams on broken surfaces. Keep
     // the distant pair for large overhangs. Sampling cost stays fixed.
     float r=highDetail?max(1.45,radius*(.105+.154*float(i))):mix(1.5,radius,.26+.22*float(i));
     o+=blocker(dir,n,ray,z,r)+blocker(-dir,n,ray,z,r);
     if(highDetail){
       vec2 side=rotate30*dir;
       o+=blocker(side,n,ray,z,radius)+blocker(-side,n,ray,z,radius);
     }
     dir=rotate60*dir;
   }
   return min(.69,o*(highDetail?.198:.328))*(1.-smoothstep(24.,48.,z));
 }
 float luma(vec3 c){return sqrt(max(0.,dot(c,vec3(.24,.66,.10))));}
 vec3 rgb(vec2 delta){return texture2D(image,vUv+delta).rgb;}
 // Restrict anti-aliasing to contrast edges, and blend only along contours.
 vec3 edgeColor(){
   vec3 c=rgb(vec2(0.));
   vec2 d=px*.75;
   float nw=luma(rgb(vec2(-d.x,d.y))),ne=luma(rgb(d));
   float sw=luma(rgb(-d)),se=luma(rgb(vec2(d.x,-d.y)));
   float l=luma(c);
   float lo=min(l,min(min(nw,ne),min(sw,se)));
   float hi=max(l,max(max(nw,ne),max(sw,se)));
   float contrast=hi-lo;
   if(contrast<max(.062,hi*.14))return c;
   vec2 dir=vec2(nw+ne-sw-se,nw+sw-ne-se);
   vec2 along=clamp(dir/(min(abs(dir.x),abs(dir.y))+.04+.035*(nw+sw+ne+se)),-3.,3.)*px;
   vec3 a=(rgb(along/6.)+rgb(-along/6.))*.5;
   vec3 b=.5*a+.25*(rgb(along*.5)+rgb(-along*.5));
   float y=luma(b);
   return mix(c,(y<lo||y>hi)?a:b,.84*smoothstep(.06,.22,contrast));
 }
 void main(){
   vec3 c=edgeColor();
   float ao=obscurance();
   c*=1.-vec3(1.,.961,.902)*ao;
   c=atmosphere(c,viewDepth(vUv));
   // A shallow S curve with cooler shade and a warm daylight shoulder.
   float lum=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(lum),c,1.022);
   c*=1.+(lum-.24)*(1.-lum)*.64;
   // Compress the high end gently so hazy clouds and light tubes retain color.
   vec3 peak=max(c-.68,0.);
   c=min(c,vec3(.68))+peak/(1.+peak*1.46);
   c+=vec3(.001,.002,.004)*(1.-lum)+vec3(.013,.003,-.011)*lum;
   gl_FragColor=vec4(clamp(c,0.,1.),1.);
   #include <colorspace_fragment>
 }`;function u1(i,t){let e=new oe,n=new Wn(1,1,{colorSpace:sn,generateMipmaps:!1,stencilBuffer:!1,depthTexture:new ji(1,1,Ci)}),s={image:{value:n.texture},zMap:{value:n.depthTexture},invLens:{value:new oe},clipPlanes:{value:new oe},px:{value:new oe},highDetail:{value:!0}},r=new Xe({vertexShader:xd,fragmentShader:aM,uniforms:s,depthWrite:!1,depthTest:!1,blending:zi,toneMapped:!1}),o=new Ae;o.setAttribute("position",new ce([-1,-1,0,3,-1,0,-1,3,0],3));let a=new Ee(o,r),c=new Br(-1,1,1,-1,0,1),l=new Ee(o,new Xe({uniforms:{image:s.image},vertexShader:xd,depthTest:!1,depthWrite:!1,blending:zi,toneMapped:!1,fragmentShader:`
   varying vec2 vUv;
   uniform sampler2D image;
   void main(){
    gl_FragColor=texture2D(image,vUv);
    #include <colorspace_fragment>
   }`}));l.frustumCulled=!1;let m=h1(i,o,xd,s,t);a.frustumCulled=!1;function f(M,b,d,g){if(d==="lite"||!b.isPerspectiveCamera||i.capabilities.isWebGL2===!1){i.clear(),i.render(M,b);return}if(i.getDrawingBufferSize(e),!e.x||!e.y)return;n.setSize(e.x,e.y);let x=b.projectionMatrix.elements;s.px.value.set(1/e.x,1/e.y),s.invLens.value.set(1/x[0],1/x[5]),s.clipPlanes.value.set(b.near,1-b.near/b.far),s.highDetail.value=d==="high",i.setRenderTarget(n),i.clear(),i.render(M,b),g||m.render(e,b,c),i.setRenderTarget(null),i.clear(),i.render(g?l:a,c)}h(f,"render");function p(){m.dispose(),n.dispose(),o.dispose(),r.dispose(),l.material.dispose()}h(p,"dispose");async function u(M,b,d){let g=i.getRenderTarget();d!=="lite"&&i.setRenderTarget(n);try{i.extensions.has("KHR_parallel_shader_compile")?await i.compileAsync(M,b):i.compile(M,b)}finally{i.setRenderTarget(g)}}return h(u,"prepare"),{render:f,dispose:p,air:m,prepare:u}}h(u1,"makeFinish");var fl=.6,nf=.225,tf=nf/fl,p1=j,_d=Math.PI,cl=_d*2,si=h((...i)=>new p1(...i),"v"),lM=si(0,1,0),cM=si(0,0,1);function vd(i){let e=new Uint8ClampedArray(262144),n=i==="steel"?new Uint8ClampedArray(e.length):null,s=1127,r=h(()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,"rand"),o=Float32Array.from({length:256*256},r),a=h((p,u)=>o[(p&255)+((u&255)<<8)],"at");function c(p,u,M,b){let d=p*M,g=u*b,x=Math.floor(d),v=Math.floor(g),S=d-x,w=g-v,y=(x+M)%M,_=(x+M+1)%M,T=(v+b)%b,A=(v+b+1)%b;return(1-w)*(a(y,T)*(1-S)+a(_,T)*S)+w*(a(y,A)*(1-S)+a(_,A)*S)}h(c,"noise");for(let p=0;p<256;p++)for(let u=0;u<256;u++){let M=(u+.5)/256,b=(p+.5)/256,d=c(M,b,7,9),g=r()-.5,x=(p*256+u)*4,v,S,w;if(i==="hickory"){let y=M+.009*Math.sin(cl*b)+.009*Math.sin(3*cl*b)+.023*d,_=c(y,b,77,6),T=Math.pow(.5+.5*Math.sin(cl*(y*26+.55*c(y,b,7,4))),5);v=169+63*_+42*d+g*18-29*T-(_<.19?30:0),S=v*(.85+.135*_),w=v*(.73+.23*_)}else if(i==="steel"){let y=c(M,b,81,58),_=c(M+.32*b+.003*d,b,197,5);v=115+d*74+g*33+y*61+54*_-(y<.16?56:0)+(_>.84?66:0),S=v*(.85+.15*Math.min(1,d*3)),w=v*(.7+.3*Math.min(1,d*3)),n[x]=102+66*y+g*16-(_>.84?43:0),n[x+1]=157+61*d+36*y-48*_,n[x+3]=255}else{let y=c(M,b,81,78),_=c(M+.07*d,b,16,21);v=137+40*_+42*d+38*y+g*42+16*Math.sin(u*2.4+p*1.5)-(_<.146?46:0)-(y<.14?22:0),S=v*(.9+.16*y),w=v*(.79+.23*y)}e[x]=v,e[x+1]=S,e[x+2]=w,e[x+3]=255}function l(p){let u=new Tn(new Uint8Array(p.buffer),256,256);return u.wrapS=u.wrapT=dn,u.magFilter=We,u.minFilter=cn,u.generateMipmaps=!0,u.anisotropy=2,u.needsUpdate=!0,u}h(l,"tiled");let m=l(e),f=n&&l(n);return m.colorSpace=sn,new Qi({vertexColors:!0,map:m,roughnessMap:f,bumpMap:f,bumpScale:28e-5,roughness:f?.84:i==="leather"?.7:.62,metalness:f?.18:0})}h(vd,"finish");function ef(i,t){let e=[],n=[],s=[],r=[],o=[],a=h((b,d)=>{let g=b.attributes,x=new jt(d),v=e.length/3;e.push(...g.position.array),n.push(...g.normal.array),s.push(...g.uv.array);for(let S=0;S<g.position.count;S++)r.push(x.r,x.g,x.b);for(let S of b.index.array)o.push(S+v);b.dispose()},"push");function c(b,d,g,x,v,S,w,y=0,_=0,T=0){let A=v<.035?new ti(1,8,5):new ti(1,12,8);A.scale(v/2,S/2,w/2).rotateX(y).rotateY(_).rotateZ(T).translate(d,g,x),a(A,b)}h(c,"oval");function l(b,d,g,x,v,S,w,y=0,_=0,T=0){let A=new rn(v,S,w);A.rotateZ(T).rotateY(_).rotateX(y).translate(d,g,x),a(A,b)}h(l,"strap");function m(b,d,g,x,v=x,S=8){let w=si(...d),y=si(...g),_=w.clone().lerp(y,.5),T=y.sub(w),A=new qn(v,x,T.length(),S);A.applyQuaternion(new we().setFromUnitVectors(lM,T.normalize())),a(A.translate(_.x,_.y,_.z),b)}h(m,"pipe");function f(b,d,g,x=12,v=8){let S=new ir(d.map(w=>si(...w)));if(a(new Fa(S,x,g,v),b),g>.004)for(let[w,y,_]of[d[0],d.at(-1)])c(b,w,y,_,g*2,g*2,g*2)}h(f,"bend");function p(b,d,g="y"){let x=h((w,y)=>{let[_,T,A]=b[w],E=y*cl/d,L=T*Math.cos(E),P=A*Math.sin(E);return g==="z"?si(L,-P,_):si(L,_,P)},"pos"),v=new jt,S=new p1;for(let w=0;w<b.length-1;w++)for(let y=0;y<d;y++){let _=[[w,y],[w+1,y],[w+1,y+1],[w,y+1]],T=e.length/3;for(let[A,E]of _){let L=x(A,E);S.crossVectors(x(w+1,E).sub(x(w,E)),x(A,E+1).sub(x(A,E-1))).normalize(),e.push(L.x,L.y,L.z),n.push(S.x,S.y,S.z),s.push(E/d,b[A][0]*1.42),v.set(b[w][3]),b[A][4]&&v.multiplyScalar(b[A][4]),r.push(v.r,v.g,v.b)}o.push(T,T+1,T+2,T,T+2,T+3)}}h(p,"profile");function u(b,d){let g=e.length/3,x=b[1].clone().sub(b[0]).cross(b[2].clone().sub(b[0])).normalize(),v=new jt(d);for(let S of b)e.push(S.x,S.y,S.z),n.push(x.x,x.y,x.z),r.push(v.r,v.g,v.b),s.push(S.x*4.5+S.z*2,S.y*5.4-S.z*5.1);for(let S=1;S<b.length-1;S++)o.push(g,g+S,g+S+1)}h(u,"panel"),t({push:a,oval:c,strap:l,pipe:m,bend:f,profile:p,panel:u});let M=new Ae;for(let[b,d,g]of[["position",e,3],["normal",n,3],["uv",s,2],["color",r,3]])M.setAttribute(b,new ce(d,g));return M.setIndex(o),new Ee(M,i)}h(ef,"part");function hM(i,t){let e=new wn,n=15902552,s=2367002;return e.add(ef(t,({profile:r,push:o})=>{o(new Ta(1,20).rotateX(_d*.5).scale(.028,1,.036).translate(0,-1.143,0),s),r([[-1.143,.028,.036,s],[-1.138,.033,.039,s],[-1.119,.034,.039,6762773],[-1.114,.033,.038,n],[-1.08,.03,.033,n,.76],[-.81,.026,.031,n,.81],[-.63,.027,.032,n],[-.57,.028,.032,n,.65],[-.51,.028,.033,n,.37],[-.43,.028,.033,n,.6],[-.364,.028,.033,n,.84],[-.32,.028,.033,n],[-.238,.029,.034,n],[-.182,.029,.034,n,.8],[-.157,.03,.034,n,.48],[-.1,.029,.033,s]],24)})),e.add(ef(i,({profile:r,pipe:o,strap:a,panel:c})=>{let M=[[0,.071,.077,.017,2368296],[.067,.071,.077,.017,2697002],[.11,.07,.075,.017,2434346],[.145,.071,.076,.017,3157554],[.154,.071,.076,.017,3683895],[.16,.07,.075,.017,6051928],[.17,.062,.067,.012,8486005],[.173,.058,.063,.012,11447720]],d=[...M.slice(1).reverse().map(([v,S,w,y],_)=>[-v,S,w,y,M[M.length-_-2][4]]),...M];function g([v,S,w,y],_){let T=[-S+y,-S,-S,-S+y,S-y,S,S,S-y],A=[w,w-y,-w+y,-w,-w,-w+y,w-y,w];return si(v,T[_&7],A[_&7])}h(g,"corner");for(let v=1;v<d.length;v++){let S=d[v-1],w=d[v];for(let y=0;y<8;y++){let _=y%2===0&&Math.abs(S[0]+w[0])<.31?6050893:S[4];c([g(S,y+1),g(w,y+1),g(w,y),g(S,y)],_)}}for(let v of[-1,1]){let S=v<0?d[0]:d.at(-1);c(Array.from({length:8},(w,y)=>g(S,y*v)),11447720);for(let w=0;w<28;w++){let y=w*2.399,_=.056*Math.sqrt((w+.5)/28);a(w%3===0?6907484:13814458,v*.1731,Math.sin(y)*_,Math.cos(y)*_,45e-5,6e-4+5e-4*(w%3),.003+.009*(w*7%9)/9,.4+.05*w)}}for(let v=0;v<44;v++){let S=.14*Math.sin(v*27.331),w=Math.abs(S),y=1-Math.max(0,Math.abs(w-.11)/.04),_=.0685+.0027*Math.cos(v*5.83)-.002*y;a(v%3===1?4404273:11839899,S,_-.1313+.003*y,_,6e-4+45e-5*(v%3),.004+.001*(v%8),6e-4,_d/4,0,.55*Math.cos(v*1.2))}r([[-.18,.029,.034,1447194],[-.178,.032,.037,8946043],[-.174,.033,.038,1447194],[-.169,.033,.038,16756278],[-.163,.034,.039,1447194],[-.16,.034,.039,5591127],[-.153,.034,.039,3947329],[-.115,.038,.043,6578276],[-.11,.038,.043,2368296],[-.106,.038,.043,4341831],[-.089,.04,.046,2631986],[-.078,.046,.05,1447194],[-.067,.048,.053,1447194]],24),o(1447194,[0,.07,0],[0,.073,0],.046,.042,12),o(8946043,[0,.073,0],[0,.074,0],.042,.04,12),o(12287045,[0,.074,0],[0,.075,0],.037,.036,14);for(let v of[-1,1])a(5326137,0,.075,v*.009,.06,.002,.004,0,.13);a(1447194,0,0,.0772,.132,.081,.002),a(16756278,0,0,.0784,.126,.075,.001);for(let v of[-.056,.056])o(1447194,[v,0,.0787],[v,0,.0795],.005,.004,10),o(8946043,[v,0,.0795],[v,0,.0802],.003,.0027,8);[[2,6,2,2,7],[7,5,5,5,7],[4,4,4,4,7],[6,5,6,5,6]].forEach((v,S)=>v.forEach((w,y)=>{for(let _=0;_<3;_++)if(w>>2-_&1){let T=(S-1.5)*.024+(_-1)*.006+(S<2?-.002:.002);a(1447194,T,.009*(2-y),.079,.0061,.0091,6e-4)}}));for(let v of[-1,1])a(9984546,0,v*.031,.079,.113,.002,5e-4)})),e}h(hM,"mallet");var yd=11822384,fM=14454089,uM=15120760,qo=3157552,dM=4341827,hl=1512985;function pM(i,t){return ef(i,({oval:e,pipe:n,bend:s})=>{let r=h(c=>c.map(([l,m,f])=>[l,m,f*t]),"arc");function o(c,l,m=uM){let f=r(c);s(hl,f,.0014,12,4);let p=new ir(f.map(u=>si(...u)));for(let u=0;u<l;u++){let M=p.getPoint(u/l),b=p.getPoint((u+.59)/l);n(m,M.toArray(),b.toArray(),.00165,.00165,4)}}h(o,"seam"),e(qo,.037,-.005,-t*.042,.114,.148,.073,0,-t*.14),e(yd,.044,.012,-t*.03,.114,.149,.068,0,-t*.32),e(5847077,.069,-.001,t*.004,.094,.132,.083,-t*.13),e(qo,.073,-.012,t*.013,.087,.127,.084,0,0,-.16),e(2631209,.038,.002,-t*.062,.098,.136,.049,0,-t*.28);for(let c=0;c<4;c++){let d=function(g,x){let v=b.getPoint(g),S=b.getTangent(g);return[v.x-S.z*Math.cos(x)*m*.96,v.y+Math.sin(x)*m*.96,v.z+S.x*Math.cos(x)*m*.96]};h(d,"padPoint");let l=.056-c*.037,m=[.018,.0186,.018,.0167][c],f=[.009,.017,.013,.001][c],p=c===3?.005:0,u=[[.022,l,-.047],[-.02,l+.003,-.042],[-.043+p,l+.002,-.026],[-.049+p,l,0],[-.039+p,l-.002,.03],[-.019,l-.006,.044],[f,l-.008,.048]];s([7095853,7030577,6308142,6306855][c],r(u),m,15,10);let M=u.slice(3).map(([g,x,v])=>[g-.0015,x,v+.003]);s(dM,r(M),m*.979,10,10);let b=new ir(M.map(g=>si(...g)));o(Array.from({length:7},(g,x)=>d(x/6,-.31)),8,10848872);for(let g=0;g<3;g++){let x=.38+g*.126;s(hl,r([d(x,-.16),d(x,.46),d(x,1)]),.00135,6,5)}}s(yd,r([[.076,.036,.009],[.052,.069,.035],[.021,.085,.052],[-.011,.083,.058],[-.037,.069,.052],[-.046,.046,.034]]),.024,16,10),e(yd,.057,.04,.026*t,.088,.094,.073,-t*.14,-t*.15),e(fM,.032,.059,.038*t,.068,.065,.058,-t*.13,-t*.41),o([[-.05,.058,.053],[-.031,.071,.074],[-.009,.083,.081],[.014,.089,.076]],9,9197354),e(qo,.059,.066,.043*t,.079,.044,.046,-t*.3,-t*.29,-.39),o([[.086,.047,.054],[.058,.052,.064],[.026,.061,.068],[.007,.068,.076]],9),o([[-.007,.069,.077],[-.029,.058,.073],[-.048,.043,.056],[-.059,.037,.041]],8);for(let c=0;c<4;c++){let l=.04+c*.009;s(hl,r([[l,.055,.063],[l+.008,.066,.061],[l+.015,.08,.051]]),.0014,5,5)}o([[.061,-.056,.038],[.076,-.022,.054],[.074,.019,.049],[.064,.041,.043]],12,10716259)})}h(pM,"glove");function mM(i){return ef(i,({profile:t,pipe:e})=>{t([[-.024,.044,.042,qo],[.002,.057,.053,5718327],[.019,.061,.062,qo],[.047,.068,.065,hl],[.053,.068,.065,14382876],[.059,.069,.066,16758837],[.063,.069,.066,9785892],[.066,.069,.066,hl],[.071,.069,.066,qo],[.077,.066,.065,2303015]],20,"z");for(let n=0;n<34;n++){let s=n*cl/34;e(4801606,[.06*Math.cos(s),.061*Math.sin(s),.019],[.068*Math.cos(s),.065*Math.sin(s),.046],.0016,.0016,4)}t([[.068,.061,.062,2762794],[.082,.068,.067,3815737],[.11,.075,.074,2961459],[.125,.079,.078,3948614],[.154,.073,.073,2697516],[.18,.086,.08,4342592],[.235,.078,.08,2566702],[.263,.085,.08,3685182],[.282,.095,.094,4672592],[.56,.103,.096,3685184],[1.45,.105,.109,2500915]],18,"z")})}h(mM,"sleeve");var d1=[.68,-.15,-.9,.888,.181,-.422,.426,-.025,.907,.49,1.046],gr=[[0,...d1],[.11,.78,-.046,-.84,.823,.306,-.48,.47,.02,.878,.472,1.017],[.21,.77,.154,-.85,.717,.504,-.47,.55,.038,.812,.43,.97],[.283,.58,.176,-.99,.571,.726,-.38,.542,.054,.817,.475,.951],[tf,.042,.037,-1.188,.21,.94,-.27,.25,.22,.946,.587,.854],[.418,.004,.004,-1.17,.18,.95,-.26,.19,.22,.94,.601,.849],[.53,-.123,-.092,-1.073,.116,.85,-.494,-.056,.49,.861,.626,.853],[.624,-.096,-.112,-1.023,.117,.804,-.55,-.076,.554,.811,.609,.865],[.793,.338,-.131,-.998,.557,.558,-.595,.326,.541,.766,.55,1.014],[1,...d1]];function gM(i,t){let e=1;for(;e<gr.length-1&&gr[e][0]<i;)e++;let n=gr[Math.max(0,e-2)],s=gr[e-1],r=gr[e],o=gr[Math.min(e+1,gr.length-1)],a=r[0]-s[0],c=(i-s[0])/a,l=c*c*(3-2*c);for(let m=1;m<s.length;m++){let f=e===1?0:(r[m]-n[m])/(r[0]-n[0])*(s[0]===tf?.18:1),p=e===gr.length-1?0:(o[m]-s[m])/(o[0]-s[0])*(r[0]===tf?.18:1);t[m]=s[m]*(1-l)+r[m]*l+a*c*(1-c)*((1-c)*f-c*p)}}h(gM,"interpolate");function m1(){let i=new wn,t=vd("leather"),e=hM(vd("steel"),vd("hickory")),n=[1,-1].map(p=>({s:p,hand:pM(t,p),arm:mM(t)}));i.add(e);for(let{hand:p,arm:u}of n)i.add(p,u);let s=new Float32Array(12),r=si(),o=si(),a=si(),c=si(),l=si(),m=si(),f=new he;return i.userData.pose=(p,u,M,b,d)=>{let g=Math.min(1,Math.max(0,1-p));gM(g,s);let x=Math.min(1,Math.abs(g-tf)*7),v=Math.max(0,1.76-u),S=e.position.set(s[1]*(1-.51*v*x)+x*M,s[2]+x*(b-d*.58-.095*v),s[3]-v*.29);o.fromArray(s,4),o.y+=x*(M*.71+b*.94),o.normalize(),r.fromArray(s,7),a.crossVectors(r,o).normalize(),r.crossVectors(o,a),e.quaternion.setFromRotationMatrix(f.makeBasis(r,o,a));for(let{s:w,hand:y,arm:_}of n)y.position.copy(S).addScaledVector(o,-s[w===1?10:11]),l.set(w*(.36+.104*u),-.639,-.27),r.set(.31,-.96,.19),a.crossVectors(r,o).normalize(),r.crossVectors(o,a).normalize(),y.quaternion.setFromRotationMatrix(f.makeBasis(r,o,a)),c.copy(y.position).addScaledVector(r,.072).addScaledVector(a,-w*.006),m.subVectors(l,c).normalize(),_.position.copy(c),_.quaternion.setFromUnitVectors(cM,m)},i}h(m1,"buildSledge");var rf=j,dl=Math.PI,bd=dl/2,on=2436147,vi=1317666,vs=3490122,ri=8424850,xM=12437960,$r=15952917,vM=16758059,sf=16772817,yM=11810832,ul=1154199,ks=6815743,Sd=3425108;function _M(i,t,e,n){if(!n)return new rn(i,t,e);n=Math.min(i*.48,t*.48,e*.48,n);let s=new rn(1,1,1,3,3,3),r=s.attributes.position,o=s.attributes.normal,a=new rf;for(let c=0;c<r.count;c++){let l=r.getX(c),m=r.getY(c),f=r.getZ(c);a.set(Math.abs(l)>.4?Math.sign(l):0,Math.abs(m)>.4?Math.sign(m):0,Math.abs(f)>.4?Math.sign(f):0).normalize(),r.setXYZ(c,Math.sign(l)*(i/2-n)+n*a.x,Math.sign(m)*(t/2-n)+n*a.y,Math.sign(f)*(e/2-n)+n*a.z),o.setXYZ(c,a.x,a.y,a.z)}return s}h(_M,"beveled");function Md(i,t){let e=i.map(()=>({pos:[],norm:[],rgb:[],idx:[]})),n=new wn;function s(l,m,f=0){let p=e[f],u=new jt(m),M=p.pos.length/3;p.pos.push(...l.attributes.position.array),p.norm.push(...l.attributes.normal.array);for(let b=0;b<l.attributes.position.count;b++)p.rgb.push(u.r,u.g,u.b);for(let b of l.index.array)p.idx.push(b+M);l.dispose()}h(s,"push");function r(l,m,f,p,u,M,b,d=0,g=0,x=0,v=0,S=0){let w=_M(u,M,b,d);g&&w.rotateX(g),x&&w.rotateY(x),v&&w.rotateZ(v),s(w.translate(m,f,p),l,S)}h(r,"box");function o(l,m,f,p,u,M,b=u,d="z",g=1,x=24){let v=new qn(b,u,M,x);d==="z"&&v.rotateX(bd),d==="x"&&v.rotateZ(-bd),s(v.translate(m,f,p),l,g)}h(o,"tube");function a(l,m,f,p,u=p,M=0){let b=new rf(...m),d=new rf(...f),g=d.clone().sub(b),x=b.lerp(d,.5),v=new qn(u,p,g.length(),14);v.applyQuaternion(new we().setFromUnitVectors(new rf(0,1,0),g.normalize())),s(v.translate(x.x,x.y,x.z),l,M)}h(a,"rod");function c(l,m,f,p,u){let M=[l+p*.115,m-.22,f+.24],b=[l+p*.02,m-.05,f+.039];a(Sd,M,b,.088,.055);for(let d=0;d<4;d++){let g=d*.019;a([vi,vs,u,on][d],[b[0]+p*g*.4,b[1]-g,b[2]+g],[b[0]+p*(g+.019)*.4,b[1]-g-.019,b[2]+g+.019],.057+g*.23,.059+g*.22)}r(on,l+p*.016,m,f+.013,.097,.104,.091,.025,.16),r(vs,l+p*.049,m,f+.013,.049,.083,.084,.016,.16);for(let d=0;d<4;d++){let g=m+.037-d*.023,x=f-.021+Math.abs(d-1.5)*.005;r(vi,l-p*.015,g,x,.09,.024,.042,.009,.04,.26*p,.04*p),r(3883847,l+p*.042,g,x,.042,.021,.045,.007,.08,.31*p),r(5068380,l+p*.06,g+.003,x,.011,.015,.026,.003)}r(on,l-p*.031,m+.028,f+.023,.038,.054,.083,.016,.64,-.37*p),r(vs,l-p*.04,m+.044,f-.004,.03,.03,.044,.012,.54,-.42*p),r(u,l+p*.071,m-.015,f+.031,.005,.04,.015,.002,.24)}return h(c,"glove"),t(r,o,a,c),e.forEach((l,m)=>{if(!l.pos.length)return;let f=new Ae;for(let[p,u]of[["position",l.pos],["normal",l.norm],["color",l.rgb]])f.setAttribute(p,new ce(u,3));f.setIndex(l.idx),n.add(new Ee(f,i[m]))}),n}h(Md,"assembly");function g1(){let i=new Dr,t=new zn(54,1,.025,4),e=new ar(16773334,2.15),n=new ar(12640255,2.25);e.position.set(-4,6,2),n.position.set(2,2,-4),i.add(new zr(16774890,11645380,1.52),e,n);let s=[new Qi({vertexColors:!0,roughness:.69,metalness:.06}),new Qi({vertexColors:!0,roughness:.37,metalness:.37}),new _n({vertexColors:!0,toneMapped:!1})],r=m1(),o=Md(s,(w,y,_,T)=>{y(on,0,0,0,.104,.66,.115),y($r,0,0,-.068,.116,.383,.116,"z",0);for(let A of[-.287,-.254,.117,.17])y(vi,0,0,A,.125,.029),y(ri,0,0,A,.127,.008);y($r,0,0,-.324,.13,.046,.129,"z",0),y(vs,0,0,-.357,.137,.03,.13),y(xM,0,0,-.373,.133,.006),y(vs,0,0,.143,.132,.041),y($r,0,0,.232,.123,.109,.129,"z",0),y(on,0,0,.306,.142,.052,.14),y(ri,0,0,.285,.144,.009),y(vs,0,0,.333,.138,.02,.131),y(vi,0,0,.341,.115,.014),y(on,0,0,.349,.088,.01);for(let A=0;A<12;A++){let E=A*dl/6;w(on,.127*Math.cos(E),.127*Math.sin(E),.31,.034,.032,.066,.005,0,0,E),y(ri,.123*Math.cos(E),.123*Math.sin(E),.345,.006,.004,.006,"z",1,6)}w(yM,-.093,0,-.057,.06,.143,.296,.012),w($r,-.1,.003,-.056,.058,.128,.282,.011),w(vi,-.129,.027,-.093,.008,.061,.171,.004);for(let A=0;A<6;A++)w(ri,-.133,.027,-.154+A*.024,.01,.042,.011,.002,.29);for(let A=0;A<3;A++)w(sf,-.13,-.004,.012+A*.021,.004,.069,.011,0,-.36);for(let A of[-.178,.064])for(let E of[-.045,.048])y(ri,-.131,E,A,.006,.007,.006,"x",1,6);for(let A of[-.228,-.212,.091])y(sf,0,0,A,.118,.01,.118,"z",0);w(vs,0,.116,-.051,.076,.039,.349,.007);for(let A=0;A<7;A++)w(on,0,.142,-.196+A*.024,.085,.018,.016,.003);w(on,0,.164,.057,.113,.089,.137,.015),w($r,0,.175,.054,.118,.082,.113,.01),w(vi,0,.174,.113,.096,.058,.018,.007),w(1520694,0,.175,.123,.08,.042,.004);for(let A=0;A<5;A++)w(10222301,-.028+A*.014,.174,.126,.009,.024,.002,5e-4,0,0,0,2);w(vs,0,.137,-.319,.05,.055,.038,.006),w(sf,0,.155,-.297,.016,.012,.004);for(let A of[-.169,.185])w(on,0,-.165,A,.052,.18,.063,.011);T(-.012,-.174,-.173,-1,$r),T(0,-.176,.174,1,$r),_(on,[-.107,-.041,.15],[-.142,-.062,.248],.012)}),a=Md(s,(w,y,_,T)=>{w(on,0,0,.02,.234,.192,.424,.036),w(ul,0,.005,.045,.238,.2,.297,.028),y(on,0,0,-.18,.124,.071),y(ks,0,0,-.224,.095,.026,.091,"z",2),y(ri,0,0,-.25,.112,.028);for(let A=0;A<3;A++){let E=A*2*dl/3+bd,L=Math.cos(E),P=Math.sin(E),B=h((N,U)=>[L*N,P*N,U],"p");_(on,B(.097,-.14),B(.186,-.25),.034,.028),_(ul,B(.186,-.25),B(.15,-.406),.033,.024),_(ri,B(.15,-.406),B(.107,-.45),.021,.016,1),_(ks,B(.107,-.45),B(.097,-.466),.017,.008,2),y(ri,L*.186,P*.186,-.25,.025,.04,.025,"z",1,8)}w(on,-.117,.006,.047,.028,.112,.214,.01);for(let A=0;A<5;A++)w(ks,-.132,0,-.02+A*.032,.002,.067,.016,0,.35,0,0,2);w(vi,0,.108,.029,.118,.037,.34,.008);for(let A=-1;A<=1;A++)y(A===0?ks:ri,A*.033,.131,.018,.012,.211,.012,"z",A===0?2:1);y(on,0,0,.23,.119,.077),y(ri,0,0,.273,.1,.013),y(vi,0,0,.285,.089,.021),y(ks,0,0,.297,.068,.006,.068,"z",2),y(vs,0,0,.301,.053,.004);for(let A of[-.096,.163])w(on,0,-.142,A,.061,.17,.075,.012);T(-.009,-.147,-.096,-1,ul),T(0,-.154,.163,1,ul)}),c=Md(s,(w,y,_)=>{w(vi,0,.003,.014,.188,.124,.184,.04),w(Sd,.002,.006,.038,.192,.123,.145,.034);for(let B=0;B<4;B++){let N=(B-1.5)*.046,U=(B-1.35)*.105,F=[0,.002,-.005,-.016][B],k=[-.063,-.069,-.061,-.045][B];w(vi,N,F-.004,k,.046,.119,.087,.018,.12,U),w(vs,N,F-.052,k+.015,.044,.052,.077,.016,-.29,U),w(on,N,F-.056,k+.054,.041,.036,.054,.013,.32,U),w(2107450,N,F+.04,k+.004,.049,.072,.105,.016,.12,U,0,1),w(10233630,N,F+.042,k,.046,.072,.089,.013,.17,U),w(16206373,N,F+.051,k-.006,.045,.066,.077,.012,.18,U),w(16756519,N,F+.076,k-.024,.036,.016,.019,.004,.18,U,0,1),w(vi,N,F+.078,k+.016,.034,.009,.015,.003,.19,U),w(ks,N,F+.083,k+.016,.023,.004,.006,.001,.19,U,0,2),w(ri,N,F+.057,k+.043,.036,.022,.026,.005,.21,U,0,1)}w(2107450,-.09,-.02,.014,.077,.09,.137,.028,-.4,.16,.18),w(10233630,-.109,-.011,.011,.049,.082,.124,.019,-.4,.16,.18),w(16206373,-.119,-.011,.013,.036,.075,.101,.017,-.4,.16,.18),y(on,-.133,-.018,.025,.027,.013,.027,"x",1,10),y(ri,-.14,-.018,.025,.019,.006,.019,"x",1,8),y(16756519,-.144,-.018,.025,.011,.005,.011,"x",1,6),w(on,-.076,-.07,-.057,.067,.063,.11,.022,-.35,-.65,.11),w(16206373,-.088,-.065,-.06,.067,.055,.079,.017,-.35,-.65,.11),w(vi,-.025,-.078,-.084,.091,.052,.056,.02,0,.19,-.03),w(2107450,0,.056,.039,.171,.046,.113,.015,-.08,0,0,1),w(10233630,0,.069,.04,.165,.036,.103,.013,-.08),w(16206373,0,.074,.04,.154,.035,.092,.013,-.08);for(let B of[-1,1])w(16756519,B*.062,.088,.039,.012,.009,.067,.003,-.08,B*-.1,0,1),w(sf,B*.05,.091,.039,.006,.004,.057,.001,-.08,B*-.1);for(let[B,N,U,F]of[[on,.094,.048,1],[ri,.098,.041,1],[vi,.101,.035,1],[ks,.104,.03,2],[ul,.106,.024,1],[12189695,.108,.015,2]])y(B,0,N,.041,U,.007,U,"y",F,8);y(Sd,0,0,.5,.077,.85,.105,"z",0,16);for(let B=0;B<5;B++)y(B===2?vM:on,0,0,.101+.011*B,.081,.008,.081,"z",0,16);y(vi,0,0,.192,.091,.086,.096,"z",0,12),y(ri,0,0,.155,.092,.013,.098,"z",1,12),y(ks,0,0,.168,.096,.009,.096,"z",2,12),y(2107450,0,0,.202,.101,.056,.104,"z",1,12),y(16756519,0,0,.223,.105,.011,.106,"z",1,12),y(2107450,0,0,.342,.097,.218,.109,"z",0,12);for(let B=0;B<8;B++){let N=dl*B/4,U=Math.sin(N),F=Math.cos(N);w(10233630,.098*U,.098*F,.324,.075,.023,.205,.01,0,0,-N),w(16206373,.107*U,.107*F,.321,.071,.019,.191,.008,0,0,-N),w(on,.116*U,.116*F,.327,.035,.01,.121,.004,0,0,-N);for(let k=0;k<3;k++)w(k===0?12189695:ks,.122*U,.122*F,.288+k*.035,.021,.004,.025,.001,0,0,-N,2);w(ri,.118*U,.118*F,.253,.016,.005,.012,.002,0,0,-N,1)}y(on,0,0,.441,.114,.026,.111,"z",0,12),y(ri,0,0,.46,.109,.015,.107,"z",1,12)}),l=[r,o,a,c];i.add(...l);let m=-1,f=0,p=0,u=0,M=new we,b=new we,d=new we,g=0,x=0,v=!1;function S(w,y,_,T,A,E,L,P){w>3&&(w=2),m!==w&&(f=m<0?0:1,m=w,l.forEach((k,J)=>k.visible=J===w)),t.aspect!==E&&(t.aspect=E,t.fov=54+Math.max(0,1.15-E)*19,t.updateProjectionMatrix()),f=Math.max(0,f-y*4.6),u+=(_-u)*Math.min(1,y*10),p+=y*u*10;let B=Math.sin(p)*u*.012,N=Math.sin(L*1.85)*.003+Math.cos(p*2)*u*.009,U=l[w],F=Math.max(.55,Math.min(1.06,E/1.58));if(w===0&&P){if(M.copy(P).invert(),e.position.set(-17,33,-51).normalize().applyQuaternion(M),e.position.y+=.36,e.intensity=2.06,n.intensity=1.39,v&&y<.12&&Math.abs(P.dot(b))>.82){d.multiplyQuaternions(M,b);let k=d.w<0?-1:1,J=Math.exp(-y*15);g=wh.clamp(g*J-d.y*k*.43,-.045,.045),x=wh.clamp(x*J+d.x*k*.35,-.032,.032)}else g=x=0;b.copy(P),v=!0}else v&&(e.position.set(-4,6,2),e.intensity=2.15,n.intensity=2.25,v=!1,g=x=0);if(w===0)U.userData.pose(T,E,B+g,N+x,f);else if(w===3){let k=Math.min(1,T*1.28),J=k*k*(3-2*k),G=Math.sin(dl*k);U.position.set((.267-.224*J)*Math.min(F,E*.89)+B*(1-J),-.145+N+.104*J+.012*G-f*.44,-.715-.175*J),U.rotation.set(.56-.25*J+N,.47*F-.17*J,.56-.51*J+.09*G+B),s[2].color.setRGB(1+J,1,1)}else U.position.set(.377*F+B,-.282-Math.max(0,1-F)*.08+N+.017*T-f*.44,-.855+.087*T),U.rotation.set(.185+N+.12*T,.31*F+B,.033+B+.035*T),s[2].color.set(A?16755840:16777215)}return h(S,"update"),{scene:i,camera:t,update:S}}h(g1,"makeHands");var of={glass:[[1340,.028,.38],[3017,.12,.62],[4156,.14,.35],[5890,.092,.39],[7765,.083,.2]],metal:[[157,.115,.54],[314,.085,.26],[478,.29,.63],[719,.28,.43],[1191,.21,.3],[2137,.14,.21],[3334,.11,.15]],brick:[[223,.033,.46],[418,.047,.45],[743,.023,.56],[1245,.013,.4],[2380,.013,.21]],concrete:[[108,.051,.73],[206,.035,.55],[372,.023,.48],[713,.013,.38],[1634,.008,.28]],wood:[[142,.042,.5],[262,.055,.7],[471,.032,.48],[818,.022,.37],[1840,.009,.14]],roof:[[184,.044,.46],[317,.024,.5],[661,.018,.31],[2451,.007,.18]]},zs=24e3,x1={};async function v1(i,t,e){if(!globalThis.AudioBuffer)return;let n=wd({createBuffer:h((s,r,o)=>new AudioBuffer({numberOfChannels:s,length:r,sampleRate:o}),"createBuffer")},null,i,t);for(let s of Object.keys(of)){for(let r=0;r<2;r++)x1[s+r]=n(s,r);await e()}}h(v1,"bakeImpacts");function wd(i,t,e,n){let s={},r={},o=e.position.clone(),a=o.clone(),c=o.clone();function l(b,d){let g=b==="glass",x=b==="metal",v=b==="wood",S=x?1.61:g?1.43:v?.95:1.16,w=i.createBuffer(2,Math.ceil(zs*S),zs),y=w.getChannelData(0),_=w.getChannelData(1);function T(U,F,k,J,G){let Q=Math.exp(-1/(zs*k)),ot=6.283185*Math.min(F,zs*.43)/zs,ut=2*Q*Math.cos(ot),lt=-Q*Q,Y=-Math.sin(ot)*J,nt=0,ct=Math.min(y.length-1,U+Math.ceil(5*zs*k));for(let V=U;V<ct;V++){let D=ut*nt+lt*Y;y[V]+=D*(1-G),_[V]+=D*(1+G),Y=nt,nt=D}}h(T,"mode");function A(U,F,k,J,G){let Q=0,ot=Math.round(zs*F),ut=Math.min(U+ot,y.length);for(let lt=U;lt<ut;lt++){let Y=n(-1,1),nt=(lt-U)/ot;Q+=G*(Y-Q);let ct=(g||v?Y-Q:Q)*k*(1-nt)*(1-nt);y[lt]+=ct*(1-J),_[lt]+=ct*(1+J)}}h(A,"grit");let E=of[b],L=d?.88:1.04;for(let[U,F,k]of E)T(0,U*L,F,k,n(-.09,.09));if(A(1,.024,1.05,0,.58),b==="concrete"||b==="brick")T(173,72*L,.084,.63,0),T(611,119*L,.052,.34,-.04),A(291,.087,.9,.06,.26);else if(x){T(241,197*L,.22,.44,-.16),T(261,202*L,.19,.46,.16);for(let U=0;U<5;U++){let F=480+U*U*116;T(F,(588-U*67)*L,.024,.37-U*.046,.08),A(F,.023,.41-U*.062,-.12,.6)}}else if(v)for(let U=0;U<6;U++)A(70+U*U*41,.019,.89-U*.11,n(-.41,.41),.17);else g&&(A(4,.053,1.28,.03,.29),T(12,718*L,.019,.51,0));let P=g?44:x?8:v?27:38;for(let U=0;U<P;U++){let F=(U+n())/P,k=v?F**1.85*.68:F**1.4*.92,J=Math.round((.008+k)*zs),G=n(-.67,.67),Q=(1-.68*F)*n(.14,.44);if(v){let ot=n(492,2920);T(J,ot,.006,Q,G),A(J,.015,.85*Q,G,.23),A(J+Math.floor(n(76,301)),.009,Q*.57,G,.28)}else if(g||x){let ot=g?n(1640,7200):n(340,870);T(J,ot,n(.019,.083),Q*.47,G),T(J,ot*1.73,.029,Q*.28,G),A(J,.017,Q*.8,G,.54)}else{let ot=n(337,1825)*(b==="concrete"?.64:1),ut=J;for(let lt=0;lt<3;lt++){let Y=Q*.58**lt;T(ut,ot,.009,Y,G),A(ut,.035,Y*1.6,G,.35),ut+=Math.floor(zs*n(.042,.106)*.49**lt)}}}let B=.01;for(let U=y.length-1;U>=0;U--)U>1171&&(y[U]+=.108*_[U-1171],_[U]+=.087*y[U-791]),B=Math.max(B,Math.abs(y[U]),Math.abs(_[U]));let N=.95/B;for(let U=0;U<y.length;U++)y[U]*=N,_[U]*=N;return w}if(h(l,"render"),t===null)return l;Object.assign(s,x1);for(let b of Object.keys(of))for(let d=0;d<2;d++)s[b+d]??=l(b,d);let m=0,f=0,p=0,u=0;function M(b,d,g,x=!1){let v=d==="paint"||d==="siding"?"wood":d==="plaster"?"concrete":d;if(!of[v]||g<.15||p>=(x?18:16))return;let S=i.currentTime;if(x?S<f:S<(r[v]||0)||S<m)return;a.subVectors(b,e.position);let w=a.length();if(w>85)return;x&&(f=S+.042),r[v]=S+.093,m=S+.041;let y=u++%2,_=v+y,T=s[_],A=i.createBufferSource(),E=i.createGain(),L=i.createStereoPanner?.();A.buffer=T,A.playbackRate.value=n(.9,1.14)*(x?1:1.06-.16*g),E.gain.value=(x?.9:.46)*Math.min(1.1,.21+g*.79)/(1+w*.057);let P=i.currentTime+Math.max(0,w-3)*.0029,B=Math.min(1,g);if(B<.78){let k=v==="metal"?.21:v==="glass"?.12:.064;E.gain.setTargetAtTime(0,P+k,.026+B*B*.32)}a.normalize(),c.set(0,0,-1).applyQuaternion(e.quaternion);let N=Math.max(0,-a.dot(c)),U=14500/(1+.039*w+2.3*N),F;U<11e3?(F=i.createBiquadFilter(),F.type="lowpass",F.frequency.value=U,F.Q.value=.01,A.connect(F).connect(E)):A.connect(E),L?(o.set(1,0,0).applyQuaternion(e.quaternion),L.pan.value=.91*a.dot(o),E.connect(L).connect(t)):E.connect(t),p++,A.onended=()=>{p--,A.disconnect?.(),F?.disconnect(),E.disconnect?.(),L?.disconnect?.()},A.start(P)}return h(M,"strike"),M}h(wd,"impactSound");function pl(i){return(t=0,e=1)=>(i^=i<<13,i^=i>>>17,i^=i<<5,t+(e-t)*((i>>>0)/4294967296))}h(pl,"stream");function MM(){let t=new Uint8Array(65536),e=pl(73491),n=[4,8,16,32,64].map(r=>{let o=Float32Array.from({length:r*r},()=>e(-1,1));return(a,c)=>{let l=a*r,m=c*r,f=l|0,p=m|0;l-=f,m-=p,l*=l*(3-2*l),m*=m*(3-2*m);let u=p*r,M=(p+1)%r*r,b=(f+1)%r;return(o[u+f]*(1-l)+o[u+b]*l)*(1-m)+(o[M+f]*(1-l)+o[M+b]*l)*m}});for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=(o+.5)/128,c=(r+.5)/128,l=Math.hypot(a-.5,c-.5)*2,m=0,f=.57;for(let u of n)m+=f*u(a,c),f*=.58;let p=(r*128+o)*4;t[p]=Math.min(255,Math.max(0,(1-l*l+m*.65)*230))*Math.max(0,Math.min(1,(1-l)*3)),t[p+1]=Math.max(0,1-l)**2*255,t[p+2]=Math.min(1,Math.max(0,m*.35+.64))*255,t[p+3]=Math.min(1,Math.max(0,.52+.26*n[1](c,a)+.13*n[2](c,a)+.07*n[4](c,a)))*255}let s=new Tn(t,128,128,ei);return s.wrapT=s.wrapS=dn,s.magFilter=We,s.minFilter=cn,s.generateMipmaps=!0,s.needsUpdate=!0,s}h(MM,"cloudTexture");var _1=`
  uniform highp sampler2DShadow sunDepth;
  uniform mat4 lightFromWorld;
  uniform vec3 sunDir;
  uniform bool hasSun;
  float sunAt(vec3 p) {
    if(!hasSun)return .76;
    vec3 q=(lightFromWorld*vec4(p,1.)).xyz;
    vec2 edge=smoothstep(vec2(0.),vec2(.055),min(q.xy,1.-q.xy));
    return mix(.7,texture(sunDepth,vec3(q.xy,q.z-.00035)),edge.x*edge.y);
  }`;function bM(i){let t=i.children.find(r=>r.isDirectionalLight&&r.castShadow),e={value:new j(-.65,1,.64).normalize()},n={sunDepth:{value:null},hasSun:{value:!1},lightFromWorld:{value:t?.shadow.matrix||new he},sunDir:e};function s(r){let o=r.shadowMap.enabled&&t?.shadow.map?.depthTexture;n.hasSun.value=!!o&&o.compareFunction!=null,n.sunDepth.value=n.hasSun.value?o:null,t&&e.value.subVectors(t.position,t.target.position).normalize()}return h(s,"sync"),{uniforms:n,sync:s}}h(bM,"lighting");function y1(i,t,e,n,s,r){let o=new An(1,1),a=new cs;a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv);function c(v){let S=new pn(new Float32Array(e*4),4);return S.setUsage(Be),a.setAttribute(v,S),S}h(c,"attr");let l=c("centerSize"),m=c("tintOpacity"),f=c("shape"),p=new Ee(a,new Xe({transparent:!0,depthWrite:!1,blending:n?Gr:lr,uniforms:{cloud:{value:t},...r.uniforms},vertexShader:`
      ${n?"":_1}
      attribute vec4 centerSize, tintOpacity, shape;
      varying vec4 sampleUV;
      varying vec4 colorA;
      void main(){
        float c=cos(shape.x),s=sin(shape.x);
        vec4 v=modelViewMatrix*vec4(centerSize.xyz,1.);
        vec2 off=position.xy*vec2(1.,shape.y)*centerSize.w;
        v.xy+=mat2(c,s,-s,c)*off;
        sampleUV=vec4(uv,shape.zw);
        colorA=tintOpacity;
        float depth=-v.z;
        colorA.a*=smoothstep(.22,1.75,depth)*(1.-smoothstep(45.,95.,depth));
        // Prevent large billboards engulfing the lens on close-up strikes.
        colorA.a*=1.-smoothstep(.18,1.2,centerSize.w/max(.25,depth))*.79;
        if(colorA.a<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
        ${n?"":`
        vec3 sunEye=mat3(viewMatrix)*sunDir;
        vec2 corner=mat2(c,s,-s,c)*position.xy;
        vec3 worldOffset=vec3(corner*centerSize.w,0.)*mat3(viewMatrix);
        float lit=sunAt(centerSize.xyz+worldOffset*.83);
        float rim=.86+.58*dot(corner,sunEye.xy)+.25*max(0.,-sunEye.z);
        colorA.rgb*=mix(vec3(.255,.245,.236),vec3(1.16,1.06,.93),lit)*rim;`}
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      uniform sampler2D cloud;
      varying vec4 sampleUV;
      varying vec4 colorA;
      void main(){
        vec4 field=texture2D(cloud,sampleUV.xy);
        ${n?"gl_FragColor=vec4(colorA.rgb,colorA.a*(field.r*.36+field.g));":`
        // Curl a finer octave through the original puff. The transparent
        // edges shear away first as the pressure dissipates.
        vec2 curl=field.ba-vec2(.64,.52);
        float t=sampleUV.z;
        vec2 hot=sampleUV.xy*(1.41+.42*t)+curl*(.39+.47*t)+vec2(sampleUV.w,.17*t);
        vec2 grit=texture2D(cloud,hot).ba;
        float grain=grit.x+.63*grit.y+.41*field.b;
        float density=smoothstep(.91+ .26*t,1.41,grain);
        float fade=field.r*(.19+1.05*density)*colorA.a;
        vec3 tint=colorA.rgb*(.59+.79*grit.y+.53*field.b-.32*field.r);
        gl_FragColor=vec4(tint,min(.53,fade));`}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));n||(p.onBeforeRender=r.sync),i.add(p),p.renderOrder=n?5:4,p.frustumCulled=!1,p.visible=!1;let u=new we,M=new j,b=0,d=1,g=1,x=1;return{begin(){u.copy(s.quaternion).invert(),g=s.projectionMatrix.elements[0],x=s.projectionMatrix.elements[5],b=0},put(v,S,w){M.set(S.x,S.y,S.z).sub(s.position).applyQuaternion(u);let y=-M.z;if(y<.27||y>91)return!1;let _=S.alpha*(1-w)**1.8*Math.min(1,w*35+.35);if(_<.012)return!1;let T=Math.min(y*(n?1.17:.81),S.radius*(.29+Math.sqrt(w)*.95));return Math.abs(M.x)>y/g+T*.8||Math.abs(M.y)>y/x+T*.8?!1:(l.setXYZW(v,S.x,S.y,S.z,T),m.setXYZW(v,S.tint.r,S.tint.g,S.tint.b,_),f.setXYZW(v,S.angle+S.spin*w,S.ratio,w,S.seed),b+=g*x*T*T*S.ratio/(4*y*y),!0)},finish(v,S=1){let w=n?1.6:3.45,y=b>w?Math.sqrt(w/b):1;if(d=v?Math.min(y,d+S*1.65):1,d<1)for(let _=3;_<4*v;_+=4)l.array[_]*=d;a.instanceCount=v,p.visible=v>0,v&&(l.clearUpdateRanges(),l.addUpdateRange(0,v*4),m.clearUpdateRanges(),m.addUpdateRange(0,v*4),f.clearUpdateRanges(),f.addUpdateRange(0,v*4),l.needsUpdate=m.needsUpdate=f.needsUpdate=!0)}}}h(y1,"billboards");function SM(i){let t,e,n,s,r,o,a=!1,c=0,l=pl(3668),m=new j,f=new j,p=new j,u=0,M=0,b=0;function d(){try{if(!t){let ut=window.AudioContext||window.webkitAudioContext;if(!ut)return;t=new ut({latencyHint:"interactive"}),r=t.createDynamicsCompressor(),r.threshold.value=-13,r.ratio.value=6,r.attack.value=.004,r.release.value=.2,e=t.createGain(),e.gain.value=a?0:.74,r.connect(e).connect(t.destination),n=t.createBuffer(1,t.sampleRate*3,t.sampleRate);let lt=n.getChannelData(0);for(let D=0;D<lt.length;D++)lt[D]=l(-1,1);s=t.createBuffer(1,Math.floor(t.sampleRate*1.66),t.sampleRate);let Y=s.getChannelData(0);for(let D=0;D<92;D++){let W=l()**1.47,K=Math.floor(W*t.sampleRate*1.43),Z=l(190,870)*(D%4?1:3.8),it=l(.032,.19),pt=l(.13,.48)*(1-W*.8);for(let gt=0;gt<it*t.sampleRate;gt++){let Tt=gt/t.sampleRate,Ft=Tt*Z*6.283;Y[K+gt]+=pt*Math.exp(-Tt*6/it)*Math.min(1,Tt*1400)*(.42*Math.sin(Ft)+.22*Math.sin(2.8*Ft)+l(-1,1)*Math.exp(-Tt*59))}}let nt=t.createBufferSource(),ct=t.createBiquadFilter(),V=t.createGain();nt.buffer=n,nt.loop=!0,ct.type="lowpass",ct.frequency.value=680,V.gain.value=.033,nt.connect(ct).connect(V).connect(r),nt.start(),o=wd(t,r,i,pl(451911)),c=t.currentTime+l(4,9)}t.state==="suspended"&&t.resume().catch(()=>{})}catch{t=null}}h(d,"unlock");function g(ut){a=ut,e&&e.gain.setTargetAtTime(ut?0:.74,t.currentTime,.03)}h(g,"mute");function x(ut,lt=1,Y=0){let nt=0,ct=2e4;if(ut){m.subVectors(ut,i.position);let W=m.length();nt=Math.max(0,W-3)*.0029,lt*=Math.min(1,6/(4+.42*W)),f.set(1,0,0).applyQuaternion(i.quaternion),p.set(0,0,-1).applyQuaternion(i.quaternion),Y=.88*m.normalize().dot(f),ct=15e3/(1+.047*W+2.3*Math.max(0,-m.dot(p)))}let V=t.createGain();if(V.gain.value=lt,t.createStereoPanner){let W=t.createStereoPanner();W.pan.value=Y,V.connect(W).connect(r)}else V.connect(r);let D=t.currentTime+nt;return h(function(K,Z,it,pt,gt,Tt=0,Ft=.002,ht=.75){let At=D+Tt,Gt=t.createGain(),X,mt=K==="sine"||K==="triangle",Ct;if(mt)X=t.createOscillator(),X.type=K,Ct=X.frequency,X.connect(Gt);else{X=t.createBufferSource(),X.buffer=K==="rubble"?s:n;let zt=t.createBiquadFilter();zt.type=K==="rubble"?"lowpass":K,zt.Q.value=ht,K==="rubble"&&(X.playbackRate.value=l(.84,1.22)),Ct=zt.frequency,X.connect(zt).connect(Gt)}Ct.setValueAtTime(mt?Z:Math.min(Z,ct),At),Ct.exponentialRampToValueAtTime(mt?it:Math.min(it,ct),At+gt*.85),Gt.gain.setValueAtTime(0,At),Gt.gain.linearRampToValueAtTime(pt,At+Ft),Gt.gain.exponentialRampToValueAtTime(1e-4,At+gt),Gt.connect(V),mt?X.start(At):X.start(At,K==="rubble"?0:l(0,1)),X.stop(At+gt+.01)},"layer")}h(x,"event");function v(){return!a&&t&&t.state==="running"}h(v,"ready");function S(ut){if(!v())return;let lt=x();ut===0?lt("bandpass",1900,350,.28,.23,0,.045):ut===1?(lt("lowpass",4400,380,1,.42),lt("triangle",184,51,.5,.28),lt("bandpass",700,3600,.32,.41,.02,.04),lt("bandpass",2400,1300,.3,.09,.17)):(lt("sine",145,580,.14,.23),lt("triangle",585,292,.05,.22,.04),lt("bandpass",1300,900,.13,.22))}h(S,"fire");function w(ut){if(!v())return;let lt=x(ut,1.4);lt("rubble",8200,3400,.72,2.25,.21,.2),lt("triangle",157,40,.17,.61,.146,.018),lt("lowpass",7500,850,1.05,.32),lt("sine",118,29,.82,.77,.013,.014),lt("lowpass",500,75,2.4,1.85,.015,.027),lt("bandpass",940,140,.9,1.26,.085,.055),lt("lowpass",850,160,.53,1.1,.23,.016);for(let Y=0;Y<7;Y++)lt("bandpass",l(1500,5100),600,l(.08,.23),l(.11,.37),l(.1,.74))}h(w,"blast");function y(ut,lt,Y,nt){if(!v())return;if(o(ut,lt,Y,nt),nt){if(t.currentTime<M)return;M=t.currentTime+.042}else{if(t.currentTime<u)return;u=t.currentTime+l(.046,.09)}let ct=x(ut,(nt?.89:.48)*(.24+.76*Y)),V=l(.83,1.17);if(Y>.73&&t.currentTime>b&&!["glass","fabric","metal"].includes(lt)&&(b=t.currentTime+.24,ct("rubble",4900,1500,nt?.13:.34,nt?.82:1.35,.053,.031)),lt==="glass"||lt==="metal"){let D=lt==="glass";ct("highpass",D?3e3:1900,5700,.31,D?.31:.11),D||ct("sine",147*V,65,.28,.22);let W=D?l(1950,2750):l(480,960);for(let K=0;K<(D?3:2);K++){let Z=W*l(.89,2.7);ct("sine",Z,Z*.985,.09/(1+K*.35),l(.15,.57),K?l(.01,D?.29:.032):0)}}else if(lt==="wood"||lt==="siding"||lt==="paint"){ct("sine",172*V,73,.41,.19),ct("triangle",290*V,133*V,.24,.129),ct("bandpass",1250*V,430,.75,.16);for(let D=0;D<3;D++)ct("bandpass",l(2e3,4200),820,.54,l(.038,.096),l(.002,.078))}else ct("sine",156*V,62,.42,.21),(lt==="brick"||lt==="concrete")&&ct("lowpass",370,85,1.15,.51,.013,.011),ct("lowpass",lt==="fabric"?720:3500,470,.7,.24),lt!=="fabric"&&ct("bandpass",3500,1300,.28,.38,.05,.015)}h(y,"impact");function _(){if(!v()||t.currentTime<c)return;c=t.currentTime+l(8,22);let ut=x(null,.014,l(-.95,.95)),lt=l(1850,2600);ut("sine",lt,lt*1.31,1,.17,0,.04),ut("sine",lt*1.35,lt*.94,.77,.26,.18,.04)}h(_,"tick");let T=0,A=0,E=0,L=0,P=0;function B(ut,lt,Y){if(!v()||t.currentTime<T)return;T=t.currentTime+.16;let nt=x(ut,.18+.58*Y),ct=(lt==="metal"?275:139)*l(.84,1.21);nt("triangle",ct,ct*1.49,.14,.48,0,.09),nt("bandpass",ct*2,ct*3.23,.42,.55,0,.05,6);for(let V=0;V<4;V++)nt("bandpass",l(690,2200),480,.38,.075,l(.04,.23))}h(B,"creak");function N(ut,lt){if(!v()||t.currentTime<A)return;A=t.currentTime+.21;let Y=x(ut,.18+.76*lt),nt=l(.126,.28),ct=l(.85,1.12);Y("lowpass",730,89,1.72,1.46,.018,.044),Y("sine",103*ct,34,.39,.72,.021,.015),Y("rubble",4100,1400,.7,1.45,.016,.061),Y("triangle",89*ct,41,.19*lt,.66,nt,.021),Y("lowpass",510,98,1.21*lt,1.05,nt,.038)}h(N,"rumble");function U(ut,lt){if(!v())return;let Y=x(ut,lt);Y("bandpass",311,2530,.85,.26,0,.086),Y("lowpass",1770,134,.93,.56,.074,.008),Y("triangle",217,72,.22,.31,.029,.05)}h(U,"whoosh");function F(ut,lt){if(!v()||t.currentTime<E)return;E=t.currentTime+.14;let Y=x(ut,.75+.12*lt);Y("sine",171,37,1.07,.52,0,.008),Y("sine",65,30,.66,.92,.061,.02),Y("bandpass",1700,390,.83,.33,0,.021),Y("lowpass",520,72,1.97,1.51,.026,.017),Y("rubble",7e3,2750,.63,1.14,.136,.04)}h(F,"shock");let k=new Map;function J(ut,lt,Y,nt,ct=0,V=.75){let D=t.currentTime,W=k.get(ut);if(nt<5e-4){W&&(W.gain.setTargetAtTime(0,D,.033),W.node.stop(D+.18),k.delete(ut));return}if(!W){let K=lt==="triangle"||lt==="sawtooth",Z=t.createGain(),it=K?t.createOscillator():t.createBufferSource(),pt=t.createStereoPanner?.(),gt;if(Z.gain.value=0,K)it.type=lt,gt=it.frequency,it.connect(Z);else{let Tt=t.createBiquadFilter();it.buffer=n,it.loop=!0,Tt.type=lt,Tt.Q.value=V,gt=Tt.frequency,it.connect(Tt).connect(Z)}pt?Z.connect(pt).connect(r):Z.connect(r),gt.value=Y,K?it.start():it.start(D,l(0,2.9)),W={node:it,freq:gt,gain:Z.gain,pan:pt?.pan},k.set(ut,W)}W.freq.setTargetAtTime(Y,D,.058),W.gain.setTargetAtTime(nt,D,.068),W.pan?.setTargetAtTime(ct,D,.05)}h(J,"loop");function G(ut,lt=!1){let Y,nt=1296;if(ut)for(let ct of ut){if(lt&&!ct.jet)continue;let V=i.position.distanceToSquared(ct);V<nt&&(Y=ct,nt=V)}return Y}h(G,"nearest");function Q(ut,lt){if(!t||!ut||!v()){for(let Ft of k.keys())J(Ft,null,0,0);L=0;return}let Y=t.currentTime;if(Y<L)return;L=Y+.041;let nt=ut.twister,ct=ut.fleet?.driving;f.set(1,0,0).applyQuaternion(i.quaternion);let V=0,D=0;nt&&(m.set(nt.x,4,nt.z).sub(i.position),V=nt.power*Math.max(0,1-m.length()/71),D=.69*m.normalize().dot(f));let W=.73+.15*Math.sin(Y*2.41)+.12*Math.sin(Y*5.68);J("gust","lowpass",132+W*276,1.84*V*W,D),J("whistle","bandpass",411+W*460,.52*V,D,3),J("roar","triangle",48+W*21,.18*V,D);let K=ct?.speed||0,Z=ct?.kind==="car",it=Math.min(1,K/(Z?116:57)),pt=(Z?53:39)+(Z?136:73)*it+1.17*Math.sin(40*Y);J("motor","triangle",pt,ct?.13+.11*it:0),J("exhaust","sawtooth",pt*.51,ct?.032+.037*it:0),J("road","lowpass",299+914*it,.29*it);let gt=G(ut.hazards?.fires),Tt=G(ut.hazards?.water,!0);if(gt){m.subVectors(gt,i.position);let Ft=Math.max(0,1-m.length()/36)**2;J("burn","lowpass",414+W*353,Ft*.47,.68*m.normalize().dot(f)),Y>=P&&(P=Y+l(.085,.42),x(gt,Ft*.42)("highpass",l(1300,3200),500,.66,l(.023,.1)))}else J("burn",null,0,0);if(Tt){m.subVectors(Tt,i.position);let Ft=Math.max(0,1-m.length()/36)**2;J("water","bandpass",1610+W*340,.29*Ft,.63*m.normalize().dot(f),.56)}else J("water",null,0,0)}h(Q,"ambient");function ot(ut,lt,Y){v()&&o(ut,lt,Y,!1)}return h(ot,"breakup"),{unlock:d,mute:g,fire:S,blast:w,impact:y,tick:_,creak:B,rumble:N,whoosh:U,shock:F,ambient:Q,breakup:ot}}h(SM,"sound");function wM(i,t,e){let r=new cs,o=[];for(let w=0;w<6;w++)o.push(6,(w+1)%6,w,7,w,(w+1)%6);r.setIndex(o);function a(w,y,_,T){r.setAttribute(w,new ce([...y.flat(),..._,...T],3))}h(a,"solid"),a("position",[[-.57,-.18,-.4],[-.18,.18,-.49],[.48,.13,-.41],[.27,-.34,.04],[.63,.12,.38],[-.29,.21,.41]],[-.26,.5,.08],[.08,-.5,.01]),a("stone",[[-.44,.14,-.21],[-.21,-.2,-.46],[.18,.23,-.39],[.54,-.12,.1],[.2,.16,.52],[-.4,-.18,.25]],[.01,.53,.09],[-.09,-.5,.01]),a("flake",[[-.55,.21,-.43],[-.24,-.28,-.38],[.07,.17,-.22],[.62,-.13,.03],[.27,.12,.2],[-.19,-.3,.55]],[-.19,.5,.03],[.02,-.5,.11]);let c=new Float32Array(3072*16),l=new Ba(c,16).setUsage(Be);for(let[w,y]of["birth","forceLife","extent","dye"].entries())r.setAttribute(y,new ba(l,4,4*w));let m={value:0},f={value:new jt(13098993)},p={value:.012},u=new Xe({side:mn,uniforms:{clock:m,cloud:{value:t},sky:f,fogDensity:p,...e.uniforms},vertexShader:`
      ${_1}
      attribute vec3 stone,flake;
      attribute vec4 birth,forceLife,extent,dye;
      uniform float clock;
      varying vec3 world;
      varying vec3 tone;
      varying vec3 coords;
      varying float kind,sunlit;
      mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
      void main(){
        float age=clock-birth.w,life=forceLife.w;
        if(age<0.||age>=life){gl_Position=vec4(2.,2.,2.,1.);return;}
        kind=extent.w;
        float seed=dye.w;
        vec3 v=forceLife.xyz;
        float shrink=smoothstep(0.,min(.56,life*.44),life-age);
        float floorY=.003+.5*extent.y*shrink;
        float above=max(0.,birth.y-floorY);
        float speed=sqrt(v.y*v.y+24.*above);
        float fall=(v.y+speed)/12.;
        bool filament=kind>4.5&&kind<5.5;
        bool glowing=kind>3.5&&kind<4.5;
        bool glass=kind>5.5;
        bool metal=kind>2.5&&kind<3.5;
        // Contact duration = 2 * impact speed * restitution / gravity.
        // Dust flakes stop almost dead. Metal swarf skips and glass skates.
        float bounce=filament?.012:glass?.022:metal?.061:kind<.5?.019:.029;
        float arc=speed*(bounce+.019*seed);
        float rebound=clamp(age-fall,0.,arc),b2=clamp(age-fall-arc,0.,arc*.27);
        float a=min(age,fall);
        float contact=max(0.,age-fall);
        float skid=1.-exp(-5.*max(0.,contact-arc*1.27));
        float grip=glass?.69:metal?.43:.24;
        float travel=a+(grip+.19*seed)*rebound+grip*.58*b2+(glass?.107:.022)*skid;
        if(filament)travel/=(1.+.9*travel);
        vec3 p=vec3(birth.x,floorY,birth.z);
        p.xz+=v.xz*travel/(1.+.24*travel);
        p.y+=max(0.,above+a*(v.y-6.*a))+6.*(rebound*(arc-rebound)+b2*(arc*.27-b2));
        // The thin chips flutter sideways. A hard shard keeps skipping
        // along a tile before sliding and shedding its last bit of spin.
        if(filament)p.xz+=a*vec2(sin(seed*29.+a*12.),cos(a*6.+seed*41.))*.11;
        vec2 tile=abs(mod(p.xz+vec2(30.,40.),vec2(60.,56.))-vec2(30.,28.));
        if(tile.x<26.&&tile.y<24.&&(tile.x>24.||tile.y>22.))
          p.y+=.067*(1.-smoothstep(.0,.15,p.y-floorY));
        float dist=distance(cameraPosition,p);
        if(dist>84.||dist<.42){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec3 q=(filament||kind<.5)?position:(kind<1.5?stone:flake);
        q.x*=.79+.42*fract(seed*111.);
        q.z+=q.x*fract(seed*11.9)*.29;
        q.x+=q.z*(seed-.5)*.76;
        q.z+=q.y*(fract(seed*13.1)-.5)*.53;
        // Fold torn sheet along its crease and taper the ends of splinters.
        // Reuse the same eight vertices for every material.
        if(metal)q.y+=abs(q.x)*(.53+seed*.91)-.21;
        if(filament||kind<.5)q.yz*=.93-.94*q.x;
        if(glass)q.z*=.87-1.14*q.x;
        coords=q+vec3(seed);
        vec3 d=q*extent.xyz*shrink;
        tone=dye.rgb;
        if(glowing){
          // Trail length follows speed and the normal impulse at the bounce.
          float vy=age<fall?v.y-12.*age:6.*(arc-2.*rebound);
          vec3 velocity=vec3(v.x,vy,v.z);
          velocity.xz*=age<fall?1.:.33;
          vec3 aim=normalize(velocity+vec3(.0001));
          vec3 side=normalize(cross(aim,abs(aim.y)<.92?vec3(0,1,0):vec3(1,0,0)));
          d=aim*d.x*min(1.,.085*length(velocity))+side*d.y+cross(aim,side)*d.z;
          float heat=clamp(1.-age/life,0.,1.);
          tone*=vec3(1.+4.7*heat,.25+3.6*heat*heat,.18+heat*heat*heat*3.6);
        }else{
          float turn=seed*6.28+(travel+.07*skid)*(6.+20.*fract(seed*19.5));
          float settle=smoothstep(0.,.14+arc,contact);
          // Decay only the remaining rotation to the closest flat face.
          vec2 tilt=mod(vec2(turn,turn*1.37)+3.14159,6.28318)-3.14159;
          d.xy=rot(tilt.x*(1.-settle))*d.xy;
          d.zy=rot(tilt.y*(1.-settle))*d.zy;
          d.xz=rot(turn*.67+seed*7.)*d.xz;
          float lift=.5*(abs(sin(tilt.x*(1.-settle)))*extent.x+
                         abs(sin(tilt.y*(1.-settle)))*extent.z);
          p.y=max(p.y,floorY+lift*shrink*.78);
          tone*=.74+.26*smoothstep(0.,.47,p.y);
        }
        world=p+d;
        sunlit=glowing?1.:sunAt(p);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 world;
      varying vec3 tone;
      varying vec3 coords;
      varying float kind,sunlit;
      uniform sampler2D cloud;
      uniform vec3 sky,sunDir;
      uniform float fogDensity;
      void main(){
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        vec3 light=sunDir;
        vec3 view=normalize(cameraPosition-world);
        vec2 uv=coords.xz+coords.y*vec2(.32,.73);
        vec2 fields=texture2D(cloud,uv*((kind<.5||kind>4.5&&kind<5.5)?vec2(.24,4.1):vec2(1.3))+.5).ba;
        float grain=fields.x+.37*(fields.y-.5);
        float diffuse=max(dot(n,light),0.);
        vec3 c=tone*(.26+.13*n.y+.95*diffuse*sunlit)*(.43+.91*grain);
        if(kind>2.5&&kind<3.5)c+=vec3(.66,.89,1.)*(.23*pow(1.-abs(dot(n,view)),3.)+
          1.9*sunlit*pow(max(0.,dot(view,reflect(-light,n))),19.));
        if(kind>5.5){
          vec3 ref=reflect(-view,n);
          float edge=pow(max(0.,1.-abs(dot(n,view))),3.);
          float flash=pow(max(0.,dot(ref,light)),39.)*sunlit;
          c=mix(.12*tone,sky,.1+.56*smoothstep(.04,.82,ref.y));
          c+=vec3(.81,.95,1.)*(edge*(.39+.74*sunlit)+flash*6.);
        }
        if(kind>3.5&&kind<4.5)c=tone;
        float f=length(cameraPosition-world)*fogDensity;
        gl_FragColor=vec4(mix(c,sky,1.-exp(-f*f)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),M=new Ee(r,u);M.onBeforeRender=e.sync,M.frustumCulled=!1,M.visible=!1,r.instanceCount=0,i.add(M);let b=0,d=0,g=0;function x(w,y,_,T,A,E,L,P,B,N,U,F,k,J){let G=b*16;c[G]=w,c[G+1]=y,c[G+2]=_,c[G+3]=m.value+J,c[G+4]=T,c[G+5]=A,c[G+6]=E,c[G+7]=k,c[G+8]=L,c[G+9]=P,c[G+10]=B,c[G+11]=N,c[G+12]=U.r,c[G+13]=U.g,c[G+14]=U.b,c[G+15]=F,r.instanceCount=Math.max(r.instanceCount,b+1),b=(b+1)%3072,d++,g=Math.max(m.value+J+k,g)}h(x,"add");function v(){b=d=g=m.value=r.instanceCount=0,M.visible=!1}h(v,"reset");function S(w){if(!g)return;if(m.value+=w,m.value>=g){v();return}if(d){let _=Math.min(3072,d),T=(b+3072-_)%3072;l.updateRanges.length>4?(l.clearUpdateRanges(),l.addUpdateRange(0,c.length)):(l.addUpdateRange(T*16,Math.min(_,3072-T)*16),T+_>3072&&l.addUpdateRange(0,(T+_-3072)*16)),l.needsUpdate=!0,d=0}let y=typeof document<"u"&&document.body.classList.contains("scan");M.visible=!y,i.fog&&(f.value.copy(i.fog.color),p.value=i.fog.density||.012)}return h(S,"update"),{add:x,reset:v,update:S}}h(wM,"chipPool");function M1(i,t){let e=pl(4531),n=SM(t),s=MM(),r=224,o=bM(i),a=y1(i,s,r,!1,t,o),c=y1(i,s,r,!0,t,o),l=Array.from({length:r},()=>({tint:new jt,life:0})),m=wM(i,s,o),f=new jt,p=new Ls(16748855,0,12,1.6);i.add(p);let u=0,M=0,b=0,d=0,g=10,x=14,v=46,S=1080,w=28,y=new j,_=new j,T=0,A=new j,E=new j,L=new j,P=new j,B=new j,N=new j,U=new he;function F(H,st){if(N.subVectors(t.position,H).normalize(),N.lengthSq()||N.set(0,1,0),A.copy(N),st?.current?.isMatrix4&&st.p){B.copy(H).applyMatrix4(U.copy(st.current).invert());let{w:wt,h:bt,d:I}=st.p;(!st.shard||st.p.clay)&&B.set(B.x*wt,B.y*bt,B.z*I);let C=0,et=Math.abs(Math.abs(B.x)-wt*.5),yt=Math.abs(Math.abs(B.y)-bt*.5),vt=Math.abs(Math.abs(B.z)-I*.5);yt<et&&(et=yt,C=1),vt<et&&(et=vt,C=2),et<.22&&(A.set(0,0,0).setComponent(C,1).transformDirection(st.current),A.dot(N)<0&&A.negate(),A.lengthSq()||A.copy(N))}k()}h(F,"orient");function k(){Math.abs(A.y)<.97?E.set(0,1,0):E.set(0,0,1),E.cross(A).normalize(),L.crossVectors(A,E)}h(k,"basis");function J(H,st){if(!H?.current?.isMatrix4||!H.p)return st;let{w:wt,h:bt,d:I,originalSize:C}=H.p,et=C?.[0]??wt,yt=C?.[1]??bt,vt=C?.[2]??I;return B.set(0,0,0).setComponent(et>=yt&&et>=vt?0:yt>vt?1:2,1).transformDirection(H.current),Math.abs(B.dot(A))>.96?st:Math.atan2(B.dot(L),B.dot(E))}h(J,"grainAngle");function G(H){if(T<=0)return!1;let st=H.distanceToSquared(_);return st<.008||st>25?!1:(A.subVectors(H,_).normalize(),k(),!0)}h(G,"fromBurst");function Q(H,st){return P.copy(A).addScaledVector(E,st*Math.cos(H)).addScaledVector(L,st*Math.sin(H)).normalize()}h(Q,"spray");let ot={wood:14793868,paint:14271653,siding:14798769,roof:9930878,concrete:14143944,brick:12619379,plaster:15459542,fabric:10590087};function ut(H,st,wt,bt){if(!ot[st]||t.position.distanceToSquared(H)>1936)return;let I=st==="concrete"||st==="brick"||st==="plaster",C=(I?1:.71)*(.57+.43*wt),et=Math.min(v,I?8:5);v-=et;for(let yt=0;yt<et;yt++){let vt=yt<3,Ot=!vt&&yt%2===1,Bt=Q(bt+yt*2.094+e(-.49,.49),vt?e(.83,1.92):e(.22,1.11)),It=(vt?e(3.3,5.2):e(.57,1.32))*C,Lt=vt?e(.35,.69):Ot?e(1.36,1.85):e(2.4,3.43),Ht=(vt?e(.41,.71):Ot?e(.77,1.07):e(1.05,1.52))*C,$=Y(H,ot[st],Ht,Lt,0,(vt?.54:Ot?.39:.3)*(I?1:.72));$.tint.multiplyScalar(e(.73,1.13)),$.x=H.x+A.x*.07,$.y=Math.max(.046,H.y+A.y*.07),$.z=H.z+A.z*.07,$.vx=Bt.x*It,$.vz=Bt.z*It,$.vy=Bt.y*It+(vt?.12:Ot?-.67:.69),$.drag=vt?7.1:Ot?1.78:2.65,$.drift=vt?0:Ot?-.72:.19,$.roll=!vt,$.ratio=vt?e(.62,.9):e(.93,1.41),$.lag=vt?e(0,.021):e(.043,.144),d=Math.max(d,$.lag+Lt)}}h(ut,"contactDust");function lt(H,st,wt,bt,I){if(v<=0||!ot[st]||t.position.distanceToSquared(H)>4356)return;let C=st==="concrete"||st==="brick"||st==="plaster",et=bt*(C?1:.79)*(.51+wt*.49),yt=e(-3.14,3.14),vt=Math.min(I,v);v-=vt;for(let Ot=0;Ot<vt;Ot++){let Bt=yt+Ot*2.4+e(-.41,.41),It=Math.cos(Bt),Lt=Math.sin(Bt),Ht=Ot%3!==2,$=et*e(.62,1.6),Ut=(1.3+et)*e(.44,1.25),Pt=e(1.1,1.88)+(C?.67:.18)+et*.35,Wt=C&&Ot%4===1?14470066:ot[st],Vt=Y(H,Wt,$,Pt,0,e(.24,.46)*Math.min(1,.5+wt));Vt.roll=!0,Vt.vx=It*Ut,Vt.vz=Lt*Ut,Vt.vy=Ht?e(-.41,.33):e(.82,2.12),Vt.drift=Ht?-.24:.23,Vt.drag=Ht?1.57:1.28,Vt.angle=e(-.23,.23),Vt.spin=e(-.9,.9),Vt.x=H.x+It*.09,Vt.z=H.z+Lt*.09,Vt.y=Math.max(.04,H.y+(Ht?e(-.15,.13):e(.01,.19))),Vt.ratio=Ht?e(.4,.71):e(.77,1.15),Vt.lag=Ht?e(0,.07):e(.05,.24),d=Math.max(d,Pt+Vt.lag)}}h(lt,"pressure");function Y(H,st,wt,bt,I,C,et=!1,yt=0){let vt=l[u++%r],Ot=e(0,Math.PI*2),Bt=Math.cos(Ot),It=Math.sin(Ot);return vt.x=H.x+Bt*yt,vt.y=H.y+e(-.18,.24)*wt,vt.z=H.z+It*yt,vt.vx=Bt*I,vt.vz=It*I,vt.vy=I*e(-.2,.68)+e(.08,.5),vt.angle=Ot,vt.ratio=e(.72,1.15),vt.spin=e(-1.36,1.36),vt.roll=!1,vt.lag=0,vt.drag=vt.drift=null,vt.seed=e(),vt.radius=wt,vt.life=vt.max=bt,vt.tint.set(st),vt.hot=et,vt.alpha=C,d=Math.max(d,bt),vt}h(Y,"puff");function nt(H,st,wt,bt,I,C,et=0,yt=null){let vt=t.position.distanceToSquared(H);if(vt>7056||S<=0)return;I=Math.min(S,vt>1764?Math.ceil(I*.38):I),S-=I;let Ot=st==="wood"||st==="paint"||st==="siding",Bt=st==="glass",It=st==="brick"||st==="concrete",Lt=st==="spark",Ht=yt===null&&G(H),$=yt!==null||Ht;Ht&&(yt=e(-3.14,3.14),C*=1.33),$||(yt=e(-3.14,3.14));for(let Ut=0;Ut<I;Ut++){let Pt=Ut%3-1,Wt=$&&Ot?yt+Ut%2*Math.PI+e(-.31,.31):$&&Bt?yt+2.39996*Ut+e(-.08,.08):$&&Lt?yt+Ut%2*Math.PI+e(-.44,.44):yt+Pt*2.094+e(-.55,.55),Vt=C*e(.2,1),qt=Ot&&Ut%4===1,Qt=qt||e()<.47,ge=!Qt&&Ut%5===0,$t=(Qt?e(.009,.036):ge?e(.058,.12):e(.033,.074))*(.48+bt*.59),fe=Lt?4:qt?5:Bt?6:st==="metal"?3:Ot&&e()>.2?0:It&&e()>.18?1:2,_e=Lt?e(.11,.64):$t*(qt?e(4.2,8.1):fe===0?e(2.8,5.1):e(1.15,1.96)),O=Lt?e(.007,.02):$t*(qt?.087:fe===0?e(.13,.38):fe===1?e(.48,1.04):Bt?.095:e(.13,.46)),tt=Lt?O:$t*(qt?.18:fe===0?e(.19,.54):e(.58,1.37));f.set(wt),Ot&&Ut%3!==1&&f.set(Ut%2?14988409:7947820),qt&&f.set(Ut%3===1?15714961:12618327),Bt&&f.set(Ut%2?13955839:7712706),It&&Ut%4===1&&f.set(st==="brick"?14791577:13617070),It&&Ut%5===2&&f.set(st==="brick"?10770488:6907234),f.multiplyScalar(e(.59,1.25));let ft=Lt?e(.18,.58):Qt?e(1.7,4.3):e(5.7,10.1),Mt=(ge?.57:Qt?1.16:1)*(It&&!Qt?.76:1);$?(Q(Wt,Ht?e(.2,1.15):qt||Lt?e(1.8,4.3):Bt?e(.95,3.1):e(.48,2.13)),Bt&&Ut%3===0&&P.addScaledVector(A,-2*P.dot(A))):P.set(Math.cos(Wt),0,Math.sin(Wt));let Et=$?P.y*Vt*Mt+.47:e(-.29,.76)*C*Mt+.72;m.add(H.x+P.x*.071,H.y+($?P.y*.071:e(-.06,.11)),H.z+P.z*.071,P.x*Vt*Mt,Et,P.z*Vt*Mt,_e,O,tt,fe,f,e(),ft,e(0,et))}}h(nt,"scatter");function ct(H,st,wt,bt=null){let I=Y(H,wt?16764560:14939391,.34+.47*st,.19,1.2,.82,!0);I.ratio=.12,wt&&nt(H,"spark",16760157,st,Math.ceil(8+st*19),5+6*st,.076,bt)}h(ct,"glint");function V(H,st,wt,bt=.58){x<=0||bt<.12||t.position.distanceToSquared(H)>4900||(x--,nt(H,st,wt,bt,Math.ceil(13+bt*23),2.5+bt*5.6,.12),bt>.47&&(st==="metal"||st==="glass"?ct(H,bt,st==="metal"):lt(H,st,bt,1.29,3),n.impact(H,st,bt,!1)))}h(V,"gibs");function D(H,st,wt,bt=.5,I){if(w<=0||t.position.distanceToSquared(H)>6889)return;w--;let C=st==="wood"||st==="siding"||st==="paint";n.breakup(H,st,bt);let et=null;T<=0&&I?.current?.isMatrix4&&(C||st==="glass")&&(F(H,I),et=C?J(I,0):e(-3.14,3.14)),nt(H,st,wt,bt,Math.ceil((C?23:17)+bt*21),3.4+bt*6.3,.095,et),st==="glass"||st==="metal"?ct(H,bt,st==="metal"):lt(H,st,bt,1.46,3)}h(D,"fray");function W(H,st,wt,bt=1,I){if(g<=0)return;g--,n.impact(H,st,bt,!0),G(H)||F(H,I);let C=e(-3.14,3.14);(st==="wood"||st==="siding"||st==="paint")&&(C=J(I,C)),nt(H,st,wt,bt,Math.ceil(19+31*bt),2+5*bt,.043,C),st==="glass"||st==="metal"?ct(H,bt,st==="metal",C):ut(H,st,bt,C)}h(W,"hit");function K(H){_.copy(H),T=.072,n.blast(H),p.position.copy(H),p.intensity=290,Y(H,16773063,7.1,.32,.07,3.9,!0);for(let st=0;st<10;st++){let wt=Y(H,16757576,e(3,6),e(.15,.36),e(4,12),2,!0,.38);wt.ratio=e(.027,.085),wt.spin*=.18}for(let st=0;st<13;st++)Y(H,st%3===0?16767589:16738318,e(1.6,3.4),e(.24,.6),e(3,11),2.5,!0,.12);for(let st=0;st<14;st++)Y(H,st%3===0?8220772:13350815,e(2.1,4.65),e(1.21,2.1),e(2.85,7.3),e(.42,.76),!1,e(.28,.76));for(let st=0;st<8;st++){let wt=Y(H,14734786,e(2.6,4.9),e(3.8,5.4),e(1.8,3.7),.22,!1,e(.7,1.9));wt.ratio=e(.48,.89),wt.vy=e(.05,.8)}for(let st=0;st<12;st++)Y(H,14994858,e(.7,1.55),e(.51,1.15),e(6,13),.47);for(let st=0;st<12;st++){let wt=Y(H,st%3===0?11508616:14997696,e(2.4,4.7),e(3,5.5),e(4,7),e(.22,.39),!1,.73);wt.ratio=e(.32,.61),wt.vy=e(.31,.67),wt.roll=!0,H.y<4.4&&(wt.y=e(.13,.73)),wt.lag=e(.06,.27),d=Math.max(d,wt.life+wt.lag)}nt(H,"spark",16756552,1,68,19,.052)}h(K,"blast");let Z=new j,it=!0;function pt(H,st,wt,bt=.5){if(!(bt<.055||t.position.distanceToSquared(H)>7225)){if(M>0){if(!it||bt<.67||Z.distanceToSquared(H)<5)return;it=!1}else M=.051,it=!0,Z.copy(H);n.impact(H,st,bt,!1),bt>.24&&(nt(H,st,wt,bt,Math.ceil(16*bt),1.2+3.4*bt,.04),st==="metal"&&bt>.61?ct(H,bt,!0):st==="glass"?ct(H,bt,!1):lt(H,st,bt,bt>.65?1.62:1.05,bt>.65?5:1))}}h(pt,"impact");let gt=new ti(1,40,24),Tt=new kr(.947,1,80),Ft=Array.from({length:4},()=>{let H=new Ee(gt,new Xe({transparent:!0,depthWrite:!1,blending:Gr,uniforms:{fade:{value:0}},vertexShader:`
        varying float rim;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          rim=1.-abs(dot(normalize(p.xyz),normalize(normalMatrix*normal)));
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        varying float rim;
        uniform float fade;
        void main(){
          gl_FragColor=vec4(vec3(.26,.76,1.),fade*(.04+pow(max(.0,rim),3.)*1.42));
          #include <colorspace_fragment>
        }`})),st=new Ee(Tt,new _n({color:12187647,transparent:!0,depthWrite:!1,blending:Gr,side:mn}));return st.material.forceSinglePass=!0,H.visible=st.visible=!1,H.renderOrder=st.renderOrder=6,i.add(H,st),{shell:H,ring:st,t:1,r:0}}),ht=0,At=0,Gt=0;function X(H,st,wt,bt=.6){At>0||(At=.12,n.creak(H,st,bt),st!=="glass"&&Y(H,14402725,.43+bt,.65,.77,.23),st!=="metal"&&nt(H,st,wt,bt*.57,10,.69,.38))}h(X,"creak");function mt(H,st,wt,bt=.75){if(Gt>0||(Gt=.085,n.rumble(H,bt),n.breakup(H,st,bt),t.position.distanceToSquared(H)>5625))return;let I=Math.min(4,v);v-=I;for(let C=0;C<I;C++){let et=Y(H,C%2?12627355:14077892,e(1.65,3.34),e(2.5,4.21),e(1.1,2.83),.33*bt);et.ratio=e(.65,1.21),et.roll=!0,et.lag=e(.09,.42),et.drift=.31,et.vy=e(.51,1.66),d=Math.max(d,et.life+et.lag)}lt(H,st==="metal"?"concrete":st,bt,2.36,7),st==="metal"&&ct(H,bt,!0),nt(H,st||"concrete",wt??11180937,bt,33,4,.26)}h(mt,"rumble");function Ct(H,st,wt,bt=.88){n.whoosh(H,bt);for(let I=0;I<5;I++){let C=Y(H,10611711,1.84,.18,2,.52,!0,.45);C.ratio=.075}}h(Ct,"whoosh");function zt(H,st,wt,bt=3.2){let I=Ft[ht++%Ft.length];I.r=bt,I.t=0,I.shell.position.copy(H),I.ring.position.copy(H),H.y<1.6?(I.ring.rotation.set(-Math.PI/2,0,0),I.ring.position.y=Math.max(.17,H.y)):I.ring.quaternion.copy(t.quaternion),n.shock(H,bt),Y(H,11990783,bt*1.75,.23,0,2.1,!0);for(let C=0;C<28;C++){let et=bt*e(1.25,2.15),yt=Y(H,C%3?13812909:11983076,e(1.3,3.4),e(.71,1.91),et,.45,!1,.2);yt.vy=e(.39,1.8),yt.roll=!0,yt.ratio=.56,H.y<1.6&&(yt.y=.16)}nt(H,"spark",10022911,1,56,13,.036),nt(H,st||"concrete",wt??10128509,.93,68,bt*2.6,.115)}h(zt,"shock");function q(H){b>0||(b=.014,Y(H,16755785,.58,.18,.18,1.8,!0),Y(H,15524822,.53,.56,.26,.48))}h(q,"trail");function ee(){for(let H of l)H.life=0;for(let H of Ft)H.t=1,H.shell.visible=H.ring.visible=!1;n.ambient(null,0),At=Gt=0,v=46,S=1080,w=28,g=10,x=14,y.set(0,0,0),m.reset(),u=M=b=d=T=0,p.intensity=0,a.finish(0),c.finish(0)}h(ee,"reset");function Xt(H){n.tick(),g=10,x=14,v=46,S=1080,w=28,At-=H,Gt-=H;for(let st of Ft)if(st.t<1){let wt=st.t=Math.min(1,st.t+H/.46),bt=st.r*(.09+1.17*(1-(1-wt)**2));st.shell.visible=st.ring.visible=wt<1,st.shell.scale.setScalar(bt),st.ring.scale.setScalar(bt*.92),st.shell.material.uniforms.fade.value=(1-wt)**1.44,st.ring.material.opacity=.89*(1-wt)**1.2}if(M-=H,b-=H,T-=H,p.intensity>0&&(p.intensity*=Math.exp(-H*18),p.intensity<2&&(p.intensity=0)),d>0){d-=H;let st=0,wt=0;a.begin(),c.begin();let bt=typeof document<"u"&&document.body.classList.contains("scan");for(let I of l){if(I.life<=0)continue;let C=H;if(I.lag>0){if(I.lag-=H,I.lag>0)continue;C=-I.lag}if((I.life-=C)<=0)continue;let et=1-I.life/I.max,yt=I.drag??(I.hot?3.1:I.roll?1.18:2.5),vt=Math.exp(-C*yt),Ot=(1-vt)/yt,Bt=I.drift??(I.roll?.28:.47),It=I.roll?Math.sin(9*et+I.seed*6.28)*.51:0,Lt=y.z/(1+.005*((I.x-y.x)**2+(I.z-y.y)**2)),Ht=.58-(I.z-y.y)*Lt,$=(I.x-y.x)*Lt;I.x+=I.vx*Ot+(Ht*et+It)*C,I.z+=I.vz*Ot+($*et-It)*C,I.y=Math.max(.035,I.y+(I.vy-Bt)*Ot+Bt*C),I.vx*=vt,I.vz*=vt,I.vy=(I.vy-Bt)*vt+Bt,I.roll&&(I.ratio+=((I.y<.08?.43:.94)-I.ratio)*(1-Math.exp(-C*1.09))),bt||(I.hot?c.put(wt,I,et)&&wt++:a.put(st,I,et)&&st++)}a.finish(st,H),c.finish(wt,H)}m.update(H)}h(Xt,"update");function Zt(H,st){let wt=H?.twister;wt?y.set(wt.x,wt.z,wt.power*1.68):y.set(0,0,0),n.ambient(H,st)}return h(Zt,"ambient"),{bake:h(H=>v1(t,pl(451911),H),"bake"),unlock:n.unlock,mute:n.mute,fire:n.fire,update:Xt,reset:ee,fray:D,gibs:V,hit:W,blast:K,impact:pt,trail:q,creak:X,rumble:mt,whoosh:Ct,shock:zt,ambient:Zt}}h(M1,"makeFX");var Kt=h(i=>document.getElementById(i),"$"),_s=h((...i)=>new j(...i),"V"),Hs=h((i,t,e)=>Math.max(t,Math.min(i,e)),"clamp"),bi=Kt("view"),ta=new Worker(window.wreckPhysics||new URL("./worker.js?v=61",import.meta.url),{type:"module"}),cf,xr=[],Ad=0;ta.onmessage=({data:i})=>{i.error?pf(i.error):cf=i};ta.onerror=i=>pf(i.message||"Simulation failed to load");async function Sr(i){Kt("launch").firstElementChild.textContent=i+"\u2026",await pr(!0)}h(Sr,"phase");await Sr("Planning city");var Ve=new Ch({canvas:bi,antialias:!0,powerPreference:"high-performance"});Ve.autoClear=!1;Ve.shadowMap.enabled=!0;Ve.shadowMap.type=Vr;Ve.shadowMap.autoUpdate=!1;Ve.shadowMap.needsUpdate=!0;Ve.info.autoReset=!1;var Mn=new Dr,Se=new zn(55,1,.103,210);Se.rotation.order="YXZ";Mn.background=new jt(10077935);Mn.fog=new Lr(10925770,.0061);var Zn=new ar(16769980,3.03),Mi=u1(Ve,Zn);Zn.position.set(-17,33,-51);Zn.castShadow=!0;Mn.add(Zn.target);Object.assign(Zn.shadow.camera,{left:-29,right:29,bottom:-25,top:28,near:.5,far:126});Zn.shadow.mapSize.set(2048,2048);Zn.shadow.bias=-22e-5;Zn.shadow.normalBias=.028;Zn.shadow.radius=1.35;Mn.add(new zr(12637951,14595994,.94),Zn);var R1=[],_r=await Ju(Rm()),gl=[-60,.94,-147.77],Fe=_s(),ys=_s(),Ms=_s(),ff=0,qs=!1,Ie=!1,Ze=0,un=!1,Jr=!1,af=!1,rs=null,Gn=[];var Si=!0,b1,vr=0,Qr=1,P1=0,Di=0,Ys=0,Ko=-1e3,yi=0,Gs=0,Rn={},wr=!1,Ii=null,Ws=[0,0],to=!1,Mr="",S1,Dd=matchMedia("(pointer:coarse)").matches,TM=(navigator.deviceMemory||16)<=4||(navigator.hardwareConcurrency||8)<=4,_l=f1(Dd||TM),yr=Kt("quality");try{let i=localStorage.getItem("wreck.graphics");[...yr.options].some(t=>t.value===i)&&(yr.value=i)}catch{}var lf=xm(Ve.getContext()),Ud=vm(),Li=h(()=>yr.value==="auto"?_l.mode:yr.value==="economy"?"lite":yr.value,"quality"),Ed=!1;function I1(){let i=_l.ratio(yr.value,innerWidth*innerHeight,devicePixelRatio);(Ve.getPixelRatio()!==i||bi.width!==Math.floor(innerWidth*i)||bi.height!==Math.floor(innerHeight*i))&&Ve.setDrawingBufferSize(innerWidth,innerHeight,i),Ve.shadowMap.enabled=Li()!=="lite",Ve.shadowMap.needsUpdate=!0,Ed=!1}h(I1,"applyScale");function Nd(){_l.reset(),I1(),Se.aspect=innerWidth/innerHeight,Se.fov=(Ie?70:62)+Math.max(0,1.38-Se.aspect)*29,Se.updateProjectionMatrix(),Si=!0}h(Nd,"resize");function oi(i){ta.postMessage({...i,epoch:ff})}h(oi,"send");function Ui(i,t=1300){Kt("toast").textContent=i,Kt("toast").style.opacity=1,clearTimeout(S1),S1=setTimeout(()=>Kt("toast").style.opacity=0,t)}h(Ui,"info");function pf(i){if(window.wreckFailure)return window.wreckFailure(i);Kt("boot").style.display="flex",Kt("boot").style.fontSize="24px",Kt("boot").textContent=i}h(pf,"fail");ta.onerror=i=>pf("Simulation failed to load. "+(i.message||"Reload the game."));await Sr("Laying streets");var L1=await Ju(Lm(Mn,(...i)=>R1.push(i)));function D1(){ff++,qs=!1,oi({init:!0,spawn:gl,boxes:R1,scenery:L1}),Mr="",rs=null,Gn=[]}h(D1,"initWorker");D1();await Sr("Building blocks");var en=await l1(Mn,_r,pr);await Sr("Preparing tools");var $o=g1(),Kn=M1(Mn,Se);await pr();var AM=Qe.filter(i=>i.kind==="pier"||i.kind==="foundry").map(i=>{let t=_r.nodes.slice(..._r.lots[i.id]).filter(e=>e.color===16776669&&e.mat==="paint"&&e.d>1);return{s:i,bank:t}}),hf=new Ls(16768424,0,7.6,1.74);Mn.add(hf);function EM(i){if(hf.intensity=0,un||Li()==="lite")return;let t=784;for(let{s:e,bank:n}of AM){let s=(Se.position.x-e.x)**2+(Se.position.z-e.z)**2+(Se.position.y-2)**2;if(!n.length||s>=t||i.hazards.power.includes(e.id))continue;t=s;let r=0;for(let o of n){let a=en.byId[o.id];!a.hidden&&!a.detached&&r++}hf.position.set(e.x+.95,e.kind==="pier"?3.19:3.36,e.z+1.93),hf.intensity=(e.kind==="pier"?3.35:4.12)*r/n.length}}h(EM,"stationLight");var Nn=en.tape,jr={scenery:new Lh(Mn,L1),fleet:new Uh(Mn,Se),twister:new Fh(Mn),hazards:new Nh(Mn,en),rig:new Vh(Mn)},Pi=null,nn=null,Fd=0,jo=.36,Od=0,U1=!1,Cd=[],w1=!1;function T1(i,t){i&&(EM(i),jr.scenery.update(i.scenery,t,i.hazards.power),i.fleet.driving&&(!Nn.active||xl.follow)&&jr.scenery.screen(Se.position,i.fleet.driving),jr.fleet.update(i.fleet,t),jr.hazards.update(i.hazards,t,un),jr.rig.update(i.rig,t),jr.twister.update(i.twister,t))}h(T1,"updateViews");var xl=cm(Nn,Se,Ve,()=>{for(let i of Cd)Vd(i);Cd=[],Si=!0,yl=performance.now(),U1&&Hi()},Zn);function N1(i=!1){Pi&&Nn.sample(Od,Pi,[...Se.position.toArray(),Se.rotation.y,Se.rotation.x],i)}h(N1,"record");function F1(){if(!(!qs||Nn.active)){if(Nn.end-Nn.start<.15){Ui("Play for a moment to record a replay");return}U1=Ie,Zs(),un&&wl(),N1(!0),Kn.reset(),Qo.visible=!1,Xs.visible=!1,xl.open()}}h(F1,"instant");function os(i,t={}){br(),oi({action:i,args:{xray:un,...t},origin:Fe.toArray(),dir:Ms.toArray()})}h(os,"command");function kd(i){let t=nn;nn=i,t?.id!==i?.id&&(Mr="",Fd=0,jo=i?.kind==="crane"?.53:.39,rs=null,vl=0,document.body.classList.toggle("driving",!!i),document.body.classList.toggle("machine",!!i&&!["car","bus"].includes(i.kind)),i?(vr=0,_i&&eo(!1),un&&wl(),Kt("vehicle").textContent=Gh[i.kind],Kt("driveHint").textContent="WASD drive \xB7 Space brake"+(["excavator","crane","dozer"].includes(i.kind)?" \xB7 I/K arm \xB7 J/L swing \xB7 U/O "+(i.kind==="crane"?"cable":i.kind==="dozer"?"tilt":"bucket"):i.kind==="truck"?" \xB7 U/O tip bed":""),Kt("jump").textContent="Brake"):(Di=t.baseYaw,Ys=0,Fe.copy(ys),Kt("jump").textContent=_i?"Up":"Jump")),i&&(Kt("speed").textContent=i.speed+" km/h")}h(kd,"setVehicle");function zd(){let i=h((n,s)=>(Rn[n]?1:0)-(Rn[s]?1:0),"axis"),t={throttle:Hs(i("KeyW","KeyS")-Ws[1],-1,1),steer:Hs(i("KeyA","KeyD")-Ws[0],-1,1),brake:!!(bl||Rn.Space),arm:i("KeyI","KeyK"),swing:i("KeyJ","KeyL"),bucket:i("KeyU","KeyO")},e="drive"+Object.values(t).join(",");e!==Mr&&(oi({action:"drive",args:t}),Mr=e)}h(zd,"drive");function CM(){let i=nn,t=["crane","bus","excavator"].includes(i.kind),e=t?11.6:7.6,n=i.yaw+Fd,s=e*Math.cos(jo),[r,o,a]=i.position;Se.position.set(r+s*Math.sin(n),o+1.15+e*Math.sin(jo),a+s*Math.cos(n)),Se.rotation.set(-jo,n,0),Di=i.baseYaw}h(CM,"chase");function Rd(){if(!(!qs||Nn.active)){if(Kt("sandbox").open){Kt("sandbox").close(),w1&&Hi();return}w1=Ie,Zs(),document.querySelectorAll("[data-choice]").forEach(i=>i.classList.toggle("active",i.dataset.choice===(nn?.kind||dr[Ze]))),Kt("sandbox").showModal()}}h(Rd,"sandbox");fm(i=>{Kt("sandbox").close(),i==="clear"?os("clear"):dr.includes(i)?(nn&&os("exit"),ea(dr.indexOf(i))):os("spawn",{kind:i}),Hi()});Kt("sandboxToggle").onclick=Kt("special").onclick=Kt("closeSandbox").onclick=Rd;Kt("replayToggle").onclick=F1;Kt("exitCar").onclick=()=>{os("exit"),Ie||Hi()};for(let i of document.querySelectorAll("[data-machine]"))i.onpointerdown=t=>{Rn[i.dataset.machine]=!0,i.setPointerCapture(t.pointerId)},i.onlostpointercapture=()=>Rn[i.dataset.machine]=!1;Kt("lift").onclick=()=>os("lift");Kt("slam").onclick=()=>os("slam");var Ml=mm(Mn,en),Td=_r.nodes.find(i=>i.shape==="ball");function O1(){!qs||Nn.active||Kt("hoist").hidden||(Ie||Hi(),oi({releaseBall:!0}),Kt("hoist").hidden=!0)}h(O1,"releaseBall");Kt("hoist").onclick=O1;var ml=0,_i=!1,Gi=Qe[1],mf=!1,bl=!1;function eo(i){_i=i,Mr="",Kt("fly").classList.toggle("on",i),Kt("fly").lastChild.textContent=i?"Land":"Fly",document.body.classList.toggle("flying",i),Kt("jump").textContent=i?"Up":"Jump",i&&Ui("Flight \xB7 Space to climb \xB7 C to descend")}h(eo,"setFly");function Sl(){let i=1/0;for(let s of Qe){let r=Math.min(9,Math.hypot(Fe.x-s.x,Fe.z-s.z)*.55),o=(Fe.x-s.x-r*Math.sin(Di))**2+(Fe.z-s.z-r*Math.cos(Di))**2;o<i&&(Gi=s,i=o)}Kt("hoist").hidden=!!nn||Math.hypot(Fe.x-Td.x,Fe.z-Td.z)>40||en.byId[Td.id].detached;let t=Gi.kind==="pier"&&Math.abs(Fe.x-Gi.x)<8.6&&Math.abs(Fe.z-Gi.z)<16,e=Math.max(0,Fe.y-1.638);if(t&&Ie&&!_i&&!nn&&!Nn.active&&Math.abs(Fe.x-Gi.x)<2.8){let s=Fe.z-Gi.z;ml===0&&e>=3.87&&e<4.6&&s>=-4.7&&s<-.45?(ml=1,Ui("Gallery  \xB7  Break the next pair of teal columns",3e3)):ml<2&&e>=7.14&&s>.35&&(ml=2,Gd(),Ui("Upper deck  \xB7  7.3 m",2400))}let n=e>=6.95?"Upper deck":e>=3.78?"Gallery":"Quayside";Kt("address").textContent=t?"North Quay  /  "+n+"  \xB7  "+e.toFixed(1)+" m":Gi.address+"  /  "+(Gi.lab?"Materials Lab":sl[Gi.kind])}h(Sl,"locate");function Bd(i,t){Kt("cityMap").close(),kd(null),eo((t?t[3]:Ze)===3);let e=i.x+2.1,n=i.z+i.facing*15.3;Di=Math.atan2(2.1,15.3*i.facing),Ys=i.kind==="tower"?.46:i.kind==="apartment"?.2:.085,t&&(e=i.x+t[0],n=i.z+t[1],Di=t[4]||0,Ys=t[2],ea(t[3]||0),un&&wl()),ys.set(e,1.775,n),Fe.copy(ys),br(),rs=null,Qr=1,Gs=yi=0,oi({travel:[e,n],look:Ms.toArray()}),Si=!0,Sl(),Hi(),i.lab&&Ui("Hammer the same spot to breach \xB7 G for test bays \xB7 R to rebuild",4e3)}h(Bd,"travel");var Vs=Qe.find(i=>i.lab),uf=[0,10.35,.08,0,0],RM=Qe.find(i=>i.kind==="foundry"),Yo=Qe.find(i=>i.kind==="pier"),PM=Qe.find(i=>i.address==="527 Pine St");for(let[i,t,e=RM]of[["Materials Lab",uf,Vs],["Concrete",[-2.55,6.8,0,0,0],Vs],["Layered wall",[2.55,6.8,0,0,0],Vs],["Collapse bay",[-1.65,-2.28,0,0,0],Vs],["Brick bench",[-3.7,1.94,0,0,Math.PI/2],Vs],["Steel bench",[3.7,1.94,0,0,-Math.PI/2],Vs],["Roof climb",[0,-11.77,.12,0,Math.PI],Yo],["Tile column",[1.12,3.96,.012,0,.405],Yo],["Mural",[0,-1.18,-.011],Yo],["Glass canopy",[4.47,-5.03,1.29,0,1.52],Yo],["Kiosk",[-5.1,-.48,-.012],Yo],["Waterfront",[0,-15.8,-.036],Yo],["Foundry 5",[4,18.5,.253,0,.433]],["Steel shutter",[-4.2,6.87,0]],["Concrete pier",[2.15,6.87,0]],["Glass",[4.2,6.87,.025]],["Brickwork",[0,-9.36,-.192,1,Math.PI]],["Crate",[-5.16,9.2,-.36,2]],["Bungalow",null,Qe[1]],["Plank floor",[.32,3.18,-1.112,0],Qe[1]],["Skylight",[0,0,.88,1,2.25]],["Brick ranch",[3.984,6.8,.05,0],PM]]){let n=document.createElement("button");n.textContent=i,n.onclick=()=>Bd(e,t),Kt("jumpTo").append(n)}var IM=Pm(_r,en.loss,Bd);function df(){if(Kt("cityMap").open){Kt("cityMap").close();return}Zs(),Sl(),IM(Fe,Gi)}h(df,"map");Kt("mapToggle").onclick=df;Kt("closeMap").onclick=df;Kt("fly").onclick=()=>eo(!_i);var Qo=new Eo(new Ae().setFromPoints([_s(),_s()]),new Is({color:4783359,transparent:!0,opacity:.95}));Qo.frustumCulled=!1;Qo.visible=!1;Mn.add(Qo);var Xs=new ze(new ti(.084,8,6),new _n({color:16763204}),20);Xs.count=0;Xs.frustumCulled=!1;Mn.add(Xs);var LM=new he;function k1(){Di=Math.PI,Ys=.12,ys.set(gl[0],gl[1]+.795,gl[2]),Fe.copy(ys)}h(k1,"position");k1();Sl();ea(0);function Vd(i){if(i.error){pf(i.error);return}if(i.epoch!==ff)return;let t=performance.now();xr=i.workerStats||[],qs||(Ad||(Ad=Math.round(performance.now())),qs=!0,Kt("start").disabled=!1,Kt("cta").textContent=Dd?"Tap to play":"Click to play",Kt("boot").style.display="none",Kt("launchLab").disabled=Kt("launch").disabled=!1,Kt("launch").firstElementChild.textContent=Pd?"Resume":"Play",br(),oi({pause:!Ie,slow:Jr,scan:un,look:Ms.toArray()}),Si=!0),ys.fromArray(i.eye),rs=i.held,Gn=i.stats,Pi=i.extras,kd(Pi.fleet.driving),um(i.changes,i.polygons),en.accept(i.changes,i.buf,i.j),Ml.update(i.focus),un&&!Ie&&(Si=!0),ta.postMessage({buf:i.buf,epoch:ff},[i.buf.buffer]),(i.changes.length||i.j)&&(Si=!0,!un&&i.changes.length&&(i.changes.some(s=>s[0]!=="strain"&&s[0]!=="sag")?Ve.shadowMap.needsUpdate=!0:i.changes.some(s=>s[0]==="sag")&&(Id=!0)));let e=(Gn[0]+Gn[9]*.5)/_r.nodes.length*100,n=e>0&&e<.01?"<0.01%":(e>0&&e<1?e.toFixed(2):Math.floor(e))+"%";Kt("percent").textContent!==n&&(Kt("percent").textContent=n,Kt("bar").style.width=e+"%");for(let[s,r,o,a]of i.events){if(s==="note"){Ui(r);continue}let c=_s().fromArray(r);if(s==="blast")Mi.air.burst(c,1),Kn.blast(c),Gs=Math.max(Gs,Math.min(.16,1.1/(1+c.distanceTo(Fe))));else if(s==="propHit")Kn.hit(c,o,a,1);else{let l=en.byId[o]?.p;c.distanceToSquared(Fe)<1156&&(s==="rumble"?Mi.air.burst(c,.62):s==="fray"&&l?.mat!=="glass"&&l?.mat!=="metal"&&Mi.air.burst(c,l?.mat==="concrete"?.33:.14)),s==="hit"&&Ze===0&&c.distanceToSquared(Fe)<12&&(Qr=0,P1=l?.mat==="glass"?.37:l?.mat==="wood"?.61:1,(l?.mat==="concrete"||l?.mat==="brick")&&Mi.air.burst(c,.13)),(s==="shock"||s==="rumble")&&(Gs=Math.max(Gs,Math.min(.13,.8/(1+c.distanceTo(Fe))))),Kn[s]?.(c,l?.mat||"metal",l?.color||11110502,a,en.byId[o])}}Xs.count=i.rockets.length,i.rockets.forEach((s,r)=>{let o=_s().fromArray(s);Kn.trail(o),Xs.setMatrixAt(r,LM.makeTranslation(o))}),Xs.instanceMatrix.needsUpdate=!0,Ud.received(performance.now()-t,i)}h(Vd,"receive");function z1(){if(!qs)return;Xs.count=0,vr=0,Qr=1,yi=Gs=vl=0,Ko=-1e3,Rn={},wr=!1,kd(null),eo(!1),Kn.reset(),Mi.air.reset();for(let t of Object.values(jr))t.reset();Ze===3&&eo(!0),ml=0,Od=0,Pi=null,en.reset();let i=Gi.lab;gl.splice(0,3,...i?[Vs.x,.94,Vs.z+uf[1]]:[-60,.94,-147.77]),k1(),i&&(Di=0,Ys=uf[2]),Sl(),D1(),Ve.shadowMap.needsUpdate=!0,Si=!0,Ui("City rebuilt")}h(z1,"reset");function Gd(){document.body.classList.remove("quiet"),clearTimeout(b1),b1=setTimeout(()=>document.body.classList.add("quiet"),2400)}h(Gd,"showTools");function ea(i){Gd(),Ze!==i&&(oi({drop:!0,action:"cancel"}),rs=null,Ko=-1e3),i===3&&!_i&&eo(!0),document.body.classList.toggle("hero",i===3),vr=0,Ze=i,wr=!1,Si=!0,yi=0;let t=dr[i];Kt("toolname").textContent=Gh[t],Kt("special").classList.toggle("selected",i>=3),Kt("special").innerHTML=i>=3?"<i>"+(i<8?i+1:"Q")+"</i>"+ju(t):"",Kt("hint").textContent=hm[t]||"",document.querySelectorAll("[data-tool]").forEach((e,n)=>e.classList.toggle("selected",i===n))}h(ea,"select");function br(){Se.rotation.set(Ys,Di,0),Se.getWorldDirection(Ms)}h(br,"aim");function gf(){let i=performance.now();if(!(!Ie||!qs||nn||i-Ko<([fl*1e3+5,545,210,322][Ze]||185))){if(Ze>=3){Ko=i,os(Ze===3?"smash":dr[Ze]),yi=1;return}br(),Ko=i,Ze===0?vr=i+nf*1e3:oi({fire:Ze,origin:Fe.toArray(),dir:Ms.toArray(),xray:un,loose:Ze===2&&!rs&&!un?en.pickBrick(Fe,Ms,22):null}),Kn.fire(Ze),yi=1}}h(gf,"fire");var Zo=null,A1=0;function wl(){Zo=performance.now(),un=!un,Ml.toggle(un),br(),oi({scan:un,look:Ms.toArray()}),Kt("xray").classList.toggle("on",un),Si=!0,Ve.shadowMap.needsUpdate=!un}h(wl,"toggleX");function B1(){Jr=!Jr,oi({slow:Jr}),Kt("slow").classList.toggle("on",Jr),Ui(Jr?"Slow motion  \xD70.25":"Normal speed")}h(B1,"toggleSlow");function V1(){af=!af,Kn.mute(af),Kt("audio").classList.toggle("muted",af)}h(V1,"toggleAudio");function G1(){let i=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();i?i.catch(()=>Ui("Full screen unavailable here")):Ui("Open the site in its own tab")}h(G1,"full");function H1(){Si=!0,Kt("debug").hidden=!Kt("debug").hidden,Kt("prof").textContent=(Kt("debug").hidden?"Show":"Hide")+" performance stats"}h(H1,"debug");function Zs(){Ie&&(vr=0,yi=0,Kn.ambient(null,0),Ie=!1,Rn={},bl=mf=!1,wr=!1,Ws=[0,0],to=!1,Ii=null,oi({pause:!0}),document.body.classList.remove("play"),Kt("cta").textContent="Resume",document.pointerLockElement&&document.exitPointerLock(),Si=!0)}h(Zs,"pause");var Pd=!1;Kt("home").onclick=()=>{Zs(),document.body.classList.add("titleOpen"),Kt("launch").focus()};Kt("launchLab").onclick=()=>Bd(Vs,uf);Kt("launch").onclick=Hi;Kt("guide").onclick=Jo;Kt("about").onclick=()=>Kt("credits").showModal();Kt("closeCredits").onclick=()=>Kt("credits").close();function Hi(){if(Bs=[],Ld=yl=performance.now(),_l.reset(),!(!qs||Nn.active||Kt("sandbox").open||Kt("controls").open||Kt("cityMap").open)&&(document.body.classList.remove("titleOpen"),!Pd&&Gi.kind==="pier"&&Ui("Break both teal columns, then walk up the fallen roof",4600),Pd=!0,Kt("launch").firstElementChild.textContent="Resume",Kn.unlock(),bi.focus(),Ie=!0,Gd(),oi({pause:!1}),document.body.classList.add("play"),Mr="",!Dd))try{bi.requestPointerLock()?.catch(()=>{nn||Ui("Drag to look \xB7 click to use")})}catch{Ui("Drag to look \xB7 click to use")}}h(Hi,"start");function Jo(){if(Kt("controls").open){Kt("controls").close();return}Zs(),Kt("controls").showModal()}h(Jo,"help");Kt("start").onclick=Hi;Kt("help").onclick=Jo;Kt("close").onclick=Jo;Kt("reset").onclick=z1;Kt("audio").onclick=V1;Kt("full").onclick=G1;Kt("xray").onclick=wl;Kt("slow").onclick=B1;Kt("prof").onclick=H1;Kt("quality").onchange=()=>{try{localStorage.setItem("wreck.graphics",yr.value)}catch{}Nd()};document.querySelectorAll("[data-tool]").forEach((i,t)=>i.onclick=()=>ea(t));document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Ie&&Zs()});window.addEventListener("blur",()=>{Ie&&Zs()});document.addEventListener("visibilitychange",()=>{document.hidden&&Zs()});window.addEventListener("resize",Nd);Nd();window.addEventListener("keydown",i=>{if(Nn.active){i.repeat||xl.down(i);return}if(Kt("sandbox").open){i.code==="KeyQ"&&!i.repeat&&Rd();return}if(Kt("cityMap").open){i.code==="KeyG"&&df();return}if(Kt("controls").open){i.code==="KeyH"&&Jo();return}if(i.ctrlKey||i.metaKey||i.altKey)return;if(i.code==="KeyP"&&i.shiftKey){i.repeat||Ud.download();return}if(Kt("credits").open)return;if(document.body.classList.contains("titleOpen")){i.code==="KeyH"&&!i.repeat&&Jo(),i.code==="Enter"&&!i.repeat&&!i.target.closest("button,a")&&Hi();return}if(i.target.closest?.("button")&&(i.code==="Enter"||i.code==="Space"))return;let t=i.code;if(t==="Space"&&i.preventDefault(),i.repeat)return;if(t==="Escape"){Zs();return}if(t==="KeyQ"){Rd();return}if(t==="KeyU"&&!nn){document.body.classList.toggle("clean");return}if(t==="KeyY"){F1();return}if(t==="KeyE"){Ie||Hi(),os("enter");return}if(!nn&&/^Digit[1-8]$/.test(t)){ea(Number(t.slice(-1))-1);return}if(nn&&["KeyV","KeyX"].includes(t))return;if(t==="KeyB"&&Ie&&!nn&&Ze===3){os("slam");return}!Ie&&(t==="Enter"||t==="Space"||["KeyW","KeyA","KeyS","KeyD"].includes(t))&&Hi(),Rn[t]=!0,nn&&Ie&&zd(),t==="Space"&&(to=!0),{KeyN:O1,KeyG:df,KeyV:h(()=>eo(!_i),"KeyV"),KeyH:Jo,KeyM:V1,KeyT:B1,KeyX:wl,KeyR:z1,KeyP:H1,KeyF:G1}[t]?.()});window.addEventListener("keyup",i=>{Rn[i.code]=!1,nn&&Ie&&zd()});var W1=h((i,t,e=1)=>{let n=.0022*Number(Kt("sense").value)*e;if(nn){Fd-=i*n,jo=Hs(jo+t*n,.06,1.36);return}Di-=i*n,Ys=Hs(Ys-t*n,-1.49,1.49)},"look");document.addEventListener("mousemove",i=>{Ie&&document.pointerLockElement===bi&&W1(i.movementX,i.movementY)});bi.oncontextmenu=i=>i.preventDefault();bi.onpointerdown=i=>{if(!Nn.active){if(!Ie){Hi();return}if(i.button===2){Ze===3&&!nn?os("lift"):Ze===4?os("clear"):oi({drop:!0,action:"cancel"});return}if(document.pointerLockElement===bi){wr=!0,gf();return}Ii={x:i.clientX,y:i.clientY,id:i.pointerId,total:0},bi.setPointerCapture(i.pointerId)}};bi.onpointermove=i=>{if(!Ii||Ii.id!==i.pointerId||!Ie)return;let t=i.clientX-Ii.x,e=i.clientY-Ii.y;Ii.total+=Math.abs(t)+Math.abs(e),W1(t,e,i.pointerType==="touch"?2.1:1.4),Ii.x=i.clientX,Ii.y=i.clientY};window.addEventListener("pointerup",i=>{wr=!1,i.pointerId===Ii?.id&&(Ii.total<7&&gf(),Ii=null)});bi.onpointercancel=()=>{Ii=null,wr=!1};bi.onwheel=i=>{i.preventDefault(),!(Nn.active||nn)&&(rs?oi({distance:-Math.sign(i.deltaY)*.55}):ea((Ze+Math.sign(i.deltaY)+3)%3))};Kt("pad").onpointerdown=i=>{Kt("pad").setPointerCapture(i.pointerId),X1(i)};function X1(i){if(!Kt("pad").hasPointerCapture(i.pointerId))return;let t=Kt("pad").getBoundingClientRect();Ws=[Hs((i.clientX-t.left-51)/34,-1,1),Hs((i.clientY-t.top-51)/34,-1,1)],Kt("pad").firstChild.style.transform="translate("+Ws[0]*32+"px,"+Ws[1]*32+"px)"}h(X1,"movePad");Kt("pad").onpointermove=X1;Kt("pad").onlostpointercapture=()=>{Ws=[0,0],Kt("pad").firstChild.style.transform=""};Kt("jump").onpointerdown=i=>{to=!0,bl=!0,Kt("jump").setPointerCapture(i.pointerId)};Kt("jump").onlostpointercapture=()=>bl=!1;Kt("descend").onpointerdown=i=>{mf=!0,Kt("descend").setPointerCapture(i.pointerId)};Kt("descend").onlostpointercapture=()=>mf=!1;Kt("use").onpointerdown=()=>{wr=!0,gf()};var vl=0;function DM(){let i=(Rn.KeyD?1:0)-(Rn.KeyA?1:0)+Ws[0],t=(Rn.KeyS?1:0)-(Rn.KeyW?1:0)+Ws[1],e=Math.sin(Di),n=Math.cos(Di),s=Math.hypot(i,t),r=(Rn.ShiftLeft||Rn.ShiftRight?_i?32:10.5:_i?13.5:5.3)/Math.max(s,1);vl=_i?0:Math.min(1,s);let o=((bl||Rn.Space?1:0)-(mf||Rn.KeyC?1:0))*(Rn.ShiftLeft?21:10),a=Ze===3,c=!!(a&&_i&&(Rn.ShiftLeft||Rn.ShiftRight)),l=[i,t,r,to,Di,Ys,_i,o,a,c].join();(l!==Mr||to)&&(oi({input:{fly:_i,lift:o,hero:a,rush:c,move:[(i*n+t*e)*r,(-i*e+t*n)*r],jump:to,dir:Ms.toArray()}}),Mr=l,to=!1)}h(DM,"movement");var Id=!1,yl=performance.now(),E1=0,Ld=yl,Bs=[],C1=0;function q1(i){requestAnimationFrame(q1);let t=i-yl,e=Hs(t*.001,0,.12);if(yl=i,Ed&&(Ie||Si||Nn.active)&&I1(),Nn.active){let[l,m]=xl.draw(e,Math.max(0,t*.001));T1(l,m),en.draw(0,Se,Li(),0),Ve.info.reset(),xl.render(()=>Mi.render(Mn,Se,Li(),un));return}if(Xs.visible=!0,!Ie&&!Si&&!en.pendingDents&&!en.pendingChips)return;let n=performance.now(),s=!Kt("debug").hidden;s&&lf.begin(),E1++,Si=!1;let r=Hs(t*.001,0,1)*(Jr?.25:1),o=Fe.y;Fe.lerp(ys,1-Math.exp(-e*54)),!_i&&!nn&&ys.y>o&&ys.y-o<.82&&(Fe.y=o+(ys.y-o)*(1-Math.exp(-e*22)));let a=(Ie?70:62)+Math.max(0,1.38-Se.aspect)*29;if(Se.fov+=(a-Se.fov)*(1-Math.exp(-e*6)),Se.updateProjectionMatrix(),Se.position.copy(Fe),br(),nn&&CM(),Ie){nn?zd():DM();let l=performance.now();vr&&l>=vr&&!nn&&Ze===0&&(vr=0,br(),oi({fire:0,origin:Fe.toArray(),dir:Ms.toArray(),xray:un})),wr&&Ze!==2&&Ze<4&&gf(),Se.position.y+=Math.sin(i*.012)*.018*vl;let m=P1*Math.exp(-Qr*14),f=Ze===0?Math.sin((1-yi)*Math.PI*2)*yi:0;Gs*=Math.exp(-e*9),Se.rotation.x+=Gs*(Math.sin(i*.061)*.33+Math.cos(i*.116)*.17)+m*.034*Math.cos(Qr*38)+(Ze===0?f*.014:yi*yi*.026),Se.rotation.z=Gs*Math.sin(i*.052)*.19-.017*f-.024*m*Math.cos(Qr*25),Se.position.addScaledVector(Ms,-m*.067),Qr+=e,yi=Ze===0&&yi>0?Hs(1-(l-Ko)/(fl*1e3),0,1):Math.max(0,yi-e*2.9),Mi.air.advance(r),Kn.update(r),Kn.ambient(Pi,r)}if(rs){let l=Qo.geometry.attributes.position,m=_s(.22,-.16,-.75).applyQuaternion(Se.quaternion).add(Fe);l.setXYZ(0,m.x,m.y,m.z),l.setXYZ(1,...rs),l.needsUpdate=!0}if(Qo.visible=!!rs,Math.abs(Zn.target.position.x-Fe.x)>5||Math.abs(Zn.target.position.z-Fe.z)>5||Math.abs(Zn.target.position.y-Fe.y)>12){let l=Math.max(1,Math.floor(Fe.y/5)*5);Zn.target.position.set(Math.round(Fe.x/4)*4,l,Math.round(Fe.z/4)*4),Zn.position.copy(Zn.target.position).add(_s(-17,33,-51)),Ve.shadowMap.needsUpdate=!0}en.draw(Ie?e:1,Se,Li(),Ie?r:0),Ml.draw(Fe),T1(Pi,Ie?r:0),(Ie||!Nn.frames.length)&&(Od+=Ie?Math.max(0,t*.001):0,N1()),Ze<=3&&!nn&&$o.update(Ze,Ie?e:1,vl,yi,!!rs,Se.aspect,i*.001,Se.quaternion),!un&&(Gn[3]||nn||Pi?.scenery.poses.length||Pi?.twister||Id)&&(!Ie||E1%4===0)&&(Ve.shadowMap.needsUpdate=!0);let c=Ve.shadowMap.enabled&&Ve.shadowMap.needsUpdate;if(c&&(Id=!1),Ve.info.reset(),Mi.render(Mn,Se,Li(),un),Ve.clearDepth(),!un&&!nn&&Ze<=3&&Ve.render($o.scene,$o.camera),s&&lf.end(),(Ie||Zo!=null)&&Ud.push(i,t,performance.now()-n,xr,Gn,s?lf.sample:null,un,Zo!=null,c,Ve.info.render,bi,en.pendingDents,en.pendingChips),Zo!=null){let l=Zo;Zo=null,requestAnimationFrame(()=>{A1=Math.round(performance.now()-l)})}if(Ie&&Bs.push(t),i-Ld>550||!Ie){Sl();let[l,m,f,p,u,M,b]=Gn;Bs.length&&(C1=Math.round(Bs.length*1e3/Bs.reduce((g,x)=>g+x,0)));let d=Bs.sort((g,x)=>g-x)[Math.floor(.95*Bs.length)]||0;s&&(Kt("debug").textContent=[lf.line,"Hammer      "+(xr[6]||0).toFixed(2)+" ms worker","Bore        "+(xr[5]?.backend||"\u2026")+" \xD7 "+(xr[5]?.calls||0)+" / "+(xr[5]?.cacheHits||0)+" cached","X swap RAF  "+A1+" ms","Worker step "+(xr[2]||0).toFixed(1)+" ms/batch","Snapshot    "+(xr[3]||0).toFixed(1)+" ms","Startup     "+Ad+" ms",Ie?C1+" FPS    "+d.toFixed(1)+" ms P95":"PAUSED","Physics     "+(u||0).toFixed(2)+" ms","Sim rate    "+Math.round(M||0)+" Hz","Active      "+(p||0)+" / "+(f||0),"Detached    "+(l||0)+" / "+_r.nodes.length,"Bonds lost  "+(m||0)+" / "+_r.edges.length/2,"Fractures   "+(Gn[7]||0),"Surface hits "+(Gn[14]||0),"Body splits "+(Gn[15]||0),"Shards made "+(Gn[8]||0),"Free chunks "+en.drifting+" / "+en.settled+" settled","Cut error   "+((Gn[17]||0)*1e6).toFixed(3)+" cm\xB3","Cuts held   "+(Gn[18]||0),"Bonded clay "+(Gn[19]||0)+" / "+(Gn[20]||0)+" culled","Bricks      "+(Gn[12]||0)+" sim / "+en.visualBricks+" FX","Dislodged   "+(Gn[13]||0)+" bricks","Lots awake  "+(Gn[10]||0)+" / "+Qe.length,"Visible     "+en.visible,"Graphics    "+Li(),"Draw calls  "+Ve.info.render.calls,"Triangles   "+Ve.info.render.triangles,"Shift+P     Save timings","Damage      "+(b||"\u2026"),"Sagging     "+(Pi?.collapse.straining||0),"Failures    "+(Pi?.collapse.failures||0),"Burning     "+(Pi?.hazards.fires.length||0),"Vehicles    "+(Pi?.fleet.vehicles.length||0),"Replay      "+(Nn.end-Nn.start).toFixed(1)+" s"].join(`
`)),Ie&&yr.value==="auto"&&_l.observe(Bs)&&(Ed=!0),Bs=[],Ld=i}}h(q1,"loop");await Sr("Warming shaders");Se.position.copy(Fe);br();en.draw(1,Se,Li(),0);$o.update(0,1,0,0,!1,Se.aspect,0,Se.quaternion);var xf=en.warm();xf.visible=!0;xf.position.copy(Se.position).addScaledVector(Se.getWorldDirection(_s()),2);var Hd=xf.position.clone();Kn.hit(Hd,"concrete",1337449,.92);Kn.fray(Hd,"concrete",1337449,.86);Kn.update(.016);Mi.air.burst(Hd,.33);Mi.air.advance(.016);await Mi.prepare(Mn,Se,Li());Ve.shadowMap.needsUpdate=!0;Mi.render(Mn,Se,Li(),!1);xf.visible=!1;Kn.reset();Mi.air.reset();await Sr("Preparing impacts");await Kn.bake(pr);await pr(!0);Ve.extensions.has("KHR_parallel_shader_compile")&&await Ve.compileAsync($o.scene,$o.camera);await Sr("Preparing X-ray");Ml.toggle(!0);en.draw(1,Se,Li(),0);Ve.shadowMap.needsUpdate=!1;Mi.render(Mn,Se,Li(),!0);await pr(!0);Ml.toggle(!1);Ve.shadowMap.needsUpdate=!0;en.draw(1,Se,Li(),0);await Sr("Opening city");ta.onmessage=({data:i})=>Nn.active?Cd.push(i):Vd(i);cf&&(Vd(cf),cf=null);requestAnimationFrame(q1);
